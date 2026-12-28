---
lesson_id: DBMS-CH07-L02
title: "Isolation Levels and Their Anomalies"
chapter_id: DBMS-CH07
course_id: DBMS
status: completed
order: 2
---

# Isolation Levels and Their Anomalies

## Why This Lesson Matters

In the previous lesson, you learned to group related database changes into one transaction. That protects one business operation from being recorded halfway.

But a database is rarely used by one person at a time.

Imagine two shop workers checking the same shelf. Worker A reads that two copies of a book are available. At almost the same moment, Worker B reads the same number. Both accept an order for two copies. Each worker's decision looked correct when they made it, but together they may promise four copies when only two exist.

A transaction can be well formed and still make a poor decision because another transaction is changing the database at the same time.

Database systems need rules for what one transaction is allowed to see while other transactions are running. These rules are called **isolation levels**.

An isolation level is like a rulebook for a shared workroom. It decides how much of other workers' in-progress or newly completed work your transaction can observe. A stricter rulebook gives a more stable view, but the database may need extra coordination, may reject a transaction, or may make some operations wait. The exact cost depends on the database system and its implementation.

This lesson introduces the classic read problems, compares the isolation levels, and demonstrates the behaviour of PostgreSQL using two concurrent sessions.

> **Important distinction:** Isolation-level names are standard SQL vocabulary, but different database systems do not always implement them in exactly the same way. The practical examples in this lesson use PostgreSQL 19. Where PostgreSQL behaves more strictly than the SQL standard's minimum requirement, that difference is stated clearly.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain an isolation level in plain language.
- Distinguish dirty reads, non-repeatable reads, phantom reads, and serialization anomalies.
- Read the standard isolation-level comparison table.
- Explain PostgreSQL's actual behaviour for READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, and SERIALIZABLE.
- Demonstrate a non-repeatable read and a phantom read using two sessions.
- Explain why PostgreSQL does not expose dirty reads, even when READ UNCOMMITTED is requested.
- Demonstrate write skew as a serialization anomaly.
- Explain why a SERIALIZABLE transaction may fail and why the application must retry the whole transaction.

## Prerequisites

You should understand the basic transaction commands from Lesson 1:

- BEGIN starts an explicit transaction.
- COMMIT finishes the transaction successfully.
- ROLLBACK aborts the current transaction.
- A savepoint allows partial recovery within a transaction.

You should also be comfortable with basic SELECT, INSERT, and UPDATE statements.

---

## The Shared-Room Analogy

Imagine that several people are editing the same shared register.

- One person is reading a page.
- Another person is correcting an entry.
- A third person is adding a new row.

The database must decide what the first person is allowed to see.

There are several possible rules:

1. A reader may see only changes that have been committed.
2. A reader may see a fresh view every time they run a statement.
3. A reader may keep the same view for the whole transaction.
4. The database may go further and reject a combination of transactions if their combined result could not have happened one at a time.

The isolation level selects the rules for a transaction.

### What is an isolation level?

An **isolation level** is a setting that controls which effects of concurrent transactions a transaction can observe and which concurrency outcomes the database must prevent.

The word *concurrent* means that multiple transactions overlap in time. They may run on separate connections, users, or application servers.

An isolation level does not mean that every transaction must run entirely alone. Databases aim to let useful work happen at the same time while preserving the guarantees requested by each transaction.

### What is a read anomaly?

A **read anomaly** is an unexpected result that can occur when a transaction reads data while another transaction is changing it.

Think of reading a shared noticeboard while someone else is updating it. Depending on the rules, you might see an unfinished message, a changed message on your second visit, or a new notice that appeared between two searches.

The classic read anomalies are:

- Dirty read
- Non-repeatable read
- Phantom read

A fourth problem, the **serialization anomaly**, is about the combined result of transactions. It is not just one unusual SELECT result. It occurs when successfully committed transactions together produce an outcome that no one-at-a-time ordering could produce.

---

## First Understand the Four Problems

### Dirty read — seeing unfinished work

A **dirty read** happens when one transaction reads a change made by another transaction that has not committed.

Imagine that a shop worker temporarily changes a product's price from ₹100 to ₹20 while correcting an entry. A second worker sees ₹20 and uses it to prepare an order. The first worker then discovers the correction was wrong and rolls back. The real committed price is still ₹100, but the second worker already used the temporary value.

The second worker read another transaction's uncommitted work. That is a dirty read.

A simple timeline:

| Moment | Session A | Session B |
|---|---|---|
| 1 | Begins a transaction. | |
| 2 | Changes the price to ₹20 but does not commit. | |
| 3 | | Reads the price as ₹20. |
| 4 | Rolls back. | |
| 5 | The committed price is still ₹100. | Has already used the uncommitted value. |

Why is this dangerous? Because Session B made a decision using data that may disappear.

### Non-repeatable read — the same row changes

A **non-repeatable read** happens when a transaction reads a row, another transaction changes and commits that row, and the first transaction reads it again and gets a different value.

Imagine that you check the price of a book and see ₹100. Before you check again, another worker updates the price to ₹120 and commits. Your next read returns ₹120.

You asked for the same row, but its committed value changed between your reads.

| Moment | Session A | Session B |
|---|---|---|
| 1 | Reads the book price: ₹100. | |
| 2 | | Updates the price to ₹120 and commits. |
| 3 | Reads the same book again: ₹120. | |

This can surprise a transaction that assumes its earlier information is still valid.

### Phantom read — the result set changes

A **phantom read** happens when a transaction repeats a query that searches for rows matching a condition and finds a different set of matching rows because another transaction committed a change.

Imagine you ask the database:

> Show all support tickets whose status is OPEN.

You receive two rows. Another worker creates a third OPEN ticket and commits. When you run the same query again, you receive three rows.

The new ticket is a **phantom**: a newly visible row that now satisfies the query condition.

The important point is that a phantom is about the set of rows matching a condition. It is not simply a previously read row having a different value.

| Moment | Session A | Session B |
|---|---|---|
| 1 | Queries all OPEN tickets: 2 rows. | |
| 2 | | Inserts a new OPEN ticket and commits. |
| 3 | Repeats the same query: 3 rows. | |

An update can also create a phantom when it changes a row so that the row starts matching the search condition. A delete can make a matching row disappear.

### Serialization anomaly — the group result cannot be arranged one at a time

A **serial execution** is an arrangement in which transactions run one after another, without overlapping. The database may allow transactions to run concurrently, but a serializable result must be equivalent to some such one-at-a-time order.

A **serialization anomaly** happens when a group of successfully committed transactions produces a result that is not equivalent to any serial ordering of those transactions.

Think of two doctors who share an on-call rota. The rule is that at least one doctor must remain on call.

- Doctor A checks the rota and sees that both doctors are on call.
- Doctor B checks the rota and also sees that both are on call.
- Doctor A decides to go off call.
- Doctor B independently decides to go off call.
- Both changes commit.

The final rota has no doctor on call. If the transactions had run one at a time, the second doctor would have seen that only one doctor remained and would have stayed on call.

The final result cannot be explained by either one-at-a-time order. That is a serialization anomaly.

This example is also known as **write skew**: two transactions read overlapping information, then make changes to different rows based on that information. Neither transaction overwrites the same row as the other, so a weaker isolation mode may allow both changes to commit.

---

## The Four Standard Isolation Levels

The SQL standard defines four familiar isolation-level names, from weakest to strongest:

1. READ UNCOMMITTED
2. READ COMMITTED
3. REPEATABLE READ
4. SERIALIZABLE

A useful first comparison is the minimum protection defined by the SQL standard:

| Isolation level | Dirty read | Non-repeatable read | Phantom read | Serialization anomaly |
|---|---|---|---|---|
| READ UNCOMMITTED | Permitted | Permitted | Permitted | Possible |
| READ COMMITTED | Prevented | Permitted | Permitted | Possible |
| REPEATABLE READ | Prevented | Prevented | Permitted by the standard | Possible |
| SERIALIZABLE | Prevented | Prevented | Prevented | Prevented |

Read this table carefully:

- **Permitted** means the SQL standard allows that anomaly at the level; it does not mean every database must actually produce it.
- **Prevented** means the level must provide enough protection to rule it out.
- A database implementation may provide stronger guarantees than the minimum listed in the standard.

### READ UNCOMMITTED

This is the weakest named level in the standard. It permits a transaction to read changes that other transactions have not committed.

That can be useful for approximate reporting in some systems, but it can also expose data that later disappears after rollback.

Do not assume every database that accepts this setting truly allows dirty reads. PostgreSQL does not.

### READ COMMITTED

A transaction sees only data committed before each statement begins. It does not see another transaction's uncommitted changes.

However, a later statement can see changes that were committed after the earlier statement began. That means two SELECT statements within the same transaction may return different committed information.

This is the default isolation level in PostgreSQL.

### REPEATABLE READ

The aim is to keep the transaction's view stable. Once its snapshot has been established, later statements continue to read from that same snapshot, rather than seeing commits that happen afterwards.

Under the SQL standard, phantom reads are still permitted at this level. PostgreSQL's implementation is stronger: its REPEATABLE READ prevents the classic phantom-read phenomenon, but it can still allow serialization anomalies such as write skew.

### SERIALIZABLE

This is the strictest standard isolation level. Successful concurrent transactions must produce the same effect as some serial order of execution.

A database may have to reject one transaction when it detects that allowing all transactions to commit would violate this rule.

In PostgreSQL, an application using SERIALIZABLE must be prepared for serialization failures and must retry the entire transaction when one occurs.

---

## PostgreSQL's Actual Behaviour

The SQL standard describes minimum guarantees. PostgreSQL's behaviour is more specific.

| Requested level in PostgreSQL | Dirty read | Non-repeatable read | Phantom read | Serialization anomaly |
|---|---|---|---|---|
| READ UNCOMMITTED | Prevented | Possible | Possible | Possible |
| READ COMMITTED | Prevented | Possible | Possible | Possible |
| REPEATABLE READ | Prevented | Prevented | Prevented | Possible |
| SERIALIZABLE | Prevented | Prevented | Prevented | Prevented for committed transactions |

There are two details you must remember.

**First:** PostgreSQL treats READ UNCOMMITTED as READ COMMITTED. You can request the name, but the system uses READ COMMITTED behaviour. You cannot use PostgreSQL to demonstrate a genuine dirty read.

**Second:** PostgreSQL REPEATABLE READ prevents phantom reads, which is stronger than the SQL standard's minimum requirement for that level. It still does not guarantee that every group of concurrent transactions is equivalent to a serial execution.

These details are important when reading tutorials written for other database systems. A statement such as "REPEATABLE READ always allows phantom reads" is too broad. The answer depends on the database implementation.

### How PostgreSQL chooses what a transaction can see

PostgreSQL uses **multi-version concurrency control (MVCC)**. You will study its machinery in Lesson 4. For now, think of it as keeping versions of rows so readers can use an appropriate view of the data while writers make changes.

The two important snapshot rules are:

- Under READ COMMITTED, each statement gets a fresh view of data committed before that statement began.
- Under REPEATABLE READ, statements in the transaction use a stable snapshot established by the transaction's first query or data-modification statement.

SERIALIZABLE uses a stable snapshot as well, but PostgreSQL also checks whether the concurrent reads and writes could create a result that has no valid serial order. If so, it aborts a transaction rather than allowing the unsafe group to commit.

### A visual comparison

![Two PostgreSQL transactions: READ COMMITTED gets a fresh statement snapshot, while REPEATABLE READ keeps the transaction snapshot](./02-isolation-snapshots.svg)

In the diagram, Session A runs two reads. Session B commits a change between them.

- At READ COMMITTED, Session A's second statement sees the new committed value.
- At REPEATABLE READ, Session A keeps the earlier transaction snapshot and continues to see the earlier value.

That difference is the key to understanding a non-repeatable read.

---

## Setting the Isolation Level in PostgreSQL

You can choose the isolation level when starting a transaction:

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT *
FROM inventory_items;

COMMIT;
```

You can also start the transaction first and set its level before running the first query or data-modification statement:

```sql
BEGIN;

SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;

SELECT *
FROM inventory_items;

COMMIT;
```

Set the isolation level before the transaction has performed its first query or data modification. In PostgreSQL, you cannot change the isolation level after that work has started.

For this lesson, prefer the explicit form:

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;
```

It makes the example's intended behaviour clear to anyone reading it.

---

## Two-Session Demonstrations

The best way to understand isolation is to use two separate database sessions.

A **session** is one connection to the database. Open two independent query windows or terminal connections to the same PostgreSQL database. Label them Session A and Session B.

Follow the instructions in order. Some commands must remain uncommitted while you switch to the other session. Do not run the two sessions in one query window: that would not reproduce the concurrent situation.

### Prepare the practice data

The lab uses three small tables:

- inventory_items for row-value changes;
- support_tickets for condition-based result sets;
- on_call for the write-skew example.

> **Practice database only:** The setup drops a schema named `isolation_lab` if it already exists. Do not use this schema name for real work. Run the setup in a disposable learning database.

Run once in either session:

```sql
DROP SCHEMA IF EXISTS isolation_lab CASCADE;
CREATE SCHEMA isolation_lab;

SET search_path TO isolation_lab;

CREATE TABLE inventory_items (
    item_id integer PRIMARY KEY,
    item_name text NOT NULL,
    unit_price numeric(10, 2) NOT NULL
);

INSERT INTO inventory_items (item_id, item_name, unit_price)
VALUES (1, 'Database Basics', 100.00);

CREATE TABLE support_tickets (
    ticket_id integer PRIMARY KEY,
    subject text NOT NULL,
    status text NOT NULL
        CHECK (status IN ('OPEN', 'CLOSED'))
);

INSERT INTO support_tickets (ticket_id, subject, status)
VALUES
    (1, 'Login problem', 'OPEN'),
    (2, 'Payment question', 'OPEN'),
    (3, 'Password reset', 'CLOSED');

CREATE TABLE on_call (
    doctor_name text PRIMARY KEY,
    is_on_call boolean NOT NULL
);

INSERT INTO on_call (doctor_name, is_on_call)
VALUES
    ('Asha', true),
    ('Bilal', true);
```

Now run this command in **both Session A and Session B**:

```sql
SET search_path TO isolation_lab;
```

Each connection has its own session settings. Setting the search path in Session A does not automatically set it in Session B.

---

## Demonstration 1 — Dirty Read

We first try to reproduce a dirty read.

### Session A — make an uncommitted change

```sql
BEGIN;

UPDATE inventory_items
SET unit_price = 20.00
WHERE item_id = 1;

-- Do not COMMIT yet.
-- Leave this transaction open.
```

Session A has changed the price inside its transaction. The change is not committed.

### Session B — request READ UNCOMMITTED

```sql
BEGIN ISOLATION LEVEL READ UNCOMMITTED;

SELECT item_id, item_name, unit_price
FROM inventory_items
WHERE item_id = 1;
```

In PostgreSQL, Session B sees the committed price of **100.00**, not Session A's uncommitted value of 20.00.

This is expected. PostgreSQL maps READ UNCOMMITTED to READ COMMITTED.

Now finish Session B:

```sql
COMMIT;
```

Finish Session A by rolling back:

```sql
ROLLBACK;
```

Check the price again:

```sql
SELECT item_id, unit_price
FROM inventory_items
WHERE item_id = 1;
```

The value is still 100.00.

### What did we learn?

- Session A created an uncommitted version of the row.
- Session B did not read that uncommitted value.
- Session A rolled back, so the temporary value was discarded.
- PostgreSQL does not expose dirty reads at any of its supported isolation modes.

This exercise demonstrates the protection, not a dirty read itself. A database system that truly implements READ UNCOMMITTED may behave differently. Do not transfer the PostgreSQL result table to another database without checking its documentation.

---

## Demonstration 2 — Non-Repeatable Read

Now we use READ COMMITTED, PostgreSQL's default level.

### Session A — read the price for the first time

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;

SELECT unit_price
FROM inventory_items
WHERE item_id = 1;
```

The result is 100.00.

Keep Session A open.

### Session B — change and commit the price

```sql
BEGIN;

UPDATE inventory_items
SET unit_price = 120.00
WHERE item_id = 1;

COMMIT;
```

Session B has successfully committed the new price.

### Session A — read the same row again

```sql
SELECT unit_price
FROM inventory_items
WHERE item_id = 1;

COMMIT;
```

The second result is 120.00.

Session A read the same row twice inside one transaction, but it received two different committed values. This is a non-repeatable read.

### Repeat the experiment with REPEATABLE READ

Reset the price to 100.00 outside any open transaction:

```sql
UPDATE inventory_items
SET unit_price = 100.00
WHERE item_id = 1;
```

Now follow this order.

**Session A:**

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT unit_price
FROM inventory_items
WHERE item_id = 1;
```

Session A sees 100.00 and establishes its transaction snapshot.

**Session B:**

```sql
BEGIN;

UPDATE inventory_items
SET unit_price = 120.00
WHERE item_id = 1;

COMMIT;
```

**Session A:**

```sql
SELECT unit_price
FROM inventory_items
WHERE item_id = 1;

COMMIT;
```

Session A still sees 100.00. Its transaction snapshot has not changed, even though Session B committed 120.00.

A new transaction started after Session B's commit will see 120.00.

### What did we learn?

- READ COMMITTED uses a fresh snapshot for each statement.
- REPEATABLE READ keeps a stable transaction snapshot.
- A stable snapshot prevents this non-repeatable read in PostgreSQL.

---

## Demonstration 3 — Phantom Read

Now we query a set of rows rather than one known row.

The question is:

> How many support tickets are OPEN?

### Session A — count open tickets

```sql
BEGIN ISOLATION LEVEL READ COMMITTED;

SELECT ticket_id, subject
FROM support_tickets
WHERE status = 'OPEN'
ORDER BY ticket_id;
```

Two rows are returned.

### Session B — insert a new matching row

```sql
BEGIN;

INSERT INTO support_tickets (ticket_id, subject, status)
VALUES (4, 'Delivery question', 'OPEN');

COMMIT;
```

Session B has committed a new OPEN ticket.

### Session A — repeat the same condition-based query

```sql
SELECT ticket_id, subject
FROM support_tickets
WHERE status = 'OPEN'
ORDER BY ticket_id;

COMMIT;
```

Three rows are now returned. Ticket 4 is the phantom row.

### Repeat with REPEATABLE READ

Delete the extra row outside an open transaction:

```sql
DELETE FROM support_tickets
WHERE ticket_id = 4;
```

Now repeat the experiment using REPEATABLE READ.

**Session A:**

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT ticket_id, subject
FROM support_tickets
WHERE status = 'OPEN'
ORDER BY ticket_id;
```

Two rows are returned. The transaction snapshot is now established.

**Session B:**

```sql
BEGIN;

INSERT INTO support_tickets (ticket_id, subject, status)
VALUES (4, 'Delivery question', 'OPEN');

COMMIT;
```

**Session A:**

```sql
SELECT ticket_id, subject
FROM support_tickets
WHERE status = 'OPEN'
ORDER BY ticket_id;

COMMIT;
```

Session A still sees two rows. PostgreSQL REPEATABLE READ prevents this phantom from appearing in the transaction's stable snapshot.

### What did we learn?

- A phantom changes which rows satisfy a condition.
- READ COMMITTED can show new matching rows on a later statement.
- PostgreSQL REPEATABLE READ keeps the earlier snapshot and does not show the newly committed row.
- The SQL standard allows phantom reads at REPEATABLE READ, but PostgreSQL provides stronger protection.

---

## Demonstration 4 — Serialization Anomaly (Write Skew)

This final example is important because it shows why a stable snapshot alone is not the strongest possible guarantee.

Our business rule is:

> At least one doctor must remain on call.

There are two doctors:

- Asha
- Bilal

Both are currently on call.

Each doctor can decide to leave the rota only when at least two doctors are on call. The rule sounds safe, but two concurrent transactions can both make the decision from the same old information.

### Test the anomaly under REPEATABLE READ

Reset the practice data first:

```sql
UPDATE on_call
SET is_on_call = true;
```

Check the starting state:

```sql
SELECT *
FROM on_call
ORDER BY doctor_name;
```

Both rows should show true.

Now follow the order exactly.

**Session A: start and read the rota**

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT count(*) AS doctors_on_call
FROM on_call
WHERE is_on_call = true;
```

The result is 2. Leave the transaction open.

**Session B: start and read the same rota**

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ;

SELECT count(*) AS doctors_on_call
FROM on_call
WHERE is_on_call = true;
```

The result is also 2. Leave the transaction open.

Both transactions have now read a snapshot in which two doctors are on call.

**Session A: turn Asha off call and commit**

```sql
UPDATE on_call
SET is_on_call = false
WHERE doctor_name = 'Asha';

COMMIT;
```

**Session B: turn Bilal off call and commit**

```sql
UPDATE on_call
SET is_on_call = false
WHERE doctor_name = 'Bilal';

COMMIT;
```

Now inspect the final result in either session:

```sql
SELECT *
FROM on_call
ORDER BY doctor_name;
```

Both rows may now show false.

The business rule has been broken even though both transactions used REPEATABLE READ and both committed successfully.

Why? Because the transactions updated different rows. Their snapshots were stable, but neither transaction detected that the other transaction's decision depended on the same shared rule.

This is write skew, a serialization anomaly.

### Repeat the same idea with SERIALIZABLE

Reset the rota:

```sql
UPDATE on_call
SET is_on_call = true;
```

Now start both transactions at SERIALIZABLE.

**Session A:**

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;

SELECT count(*) AS doctors_on_call
FROM on_call
WHERE is_on_call = true;
```

**Session B:**

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;

SELECT count(*) AS doctors_on_call
FROM on_call
WHERE is_on_call = true;
```

Both sessions should read 2 before either updates.

**Session A:**

```sql
UPDATE on_call
SET is_on_call = false
WHERE doctor_name = 'Asha';

COMMIT;
```

**Session B:**

```sql
UPDATE on_call
SET is_on_call = false
WHERE doctor_name = 'Bilal';

COMMIT;
```

In PostgreSQL, the database detects the dangerous dependency pattern and aborts one transaction with a serialization failure. Depending on the exact execution timing, the error may be reported while running a statement or when committing.

The relevant SQLSTATE is `40001`.

Do not assume that Session A is always the one that succeeds or Session B is always the one that fails. The database chooses which transaction to cancel based on the conflict it detects.

If a transaction fails, end the failed transaction if necessary with:

```sql
ROLLBACK;
```

Then inspect the rota:

```sql
SELECT *
FROM on_call
ORDER BY doctor_name;
```

The committed state preserves at least one doctor on call. The cancelled transaction must be retried from the beginning. The retry must read the rota again and evaluate the rule again. If one doctor is already off call, the remaining doctor must stay on call. Do not blindly repeat the UPDATE that failed.

### Why must the whole transaction be retried?

The transaction's decision was based on an earlier snapshot. Retrying only the final UPDATE would reuse a decision that may no longer be correct.

The application-level logic should look like this:

1. Begin a new SERIALIZABLE transaction.
2. Read the current number of doctors on call.
3. If more than one doctor is on call, mark the chosen doctor off call.
4. If only one doctor is on call, make no change.
5. Commit if the transaction succeeds.
6. If SQLSTATE 40001 is raised, roll back and retry this entire sequence using a new transaction and a fresh read.

In simplified application pseudocode:

```text
begin SERIALIZABLE transaction
read current on-call count

if on-call count > 1:
    mark this doctor off call
else:
    keep this doctor on call

commit

if serialization failure:
    roll back
    repeat the entire operation from the first read
```

A production application should implement retries carefully. It should use a bounded retry policy, distinguish serialization failures from unrelated errors, and avoid repeating external side effects such as sending an email inside the retry loop.

---

## What the Levels Really Mean in PostgreSQL

Let's put the four demonstrations together.

| Problem | READ COMMITTED | REPEATABLE READ | SERIALIZABLE |
|---|---|---|---|
| Dirty read | Prevented | Prevented | Prevented |
| Non-repeatable read | Possible | Prevented | Prevented |
| Phantom read | Possible | Prevented in PostgreSQL | Prevented |
| Serialization anomaly | Possible | Possible | Prevented for committed transactions; a transaction may be aborted |

PostgreSQL's READ UNCOMMITTED behaves exactly like READ COMMITTED, so it has the same protections in this table.

### Does a stronger level always mean a slower database?

Not necessarily.

A stronger isolation level can create additional work, waiting, conflict checks, or transaction retries. But performance depends on the workload and implementation. Some systems use locking, some use multi-version snapshots, and some combine techniques.

For PostgreSQL specifically:

- READ COMMITTED is often suitable for ordinary operations.
- REPEATABLE READ is useful when a transaction needs a stable view across multiple statements.
- SERIALIZABLE is appropriate when a business rule depends on a set of reads and writes that must behave as if transactions ran one at a time.
- SERIALIZABLE requires the application to handle serialization failures and retry whole transactions.

Do not choose isolation levels by guessing which is fastest. State the correctness requirement first, then measure the real workload.

### What if an application needs a business rule across multiple rows?

The on-call example shows that checking one row or a count and then updating a different row may not protect a rule involving the whole set.

Depending on the application, the correct approach may use:

- SERIALIZABLE transactions with retry handling;
- explicit locks, which are the next lesson's topic;
- a schema or constraint design that makes the rule enforceable;
- a single row or other coordination point representing the shared rule.

Do not add locks blindly. The next lesson explains what locks do and how to avoid common mistakes.

---

## Practical Exercise

Use your own notes and two PostgreSQL sessions. Do not read the answer guidance until you have attempted each task.

### Exercise 1 — Name the anomaly

Session A reads a customer's address. Session B changes that address and commits. Session A reads the same customer row again and sees the new address.

Which anomaly occurred? Explain why.

### Exercise 2 — Dirty-read protection

Session A changes a product price but does not commit. Session B requests READ UNCOMMITTED in PostgreSQL and reads the product price.

What value should Session B see? Why?

### Exercise 3 — Find the phantom

Session A queries all orders with status PENDING and receives five rows. Session B inserts another PENDING order and commits. Session A repeats the query and receives six rows.

Which anomaly occurred? Why is it not simply a non-repeatable read?

### Exercise 4 — Choose the level

A monthly report runs four SELECT statements inside one transaction. The report must use one stable database view even if other users commit changes while the report is being generated.

Which PostgreSQL isolation level is a sensible starting point? Explain.

### Exercise 5 — Identify write skew

Two employees are assigned to a support rota. At least one must be available. Both transactions read that two employees are available, then each marks a different employee unavailable. Both commit.

What is the anomaly? Why can REPEATABLE READ still allow it in PostgreSQL?

### Exercise 6 — Handle a serialization failure

A PostgreSQL transaction running at SERIALIZABLE receives SQLSTATE 40001.

Should the application repeat only the last UPDATE, or retry the whole transaction? Explain.

### Exercise 7 — Correct the statement

A learner writes:

"PostgreSQL REPEATABLE READ always allows phantom reads because the SQL standard says so."

Rewrite this statement accurately.

### Exercise 8 — Explain the trade-off

Why is it not always correct to choose SERIALIZABLE for every transaction? Give at least two considerations.

---

## Answer Guidance

### Exercise 1

A non-repeatable read occurred. Session A read the same row twice and observed a changed committed value after Session B's update.

### Exercise 2

Session B should see the previously committed price. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED, so it does not expose the uncommitted change made by Session A.

### Exercise 3

A phantom read occurred. The set of rows matching the PENDING condition changed when a new matching row was inserted and committed. A non-repeatable read usually describes a previously read row changing or disappearing; a phantom concerns the membership of a condition-based result set.

### Exercise 4

REPEATABLE READ is a sensible starting point in PostgreSQL when the report needs one stable snapshot across statements. SERIALIZABLE may be needed if the transaction also makes decisions or writes that must be equivalent to a serial execution. A read-only report should state its actual correctness requirement rather than automatically choosing the strongest mode.

### Exercise 5

This is write skew, a serialization anomaly. Both transactions read the same snapshot and update different rows. PostgreSQL REPEATABLE READ provides a stable snapshot but does not guarantee that all committed transactions are equivalent to a serial execution.

### Exercise 6

Retry the whole transaction from the beginning. The transaction's earlier reads were part of the decision, so the retry must obtain a fresh snapshot and re-evaluate the rule.

### Exercise 7

A correct version is:

"Although the SQL standard permits phantom reads at REPEATABLE READ, PostgreSQL's REPEATABLE READ implementation prevents the classic phantom-read phenomenon. It can still allow serialization anomalies such as write skew."

### Exercise 8

SERIALIZABLE may cause transactions to be aborted and retried, and its conflict monitoring adds work. For simple operations, READ COMMITTED may already meet the business requirement and permit more concurrency. Choose the weakest level that still guarantees the required correctness, and test it under a realistic workload.

---

## Knowledge Assessment

Try to answer each question before reading its explanation.

1. What does an isolation level control?
2. What is a dirty read?
3. What is a non-repeatable read?
4. What is a phantom read?
5. How does a phantom read differ from a non-repeatable read?
6. What is a serial execution?
7. What is a serialization anomaly?
8. Which isolation level is the default in PostgreSQL?
9. Does PostgreSQL allow a transaction to read another transaction's uncommitted changes?
10. What does PostgreSQL do when READ UNCOMMITTED is requested?
11. What is the key snapshot difference between READ COMMITTED and REPEATABLE READ in PostgreSQL?
12. Does PostgreSQL REPEATABLE READ prevent the classic phantom-read phenomenon?
13. Can PostgreSQL REPEATABLE READ still allow a serialization anomaly?
14. What is write skew?
15. What should an application do after a serialization failure with SQLSTATE 40001?

### Answers and Explanations

1. **An isolation level controls what a transaction can observe from concurrent transactions and what concurrency outcomes are allowed.** It defines the transaction's view and guarantees.
2. **A dirty read is reading another transaction's uncommitted change.** That change might later be rolled back.
3. **A non-repeatable read occurs when the same row is read again and has a different committed value.** Another transaction changed and committed the row between the reads.
4. **A phantom read occurs when a repeated condition-based query returns a different set of matching rows.** Another transaction committed a change that affected the result set.
5. **A non-repeatable read concerns a previously read row; a phantom concerns which rows match a query condition.** The distinction is about a row's value versus result-set membership.
6. **A serial execution runs transactions one after another without overlap.** It is the reference model for the strongest isolation guarantee.
7. **A serialization anomaly is a committed combined outcome that cannot be explained by any serial ordering of the transactions.** The on-call example is one case.
8. **READ COMMITTED.** It is PostgreSQL's ordinary default.
9. **No.** PostgreSQL does not expose dirty reads at its supported isolation modes.
10. **It treats READ UNCOMMITTED as READ COMMITTED.** The name is accepted, but the weaker dirty-read behaviour is not implemented.
11. **READ COMMITTED takes a fresh snapshot for each statement, while REPEATABLE READ keeps one stable transaction snapshot.** That is why a later SELECT can see a new commit at READ COMMITTED but not at REPEATABLE READ.
12. **Yes.** PostgreSQL REPEATABLE READ prevents the classic phantom-read phenomenon, stronger than the SQL standard's minimum requirement.
13. **Yes.** It can still allow serialization anomalies such as write skew.
14. **Write skew occurs when transactions read overlapping information and update different rows based on that information, causing a shared rule to be broken.**
15. **Retry the whole transaction from the beginning.** The application must re-read the data and re-evaluate the business rule using a fresh transaction snapshot.

---

## Lesson Summary

Isolation levels define the rules for what a transaction can observe while other transactions run at the same time.

Remember the four problems:

- Dirty read: see uncommitted work.
- Non-repeatable read: the same row has a different committed value on a later read.
- Phantom read: the set of rows matching a condition changes on a repeated query.
- Serialization anomaly: a group of committed transactions produces a result that could not have happened in any serial order.

Remember PostgreSQL's actual behaviour:

- READ UNCOMMITTED behaves like READ COMMITTED.
- READ COMMITTED gets a fresh snapshot for each statement.
- REPEATABLE READ keeps a stable transaction snapshot and prevents classic phantom reads, but can still allow write skew.
- SERIALIZABLE protects the serial-execution guarantee by aborting a transaction when necessary.
- A serialization failure requires retrying the whole transaction, not just its final statement.

### The One-Sentence Test

An isolation level controls which concurrent changes a transaction can observe and whether the final result of concurrent transactions must be equivalent to running them one at a time.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Isolation level | The rule that controls a transaction's view of concurrent work. |
| Concurrent transaction | A transaction that overlaps in time with another transaction. |
| Read anomaly | An unexpected read result caused by concurrent changes. |
| Dirty read | Reading another transaction's uncommitted change. |
| Non-repeatable read | Reading the same row twice and seeing a different committed value. |
| Phantom read | Repeating a condition-based query and seeing a different set of matching rows. |
| Serial execution | Running transactions one at a time in a chosen order. |
| Serialization anomaly | A committed combined result that cannot occur under any serial ordering. |
| Write skew | A serialization anomaly where transactions read shared information but update different rows, breaking a shared rule. |
| Snapshot | The view of committed database versions available to a transaction or statement. |
| MVCC | Multi-version concurrency control: keeping row versions so transactions can work with appropriate snapshots. |
| Serialization failure | An error raised when a serializable transaction cannot safely commit with the concurrent work. |
| SQLSTATE 40001 | PostgreSQL error code commonly used for serialization failures. |

## Further Reading

These official PostgreSQL 19 references were used to check the implementation details and SQL syntax in this lesson:

- [PostgreSQL — Transaction Isolation](https://www.postgresql.org/docs/19/transaction-iso.html): definitions, the standard comparison table, and PostgreSQL's actual behaviour for all four levels.
- [SET TRANSACTION](https://www.postgresql.org/docs/19/sql-set-transaction.html): choosing the isolation level for a transaction and the rules about when it may be changed.
- [BEGIN](https://www.postgresql.org/docs/19/sql-begin.html): starting a transaction with an explicit isolation level.
- [PostgreSQL — MVCC Introduction](https://www.postgresql.org/docs/19/mvcc-intro.html): the multi-version concurrency model behind PostgreSQL snapshots.
- [PostgreSQL — Error Codes](https://www.postgresql.org/docs/19/errcodes-appendix.html): SQLSTATE codes, including serialization failure.

Next lesson: **Locking, Two-Phase** — how databases coordinate conflicting operations, why locks are acquired and released, and how two-phase locking helps produce correct schedules.
