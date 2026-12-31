# Chapter 20 — Transactions and Concurrency Essentials

**Status:** completed — four learner-facing manuscripts and sixteen original SVG diagrams.

**Purpose:** Coordinate simultaneous database work with transaction boundaries, isolation levels, row locks, and retry-safe writes.

## Learning Outcomes

Learners can define transaction boundaries, use savepoints, explain PostgreSQL MVCC and isolation levels, handle serialization failures, coordinate access with row locks, diagnose waits and deadlocks, use UPSERT with unique constraints, and design idempotent request handling with safe external-event delivery.

## Lesson Index

| Lesson | Title | Manuscript |
|---|---|---|
| 1 | Transaction Boundaries and Savepoints | [Read lesson](lessons/01-transaction-boundaries-and-savepoints.md) |
| 2 | Isolation Levels and Concurrent Reads | [Read lesson](lessons/02-isolation-levels-and-concurrent-reads.md) |
| 3 | Row Locks, Lock Waits, and Deadlocks | [Read lesson](lessons/03-row-locks-lock-waits-and-deadlocks.md) |
| 4 | Idempotent Writes, UPSERT, and Safe Retries | [Read lesson](lessons/04-idempotent-writes-upsert-and-safe-retries.md) |

## Visual Asset Index

- [01 — acid transaction properties](assets/01-acid-transaction-properties.svg)
- [02 — transaction boundary](assets/02-transaction-boundary.svg)
- [03 — savepoint partial rollback](assets/03-savepoint-partial-rollback.svg)
- [04 — autocommit versus explicit transaction](assets/04-autocommit-versus-explicit-transaction.svg)
- [05 — mvcc row versions snapshot](assets/05-mvcc-row-versions-snapshot.svg)
- [06 — isolation levels comparison](assets/06-isolation-levels-comparison.svg)
- [07 — read committed snapshot](assets/07-read-committed-snapshot.svg)
- [08 — serializable retry](assets/08-serializable-retry.svg)
- [09 — conditional update reservation](assets/09-conditional-update-reservation.svg)
- [10 — row locking clause](assets/10-row-locking-clause.svg)
- [11 — skip locked job queue](assets/11-skip-locked-job-queue.svg)
- [12 — deadlock cycle](assets/12-deadlock-cycle.svg)
- [13 — consistent lock order](assets/13-consistent-lock-order.svg)
- [14 — lock wait diagnostics](assets/14-lock-wait-diagnostics.svg)
- [15 — idempotency key ledger](assets/15-idempotency-key-ledger.svg)
- [16 — transactional outbox](assets/16-transactional-outbox.svg)

## Practical Lab

Build a small reservation workflow. Create a capacity row and use a conditional UPDATE with RETURNING to reserve the last available place. Run concurrent sessions to observe lock waits. Use an explicit transaction to insert a reservation only when capacity is successfully decremented. Add a unique idempotency key so a repeated client request cannot create a second reservation. Finally, create an outbox event in the same transaction and design a worker that can retry delivery safely.

## Design Principles

- Put dependent database changes in one short transaction.
- Use constraints and atomic conditional statements to protect invariants.
- Choose isolation based on the business rule, not on a belief that stronger is always better.
- Acquire locks in a consistent order and handle deadlocks.
- Retry complete transactions after transient concurrency failures.
- Make repeated requests safe with unique identities and idempotent processing.
- Coordinate external side effects with an outbox or equivalent mechanism.

## Dependencies

Chapters 6 and 10 — transaction fundamentals, constraints, and update operations.

## References

- [PostgreSQL — Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [PostgreSQL — Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html)
- [PostgreSQL — Transaction Control](https://www.postgresql.org/docs/current/sql-begin.html)
- [PostgreSQL — INSERT / ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html)
- [PostgreSQL — Monitoring Database Activity](https://www.postgresql.org/docs/current/monitoring-stats.html)
