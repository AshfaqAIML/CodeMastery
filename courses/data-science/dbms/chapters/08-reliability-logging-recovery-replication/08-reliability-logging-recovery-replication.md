---
chapter_id: DBMS-CH08
chapter_number: 8
title: "Reliability: Logging, Recovery, Replication"
course_id: DBMS
status: completed
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Reliability: Logging, Recovery, Replication

## Chapter Overview

Learn why databases survive crashes: write-ahead logging, checkpointing, backups and replication concepts.

## Why This Chapter Matters

This chapter builds directly on Transactions and Isolation (Chapter 7). Learn why databases survive crashes: write-ahead logging, checkpointing, backups and replication concepts. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how the log records intent before data changes and why that wins.
- Explain PostgreSQL's redo-based crash recovery from a checkpoint, WAL replay, and transaction visibility; compare it with generic redo/undo models.
- Choose and create a suitable PostgreSQL logical backup, then restore it into a separate empty database and verify its contents.
- Explain cluster-wide global-object backups, physical base backups, and how a base backup plus archived WAL supports point-in-time recovery.
- Explain physical streaming replication from WAL generation through standby replay, and distinguish a warm standby from a hot standby.
- Compare physical replication with logical publication/subscription replication, including schema and sequence limitations.
- Explain asynchronous and synchronous replication, commit acknowledgement levels, and the trade-off between latency and durability.
- Monitor replication state, lag, WAL positions, and replication-slot retention.
- Explain promotion, failover, switchover, fencing, split-brain prevention, and why replication does not replace backups.

## Prerequisites

Chapter 7 (Transactions and Isolation). Each lesson below states its own starting point.

## Chapter Concepts

1. write-ahead logging
2. checkpoints
3. crash recovery and transaction visibility
4. logical and physical backups
5. restore verification and recovery objectives
6. physical streaming replication and logical replication
7. synchronous/asynchronous replication, lag, slots, and failover

## Lessons

1. [Write-Ahead Logging](./lessons/01-write-ahead-logging.md) — status: completed
2. [Crash Recovery](./lessons/02-crash-recovery.md) — status: completed
3. [Backup and Restore, Practiced](./lessons/03-backup-and-restore-practiced.md) — status: completed
4. [Replication Concepts](./lessons/04-replication-concepts.md) — status: completed

## Practical Activities

Learners inspect WAL positions and checkpoint behaviour; create and verify a custom-format database backup; compare logical, physical, and WAL-archiving approaches; design a primary/standby topology; compare synchronous and asynchronous replication; inspect replication monitoring views; and reason about lag, slots, promotion, and split-brain safety.

## Knowledge Check

This assessment brings together all four lessons in Chapter 8. It checks whether you can reason about durability, crash recovery, backup and restore, and replication as parts of one reliability plan.

### Assessment Instructions

- **Suggested time:** 50–70 minutes.
- **Total:** 40 points.
- **Part A:** 20 multiple-choice questions, 1 point each.
- **Part B:** 4 applied scenarios, 5 points each.
- Attempt the questions before opening the answer key.
- Unless a question says otherwise, assume a normally configured PostgreSQL server with the usual durable commit behaviour.
- The scenarios are reasoning exercises. Do not deliberately crash a server, promote a standby, delete a replication slot, or change a production configuration to answer them.

A suggested mastery target is **32 out of 40 (80%)**, with no major weakness in the backup or failover scenarios. This is a learning target, not a guarantee that a person is ready to administer a production database.

### Coverage Map

| Questions | Main coverage | Lesson |
|---|---|---|
| 1–5 | WAL, write-ahead rule, commit durability, LSNs and checkpoints | Lesson 1 |
| 6–10 | Startup recovery, WAL replay, transaction visibility and recovery types | Lesson 2 |
| 11–15 | Logical and physical backups, global objects, PITR and restore verification | Lesson 3 |
| 16–20 | Primary/standby roles, acknowledgement, logical replication and slots | Lesson 4 |
| 21–24 | Integrated recovery, backup planning, monitoring and failover safety | All lessons |

---

### Part A — Multiple-Choice Questions

Choose the **one best answer** for each question.

**1. What is the central rule of write-ahead logging?**

A. The changed table page must be written before its log record.

B. The relevant WAL must be safely written before the corresponding changed data page is written to its permanent data file.

C. Every table page must be written immediately after every SQL statement.

D. A database must create a complete backup before every transaction.

**2. Which statement about PostgreSQL WAL is correct?**

A. WAL is simply a text file containing the SQL statements users ran.

B. WAL records contain database information used for recovery and related WAL features; they are not a neat, human-readable SQL history.

C. WAL is another name for a table's primary-key index.

D. WAL contains only SELECT statements.

**3. Under the normal durable commit setting, why can PostgreSQL acknowledge COMMIT before every changed table page has been written to its data file?**

A. PostgreSQL does not need to preserve committed data.

B. The client keeps a copy of every changed page.

C. The required commit WAL has been flushed, so recovery can redo the change if a crash happens before the data page is written.

D. A checkpoint is automatically completed after every transaction.

**4. What does a log sequence number (LSN) identify?**

A. The row number inside a table.

B. The number of transactions currently running.

C. A position in the WAL byte stream.

D. The physical address of a CPU instruction.

**5. What is the main purpose of a checkpoint?**

A. To replace the need for WAL.

B. To establish a recovery point and ensure relevant dirty pages are written, limiting how much WAL must normally be replayed after a crash.

C. To commit every open transaction.

D. To copy the database to another server.

**6. During normal PostgreSQL crash recovery, what is the general starting point for WAL replay?**

A. The first WAL record ever generated by the cluster.

B. The recovery position associated with the most recent usable checkpoint.

C. The last SQL statement sent by an application.

D. The newest table row.

**7. Why does replaying WAL not mean every transaction touched during recovery becomes visible as committed data?**

A. PostgreSQL ignores every WAL record created by a transaction.

B. Transaction status and MVCC visibility rules determine which row versions are visible as committed.

C. PostgreSQL deletes all rows after a crash.

D. Only SELECT statements are replayed.

**8. A transaction changed several pages but the server crashed before the transaction committed. What should the learner conclude?**

A. The transaction must be treated as committed because some pages changed.

B. The transaction is committed if its application process was still running.

C. The changed pages alone do not prove a commit; recovery and transaction-status rules prevent incomplete work from appearing as a committed transaction.

D. PostgreSQL must ask the user to approve every row during startup.

**9. Which description best fits PostgreSQL's ordinary crash recovery?**

A. It is based on replaying WAL changes; it should not be described as a conventional undo-log system that reverses every incomplete transaction with a separate undo log.

B. It restores the newest external backup automatically.

C. It copies all data from a standby server.

D. It reruns every SQL statement from the application's logs.

**10. Which statement correctly distinguishes ordinary crash recovery from point-in-time recovery (PITR)?**

A. They are exactly the same process and require no backup.

B. PITR uses only a logical SQL dump and never needs WAL.

C. Ordinary crash recovery requires a second server, while PITR does not use WAL.

D. Ordinary crash recovery brings the existing cluster through startup recovery; PITR restores a suitable base backup and replays the required archived WAL to a chosen recovery point.

**11. What is the normal scope of pg_dump?**

A. One database, exported as a logical backup.

B. Every database and every cluster-level role, always.

C. Only the PostgreSQL server configuration files.

D. Only the WAL files generated today.

**12. Which tool is appropriate for exporting cluster-wide global objects such as roles and tablespaces?**

A. pg_restore --globals-only

B. pg_dumpall --globals-only

C. EXPLAIN ANALYZE

D. pg_stat_replication

**13. What does pg_basebackup create?**

A. A report of slow SQL queries.

B. A logical export of one selected table.

C. A physical base backup of a PostgreSQL cluster.

D. A list of user passwords in plain text.

**14. What is required for a typical base-backup-and-WAL approach to support point-in-time recovery?**

A. A screenshot of the database dashboard.

B. A usable base backup and the unbroken required sequence of archived WAL through the target recovery point.

C. Only the latest CSV export.

D. A standby server with no stored WAL.

**15. What is the strongest evidence that a backup is usable?**

A. The backup filename contains today's date.

B. The backup file is larger than the previous one.

C. It has been restored into a safe target and the expected schema, rows, relationships and constraints have been verified.

D. The backup command was copied into a text file.

**16. In physical streaming replication, what is the primary's normal role?**

A. It accepts normal read-write transactions and generates WAL that a physical standby can receive and replay.

B. It only stores backups and cannot accept writes.

C. It sends SQL query text to a logical subscriber only.

D. It permanently prevents all other servers from reading.

**17. What is the usual trade-off with asynchronous physical replication?**

A. The primary always waits for the standby to replay every commit.

B. The primary does not wait for a standby acknowledgement for each commit, which can reduce latency but means recent commits may not yet have reached a standby when the primary fails.

C. The standby can never be promoted.

D. Asynchronous replication automatically creates independent backups.

**18. What does synchronous_commit = remote_apply request when synchronous replication is configured and available?**

A. Wait only until the local SQL statement has been parsed.

B. Wait until the remote operating system has received a write request, without waiting for replay.

C. Wait until the synchronous standby has replayed the transaction before reporting commit success.

D. Disable WAL generation on the primary.

**19. Which limitation is important when choosing PostgreSQL logical replication?**

A. Logical replication automatically copies all DDL and sequence increments.

B. Logical replication is identical to a physical copy of the whole cluster.

C. Logical replication cannot publish changes from tables.

D. Schema changes are not automatically replicated as ordinary table changes, and sequence state is not continuously replicated like table-row changes.

**20. Why can a replication slot become an operational risk?**

A. It deletes all WAL as soon as a standby connects.

B. It turns asynchronous replication into synchronous replication.

C. A lagging or disconnected consumer can cause WAL to be retained; if retention grows without control, the primary's disk can fill.

D. It prevents PostgreSQL from recording transaction commits.

---

### Part B — Applied Scenarios

Write your answer in your own words. Use the marking points to check whether your explanation is complete.

**21. The committed order after a crash — 5 points**

An online shop accepts an order. PostgreSQL successfully returns a COMMIT response to the application. A moment later, the server loses power. At the time of the crash, some changed table pages may not yet have reached their permanent data files.

Explain:

1. Why the order can still survive the crash.
2. Which storage record makes recovery possible.
3. What PostgreSQL does during startup.
4. Why the transaction's commit status matters.
5. Why a successful crash recovery is not the same as restoring a backup.

**22. Choose a recovery plan — 5 points**

A small business has one important PostgreSQL database. It must be able to:
- restore that database after accidental data loss;
- recreate cluster-wide roles and tablespaces; and
- recover to a point shortly before an accidental change, when the required recovery data is available.

Propose a suitable combination of PostgreSQL backup methods. Then explain how you would prove that the plan works without overwriting the live source database.

**23. Investigate a lagging standby — 5 points**

A monitoring report shows that a physical standby is behind its primary. The standby's receiver appears connected, but the replay position is behind the received position. A replication slot on the primary is retaining a growing amount of WAL.

Explain:

1. What the difference between received and replayed WAL suggests.
2. Which primary and standby monitoring views you would inspect.
3. Why the growing slot retention matters.
4. Why a lag value alone does not give a guaranteed catch-up time.
5. One safe next step before changing or deleting any replication configuration.

**24. Plan a safe failover — 5 points**

The primary server becomes unreachable. A standby is available, but the team does not yet know whether the old primary is truly powered off or merely disconnected from the network.

Describe a safe decision sequence. Your answer must address:
- how to verify the failure;
- how to prevent the old primary from accepting writes;
- how to decide whether and when to promote the standby;
- how to redirect applications and restore redundancy; and
- why a separate backup plan is still required.

---

### Answer Key and Explanations

Try to complete Part A and Part B before reading this section.

#### Part A — Correct Answers

| Question | Answer | Explanation |
|---|---|---|
| 1 | B | WAL must be durable ahead of the changed data page. This ordering gives recovery the information needed to redo changes. |
| 2 | B | WAL is a PostgreSQL recovery log format, not simply a readable list of SQL statements. |
| 3 | C | With the normal durable commit behaviour, the required commit WAL is flushed. The data page may be written later because recovery can redo its change. |
| 4 | C | An LSN identifies a position in the WAL stream. It is useful for comparing how far WAL has progressed or been received and replayed. |
| 5 | B | A checkpoint establishes a recovery point and writes relevant dirty pages, reducing the amount of WAL normally needed during startup recovery. |
| 6 | B | PostgreSQL uses checkpoint information to determine where recovery should begin replaying WAL. |
| 7 | B | WAL replay restores physical consistency; transaction status and MVCC determine which row versions are visible as committed. |
| 8 | C | A page change by itself is not proof of a committed transaction. PostgreSQL's recovery and visibility rules preserve transaction atomicity. |
| 9 | A | PostgreSQL's standard crash recovery is redo-oriented. Avoid describing it as a textbook system that relies on a conventional undo log for every incomplete transaction. |
| 10 | D | PITR starts from a base backup and uses archived WAL to reach a selected time or recovery target. |
| 11 | A | pg_dump exports one database logically. It does not, by itself, export every cluster-wide global object. |
| 12 | B | pg_dumpall --globals-only exports global objects such as roles and tablespaces. |
| 13 | C | pg_basebackup creates a physical base backup of the cluster rather than a logical SQL dump of one database. |
| 14 | B | A base backup needs the WAL required to make it consistent and to reach the intended recovery target. Missing WAL breaks the required recovery chain. |
| 15 | C | A successful restore and verification provide practical evidence. A file's existence or name is not enough. |
| 16 | A | The primary accepts normal writes and generates WAL. The physical standby receives and replays that WAL. |
| 17 | B | Asynchronous replication avoids waiting for a standby acknowledgement on each commit, but the standby may not have received the newest transactions if the primary fails. |
| 18 | C | remote_apply waits for the synchronous standby to replay the transaction. This can improve read-after-write visibility on that standby, at the cost of additional commit latency. |
| 19 | D | Logical replication does not automatically copy ordinary schema changes or sequence increments as though they were table-row changes. |
| 20 | C | A slot can retain WAL for a consumer that has not advanced. Retained WAL can consume disk space and threaten the primary if not monitored. |

#### Part B — Marking Guidance

**21. The committed order after a crash**

A complete answer should explain that PostgreSQL safely flushed the required commit WAL before acknowledging the durable commit. The table page may still be dirty in memory or not yet written to its data file. During startup, PostgreSQL begins recovery from the relevant checkpoint position and replays WAL. The commit information and transaction visibility rules allow the committed order to be treated as committed after recovery. This repairs the existing cluster; it does not recreate a lost cluster from an independent backup.

Award up to one point for each of these ideas:
- the write-ahead rule and durable commit WAL;
- WAL as the recovery source;
- startup recovery and redo;
- the importance of commit status and MVCC visibility;
- the distinction between crash recovery and backup-based recovery.

**22. Choose a recovery plan**

A strong plan uses complementary methods:
- a logical backup such as pg_dump for the individual database;
- a global-object export such as pg_dumpall --globals-only for roles and tablespaces;
- a physical base backup with a properly maintained, monitored WAL archive when point-in-time recovery is required.

The learner should restore into a separate, empty test target or isolated recovery environment. They should verify schema objects, expected row counts, representative records, relationships, constraints, required roles and application-level behaviour. They should record the restore result and timing. They must not overwrite the live source during the exercise.

Award up to one point for each of these ideas:
- an appropriate logical database backup;
- a separate global-object export;
- a base backup plus the required continuous WAL for PITR;
- a restore into a separate safe target;
- meaningful verification and recorded restore evidence.

**23. Investigate a lagging standby**

If the standby has received WAL beyond the point it has replayed, the receiver is ahead of the replay process. The standby may still be applying received records. The learner should inspect pg_stat_replication on the primary, pg_stat_wal_receiver on the standby, and relevant slot information in pg_replication_slots. They should compare LSN positions and check receiver status, replay progress, network and storage symptoms, and retained WAL.

A growing slot backlog matters because retained WAL consumes storage on the primary. A lag measurement is an observation at a point in time; it does not by itself predict how quickly the standby will catch up. A safe next step is to collect current monitoring evidence and check capacity and configuration before making a controlled operational decision. Deleting a slot blindly can break a consumer's ability to continue from its required position.

Award up to one point for each of these ideas:
- correct interpretation of received versus replayed WAL;
- suitable primary and standby monitoring views;
- explanation of slot-related WAL retention and disk risk;
- recognition that lag is not a guaranteed catch-up estimate;
- a safe evidence-first next step.

**24. Plan a safe failover**

A strong answer does not promote a standby merely because the primary cannot be reached from one location. The team should establish whether the primary is actually unavailable and use a reliable fencing method to ensure it cannot continue accepting writes. Only after the old primary is prevented from acting as a writer should the team select an appropriate standby, review its state and known data loss exposure, and promote it according to the documented procedure.

After promotion, the team should redirect application traffic carefully, verify that the new primary is healthy, monitor replication and application behaviour, and rebuild redundancy. The former primary must not simply be reconnected as a writer; it must be safely rejoined or rebuilt using a suitable procedure. Independent backups and restore tests remain necessary because replication can copy accidental or malicious changes.

Award up to one point for each of these ideas:
- verify the failure rather than assume it;
- fence the former primary to prevent split-brain;
- assess standby suitability and understand possible data loss before promotion;
- redirect applications and safely rebuild standby redundancy;
- retain independent backups and tested restores.

### Review Your Result

| Score | Interpretation | Recommended action |
|---|---|---|
| 36–40 | Strong chapter understanding | Explain the recovery and failover scenarios aloud without notes. |
| 32–35 | Suggested mastery target reached | Review any missed question and repeat the related scenario. |
| 24–31 | Developing understanding | Revisit the weakest lesson, then retake the assessment. |
| 0–23 | More practice needed | Work through all four lessons in order and complete their practical exercises before trying again. |

Do not judge mastery only by the total score. A learner who cannot explain how to restore a backup or prevent split-brain should revisit those areas even when the overall score is high.

### Safe Practical Extension

Without changing a live server, draw a one-page reliability plan for a small application. Label:
- the primary database;
- one physical standby;
- the backup storage location;
- the WAL archive location;
- the monitoring points;
- the person or system responsible for failure detection;
- the fencing step;
- the restore-test schedule.

Use arrows to distinguish WAL replication from backup and restore flows. Add one sentence explaining what would happen if an accidental DELETE were committed and replicated to the standby.

### Chapter Completion Standard

You are ready to continue when you can explain WAL durability and crash recovery, choose and verify a suitable backup strategy, interpret basic replication health, and describe a safe failover sequence. You should be able to do this without confusing replication with backup or assuming that a reachable standby is automatically safe to promote.
## Key Takeaways

- WAL records, the write-ahead rule, LSNs, WAL statistics, and commit durability are taught and practised in Lesson 1.
- Checkpoints, their recovery purpose, and their I/O trade-offs are introduced in Lesson 1; Lesson 2 traces startup recovery from the checkpoint's REDO location and separates physical WAL replay from transaction visibility.
- PostgreSQL crash recovery is redo-oriented: transaction status and MVCC determine whether replayed row versions are visible as committed data.
- Logical backups, physical base backups, and global-object exports protect different scopes; choose the method according to the recovery requirement.
- A backup is proven only by a successful restore and verification against expected results.
- RPO measures acceptable data loss; RTO measures the target time to restore service.
- backup and restore — taught, practised and checked in this chapter.
- Physical replication follows whole-cluster WAL; logical replication distributes selected table changes and does not automatically copy DDL or sequence increments.
- Asynchronous replication can lose transactions not yet received by the standby; synchronous replication adds remote acknowledgement latency.
- Replication slots can retain WAL and fill disk space if consumers fall behind or remain disconnected.
- A safe failover requires a suitable standby, fencing of the old primary, controlled promotion, application routing, and a plan to rebuild redundancy.
- Replication does not replace independent backups and tested restores.
- replication — taught, practised and checked in this chapter.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
