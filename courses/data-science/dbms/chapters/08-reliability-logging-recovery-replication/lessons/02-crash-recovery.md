---
lesson_id: DBMS-CH08-L02
title: "Crash Recovery"
chapter_id: DBMS-CH08
course_id: DBMS
status: completed
order: 2
difficulty: intermediate
estimated_time: "90–120 minutes"
---

# Lesson 2 — Crash Recovery

## Lesson Overview

A database can stop at the worst possible moment: while a transaction is changing several pages, while a checkpoint is writing pages, or just after a client has received a successful commit response. A reliable database must start again without guessing which pieces of work are safe.

In the previous lesson, you learned that PostgreSQL writes change information to its write-ahead log (WAL) before the matching changed data page is allowed to reach its permanent data file. That ordering gives PostgreSQL a recovery path when a process, operating system, or machine stops unexpectedly.

This lesson follows that path. You will learn how PostgreSQL finds its recovery starting point, replays WAL records, and decides which transaction results are visible after restart. You will also learn an important distinction: PostgreSQL's ordinary crash recovery is based on WAL redo. It should not be described as if it were a textbook system that must replay every transaction backward using a conventional undo log.

We will use timelines, small SQL examples, server-observation queries, and a paper-based recovery simulation. We will not deliberately crash a real database.

## Why This Lesson Matters

Imagine an online store. One transaction reduces the stock of a product and creates an order. Another transaction updates a customer's address. A third transaction begins an invoice but has not committed.

If the database server loses power, the data files might contain a mixture of older pages and newer pages. A page from the stock table may have reached disk, while a related order page has not. A transaction may have written several changes but never reached COMMIT.

Simply opening the data files and accepting whatever values happen to be there would be unsafe. The database needs a repeatable way to bring its files to a consistent state.

PostgreSQL uses WAL for that purpose. It replays the records that describe changes made after the most recent checkpoint. Transaction commit information and PostgreSQL's multi-version concurrency control (MVCC) rules then determine which row versions are visible.

This is not a backup strategy. Crash recovery helps a database return to a consistent state using the same database cluster and its available WAL. A damaged disk, deleted cluster, corrupted backup, or lost WAL archive may require a separate restore procedure. That is the subject of a later lesson.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why a database needs crash recovery even when it uses transactions.
- Describe the relationship between a checkpoint, the redo location, and WAL replay.
- Trace PostgreSQL's normal crash-recovery sequence from startup to readiness.
- Distinguish a committed transaction from one that was still in progress when a crash occurred.
- Explain why PostgreSQL's crash recovery is redo-oriented rather than a conventional undo-log recovery process.
- Distinguish ordinary crash recovery from archive recovery, point-in-time recovery, and standby recovery.
- Interpret basic recovery-related observations and recognize dangerous recovery shortcuts.

## Prerequisites

You should already understand transactions, COMMIT and ROLLBACK, ACID durability and atomicity, PostgreSQL's WAL records and LSNs, checkpoints from Lesson 1, and the basic idea of MVCC. You do not need to know PostgreSQL's internal C implementation.

---

## The Problem: Data Files Can Be Behind the Log

A PostgreSQL table and its indexes are stored in data files. Frequently changed pages are also held in memory in shared buffers. Writing a changed page to its permanent data file is often delayed so that PostgreSQL can combine work and avoid unnecessary disk operations.

That delay is safe because of the write-ahead rule:

**The WAL records describing a page change must be safely stored before the changed page is written to its permanent data file.**

Consider a transaction that changes two pages:

1. PostgreSQL changes page A in memory.
2. PostgreSQL changes page B in memory.
3. WAL records describing those changes are generated.
4. The commit record is written to WAL.
5. Under the normal synchronous commit setting, the required WAL is flushed.
6. The client receives a successful COMMIT response.
7. The changed table and index pages can be written to their permanent files later.

A crash may happen after step 6 but before step 7. That does not automatically mean the transaction has been lost. The durable WAL contains the information PostgreSQL needs to redo the changes.

The data files are therefore not always the newest representation of every committed transaction. WAL closes that gap.

### A simple analogy

Imagine an accountant who writes every financial change in a numbered journal before updating the summary ledger.

The journal is the record of what happened. The ledger is the current working summary. If the office closes unexpectedly while the ledger is only partly updated, the accountant can reopen the journal and apply the missing changes in order.

A database does something more sophisticated, but the central idea is the same: keep a reliable ordered record so that the main data files can be repaired after an interruption.

The journal is not a complete substitute for the ledger, and the ledger is not a substitute for an independently stored backup.

## What a Checkpoint Contributes

A checkpoint is a recovery milestone. PostgreSQL writes dirty data pages to their data files and records a checkpoint record in WAL. The checkpoint establishes a point from which recovery can reason about the state of the data files.

The key guarantee is:

- Changes represented before the checkpoint have been written to the relevant permanent data files.
- Changes after the checkpoint may still need to be replayed after a crash.

The checkpoint record contains a redo location. That location is the point in WAL from which the recovery process begins its REDO scan.

A checkpoint does **not** mean:

- Every transaction that happened before it was committed by the checkpoint.
- The checkpoint is a backup.
- All future changes have already reached the table files.
- PostgreSQL no longer needs WAL after the checkpoint.

A checkpoint is about the relationship between the log and the data files. Transaction commit is about whether one transaction completed successfully.

### The recovery starting point

PostgreSQL stores the location of the latest checkpoint in the small control file named **pg_control**. During startup recovery, PostgreSQL reads **pg_control**, reads the checkpoint record, and uses the checkpoint's redo location to decide where to begin replaying WAL.

The sequence is:

1. Read the cluster's control information.
2. Locate and read the latest checkpoint record.
3. Obtain its redo location.
4. Scan forward through the required WAL records.
5. Apply the changes needed to bring the data files forward.
6. Finish recovery when the available crash-recovery WAL has been processed and the system is consistent.

The important point is that recovery does not normally start by replaying the entire history of the database. The checkpoint limits how far back the redo scan must begin.

---

## PostgreSQL Crash Recovery, Step by Step

The following sequence describes the normal crash-recovery path at a conceptual level. Internal details vary by PostgreSQL release and storage operation, but the core checkpoint-and-redo model is stable.

### Step 1 — PostgreSQL detects that the previous shutdown was not clean

When PostgreSQL starts, it checks the cluster's control information and shutdown state.

A clean shutdown leaves the cluster in a state that can be started without needing the same crash-recovery work as an unexpected interruption. An unclean shutdown indicates that the previous server process did not complete its normal shutdown procedure.

Examples include a database server process crashing, the operating system stopping unexpectedly, a machine losing power, or a forced immediate shutdown interrupting normal database cleanup.

This lesson does not ask you to create any of these situations. You only need to understand the distinction.

### Step 2 — PostgreSQL finds the latest checkpoint

PostgreSQL reads **pg_control** to find the checkpoint information. It then reads the corresponding checkpoint record in WAL.

The checkpoint tells PostgreSQL where its REDO scan should begin. It also gives PostgreSQL a known recovery reference point.

Think of the checkpoint as a bookmark in the journal. PostgreSQL does not need to reread every journal page since the database was first created. It needs to start from the bookmark and process the relevant records after it.

### Step 3 — PostgreSQL scans WAL forward

PostgreSQL reads the WAL stream from the redo location. Records describe changes to database pages and other recovery-related actions.

The server applies the relevant changes to the data files so that the on-disk state catches up with the sequence recorded in WAL.

This is called **REDO** or **roll-forward recovery**.

WAL records are not normally a human-readable list of SQL statements. A record is an internal representation of a database change or event. Recovery interprets those records using PostgreSQL's storage and WAL rules.

### Step 4 — PostgreSQL repairs page state where required

A data page may not reflect every WAL change that should have reached it before the crash. Recovery uses the log records to bring that page forward.

Full-page images are particularly important for protection against torn page writes. With **full_page_writes** enabled, PostgreSQL normally records a full-page image on the first modification of a page after a checkpoint. If a crash interrupts a page write, that image gives recovery a complete page representation from which to reconstruct the page before applying later changes.

| Mechanism | Main job |
|---|---|
| WAL | Records changes in an ordered recovery stream. |
| Checkpoint | Establishes a redo starting point after relevant earlier dirty pages have been flushed. |
| Full-page image | Helps recover a page if a write was interrupted partway through. |
| REDO | Reapplies logged changes needed to bring data files forward. |
| MVCC and transaction status | Determine which row versions are visible to transactions. |

### Step 5 — PostgreSQL determines transaction outcomes

A transaction can have changed data pages before it commits. If a crash occurs while the transaction is still in progress, the WAL may contain records for some of its page changes but no successful commit record.

PostgreSQL's recovery process is not a promise that every physical change made by an in-progress transaction is reversed by replaying an inverse SQL statement.

Instead, PostgreSQL's WAL redo restores the required physical database state, while transaction status and MVCC visibility rules ensure that work from an uncommitted transaction is not treated as committed work.

In practical terms:

- A transaction whose commit record is safely in the recovered WAL is treated as committed.
- A transaction that was still in progress and has no successful commit record is not made visible as a successful transaction.
- Any row versions left by an aborted or incomplete transaction are not valid committed results. Space reclamation and cleanup can happen through normal maintenance later.

The exact internals are more detailed than this beginner model, but this distinction prevents a common misunderstanding: **redoing physical WAL records does not mean PostgreSQL has logically committed every transaction whose records were replayed.**

### Step 6 — Recovery finishes and the server becomes available

After the required crash-recovery WAL has been processed and PostgreSQL has reached a consistent state, normal startup can finish and the server can accept connections.

A database that is still replaying WAL is not yet ready for ordinary read-write application traffic as a normal primary server. The startup logs are a useful place to look for recovery progress and completion messages.

For a very large or busy database, recovery can take time. The duration depends on the amount of WAL that must be replayed, storage throughput, the pages that must be read and written, and the available recovery optimisations.

---

## The Important Difference: REDO Is Not the Same as Undo

Many textbooks introduce recovery using a generic log that stores enough information to REDO and UNDO transactions. That is a useful model for understanding database recovery broadly, but you should not automatically assign that algorithm to every database system.

PostgreSQL's normal crash-recovery process is WAL-based and redo-oriented. PostgreSQL does not maintain a conventional before-image undo log that startup recovery must replay backward for every incomplete transaction.

This is easier to understand if we separate two questions:

1. **What physical changes must be present in the data files?** WAL REDO answers this.
2. **Which row versions should a transaction be allowed to see?** MVCC and transaction status answer this.

These questions are related, but they are not identical.

### A tiny transaction example

Suppose an account initially has a balance of 5,000.

Transaction A adds 500 and commits. Transaction B then subtracts 200 but the server stops before B commits.

The WAL may contain physical change records for both transactions. During recovery, PostgreSQL replays the required WAL records. However, Transaction B did not successfully commit. Its row version must not be presented to application transactions as a committed result.

The expected visible balance is 5,500, not 5,300.

A physical page may temporarily contain a row version created by an incomplete transaction. MVCC uses transaction status and row-version visibility rules to prevent that version from being treated as valid committed data. Later maintenance can remove obsolete row versions when they are no longer needed.

### Why PostgreSQL records transaction status

PostgreSQL uses transaction IDs as part of its MVCC machinery. The **pg_xact** area stores commit status for transaction IDs. A transaction's status is part of the information needed to decide whether row versions are visible.

The **pg_xact_status()** function can report the status of a recent transaction ID as **in progress**, **committed**, or **aborted**, while the system still retains the relevant status information. It is a diagnostic function, not a way to force a transaction to commit or roll back.

This means that a transaction's physical page changes and its logical transaction outcome must be considered together.

### Compare the teaching models

| Question | Generic redo/undo teaching model | PostgreSQL crash-recovery model |
|---|---|---|
| What is REDO for? | Reapply changes that must be present. | Replay WAL records to bring data files forward. |
| What is UNDO for? | Reverse changes from transactions that did not commit, in systems that use undo logging. | PostgreSQL does not perform conventional startup undo-log replay for ordinary crash recovery. |
| How are committed changes protected? | The log contains enough information to recover them. | WAL and the write-ahead rule protect the changes. |
| How are incomplete transactions handled? | The system may use undo records to reverse their effects. | WAL redo is combined with transaction status and MVCC visibility; uncommitted row versions are not exposed as committed data. |

Do not memorise the table as a claim that all non-PostgreSQL databases use the same generic algorithm. It is a contrast between a common textbook model and PostgreSQL's architecture.

---

## A Timeline You Can Reason Through

Consider the following simplified sequence. LSNs are illustrative byte positions, not values from a real server.

| Event | WAL location | What happened |
|---|---:|---|
| Checkpoint record | 1,000 | The checkpoint establishes a redo starting point. |
| Update to page A | 1,100 | Transaction A changes one row. |
| Commit A | 1,180 | Transaction A commits. |
| Update to page B | 1,260 | Transaction B changes a row. |
| Update to page C | 1,320 | Transaction B makes another change. |
| Crash | — | Transaction B has not committed. |

Assume the required WAL through the commit record for Transaction A was safely flushed, and the server stopped before Transaction B committed.

At restart:

- PostgreSQL obtains the redo location from the checkpoint.
- PostgreSQL scans forward through the WAL.
- The page changes needed for A and B are replayed as required.
- Transaction A has a commit record and is treated as committed.
- Transaction B has no successful commit record, so its changes are not visible as committed results.
- The database returns to a consistent state before ordinary service resumes.

Notice the subtle point: the WAL stream may contain update records for B, but that does not turn B into a committed transaction.

![Crash recovery timeline](./lessons/02-crash-recovery-timeline.svg)

**Read the diagram from left to right:** the checkpoint marks the redo start; WAL contains later records; the crash interrupts normal page flushing; startup reads the control file and checkpoint; and REDO replays the required records. Transaction status still determines visibility.

---

## What Determines Recovery Time?

A common question is: "How long will the database take to recover?"

There is no universal number. PostgreSQL must process the WAL records needed to restore consistency. The amount of work and the speed of the underlying system both matter.

Important influences include:

- **Distance from the latest checkpoint:** a larger amount of WAL after the redo location generally means more redo work.
- **WAL volume and record mix:** a busy database may generate substantial WAL between checkpoints.
- **Storage performance:** recovery reads WAL and reads or writes database pages. Slow or overloaded storage can extend recovery.
- **Working-set size:** recovery may need pages that are not already in memory.
- **Full-page images:** these can add WAL volume but help protect against torn page writes.
- **Recovery prefetching:** PostgreSQL can try to prefetch blocks referenced in WAL so that reads can begin before the recovery process needs each block. In PostgreSQL 19, **recovery_prefetch** controls this behaviour; its default value is **try**.

A shorter checkpoint interval can reduce the amount of WAL that must be replayed after a crash, but it also increases checkpoint activity and can increase full-page-image volume. A checkpoint policy is therefore a balance between normal-operation I/O and possible recovery work.

Do not respond to a slow recovery by deleting WAL files, editing control files, or forcing recovery tools without understanding the situation. First establish what the server is doing, preserve logs, and involve the database administrator responsible for the cluster.

---

## Three Different Meanings of Recovery

The word "recovery" is used for more than one PostgreSQL operation. Keep these three cases separate.

| Recovery type | Starting material | Main purpose |
|---|---|---|
| Crash recovery | Existing data directory and its available WAL | Bring the same cluster to a consistent state after an unexpected stop. |
| Archive / point-in-time recovery | A valid physical base backup plus a continuous required WAL archive | Rebuild a cluster and stop replay at a selected time, LSN, transaction ID, or named restore point. |
| Standby recovery | A base backup plus WAL received from an archive or primary server | Keep a standby server replaying WAL so it can follow a primary. |

### Crash recovery

This is the automatic process discussed in most of this lesson. The cluster already exists. PostgreSQL reads the checkpoint information and replays the WAL available to that cluster.

A normal crash-recovery restart does not require you to create a **recovery.signal** file.

### Archive recovery and point-in-time recovery

Archive recovery is a restore workflow. It starts from a suitable base backup and obtains the WAL records required to bring that backup forward.

Point-in-time recovery (PITR) lets an administrator stop replay at a chosen target instead of replaying all the way to the latest available WAL. The target can be a time, an LSN, a transaction ID, or a named restore point, depending on the configured recovery mode.

In PostgreSQL 19, targeted recovery is requested with a **recovery.signal** file in the data directory and the relevant recovery-target settings. The **restore_command** setting tells PostgreSQL how to retrieve archived WAL segments. This is a controlled restore process, not an ordinary crash restart.

A base backup and a continuous sequence of the required WAL files are both important. WAL alone is not a replacement for a base backup.

### Standby recovery

A physical standby uses a base backup and continues replaying WAL received from a primary server or an archive. The **standby.signal** file requests standby mode. If both **standby.signal** and **recovery.signal** are present, standby mode takes precedence.

A standby can remain in recovery for a long time because it is designed to keep replaying new WAL as it arrives. That is different from the finite crash-recovery work that normally happens before a primary server becomes available.

---

## Observing Recovery Safely

You should know where to look before changing anything.

### 1. Read the PostgreSQL server logs

The server log is often the first place to understand why the database restarted and whether recovery completed.

Look for messages indicating that the previous server process ended unexpectedly, the recovery starting location, messages showing that WAL replay has progressed or completed, messages explaining that the server is ready to accept connections, and errors about missing or invalid WAL files, control information, or data files.

The exact wording and detail vary between PostgreSQL versions and logging configurations. Do not rely on one exact log sentence as the only proof of successful recovery.

### 2. Inspect the control file with pg_controldata

The **pg_controldata** utility displays low-level information from a PostgreSQL data directory, including the latest checkpoint information.

Example:

~~~text
pg_controldata "<path-to-your-postgresql-data-directory>"
~~~

On Windows, use the matching **pg_controldata.exe** from the PostgreSQL installation. On Linux, the utility is usually installed with the server's PostgreSQL binaries.

Look for fields related to the latest checkpoint and REDO location. The output is an inspection aid; it does not repair the cluster or make a corrupt control file safe.

Use a utility version compatible with the server installation. Do not edit **pg_control** manually.

### 3. Understand the PostgreSQL 19 recovery statistics view

PostgreSQL 19 introduces the **pg_stat_recovery** view for statistics about the recovery state of the startup process.

A basic inspection query is:

~~~sql
SELECT *
FROM pg_stat_recovery;
~~~

Important limitations:

- The view returns no rows when the server is not in recovery.
- Access to the view requires the **pg_read_all_stats** role.
- A normal primary's brief crash-recovery stage may finish before an ordinary application connection can inspect it.
- The view is particularly useful when the server remains in recovery, such as during standby or archive recovery.

Do not assume this view exists on PostgreSQL 18 or earlier. Check the version first:

~~~sql
SHOW server_version;
~~~

### 4. Do not mistake replay position for a backup

An LSN tells you about a position in the WAL stream. A replay position can help diagnose how far recovery has progressed, especially on a standby. It does not prove that you have a valid base backup, that your archive is complete, or that you can restore the cluster after a disk failure.

Use a tested backup-and-restore procedure for that guarantee. The next lesson practises backup and restore.

---

## Dangerous Shortcuts to Avoid

Some commands and manual actions can make a recovery incident much worse.

| Unsafe action | Why it is dangerous | Better response |
|---|---|---|
| Deleting files from pg_wal by hand | PostgreSQL may need those files for crash recovery, archive recovery, or replication. | Let PostgreSQL manage WAL; diagnose retention and archiving using supported tools. |
| Copying random data files into a live data directory | Files may come from different points in time and may not form a consistent cluster. | Restore using a documented backup procedure. |
| Editing pg_control by hand | The file contains critical cluster state and must remain internally consistent. | Preserve the original directory and use PostgreSQL's diagnostic tools. |
| Running pg_resetwal as a normal repair command | It resets WAL and control information; using it carelessly can discard recovery information and leave data inconsistent. | Treat it as a last-resort specialist operation after preserving a copy and assessing the damage. |
| Repeatedly restarting a server with unexplained recovery errors | Repeated attempts can obscure evidence and do not repair missing or damaged files. | Preserve logs and files; diagnose the first failure before taking action. |
| Assuming a successful process start proves data is correct | Availability and application-level correctness are different checks. | Verify database readiness, expected records, constraints, and application behaviour. |

**pg_resetwal** is specifically documented as a last-resort tool for cases where the server cannot start because WAL or control information is corrupted. It is not a shortcut for speeding up normal recovery.

---

## Practical Lab A — Simulate a Crash-Recovery Timeline on Paper

This lab is deliberately non-destructive. You do not stop, kill, or crash a running PostgreSQL server. You will apply the recovery rules to a small example.

### Scenario

A shop database contains two tables: **inventory**, which stores the number of items remaining, and **orders**, which stores orders customers have placed.

The inventory begins at 20 units. A customer's order should reduce inventory by 2 units and create an order record in one transaction.

Assume the following simplified WAL timeline:

| LSN | Record | Transaction |
|---:|---|---|
| 10,000 | Checkpoint record; redo begins here | System |
| 10,120 | Insert order row | T1 |
| 10,180 | Reduce inventory from 20 to 18 | T1 |
| 10,240 | Commit record | T1 |
| 10,310 | Insert another order row | T2 |
| 10,370 | Reduce inventory from 18 to 15 | T2 |
| — | Server stops unexpectedly before T2 commits | — |

Assume the commit record for T1 was safely flushed and T2 did not commit.

### Your task

Answer these questions before reading the guidance:

1. Where does PostgreSQL begin its REDO scan?
2. Does it need to replay the whole WAL history before LSN 10,000?
3. Which transaction has a successful commit record?
4. Is T2 allowed to appear as a committed order after restart?
5. What should the visible inventory value be after recovery?
6. Does the presence of T2's physical update record prove that T2 committed?

### Expected reasoning

- The redo scan begins at the checkpoint's redo location: LSN 10,000.
- PostgreSQL does not need to replay the database's entire history from its creation.
- T1 has a commit record. Its order and inventory change are part of the committed result.
- T2 has no successful commit record. Its changes are not exposed as a committed order.
- The visible inventory value is 18.
- T2's physical WAL records do not prove that T2 committed. Transaction outcome and MVCC visibility matter.

The lesson is not that PostgreSQL ignores every record belonging to T2. PostgreSQL replays the required WAL records to restore physical consistency. The transaction status rules prevent incomplete work from becoming visible as committed data.

## Practical Lab B — Inspect Recovery Metadata Without Causing a Failure

Use a development or training cluster. Do not run recovery experiments on a production data directory.

### Step 1 — Identify the server version

~~~sql
SHOW server_version;
~~~

Record the major version. This matters because PostgreSQL 19 includes the **pg_stat_recovery** view, which is not available on earlier major releases.

### Step 2 — Inspect the data directory setting

~~~sql
SHOW data_directory;
~~~

Record the path. Do not modify files in this directory.

### Step 3 — Inspect the checkpoint information

Run the matching **pg_controldata** utility from the same major PostgreSQL installation:

~~~text
pg_controldata "<data-directory-path>"
~~~

Find the latest checkpoint information and the REDO location in the output. Write down what those fields tell you.

Do not edit the control file or attempt to move the checkpoint location.

### Step 4 — Check whether the current server is in recovery

On PostgreSQL 19, run:

~~~sql
SELECT *
FROM pg_stat_recovery;
~~~

A zero-row result can be normal when the server is not in recovery or the account lacks the required monitoring privileges. It does not mean the database is corrupt.

For earlier versions, use the monitoring views and functions documented for that specific major release. Do not copy PostgreSQL 19-only view queries into an older server and assume they will work.

### Step 5 — Read the server log

Find the startup messages for the current or most recent server start. Record whether the previous shutdown was clean, whether crash recovery was required, whether the logs report recovery completion, whether the server became ready to accept connections, and whether any recovery warnings or errors were reported.

### Step 6 — Write a short recovery note

In your own words, write a five-sentence note:

1. What checkpoint information did you inspect?
2. What was the redo location?
3. Was the server currently in recovery when you inspected it?
4. What did the server log say about the last startup?
5. What additional information would you need before declaring that a backup-and-restore plan is reliable?

This final question prepares you for the next lesson.

---

## Common Crash-Recovery Misunderstandings

| Misunderstanding | Correction |
|---|---|
| "A checkpoint commits every transaction." | A checkpoint flushes data pages and records a recovery point. Transaction commit is separate. |
| "PostgreSQL starts recovery from the first WAL file." | It uses checkpoint information to find a redo starting location. |
| "Every WAL update record represents a committed transaction." | A transaction may generate change records and then fail before it commits. |
| "Redo means every transaction is accepted." | REDO restores physical changes; MVCC and transaction status determine visibility. |
| "PostgreSQL uses a normal undo log during crash recovery." | PostgreSQL's ordinary crash recovery is WAL redo-oriented, not conventional undo-log replay. |
| "If recovery finishes, I have a backup." | Crash recovery uses the cluster's own files and WAL. A separate backup protects against loss of the cluster itself. |
| "The server is ready, so the application must be correct." | Server availability does not replace application-level verification. |
| "pg_stat_recovery is available on every PostgreSQL version." | This view is new in PostgreSQL 19. Check the server version first. |
| "A longer recovery always means the database is damaged." | Recovery time depends on WAL volume, I/O, page access, and workload. Diagnose logs before drawing conclusions. |
| "pg_resetwal is the normal fix for startup errors." | It is a last-resort tool for specialist diagnosis, not routine crash recovery. |

## Practice Exercises

Attempt each exercise before reading the answer guidance.

### Exercise 1 — Why REDO is needed

A transaction commits successfully. The server crashes before all of the transaction's changed data pages reach their permanent data files.

Explain how PostgreSQL can restore the committed changes.

### Exercise 2 — The checkpoint boundary

A checkpoint establishes a redo location at LSN 50,000. A crash occurs when the WAL has reached LSN 60,000.

Does PostgreSQL need to replay WAL from the first segment created by the cluster? Explain.

### Exercise 3 — The incomplete transaction

Transaction A has an update record and a commit record. Transaction B has two update records but no commit record before the crash.

Which transaction is visible as committed after recovery? Why?

### Exercise 4 — REDO and UNDO

A colleague says: "PostgreSQL must undo every incomplete transaction by running the opposite SQL command during startup."

Correct the statement in two or three sentences.

### Exercise 5 — Checkpoint trade-off

An administrator reduces the time between checkpoints.

Describe one possible recovery benefit and two possible costs during normal operation.

### Exercise 6 — Identify the recovery type

For each situation, choose crash recovery, archive/PITR recovery, or standby recovery:

- A server process stops unexpectedly, and the same data directory is started again.
- A database is restored from a physical base backup and WAL replay stops at a chosen time.
- A second server continuously replays WAL received from a primary.

### Exercise 7 — Version-aware monitoring

You run a query against **pg_stat_recovery** on a PostgreSQL 17 server and receive an error saying the relation does not exist.

Is this evidence of corruption? What should you check?

### Exercise 8 — Unsafe repair

A server reports that required WAL is missing. Someone suggests manually deleting the remaining WAL files and running **pg_resetwal**.

Explain why this is unsafe and name two safer first steps.

---

## Answer Guidance

### Exercise 1

The WAL contains the recovery information for the changes. PostgreSQL uses the checkpoint's redo location and replays the required WAL records to bring the data files forward. Under the normal synchronous commit behaviour, a successful commit response is not returned until the required local WAL flush has completed.

### Exercise 2

No. PostgreSQL uses the checkpoint information to find the REDO starting location. It scans forward from that location rather than replaying the database's entire WAL history from its first segment.

### Exercise 3

Transaction A is treated as committed because its commit record is present in the recovered WAL. Transaction B did not successfully commit, so its row versions are not visible as committed results. The existence of physical change records for B is not proof of a successful commit.

### Exercise 4

PostgreSQL's ordinary crash-recovery process replays WAL records forward; it does not perform conventional undo-log replay by executing the opposite SQL command for each incomplete transaction. Transaction status and MVCC visibility ensure that work without a successful commit is not exposed as committed data.

### Exercise 5

A shorter checkpoint interval can reduce the amount of WAL that must be replayed after a crash. It can increase checkpoint-related disk I/O and can increase WAL volume because pages may need new full-page images after more frequent checkpoints.

### Exercise 6

- Unexpected stop and restart of the same data directory: crash recovery.
- Restore from a physical base backup to a selected time: archive/PITR recovery.
- A second server continuously replaying WAL from a primary: standby recovery.

### Exercise 7

No. **pg_stat_recovery** was introduced in PostgreSQL 19. Check the server's major version and use monitoring facilities supported by that version.

### Exercise 8

Deleting WAL files can remove the records PostgreSQL needs for recovery and can destroy evidence that helps diagnose the problem. **pg_resetwal** resets WAL and control information and is a last-resort specialist tool, not a normal fix. Safer first steps include preserving a copy of the data directory and logs, identifying the exact missing WAL segment, checking the configured archive and backup sources, and asking the responsible DBA to assess the recovery path.

---

## Knowledge Assessment

Try to answer each question without looking back at the lesson.

1. Why can a database require crash recovery even though it uses transactions?
2. What does a checkpoint guarantee about data pages before its checkpoint record?
3. Where does PostgreSQL find the latest checkpoint information during startup?
4. What is the checkpoint's REDO location used for?
5. Why does PostgreSQL scan WAL forward during crash recovery?
6. What is a full-page image designed to protect against?
7. Does a WAL update record prove that its transaction committed?
8. What is the role of a commit record?
9. How do transaction status and MVCC relate to visibility after recovery?
10. Why is PostgreSQL crash recovery described as redo-oriented?
11. Why is it misleading to say that PostgreSQL runs an opposite SQL command for every incomplete transaction?
12. What can make crash recovery take longer?
13. How can a shorter checkpoint interval affect normal operation?
14. What is the difference between crash recovery and point-in-time recovery?
15. What is the purpose of recovery.signal in PostgreSQL 19?
16. What is the purpose of standby.signal?
17. Which PostgreSQL 19 view can show information about an ongoing recovery state?
18. Why can pg_stat_recovery return no rows?
19. Why is WAL alone not a replacement for a base backup?
20. Why should pg_resetwal not be used as an ordinary startup repair tool?

### Answers and Explanations

1. **Because a crash can interrupt data-page writes after some WAL records have been generated.** The database must reconcile the data files with the durable recovery log before normal use.
2. **The relevant dirty data pages for changes before that checkpoint have been flushed to their permanent files.** Later changes may still need redo.
3. **It reads pg_control and then the checkpoint record.** The control file stores the checkpoint location needed to find the record.
4. **It identifies where the REDO scan should start.** This avoids replaying the entire lifetime of the database.
5. **WAL is an ordered stream of changes.** Replaying forward from a known checkpoint brings the data files toward the latest consistent state.
6. **It helps protect against torn page writes.** A full-page image can restore a complete page if a crash interrupted a page write.
7. **No.** A transaction can write physical change records and still fail before it commits.
8. **It records that a transaction committed.** Under normal durable settings, PostgreSQL waits for the required WAL flush before returning success.
9. **MVCC uses transaction identity and status to decide which row versions are visible.** Physical redo does not automatically make an incomplete transaction logically committed.
10. **Because PostgreSQL replays WAL forward during normal crash recovery.** It does not use a conventional undo-log replay phase for incomplete transactions.
11. **Because that describes a different recovery design.** PostgreSQL combines WAL redo with transaction status and MVCC visibility rather than running reverse SQL statements as its normal crash-recovery method.
12. **The amount of WAL to replay, storage speed, the number of pages needed, workload, and recovery optimisations** can all influence elapsed time.
13. **It can shorten the possible redo distance but increase checkpoint I/O and full-page-image WAL volume.**
14. **Crash recovery uses an existing cluster and its WAL after an unexpected stop; PITR restores a base backup and replays archived WAL to a chosen target.**
15. **It requests targeted archive recovery.** Recovery target settings then determine where replay should stop.
16. **It requests standby mode.** The server continues replaying WAL from an upstream server or archive.
17. **pg_stat_recovery.** It was introduced in PostgreSQL 19.
18. **The server may not be in recovery, or the account may lack pg_read_all_stats privileges.**
19. **WAL must be replayed from an appropriate base state.** If the cluster itself is lost, a valid base backup is needed.
20. **Because it resets WAL and control information and can discard recovery information.** PostgreSQL documents it as a last-resort tool for specialist use.

---

## Lesson Summary

Crash recovery is how PostgreSQL restores a consistent database state after an unexpected stop. The server reads checkpoint information from pg_control, locates the checkpoint record, and replays WAL forward from its REDO location.

The most important ideas are:

- A checkpoint is a recovery milestone, not a transaction commit and not a backup.
- The checkpoint's REDO location tells PostgreSQL where the WAL scan should begin.
- WAL REDO brings data files forward to a consistent state.
- A transaction's physical change records do not prove that it committed.
- PostgreSQL uses transaction status and MVCC visibility to keep uncommitted work from appearing as committed data.
- PostgreSQL's normal crash recovery is redo-oriented; do not confuse it with textbook undo-log replay.
- Archive/PITR recovery and standby recovery are different workflows from ordinary crash recovery.
- PostgreSQL 19 adds pg_stat_recovery; version-check monitoring queries before using them.
- Preserve logs and data files when diagnosing failure. Do not manually delete WAL or treat pg_resetwal as a normal repair command.
- Crash recovery is not a backup. A tested backup-and-restore plan protects against losing the cluster itself.

### The One-Sentence Test

PostgreSQL recovers from an unexpected stop by finding the latest checkpoint, replaying the required WAL records forward, and using transaction status and MVCC to ensure that only committed work is visible as committed data.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Crash recovery | Automatic recovery that brings an existing PostgreSQL cluster to a consistent state after an unexpected stop. |
| Checkpoint | A WAL recovery milestone where relevant earlier dirty data pages have been flushed and a checkpoint record is written. |
| REDO | Replaying logged changes forward to bring data pages up to date. |
| Redo location | The WAL position recorded by a checkpoint from which the recovery REDO scan begins. |
| pg_control | A small control file containing critical cluster state, including the location of the latest checkpoint. |
| Commit record | A WAL record marking successful transaction commit. |
| Incomplete transaction | A transaction that did not successfully commit before the interruption. |
| MVCC | Multi-Version Concurrency Control; PostgreSQL's mechanism for managing row versions and visibility. |
| Transaction status | Information indicating whether a transaction is in progress, committed, or aborted. |
| pg_xact | PostgreSQL's transaction-status storage area. |
| Full-page image | A complete page image recorded in WAL to help protect against torn page writes. |
| Torn page | A database page whose write was interrupted before the entire page was stored. |
| Archive recovery | Recovery using a base backup and archived WAL records. |
| PITR | Point-in-time recovery; replaying WAL to a selected recovery target. |
| Standby recovery | Continuous WAL replay on a standby server following a primary. |
| recovery.signal | Signal file used to request targeted archive recovery. |
| standby.signal | Signal file used to request standby mode. |
| pg_stat_recovery | PostgreSQL 19 monitoring view for recovery state. |
| pg_controldata | Utility that displays low-level control information from a PostgreSQL data directory. |
| pg_resetwal | Last-resort utility for resetting WAL and control information when a cluster cannot start due to corruption. |

## Further Reading

The following official PostgreSQL 19 references were used to verify this lesson:

- [PostgreSQL — WAL Internals](https://www.postgresql.org/docs/19/wal-internals.html): pg_control, checkpoint records, redo locations, and WAL replay.
- [PostgreSQL — WAL Configuration](https://www.postgresql.org/docs/19/wal-configuration.html): checkpoint behaviour, redo starting points, and recovery prefetching.
- [PostgreSQL — Write Ahead Log Settings](https://www.postgresql.org/docs/19/runtime-config-wal.html): recovery settings, recovery.signal, standby.signal, and recovery targets.
- [PostgreSQL — Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/19/continuous-archiving.html): base backups, archived WAL, and PITR.
- [PostgreSQL — Monitoring Database Activity](https://www.postgresql.org/docs/19/monitoring-stats.html): the PostgreSQL 19 pg_stat_recovery view.
- [PostgreSQL — Transactions and Identifiers](https://www.postgresql.org/docs/19/transaction-id.html): transaction IDs and transaction status.
- [PostgreSQL — System Information Functions](https://www.postgresql.org/docs/19/functions-info.html): pg_xact_status() and snapshot information.
- [PostgreSQL — pg_resetwal](https://www.postgresql.org/docs/19/app-pgresetwal.html): why this utility is a last-resort option.
- [PostgreSQL — COMMIT](https://www.postgresql.org/docs/19/sql-commit.html): transaction completion and durability.
- [PostgreSQL — Transactions Tutorial](https://www.postgresql.org/docs/19/tutorial-transactions.html): transaction atomicity and visibility.

**Next lesson:** Backup and Restore, Practiced — create a recoverable backup, restore it into a separate practice environment, and verify that the restored database contains the expected data.
