---
lesson_id: SYSTEM-DESIGN-CH07-L02
title: "Transactions, Locks and Isolation Anomalies"
chapter_id: SYSTEM-DESIGN-CH07
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,database,transactions,concurrency"
---

# Transactions, Locks and Isolation Anomalies

## Lesson Summary

Transactions protect database work, but concurrent transactions can still interact in ways that surprise a developer. Isolation levels define what a transaction can observe; locks coordinate conflicting operations; and deadlocks can abort work. This lesson traces concurrent inventory updates and explains how isolation changes correctness and throughput.

## Why This Lesson Matters

A transaction that works correctly in a single-user test may fail when several requests arrive together. Two customers may both believe the last item is available. A balance update may overwrite a newer value. A long-running transaction may hold locks that slow unrelated requests. System design must account for both the correctness guarantee and the operational cost of achieving it.

## Prerequisites

- Chapter 6: ACID, constraints, transaction boundaries and the lost-update concept.
- Chapter 5: idempotency keys and retry rules.
- Basic SQL transaction statements: BEGIN, COMMIT, ROLLBACK.

## Learning Objectives

By the end, you should be able to:
- explain Read Committed, Repeatable Read and Serializable isolation;
- distinguish row locks from predicate-based conflict protection;
- trace a lost update or oversell schedule;
- identify a deadlock and reduce its likelihood;
- design bounded transaction retries that preserve business correctness.

## Concurrency and MVCC

A **concurrent transaction** overlaps in time with another transaction. Databases need a way to let independent work proceed while preventing conflicting work from corrupting facts.

PostgreSQL uses **Multiversion Concurrency Control (MVCC)**. Rather than making every reader wait for every writer, it keeps row versions so a statement can read a consistent snapshot. A transaction sees data according to its isolation level and snapshot rules. This supports high concurrency, but MVCC does not remove the need to protect business invariants. A transaction can still make a bad decision if its rules are not correctly encoded.

The exact isolation behavior varies between database products. The examples below describe PostgreSQL's documented behavior; always confirm the semantics of the database engine and version you deploy.

## Read Committed and Repeatable Read

**Read Committed** is PostgreSQL's default isolation level. Each statement sees rows committed before that statement began. A later SELECT in the same transaction can therefore see commits that happened after an earlier SELECT.

Imagine a transaction reads inventory as 1. Another transaction updates inventory and commits. The first transaction runs another SELECT; under Read Committed, that later statement can see the committed value. This statement-level snapshot behavior is useful for many ordinary application operations, but code must not assume that all reads inside one transaction see an identical snapshot.

**Repeatable Read** in PostgreSQL provides a stable snapshot for the transaction: later statements continue to see the database state as of the transaction snapshot, rather than seeing other transactions' later commits. It prevents non-repeatable reads and, in PostgreSQL, also prevents phantom reads. However, a stable snapshot is not a universal guarantee that every possible business rule is serializable. Write-skew patterns can still matter; PostgreSQL may raise an error when concurrent updates conflict with the snapshot.

Do not memorize isolation names as a single identical behavior across all database engines. Their implementations and edge cases differ. Use the engine's isolation documentation and test the anomaly your business rule must prevent.

## Serializable Isolation

**Serializable** is the strongest standard isolation level. The intended guarantee is that successfully committed concurrent transactions have an outcome equivalent to some serial order, as though they had run one at a time. This can simplify reasoning about invariants involving multiple rows or predicates.

In PostgreSQL, Serializable Snapshot Isolation detects dangerous read/write dependency patterns. It may abort a transaction with a serialization failure rather than allowing an unsafe outcome. The application must be prepared to retry the entire transaction after a serialization failure. The retry must repeat all database reads and decisions, because the original snapshot is no longer valid.

Serializable is not "always slower" or "always faster". It adds monitoring and possible retry costs, but can avoid some explicit blocking locks. It is appropriate when the invariant is difficult to protect through a narrow conditional update or explicit lock. Measure contention and retry frequency.

## Row Locks and Predicate Locks

A **row lock** coordinates transactions that intend to modify or explicitly lock the same row. In PostgreSQL, `SELECT ... FOR UPDATE` can lock selected rows so another transaction attempting a conflicting row lock or update must wait. This is useful when a transaction must read a value and make a decision based on it.

A **predicate lock** protects a condition or range of rows rather than only one known row. In PostgreSQL Serializable transactions, predicate locks (shown as SIReadLock in diagnostics) are used to detect read/write dependencies that could produce serialization anomalies. These predicate locks do not behave like ordinary blocking row locks; they support the serializable conflict-detection process. Other database engines may implement range or predicate locking differently.

Use the narrowest concurrency mechanism that protects the rule:
- a unique constraint for uniqueness;
- a conditional UPDATE for a counter or inventory decrement;
- a row lock for a known record that must be checked and then changed;
- Serializable for multi-row/predicate invariants that need a serial outcome.

Locks have a cost. Other transactions can wait behind them, and a lock is normally held until the transaction ends. The transaction should perform database work and finish promptly.

## Worked Example: Concurrent Inventory Updates

Assume a concert has one ticket left. Two transactions both want to reserve a ticket.

A dangerous schedule under application-level read-then-write logic is:

| Step | Transaction A | Transaction B |
|---|---|---|
| 1 | Read remaining = 1 | |
| 2 | | Read remaining = 1 |
| 3 | Decide one ticket is available | |
| 4 | | Decide one ticket is available |
| 5 | Insert reservation | |
| 6 | | Insert reservation |
| 7 | Commit | |
| 8 | | Commit |

If the only check happens in application code before either transaction updates the inventory row, both can act on the same old value. A constraint or correct transactional update is needed to prevent oversell.

One approach locks the inventory row:

```sql
BEGIN;

SELECT remaining
FROM event_inventory
WHERE event_id = 'event_9'
FOR UPDATE;

-- Application verifies remaining > 0.
UPDATE event_inventory
SET remaining = remaining - 1
WHERE event_id = 'event_9'
  AND remaining > 0;

-- Check affected-row count, then create one reservation.
INSERT INTO reservations (reservation_id, event_id, buyer_id)
VALUES ('res_51', 'event_9', 'buyer_12');

COMMIT;
```

A second transaction attempting to lock the same row waits. After the first commits, the second sees the current value and must not create a reservation if no ticket remains. The code must check the affected-row count and roll back if the conditional update did not change one row. The unique business rule should also be enforced with appropriate constraints where possible.

Another approach uses a single conditional UPDATE as the atomic guard:

```sql
UPDATE event_inventory
SET remaining = remaining - 1
WHERE event_id = 'event_9'
  AND remaining > 0
RETURNING remaining;
```

If no row is returned, no ticket was allocated. The reservation insert belongs in the same transaction as the successful decrement. This can be simpler than a separate read-and-lock sequence.

## Deadlocks and Transaction Duration

A **deadlock** occurs when transactions wait on one another in a cycle. Suppose A locks account 1 and then requests account 2, while B locks account 2 and then requests account 1. Neither can proceed. PostgreSQL detects deadlocks and aborts one transaction so the other can continue.

Reduce deadlocks by:
- acquiring multiple rows in a consistent order, such as ascending account ID;
- keeping transactions short;
- updating only the rows needed;
- avoiding user interaction, network calls or slow external work while holding locks;
- keeping transaction boundaries explicit;
- handling deadlock and serialization errors deliberately.

Do not call a payment provider, send an email or wait for a human response while holding database locks. If the external action must be coordinated with a database update, use a durable workflow such as an outbox or state machine rather than extending a transaction across a network.

## Retry Without Duplicating Business Effects

A deadlock or serialization failure can require retrying a transaction. Retry the complete database unit, not only the statement that failed, because earlier decisions may have relied on a now-invalid snapshot. Use a bounded retry policy with jitter and a clear response when the retry budget is exhausted.

Do not create a new logical payment or reservation each time the same request is retried. Connect the retry to Chapter 5's idempotency contract. The transaction should either commit one valid effect or return a result that the client can safely resolve. A retry loop must not blindly repeat irreversible external side effects.

## Practical Activity

Create a two-transaction schedule for a ticket inventory row. Show a race under a read-then-write design, then repair it using a conditional update or row lock. Include:
- the initial inventory and required invariant;
- each transaction's reads and writes;
- where the second transaction waits or fails;
- the affected-row check;
- the commit and rollback paths;
- how the API handles a retry with the same idempotency key.

**Expected artefact:** a transaction schedule, SQL-like solution and short explanation of the selected isolation level. State why the design is correct for the stated rule and what happens under concurrent load.

## Common Mistakes and Misconceptions

- **Assuming Read Committed makes a multi-statement decision atomic:** each statement can see a different committed snapshot. Protect the invariant with a single conditional write, lock or suitable isolation.
- **Treating Repeatable Read as identical across databases:** engine behavior differs. Read and test the exact engine's isolation guarantees.
- **Holding locks during an external call:** this increases lock duration and contention. Keep the database transaction short and use a workflow for external work.
- **Retrying deadlocks without idempotency:** the business request may be duplicated. Retry the transaction safely and preserve the logical operation identity.
- **Using Serializable without retry handling:** serializable transactions may be aborted to prevent anomalies. The application must handle serialization failures.
- **Locking too broadly:** unnecessary table or row locks block unrelated work. Use the narrowest protection that is correct.

## Knowledge Check

1. How does PostgreSQL Read Committed differ from Repeatable Read?
2. What does Serializable promise about committed concurrent transactions?
3. Do PostgreSQL Serializable predicate locks behave like ordinary blocking row locks?
4. What creates a deadlock?
5. Why should a transaction avoid waiting for an external HTTP call?

**Answer guidance:** Read Committed uses a new snapshot per statement; PostgreSQL Repeatable Read uses a transaction snapshot. Serializable aims for a serial-equivalent outcome and may abort one transaction. PostgreSQL predicate locks are used to detect conflicts rather than block in the same way as row locks. A cycle of lock waits creates a deadlock. External waits lengthen lock duration and increase contention.

## Assessment and Expected Learning Outcome

You should be able to draw a concurrency schedule, name the anomaly, choose an appropriate protection mechanism and explain the effect on contention and retries. A correct design states what happens when the database rejects or aborts a transaction.

## Glossary

- **MVCC:** Multiversion Concurrency Control; readers see snapshots of row versions.
- **Isolation level:** A transaction's rules for what concurrent changes it can observe.
- **Read Committed:** An isolation level where each statement sees committed data from the statement's start.
- **Repeatable Read:** An isolation level providing a stable transaction snapshot in PostgreSQL.
- **Serializable:** An isolation level that aims for a serial-equivalent committed result.
- **Row lock:** A lock that coordinates conflicting operations on a row.
- **Predicate lock:** A lock representation associated with a condition/range used for conflict detection.
- **Deadlock:** A cycle of transactions waiting for one another's locks.
- **Serialization failure:** An abort required to preserve serializable behavior.

## Further Reading

- PostgreSQL — Transaction Isolation: https://www.postgresql.org/docs/current/transaction-iso.html
- PostgreSQL — Concurrency Control / MVCC: https://www.postgresql.org/docs/current/mvcc.html
- PostgreSQL — Explicit Locking and Deadlocks: https://www.postgresql.org/docs/current/explicit-locking.html
- PostgreSQL — Serialization Failure Handling: https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html

## Topic-Specific Visual

![Transactions, Locks and Isolation Anomalies: concurrent inventory transactions show one request locking and committing the final ticket while the competing transaction waits and is rejected.](../assets/svg/02-transactions-locks-and-isolation-anomalies.svg)

**Figure 7.2:** Isolation and locking turn an unsafe concurrent schedule into a controlled commit or abort.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
