---
chapter_id: DBMS-CH08
chapter_number: 8
title: "Reliability: Logging, Recovery, Replication"
course_id: DBMS
status: in-progress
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
- Explain primary/standby replication and what it does and does not guarantee.

## Prerequisites

Chapter 7 (Transactions and Isolation). Each lesson below states its own starting point.

## Chapter Concepts

1. write-ahead logging
2. checkpoints
3. crash recovery and transaction visibility
4. logical and physical backups
5. restore verification and recovery objectives
6. replication

## Lessons

1. [Write-Ahead Logging](./lessons/01-write-ahead-logging.md) — status: completed
2. [Crash Recovery](./lessons/02-crash-recovery.md) — status: completed
3. [Backup and Restore, Practiced](./lessons/03-backup-and-restore-practiced.md) — status: completed
4. [Replication Concepts](./lessons/04-replication-concepts.md) — status: planned

## Practical Activities

Learners inspect WAL positions and checkpoint behaviour, trace a non-destructive crash-recovery timeline, create a custom-format pg_dump archive, restore it into a separate empty database, verify rows and constraints, and compare logical, physical, and WAL-archiving approaches.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how the log records intent before data changes and why that wins?
- Can you, in your own words and without notes, explain PostgreSQL's checkpoint-based WAL REDO and how MVCC keeps incomplete transactions from appearing as committed?
- Can you, in your own words and without notes, create a database backup, restore it into a separate empty target, and verify expected data and constraints?
- Can you, in your own words and without notes, explain primary/standby replication and what it does and does not guarantee?

## Key Takeaways

- WAL records, the write-ahead rule, LSNs, WAL statistics, and commit durability are taught and practised in Lesson 1.
- Checkpoints, their recovery purpose, and their I/O trade-offs are introduced in Lesson 1; Lesson 2 traces startup recovery from the checkpoint's REDO location and separates physical WAL replay from transaction visibility.
- PostgreSQL crash recovery is redo-oriented: transaction status and MVCC determine whether replayed row versions are visible as committed data.
- Logical backups, physical base backups, and global-object exports protect different scopes; choose the method according to the recovery requirement.
- A backup is proven only by a successful restore and verification against expected results.
- RPO measures acceptable data loss; RTO measures the target time to restore service.
- backup and restore — taught, practised and checked in this chapter.
- replication — taught, practised and checked in this chapter.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
