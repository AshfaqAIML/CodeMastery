---
lesson_id: DBMS-CH08-L01
title: "Write-Ahead Logging"
chapter_id: DBMS-CH08
course_id: DBMS
status: completed
order: 1
---

# Write-Ahead Logging

## Why This Lesson Matters

Imagine that you are maintaining a shop's account book. A customer pays ₹2,000. You update the account book, but before the change is safely recorded, the electricity goes out. When the computer restarts, the old account book is still there. The payment appears to have vanished.

Now imagine a safer arrangement. Before changing the main account book, you write a durable note describing the change in a separate journal. If the computer stops unexpectedly, you can use that journal to bring the account book up to date.

Databases use a related idea called **write-ahead logging**, usually shortened to **WAL**.

WAL is one of the main reasons a database can acknowledge a committed transaction without immediately writing every changed table and index page to permanent storage. The database records the changes in a log first. If a crash happens before all changed data pages are written, the database can use the log to restore the missing changes.

This lesson builds on Chapter 7. You learned that COMMIT completes a transaction and that MVCC and locks coordinate concurrent work. Now we add another question:

> How can a database keep a committed transaction safe if the computer loses power before the changed table pages are all written?

The answer begins with WAL.

> **In this lesson:** You will learn the write-ahead rule, the difference between WAL records and data pages, transaction commit and durability, log sequence numbers, full-page images, checkpoints, and the basic WAL settings PostgreSQL uses. The next lesson will walk through crash recovery in more detail.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain write-ahead logging using an everyday example.
- Describe why a database writes log records before the corresponding data pages.
- Distinguish WAL records, WAL buffers, WAL files, and table or index data pages.
- Explain why a transaction can commit without flushing every changed data page.
- Explain the roles of WAL flush, fsync, synchronous_commit, and full_page_writes at an introductory level.
- Explain what a log sequence number (LSN) represents.
- Describe what a checkpoint does and why checkpoints are not the same as commits.
- Explain how checkpoint frequency affects recovery work and I/O.
- Inspect basic WAL activity with PostgreSQL functions and statistics.
- Explain why WAL supports crash recovery, archiving, replication, and point-in-time recovery without treating WAL as a substitute for backups.

## Prerequisites

You should understand:

- Transactions, BEGIN, COMMIT, and ROLLBACK from Chapter 7.
- The idea of a table row being stored on a database page from Chapter 2.
- The basic meaning of a database crash: the database process or computer stops unexpectedly.

No prior knowledge of storage hardware or operating-system internals is required.

---

## Start with the Write-Ahead Rule

A **log** is a record of events or changes. A shop might keep a payment journal, a bank might keep an account activity record, and a database can keep a log describing changes to its stored data.

The key idea in write-ahead logging is the word **ahead**.

A database must make the relevant log information safe before it writes the corresponding changed data page to its main data files.

In plain language:

> Record the change safely first. Write the changed table or index page later.

This is the **write-ahead rule**.

### A familiar example: the shop journal

Suppose a shop has a customer account balance of ₹5,000. The customer pays ₹1,000.

The shop's record keeper wants to reduce the balance to ₹4,000.

A safe order is:

1. Write a journal entry saying that ₹1,000 was received for the account.
2. Make sure that journal entry is safely stored.
3. Update the main account record when the database writes the changed page.
4. If the computer stops before Step 3, use the journal entry to reconstruct the missing change.

The journal is not a second copy of the entire account book. It records the changes needed to recover the main data.

PostgreSQL uses this general design. Its WAL records describe changes to database pages and other database operations. The WAL is kept separately from the main table and index data files.

### Why must the log come first?

Consider the unsafe order:

1. Change a data page in memory.
2. Write the changed page to the data file.
3. Only later record what changed in the log.

If the computer loses power after Step 2 but before Step 3, the data file may contain a change for which the recovery log has no record. The database may not have enough information to recover safely.

Now consider the safe order:

1. Generate a WAL record describing the change.
2. Flush the necessary WAL records to durable storage.
3. Write the changed data page to the data file later.

If a crash happens after Step 2 but before Step 3, the database can use the WAL record to redo the change during recovery.

That is why the log must be written ahead of the changed data page.

---

## WAL Records and Data Pages Are Different Things

To understand WAL, separate two kinds of storage.

### Data pages

A **data page** is a block of database storage that contains table rows or index information. PostgreSQL stores table and index data in its main database files.

When you update a product's price, the corresponding table page becomes changed in the database's shared memory buffers. The page is often called a **dirty page** because it differs from the copy currently stored on disk.

The database does not need to write that page to its permanent data file immediately.

### WAL records

A **WAL record** describes a database change or another event needed for recovery and related WAL features.

For example, an update may create records that allow PostgreSQL to reproduce the relevant page changes during recovery.

WAL is not simply a human-readable list of SQL statements. It is a database-specific log format containing information needed by PostgreSQL. Do not expect to open a WAL file in a text editor and read a neat journal such as "UPDATE products SET price = 550".

### WAL buffers

Before WAL records reach the WAL files, PostgreSQL can hold them in memory in **WAL buffers**.

Think of WAL buffers as a small writing desk where log entries are collected before being written out.

The database needs to ensure that the relevant WAL is flushed before the corresponding changed data page is allowed to reach its permanent data file.

### WAL files and the pg_wal directory

PostgreSQL stores WAL segment files in the `pg_wal` directory inside the database cluster's data directory.

A **WAL segment** is one file in the ordered sequence of WAL files. PostgreSQL normally uses 16 MB segments, although the segment size can be chosen when the cluster is initialized.

Do not treat the WAL directory as a folder of temporary files that you can clean up yourself. PostgreSQL manages WAL files, recycling, archiving, and retention rules. Manually deleting files from `pg_wal` can destroy the database's ability to start or recover.

### Keep these four terms separate

| Term | What it means |
|---|---|
| Data page | A page containing table or index data. |
| WAL record | A log entry describing a change or event. |
| WAL buffer | Memory used to collect WAL records before they are written out. |
| WAL segment | A file that stores a sequence of WAL records on disk. |

The relationship is:

- A transaction changes data pages.
- PostgreSQL generates WAL records describing the changes.
- WAL records pass through WAL buffers.
- WAL is written to WAL segment files.
- The changed data pages can be written to their main data files later.

---

## A Transaction Can Commit Before Its Data Pages Are Written

This is the performance benefit of WAL.

Imagine a cashier accepts a payment. The cashier records the payment safely in the journal, but does not immediately rewrite every page of the customer ledger. The main ledger can be updated later because the journal contains enough information to recover the change.

A database uses the same general principle.

Suppose a transaction changes three different table or index pages:

- Page A contains the customer's account.
- Page B contains the order record.
- Page C contains the inventory quantity.

The transaction does not need to force all three data pages to permanent storage before reporting a successful commit.

Instead, PostgreSQL ensures that the required WAL records, including the commit record, are flushed according to the transaction's durability settings. The main data pages can be written later by background processes or during checkpoints.

If the server crashes after the commit is safely recorded but before every changed data page is written, PostgreSQL can recover the missing page changes from WAL.

### The commit sequence at a high level

A simplified transaction flow looks like this:

1. The transaction modifies data in database memory.
2. PostgreSQL generates WAL records describing those changes.
3. PostgreSQL generates a commit record when the transaction commits.
4. With the normal durable commit configuration, PostgreSQL waits for the required WAL to be flushed to permanent storage.
5. The server reports successful commit to the client.
6. Changed table and index pages can be written to permanent data files later.

This explains why a successful COMMIT does not mean every modified table page has already been written to its final file.

### Why write WAL sequentially?

WAL is appended in order. Writing a sequence of log records is generally more efficient than forcing many scattered table and index pages to disk every time a small transaction commits.

A transaction may touch multiple data pages in different parts of the database, but the log can be written in an ordered sequence.

This reduces the number of random data-page writes needed to acknowledge transactions. It also allows several transactions to share a WAL flush when their commit records become ready together.

The important lesson is not that disk writes disappear. The work is organised differently:

- WAL is written and flushed to protect committed changes.
- Data pages are written later, in a controlled way.
- Recovery can replay WAL if the data pages lag behind.

---

## What Does "Durable" Mean Here?

In Chapter 7, you learned the D in ACID: durability.

**Durability** means that a transaction reported as committed should survive the failures covered by the database's durability configuration.

The word "reported" matters. A client may receive a success response only after the database has met the configured commit requirements.

In PostgreSQL, several settings influence exactly what the server waits for.

### fsync

The PostgreSQL setting `fsync` controls whether PostgreSQL uses the operating system's mechanisms to make updates physically reach durable storage.

With `fsync = on`, PostgreSQL tries to ensure that data required for recovery is safely stored through the relevant system calls or equivalent methods.

Turning `fsync` off can risk unrecoverable data corruption after an operating-system or hardware crash. It is not a normal performance-tuning shortcut for a production database.

### synchronous_commit

The setting `synchronous_commit` controls how much WAL processing must complete before PostgreSQL reports success to the client.

With the normal default `synchronous_commit = on` and no synchronous standby configured, PostgreSQL waits for the local WAL flush before reporting a successful commit.

When asynchronous commit is used, the server may return success before the transaction's WAL is durably flushed. If a crash happens in that short window, recent transactions that had already received success may be lost. PostgreSQL remains consistent, but the latest acknowledged transactions may not be durable.

This is a trade-off between response time and durability. It is not something to change casually.

### Do not confuse these settings

| Setting | Main responsibility |
|---|---|
| fsync | Requests durable storage operations from the operating system and storage system. |
| synchronous_commit | Controls how much WAL progress PostgreSQL waits for before reporting commit success. |
| full_page_writes | Protects against partially written data pages after a crash by logging full page images in relevant cases. |

The settings work together. A database's safety also depends on the operating system, storage device, and hardware truthfully honouring flush requests. A disk that falsely reports a completed flush can undermine the database's durability assumptions.

### A safe rule for learners

Do not turn off `fsync`, `full_page_writes`, or `synchronous_commit` in a real database just to make a demonstration run faster. Learn the normal behaviour first. Performance tuning must start with a clear durability requirement and a measured workload.

---

## Log Sequence Numbers (LSNs)

A WAL stream needs a way to identify exactly where a particular log record sits.

PostgreSQL uses a **Log Sequence Number (LSN)**.

An LSN is a position in the WAL stream, expressed as a byte offset that increases as more WAL is generated.

Imagine a long numbered roll of paper. Each entry has a position, so you can say:

- Start reading at position A.
- Continue until position B.
- The distance between the positions is a measurable amount of log data.

An LSN plays that role.

### Example of two LSN values

A PostgreSQL LSN might look like this:

```text
0/16B6C50
0/16B72A8
```

These values are examples, not fixed addresses.

The second position is later in the WAL stream than the first. PostgreSQL can calculate the number of bytes between two WAL positions.

### Why are LSNs useful?

LSNs help PostgreSQL and administrators:

- Identify the current location in the WAL stream.
- Measure how much WAL has been generated between two points.
- Track the progress of crash recovery.
- Compare how far a standby server has replayed WAL.
- Understand checkpoint and recovery positions.

You do not need to calculate LSNs by hand. PostgreSQL provides functions for reading and comparing them.

### Inspect the current WAL positions

PostgreSQL exposes three LSN positions that describe different stages of WAL processing:

| Function | Position it reports |
|---|---|
| `pg_current_wal_insert_lsn()` | The current insertion position: the logical end of WAL records being generated. |
| `pg_current_wal_lsn()` | The current write position: WAL written out from PostgreSQL's internal buffers. |
| `pg_current_wal_flush_lsn()` | The current flush position: WAL known to have reached durable storage. |

These positions normally move forward in this order: insertion, write, then flush. They can be close together, but they describe different stages.

To inspect all three:

```sql
SELECT
    pg_current_wal_insert_lsn() AS insert_lsn,
    pg_current_wal_lsn() AS write_lsn,
    pg_current_wal_flush_lsn() AS flush_lsn;
```

For measuring the amount of WAL generated by an experiment, capture the insertion position before and after the work. To calculate the distance between two LSNs, use `pg_wal_lsn_diff`:

```sql
SELECT
    pg_wal_lsn_diff(
        '0/16B72A8',
        '0/16B6C50'
    ) AS bytes_between_positions;
```

The numbers are illustrative. The function returns the byte distance between the two positions.

### WAL segment names

An LSN can be converted into the name of the WAL segment that contains it:

```sql
SELECT
    pg_walfile_name(pg_current_wal_lsn()) AS current_wal_file;
```

This is useful for administration and troubleshooting. It does not mean that you should edit, rename, or delete the file yourself.

---

## Full-Page Writes: Protecting Against a Torn Page

A data page is larger than a single small write operation. During a crash, a page write might be interrupted partway through.

Imagine replacing a printed page in a folder. Half of the new page reaches the folder, but power fails before the other half is written. The stored page may contain a mixture of old and new contents.

This is called a **torn page** or partial-page write.

Why is this a problem?

A normal WAL record may describe a small row-level change. If the data page on disk is only partially written, replaying just the small change may not be enough to reconstruct a valid page. The page could be a damaged mixture.

### What full_page_writes does

PostgreSQL normally has `full_page_writes` enabled.

With this setting enabled, the first modification of a data page after each checkpoint causes PostgreSQL to write a full-page image to WAL.

A **full-page image** is a copy of the page contents recorded in WAL. If a crash leaves a partially written page, recovery can use the full-page image to restore a consistent page before applying later changes.

This adds WAL volume, but it protects against partial-page writes.

### Why the first page change after a checkpoint?

A checkpoint establishes a point from which recovery can begin replaying WAL.

If a page is modified for the first time after that checkpoint, a full-page image protects it against a torn write during the period that follows.

After that first image, subsequent WAL records can describe the changes without repeating the entire image for every change to the same page in that checkpoint cycle.

### Full-page images and WAL size

Full-page images can increase the amount of WAL generated. A workload that modifies many different pages after a checkpoint may produce more WAL because each affected page may need its first full-page image.

This is one reason checkpoint frequency and WAL volume are related.

**Do not turn off full_page_writes** merely because a monitoring query shows many full-page images. It is a recovery safety feature. Any change to it requires careful understanding of the storage system's guarantees.

---

## Checkpoints: Making Data Files Catch Up

WAL protects changes even when table and index data pages have not yet been written to their permanent files.

But the database cannot keep every WAL record forever. It needs a process that periodically brings the main data files up to date.

That process uses a **checkpoint**.

A checkpoint is a point in the WAL sequence at which PostgreSQL ensures that data pages modified before that checkpoint have been written to the relevant data files.

Think of the checkpoint like reconciling the main account book with the shop journal. Once the main book has been brought up to date through a particular point, older journal sections may no longer be needed for ordinary crash recovery.

### What happens at a checkpoint?

At a high level:

1. PostgreSQL identifies the checkpoint position in the WAL stream.
2. Dirty data pages that need to be written are flushed to their data files.
3. PostgreSQL writes the checkpoint record into WAL.
4. The checkpoint position is saved so recovery can find where to begin.
5. WAL segments that are no longer required for recovery may be recycled or removed, subject to archiving and other retention needs.

A checkpoint does not mean that a single transaction just committed. Many transactions may have committed since the previous checkpoint.

### Why not checkpoint after every transaction?

Writing all changed data pages after every commit would be expensive.

One transaction may change a few pages, another may change different pages, and several pages may be touched repeatedly. Checkpointing too frequently would increase disk activity and reduce the performance benefit of WAL.

Instead, PostgreSQL allows transactions to commit after their WAL is safely flushed. Data pages are written later through normal background activity and checkpoints.

### How often does PostgreSQL checkpoint?

PostgreSQL starts automatic checkpoints based on time and WAL volume.

Two important settings are:

- `checkpoint_timeout`: the maximum time between automatic checkpoints.
- `max_wal_size`: the approximate WAL volume that can accumulate before PostgreSQL requests a checkpoint.

The PostgreSQL 19 documentation describes defaults of five minutes for `checkpoint_timeout` and 1 GB for `max_wal_size`. These are defaults, not universal recommendations. Actual installations may use different settings.

### The checkpoint trade-off

| More frequent checkpoints | Less frequent checkpoints |
|---|---|
| Usually less WAL to replay after a crash. | Potentially more WAL to replay after a crash. |
| More frequent flushing of dirty data pages. | Less frequent checkpoint-related data-page flushing. |
| Can increase I/O pressure. | Can increase WAL retention and recovery work. |
| Can cause more full-page images over time. | Can reduce repeated full-page-image overhead across a longer interval. |

The correct balance depends on workload, storage performance, WAL generation, recovery objectives, and available disk space.

Do not change checkpoint settings based on one graph or one query. Measure checkpoint frequency, WAL volume, I/O behaviour, and recovery requirements.

### A checkpoint is not a backup

This distinction is essential.

- A checkpoint helps keep data files consistent with the WAL up to a point and bounds crash-recovery work.
- A backup is a separate copy of database contents that can be restored after data loss or damage.
- WAL archiving preserves log history so a backup can be advanced to a later point in time.

A checkpoint does not protect you from someone accidentally deleting a table and then committing that deletion. The next lesson and later backup lessons will explain recovery and restore processes in more detail.

---

## The WAL Pipeline at a Glance

![WAL records are generated before changed data pages are written; checkpoints flush dirty pages and record a recovery starting point](./01-wal-write-order.svg)

Read the flow from left to right:

1. A transaction changes data in memory.
2. PostgreSQL generates WAL records describing the changes.
3. The necessary WAL is flushed according to the commit durability settings.
4. PostgreSQL can report a successful commit.
5. Dirty data pages are written later.
6. A checkpoint records a point from which crash recovery can begin replaying WAL.

The picture is simplified. Real PostgreSQL has multiple processes, buffers, page types, and concurrent transactions. But the ordering rule is the important part.

---

## Inspecting WAL in PostgreSQL

You do not need to be a database administrator to understand basic WAL measurements. PostgreSQL provides SQL functions and statistics views that let you inspect the log stream.

### Read the current WAL location

```sql
SELECT
    pg_current_wal_lsn() AS current_lsn;
```

This returns the current WAL position for the running database server.

### Measure how much WAL was generated between two positions

Run the following in a low-activity learning database:

```sql
SELECT pg_current_wal_insert_lsn() AS before_lsn;

-- Run a small INSERT or UPDATE here.

SELECT pg_current_wal_insert_lsn() AS after_lsn;
```

Copy the two LSN values and compare them:

```sql
SELECT pg_wal_lsn_diff(
    'AFTER_LSN',
    'BEFORE_LSN'
) AS approximate_wal_bytes;
```

Replace the two quoted examples with the actual values returned by your session.

The result is the distance between the WAL positions. It is an approximate measure of the WAL generated during that interval.

**Important:** WAL is generated by the whole PostgreSQL cluster, not just your current session. Other sessions, background processes, and maintenance work may also generate WAL between your two measurements. Use a quiet practice database if you want a clearer experiment.

### Inspect cluster-wide WAL statistics

PostgreSQL provides the `pg_stat_wal` view:

```sql
SELECT
    wal_records,
    wal_fpi,
    wal_bytes,
    wal_buffers_full,
    stats_reset
FROM pg_stat_wal;
```

These fields mean:

| Column | Meaning |
|---|---|
| wal_records | Number of WAL records generated since the statistics were reset. |
| wal_fpi | Number of full-page images generated. |
| wal_bytes | Total amount of WAL generated, in bytes. |
| wal_buffers_full | Number of times WAL data was written because WAL buffers became full. |
| stats_reset | Time when these statistics were last reset. |

These statistics are cumulative for the cluster. They do not belong only to the database or user running the query.

The counters help answer questions such as:

- Is this workload generating a lot of WAL?
- Are full-page images a large part of the log activity?
- How much WAL has been generated since the statistics were reset?

Do not assume that a high WAL byte count is automatically a problem. The database may be doing legitimate work, and backups, replication, checkpoints, and data-modification patterns all influence WAL generation.

### Inspect WAL-related settings

You can read the main WAL settings with:

```sql
SELECT
    name,
    setting,
    unit,
    source
FROM pg_settings
WHERE name IN (
    'wal_level',
    'fsync',
    'synchronous_commit',
    'full_page_writes',
    'checkpoint_timeout',
    'max_wal_size',
    'checkpoint_completion_target'
)
ORDER BY name;
```

This query helps you learn the active configuration without changing anything.

Some parameters require a server restart to change; others can be changed at different configuration scopes. The lesson is only asking you to inspect them, not to tune them.

---

## WAL and the Wider Reliability Story

WAL is not only a crash-safety mechanism.

It is also the foundation for several other reliability features.

### Crash recovery

If the database server stops unexpectedly, PostgreSQL uses WAL to bring the data files to a consistent state during startup.

The next lesson, **Crash Recovery**, will explain this process in more detail, including the role of the checkpoint and redo.

### WAL archiving

A database can archive completed WAL segments to another storage location.

Keeping archived WAL together with a valid base backup makes it possible to restore the backup and replay the logs up to a chosen point in time.

This is called **point-in-time recovery (PITR)**.

The lesson on backup and restore will cover the operational steps. For now, remember that a checkpoint alone is not a backup, and WAL files that have not been archived may not be available after a failure of the database storage itself.

### Replication

A standby server can receive WAL from a primary server and replay the same logged changes.

This is how PostgreSQL supports physical streaming replication and standby recovery.

The replication lesson later in Chapter 8 will explain what a standby can protect against, what it cannot protect against, and the difference between synchronous and asynchronous replication.

### WAL level

PostgreSQL has a setting named `wal_level` that controls how much information is included in WAL.

At a high level:

- `minimal` logs enough for crash recovery, but does not support the normal WAL archiving and replication features.
- `replica` is the normal default level and includes the information needed for WAL archiving and physical replication.
- `logical` includes additional information needed for logical decoding and logical replication.

Do not confuse WAL level with transaction isolation level. They solve completely different problems.

- An isolation level controls the concurrent view a transaction can observe.
- WAL level controls how much information PostgreSQL records in its write-ahead log.

---

## Practical Lab: Observe WAL Before and After Changes

This lab will not crash the database. Deliberately crashing a real database server is not a safe beginner exercise. The next lesson will explain crash recovery using a controlled sequence and recovery model.

Here, you will inspect WAL positions and statistics around ordinary transactions.

> **Use a practice database.** Create a disposable schema named `wal_lab`. If that schema already exists and contains data you need, choose another name rather than dropping it.

### Step 1 — Create a small practice table

```sql
CREATE SCHEMA wal_lab;

CREATE TABLE wal_lab.account_activity (
    activity_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_name text NOT NULL,
    amount numeric(12, 2) NOT NULL,
    activity_type text NOT NULL,
    recorded_at timestamptz NOT NULL DEFAULT now()
);
```

This table records simple account events. PostgreSQL will generate WAL for the table's data changes and its index changes.

### Step 2 — Inspect the current WAL position

```sql
SELECT
    pg_current_wal_lsn() AS before_insert_lsn;
```

Copy the returned LSN value into your notes.

### Step 3 — Insert a few records inside a transaction

```sql
BEGIN;

INSERT INTO wal_lab.account_activity
    (account_name, amount, activity_type)
VALUES
    ('Customer A', 2000.00, 'DEPOSIT'),
    ('Customer B', 750.00, 'DEPOSIT'),
    ('Customer A', -500.00, 'WITHDRAWAL');

COMMIT;
```

The database has committed the transaction. Its data pages do not all need to be flushed to their final data files at the moment COMMIT returns.

### Step 4 — Read the new WAL position

```sql
SELECT
    pg_current_wal_lsn() AS after_insert_lsn;
```

Copy the value.

Compare the two positions, replacing the placeholders:

```sql
SELECT pg_wal_lsn_diff(
    'AFTER_INSERT_LSN',
    'BEFORE_INSERT_LSN'
) AS wal_bytes_generated;
```

The returned number is the byte distance between the two WAL positions. Other cluster activity may contribute to this difference.

### Step 5 — Update one record

Capture a new position:

```sql
SELECT pg_current_wal_insert_lsn() AS before_update_lsn;
```

Now update one row:

```sql
BEGIN;

UPDATE wal_lab.account_activity
SET amount = 2100.00
WHERE account_name = 'Customer A'
  AND activity_type = 'DEPOSIT';

COMMIT;
```

Capture the position again:

```sql
SELECT pg_current_wal_insert_lsn() AS after_update_lsn;
```

Compare the two LSNs with `pg_wal_lsn_diff`.

You should see that the database generated additional WAL for the update and the index or related storage work required by the table.

The exact amount depends on the database state, row layout, indexes, and other activity. Do not expect one fixed byte count.

### Step 6 — Inspect the cluster WAL statistics

```sql
SELECT
    wal_records,
    wal_fpi,
    pg_size_pretty(wal_bytes) AS wal_generated,
    wal_buffers_full,
    stats_reset
FROM pg_stat_wal;
```

Record the values.

These counters cover the whole cluster since the statistics were last reset. They may include WAL produced by other activity, so interpret them as monitoring information rather than as a precise measurement of only your table.

### Step 7 — Inspect active WAL and checkpoint settings

```sql
SELECT
    name,
    setting,
    unit
FROM pg_settings
WHERE name IN (
    'wal_level',
    'fsync',
    'synchronous_commit',
    'full_page_writes',
    'checkpoint_timeout',
    'max_wal_size'
)
ORDER BY name;
```

Write down which settings are enabled and their current values.

Do not change them for this lab.

### Step 8 — Inspect the practice data

```sql
SELECT *
FROM wal_lab.account_activity
ORDER BY activity_id;
```

Confirm that the inserted and updated values are present.

### Step 9 — Clean up the practice schema

When you no longer need the experiment:

```sql
DROP SCHEMA wal_lab CASCADE;
```

This deletes only the disposable practice schema you created for the lab.

---

## Common WAL Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Assuming COMMIT means every changed table page has been written to its final file. | WAL allows the commit to be durable before all data pages are written. | Separate WAL durability from data-page flushing. |
| Assuming WAL is a readable SQL audit log. | WAL is a database-specific recovery and replication log format. | Treat it as structured recovery information, not a list of SQL statements. |
| Deleting old files from pg_wal manually. | PostgreSQL manages WAL retention and recycling; deleting files can break recovery or server startup. | Use supported backup, archive, replication, and retention procedures. |
| Assuming a checkpoint is the same as a commit. | A checkpoint flushes dirty data pages and records a recovery point; it does not commit one transaction. | Learn the separate roles of transaction commit and checkpoint. |
| Assuming a checkpoint is a backup. | A checkpoint does not protect against accidental deletion or loss of the storage device. | Maintain and test proper backups. |
| Turning off fsync for speed. | It can risk unrecoverable data corruption after system or hardware failure. | Keep the normal durability protections unless there is a carefully controlled reason. |
| Turning off full_page_writes after seeing many full-page images. | The setting protects against torn pages after a crash. | Understand the storage and recovery implications before changing it. |
| Assuming pg_stat_wal reports only the current database's work. | The view reports cluster-wide statistics. | Interpret the counters in the context of all activity on the server. |
| Treating every LSN difference as WAL from one statement. | Other sessions and background activity may add records between measurements. | Measure in a quiet test environment and describe the result as approximate. |

## Practice Exercises

Attempt these questions before reading the answer guidance.

### Exercise 1 — Explain the write-ahead rule

A database changes a data page in memory. It has not yet written the page to its permanent data file.

What must happen to the corresponding WAL before the database is allowed to write that changed page to its data file? Explain why.

### Exercise 2 — Commit and data pages

A transaction changes four data pages and commits successfully. The server crashes before all four pages have been written to their data files.

How can the database still recover the committed changes?

### Exercise 3 — Identify the terms

Match each description to the correct term:

- An in-memory area used to collect log records.
- A file containing an ordered part of the WAL stream.
- A position in the WAL stream measured as a byte offset.
- A page containing table rows or index information.

### Exercise 4 — Explain LSNs

What does an LSN represent? Why can PostgreSQL use the difference between two LSNs to estimate WAL bytes generated?

### Exercise 5 — What does a checkpoint do?

Explain why a checkpoint writes dirty data pages and records a recovery point. Why is it not the same as committing a transaction?

### Exercise 6 — Checkpoint frequency

A database administrator reduces the checkpoint interval substantially.

Name one possible benefit and two possible costs.

### Exercise 7 — Full-page writes

Why does PostgreSQL write a full-page image on the first modification of a page after a checkpoint when full_page_writes is enabled?

### Exercise 8 — Durability settings

Explain the difference between fsync and synchronous_commit in simple language.

### Exercise 9 — WAL versus backup

A database has WAL files but no usable base backup. Can the administrator assume those WAL files alone are a complete replacement for a backup? Explain.

### Exercise 10 — Monitoring

Why might pg_wal_lsn_diff show more WAL bytes than the changes made by the statement you are testing?

---

## Answer Guidance

### Exercise 1

The WAL records describing the changes must be flushed to durable storage before the corresponding changed data page is written to its permanent data file. If a crash happens after the page write, the database must have the log information needed to recover safely.

### Exercise 2

The committed transaction's WAL records, including its commit information, provide the durable record of the changes. During recovery, PostgreSQL can replay the required WAL to bring data pages up to date. The next lesson explains the recovery process step by step.

### Exercise 3

- In-memory area for log records: WAL buffers.
- Ordered file in the WAL stream: WAL segment.
- Byte offset in the WAL stream: LSN.
- Page containing rows or index entries: data page.

### Exercise 4

An LSN identifies a byte position in the WAL stream. PostgreSQL can subtract two positions to calculate the byte distance between them, giving an estimate of how much WAL lies between those locations.

### Exercise 5

A checkpoint ensures that data pages changed before the checkpoint have been written to the relevant data files and records where recovery can begin replaying WAL. It covers many transactions and is not a success or failure decision for one particular transaction.

### Exercise 6

A shorter interval can reduce the amount of WAL that must be replayed after a crash. It can also increase checkpoint-related disk I/O and increase WAL volume due to more frequent full-page images after checkpoints.

### Exercise 7

A crash can interrupt a page write and leave a torn page. A full-page image gives recovery a complete page image so it can restore a consistent page before applying later WAL changes.

### Exercise 8

fsync asks the operating system and storage system to make required writes durable. synchronous_commit controls how much WAL progress PostgreSQL waits for before returning a successful commit response to the client. They work together but are not the same setting.

### Exercise 9

No. WAL is designed to be replayed from an appropriate base state, such as a valid physical backup, for crash recovery or point-in-time recovery. WAL alone is not a general backup replacement.

### Exercise 10

WAL is generated by the whole cluster, not only one SQL statement. Other sessions, background activity, checkpoints, and maintenance operations may create WAL between the two LSN measurements.

---

## Knowledge Assessment

Try to answer each question before reading its explanation.

1. What does WAL stand for?
2. What is the central write-ahead rule?
3. What problem can occur if a changed data page reaches disk before the corresponding WAL is safely stored?
4. What is the difference between a WAL record and a data page?
5. Where does PostgreSQL store WAL segment files?
6. What is a WAL buffer?
7. Why does PostgreSQL not have to flush every changed table page at transaction commit?
8. What is the role of the commit record in WAL?
9. What does fsync do?
10. What does synchronous_commit control?
11. What does an LSN represent?
12. What is a full-page image?
13. Why does full_page_writes matter after a checkpoint?
14. What is a checkpoint?
15. Which settings help control automatic checkpoint frequency?
16. Why can more frequent checkpoints increase I/O?
17. Is a checkpoint the same as a backup?
18. What is the purpose of pg_stat_wal?
19. Does WAL level mean the same thing as transaction isolation level?
20. Why should administrators never manually delete files from pg_wal?

### Answers and Explanations

1. **Write-Ahead Logging.** It is PostgreSQL's log-based method for protecting data changes and supporting recovery.
2. **The relevant WAL records must be safely stored before the corresponding changed data page is written to its permanent data file.**
3. **A crash could leave changed data on disk without the log information needed to recover it safely.** WAL must come first.
4. **A WAL record describes a change; a data page contains table or index data.** One is the recovery log, the other is the main database content.
5. **In the pg_wal directory inside the database cluster's data directory.**
6. **WAL buffers are memory used to hold log records before they are written out to WAL files.**
7. **Because the WAL contains enough information to redo changes after a crash.** The data pages can be written later.
8. **The commit record marks the transaction's commit in the WAL stream.** Under normal durable settings, PostgreSQL waits for the required WAL flush before reporting success.
9. **fsync asks the operating system and storage system to make required writes durable.** Disabling it can risk data corruption after a system or hardware crash.
10. **It controls how much WAL processing must complete before PostgreSQL reports commit success.** Asynchronous commit can return success earlier but may lose very recent transactions after a crash.
11. **An LSN is a byte position in the WAL stream.** It identifies where log records occur in the ordered log.
12. **A full-page image is a copy of a complete data page stored in WAL.** It helps restore a page if a crash interrupts a page write.
13. **It protects against torn pages.** The first page modification after a checkpoint can log the full page, allowing recovery to reconstruct a consistent page.
14. **A checkpoint is a WAL recovery point at which the relevant dirty data pages have been flushed to their data files.**
15. **checkpoint_timeout and max_wal_size.** They influence when PostgreSQL begins automatic checkpoints.
16. **More frequent checkpoints flush dirty data pages more often and can generate additional full-page images.**
17. **No.** A checkpoint helps bound crash recovery; a backup is a separate recoverable copy of the database.
18. **pg_stat_wal reports cluster-wide WAL activity statistics**, including WAL records, full-page images, and bytes generated.
19. **No.** WAL level controls how much information PostgreSQL writes to WAL. Isolation level controls what concurrent transactions can observe.
20. **PostgreSQL manages WAL retention and recycling.** Manual deletion can remove information needed for recovery, archiving, or replication and can prevent the server from starting correctly.

---

## Lesson Summary

Write-ahead logging protects database changes by recording the necessary log information before the corresponding changed data pages are written to their permanent files.

Remember:

- WAL records describe changes; data pages contain table and index information.
- PostgreSQL stores WAL in ordered segment files under pg_wal.
- The required WAL must be flushed before the corresponding dirty data page is written.
- A transaction can commit after its required WAL is durable even though some changed data pages will be written later.
- fsync and synchronous_commit contribute to the durability guarantee in different ways.
- LSNs identify byte positions in the WAL stream.
- full_page_writes protects against torn page writes by logging a full-page image on the first page modification after a checkpoint.
- A checkpoint flushes dirty data pages and establishes a recovery point; it does not commit a transaction and is not a backup.
- PostgreSQL uses checkpoint_timeout and max_wal_size to help schedule checkpoints.
- pg_stat_wal and LSN functions help administrators observe WAL activity.
- WAL supports crash recovery, archiving, replication, and point-in-time recovery when combined with suitable backups.
- Never manually delete files from pg_wal.

### The One-Sentence Test

WAL lets PostgreSQL record changes safely before writing the corresponding data pages, so committed work can be recovered even if the server crashes before every page reaches its main data file.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| WAL | Write-Ahead Logging: a log of database changes used for durability and recovery. |
| Write-ahead rule | The relevant WAL must be stored safely before the corresponding changed data page is written. |
| WAL record | A database log entry describing a change or event. |
| WAL buffer | Memory that temporarily holds WAL records before they are written out. |
| WAL segment | A file containing an ordered part of the WAL stream. |
| Data page | A storage page containing table rows or index data. |
| Dirty page | A page in memory that has changed compared with its on-disk copy. |
| LSN | Log Sequence Number: a byte position in the WAL stream. |
| Full-page image | A complete data-page copy recorded in WAL to protect against torn page writes. |
| Torn page | A page that may have been only partly written when a crash occurred. |
| fsync | A mechanism that asks the operating system and storage system to make writes durable. |
| synchronous_commit | PostgreSQL setting controlling how much WAL processing is awaited before reporting commit success. |
| Checkpoint | A recovery point at which relevant dirty data pages have been flushed to their data files. |
| checkpoint_timeout | PostgreSQL setting controlling the maximum time between automatic checkpoints. |
| max_wal_size | Approximate WAL volume threshold that can cause PostgreSQL to request a checkpoint. |
| WAL level | Setting controlling how much information PostgreSQL records in WAL. |
| WAL archiving | Saving completed WAL segments for backup and point-in-time recovery. |
| PITR | Point-in-time recovery: restoring a backup and replaying WAL to a chosen time or recovery target. |

## Further Reading

These official PostgreSQL 19 references were used to verify the behaviour and settings in this lesson:

- [PostgreSQL — Write-Ahead Logging](https://www.postgresql.org/docs/19/wal-intro.html): the write-ahead rule, commit durability, and the basic purpose of WAL.
- [PostgreSQL — WAL Internals](https://www.postgresql.org/docs/19/wal-internals.html): LSNs, WAL segments, and recovery starting positions.
- [PostgreSQL — WAL Configuration](https://www.postgresql.org/docs/19/wal-configuration.html): checkpoints, checkpoint intervals, and full-page writes.
- [PostgreSQL — Write Ahead Log Settings](https://www.postgresql.org/docs/19/runtime-config-wal.html): fsync, synchronous_commit, full_page_writes, wal_level, and checkpoint configuration.
- [PostgreSQL — Asynchronous Commit](https://www.postgresql.org/docs/19/wal-async-commit.html): the durability trade-off when using asynchronous commit.
- [PostgreSQL — WAL Statistics](https://www.postgresql.org/docs/19/monitoring-stats.html): the pg_stat_wal view and its counters.
- [PostgreSQL — System Administration Functions](https://www.postgresql.org/docs/19/functions-admin.html): WAL LSN functions and WAL file helpers.
- [PostgreSQL — Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/19/continuous-archiving.html): how base backups and archived WAL support PITR.

Next lesson: **Crash Recovery** — what PostgreSQL does after an unexpected shutdown, how it uses the latest checkpoint, and how WAL records are replayed to bring the database back to a consistent state.
