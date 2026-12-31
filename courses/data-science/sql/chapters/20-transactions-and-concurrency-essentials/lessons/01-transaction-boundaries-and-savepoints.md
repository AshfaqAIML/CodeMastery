---
lesson_id: SQL-CH20-L01
chapter_id: SQL-CH20
course_id: SQL
title: "Transaction Boundaries and Savepoints"
status: completed
difficulty: intermediate
estimated_minutes: 105
order: 1
tags: [sql, postgresql, transactions, commit, rollback, savepoints]
---

# Transaction Boundaries and Savepoints

![01 acid transaction properties](../assets/01-acid-transaction-properties.svg)

![02 transaction boundary](../assets/02-transaction-boundary.svg)

![03 savepoint partial rollback](../assets/03-savepoint-partial-rollback.svg)

![04 autocommit versus explicit transaction](../assets/04-autocommit-versus-explicit-transaction.svg)

## Why This Lesson Matters

A database application rarely performs only one isolated statement. A checkout may create an order, reserve inventory, record a payment attempt, and write an audit event. If the order is created but inventory reservation fails, the database can be left in a state that does not represent a valid business outcome. Transactions allow a group of statements to be treated as one unit of work.

A transaction is not simply a block of SQL surrounded by BEGIN and COMMIT. It is a boundary within which the database enforces atomicity and consistency, coordinates concurrent activity, and controls when changes become durable and visible. A good transaction is deliberately scoped, handles errors, and avoids waiting on external services while holding database locks.

This lesson introduces transaction control in PostgreSQL, savepoints, rollback behaviour, autocommit, and practical transaction design.

## Learning Objectives

By the end, you should be able to:

- Explain the purpose of a database transaction.
- Start, commit, and roll back explicit transactions.
- Understand autocommit and implicit transaction behaviour.
- Use savepoints for partial rollback.
- Explain what happens when a statement fails inside a transaction.
- Design transaction boundaries around a business operation.
- Recognise why long-running transactions are harmful.

## The Transaction as a Unit of Work

A transaction groups database operations so that they succeed or fail as a unit. The familiar ACID properties describe important transaction guarantees:

- **Atomicity:** all intended changes are applied, or none of them are.
- **Consistency:** constraints and database rules must remain satisfied.
- **Isolation:** concurrent transactions are controlled so they do not observe arbitrary partial work.
- **Durability:** committed changes survive failures according to the database's durability configuration.

ACID is a useful model, but it does not mean every transaction automatically implements the business rules correctly. The application still has to express the right conditions, use constraints, and choose suitable isolation and locking behaviour.

## BEGIN, COMMIT, and ROLLBACK

In PostgreSQL, BEGIN starts an explicit transaction block. COMMIT makes its changes permanent and visible to other transactions according to the isolation rules. ROLLBACK abandons the changes made in the current transaction.

Consider transferring funds between two accounts. The example uses a temporary table so it can be run in a practice session.

~~~sql
CREATE TEMP TABLE account (
    account_id integer PRIMARY KEY,
    balance numeric(12,2) NOT NULL CHECK (balance >= 0)
);

INSERT INTO account VALUES (1, 500.00), (2, 200.00);

BEGIN;

UPDATE account
SET balance = balance - 75.00
WHERE account_id = 1;

UPDATE account
SET balance = balance + 75.00
WHERE account_id = 2;

COMMIT;

SELECT * FROM account ORDER BY account_id;
~~~

Both updates belong to one transaction. Other transactions do not see a committed state in which only the first update has permanently taken effect. If a later operation fails and the transaction is rolled back, both updates are undone.

A safer transfer must also check that the source account exists and has sufficient funds. A simple CHECK constraint prevents a negative stored balance, but the application should handle the expected business outcome clearly. In a real system, concurrent transfers require careful locking or conditional updates, which later lessons address.

## Rollback and Statement Failure

Try the following separately after recreating the practice table:

~~~sql
BEGIN;

UPDATE account
SET balance = balance - 100
WHERE account_id = 1;

UPDATE account
SET balance = balance + 100
WHERE account_id = 999;

ROLLBACK;
~~~

The second UPDATE affects zero rows; zero affected rows is not automatically an SQL error. This is a critical distinction. If the application requires exactly one target account, it must inspect the affected-row count or use a statement structure that verifies the target.

A constraint violation is different:

~~~sql
BEGIN;

UPDATE account
SET balance = -10
WHERE account_id = 1;

-- The CHECK constraint rejects the update.
ROLLBACK;
~~~

After an error inside an explicit transaction, PostgreSQL marks the transaction as failed. Further ordinary statements in that transaction are rejected until it is rolled back, or rolled back to a savepoint created before the failing statement. Applications should not ignore database errors and continue issuing commands as though nothing happened.

## Autocommit and Explicit Transactions

Many SQL clients run each statement in its own transaction when autocommit is enabled. A single UPDATE is committed automatically after successful execution. This is convenient for independent statements, but it is not sufficient for a multi-statement business operation.

For example, these statements under autocommit are separate transactions:

~~~sql
UPDATE account SET balance = balance - 20 WHERE account_id = 1;
UPDATE account SET balance = balance + 20 WHERE account_id = 2;
~~~

If the first succeeds and the second fails, the debit remains committed. Use an explicit transaction when both statements must form one unit.

Do not confuse the SQL transaction block with a client application's connection-management feature. A GUI tool may display autocommit controls, while an application driver may expose transaction methods. The exact API differs, but the database principle is the same: the statements that must succeed together need one transaction on the same connection.

## Savepoints and Partial Rollback

A savepoint marks a location inside an open transaction. ROLLBACK TO SAVEPOINT undoes work performed after that marker without discarding earlier work. RELEASE SAVEPOINT removes the marker.

~~~sql
BEGIN;

UPDATE account
SET balance = balance - 25
WHERE account_id = 1;

SAVEPOINT after_debit;

UPDATE account
SET balance = balance + 25
WHERE account_id = 2;

-- If a later validation fails, undo only work after the savepoint.
ROLLBACK TO SAVEPOINT after_debit;

-- The debit still exists within the open transaction.
-- Decide whether to retry the credit or abandon the whole operation.
ROLLBACK;
~~~

This example deliberately ends with a full rollback, so the temporary debit is not committed. In a real workflow, a savepoint can be useful when an optional sub-operation fails but the outer transaction can still proceed. It should not be used to hide a failure that invalidates the business operation.

Savepoints can be nested. Rolling back to an earlier savepoint also discards later savepoints. Releasing a savepoint does not commit the transaction; it only removes the marker.

## Transaction Design: Scope and Duration

A transaction should contain the database work that must be consistent as one operation. It should generally not contain slow external work such as calling a payment provider, sending an email, or waiting for a user.

A poor design might:
1. Begin a transaction.
2. Update an order.
3. Call an external payment API.
4. Wait several seconds.
5. Update inventory.
6. Commit.

During the external call, the transaction may hold row locks and retain an old snapshot. Other operations can wait, deadlocks become more likely, and vacuum may be prevented from cleaning some old row versions. A better design uses short database transactions and explicit state transitions. Distributed workflows may need an outbox, saga, or reconciliation process rather than one database transaction spanning multiple services.

## A Transaction Checklist

Before writing a transaction, answer:
- Which changes must be atomic together?
- Which constraints protect the data even if the application has a bug?
- What must happen if a target row is missing?
- Can the transaction be kept short?
- Does it call any external service while open?
- How will the application handle a statement error?
- Is retrying the transaction safe?

## Common Mistakes

- Assuming two autocommitted statements form one transaction.
- Treating zero affected rows as a database error.
- Continuing after a transaction has entered the failed state.
- Believing RELEASE SAVEPOINT commits the transaction.
- Holding transactions open while calling remote services.
- Relying only on application validation when a database constraint can protect an invariant.
- Retrying a transaction without considering whether an external side effect already happened.

## Practice Exercises

1. Create a transaction that inserts an order and two order lines.
2. Cause a CHECK constraint violation and observe the failed transaction state.
3. Use a savepoint to undo one optional update while retaining an earlier update.
4. Explain why two statements under autocommit are not atomic together.
5. Identify two reasons a transaction should not remain open during a network request.

## Worked Answers

1. Place the order INSERT and both line INSERT statements between BEGIN and COMMIT.
2. After the constraint error, PostgreSQL rejects subsequent commands in that transaction until ROLLBACK or ROLLBACK TO SAVEPOINT.
3. Create a savepoint after the first update, perform the optional update, then roll back to that savepoint and commit if the remaining work is valid.
4. Each statement is committed independently, so the first can remain committed if the second fails.
5. It can hold locks and an old snapshot, increasing contention and delaying cleanup.

## Summary

Transactions group related database work into one atomic unit. BEGIN, COMMIT, and ROLLBACK define the main boundary. Savepoints support partial rollback but do not commit work. Autocommit is appropriate for independent statements, not multi-statement business operations. Keep transactions short, enforce invariants with constraints, and handle failed transactions explicitly.

## Key Terminology

- **Transaction:** A logical unit of database work.
- **COMMIT:** Makes a transaction's changes permanent.
- **ROLLBACK:** Abandons uncommitted changes.
- **Savepoint:** A marker for partial rollback within a transaction.
- **Autocommit:** Client behaviour that commits each successful statement independently.
- **Atomicity:** The all-or-nothing property of a transaction.

## Knowledge Check

1. Which command makes an explicit transaction permanent?
2. Does RELEASE SAVEPOINT commit a transaction?
3. What state follows a statement error inside a transaction?
4. Are two autocommitted UPDATE statements atomic together?
5. Why should database transactions be short?

**Answers:** 1. COMMIT. 2. No. 3. The transaction is failed until rolled back or recovered to a savepoint. 4. No. 5. To reduce lock duration, contention, and old-snapshot retention.

## Further Reading

- PostgreSQL: Transaction Control.
- PostgreSQL: SAVEPOINT.
- PostgreSQL: Constraints.
