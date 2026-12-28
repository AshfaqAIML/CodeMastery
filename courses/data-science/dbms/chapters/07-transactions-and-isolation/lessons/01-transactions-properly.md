---
lesson_id: DBMS-CH07-L01
title: "Transactions, Properly"
chapter_id: DBMS-CH07
course_id: DBMS
status: completed
order: 1
---

# Transactions, Properly

## Why This Lesson Matters

Imagine a customer orders two books from a shop. The shop must reduce the available stock, create an order record, calculate the amount due, and perhaps reserve the items for packing. These steps describe one business action: accepting an order.

Now imagine the stock is reduced successfully, but the order record fails because the customer ID does not exist. The database would say that two books are no longer available, even though no order was created. The shop's records would disagree with reality.

A database transaction prevents this kind of half-finished database change. It lets us group several related operations into one unit: either the complete unit is accepted, or its database changes are undone.

That is the practical meaning of a transaction. It is not merely a SQL command, and it is not simply a synonym for saving data. It is a boundary around one logical piece of work.

In Chapter 1, you met ACID as the four promises of a database transaction. This lesson turns the transaction boundary into a practical skill. The next lessons will examine what happens when multiple transactions run at the same time.

> **In this lesson:** You will learn transaction boundaries, BEGIN, COMMIT, ROLLBACK, autocommit, failed transaction recovery, and savepoints. We will use PostgreSQL syntax for hands-on examples. The central ideas apply broadly, but exact command behavior and defaults can differ between database systems.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain a transaction as one logical unit of database work.
- Decide which database operations belong inside the same transaction.
- Use BEGIN, COMMIT, and ROLLBACK to control a transaction.
- Explain autocommit and why separate statements may not form one business operation.
- Recognise that a failed PostgreSQL transaction must be rolled back or recovered to a savepoint.
- Use a savepoint to undo only a later part of a transaction.
- Explain what a database transaction can undo and what it cannot undo outside the database.

## Prerequisites

You should recognise basic SQL statements such as SELECT, INSERT, and UPDATE, and understand that a table stores related rows. You do not need to know isolation levels or locking yet. Those topics belong to the next lessons.

---

## The Core Idea: One Business Action, One Database Unit

Think of a transaction like a sealed shopping parcel.

A shop assistant may pick several items, check the order, and prepare an invoice. Until the parcel is accepted as one completed order, the shop should not record only half of the work as a finished sale. If a required step fails, the unfinished parcel is returned to the starting point.

A database transaction follows the same broad idea. It groups one or more database operations so the database can accept or reject them together.

Consider a simple bank transfer:

1. Subtract ₹500 from Account A.
2. Add ₹500 to Account B.
3. Record that the transfer has taken place.

These are separate SQL statements, but they are one logical business action. If the debit succeeds and the credit fails, the database must not keep only the debit.

The transaction creates a single boundary around the related changes.

### What is a transaction?

![Transaction lifecycle and recovery paths](./01-transaction-lifecycle.svg)


A **transaction** is a sequence of database operations treated as one logical unit of work.

The transaction has a beginning and an ending. Before the ending, its changes are not yet a successfully completed unit. At the ending, one of two broad outcomes is chosen:

- **Commit:** accept the complete transaction.
- **Rollback:** discard the transaction's changes.

In PostgreSQL, the familiar commands are:

| Command | Meaning |
|---|---|
| `BEGIN` | Start an explicit transaction block. |
| `COMMIT` | Successfully finish the transaction and accept its changes. |
| `ROLLBACK` | Abort the transaction and discard its changes. |

The words are straightforward:

- Begin: start the work.
- Commit: accept the work.
- Roll back: return the database to the state before this transaction's changes.

A transaction can contain one SQL statement or many. What matters is not the number of statements but whether they belong to one logical operation.

### A transaction is a boundary, not a magic repair button

A transaction does not automatically understand the business meaning of your application. It does not know that a customer should receive two items, that an account should not go below zero, or that a particular order requires approval.

You must define the rules. Database constraints and correct application logic enforce those rules. The transaction ensures that the related database changes are treated as a unit.

For example, a constraint can prevent a stock quantity from becoming negative. A transaction can then group the stock reduction with the order creation. The constraint protects a rule; the transaction protects the group of changes.

---

## Connecting Transactions to ACID

You have already seen ACID in the introductory lesson. Here is how the practical transaction boundary connects to those promises.

| ACID property | Meaning in everyday language | What to remember here |
|---|---|---|
| Atomicity | All of the agreed work happens, or none of its database changes do. | Commit or roll back the unit. |
| Consistency | The database must satisfy the rules that have been defined for it. | Constraints and correct logic matter. |
| Isolation | Concurrent work should not interfere in an unacceptable way. | The next lesson studies the different levels of isolation. |
| Durability | A successfully committed result should survive a crash, subject to the database's durability configuration. | Commit is the success boundary. |

Do not mix up these properties.

- Atomicity is about all-or-nothing completion.
- Consistency is about preserving rules.
- Isolation is about concurrent transactions.
- Durability is about keeping committed results.

A transaction does not make incorrect business logic correct. For example, if an application accidentally transfers ₹500 to the wrong account and then commits, the database may have performed the transaction perfectly. The business decision was still wrong.

## Choosing a Transaction Boundary

A **transaction boundary** is the point where a logical unit of database work begins and the point where it is committed or rolled back.

A useful rule is:

> Put database changes in the same transaction when the business action is incomplete or incorrect unless all of those changes succeed together.

### Example: accepting an order

Suppose an online store accepts an order for two copies of a book. The database must:

1. Confirm that enough stock is available.
2. Reduce the stock quantity.
3. Create the order record.

The order should not be recorded without the stock reduction. The stock reduction should not be kept if the order record cannot be created.

These changes belong in one transaction.

### Example: viewing a product

A customer opens a product page and reads its title and price. This is generally a read operation, not a multi-step business action that requires several changes to be accepted together. It may need a transaction for other reasons, but there is no automatic rule that every SELECT must be placed inside a long explicit transaction.

### Example: sending an email

Suppose an order is saved and the application sends a confirmation email. The database transaction can undo database changes, but it cannot pull an email back from a recipient's inbox.

This distinction is important:

- Database writes can be committed or rolled back by the database transaction.
- External actions such as sending an email, calling a payment service, printing a label, or moving a physical item are not automatically undone by a database rollback.

A sensible application design usually commits the database work before sending a confirmation message. More advanced systems use reliable patterns such as an outbox to coordinate database changes with external messages. That design belongs to later application and distributed-systems study.

### Keep a transaction focused

A good transaction should be long enough to include all related database changes, but not unnecessarily long.

Avoid opening a transaction and then waiting for a human to respond, downloading a large file, or calling a slow external API before committing. A long-running transaction can hold resources and interfere with other database work. Locking and multi-version concurrency control will be explained later in this chapter.

---

## Starting a Transaction with BEGIN

In PostgreSQL, `BEGIN` starts an explicit transaction block.

Create two practice accounts before trying the transfer examples. The balance constraint prevents an account from being stored with a negative balance:

```sql
CREATE TABLE accounts (
    account_id text PRIMARY KEY,
    balance numeric(12, 2) NOT NULL CHECK (balance >= 0)
);

INSERT INTO accounts (account_id, balance)
VALUES ('A-100', 2500.00), ('B-200', 1000.00);
```

The following example is deliberately small:

```sql
BEGIN;

UPDATE accounts
SET balance = balance - 500
WHERE account_id = 'A-100';

UPDATE accounts
SET balance = balance + 500
WHERE account_id = 'B-200';

COMMIT;
```

Read it in stages:

1. `BEGIN` opens the transaction.
2. The first `UPDATE` changes Account A.
3. The second `UPDATE` changes Account B.
4. `COMMIT` accepts the transaction.

The two updates now form one transaction.

However, this example is not yet a complete production transfer. It does not check that Account A has enough money, nor does it verify that both account IDs matched exactly one row. Those are business rules the application must enforce.

### A safer transfer outline

A safer manual demonstration checks the result of each update before committing:

```sql
BEGIN;

UPDATE accounts
SET balance = balance - 500
WHERE account_id = 'A-100'
  AND balance >= 500
RETURNING account_id, balance;

-- Check that exactly one row was returned.
-- If zero rows were returned, issue ROLLBACK and stop.

UPDATE accounts
SET balance = balance + 500
WHERE account_id = 'B-200'
RETURNING account_id, balance;

-- Check that exactly one row was returned.
-- If zero rows were returned, issue ROLLBACK and stop.

COMMIT;
```

The `RETURNING` clause displays the rows changed by an UPDATE in PostgreSQL. It helps the operator or application verify the result.

For a real application, do not rely on a person reading the output. The program should check the affected-row count, and if a required update affects anything other than the expected number of rows, it should roll back and report the problem.

**Important:** Do not issue COMMIT simply because the SQL statements ran without a syntax error. Verify that the business operation actually succeeded.

---

## COMMIT: Accepting the Work

When the transaction has completed all required steps and the checks have passed, use `COMMIT`.

```sql
BEGIN;

INSERT INTO audit_events (event_type, description)
VALUES ('demo', 'A demonstration event');

COMMIT;
```

A successful commit ends the transaction and makes its database changes part of the committed database state. Other transactions can then observe the committed result according to the isolation rules in effect.

In PostgreSQL, a successful COMMIT is documented as making the changes visible to others and durable against a crash. The exact durability guarantees of any database depend on its configuration. Do not weaken durability settings casually in a real system.

Think of COMMIT as signing off the completed work. Once the database has successfully committed, a later ROLLBACK command cannot undo that already committed transaction. Reversing a committed business action normally requires a new compensating transaction, such as a refund or reversal entry.

### Commit is not the same as printing a success message

Applications should not tell a customer that an order has been saved before the database confirms that the transaction committed successfully.

A safe sequence is:

1. Start the database transaction.
2. Make the required database changes.
3. Verify required conditions.
4. Commit.
5. After successful commit, report success to the user or send the confirmation message.

If the commit fails, the application must not report that the order is safely stored.

---

## ROLLBACK: Rejecting the Work

Sometimes a transaction must not be completed.

Examples:

- Stock is no longer available.
- A required account does not exist.
- A constraint rejects an invalid value.
- The application discovers a business rule was not satisfied.
- A later database operation fails.

Use `ROLLBACK` to abort an open transaction.

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-101';

-- We discover that the order is invalid.
ROLLBACK;
```

The stock update is discarded as part of the rollback. The database returns to the state it had before this transaction began, for the changes made by this transaction.

Rollback does not mean that every event in the world is reversed. It only reverses the transactional database work covered by the transaction.

### A simple comparison

| Situation | What should happen? |
|---|---|
| Every required database step succeeds and checks pass. | COMMIT. |
| A required step fails before the transaction is complete. | ROLLBACK. |
| A rule is violated and the application decides the operation must stop. | ROLLBACK. |
| A transaction already committed, but the business needs a correction. | Create a new compensating transaction. |

---

## Autocommit: Why One Statement Is Not a Multi-Step Transaction

A database must decide what to do with a statement if you do not explicitly open a transaction.

In PostgreSQL, every statement still runs inside a transaction. By default, when you do not issue an explicit `BEGIN`, each statement is executed in its own implicit transaction. If the statement succeeds, it is committed automatically; if it fails, it is rolled back.

This behavior is commonly called **autocommit**.

Think of a small shop where each individual item is checked out and paid for separately. Each checkout is a complete unit. If you need three items to be accepted together as one order, you must group them into one checkout operation.

Consider these two statements:

```sql
UPDATE inventory
SET available_units = available_units - 2
WHERE sku = 'BOOK-101';

INSERT INTO orders (customer_id, sku, quantity)
VALUES (1, 'BOOK-101', 2);
```

When executed as separate statements under PostgreSQL's default autocommit behavior:

- The inventory update can commit successfully.
- The order insert can fail afterwards.
- The committed inventory change is not automatically undone by the later statement's failure.

That is why a multi-step business operation needs an explicit transaction.

Use this instead:

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 2
WHERE sku = 'BOOK-101';

INSERT INTO orders (customer_id, sku, quantity)
VALUES (1, 'BOOK-101', 2);

COMMIT;
```

Now the two changes are in the same transaction. If the insert fails and the transaction is rolled back, the inventory reduction is not kept.

### A note about database tools

Some database clients and application libraries manage transactions for you. A graphical SQL editor may have an autocommit toggle, and a programming library may begin and commit transactions automatically.

Always know the behavior of the tool you are using. Do not assume that two statements entered in a console are in one transaction just because they appear next to each other.

---

## What Happens When a Statement Fails?

An error does not always mean the entire transaction has already disappeared. The database may keep the transaction open but mark it as failed.

PostgreSQL demonstrates this clearly.

Imagine a table with a primary key:

```sql
CREATE TABLE demo_codes (
    code_id integer PRIMARY KEY,
    description text NOT NULL
);

INSERT INTO demo_codes (code_id, description)
VALUES (1, 'First code');
```

Now try to insert the same primary key again inside a transaction:

```sql
BEGIN;

INSERT INTO demo_codes (code_id, description)
VALUES (2, 'Second code');

INSERT INTO demo_codes (code_id, description)
VALUES (1, 'Duplicate code');

SELECT * FROM demo_codes;
```

The second INSERT violates the primary-key rule because `code_id = 1` already exists.

In PostgreSQL, after this error, the transaction enters an **aborted state**. Think of it as a work folder stamped "failed". PostgreSQL rejects further ordinary commands in that transaction until you recover to a savepoint or end the transaction.

The SELECT in this example will therefore fail with a message similar to:

```text
ERROR: current transaction is aborted,
commands ignored until end of transaction block
```

The database is not asking you to ignore the error and continue. It is preventing you from treating the incomplete transaction as if it were healthy.

To leave the failed transaction, issue:

```sql
ROLLBACK;
```

This discards the earlier successful INSERT of code 2 as well as the failed operation's transactional work.

### Why doesn't PostgreSQL just keep the first successful statement?

Because both statements were deliberately placed inside one transaction. The transaction's contract is all-or-nothing. Keeping the first change while silently discarding the second would break that contract.

If you intended the first change to survive independently, it should have been committed as a separate transaction, or you should have placed a savepoint before the optional part of the work.

### COMMIT after an error is not a repair

In PostgreSQL, a COMMIT issued while the transaction is aborted does not rescue the earlier successful statements. It has the effect of rolling the failed transaction back.

The safe habit is simple:

- If the transaction is healthy and complete, commit.
- If a required operation failed, roll back or recover to a deliberate savepoint.
- Do not assume that a COMMIT command can turn a failed transaction into a successful one.

---

## Savepoints: Undo Part of a Transaction

A **savepoint** is a named marker inside an open transaction. It allows you to discard the work done after that marker while keeping work done before it.

Think of editing a document with checkpoints. You save a checkpoint, try a change, and discover that the change is wrong. You return to the checkpoint without discarding everything you did earlier.

In PostgreSQL, the commands are:

| Command | Purpose |
|---|---|
| `SAVEPOINT name` | Create a marker inside the current transaction. |
| `ROLLBACK TO SAVEPOINT name` | Undo work after that marker and continue the transaction. |
| `RELEASE SAVEPOINT name` | Remove the marker while keeping the work completed after it. |

### Worked example: correct an order detail

Suppose a transaction updates inventory and then attempts to create an order. The first attempt uses an incorrect customer ID and fails. We can roll back to a savepoint, correct the order, and commit the valid work.

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 2
WHERE sku = 'BOOK-101'
  AND available_units >= 2;

SAVEPOINT before_order;

-- This fails if customer 999 does not exist.
INSERT INTO orders (customer_id, sku, quantity)
VALUES (999, 'BOOK-101', 2);

-- Recover the transaction to the savepoint.
ROLLBACK TO SAVEPOINT before_order;

-- Retry with a valid customer ID.
INSERT INTO orders (customer_id, sku, quantity)
VALUES (1, 'BOOK-101', 2);

RELEASE SAVEPOINT before_order;

COMMIT;
```

Read the flow carefully:

1. The transaction begins.
2. Inventory is reduced.
3. A savepoint is created.
4. The first order insert fails because its customer ID is invalid.
5. The transaction is recovered to the savepoint.
6. The valid order is inserted.
7. The savepoint is released.
8. The transaction commits.

The inventory update occurred before the savepoint, so rolling back to the savepoint preserves it. The failed order attempt is discarded.

**Safety check:** This example assumes the stock update affected exactly one row. In an application, verify that result before continuing. If stock was insufficient or the product did not exist, roll back the whole transaction instead.

Savepoints are useful, but do not scatter them everywhere. They are not a replacement for designing a clear transaction. Use them when a well-defined part of the work may be retried or selectively discarded.

---

## Practical Lab: Build and Test a Small Order Transaction

You will create a small practice schema in PostgreSQL. The lab demonstrates:

- A successful order that changes stock and creates an order record.
- A manual rollback that cancels a stock update.
- A constraint error that puts the transaction into an aborted state.
- A savepoint that allows part of a transaction to be retried.

> **Use a practice database.** The first command below drops a schema named `transaction_lab` if it already exists. Do not run it in a production database or in a schema containing data you need.

### Step 1 — Create the practice tables

```sql
DROP SCHEMA IF EXISTS transaction_lab CASCADE;
CREATE SCHEMA transaction_lab;
SET search_path TO transaction_lab;

CREATE TABLE customers (
    customer_id integer PRIMARY KEY,
    customer_name text NOT NULL
);

CREATE TABLE inventory (
    sku text PRIMARY KEY,
    product_name text NOT NULL,
    available_units integer NOT NULL
        CHECK (available_units >= 0)
);

CREATE TABLE orders (
    order_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id integer NOT NULL
        REFERENCES customers(customer_id),
    sku text NOT NULL
        REFERENCES inventory(sku),
    quantity integer NOT NULL
        CHECK (quantity > 0),
    created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO customers (customer_id, customer_name)
VALUES
    (1, 'Amina'),
    (2, 'Bilal');

INSERT INTO inventory (sku, product_name, available_units)
VALUES
    ('BOOK-101', 'Database Basics', 10),
    ('BOOK-202', 'SQL Practice', 5);
```

The tables use constraints:

- Primary keys prevent duplicate identifiers.
- Foreign keys ensure that an order refers to an existing customer and product.
- CHECK constraints reject negative stock and non-positive order quantities.
- NOT NULL prevents required values from being left empty.

These rules protect the database regardless of which application sends the SQL.

### Step 2 — Check the starting state

```sql
SELECT * FROM inventory ORDER BY sku;
SELECT * FROM orders ORDER BY order_id;
```

Expected starting stock:

| SKU | Product | Available units |
|---|---|---:|
| BOOK-101 | Database Basics | 10 |
| BOOK-202 | SQL Practice | 5 |

The orders table should be empty.

### Step 3 — Place a valid order

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 2
WHERE sku = 'BOOK-101'
  AND available_units >= 2
RETURNING sku, available_units;

-- Expect exactly one returned row.
-- Stop and ROLLBACK if no row is returned.

INSERT INTO orders (customer_id, sku, quantity)
VALUES (1, 'BOOK-101', 2)
RETURNING order_id, customer_id, sku, quantity;

COMMIT;
```

The expected result is one new order for customer 1 and stock reduced from 10 to 8.

Verify it:

```sql
SELECT * FROM inventory WHERE sku = 'BOOK-101';

SELECT order_id, customer_id, sku, quantity
FROM orders
ORDER BY order_id;
```

### Step 4 — Prove that ROLLBACK cancels a change

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-202'
RETURNING sku, available_units;

ROLLBACK;
```

Now read the inventory row:

```sql
SELECT sku, available_units
FROM inventory
WHERE sku = 'BOOK-202';
```

The value should still be 5. The update was performed inside a transaction, but the transaction was rolled back.

### Step 5 — Cause a constraint error

This time, try to create an order for a customer that does not exist. Do this in a transaction so you can observe the failed-transaction behavior.

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-202';

INSERT INTO orders (customer_id, sku, quantity)
VALUES (999, 'BOOK-202', 1);
```

The INSERT should fail because customer 999 is not in the customers table. In PostgreSQL, the transaction is now aborted.

Try this command to observe the behavior:

```sql
SELECT * FROM inventory;
```

It should be rejected while the transaction remains aborted. Now recover:

```sql
ROLLBACK;
```

Check the inventory and orders tables again. The stock reduction should not remain, and no order should have been added.

### Step 6 — Recover with a savepoint

Repeat the scenario, but place a savepoint before the order insert:

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-202'
  AND available_units >= 1
RETURNING sku, available_units;

SAVEPOINT before_order;

-- This insert should fail because customer 999 does not exist.
INSERT INTO orders (customer_id, sku, quantity)
VALUES (999, 'BOOK-202', 1);

-- Return to the savepoint after the error.
ROLLBACK TO SAVEPOINT before_order;

-- Retry with a valid customer.
INSERT INTO orders (customer_id, sku, quantity)
VALUES (2, 'BOOK-202', 1)
RETURNING order_id, customer_id, sku, quantity;

RELEASE SAVEPOINT before_order;

COMMIT;
```

The final result should be:

- One new order for customer 2.
- BOOK-202 stock reduced from 5 to 4.
- No order for customer 999.

### Step 7 — Explain what you observed

Write a short answer to each question in your own notes:

1. Which statements belonged to the successful order transaction?
2. Why did the stock return to its earlier value after ROLLBACK?
3. Why was SELECT rejected after the foreign-key error?
4. What work did ROLLBACK TO SAVEPOINT preserve?
5. Why was the order for customer 2 allowed to commit?

You have completed the lab when you can explain the outcomes without looking at the SQL.

---

## A Second Example: Updating a Customer's Contact Details

A user changes their email address and phone number in an account settings page. The application stores both values in the same customer row, so a single UPDATE may be enough.

For this example, extend the practice customer table and create an audit table first:

```sql
ALTER TABLE customers
    ADD COLUMN email text,
    ADD COLUMN phone text;

CREATE TABLE customer_audit (
    audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id integer NOT NULL REFERENCES customers(customer_id),
    event_type text NOT NULL,
    event_description text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);
```

Now both the customer update and the audit record can be tested in one transaction:

```sql
BEGIN;

UPDATE customers
SET email = 'amina@example.com',
    phone = '+91-90000-00000'
WHERE customer_id = 1;

INSERT INTO customer_audit (
    customer_id,
    event_type,
    event_description
)
VALUES (
    1,
    'CONTACT_UPDATED',
    'Email and phone details changed'
);

COMMIT;
```

The table and columns for `customer_audit` are illustrative; create them before running this example.

If the audit insert is required and it fails, the application may decide to roll back the customer update too. If the audit log is optional, the business rule may be different. The important point is that the transaction boundary should reflect the business requirement, not merely the order of lines in the code.

Ask yourself: **Would it be acceptable for the customer details to change without an audit record?** Your answer determines whether those writes belong in one transaction.

---

## Transaction Habits That Prevent Real Problems

### Start as late as reasonably possible

Do not open a transaction and then wait several minutes for user input. Gather and validate information first where possible, then open the transaction for the database work that must succeed together.

### Commit only after the required checks pass

A successful SQL statement does not prove that the business action is complete. Check affected-row counts, required records, constraints, and any other conditions that define success.

### Roll back after an unrecoverable error

Do not leave a failed transaction open. In PostgreSQL, a transaction that has entered the aborted state rejects ordinary SQL commands until it is rolled back or rolled back to a usable savepoint.

### Keep external actions outside the assumption of rollback

A database rollback cannot unsend an email, reverse a completed external API request, or return a parcel to a warehouse shelf. Plan the order of operations carefully.

### Do not confuse a committed transaction with an undo history

A normal ROLLBACK only applies to the current open transaction. It does not reverse a transaction that was already committed. A correction is usually represented by a new database operation.

### Use constraints as a second line of defence

An application should validate data before sending SQL, but the database should also enforce essential rules with constraints. Two different application servers can then rely on the same database rules.

---

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Running related UPDATE and INSERT statements separately under autocommit. | The first may commit even if the second fails. | Put related writes inside one explicit transaction. |
| Committing without checking whether the expected rows were changed. | A statement can succeed while changing zero rows. | Check affected-row counts and required conditions. |
| Assuming ROLLBACK can undo a committed transaction. | The transaction has already ended. | Use a new compensating transaction for a correction. |
| Continuing after a PostgreSQL error inside a transaction. | The transaction may be aborted. | Roll back, or recover to a savepoint. |
| Keeping a transaction open while waiting for a user or external service. | It can hold resources for too long. | Keep the transaction focused on database work. |
| Assuming an email or payment request is undone by database rollback. | External side effects are outside the database transaction. | Coordinate external actions separately. |
| Believing transactions automatically enforce every business rule. | The database only knows rules that are represented in constraints or correct logic. | Define the rules and enforce them deliberately. |

## Practice Exercises

Attempt these before reading the answer guidance.

### Exercise 1 — Identify the transaction boundary

A library application performs these operations when a member borrows a book:

- Mark one copy as checked out.
- Create a loan record.
- Record the expected return date.

Should these operations belong in one transaction? Explain what inconsistent result could occur if only the first operation committed.

### Exercise 2 — Find the autocommit problem

A program executes:

```sql
UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-101';

INSERT INTO orders (customer_id, sku, quantity)
VALUES (999, 'BOOK-101', 1);
```

Assume PostgreSQL's default autocommit behavior and that customer 999 does not exist. Explain what can remain changed after the second statement fails. Rewrite the outline using a transaction.

### Exercise 3 — Decide commit or rollback

A transaction updates two rows. The first update changes exactly one row. The second changes zero rows, but the business operation requires both rows to exist.

Should the application commit? Explain your answer.

### Exercise 4 — Recover from an error

A transaction inserts one valid row, then violates a unique constraint on the next INSERT. The database is PostgreSQL.

What command should the application use if the entire transaction must be discarded? Why can it not simply continue with a SELECT?

### Exercise 5 — Use a savepoint

You need to update inventory and then try to insert an optional recommendation record. If the recommendation fails, the inventory update should still be committed.

Where would you place a savepoint? Which command would you use to discard only the recommendation attempt?

### Exercise 6 — External side effect

An application sends a confirmation email and then attempts to commit the order transaction. The commit fails.

Has the email been recalled by the database? What ordering would reduce this inconsistency?

### Exercise 7 — Explain the boundary in plain language

Write two or three sentences explaining why subtracting money from one account and adding it to another should be treated as one transaction.

## Answer Guidance

### Exercise 1

Yes. Checking out the copy, creating the loan record, and setting its return date describe one borrowing action. If only the stock status changed, the system could show a copy as checked out without recording who borrowed it or when it is due.

### Exercise 2

Under the default PostgreSQL autocommit behavior, the inventory UPDATE may already have committed before the INSERT fails. The inventory count can therefore be lower even though no order exists.

A transaction outline is:

```sql
BEGIN;

UPDATE inventory
SET available_units = available_units - 1
WHERE sku = 'BOOK-101'
  AND available_units >= 1;

INSERT INTO orders (customer_id, sku, quantity)
VALUES (999, 'BOOK-101', 1);

-- Commit only if every required step succeeds.
COMMIT;
```

In the actual application, detect the foreign-key error and issue ROLLBACK instead of COMMIT. In PostgreSQL the failed transaction cannot successfully accept the earlier change.

### Exercise 3

Do not commit. If the business action requires both rows, a zero-row update means the operation is incomplete. Roll back and report the missing row or invalid request.

### Exercise 4

Use ROLLBACK. After an error inside a PostgreSQL transaction block, the transaction enters an aborted state. Ordinary commands such as SELECT are rejected until the transaction is rolled back or recovered to a savepoint.

### Exercise 5

Create the savepoint after the required inventory update and before the optional recommendation insert:

```sql
SAVEPOINT before_recommendation;
```

If the insert fails, use:

```sql
ROLLBACK TO SAVEPOINT before_recommendation;
```

Then release the savepoint when it is no longer needed and commit the transaction. The inventory update remains because it happened before the savepoint. Confirm that the inventory update itself succeeded before continuing.

### Exercise 6

No. A database rollback cannot recall an email. A better order is to commit the order first and send the email only after a successful commit. For production systems that need reliable delivery even after a crash, use a durable messaging pattern such as an outbox rather than assuming that a direct email call and a database commit are one atomic action.

### Exercise 7

The debit and credit are two sides of one transfer. If only one side succeeds, the total money recorded across the accounts becomes wrong. One transaction makes the database accept both changes together or discard both.

---

## Knowledge Assessment

Try to answer each question before reading its explanation.

1. What is a database transaction?
2. Why is a bank transfer a natural example of a transaction?
3. Which command starts an explicit transaction block in PostgreSQL?
4. What does COMMIT do?
5. What does ROLLBACK do?
6. What is autocommit?
7. Under PostgreSQL's default autocommit behavior, why can two consecutive statements fail to form one business transaction?
8. What happens when a PostgreSQL statement raises an error inside an explicit transaction block?
9. Which command can recover a failed transaction completely when no savepoint is needed?
10. What is a savepoint?
11. Which command discards only the changes after a savepoint?
12. Does ROLLBACK undo an email that was already sent?
13. Does a transaction automatically enforce business rules that were never defined?
14. Why should an application check the number of rows changed by an UPDATE?
15. Can ROLLBACK undo a transaction after it has already committed?

### Answers and Explanations

1. **A transaction is a sequence of database operations treated as one logical unit.** It provides a clear success or failure boundary for related database work.
2. **A transfer needs the debit and credit to succeed together.** Keeping only one side would leave the account records inconsistent with the intended transfer.
3. **BEGIN.** It opens an explicit transaction block in PostgreSQL.
4. **COMMIT accepts and finishes the transaction.** It makes the successful transaction's database changes committed.
5. **ROLLBACK aborts the current transaction.** It discards that transaction's database changes.
6. **Autocommit means each statement is committed automatically when it succeeds, if no explicit transaction is open.** PostgreSQL still executes every statement inside a transaction.
7. **Each statement can be its own transaction.** The first statement may commit before the second one runs and fails.
8. **The transaction enters an aborted state.** PostgreSQL rejects ordinary further commands until recovery or rollback.
9. **ROLLBACK.** It ends the failed transaction and discards its changes.
10. **A savepoint is a named marker inside a transaction.** It lets you return to a known point without discarding all earlier work.
11. **ROLLBACK TO SAVEPOINT.** It discards changes after the named savepoint while keeping earlier transaction work.
12. **No.** A database rollback cannot reverse external actions such as an email that has already been sent.
13. **No.** The rules must be represented by database constraints or correct application logic.
14. **A statement can succeed while matching zero rows.** The application must confirm that the expected records were actually changed.
15. **No.** A committed transaction is already complete. A correction requires a new transaction that compensates for the earlier action.

## Lesson Summary

A transaction groups related database operations into one logical unit. Its purpose is to prevent a business operation from being recorded only halfway.

Remember these core ideas:

- Put related database changes in the same transaction when they must succeed together.
- Use BEGIN to start the explicit transaction.
- Use COMMIT to accept the completed work.
- Use ROLLBACK to discard the current transaction's work.
- PostgreSQL uses autocommit by default when no explicit transaction block is open.
- A failed PostgreSQL transaction must be rolled back or recovered to a savepoint.
- A savepoint allows part of the transaction to be discarded while preserving earlier work.
- Database rollback does not undo external actions such as emails or physical activity.
- Constraints and application logic define the rules; transactions group the changes that must obey those rules.

### The One-Sentence Test

A transaction is a boundary around related database work: the database accepts the complete unit when it commits, or discards its uncommitted changes when it rolls back.

## Key Terminology

| Term | Plain-language meaning |
|---|---|
| Transaction | A group of database operations treated as one logical unit. |
| Transaction boundary | The beginning and ending that define which operations belong to the unit. |
| BEGIN | PostgreSQL command that starts an explicit transaction block. |
| COMMIT | Command that completes and accepts a transaction. |
| ROLLBACK | Command that aborts the current transaction and discards its changes. |
| Autocommit | Behavior where each successful statement is committed automatically when no explicit transaction is open. |
| Aborted transaction | A transaction that has failed and cannot accept ordinary commands until it is recovered or ended. |
| Savepoint | A named marker inside a transaction. |
| Compensating transaction | A new transaction that corrects or reverses the business effect of an earlier committed transaction. |
| Constraint | A database rule that restricts which data is allowed. |
| External side effect | An action outside the database, such as sending an email or calling another service. |

## Further Reading

These are the official PostgreSQL 19 references used to check the PostgreSQL-specific behavior in this lesson:

- [PostgreSQL Tutorial — Transactions](https://www.postgresql.org/docs/19/tutorial-transactions.html): transaction blocks, autocommit, failed transactions, and savepoints.
- [BEGIN](https://www.postgresql.org/docs/19/sql-begin.html): starting an explicit transaction.
- [COMMIT](https://www.postgresql.org/docs/19/sql-commit.html): committing the current transaction.
- [ROLLBACK](https://www.postgresql.org/docs/19/sql-rollback.html): aborting the current transaction.
- [SAVEPOINT](https://www.postgresql.org/docs/19/sql-savepoint.html): defining a savepoint.
- [ROLLBACK TO SAVEPOINT](https://www.postgresql.org/docs/19/sql-rollback-to.html): recovering to a savepoint.

Next lesson: **Isolation Levels and Their Anomalies** — how concurrent transactions can observe one another's work, and why databases offer different isolation levels.
