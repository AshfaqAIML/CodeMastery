---
lesson_id: SQL-CH06-L04
title: "Safe-Change Habits"
chapter_id: SQL-CH06
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 4
tags: "sql,safe-updates,preview,transactions,validation,change-management,postgresql"
---

# Safe-Change Habits

## Why This Lesson Matters

You now know how to INSERT rows, UPDATE values, DELETE records, and group risky work in transactions. These commands are not difficult to type. The difficult part is being certain that the command changes exactly what you intend.

A typo in SELECT may show the wrong report. A typo in DELETE may remove important business data. Safe SQL work therefore needs a repeatable process, not only correct syntax.

Think of changing a bank account record. A careful person checks the account number, reviews the proposed change, confirms the result, and keeps an audit trail. Database work deserves the same discipline.

This final lesson combines the chapter's techniques into a professional workflow: inspect, preview, begin a transaction, change, verify, and commit.

## Learning Objectives

By the end of this lesson, you should be able to:

- Follow a preview-then-commit process for risky data changes.
- Identify the target rows and expected number of affected rows.
- Use transactions to verify a change before committing it.
- Validate imported data before inserting it into trusted tables.
- Recognise the limits of RETURNING, constraints, and transactions.
- Keep a change record and avoid exposing credentials or sensitive data.
- Explain when a backup, approval, or second review is appropriate.

## The Safe-Change Checklist

Before changing a database, write down the business question:

- What exactly must change?
- Which table contains that information?
- Which rows should be affected?
- How many rows should match?
- What should the new values be?
- How will you prove that the result is correct?
- Can the change be rolled back if the verification fails?

The answers guide the SQL. Do not begin by typing UPDATE and hoping the WHERE clause will be right.

## Preview the Target Rows

Suppose the operations team asks you to update the quantity of product ID 2. Before changing anything, inspect the row:

~~~sql
SELECT
    id,
    product_name,
    quantity,
    unit_price
FROM inventory_demo
WHERE id = 2;
~~~

Confirm the ID, product name, and current quantity. If the query returns zero rows, stop and investigate. If it returns several rows, the key or condition is not specific enough for the intended single-row change.

You can count the target rows separately:

~~~sql
SELECT COUNT(*) AS rows_to_change
FROM inventory_demo
WHERE id = 2;
~~~

For this example, the expected count is one. For a bulk change, the expected count may be larger. The point is to decide the acceptable count before executing the write.

## Use One Condition for Preview and Change

The SELECT preview and the UPDATE should use the same predicate: the condition that identifies the target rows.

~~~sql
SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2;

UPDATE inventory_demo
SET quantity = 45
WHERE id = 2
RETURNING id, product_name, quantity;
~~~

Compare the RETURNING output with the preview and the requested change. The database reports what it changed. You must still check that the result matches the business request.

For destructive work, use the same discipline:

~~~sql
SELECT id, product_name
FROM inventory_demo
WHERE id = 3;

DELETE FROM inventory_demo
WHERE id = 3
RETURNING id, product_name;
~~~

Never remove the preview and rely only on a DELETE statement that you have not checked.

## Combine Preview and Verification with a Transaction

For a change that needs careful review, wrap the write in an explicit transaction:

~~~sql
BEGIN;

SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2;

UPDATE inventory_demo
SET quantity = 45
WHERE id = 2
RETURNING id, product_name, quantity;

SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2;

-- Commit only after checking that the result is correct.
COMMIT;
~~~

In a real workflow, pause at the verification step. If the affected row or value is wrong, issue ROLLBACK instead of COMMIT.

The SQL comment describes the decision point. Do not run COMMIT automatically in a script if the result still needs human approval. In a controlled process, the person responsible for the change should review the returned values and then choose to commit or roll back.

## Constraints Are Important, but They Do Not Know Your Business Intent

A **constraint** is a database rule that prevents certain invalid values. Examples include:

- NOT NULL: a required value cannot be missing.
- UNIQUE: a value or group of values cannot be duplicated.
- CHECK: a value must satisfy a condition.
- PRIMARY KEY: a row must have a unique identifier.
- FOREIGN KEY: a reference must point to an allowed row.

Constraints help protect the quality of data. They do not know whether the price increase you requested was commercially sensible or whether you selected the correct customer. A valid UPDATE can still be the wrong business decision.

Use database rules together with preview queries, clear approval, and verification.

## Validate Imported Data Before It Reaches the Main Table

The INSERT lesson introduced staging tables. Safe import work should check:

1. File structure: do the headers and column order match the import?
2. Required values: are names and prices present?
3. Types: can the values be interpreted as the expected data types?
4. Ranges: are prices and quantities within acceptable limits?
5. Duplicates: do unique keys conflict with existing records?
6. Relationships: do foreign keys refer to real parent rows?
7. Counts: how many rows were read, rejected, skipped, and finally inserted?

Keep a record of the file name, import date, expected row count, accepted row count, rejected row count, and any conflict policy used. Do not claim an import is complete merely because the command returned without a visible error.

## Think About Concurrent Changes

A preview query and a later UPDATE are separate operations. Another user or application might change a row between them.

For critical workflows, use a transaction and appropriate concurrency controls. One PostgreSQL option is SELECT ... FOR UPDATE, which locks selected rows against competing updates until the transaction ends.

~~~sql
BEGIN;

SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2
FOR UPDATE;

UPDATE inventory_demo
SET quantity = 45
WHERE id = 2
RETURNING *;

COMMIT;
~~~

This is an introductory example. Row locking must be used carefully: locks can block other work, and a long-running transaction can create operational problems. The deeper topics of isolation levels, deadlocks, and concurrency control belong to the DBMS course.

## Backups and Recovery

A transaction lets you undo work before it is committed. It does not replace a backup. After COMMIT, a transaction cannot be cancelled with ROLLBACK.

Before a large or important production change, make sure the database has a tested backup and a recovery plan that fits the organisation's requirements. A backup that has never been tested is not a complete recovery plan.

For a one-row classroom exercise on a temporary table, a backup procedure is unnecessary. For a large update to customer balances, financial records, or production inventory, review and approval should be proportionate to the risk.

## Keep a Change Record

A practical record should answer:

- Who requested the change?
- Who approved it?
- When was it performed?
- Which table and rows were affected?
- What query or migration was used?
- How many rows were expected and returned?
- Was the change committed or rolled back?
- Where is the supporting evidence or change ticket?

Do not store passwords or database secrets in SQL files, screenshots, source control, or public logs. Keep the record focused on the change and its verification.

## A Safe Script Template

This template is a useful starting point for an important update:

~~~sql
BEGIN;

-- 1. Preview the target rows.
SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2;

-- 2. Check the expected row count.
SELECT COUNT(*) AS expected_target_count
FROM inventory_demo
WHERE id = 2;

-- 3. Perform the update and inspect the changed row.
UPDATE inventory_demo
SET quantity = 45
WHERE id = 2
RETURNING id, product_name, quantity;

-- 4. Verify the stored result.
SELECT id, product_name, quantity
FROM inventory_demo
WHERE id = 2;

-- 5. Choose exactly one ending:
-- COMMIT;
-- ROLLBACK;
~~~

The final decision is intentionally left to the operator. Do not uncomment both commands. In your practice session, compare the result and choose COMMIT if correct or ROLLBACK if not.

## Common Mistakes

| Mistake | Why it is risky | Better habit |
|---|---|---|
| Running a write before inspecting the target | The condition may identify the wrong rows | Preview with SELECT first |
| Not deciding an expected row count | A condition may affect zero or many rows unexpectedly | Write down the expected count before the change |
| Treating constraints as proof of business correctness | A valid value can still be the wrong value | Combine constraints with human verification |
| Committing before checking RETURNING | Incorrect changes become committed | Review the returned rows before COMMIT |
| Assuming ROLLBACK can undo a committed change | It only cancels the current transaction | Use tested recovery procedures after commit |
| Importing directly into a trusted table | Bad or duplicate rows may enter production | Stage, validate, then insert |
| Leaving a transaction open during a long review | Locks and resources may remain held | Keep transactions short and use a defined approval step |
| Saving passwords in a script | Secrets can be exposed through Git or logs | Use secure credential handling outside lesson files |

## Practical Exercise

Use the temporary inventory_demo table.

1. Write a SELECT preview for id 2.
2. Write a count query for the same condition and record the expected count.
3. Begin a transaction and update quantity for id 2.
4. Inspect the RETURNING output and run a SELECT verification.
5. Roll back once to prove that the change can be cancelled.
6. Repeat the change and commit it after checking the result.
7. Explain why constraints do not prove that the correct business decision was made.
8. Design a checklist for importing a CSV containing 100 product rows.
9. List at least five details that belong in a change record.

### Answer Guidance

A safe sequence begins with SELECT and COUNT using the same WHERE clause. It then starts a transaction, performs the UPDATE with RETURNING, checks the stored row, and chooses either COMMIT or ROLLBACK.

For a 100-row CSV, verify the headers, column types, required values, valid price ranges, duplicate product names, accepted row count, and rejected rows before inserting into the final products table. A change record should identify the requester, approver, time, table or rows, query or migration, expected and actual row counts, and whether the transaction committed.

## Knowledge Check

1. What should you decide before writing an UPDATE?
2. Why should the preview and UPDATE use the same WHERE condition?
3. What does COUNT(*) add to the preview process?
4. Why is RETURNING useful?
5. What can a constraint guarantee, and what can it not guarantee?
6. Why is staging useful for imports?
7. What can happen between a preview query and a later write?
8. What does SELECT ... FOR UPDATE do at a high level?
9. Does ROLLBACK undo a transaction after COMMIT?
10. What information should a change record contain?

### Check Your Understanding

1. The target rows, intended values, expected row count, and verification method.
2. It makes the preview describe the same rows that the write is intended to change.
3. It shows how many rows match the chosen condition.
4. It reports the actual rows changed, allowing the operator to inspect them.
5. A constraint can enforce a data rule, but it cannot decide whether the change matches the business intention.
6. Staging allows imported rows to be checked before they enter trusted tables.
7. Another user or application may change the data, so concurrency controls may be needed.
8. It locks selected rows against competing updates until the transaction ends.
9. No. ROLLBACK only cancels uncommitted work in the current transaction.
10. Requester, approver, date and time, target rows, query, expected and actual counts, and commit or rollback result.

## Summary

Safe modification is a process. Define the business change, preview the target rows, check the expected count, begin a transaction, execute the change, inspect RETURNING and verify the stored result. Commit only after the result is correct; otherwise roll back. Validate imports in staging, use constraints, keep transactions short, protect credentials, and maintain a useful change record. These habits turn INSERT, UPDATE, and DELETE from risky commands into controlled database work.

## Key Terminology

| Term | Meaning |
|---|---|
| Preview-then-commit | Workflow that checks target rows and results before accepting a change |
| Target row count | Number of rows expected to match a modification condition |
| Constraint | A database rule that restricts stored values or relationships |
| Staging | A temporary validation step before data enters a trusted table |
| Row lock | A lock that prevents competing changes to selected rows during a transaction |
| SELECT ... FOR UPDATE | PostgreSQL query form that locks selected rows for later modification |
| Backup | A recoverable copy of data kept for restoration |
| Recovery plan | Documented procedure for restoring data after loss or corruption |
| Change record | Evidence of who requested, approved, performed, and verified a modification |
| Concurrent change | A change made by another transaction while your work is in progress |

## Further Reading

- [PostgreSQL Documentation: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [PostgreSQL Documentation: Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html)
- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
- [PostgreSQL Documentation: DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
