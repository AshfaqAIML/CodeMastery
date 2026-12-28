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
- Take a consistent backup and prove it by restoring it.
- Explain primary/standby replication and what it does and does not guarantee.

## Prerequisites

Chapter 7 (Transactions and Isolation). Each lesson below states its own starting point.

## Chapter Concepts

1. write-ahead logging
2. checkpoints
3. crash recovery and transaction visibility
4. backup and restore
5. replication

## Lessons

1. [Write-Ahead Logging](./lessons/01-write-ahead-logging.md) — status: completed
2. [Crash Recovery](./lessons/02-crash-recovery.md) — status: completed
3. [Backup and Restore, Practiced](./lessons/03-backup-and-restore-practiced.md) — status: planned
4. [Replication Concepts](./lessons/04-replication-concepts.md) — status: planned

## Practical Activities

Learners inspect WAL positions and checkpoint behaviour, trace a non-destructive crash-recovery timeline, inspect checkpoint metadata and server logs, then perform a real backup restore in the later lessons.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how the log records intent before data changes and why that wins?
- Can you, in your own words and without notes, explain PostgreSQL's checkpoint-based WAL REDO and how MVCC keeps incomplete transactions from appearing as committed?
- Can you, in your own words and without notes, take a consistent backup and prove it by restoring it?
- Can you, in your own words and without notes, explain primary/standby replication and what it does and does not guarantee?

## Key Takeaways

- WAL records, the write-ahead rule, LSNs, WAL statistics, and commit durability are taught and practised in Lesson 1.
- Checkpoints, their recovery purpose, and their I/O trade-offs are introduced in Lesson 1; Lesson 2 traces startup recovery from the checkpoint's REDO location and separates physical WAL replay from transaction visibility.
- PostgreSQL crash recovery is redo-oriented: transaction status and MVCC determine whether replayed row versions are visible as committed data.
- backup and restore — taught, practised and checked in this chapter.
- replication — taught, practised and checked in this chapter.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
