---
lesson_id: DBMS-CH07-L04
title: "Deadlocks and MVCC, Gently"
chapter_id: DBMS-CH07
course_id: DBMS
status: completed
order: 4
---

# Deadlocks and MVCC, Gently

## Why This Lesson Matters

In the previous lesson, you learned how locks coordinate concurrent transactions. A lock can make one transaction wait while another transaction finishes changing a row. Usually this is exactly what we want: the database prevents two conflicting changes from racing against one another.

But what happens when two transactions are waiting for each other?

Imagine two people standing in a narrow hallway. Person A is holding a box that blocks the door Person B needs. Person B is holding a box that blocks the door Person A needs. Neither person can move forward, and neither can move out of the way without the other helping.

This is a **deadlock**: two or more transactions are stuck in a cycle of waiting, because each one holds a resource the other needs.

A database cannot ask the transactions to negotiate. It detects the cycle and cancels one transaction so the others can continue.

There is another important part of the story. Databases do not always make readers wait for writers. PostgreSQL uses **multi-version concurrency control (MVCC)**. Instead of immediately replacing a row every time it changes, PostgreSQL keeps row versions so a query can read a version appropriate to its snapshot.

This lesson brings together the concurrency ideas from the whole chapter:

- How deadlocks form and how PostgreSQL detects them.
- How applications prevent deadlocks and recover when one occurs.
- How MVCC lets ordinary readers and writers work at the same time.
- Why old row versions must eventually be cleaned up by VACUUM and autovacuum.

> **In this lesson:** You will reproduce a deadlock with two PostgreSQL sessions, prevent it by locking resources in a consistent order, inspect blocked sessions, understand row versions and snapshots, and practise the connection between MVCC and VACUUM.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between ordinary blocking and a deadlock.
- Draw a simple wait-for graph and identify a cycle.
- Reproduce a row-level deadlock in PostgreSQL using two sessions.
- Explain how PostgreSQL detects a deadlock and chooses a transaction to abort.
- Recognise SQLSTATE 40P01 and explain why the application must roll back and retry the complete transaction when appropriate.
- Prevent many deadlocks by acquiring resources in a consistent order and keeping transactions short.
- Explain MVCC using the idea of multiple row versions and snapshots.
- Explain why ordinary PostgreSQL reads usually do not block concurrent row updates.
- Explain why UPDATE and DELETE leave old row versions that VACUUM may later reclaim.
- Describe the role of autovacuum and the risk of leaving transactions open for too long.

## Prerequisites

You should understand:

- BEGIN, COMMIT, and ROLLBACK from Lesson 1.
- Isolation levels and snapshots from Lesson 2.
- Shared/exclusive locks and SELECT FOR UPDATE from Lesson 3.
- How to open two independent database sessions connected to the same PostgreSQL database.

---

## Blocking and Deadlock Are Not the Same

Before studying deadlocks, separate two situations that can look similar.

### Ordinary blocking

**Blocking** happens when one transaction must wait for another transaction to release a conflicting lock.

Imagine a person is using a meeting room. You want to use the same room, so you wait until the person leaves. There is no circular problem. The first person can finish, leave the room, and allow you to continue.

In a database:

- Session A locks a row.
- Session B requests a conflicting lock on that row.
- Session B waits.
- Session A commits or rolls back.
- Session B continues.

Only one transaction is waiting for another in this simple example.

### Deadlock

A **deadlock** happens when transactions form a cycle of waiting. Each transaction in the cycle needs a resource held by another transaction in that same cycle.

Imagine:

- A holds the key to Room 1 and waits for the key to Room 2.
- B holds the key to Room 2 and waits for the key to Room 1.

Neither can continue.

In a database:

- Transaction A holds a lock on row 1 and waits for row 2.
- Transaction B holds a lock on row 2 and waits for row 1.
- A cannot continue until B releases row 2.
- B cannot continue until A releases row 1.

This is not just a long wait. It is a circular wait.

### Compare the two situations

| Situation | What is happening? | Can the waiting work continue naturally? |
|---|---|---|
| Ordinary blocking | One transaction waits for another to finish. | Yes, when the blocker commits or rolls back. |
| Deadlock | Transactions wait in a cycle. | No. The cycle must be broken, usually by aborting one transaction. |

A query waiting for a lock is not automatically a deadlock. It may simply be waiting for another transaction that is still doing useful work.

---

## How a Deadlock Forms

Let's use two bank-account rows to make the problem visible.

There are two transactions:

- Transaction A updates Account 101 first, then Account 202.
- Transaction B updates Account 202 first, then Account 101.

Both transactions need both accounts, but they ask for them in opposite orders.

### Step-by-step timeline

| Step | Transaction A | Transaction B |
|---|---|---|
| 1 | Locks Account 101. | |
| 2 | | Locks Account 202. |
| 3 | Requests Account 202 and waits. | |
| 4 | | Requests Account 101 and waits. |
| 5 | Waiting for B. | Waiting for A. |

Now neither transaction can continue.

The database represents this relationship as a **wait-for graph**.

A wait-for graph is a drawing in which:

- Each node represents a transaction.
- An arrow from A to B means A is waiting for a resource held by B.
- A cycle means the transactions are deadlocked.

For this example:

- A → B, because A waits for the row held by B.
- B → A, because B waits for the row held by A.

The arrows form a loop.

![Wait-for cycle and its resolution](./04-deadlock-and-mvcc.svg)

The database must break the cycle. PostgreSQL detects the deadlock and aborts one of the transactions. The other transaction can then acquire the resource it was waiting for and continue.

### Deadlocks can happen without explicit LOCK commands

You do not have to write a special LOCK statement to create a deadlock.

Normal SQL statements such as UPDATE and DELETE acquire locks automatically. Two updates to different rows can therefore create a deadlock if the transactions later request each other's rows.

Explicit SELECT FOR UPDATE can also create deadlocks, but it is not a requirement.

---

## How PostgreSQL Detects a Deadlock

PostgreSQL does not run an expensive deadlock search every time a transaction starts waiting. It first lets the lock wait continue for a short period. If the wait lasts long enough, the server checks whether the lock requests form a deadlock.

The configuration setting is called `deadlock_timeout`.

In PostgreSQL 19, the documented default is one second. It is the time PostgreSQL waits before checking for a deadlock condition; it is **not** a universal one-second limit on every lock wait.

A transaction can wait longer than this when there is no deadlock. For example, it may be waiting for a slow but healthy transaction to commit.

When PostgreSQL detects a deadlock:

1. It identifies a cycle of conflicting lock requests.
2. It chooses one transaction as the victim.
3. It aborts that transaction.
4. The victim's transaction changes are rolled back.
5. Its locks are released.
6. The other transaction or transactions can continue.

Do not build application logic around which transaction PostgreSQL will choose as the victim. The choice is not predictable and must not be relied on.

### The deadlock error code

PostgreSQL reports a deadlock using SQLSTATE:

`40P01` — `deadlock_detected`

A client may display a message similar to:

```text
ERROR: deadlock detected
SQL state: 40P01
```

Applications should test the SQLSTATE code rather than matching the English error text. The text can vary, but the code identifies the error condition.

### What happens to the victim transaction?

The transaction selected as the deadlock victim is aborted. In a normal explicit transaction block, the application must roll it back before using that connection for more work.

The other transaction is not automatically rolled back just because it was involved in the deadlock. It can continue after the conflicting lock has been released, but the application must still complete and commit it successfully.

### Deadlock failure versus serialization failure

You met another transaction-related error in Lesson 2:

| SQLSTATE | Meaning | Typical response |
|---|---|---|
| 40P01 | Deadlock detected. | Roll back the victim transaction and consider retrying the complete transaction. |
| 40001 | Serialization failure. | Roll back and retry the complete serializable transaction when appropriate. |

Both may require a retry, but they describe different problems:

- A deadlock is a cycle of lock waits.
- A serialization failure means the database rejected a transaction to preserve the serializable result.

Do not treat every SQL error as something to retry. A syntax error, invalid input, missing permission, or failed business rule usually needs a different response.

---

## Demonstration 1 — Reproduce a Deadlock with Two Sessions

This practical lab uses two PostgreSQL sessions and two rows. You will deliberately request the rows in opposite orders.

> **Practice database only:** The setup drops a schema named `deadlock_mvcc_lab` if it already exists. Do not run it in a production database or a schema containing data you need.

### Step 1 — Create the practice table

Run once in either session:

```sql
DROP SCHEMA IF EXISTS deadlock_mvcc_lab CASCADE;
CREATE SCHEMA deadlock_mvcc_lab;

SET search_path TO deadlock_mvcc_lab;

CREATE TABLE lock_targets (
    target_id integer PRIMARY KEY,
    description text NOT NULL,
    touch_count integer NOT NULL DEFAULT 0
);

INSERT INTO lock_targets (target_id, description)
VALUES
    (101, 'First resource'),
    (202, 'Second resource');
```

Now run this in both Session A and Session B:

```sql
SET search_path TO deadlock_mvcc_lab;
```

Each connection has its own search_path setting.

Check the starting data:

```sql
SELECT *
FROM lock_targets
ORDER BY target_id;
```

Both rows should have `touch_count = 0`.

### Step 2 — Session A locks the first row

In **Session A**, run:

```sql
BEGIN;

UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 101;

-- Keep the transaction open.
```

Session A now holds the row lock for target 101.

### Step 3 — Session B locks the second row

In **Session B**, run:

```sql
BEGIN;

UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 202;

-- Keep the transaction open.
```

Session B now holds the row lock for target 202.

### Step 4 — Session A asks for the row held by Session B

Return to **Session A**:

```sql
UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 202;
```

This update should wait because Session B holds the conflicting row lock.

Leave Session A waiting.

### Step 5 — Session B asks for the row held by Session A

Now in **Session B**, run:

```sql
UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 101;
```

Session B is now requesting a row held by Session A, while Session A is waiting for Session B's row.

The database has a cycle.

After deadlock detection, PostgreSQL should report a deadlock error in one of the sessions.

### Step 6 — Recover the sessions

The session that receives `ERROR: deadlock detected` is the victim.

In the victim session, run:

```sql
ROLLBACK;
```

The other session's waiting UPDATE should now be allowed to continue. Once it finishes, commit the surviving transaction:

```sql
COMMIT;
```

Do not assume that Session A or Session B must always be the victim. PostgreSQL chooses the victim; your application must respond to the error rather than relying on a fixed session choice.

### Step 7 — Inspect the final result

Run in either session:

```sql
SELECT *
FROM lock_targets
ORDER BY target_id;
```

The surviving transaction should have incremented both rows. The victim's changes should have been rolled back.

This demonstrates the essential recovery behaviour: one transaction is aborted, its locks are released, and another transaction can continue.

---

## Preventing Deadlocks

Deadlocks are often easier to prevent than to diagnose.

The most useful rule is:

> Make every part of the application acquire the same resources in the same order.

Imagine two people must collect two keys, A and B.

- If both collect A first and B second, they cannot get into the opposite-order cycle shown earlier.
- If one collects A then B, while the other collects B then A, a deadlock becomes possible.

### Use a consistent lock order

In our practice table, both transactions can request target 101 first and target 202 second.

This does not mean every transaction must always access rows in numeric order. It means that transactions which may overlap should follow one agreed ordering rule for shared resources.

The order might be:

- Account ID from smallest to largest.
- Customer record before order record.
- Parent row before child row.
- Inventory row before reservation row.

Choose an ordering that makes sense for the application and apply it consistently.

### Demonstration 2 — Repeat the work in a consistent order

Use the same two sessions.

First, check that no transactions remain open. Reset the test values:

```sql
UPDATE lock_targets
SET touch_count = 0;
```

Now use the same order in both sessions.

**Session A:**

```sql
BEGIN;

UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 101;
```

**Session B:**

```sql
BEGIN;

UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 101;
```

Session B will wait at the first row. It has not acquired target 202.

**Session A:**

```sql
UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 202;

COMMIT;
```

Session A finishes and releases its locks. Session B's first UPDATE then continues.

**Session B:**

```sql
UPDATE lock_targets
SET touch_count = touch_count + 1
WHERE target_id = 202;

COMMIT;
```

Both sessions requested the rows in the same order. Session B waited, but there was no cycle.

Check the result:

```sql
SELECT *
FROM lock_targets
ORDER BY target_id;
```

Both rows should now have a touch_count of 2.

This is ordinary blocking, not a deadlock. Session B waited for Session A to finish, and Session A had no reason to wait for Session B.

### Other useful prevention habits

**Keep transactions short.** Do not keep locks while waiting for a person, downloading a file, or calling a slow external service.

**Lock only what you need.** Avoid locking an entire table when the business operation only needs a small set of rows.

**Acquire the required lock strength early.** Repeatedly acquiring a weak lock and later upgrading it can create avoidable conflicts.

**Handle errors deliberately.** Even applications that use consistent ordering should be prepared for deadlock errors. Triggers, foreign keys, indexes, and other code paths may acquire locks that are not obvious from the main query.

**Do not remove all locking to avoid deadlocks.** Locks protect correctness. The goal is to organise the work, not to abandon the protection.

---

## Ordinary Blocking and Deadlock Monitoring

A database administrator needs to know whether a query is:

- Running normally.
- Waiting for another transaction.
- Waiting for a resource outside the database.
- Blocked in a deadlock cycle that will be detected and resolved.

PostgreSQL exposes session activity through `pg_stat_activity` and lock information through `pg_locks`.

The function `pg_blocking_pids(pid)` returns the process IDs of sessions that block the supplied process.

### Find sessions waiting for locks

Run this from a monitoring connection:

```sql
SELECT
    waiting.pid AS waiting_pid,
    waiting.usename,
    waiting.state,
    waiting.wait_event_type,
    waiting.wait_event,
    waiting.query AS waiting_query,
    pg_blocking_pids(waiting.pid) AS blocking_pids
FROM pg_stat_activity AS waiting
WHERE waiting.wait_event_type = 'Lock';
```

Read the columns:

| Column | Meaning |
|---|---|
| waiting_pid | Process ID of the waiting session. |
| state | Whether the session is active, idle, or idle in a transaction. |
| wait_event_type | The class of resource being waited for. |
| wait_event | The specific wait category. |
| waiting_query | The query currently waiting. |
| blocking_pids | The process IDs blocking the waiting session. |

You need suitable monitoring privileges to see other users' full activity information. You may also see no rows if there are no lock waits when the query runs.

### Inspect outstanding locks

The `pg_locks` view lists locks held or awaited by PostgreSQL processes.

A simple starting point is:

```sql
SELECT
    pid,
    locktype,
    mode,
    granted,
    relation::regclass AS relation_name,
    transactionid
FROM pg_locks
ORDER BY granted, pid;
```

- `granted = true` means the process holds that lock.
- `granted = false` means the process is waiting to acquire it.

Not every lock refers to a table row. Locks may protect relations, transactions, pages, advisory resources, or internal objects. A row-level lock wait may be represented through transaction ID locking, so do not assume every row lock appears as a simple row entry in pg_locks.

### Deadlock timeout versus lock timeout

Two PostgreSQL settings are easy to confuse.

- `deadlock_timeout` controls how long PostgreSQL waits before running the deadlock check.
- `lock_timeout` can abort a statement if it waits longer than the configured limit while trying to obtain a lock.

A lock timeout is not proof of a deadlock. It may simply mean that another transaction held the lock longer than the configured wait limit.

Do not change server-wide settings just to make a classroom demonstration work. The defaults are appropriate for learning the concepts.

---

## Now the Other Side of Concurrency: MVCC

Locks explain how PostgreSQL coordinates conflicting operations. But PostgreSQL also uses another important idea: **multi-version concurrency control**, usually shortened to MVCC.

Imagine a shared document with saved versions.

- You are reading Version 1.
- Another person saves Version 2.
- You can finish reading Version 1.
- A new reader can open Version 2.

The document system does not need to force every reader to stop whenever somebody saves a new version.

PostgreSQL uses a similar approach with rows.

### What is MVCC?

**Multi-version concurrency control (MVCC)** is a method of handling concurrent access by keeping multiple versions of a row so transactions can read a version appropriate to their snapshot.

A **snapshot** is a view of which committed database changes are visible to a query or transaction at a particular point in time.

The snapshot answers a practical question:

> When this query runs, which row versions should it treat as visible?

PostgreSQL uses MVCC to reduce conflicts between ordinary reads and writes. A normal SELECT can usually read an appropriate committed version while another transaction updates the row.

### How row versions work

Suppose a product row contains:

| Product ID | Product name | Price |
|---|---|---:|
| 501 | Data Structures | ₹500 |

An application updates the price to ₹550.

Conceptually, PostgreSQL keeps the old row version and creates a new row version:

| Version | Product ID | Product name | Price |
|---|---|---|---:|
| Earlier version | 501 | Data Structures | ₹500 |
| New version | 501 | Data Structures | ₹550 |

The older version is not immediately removed because a transaction with an older snapshot may still need to see it.

The new version becomes visible to transactions whose snapshots include the committed update.

This is why a normal SELECT usually does not wait for a concurrent UPDATE to finish. The reader can use the version appropriate to its snapshot.

### A simplified picture of row visibility

| Transaction view | Version it may see |
|---|---|
| A snapshot taken before the update commits | Earlier committed version |
| A new statement snapshot after the update commits at READ COMMITTED | New committed version |
| A REPEATABLE READ transaction whose snapshot predates the update | Earlier version for the life of that snapshot |

The exact visibility rules depend on transaction state and isolation level. You studied the difference between statement snapshots and transaction snapshots in Lesson 2. Here, focus on the reason multiple row versions are useful.

### MVCC does not mean PostgreSQL never uses locks

Do not make this mistake.

PostgreSQL still uses locks:

- Writers can block other writers that need the same row.
- SELECT FOR UPDATE requests row-level locks.
- Table-level locks protect table operations.
- DDL can conflict with other operations.
- Deadlocks can still happen.

The important advantage is that ordinary reads and writes can often proceed without blocking each other at the row level.

PostgreSQL's MVCC model and its lock manager work together.

---

## Demonstration 3 — Read While Another Session Updates

This demonstration shows how an ordinary reader can continue while another session updates and commits a row.

Use the practice schema created earlier.

### Session A — begin a read transaction

In **Session A**:

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;

SELECT target_id, touch_count
FROM lock_targets
WHERE target_id = 101;
```

Record the value.

Keep the transaction open.

### Session B — update and commit

In **Session B**:

```sql
BEGIN;

UPDATE lock_targets
SET touch_count = touch_count + 10
WHERE target_id = 101;

COMMIT;
```

Session B should be able to update and commit without waiting for Session A's ordinary SELECT transaction to finish.

### Session A — read again

Return to **Session A**:

```sql
SELECT target_id, touch_count
FROM lock_targets
WHERE target_id = 101;
```

At READ COMMITTED, the second statement gets a fresh snapshot. It should see the newly committed value.

Now finish Session A:

```sql
COMMIT;
```

The key observation is that Session A's ordinary SELECT did not hold a row-level lock that stopped Session B's UPDATE. PostgreSQL used MVCC to allow the reader and writer to work concurrently.

### Optional variation — keep one stable snapshot

Reset the value if you want a clean comparison, then repeat with:

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT target_id, touch_count
FROM lock_targets
WHERE target_id = 101;
```

While Session A remains open, update and commit the row from Session B.

Read the row again in Session A. Under REPEATABLE READ, Session A continues to see the version from its established transaction snapshot.

A new transaction started after Session B commits sees the latest committed version.

This is the practical link between MVCC and the isolation-level rules from Lesson 2.

---

## Why PostgreSQL Keeps Old Row Versions

If UPDATE creates a new row version and DELETE makes a row disappear from normal queries, why does PostgreSQL not simply remove the old version immediately?

Because another active transaction may still need it.

Imagine:

1. Session A starts a REPEATABLE READ transaction and reads the old version.
2. Session B updates the row and commits.
3. Session A continues using its older snapshot.
4. Session A still needs the earlier version to preserve its view.
5. Only after no active transaction can need the old version is it safe to remove.

A row version that is no longer visible to any transaction and can be cleaned up is often called a **dead tuple**.

The database must eventually reclaim the space used by dead tuples. Otherwise, repeated updates and deletes would cause table storage to grow unnecessarily.

### VACUUM: clean up old versions

PostgreSQL's `VACUUM` command cleans up obsolete row versions and makes their space available for reuse.

A standard VACUUM:

- Removes dead row versions that are safe to remove.
- Makes the space available for reuse by future rows.
- Updates the visibility map.
- Helps prevent transaction ID wraparound problems.

Standard VACUUM does not normally shrink the table file and return all unused space to the operating system. Its main purpose is cleanup and reuse.

Do not confuse VACUUM with VACUUM FULL. VACUUM FULL rewrites the table, takes a much stronger lock, and is a different maintenance operation.

### Autovacuum: routine maintenance in the background

PostgreSQL includes an **autovacuum daemon** that automatically schedules VACUUM and ANALYZE work when tables have changed enough.

Think of it as a maintenance team that checks which shelves need cleaning instead of waiting for someone to request cleanup manually.

For many ordinary installations, the default autovacuum behaviour is a good starting point. Database administrators should monitor it and adjust configuration for actual workloads rather than disabling it casually.

### Long-running transactions can delay cleanup

A transaction left open for a long time may continue to need an older snapshot.

That can prevent VACUUM from removing row versions that might still be visible to that transaction.

Consequences may include:

- More old row versions remaining in tables.
- More storage being occupied until cleanup is safe.
- Extra work for vacuuming.
- Table growth and avoidable performance pressure.

This is another reason to keep transactions short. A transaction that remains idle for hours is not harmless simply because it is not currently running a query.

### A small maintenance query

You can inspect approximate dead-tuple counts for user tables with:

```sql
SELECT
    schemaname,
    relname,
    n_live_tup,
    n_dead_tup,
    last_vacuum,
    last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 10;
```

The counts are estimates, not exact physical measurements. Statistics may lag behind the latest activity.

To run a manual vacuum on the disposable practice table, first make sure there are no open transactions using it, then run this as a separate command:

```sql
VACUUM (VERBOSE, ANALYZE)
deadlock_mvcc_lab.lock_targets;
```

VACUUM cannot be run inside an ordinary transaction block. Run it after your lab transactions have ended.

---

## Practical Lab: Observe Version Changes and Cleanup

Use the existing `deadlock_mvcc_lab` schema. If you removed it, recreate the schema and the `lock_targets` table using Step 1 of the deadlock lab.

### Step 1 — Create a version-history example

Run in either session:

```sql
CREATE TABLE mvcc_items (
    item_id integer PRIMARY KEY,
    item_name text NOT NULL,
    price numeric(10, 2) NOT NULL
);

INSERT INTO mvcc_items (item_id, item_name, price)
VALUES (1, 'Database Basics', 500.00);
```

Read the original value:

```sql
SELECT *
FROM mvcc_items;
```

### Step 2 — Keep an older snapshot open

In **Session A**:

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT item_id, item_name, price
FROM mvcc_items
WHERE item_id = 1;
```

Session A has established a snapshot that sees the price of ₹500.

Do not commit yet.

### Step 3 — Update the row in another session

In **Session B**:

```sql
BEGIN;

UPDATE mvcc_items
SET price = 550.00
WHERE item_id = 1;

COMMIT;
```

Session B has committed the new version.

### Step 4 — Compare the two views

In Session A:

```sql
SELECT item_id, item_name, price
FROM mvcc_items
WHERE item_id = 1;
```

Session A should still see ₹500 because its snapshot is stable.

In Session B, or a new Session C:

```sql
SELECT item_id, item_name, price
FROM mvcc_items
WHERE item_id = 1;
```

A new statement snapshot should see ₹550.

Finish Session A:

```sql
COMMIT;
```

### Step 5 — Create more obsolete versions

In either session, run a few updates:

```sql
UPDATE mvcc_items SET price = 560.00 WHERE item_id = 1;
UPDATE mvcc_items SET price = 570.00 WHERE item_id = 1;
UPDATE mvcc_items SET price = 580.00 WHERE item_id = 1;

DELETE FROM mvcc_items WHERE item_id = 1;
```

The row no longer appears in ordinary SELECT results:

```sql
SELECT *
FROM mvcc_items;
```

But the old physical row versions are not necessarily removed immediately.

### Step 6 — Inspect estimated table statistics

Run:

```sql
SELECT
    relname,
    n_live_tup,
    n_dead_tup,
    last_vacuum,
    last_autovacuum
FROM pg_stat_user_tables
WHERE schemaname = 'deadlock_mvcc_lab'
  AND relname = 'mvcc_items';
```

The statistics are approximate. Autovacuum timing, other database activity, and the table's small size can affect the numbers. Do not expect a fixed count.

### Step 7 — Run VACUUM after transactions finish

Make sure no earlier lab transaction is still open. Then run:

```sql
VACUUM (VERBOSE, ANALYZE)
deadlock_mvcc_lab.mvcc_items;
```

PostgreSQL can now clean up versions that are no longer needed by any active snapshot.

Inspect the statistics again. The exact output can vary, but the purpose of the exercise is to understand why cleanup happens after versions are no longer visible to active transactions.

---

## How Deadlocks and MVCC Work Together

It is tempting to think that MVCC makes locks and deadlocks unnecessary. That is not true.

MVCC makes ordinary readers less likely to conflict with writers because readers can use appropriate row versions.

Locks still coordinate operations that must not modify the same row or database object at the same time.

| Work being performed | Typical PostgreSQL behaviour |
|---|---|
| Ordinary SELECT reads a row while another transaction updates it. | The reader can usually read an appropriate row version without waiting for the row update. |
| Two transactions update the same row. | One may wait for the conflicting writer to finish. |
| SELECT FOR UPDATE conflicts with another writer or locker. | One transaction may wait for the other. |
| Two transactions each hold one row and request the other's row. | A deadlock may occur. PostgreSQL detects it and aborts a transaction. |
| An old snapshot still needs an earlier row version. | VACUUM must not remove that version yet. |

The database uses both techniques because they solve related but different problems:

- MVCC provides version-based visibility for readers.
- Locks coordinate conflicting changes.
- Deadlock detection breaks circular waiting.
- VACUUM cleans obsolete versions after they are no longer needed.

### The complete picture

1. A transaction starts and reads a snapshot.
2. Another transaction updates a row, creating a new version.
3. A reader can continue using the version its snapshot allows.
4. A conflicting writer may need to wait for another writer's row lock.
5. If transactions create a circular wait, PostgreSQL detects a deadlock and aborts one.
6. After no active snapshot needs an old version, VACUUM can reclaim it.

This is the core of practical concurrency control in PostgreSQL.

---

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Treating every lock wait as a deadlock. | A single wait may have no cycle and can finish normally. | Check blocking sessions and look for a cycle. |
| Assuming PostgreSQL always aborts a particular session. | Deadlock victim selection is not predictable. | Handle the error in whichever transaction receives it. |
| Retrying only the last SQL statement after a deadlock. | Earlier reads and decisions may no longer be valid. | Roll back and retry the entire logical transaction. |
| Acquiring shared resources in different orders. | Opposite ordering can create a wait cycle. | Follow one consistent resource order. |
| Assuming MVCC means there are no locks. | Writers, explicit row-locks, and table operations still use locks. | Understand where version visibility helps and where locks still coordinate. |
| Assuming UPDATE immediately deletes the old row version. | Old versions may still be visible to active snapshots. | Let VACUUM reclaim versions when safe. |
| Running VACUUM inside an open transaction block. | PostgreSQL does not allow ordinary VACUUM inside a transaction block. | Run VACUUM as a separate command after the lab transactions finish. |
| Assuming standard VACUUM always returns disk space to the operating system. | It normally makes space reusable inside the table. | Distinguish cleanup/reuse from table-rewriting operations. |
| Leaving transactions idle for a long time. | Old snapshots can delay cleanup and locks can remain held. | Keep transactions short and close them promptly. |

## Practice Exercises

Attempt these before reading the answer guidance.

### Exercise 1 — Blocking or deadlock?

Session A holds a lock on row 10. Session B requests a conflicting lock on row 10 and waits. Session A is not waiting for any resource.

Is this a deadlock? Explain.

### Exercise 2 — Find the cycle

Transaction A holds resource X and waits for Y. Transaction B holds resource Y and waits for X.

Draw the wait-for graph and identify why the transactions cannot continue.

### Exercise 3 — Choose a prevention rule

Two transactions need rows 10, 20, and 30. One currently requests them in ascending order, while the other requests them in descending order.

Suggest a rule that reduces the chance of deadlock.

### Exercise 4 — Identify the victim response

PostgreSQL reports SQLSTATE 40P01 in one transaction.

What should the application do with the failed transaction before reusing its connection? What should it do if the operation is safe to retry?

### Exercise 5 — Retry the right unit

An application reads a stock count, checks whether enough units remain, then updates the stock and inserts an order. The transaction is aborted due to a deadlock.

Why is repeating only the INSERT unsafe? What work should be repeated?

### Exercise 6 — Explain MVCC

A transaction is reading a product row while another transaction updates and commits that row. Why can an ordinary PostgreSQL SELECT often continue without waiting for the update?

### Exercise 7 — Old row versions

An UPDATE changes a row from price ₹500 to ₹550. Why might PostgreSQL keep the earlier version instead of deleting it immediately?

### Exercise 8 — VACUUM

What does standard VACUUM do with obsolete row versions? Does it normally shrink the table file to its smallest possible size and return all unused space to the operating system?

### Exercise 9 — Long-running snapshot

A REPEATABLE READ transaction has been open for a long time. Other sessions update and delete many rows.

Why can this make cleanup harder for VACUUM?

### Exercise 10 — Put the concepts together

In a short paragraph, explain how MVCC, locks, deadlock detection, and VACUUM play different roles in PostgreSQL concurrency.

---

## Answer Guidance

### Exercise 1

No. This is ordinary blocking. Session B waits for Session A, but Session A is not waiting for Session B. When Session A finishes, B can proceed. There is no cycle.

### Exercise 2

The graph is:

- A → B, because A waits for Y held by B.
- B → A, because B waits for X held by A.

The arrows form a cycle. Neither transaction can release its held resource by continuing normally, so the database must break the cycle.

### Exercise 3

Make both transactions acquire the rows in the same order, such as 10, then 20, then 30. This removes the opposite-order pattern that creates the cycle in the example.

### Exercise 4

Roll back the failed transaction so the connection is no longer in an aborted transaction. If the business operation is safe to retry, retry the complete logical transaction with a new transaction boundary. PostgreSQL documents SQLSTATE 40P01 as deadlock_detected.

### Exercise 5

The stock count may have changed while the transaction was waiting or after the deadlock victim was aborted. Repeating only the INSERT could create an order without a valid stock reservation. The application must retry the whole operation: read the current stock, check the business rule, update stock, insert the order, and commit.

### Exercise 6

PostgreSQL MVCC keeps row versions. The ordinary SELECT can use the version visible to its snapshot rather than waiting for the concurrent writer to finish. Explicit row-locking reads behave differently because they request conflicting locks.

### Exercise 7

An active transaction may still have a snapshot that is allowed to see the earlier version. Removing it immediately could break that transaction's consistent view.

### Exercise 8

Standard VACUUM removes dead row versions that are safe to remove and makes their storage available for reuse. It does not normally compact the whole table or return all unused space to the operating system.

### Exercise 9

The long-running transaction may still need old row versions to preserve its snapshot. VACUUM must not remove versions that may still be visible to an active transaction, so cleanup can be delayed.

### Exercise 10

MVCC lets ordinary readers use a version appropriate to their snapshots while writers create new versions. Locks coordinate conflicting writes and explicit locking operations. Deadlock detection breaks circular waits by aborting a transaction. VACUUM later reclaims obsolete row versions when no active snapshot needs them.

---

## Knowledge Assessment

Try to answer each question before reading its explanation.

1. What is a deadlock?
2. How is a deadlock different from ordinary blocking?
3. What is a wait-for graph?
4. What does a cycle in a wait-for graph indicate?
5. Can deadlocks occur without explicit LOCK or SELECT FOR UPDATE statements?
6. What does PostgreSQL do after detecting a deadlock?
7. Which SQLSTATE identifies a deadlock in PostgreSQL?
8. Does PostgreSQL always choose the same transaction as the deadlock victim?
9. Why should related transactions acquire resources in a consistent order?
10. What does MVCC stand for?
11. What is a database snapshot?
12. Why can an ordinary PostgreSQL SELECT often read while another transaction updates the same row?
13. Does MVCC eliminate every lock from PostgreSQL?
14. Why does PostgreSQL keep old row versions after UPDATE or DELETE?
15. What does standard VACUUM do?
16. Does standard VACUUM normally return all unused table space to the operating system?
17. How can a long-running transaction affect vacuum cleanup?
18. What is the difference between SQLSTATE 40P01 and 40001?

### Answers and Explanations

1. **A deadlock is a cycle of transactions waiting for resources held by one another.** The transactions cannot continue until the cycle is broken.
2. **Ordinary blocking has a waiting transaction and a blocker that can finish; a deadlock has a circular wait.**
3. **A wait-for graph is a diagram with transactions as nodes and arrows showing which transaction waits for another.**
4. **A cycle indicates a deadlock.** Every transaction in the cycle is waiting for another transaction in that cycle.
5. **Yes.** Normal UPDATE and DELETE statements acquire row locks automatically, and they can deadlock.
6. **It aborts one of the transactions involved.** Releasing that transaction's locks allows the remaining transaction to proceed.
7. **40P01, deadlock_detected.**
8. **No.** Victim selection is not predictable and application code must not depend on a fixed victim.
9. **A consistent order reduces circular waits.** If every transaction requests shared resources in the same order, the opposite-order cycle in the lesson cannot form.
10. **Multi-version concurrency control.** It is a version-based method for coordinating concurrent reads and writes.
11. **A snapshot is the view of committed database versions visible at a particular point in time.**
12. **MVCC lets the SELECT use a row version visible to its snapshot.** It usually does not need to wait for the concurrent row update.
13. **No.** Writers, explicit row-locking operations, table operations, and other internal work still use locks.
14. **An active transaction may still need an older version.** Removing it too early could break that transaction's snapshot.
15. **Standard VACUUM removes obsolete row versions that are safe to remove and marks the space reusable.**
16. **No.** It normally makes space reusable inside the table rather than compacting the entire table file.
17. **A long-running snapshot may still need old versions.** VACUUM must keep versions that may still be visible to active transactions.
18. **40P01 means deadlock detected; 40001 means serialization failure.** Both can require a complete transaction retry, but they describe different concurrency problems.

---

## Lesson Summary

A deadlock occurs when transactions wait for one another in a cycle. Ordinary blocking is different: one transaction waits for a blocker that can still finish.

Remember:

- A wait-for graph shows which transaction is waiting for another.
- A cycle means a deadlock.
- PostgreSQL automatically detects deadlocks and aborts one transaction.
- SQLSTATE 40P01 identifies a deadlock.
- Do not depend on which transaction PostgreSQL selects as the victim.
- Prevent many deadlocks by acquiring shared resources in a consistent order.
- Keep transactions short and handle retryable failures carefully.
- MVCC keeps multiple row versions so ordinary reads can use a suitable snapshot.
- Ordinary reads and row updates usually do not block each other in PostgreSQL, but writers and explicit lockers can still conflict.
- Old row versions cannot be removed while active transactions may still need them.
- VACUUM reclaims obsolete versions for reuse; autovacuum automates routine maintenance.
- Long-running transactions can delay cleanup.

### The One-Sentence Test

PostgreSQL combines locks to coordinate conflicting changes with MVCC snapshots that let ordinary readers use the correct row versions, while deadlock detection and VACUUM keep concurrent work safe and manageable.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Blocking | Waiting for another transaction to release a conflicting lock. |
| Deadlock | A cycle in which transactions wait for resources held by one another. |
| Wait-for graph | A diagram showing which transactions are waiting for other transactions. |
| Deadlock victim | The transaction PostgreSQL chooses to abort to break a deadlock. |
| SQLSTATE 40P01 | PostgreSQL error code for deadlock_detected. |
| SQLSTATE 40001 | PostgreSQL error code for serialization_failure. |
| Consistent lock order | A rule that makes transactions acquire shared resources in the same sequence. |
| MVCC | Multi-version concurrency control: keeping multiple row versions so transactions can use appropriate snapshots. |
| Row version | One stored version of a row's contents. |
| Snapshot | The database view that determines which committed row versions a query can see. |
| Dead tuple | An obsolete row version that is no longer visible to any transaction and can be cleaned up. |
| VACUUM | PostgreSQL maintenance command that removes safely removable dead versions and makes their space reusable. |
| Autovacuum | PostgreSQL's background process that schedules routine VACUUM and ANALYZE work. |
| Lock wait | A period during which a transaction waits to acquire a conflicting lock. |
| deadlock_timeout | PostgreSQL setting for how long to wait before checking whether a lock wait is a deadlock. |
| lock_timeout | PostgreSQL setting that can abort a statement after it waits too long for a lock. |

## Further Reading

These official PostgreSQL 19 references were used to verify the behaviour in this lesson:

- [PostgreSQL — Explicit Locking](https://www.postgresql.org/docs/19/explicit-locking.html): deadlocks, automatic detection, consistent lock ordering, and recovery.
- [PostgreSQL — MVCC Introduction](https://www.postgresql.org/docs/19/mvcc-intro.html): row snapshots and the relationship between ordinary reads and writes.
- [PostgreSQL — Routine Vacuuming](https://www.postgresql.org/docs/19/routine-vacuuming.html): old row versions, reusable storage, vacuum, and autovacuum.
- [PostgreSQL — VACUUM](https://www.postgresql.org/docs/19/sql-vacuum.html): VACUUM command syntax and behaviour.
- [PostgreSQL — Lock Management](https://www.postgresql.org/docs/19/runtime-config-locks.html): deadlock_timeout.
- [PostgreSQL — Client Connection Defaults](https://www.postgresql.org/docs/19/runtime-config-client.html): lock_timeout.
- [PostgreSQL — Viewing Locks](https://www.postgresql.org/docs/19/monitoring-locks.html): inspecting outstanding locks.
- [PostgreSQL — pg_stat_activity](https://www.postgresql.org/docs/19/monitoring-stats.html): session activity and wait-event information.
- [PostgreSQL — System Information Functions](https://www.postgresql.org/docs/19/functions-info.html): pg_blocking_pids().
- [PostgreSQL — Error Codes](https://www.postgresql.org/docs/19/errcodes-appendix.html): SQLSTATE values, including 40P01 and 40001.
- [PostgreSQL — Serialization Failure Handling](https://www.postgresql.org/docs/19/mvcc-serialization-failure-handling.html): retrying transactions after concurrency failures.

**Chapter 7 is now complete at manuscript level.** The next course chapter is **Chapter 8 — Reliability: Logging, Recovery, Replication**, beginning with **Write-Ahead Logging (WAL)**.
