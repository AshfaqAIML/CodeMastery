---
lesson_id: SQL-CH20-L03
chapter_id: SQL-CH20
course_id: SQL
title: "Row Locks, Lock Waits, and Deadlocks"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 3
tags: [sql, postgresql, row-locks, deadlocks, concurrency, for-update]
---

# Row Locks, Lock Waits, and Deadlocks

![10 row locking clause](../assets/10-row-locking-clause.svg)

![11 skip locked job queue](../assets/11-skip-locked-job-queue.svg)

![12 deadlock cycle](../assets/12-deadlock-cycle.svg)

![13 consistent lock order](../assets/13-consistent-lock-order.svg)

![14 lock wait diagnostics](../assets/14-lock-wait-diagnostics.svg)

## Why This Lesson Matters

Isolation levels define what transactions can observe, but applications sometimes need to coordinate access to particular rows. A stock reservation, job queue, or bank transfer may require one transaction to claim or modify a row before another transaction proceeds.

PostgreSQL provides explicit row-locking clauses such as FOR UPDATE and FOR NO KEY UPDATE. It also acquires locks automatically for data changes. Locks protect concurrent operations, but they can make transactions wait. If two transactions acquire locks in conflicting orders, a deadlock can occur.

This lesson explains row locks, lock modes, NOWAIT, SKIP LOCKED, lock queues, deadlock prevention, and operational diagnosis.

## Learning Objectives

- Explain why row locks are needed.
- Use SELECT FOR UPDATE and related clauses.
- Distinguish row-level locks from table-level locks.
- Use NOWAIT and SKIP LOCKED appropriately.
- Understand how deadlocks arise.
- Apply consistent lock ordering.
- Inspect lock waits using PostgreSQL system views.

## Automatic and Explicit Locks

PostgreSQL automatically acquires locks when rows are updated or deleted. An UPDATE locks the affected rows so conflicting changes cannot proceed as though no update were happening. Applications can acquire row locks explicitly before making a decision using SELECT ... FOR UPDATE.

~~~sql
BEGIN;

SELECT account_id, balance
FROM account
WHERE account_id = 1
FOR UPDATE;

-- Validate and update the locked row.
UPDATE account
SET balance = balance - 10
WHERE account_id = 1;

COMMIT;
~~~

The row lock is held until the transaction ends. Another transaction trying to update or lock the same row may wait. This can be appropriate when the application must read a row, make a decision, and then update it while preventing another transaction from changing it in between.

Do not lock rows earlier than necessary. Acquire the lock close to the update and commit promptly.

## FOR UPDATE and Other Locking Clauses

The main row-locking clauses include:

- FOR UPDATE: strongest common row lock; conflicts with other row-locking and modification operations on the same row.
- FOR NO KEY UPDATE: weaker than FOR UPDATE and used for updates that do not change key values.
- FOR SHARE: prevents concurrent updates and deletes while allowing compatible shared locks.
- FOR KEY SHARE: protects key values against changes that would affect references.

Most application code begins with FOR UPDATE when it needs exclusive control over a row. More specific modes can improve concurrency, but choose them only when their conflict behaviour is understood.

A locking clause can be combined with a query that identifies the rows:

~~~sql
SELECT job_id, status
FROM job_queue
WHERE status = 'ready'
ORDER BY created_at, job_id
FOR UPDATE;
~~~

This locks the selected rows. A query that selects many rows may hold many locks, so keep the result set small and the transaction short.

## NOWAIT and SKIP LOCKED

NOWAIT tells PostgreSQL not to wait for a conflicting row lock. If a selected row cannot be locked immediately, the statement errors.

~~~sql
SELECT *
FROM job_queue
WHERE job_id = 42
FOR UPDATE NOWAIT;
~~~

SKIP LOCKED skips rows that cannot be locked immediately. It is useful for work queues where multiple workers should claim different available jobs.

~~~sql
BEGIN;

WITH next_job AS (
    SELECT job_id
    FROM job_queue
    WHERE status = 'ready'
    ORDER BY created_at, job_id
    FOR UPDATE SKIP LOCKED
    LIMIT 1
)
UPDATE job_queue AS q
SET status = 'processing',
    started_at = now()
FROM next_job
WHERE q.job_id = next_job.job_id
RETURNING q.*;

COMMIT;
~~~

The row selection and status change occur in one transaction. Multiple workers can run the same pattern and claim different rows without waiting for one another on the same locked job. The queue should also define how abandoned processing jobs are recovered after a worker crash.

SKIP LOCKED intentionally provides an inconsistent view: locked rows are omitted. It is therefore suitable for queue-like coordination, not for general reporting where every qualifying row must be visible.

## Deadlocks

A deadlock occurs when transactions wait on each other in a cycle. Consider two accounts:

- Transaction A locks account 1, then requests account 2.
- Transaction B locks account 2, then requests account 1.

Each waits for a lock held by the other. Neither can proceed. PostgreSQL detects the deadlock and aborts one transaction so the other can continue.

A common prevention rule is to acquire locks in a consistent global order. For example, always lock account rows by ascending account_id.

~~~sql
BEGIN;

SELECT account_id, balance
FROM account
WHERE account_id IN (1, 2)
ORDER BY account_id
FOR UPDATE;

-- Apply the transfer after both rows are locked.
COMMIT;
~~~

Consistent ordering reduces deadlocks, but it does not eliminate every possible lock cycle across a complex application. Keep transactions short, avoid unnecessary locks, and handle deadlock errors by retrying the complete transaction when safe.

## Lock Waits and Timeouts

A lock wait is not necessarily a deadlock. It may simply mean another transaction currently holds a conflicting lock. PostgreSQL's lock_timeout setting can limit how long a statement waits for a lock.

~~~sql
SET LOCAL lock_timeout = '2s';
~~~

SET LOCAL applies within the current transaction. If the lock cannot be acquired before the timeout, PostgreSQL raises an error. The application should treat this as a controlled failure and decide whether to retry, return a conflict, or ask the user to try again.

statement_timeout limits total statement execution time; lock_timeout specifically limits waiting to acquire locks. They solve different operational problems.

## Inspecting Locks

PostgreSQL exposes lock information through pg_locks and activity information through pg_stat_activity. A basic diagnostic query can show sessions waiting on locks:

~~~sql
SELECT
  pid,
  usename,
  state,
  wait_event_type,
  wait_event,
  query
FROM pg_stat_activity
WHERE wait_event_type = 'Lock';
~~~

For deeper analysis, join pg_locks to pg_stat_activity using the process ID and inspect granted versus ungranted locks. Be careful: lock diagnostics can reveal SQL text and operational information, so access should be limited to authorised monitoring roles.

A waiting session is not always the root cause. The blocking transaction may be idle in transaction. Find the blocker, inspect its transaction age and query, and resolve the underlying long-running transaction rather than killing sessions blindly.

## Error Handling and Retries

Deadlock detection commonly reports SQLSTATE 40P01. Lock timeout errors have a different code. A robust application distinguishes transient concurrency errors from validation failures and programming errors.

For a deadlock, retry the entire transaction with a bounded attempt count and small backoff. The transaction must be safe to repeat. If it includes external effects, coordinate those effects with idempotency keys or an outbox.

## Common Mistakes

- Assuming SELECT without a locking clause prevents another transaction from updating the row.
- Holding row locks while performing network requests.
- Locking rows in inconsistent orders.
- Using SKIP LOCKED for reports that require complete results.
- Confusing lock_timeout with statement_timeout.
- Retrying only one statement after a deadlock.
- Killing a waiting session without identifying the blocker.

## Practice Exercises

1. Lock an account row using FOR UPDATE and update it in the same transaction.
2. Explain the difference between NOWAIT and SKIP LOCKED.
3. Design a worker claim query using SKIP LOCKED.
4. Describe a two-row deadlock and a consistent-order prevention strategy.
5. Write a query to inspect sessions waiting on locks.

## Worked Answers

1. Use BEGIN, SELECT ... FOR UPDATE, UPDATE, and COMMIT.
2. NOWAIT errors if the lock is unavailable; SKIP LOCKED omits locked rows.
3. Select the earliest ready job FOR UPDATE SKIP LOCKED LIMIT 1, update its status, and return it.
4. Two sessions lock the same pair in reverse order; always acquire both rows ordered by primary key.
5. Query pg_stat_activity where wait_event_type = 'Lock'.

## Summary

Row locks coordinate concurrent modifications to selected rows. FOR UPDATE is useful for read-then-write workflows, while NOWAIT and SKIP LOCKED support non-waiting and queue-worker patterns. Deadlocks arise from cyclic waits and can be reduced with consistent lock ordering. Diagnose blockers, keep transactions short, and retry whole transactions when transient concurrency errors occur.

## Key Terminology

- **Row lock:** A lock that coordinates conflicting operations on a row.
- **Lock wait:** A session waiting for a conflicting lock to be released.
- **Deadlock:** A cycle of transactions waiting on each other.
- **NOWAIT:** Fail immediately instead of waiting for a conflicting lock.
- **SKIP LOCKED:** Omit rows that cannot be locked immediately.
- **Lock ordering:** A consistent order for acquiring locks across transactions.

## Knowledge Check

1. Which clause locks selected rows for update?
2. What is the difference between NOWAIT and SKIP LOCKED?
3. What is a deadlock?
4. What ordering rule reduces deadlocks?
5. Which view shows current lock information?

**Answers:** 1. FOR UPDATE. 2. NOWAIT errors; SKIP LOCKED omits locked rows. 3. A cycle of lock waits. 4. Acquire resources in a consistent order. 5. pg_locks.

## Further Reading

- PostgreSQL: Explicit Locking.
- PostgreSQL: The Locking Clause.
- PostgreSQL: Monitoring Database Activity.
