---
lesson_id: SQL-CH06-L03
title: "Transactions in Practice"
chapter_id: SQL-CH06
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 3
tags: "sql,transactions,begin,commit,rollback,savepoint,postgresql"
---

# Transactions in Practice

## Why This Lesson Matters

Imagine changing the price of several products as part of one promotion. You update the prices, check the results, and discover that you selected the wrong group. Without a safe way to undo the work, you may need to reconstruct the old values manually.

A **transaction** groups database operations into one unit of work. The idea is similar to preparing a bank transfer: the debit and credit belong together. Either the whole operation is accepted, or it is cancelled.

Transactions are central to safe data modification. This lesson introduces BEGIN, COMMIT, ROLLBACK, and SAVEPOINT using PostgreSQL.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why related changes should be grouped into a transaction.
- Start a transaction with BEGIN.
- Make changes and inspect the result before committing.
- Use ROLLBACK to undo uncommitted changes.
- Use COMMIT to make a transaction's changes permanent.
- Create and return to a SAVEPOINT within a transaction.
- Recognise that transactions protect database work only when used correctly.

## Prerequisites and Practice Table

This lesson uses the inventory_demo temporary table from Chapter 6 Lesson 2. If you opened a new database session, create it again:

~~~sql
CREATE TEMP TABLE inventory_demo (
    id integer PRIMARY KEY,
    product_name text NOT NULL,
    quantity integer NOT NULL CHECK (quantity >= 0),
    unit_price numeric(10, 2) NOT NULL CHECK (unit_price >= 0)
);

INSERT INTO inventory_demo (id, product_name, quantity, unit_price)
VALUES
    (1, 'Notebook', 20, 120.00),
    (2, 'Pen', 50, 15.00),
    (3, 'Folder', 12, 45.00);
~~~

Use the same connection for the exercises. You can inspect the starting data with SELECT.

## BEGIN: Start a Transaction

A transaction begins with BEGIN:

~~~sql
BEGIN;
~~~

After BEGIN, subsequent statements in that session are part of the transaction until you commit or roll it back.

A simple transaction might change the price of one item:

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2;

SELECT *
FROM inventory_demo
WHERE id = 2;
~~~

The SELECT lets you inspect the new value while the transaction is still open. The change has been made within the transaction, but it has not yet been committed.

## ROLLBACK: Undo the Work

For practice, cancel that transaction:

~~~sql
ROLLBACK;
~~~

The update is undone. Check the row again:

~~~sql
SELECT *
FROM inventory_demo
WHERE id = 2;
~~~

Its price should be back at the value it had before BEGIN.

ROLLBACK cancels the current transaction. It is useful when a check reveals the wrong row, the wrong value, or an unexpected result. A rollback is not a substitute for backups or recovery procedures after a transaction has already been committed.

## COMMIT: Accept the Work

Now repeat the change, verify it, and commit:

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2
RETURNING *;

SELECT *
FROM inventory_demo
WHERE id = 2;

COMMIT;
~~~

COMMIT ends the transaction and makes its changes durable according to the database's transaction and storage guarantees. A later ROLLBACK cannot undo a transaction that has already been committed.

After committing, inspect the row again. It should still show the new price.

The order of the steps is important:

1. Begin the transaction.
2. Perform the change.
3. Check the result.
4. Commit only when the result is correct.
5. Roll back instead when the result is wrong.

The workflow is shown below. The important decision is to verify the result before choosing either COMMIT or ROLLBACK.

![Safe transaction workflow from BEGIN through change and verification to COMMIT or ROLLBACK](../assets/safe-transaction-workflow.svg)

## A Transaction Can Contain Several Statements

The real value of a transaction is that related changes can succeed or fail together.

Suppose you want to increase the prices of two demo products. You can group the changes:

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = unit_price + 2.00
WHERE id IN (1, 2)
RETURNING id, product_name, unit_price;

UPDATE inventory_demo
SET quantity = quantity - 1
WHERE id = 1
RETURNING id, product_name, quantity;

SELECT *
FROM inventory_demo
ORDER BY id;

COMMIT;
~~~

If the intermediate result is not right, use ROLLBACK instead of COMMIT. The transaction treats the statements as one unit. Either the intended group of changes is committed, or all the uncommitted changes in the transaction are cancelled.

Do not use this example on a real inventory table without confirming that the business rule is correct. It is a controlled practice example.

## SAVEPOINT: A Safe Place Inside the Transaction

Sometimes you want to undo only part of a transaction while keeping earlier work.

A **savepoint** is a named point inside a transaction to which you can roll back. It works like a bookmark in the sequence of changes.

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = unit_price + 1.00
WHERE id = 1;

SAVEPOINT after_notebook;

UPDATE inventory_demo
SET quantity = -5
WHERE id = 2;

ROLLBACK TO SAVEPOINT after_notebook;

SELECT *
FROM inventory_demo
ORDER BY id;

COMMIT;
~~~

The second UPDATE violates the CHECK constraint because quantity cannot be negative. In PostgreSQL, an error inside a transaction leaves the transaction in a failed state until you roll it back to a savepoint or roll back the full transaction. Because the savepoint was created before the failing UPDATE, ROLLBACK TO SAVEPOINT can restore the transaction to that point.

The earlier price change remains in the transaction. The failed quantity change is cancelled. The final COMMIT accepts the remaining valid change.

For a simpler demonstration without deliberately causing an error, you can make a valid second update and then roll it back to the savepoint. The principle is the same.

## The All-or-Nothing Idea

Transactions are commonly described using four properties called **ACID**:

- **Atomicity:** all of the transaction's changes happen, or none of them do.
- **Consistency:** database rules and constraints remain satisfied when a transaction completes successfully.
- **Isolation:** concurrent transactions are controlled so they do not behave like one unstructured mixture of operations.
- **Durability:** committed changes are designed to survive failures according to the database's durability guarantees.

You do not need to learn the deeper database-engine details here. The practical point is that transactions are not just a way to undo mistakes. They also help keep related operations consistent when multiple users or programs access the same database.

## An Error Does Not Automatically Mean Everything Was Reversed

In PostgreSQL, if a statement fails inside an explicit transaction, the transaction generally becomes aborted. You must use ROLLBACK or ROLLBACK TO SAVEPOINT before continuing with ordinary statements in that transaction.

Do not assume that the database silently skipped the bad statement and continued safely. Check the error, recover to a savepoint or roll back the transaction, and then decide what to do next.

## Autocommit and Explicit Transactions

Many database clients use **autocommit** by default. In autocommit mode, each successful statement outside an explicit transaction is committed as its own transaction.

That is convenient for simple SELECT statements and small one-step changes. For a sequence of related writes that you need to inspect as a unit, start an explicit transaction with BEGIN.

If you forget to COMMIT or ROLLBACK, the transaction can remain open. This may hold locks and resources and can affect other sessions. Finish every explicit transaction deliberately.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Running UPDATE and assuming it can always be undone later | A committed change is not undone by a later ROLLBACK | Start the transaction before the risky work |
| Forgetting COMMIT | The transaction remains open and changes are not committed | End every explicit transaction deliberately |
| Committing before checking the output | An incorrect result becomes committed | Verify the rows before COMMIT |
| Expecting ROLLBACK to undo a committed transaction | ROLLBACK applies only to the current uncommitted transaction | Use recovery procedures for committed mistakes |
| Continuing after a PostgreSQL statement error | The transaction may be in an aborted state | Roll back to a savepoint or roll back the whole transaction |
| Creating a savepoint after the risky statement | It cannot restore the earlier state | Place the savepoint before the operation you may need to undo |
| Leaving transactions open | Locks and resources may remain held | Commit or roll back promptly |

## Practical Exercise

Use inventory_demo in one database session.

1. Begin a transaction.
2. Change the price of id 2 to 18.00.
3. Inspect the row.
4. Roll back and confirm that the old price returns.
5. Begin another transaction and repeat the update.
6. Inspect the result and commit it.
7. Create a savepoint before a second update.
8. Make a change after the savepoint and roll back to it.
9. Explain atomicity using the two-update example.
10. Explain why an open transaction should not be left idle.

### Answer Guidance

A basic rollback demonstration:

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2;

SELECT *
FROM inventory_demo
WHERE id = 2;

ROLLBACK;
~~~

A commit demonstration:

~~~sql
BEGIN;

UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2;

SELECT *
FROM inventory_demo
WHERE id = 2;

COMMIT;
~~~

The first change is undone. The second is committed. A savepoint allows you to cancel work performed after the savepoint while keeping valid work from before it in the same transaction.

## Knowledge Check

1. What is a transaction?
2. What does BEGIN do?
3. What does ROLLBACK do?
4. What does COMMIT do?
5. Why should you inspect changes before committing?
6. What is a SAVEPOINT?
7. What happens to a PostgreSQL transaction after a statement error?
8. What does atomicity mean?
9. What is autocommit?
10. Why should you finish an explicit transaction promptly?

### Check Your Understanding

1. A group of database operations treated as one unit of work.
2. Starts an explicit transaction.
3. Cancels the uncommitted work in the current transaction.
4. Ends the transaction and commits its changes.
5. It catches an incorrect target or value while the work can still be rolled back.
6. A named point inside a transaction that can be used as a rollback target.
7. It usually enters an aborted state until a rollback or rollback to savepoint is issued.
8. All the transaction's changes happen together, or none of them do.
9. A mode in which each successful statement outside an explicit transaction is committed separately by default.
10. An open transaction can hold locks and resources and affect other sessions.

## Summary

A transaction groups related database changes. BEGIN starts it, SELECT and RETURNING help you inspect the work, COMMIT accepts it, and ROLLBACK cancels it. SAVEPOINT gives you a smaller rollback point within a transaction. Use explicit transactions for risky multi-step changes, recover properly after errors, and never leave a transaction open without a reason.

## Key Terminology

| Term | Meaning |
|---|---|
| Transaction | A group of database operations treated as one unit |
| BEGIN | Starts an explicit transaction |
| COMMIT | Makes a transaction's changes permanent |
| ROLLBACK | Cancels uncommitted transaction work |
| SAVEPOINT | A named point inside a transaction for partial rollback |
| ACID | Atomicity, Consistency, Isolation, and Durability |
| Atomicity | All-or-nothing behaviour for a transaction |
| Consistency | Successful transactions preserve database rules |
| Isolation | Concurrent transactions are controlled to protect correctness |
| Durability | Committed changes are designed to survive failures |
| Autocommit | Mode in which each statement is committed separately by default |

## Further Reading

- [PostgreSQL Documentation: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [PostgreSQL Documentation: COMMIT](https://www.postgresql.org/docs/current/sql-commit.html)
- [PostgreSQL Documentation: SAVEPOINT](https://www.postgresql.org/docs/current/sql-savepoint.html)
- [PostgreSQL Documentation: ROLLBACK](https://www.postgresql.org/docs/current/sql-rollback.html)
