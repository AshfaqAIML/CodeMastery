---
lesson_id: DBMS-CH07-L03
title: "Locking, Two-Phase"
chapter_id: DBMS-CH07
course_id: DBMS
status: completed
order: 3
---

# Locking, Two-Phase

## Why This Lesson Matters

In the previous lesson, you saw how concurrent transactions can read the same data and make decisions that conflict. Isolation levels define what each transaction is allowed to observe. But databases also need a way to coordinate operations that want to change the same data.

Imagine two people trying to reserve the same cinema seat. Both look at the screen and see seat C12 as available. If both are allowed to confirm the booking independently, the same seat may be sold twice.

A cinema attendant could temporarily put a "being reserved" card on the seat while completing one customer's booking. The second attendant sees that the seat is being handled and must wait or choose another seat.

A database uses a similar coordination tool called a **lock**. A lock is a control that limits which other transactions may perform conflicting operations on a database object while a transaction is using it.

This lesson has two connected goals:

1. Understand locks and the way PostgreSQL uses them to coordinate concurrent database work.
2. Understand **two-phase locking (2PL)**, a general protocol that explains how a disciplined acquire-and-release pattern can guarantee conflict-serializable schedules.

The distinction matters. Two-phase locking is a database theory protocol. PostgreSQL provides automatic and explicit table-level and row-level locking, alongside multi-version concurrency control (MVCC). Do not assume that PostgreSQL has a switch called "enable 2PL" or that every PostgreSQL read must lock rows.

> **In this lesson:** You will learn shared and exclusive locks, lock compatibility, row and table locks, PostgreSQL's SELECT FOR UPDATE, lock waiting, NOWAIT, SKIP LOCKED, the growing and shrinking phases of 2PL, strict 2PL, and basic lock monitoring.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain a lock using a practical example.
- Distinguish shared locks from exclusive locks.
- Explain why locks must be compatible or conflicting.
- Distinguish PostgreSQL table-level locks from row-level locks.
- Use SELECT FOR UPDATE to protect a row while a transaction makes a decision.
- Explain what happens when a conflicting transaction must wait.
- Use NOWAIT and SKIP LOCKED for the specific situations where they are appropriate.
- Explain the growing and shrinking phases of two-phase locking.
- Distinguish basic 2PL, strict 2PL, and rigorous 2PL.
- Explain why 2PL does not by itself prevent deadlocks.
- Inspect waiting sessions and blockers with PostgreSQL monitoring functions.

## Prerequisites

You should understand transactions and BEGIN, COMMIT, and ROLLBACK from Lesson 1; the read anomalies from Lesson 2; and basic SELECT and UPDATE statements. You should also know that two separate database connections can run transactions at the same time.

---

## What Is a Lock?

A **lock** is a coordination mechanism that restricts conflicting operations while a transaction is using a database object.

Think of a lock as a sign placed on a shared resource:

- A sign saying "reading" may allow other people to read at the same time.
- A sign saying "exclusive work in progress" prevents other people from making conflicting changes until the work is finished.

In a database, the resource may be a particular row, a whole table, or another database object. PostgreSQL also provides advisory locks for application-defined resources.

### Why are locks needed?

Suppose a store has one last copy of a book. Two customers try to buy it at almost the same time. Both transactions read that one copy is available. If neither coordinates with the other, both may attempt to complete the purchase.

A lock lets one transaction reserve the right to make a conflicting change first. The other transaction must wait, fail immediately, or skip the locked item depending on the operation and chosen option.

A lock does not decide whether the purchase is valid. The application and database constraints still define the rules. The lock controls the order in which conflicting operations can proceed.

### A lock is not the same as an isolation level

An isolation level is the transaction's overall rule for observing concurrent work. A lock is a concrete coordination mechanism that may be acquired automatically or requested explicitly.

| Concept | Main question |
|---|---|
| Isolation level | What view of concurrent changes may this transaction observe? |
| Lock | Which conflicting operations must wait or be prevented while this resource is being used? |
| Two-phase locking | In what order may a transaction acquire and release locks? |

---

## Shared Locks and Exclusive Locks

Database textbooks often introduce two basic lock types: **shared locks** and **exclusive locks**.

A shared lock is like allowing several people to read the same library book at the same time. They are not changing it, so their access can be shared.

An exclusive lock is like taking the only copy of a form away for editing. While one person holds the exclusive lock, another person cannot hold a conflicting shared or exclusive lock on the same item.

### Shared lock (S)

A **shared lock** normally protects a read operation from conflicting writes. Several transactions may hold shared locks on the same item simultaneously.

Example:

- Session A reads a row under a shared lock.
- Session B also reads that row under a shared lock.
- Both can proceed because the locks are compatible.

### Exclusive lock (X)

An **exclusive lock** is used when a transaction needs to change an item or protect it from conflicting access. Only one transaction can hold a conflicting exclusive lock on the same item at a time.

Example:

- Session A holds an exclusive lock on a row.
- Session B requests a shared or exclusive lock on that row.
- Session B must wait or use a no-wait option that reports an error.

### Basic compatibility table

This is the simple shared/exclusive model used in database theory:

| Requested lock | Existing shared lock | Existing exclusive lock |
|---|---:|---:|
| Shared (S) | Compatible | Conflict |
| Exclusive (X) | Conflict | Conflict |

The table answers one question: can both lock requests be granted on the same item at the same time?

- Shared with shared: yes.
- Shared with exclusive: no.
- Exclusive with shared: no.
- Exclusive with exclusive: no.

Real database systems often have more than two lock modes. PostgreSQL has several table-level and row-level lock modes with their own compatibility rules. The simple S/X model is a teaching foundation, not a complete description of every PostgreSQL lock.

---

## Table-Level Locks and Row-Level Locks

A database may need to protect a whole table, or only a particular row.

### Table-level lock

A **table-level lock** protects a table as an object. For example, dropping a table changes the table itself. PostgreSQL must prevent incompatible operations from using that table while the structural change takes place.

PostgreSQL automatically acquires table-level locks for SQL commands. Some examples:

| SQL operation | Common table-level lock |
|---|---|
| Ordinary SELECT | ACCESS SHARE |
| INSERT, UPDATE, DELETE, MERGE | ROW EXCLUSIVE |
| SELECT ... FOR UPDATE | ROW SHARE, plus row-level locks |
| DROP TABLE | ACCESS EXCLUSIVE |

One confusing detail: PostgreSQL's table-level mode named ROW EXCLUSIVE is still a **table-level lock**. The word "ROW" in that name does not mean it is a row-level lock.

PostgreSQL uses the least restrictive table-level lock mode needed for the command. Most SELECT statements can run while ordinary data changes take place. Only ACCESS EXCLUSIVE conflicts with an ordinary SELECT that does not request row locking.

You do not need to memorise every PostgreSQL table lock mode yet. Learn the distinction first:

- Table-level locks protect table operations and table structure.
- Row-level locks protect individual rows from conflicting writers or lockers.

### Row-level lock

A **row-level lock** protects an individual row from conflicting operations.

Imagine a table with 10,000 products. Two users may update different products at the same time. The database does not need to make every update wait simply because both users are working in the same table.

If one transaction locks product row 100, another transaction may still update product row 900. The conflict is on the same row, not automatically on the whole table.

In PostgreSQL, row-level locks block writers and other lockers on the same row. They do not normally block an ordinary SELECT that does not request a row lock. This is one of the important ways MVCC allows readers and writers to work concurrently.

### Automatic locks

You usually do not need to write a LOCK command for every update. PostgreSQL automatically acquires suitable locks for normal operations:

- UPDATE and DELETE lock the rows they change.
- INSERT creates rows and acquires the required locks.
- Ordinary SELECT acquires a table-level ACCESS SHARE lock.
- SELECT ... FOR UPDATE requests row-level locks on the rows it returns.

The database handles the automatic coordination. Explicit locking is useful when an application must reserve or protect a row before deciding what to do next.

---

## SELECT FOR UPDATE: Protect a Row Before Acting

A common application problem is "read, decide, update".

Suppose a customer wants to reserve a seat. Your application must:

1. Check that the seat exists.
2. Check that it is still available.
3. Assign it to the customer.
4. Confirm the reservation.

A simple SELECT followed by UPDATE leaves a gap between reading and changing the row. Another transaction may act during that gap.

PostgreSQL offers a locking query:

```sql
SELECT *
FROM seats
WHERE seat_no = 'C12'
FOR UPDATE;
```

The FOR UPDATE clause asks PostgreSQL to lock the returned rows so that conflicting writers or lockers cannot proceed on those rows until the transaction ends.

Use it inside an explicit transaction:

```sql
BEGIN;

SELECT seat_no, status
FROM seats
WHERE seat_no = 'C12'
FOR UPDATE;

-- Check that the seat is still available.
-- If it is, perform the reservation update.

UPDATE seats
SET status = 'reserved'
WHERE seat_no = 'C12'
  AND status = 'available';

COMMIT;
```

The transaction first obtains the row lock, then checks the row, and then updates it. Another transaction trying to make a conflicting change to that row must wait until the first transaction commits or rolls back.

**Important:** FOR UPDATE does not mean that every SELECT in the database is blocked. An ordinary SELECT can normally still read a committed version of the row. The lock prevents conflicting writers and lockers, not ordinary MVCC reads.

### Other PostgreSQL row-lock modes

PostgreSQL provides four row-locking strengths in its SELECT locking clause:

| Clause | Plain-language purpose |
|---|---|
| FOR UPDATE | Strong row lock for operations that may change the row. |
| FOR NO KEY UPDATE | Strong lock for updates that do not change key values in ways relevant to key references. |
| FOR SHARE | Shared row lock that prevents conflicting updates and deletes. |
| FOR KEY SHARE | Weaker lock that protects key values against changes that would affect certain foreign-key relationships. |

For this beginner lesson, focus on FOR UPDATE and understand that PostgreSQL has more specific modes for internal and advanced use.

---

## What Happens When Two Transactions Need the Same Row?

A conflicting lock request normally waits until the transaction holding the lock finishes.

Think of two people trying to edit the same spreadsheet cell. The first person has the edit permission. The second person's edit request waits.

In PostgreSQL:

- Session A obtains a row lock.
- Session B requests a conflicting lock on the same row.
- Session B waits.
- Session A commits or rolls back.
- Session B proceeds, or discovers that the row no longer matches its search condition.

That last point is important. The transaction that waited must not assume that the data is unchanged. PostgreSQL rechecks relevant conditions after waiting for a concurrent update.

For example, if Session B runs:

```sql
UPDATE seats
SET status = 'reserved',
    passenger_name = 'Bilal'
WHERE seat_no = 'C12'
  AND status = 'available';
```

and Session A has already reserved C12 before committing, Session B's update may affect zero rows after it wakes up. The condition status = 'available' is no longer true.

This is why conditional updates are useful even when explicit locks are used. A lock coordinates access; the WHERE condition checks that the business rule still holds.

---

## NOWAIT and SKIP LOCKED

Sometimes waiting is not the right behaviour.

PostgreSQL provides two options for row-locking SELECT statements:

- NOWAIT: report an error immediately if a selected row cannot be locked at once.
- SKIP LOCKED: ignore rows that are currently locked and return other qualifying rows.

### NOWAIT — fail instead of waiting

Use NOWAIT when the application wants to try to obtain a lock but must not wait.

```sql
BEGIN;

SELECT *
FROM seats
WHERE seat_no = 'C12'
FOR UPDATE NOWAIT;

COMMIT;
```

If another transaction already holds a conflicting row lock on C12, PostgreSQL reports an error rather than waiting.

If the command is inside an explicit transaction and raises an error, the transaction enters the failed state. Roll it back before using that session for further work.

NOWAIT is useful when an application would rather show "seat is currently being processed" than keep the user waiting.

### SKIP LOCKED — take another available item

Imagine a warehouse has a queue of orders to pack. Several workers should pick different orders. If one order is already being handled, another worker can skip it and pick a different available order.

A PostgreSQL query can do this:

```sql
SELECT job_id, payload
FROM jobs
WHERE status = 'pending'
ORDER BY job_id
FOR UPDATE SKIP LOCKED
LIMIT 1;
```

The query returns a row that it can lock immediately, skipping rows locked by other transactions.

This can be useful for queue-like work distribution where several workers claim jobs concurrently.

However, SKIP LOCKED provides an inconsistent view of the data. It is not a general replacement for a normal SELECT. Use it only when skipping locked rows is part of the intended application design.

### A caution about table locks

NOWAIT and SKIP LOCKED apply to the row-level locks requested by the SELECT clause. The ordinary table-level lock required by the query is still acquired in the normal way. If the table-level lock itself conflicts with another operation, the query may still need to wait.

---

## Two-Phase Locking (2PL)

So far, we have discussed the locks a database uses. Now we turn to a protocol that explains how transactions should acquire and release locks.

**Two-phase locking (2PL)** is a concurrency-control protocol. It divides a transaction's lock activity into two phases:

1. Growing phase: the transaction may acquire locks, but it may not release any.
2. Shrinking phase: the transaction may release locks, but it may not acquire any new locks.

The rule is simple:

> Once a transaction releases its first lock, it must not obtain another lock.

Imagine collecting all the keys you need before leaving a locked room. You may gather more keys while you are still collecting. But once you start returning keys, you cannot go back and ask for another one.

### Growing phase

During the **growing phase**, a transaction can acquire new locks and, in some implementations, upgrade a lock to a stronger mode. It cannot release a lock yet.

Example:

- Acquire a shared lock on Account A.
- Acquire an exclusive lock on Account B.
- Acquire a shared lock on Account C.

All of these acquisitions happen in the growing phase.

### Lock point

The **lock point** is the moment when a transaction acquires its final lock.

After this point, it cannot acquire any additional locks under 2PL.

The lock point is important in the theory behind 2PL. Transactions can be ordered by their lock points to explain a conflict-serializable schedule.

### Shrinking phase

During the **shrinking phase**, the transaction can release locks. It cannot acquire any new lock after it has released the first one.

Example:

- Release the shared lock on Account A.
- Release the exclusive lock on Account B.
- Release the shared lock on Account C.

Once the first release happens, the transaction is in the shrinking phase.

### The 2PL timeline

![Two-phase locking growing and shrinking phases](./03-two-phase-locking.svg)

The number of locks held grows during the first phase. At the lock point, the transaction has acquired all locks it will need. It then releases locks during the shrinking phase.

### A valid 2PL example

| Step | Action | Phase |
|---|---|---|
| 1 | Acquire shared lock on A. | Growing |
| 2 | Acquire exclusive lock on B. | Growing |
| 3 | Acquire shared lock on C. | Growing |
| 4 | Lock point: final lock acquired. | Boundary |
| 5 | Release lock on A. | Shrinking |
| 6 | Release lock on B. | Shrinking |
| 7 | Release lock on C. | Shrinking |

The transaction never acquires a new lock after it begins releasing them. This follows 2PL.

### An invalid 2PL example

| Step | Action | Result |
|---|---|---|
| 1 | Acquire shared lock on A. | Growing phase |
| 2 | Acquire exclusive lock on B. | Growing phase |
| 3 | Release lock on A. | Shrinking phase begins |
| 4 | Request a new shared lock on C. | Violates 2PL |

Step 4 is not allowed because the transaction has already entered the shrinking phase.

### What does 2PL guarantee?

In the standard database theory model, 2PL guarantees **conflict serializability**.

A schedule is conflict-serializable when the overlapping operations can be rearranged into a serial order without changing the result of conflicting operations.

You do not need to prove the theory mathematically here. Understand the practical idea:

- Transactions can overlap.
- Conflicting operations are disciplined by locks.
- The two-phase rule constrains when locks can be obtained and released.
- This produces a schedule equivalent to an acceptable one-at-a-time ordering for conflicting operations.

### What 2PL does not guarantee

Two-phase locking does not mean that transactions cannot deadlock. Two transactions can each hold a lock that the other needs. Both may wait forever unless the database detects the deadlock and aborts one of them.

It also does not automatically make every transaction short or efficient. A transaction may hold locks for too long, cause waiting, and reduce throughput.

Deadlocks and their resolution are the subject of the next lesson.

---

## Basic 2PL, Strict 2PL, and Rigorous 2PL

The basic 2PL rule guarantees conflict serializability, but different variants hold locks for different lengths of time.

### Basic 2PL

Basic 2PL follows the growing and shrinking phases. A transaction may release locks before it commits, as long as it does not acquire any new lock afterwards.

This creates a possible problem: another transaction may read or depend on a value written by a transaction that later aborts. The second transaction may then need to be rolled back too. This is called a **cascading rollback**.

### Strict 2PL

**Strict two-phase locking** holds exclusive locks until the transaction commits or aborts.

That means another transaction cannot read or overwrite data written by an uncommitted transaction through a conflicting operation.

Strict 2PL prevents cascading rollbacks caused by reading or overwriting uncommitted writes. It is a common theoretical protocol for making recovery simpler.

### Rigorous 2PL

**Rigorous two-phase locking** holds both shared and exclusive locks until the transaction commits or aborts.

This is stricter than strict 2PL. It keeps every lock until the transaction ends.

| Protocol | Main rule |
|---|---|
| Basic 2PL | No new locks after the first lock release. |
| Strict 2PL | Basic 2PL, and exclusive locks stay until commit or abort. |
| Rigorous 2PL | All shared and exclusive locks stay until commit or abort. |

Do not confuse these with transaction commands. 2PL is a rule about lock acquisition and release, not a replacement for BEGIN, COMMIT, or ROLLBACK.

---

## Two-Phase Locking Is Not Two-Phase Commit

These two names sound similar, but they solve different problems.

**Two-phase locking (2PL)** controls when a transaction can acquire and release locks. It is a concurrency-control protocol.

**Two-phase commit (2PC)** coordinates a transaction across multiple participating systems so that they agree on whether to commit or abort. It is a distributed commit protocol.

| Name | Main purpose |
|---|---|
| Two-phase locking (2PL) | Coordinate conflicting database operations and ensure conflict serializability. |
| Two-phase commit (2PC) | Coordinate one commit decision across multiple transaction participants. |

This course will focus on ordinary database transactions and concurrency. Distributed commit is a separate advanced topic.

---

## How PostgreSQL Fits the Theory

PostgreSQL uses MVCC together with automatic and explicit locks.

That means:

- An ordinary SELECT usually reads a suitable committed row version without waiting for a concurrent row update.
- INSERT, UPDATE, and DELETE acquire the locks they need automatically.
- SELECT FOR UPDATE and related clauses request explicit row-level locking.
- Table-level locks protect table operations and structures.
- Locks are normally held until transaction end, though locks acquired after a savepoint can be released if the transaction rolls back to that savepoint.
- PostgreSQL can expose outstanding locks and waiting sessions through system views and functions.

The theory of 2PL is important because it explains one classic way to guarantee conflict serializability. But PostgreSQL's overall concurrency model is not simply "every read takes an exclusive lock". MVCC lets readers work with row versions while writers make changes.

Do not write an application that locks every row before reading it. Lock only the rows and resources that need protection for a specific business rule.

### A practical PostgreSQL row-lock example

```sql
BEGIN;

SELECT seat_no, status
FROM seats
WHERE seat_no = 'C12'
FOR UPDATE;

-- Validate the status, then make the required change.

UPDATE seats
SET status = 'reserved'
WHERE seat_no = 'C12'
  AND status = 'available';

COMMIT;
```

The row lock remains until COMMIT or ROLLBACK. A conflicting UPDATE or locking SELECT from another transaction must wait.

### Inspect current lock waits

PostgreSQL provides the pg_locks view and the pg_blocking_pids() function.

This query lists active sessions currently waiting on locks and the process IDs blocking them:

```sql
SELECT
    waiting.pid AS waiting_pid,
    waiting.usename,
    waiting.wait_event_type,
    waiting.wait_event,
    waiting.query AS waiting_query,
    pg_blocking_pids(waiting.pid) AS blocking_pids
FROM pg_stat_activity AS waiting
WHERE waiting.wait_event_type = 'Lock';
```

Read the result:

- waiting_pid identifies the session that cannot continue.
- wait_event_type = Lock indicates a lock wait.
- waiting_query shows the query currently waiting.
- blocking_pids identifies the sessions that are blocking it.

You need appropriate monitoring privileges to see other users' full activity details. The query may also return no rows when no sessions are waiting at the exact moment you run it.

### Lock lifetime and open transactions

A lock is usually released when the transaction commits or rolls back.

That is why a transaction should not remain open while an application waits for a customer to decide what to do. A forgotten or idle transaction can keep locks for much longer than intended and block other work.

Keep transactions short and focused. This is one of the simplest ways to reduce avoidable lock contention.

---

## Practical Lab: Reserve One Seat Safely

You will create a small PostgreSQL practice schema and use two separate sessions to see row-level locking in action.

The lab demonstrates:

- A row lock acquired with SELECT FOR UPDATE.
- A second transaction waiting for a conflicting update.
- A conditional update that affects zero rows after the seat is reserved.
- NOWAIT behaviour.
- SKIP LOCKED with a queue-like work table.
- A query for inspecting lock waits.

> **Practice database only:** The setup drops a schema named `locking_lab` if it already exists. Do not run this in a production database or a schema containing data you need.

### Step 1 — Create the practice tables

Run once in either session:

```sql
DROP SCHEMA IF EXISTS locking_lab CASCADE;
CREATE SCHEMA locking_lab;

SET search_path TO locking_lab;

CREATE TABLE seats (
    seat_no text PRIMARY KEY,
    status text NOT NULL
        CHECK (status IN ('available', 'reserved')),
    passenger_name text
);

INSERT INTO seats (seat_no, status, passenger_name)
VALUES
    ('C12', 'available', NULL),
    ('C13', 'available', NULL);

CREATE TABLE jobs (
    job_id integer PRIMARY KEY,
    payload text NOT NULL,
    status text NOT NULL
        CHECK (status IN ('pending', 'claimed', 'done'))
);

INSERT INTO jobs (job_id, payload, status)
VALUES
    (1, 'Prepare invoice 1', 'pending'),
    (2, 'Pack order 2', 'pending'),
    (3, 'Send report 3', 'pending');
```

Now run this command in both sessions:

```sql
SET search_path TO locking_lab;
```

Remember: each database connection has its own session settings.

### Step 2 — Confirm the starting seat state

Run in either session:

```sql
SELECT *
FROM seats
ORDER BY seat_no;
```

Seat C12 and C13 should both be available.

### Step 3 — Session A locks seat C12

In **Session A**, run:

```sql
BEGIN;

SELECT seat_no, status, passenger_name
FROM seats
WHERE seat_no = 'C12'
FOR UPDATE;

-- Do not COMMIT or ROLLBACK yet.
```

Session A has acquired a row-level lock on C12. Keep the transaction open.

### Step 4 — Session B tries to reserve the same seat

In **Session B**, run:

```sql
UPDATE seats
SET status = 'reserved',
    passenger_name = 'Bilal'
WHERE seat_no = 'C12'
  AND status = 'available'
RETURNING seat_no, status, passenger_name;
```

This statement should wait because Session A holds a conflicting row lock.

Leave Session B waiting.

### Step 5 — Session A completes the reservation

Return to **Session A** and run:

```sql
UPDATE seats
SET status = 'reserved',
    passenger_name = 'Asha'
WHERE seat_no = 'C12'
  AND status = 'available'
RETURNING seat_no, status, passenger_name;

COMMIT;
```

Session A has reserved the seat for Asha and committed.

Session B can now continue. PostgreSQL rechecks its condition against the updated row. Since C12 is no longer available, Session B's UPDATE should affect zero rows.

Check the result:

```sql
SELECT *
FROM seats
WHERE seat_no = 'C12';
```

Expected state: C12 is reserved for Asha, not Bilal.

This is a practical reason to combine a row lock with a conditional UPDATE. The lock coordinates access, and the condition verifies that the business rule is still true after waiting.

### Step 6 — Observe NOWAIT

First, reset C13 if necessary:

```sql
UPDATE seats
SET status = 'available',
    passenger_name = NULL
WHERE seat_no = 'C13';
```

In **Session A**:

```sql
BEGIN;

SELECT *
FROM seats
WHERE seat_no = 'C13'
FOR UPDATE;

-- Leave the transaction open.
```

In **Session B**:

```sql
BEGIN;

SELECT *
FROM seats
WHERE seat_no = 'C13'
FOR UPDATE NOWAIT;
```

Session B should receive an error immediately instead of waiting.

Because the command failed inside an explicit transaction, Session B must recover:

```sql
ROLLBACK;
```

Finish Session A:

```sql
ROLLBACK;
```

### Step 7 — Observe SKIP LOCKED

This feature is useful when several workers claim jobs from a queue.

In **Session A**:

```sql
BEGIN;

SELECT job_id, payload
FROM jobs
WHERE status = 'pending'
ORDER BY job_id
FOR UPDATE;

-- Keep the transaction open.
```

Session A has locked the pending job rows it selected.

In **Session B**:

```sql
BEGIN;

SELECT job_id, payload
FROM jobs
WHERE status = 'pending'
ORDER BY job_id
FOR UPDATE SKIP LOCKED
LIMIT 1;

COMMIT;
```

Session B skips the rows already locked by Session A. It may return no row if every pending row is locked, or another eligible row if one is available.

Finish Session A:

```sql
ROLLBACK;
```

### Step 8 — Inspect waiting sessions

During the waiting behaviour in Step 4, open a third session or a monitoring query window and run:

```sql
SELECT
    waiting.pid AS waiting_pid,
    waiting.wait_event_type,
    waiting.wait_event,
    waiting.query AS waiting_query,
    pg_blocking_pids(waiting.pid) AS blocking_pids
FROM pg_stat_activity AS waiting
WHERE waiting.wait_event_type = 'Lock';
```

You should see the waiting session and the process ID of the session blocking it, while the lock conflict is still active.

If you run the query after the wait has ended, it may return no rows. That is expected.

### Step 9 — Clean up

When you have finished the lab, remove the practice schema if you no longer need it:

```sql
DROP SCHEMA locking_lab CASCADE;
```

---

## A Second Example: Protecting a Stock Reservation

A store has one unit of a product left. Two customers attempt to reserve it.

A safe transaction can lock the product row, check the quantity, and then reduce the stock.

```sql
BEGIN;

SELECT product_id, available_units
FROM products
WHERE product_id = 501
FOR UPDATE;

-- Application checks that available_units is greater than zero.

UPDATE products
SET available_units = available_units - 1
WHERE product_id = 501
  AND available_units > 0;

-- Application verifies that exactly one row changed.

COMMIT;
```

The explicit row lock prevents another transaction from making a conflicting update to the same product row until this transaction ends.

The conditional UPDATE remains important. It protects against mistakes in application logic and documents the business rule in the database statement.

For this pattern to be correct, the application must check that the SELECT returned the expected row and that the UPDATE changed exactly one row. If the row is missing or no stock remains, the transaction must not report a successful reservation.

---

## Common Locking Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Assuming an ordinary SELECT locks a row against updates. | A normal SELECT generally takes a table-level ACCESS SHARE lock, not a row-level update lock. | Use SELECT FOR UPDATE when the business rule requires a row lock. |
| Holding a transaction open while waiting for a user. | Locks can remain held and block other sessions. | Keep transactions short and focused. |
| Locking an entire table when only one row needs protection. | It can block unrelated work. | Prefer the narrowest suitable lock. |
| Using SKIP LOCKED for an ordinary report. | It intentionally hides rows that are currently locked. | Use it for queue-like work where skipping is part of the design. |
| Assuming 2PL prevents deadlocks. | Transactions can still wait for one another in a cycle. | Use consistent lock ordering and handle deadlock errors. |
| Acquiring locks after a transaction has entered the shrinking phase. | This violates 2PL. | Acquire all required locks before releasing the first one. |
| Confusing ROW EXCLUSIVE with a row-level lock. | It is a PostgreSQL table-level lock mode. | Separate table-level and row-level lock concepts. |
| Assuming PostgreSQL has a setting that turns textbook 2PL on or off. | PostgreSQL uses MVCC and automatic/explicit locks; 2PL is a general protocol model. | Understand the theoretical rule and PostgreSQL's actual locking interface separately. |

## Practice Exercises

Attempt these before reading the answer guidance.

### Exercise 1 — Shared or exclusive?

Two analysts need to read the same report row. A third transaction wants to change that row.

Which lock combination allows both analysts to read together? Why must the writer wait for conflicting read locks?

### Exercise 2 — Table or row?

A user runs UPDATE against one customer record in a table containing one million customers.

Does PostgreSQL acquire only a table lock, only a row lock, or both kinds of locks? Explain the distinction.

### Exercise 3 — Choose the correct locking query

A payment process must read one invoice row, check that it is unpaid, and then mark it paid. Other payment workers must not process the same invoice simultaneously.

Which SELECT clause would you consider, and why is an ordinary SELECT insufficient for that coordination requirement?

### Exercise 4 — NOWAIT versus SKIP LOCKED

A user is trying to reserve a seat and should be told immediately if another transaction currently holds a conflicting lock. A background worker is selecting the next available queue job.

Which of NOWAIT and SKIP LOCKED better fits each situation? Explain.

### Exercise 5 — Check a 2PL schedule

A transaction performs these steps:

1. Acquire shared lock on A.
2. Acquire exclusive lock on B.
3. Release lock on A.
4. Acquire shared lock on C.
5. Release lock on B.

Does this follow 2PL? Identify the exact step where the rule is broken.

### Exercise 6 — Strict versus rigorous

Explain the difference between strict 2PL and rigorous 2PL in your own words.

### Exercise 7 — PostgreSQL and ordinary reads

Session A holds SELECT FOR UPDATE on one row. Session B runs an ordinary SELECT for that row.

Should Session B normally wait for Session A to commit? Explain how MVCC matters.

### Exercise 8 — Diagnose a long wait

A query has been waiting for a lock for several minutes. Which PostgreSQL function can help identify the blocking process IDs? Name one system view you can inspect as well.

### Exercise 9 — Distinguish the similar names

Explain the difference between two-phase locking and two-phase commit.

## Answer Guidance

### Exercise 1

Both analysts can hold compatible shared locks on the row at the same time. The writer needs an exclusive lock, which conflicts with shared locks, so it must wait until the conflicting readers release their locks.

### Exercise 2

PostgreSQL uses both kinds of locking. UPDATE acquires a ROW EXCLUSIVE table-level lock on the target table and row-level locks on rows it changes. The table-level lock does not mean that every row in the table is exclusively locked.

### Exercise 3

Use SELECT ... FOR UPDATE inside a transaction. It locks the selected invoice row against conflicting writers and lockers while the transaction checks and updates it. An ordinary SELECT does not reserve the row against another payment worker.

### Exercise 4

Use NOWAIT for the seat-reservation experience because the user should receive an immediate response rather than wait. Use SKIP LOCKED for queue workers because a worker can skip a job already claimed by another worker and choose another eligible job.

### Exercise 5

No. Step 3 releases the first lock and begins the shrinking phase. Step 4 then tries to acquire another lock, which violates the 2PL rule.

### Exercise 6

Strict 2PL holds exclusive locks until commit or abort. Rigorous 2PL holds both shared and exclusive locks until commit or abort.

### Exercise 7

An ordinary SELECT normally does not wait for a row-level FOR UPDATE lock. PostgreSQL's MVCC lets the reader access an appropriate committed row version. Conflicting writers or other lockers on the same row are the operations that wait.

### Exercise 8

Use pg_blocking_pids(pid) to identify the process IDs blocking a session. Inspect pg_stat_activity for current session activity and pg_locks for outstanding lock information.

### Exercise 9

Two-phase locking controls the order in which a transaction acquires and releases locks to guarantee conflict serializability. Two-phase commit coordinates a commit/abort decision across multiple participants in a distributed transaction.

---

## Knowledge Assessment

Try to answer these before reading the explanations.

1. What is a database lock?
2. What is the difference between a shared lock and an exclusive lock?
3. Can two shared locks on the same item normally coexist in the simple S/X model?
4. Why does an exclusive lock conflict with a shared lock?
5. What is the difference between table-level and row-level locks?
6. Which table-level lock mode does PostgreSQL commonly acquire for ordinary SELECT?
7. What does SELECT FOR UPDATE do?
8. Does SELECT FOR UPDATE normally block an ordinary SELECT from reading the same row?
9. What does NOWAIT do?
10. Why is SKIP LOCKED useful for a queue-like worker system?
11. What are the two phases in two-phase locking?
12. What is the rule after a transaction releases its first lock under 2PL?
13. What does the lock point mean?
14. How does strict 2PL differ from rigorous 2PL?
15. Does 2PL guarantee that deadlocks cannot happen?

### Answers and Explanations

1. **A lock is a coordination mechanism that restricts conflicting operations on a database object.** It allows the database to control how concurrent transactions use shared data.
2. **A shared lock allows compatible readers to coexist; an exclusive lock conflicts with both shared and exclusive locks on the same item.**
3. **Yes.** Multiple shared locks are compatible in the basic S/X model.
4. **An exclusive lock protects a resource for a conflicting change.** Allowing another shared or exclusive lock at the same time could undermine that protection.
5. **A table-level lock protects the table as an object; a row-level lock protects a particular row.** One UPDATE may acquire a table-level lock and row-level locks together.
6. **ACCESS SHARE.** PostgreSQL commonly takes this table-level lock for ordinary SELECT statements.
7. **It requests row-level locks on the selected rows.** Conflicting writers and lockers of those rows must wait until the transaction ends.
8. **No, not normally.** PostgreSQL MVCC lets ordinary readers access an appropriate committed row version while conflicting writers and lockers wait.
9. **NOWAIT asks PostgreSQL to fail immediately if the requested row lock cannot be obtained.** It does not wait for the conflicting transaction to finish.
10. **SKIP LOCKED lets a worker ignore rows currently claimed or locked by other workers.** It can distribute independent queue jobs without making every worker wait for the same first row.
11. **The growing phase acquires locks; the shrinking phase releases locks.** A transaction cannot acquire new locks after it starts releasing them.
12. **It cannot acquire another lock.** Doing so would violate the two-phase rule.
13. **The lock point is the moment the transaction acquires its final lock.** It separates the growing and shrinking portions in the 2PL model.
14. **Strict 2PL holds exclusive locks to transaction end; rigorous 2PL holds all shared and exclusive locks to transaction end.**
15. **No.** Two transactions can still hold locks that the other needs, producing a deadlock. Deadlock detection and recovery are covered next.

---

## Lesson Summary

Locks coordinate transactions that want to use the same database resources.

Remember:

- Shared locks allow compatible reading; exclusive locks prevent conflicting access.
- PostgreSQL uses table-level and row-level locks, and the names are not interchangeable.
- UPDATE, DELETE, and other modifying commands acquire required locks automatically.
- SELECT FOR UPDATE explicitly locks selected rows against conflicting writers and lockers.
- NOWAIT reports an error instead of waiting; SKIP LOCKED skips rows it cannot lock immediately.
- Two-phase locking has a growing phase (acquire) and a shrinking phase (release).
- After the first lock release, a 2PL transaction cannot acquire another lock.
- Basic 2PL guarantees conflict serializability in the standard theory model.
- Strict 2PL holds exclusive locks to transaction end; rigorous 2PL holds all locks to transaction end.
- 2PL does not prevent deadlocks.
- PostgreSQL combines MVCC with automatic and explicit locks; it is not a simple lock-every-read system.

### The One-Sentence Test

Two-phase locking allows a transaction to acquire locks during its growing phase and release locks during its shrinking phase, never acquiring a new lock after the first release.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Lock | A coordination mechanism that restricts conflicting operations. |
| Shared lock (S) | A lock that allows compatible readers to share access. |
| Exclusive lock (X) | A lock that prevents conflicting shared or exclusive locks. |
| Lock compatibility | Whether two lock requests can be granted at the same time. |
| Table-level lock | A lock that protects a table as a database object. |
| Row-level lock | A lock that protects a particular row. |
| SELECT FOR UPDATE | A PostgreSQL query clause that locks selected rows against conflicting writers and lockers. |
| NOWAIT | A locking option that fails immediately instead of waiting for a conflicting row lock. |
| SKIP LOCKED | A locking option that skips rows it cannot lock immediately. |
| Two-phase locking (2PL) | A protocol with a growing lock-acquisition phase and a shrinking lock-release phase. |
| Growing phase | The part of 2PL during which locks can be acquired but not released. |
| Shrinking phase | The part of 2PL during which locks can be released but not acquired. |
| Lock point | The moment a transaction acquires its final lock. |
| Strict 2PL | 2PL that holds exclusive locks until transaction end. |
| Rigorous 2PL | 2PL that holds all shared and exclusive locks until transaction end. |
| Cascading rollback | A chain of transaction rollbacks caused by one transaction depending on uncommitted work that later aborts. |
| Lock contention | Competition among transactions for conflicting locks. |
| MVCC | Multi-version concurrency control: keeping row versions so readers can use appropriate snapshots while writers make changes. |

## Further Reading

These official PostgreSQL 19 references were used to check the SQL behaviour in this lesson:

- [PostgreSQL — Explicit Locking](https://www.postgresql.org/docs/19/explicit-locking.html): table-level locks, row-level locks, conflicts, and lock lifetime.
- [PostgreSQL — SELECT](https://www.postgresql.org/docs/19/sql-select.html): FOR UPDATE, FOR SHARE, NOWAIT, and SKIP LOCKED.
- [PostgreSQL — LOCK](https://www.postgresql.org/docs/19/sql-lock.html): explicit table-level locking.
- [PostgreSQL — Viewing Locks](https://www.postgresql.org/docs/19/monitoring-locks.html): inspecting current locks and lock waits.
- [PostgreSQL — pg_locks](https://www.postgresql.org/docs/19/view-pg-locks.html): lock information and use of pg_blocking_pids().
- [PostgreSQL — System Information Functions](https://www.postgresql.org/docs/19/functions-info.html): pg_blocking_pids().
- [Database System Concepts, Silberschatz, Korth and Sudarshan](https://www.db-book.com/): theory of conflict serializability and two-phase locking.

Next lesson: **Deadlocks and MVCC, Gently** — why transactions can wait on one another in a cycle, how PostgreSQL detects deadlocks, and how multi-version row storage allows readers and writers to work concurrently.
