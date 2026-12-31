---
lesson_id: SQL-CH20-L02
chapter_id: SQL-CH20
course_id: SQL
title: "Isolation Levels and Concurrent Reads"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 2
tags: [sql, postgresql, isolation, mvcc, concurrency, serializable]
---

# Isolation Levels and Concurrent Reads

![05 mvcc row versions snapshot](../assets/05-mvcc-row-versions-snapshot.svg)

![06 isolation levels comparison](../assets/06-isolation-levels-comparison.svg)

![07 read committed snapshot](../assets/07-read-committed-snapshot.svg)

![08 serializable retry](../assets/08-serializable-retry.svg)

![09 conditional update reservation](../assets/09-conditional-update-reservation.svg)

## Why This Lesson Matters

A database is often serving many users at the same time. One transaction may read an account balance while another updates it. A report may scan orders while a checkout inserts a new order. A reservation service may check available seats while another customer is attempting to reserve the last seat.

The database must decide what each transaction is allowed to see. Isolation levels define guarantees about the relationship between concurrent operations. Choosing an isolation level that is too weak can allow anomalies; choosing one that is stronger can increase retries or reduce concurrency.

PostgreSQL uses multiversion concurrency control (MVCC). Readers generally work with a snapshot of committed row versions rather than blocking every writer. This makes concurrent reads efficient, but it does not eliminate every concurrency problem.

## Learning Objectives

- Explain MVCC and snapshots.
- Distinguish Read Committed, Repeatable Read, and Serializable in PostgreSQL.
- Understand non-repeatable reads, phantom-like changes, and serialization anomalies.
- Recognise that PostgreSQL's Read Uncommitted behaves as Read Committed.
- Use explicit isolation settings.
- Handle serialization failures by retrying the complete transaction.
- Avoid assuming that a transaction's first SELECT always defines its snapshot.

## MVCC: Multiple Row Versions

When a transaction updates a row, PostgreSQL generally creates a new row version rather than overwriting the old version in place. A transaction's snapshot determines which committed row versions it can see. This allows a reader and writer to proceed concurrently in many situations.

MVCC does not mean that every transaction sees the same snapshot. The snapshot policy depends on the isolation level. In Read Committed, each command gets a new snapshot. In Repeatable Read and Serializable, the transaction uses a stable snapshot established by its first non-transaction-control statement.

A snapshot is not a promise that every business decision remains valid. If an application reads a value, makes a decision, and later writes based on that decision, it may need a lock, a conditional update, or Serializable isolation.

## Read Committed

Read Committed is PostgreSQL's default isolation level. Each statement sees data committed before that statement began. Two SELECT statements in the same transaction can therefore see different committed values.

Imagine transaction A reads a stock count. Transaction B changes and commits the count. A's next SELECT can see the new count because it receives a new snapshot.

~~~sql
BEGIN ISOLATION LEVEL READ COMMITTED;

SELECT quantity
FROM inventory
WHERE product_id = 10;

-- Another session updates and commits this row.

SELECT quantity
FROM inventory
WHERE product_id = 10;

COMMIT;
~~~

The second query can return a different value. This is a non-repeatable read. Read Committed is often sufficient for ordinary application queries, but a multi-step decision must not assume that repeated reads are stable.

A single UPDATE statement also has concurrency semantics that differ from a separate SELECT followed by UPDATE. PostgreSQL waits when necessary and re-evaluates the WHERE condition against the updated row version. A conditional UPDATE can therefore be safer than application-side read-modify-write logic.

## Repeatable Read

In PostgreSQL, Repeatable Read provides a stable transaction snapshot. Repeated queries see the same committed snapshot, so a concurrent transaction's later commit does not appear in subsequent ordinary reads within the current transaction.

~~~sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT quantity
FROM inventory
WHERE product_id = 10;

-- A concurrent session may commit a change.

SELECT quantity
FROM inventory
WHERE product_id = 10;

COMMIT;
~~~

The two reads see the same snapshot. PostgreSQL's implementation also prevents phantom reads at this level, which is stronger than the minimum SQL standard definition of Repeatable Read. However, Repeatable Read can still permit serialization anomalies in certain multi-row business rules. A stable snapshot alone does not guarantee that concurrent transactions behave as if they ran one at a time.

If a Repeatable Read transaction tries to update a row that another transaction has changed since its snapshot began, PostgreSQL can abort it with a serialization failure. The application should retry the entire transaction when that is safe.

## Serializable

Serializable is the strongest standard isolation level. PostgreSQL uses Serializable Snapshot Isolation (SSI) to detect dangerous dependency patterns and abort transactions when necessary to prevent outcomes that cannot be explained by a serial execution order.

~~~sql
BEGIN ISOLATION LEVEL SERIALIZABLE;

-- Read the facts required by a business rule.
-- Perform the related writes.
-- Commit if PostgreSQL finds the transaction serializable.

COMMIT;
~~~

Serializable does not mean transactions never run concurrently or never fail. It means committed results are equivalent to some serial ordering. To preserve this guarantee, PostgreSQL may raise a serialization failure. The application must be prepared to retry the complete transaction, including all reads and decisions that led to its writes.

Retrying only the final UPDATE is not enough. The decision may have been based on an earlier snapshot that is no longer valid.

## Isolation Comparison

| Isolation level | Snapshot behaviour in PostgreSQL | Important consequence |
|---|---|---|
| Read Uncommitted | Behaves as Read Committed | Dirty reads are not allowed |
| Read Committed | New snapshot per statement | Repeated reads can differ |
| Repeatable Read | Stable transaction snapshot | Concurrent updates can cause transaction aborts; phantoms prevented |
| Serializable | Stable snapshot plus SSI conflict detection | Transactions may abort to prevent non-serializable outcomes |

PostgreSQL does not expose dirty reads at Read Uncommitted; it treats that level as Read Committed.

## A Concurrent Business Rule

Suppose a booking system has a capacity limit of 20. A fragile design reads the current booking count, checks whether it is below 20, and then inserts a booking. Two concurrent transactions can both read 19 and both insert, producing 21.

A direct conditional update of a capacity row can serialize the decision:

~~~sql
CREATE TEMP TABLE event_capacity (
    event_id integer PRIMARY KEY,
    remaining integer NOT NULL CHECK (remaining >= 0)
);
INSERT INTO event_capacity VALUES (1, 1);

UPDATE event_capacity
SET remaining = remaining - 1
WHERE event_id = 1
  AND remaining > 0
RETURNING remaining;
~~~

The UPDATE succeeds for at most one transaction when only one unit remains. The application must verify whether a row was returned. The check and decrement happen in one statement, avoiding a separate vulnerable read and write. If a booking row must also be inserted, place both operations in a transaction and roll back if the decrement returned no row.

## Serialization Failures and Retries

Applications using Repeatable Read or Serializable must handle SQLSTATE 40001 (serialization_failure). A retry should:
1. Start a new transaction.
2. Re-read all data relevant to the decision.
3. Reapply the business logic.
4. Perform the writes.
5. Commit.
6. Retry only a bounded number of times with a sensible backoff policy.

A retry is safe only when the transaction's external effects are controlled. Do not send a payment request or email inside a transaction and then blindly repeat it after a serialization failure. Use idempotency keys, an outbox, or another coordination pattern.

## Choosing an Isolation Level

Use Read Committed when each statement can make its decision using its own current committed view, and constraints or atomic statements protect invariants. Use Repeatable Read when a transaction needs a stable view across several reads. Use Serializable when correctness depends on a multi-row rule that cannot be safely expressed through constraints, conditional writes, or explicit locks.

Stronger isolation is not automatically better. It may cause additional retries. Test the actual workload and implement retry handling before relying on Serializable.

## Common Mistakes

- Assuming Read Committed gives one snapshot for the whole transaction.
- Assuming Repeatable Read in PostgreSQL permits phantom reads.
- Assuming Serializable means no transaction can be aborted.
- Retrying only the statement that failed rather than the whole transaction.
- Performing external side effects before a transaction is known to have committed.
- Using a read-then-write sequence when a conditional UPDATE can enforce the rule atomically.
- Treating isolation as a substitute for unique and check constraints.

## Practice Exercises

1. Explain why two SELECT statements can differ in Read Committed.
2. Compare PostgreSQL Repeatable Read with its Read Committed level.
3. Explain why Serializable transactions can fail.
4. Write a conditional update that reserves one remaining seat.
5. Describe a safe retry process for SQLSTATE 40001.

## Worked Answers

1. Each Read Committed statement gets a new snapshot.
2. Repeatable Read keeps a stable transaction snapshot and prevents phantoms in PostgreSQL.
3. SSI detects dependency patterns that could produce a non-serializable result and aborts a transaction.
4. UPDATE event_capacity SET remaining = remaining - 1 WHERE event_id = 1 AND remaining > 0 RETURNING remaining.
5. Roll back, begin a new transaction, repeat all reads and writes, and use bounded retries with controlled external effects.

## Summary

PostgreSQL's MVCC lets readers and writers work concurrently using row versions and snapshots. Read Committed takes a new snapshot per statement; Repeatable Read uses a stable snapshot; Serializable additionally detects dangerous dependency patterns. Stronger isolation can require full-transaction retries. Use atomic conditional writes and constraints where possible, and never assume that a read-based decision remains valid without concurrency control.

## Key Terminology

- **MVCC:** Multiversion concurrency control, which maintains row versions for concurrent access.
- **Snapshot:** The committed database state visible to a transaction or statement.
- **Non-repeatable read:** A repeated read returns a changed committed value.
- **Serialization anomaly:** A concurrent outcome that cannot be explained by a serial order.
- **SSI:** Serializable Snapshot Isolation, PostgreSQL's serializable conflict-detection approach.
- **SQLSTATE 40001:** Serialization failure code.

## Knowledge Check

1. What is PostgreSQL's default isolation level?
2. Does Read Committed use a new snapshot for each statement?
3. Does PostgreSQL Repeatable Read prevent phantom reads?
4. Can a Serializable transaction be aborted?
5. What should an application retry after SQLSTATE 40001?

**Answers:** 1. Read Committed. 2. Yes. 3. Yes. 4. Yes. 5. The complete transaction, including reads and decisions.

## Further Reading

- PostgreSQL: Transaction Isolation.
- PostgreSQL: MVCC Introduction.
- PostgreSQL: Explicit Locking.
