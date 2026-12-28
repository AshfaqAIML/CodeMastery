---
chapter_id: DBMS-CH07
chapter_number: 7
title: "Transactions and Isolation"
course_id: DBMS
status: completed
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Transactions and Isolation

## Chapter Overview

Deepen the published ACID preview: isolation levels, their anomalies, and the locking machinery that enforces them.

## Why This Chapter Matters

This chapter builds directly on Indexing, Properly (Chapter 6). Deepen the published ACID preview: isolation levels, their anomalies, and the locking machinery that enforces them. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Use begin, commit and rollback to group work into all-or-nothing units.
- Explain dirty, non-repeatable and phantom reads and the levels that prevent them.
- Explain locks and the two-phase discipline that keeps schedules correct.
- Explain deadlock detection and how multi-version concurrency avoids blocking readers.

## Prerequisites

Chapter 6 (Indexing, Properly). Each lesson below states its own starting point.

## Chapter Concepts

1. isolation levels
2. read anomalies
3. locking
4. MVCC

## Lessons

1. [Transactions, Properly](./lessons/01-transactions-properly.md) — status: completed
2. [Isolation Levels and Their Anomalies](./lessons/02-isolation-levels-and-their-anomalies.md) — status: completed
3. [Locking, Two-Phase](./lessons/03-locking-two-phase.md) — status: completed
4. [Deadlocks and MVCC, Gently](./lessons/04-deadlocks-and-mvcc-gently.md) — status: completed

## Practical Activities

Learners use two sessions to reproduce read anomalies, row-lock conflicts, and a deadlock; prevent deadlocks with a consistent lock order; inspect lock waits; compare MVCC snapshots; and observe how VACUUM reclaims obsolete row versions.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, use begin, commit and rollback to group work into all-or-nothing units?
- Can you, in your own words and without notes, explain dirty, non-repeatable and phantom reads and the levels that prevent them?
- Can you, in your own words and without notes, explain locks and the two-phase discipline that keeps schedules correct?
- Can you, in your own words and without notes, explain deadlock detection and how multi-version concurrency avoids blocking readers?

## Key Takeaways

- Transaction boundaries, BEGIN, COMMIT, ROLLBACK, autocommit and savepoints are taught and practised in Lesson 1.
- Dirty reads, non-repeatable reads, phantom reads, PostgreSQL isolation-level behaviour, and write skew are taught and practised in Lesson 2.
- Shared/exclusive locks, PostgreSQL table and row locks, SELECT FOR UPDATE, NOWAIT, SKIP LOCKED, two-phase locking, strict 2PL, and lock monitoring are taught and practised in Lesson 3.
- Deadlock cycles, SQLSTATE 40P01, consistent lock ordering, whole-transaction retry, MVCC row versions and snapshots, VACUUM, and autovacuum are taught and practised in Lesson 4.
- Transactions are grouped into atomic units and completed with deliberate commit or rollback decisions.
- Isolation levels define which concurrent changes a transaction can observe.
- Locks coordinate conflicting changes; 2PL is a theoretical acquire-then-release protocol.
- PostgreSQL detects deadlock cycles and uses MVCC snapshots to let ordinary readers and writers work concurrently.
- VACUUM reclaims obsolete row versions after no active snapshot needs them.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
