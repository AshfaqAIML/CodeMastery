# SQL Chapter 20 — Completion Report

**Chapter:** 20 — Transactions and Concurrency Essentials  
**Branch:** `content/sql-chapter-15-built-in-functions`  
**Status:** Four learner-facing manuscripts and sixteen original SVG assets committed; review pending.

## Lessons

1. Transaction Boundaries and Savepoints
2. Isolation Levels and Concurrent Reads
3. Row Locks, Lock Waits, and Deadlocks
4. Idempotent Writes, UPSERT, and Safe Retries

The chapter covers ACID, explicit transactions, autocommit, savepoints, PostgreSQL MVCC, Read Committed, Repeatable Read, Serializable, serialization failures, conditional writes, row-lock modes, NOWAIT, SKIP LOCKED, lock timeouts, deadlock prevention and diagnostics, UPSERT, idempotency keys, bounded retries, and the transactional outbox.

## Visual assets

Sixteen SVG diagrams were added under `courses/data-science/sql/chapters/20-transactions-and-concurrency-essentials/assets/`. Each includes an accessible title, description, role, and aria-labelledby reference. All are indexed in the chapter overview and embedded in the relevant lesson manuscripts.

## Repository updates

- Added four completed lesson manuscripts, chapter overview, and sixteen SVG diagrams.
- The canonical syllabus and course documentation are to be updated to **20 materialised chapters / 79 lesson files** (3 preserved published introductions and 76 completed manuscripts).
- The remaining roadmap is **3 chapters / 13 lesson slots** (Chapters 21–23).
- The separate publication adapter remains at 12 chapters / 47 lesson records and is not modified.

## Validation boundary

Content and diagram references have been authored and committed. A full repository audit, TypeScript/lint checks, PostgreSQL execution tests, CI confirmation, and live website rendering remain to be performed. Completion here means canonical manuscript content is authored, not deployed.
