---
lesson_id: SQL-CH06-L02
title: "UPDATE and DELETE, Safely"
chapter_id: SQL-CH06
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 2
tags: "sql,update,delete,where,returning,postgresql,data-safety"
---

# UPDATE and DELETE, Safely

## Why This Lesson Matters

INSERT adds rows. But real information changes: a product price is corrected, a customer's email address is updated, or an obsolete test record is removed.

SQL uses **UPDATE** to change values in existing rows and **DELETE** to remove rows. These commands are powerful because they can affect one row, many rows, or—when written carelessly—every row in a table.

Think of editing a paper register. You would identify the exact entry before crossing something out or changing a value. In SQL, WHERE identifies which rows are affected. The safest habit is to preview those rows with SELECT before you make the change.

## Learning Objectives

By the end of this lesson, you should be able to:

- Update one or more rows with a precise WHERE condition.
- Change several columns in one UPDATE.
- Delete selected rows without deleting unrelated records.
- Use RETURNING to inspect changed or deleted rows.
- Explain what happens when WHERE is omitted.
- Preview the target rows before executing a modification.
- Avoid using LIMIT assumptions or ambiguous conditions for destructive operations.

## A Disposable Practice Table

To avoid changing your real products table during practice, create a temporary table in your current database session:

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

A temporary table is suitable for practice because it normally disappears when your database session ends. Run the setup and exercises in the same connection.

Check the starting rows:

~~~sql
SELECT *
FROM inventory_demo
ORDER BY id;
~~~

## UPDATE: Change Existing Values

Suppose the price of the pen was entered incorrectly and should be 18.00.

First preview the row:

~~~sql
SELECT *
FROM inventory_demo
WHERE id = 2;
~~~

Check that the result contains exactly the row you intend to change. Then update it:

~~~sql
UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2
RETURNING id, product_name, quantity, unit_price;
~~~

The parts mean:

- UPDATE names the table to change.
- SET gives the new value.
- WHERE chooses which rows are affected.
- RETURNING displays the changed row.

The value in the WHERE condition is the row's primary key, so the target is clear in this example.

## Change More Than One Column

You can update several columns in one statement:

~~~sql
UPDATE inventory_demo
SET
    quantity = 45,
    unit_price = 19.00
WHERE id = 2
RETURNING *;
~~~

The comma separates assignments. Both changes apply to the same target rows.

You can also calculate a new value from the old one:

~~~sql
UPDATE inventory_demo
SET quantity = quantity + 5
WHERE id = 1
RETURNING *;
~~~

This adds five to the existing quantity. It does not set quantity to five.

Be careful with calculations. If you run the statement twice, it adds five twice. A repeatable script should be designed with that behaviour in mind.

## UPDATE with a Condition

Sometimes a change applies to a group of rows. For example, raise the price of every item currently priced below 20.00 by 1.00:

~~~sql
SELECT id, product_name, unit_price
FROM inventory_demo
WHERE unit_price < 20.00
ORDER BY id;
~~~

If the preview shows exactly the intended rows, perform the update:

~~~sql
UPDATE inventory_demo
SET unit_price = unit_price + 1.00
WHERE unit_price < 20.00
RETURNING id, product_name, unit_price;
~~~

A condition can affect several rows. That is not automatically unsafe; it is unsafe when the condition does not match the intended scope. Always inspect the preview and understand whether zero, one, or many rows should qualify.

## DELETE: Remove Selected Rows

DELETE removes rows from a table. Suppose the Folder row is a test record that should be removed.

Preview it first:

~~~sql
SELECT *
FROM inventory_demo
WHERE id = 3;
~~~

Then delete it:

~~~sql
DELETE FROM inventory_demo
WHERE id = 3
RETURNING id, product_name, quantity, unit_price;
~~~

RETURNING shows which row was removed. After the statement, that row is no longer present in the table.

**Never run DELETE casually without WHERE.** A DELETE statement without WHERE removes every row in the target table. The table structure remains, but its rows are deleted.

The same warning applies to UPDATE without WHERE: it changes every row, even if the SET clause changes only one column.

## RETURNING Is a Useful Safety Check

PostgreSQL supports RETURNING with UPDATE and DELETE:

~~~sql
UPDATE inventory_demo
SET quantity = 0
WHERE id = 1
RETURNING *;
~~~

The result shows the affected row after the update.

For DELETE, the RETURNING output shows the deleted row's values, even though that row is no longer stored.

If the returned rows surprise you, stop and investigate. RETURNING tells you what the statement changed; it does not automatically undo an incorrect change.

## Why a Preview Is Not a Guarantee

A SELECT preview is an important safety step, but another session could change the data between the preview and the UPDATE. This is one reason critical work should be performed inside a transaction and, when necessary, protected with appropriate locks or application rules.

For the beginner workflow:

1. Write the intended WHERE condition.
2. Run SELECT with exactly that condition.
3. Check the number and identity of the returned rows.
4. Run the UPDATE or DELETE with the same condition.
5. Use RETURNING to inspect what changed.

The next lesson explains how a transaction lets you review a change before committing it permanently.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Omitting WHERE from UPDATE | Every row in the table is changed | Preview the intended target rows first |
| Omitting WHERE from DELETE | Every row in the table is removed | Never execute a destructive statement without an intentional scope |
| Using the wrong key in WHERE | Unrelated rows may be affected | Identify the correct primary key or business condition |
| Setting quantity to 5 when you meant to add five | It replaces the old quantity | Use an expression such as quantity = quantity + 5 |
| Assuming a condition affects one row | Several rows may satisfy it | Count and inspect the preview result |
| Assuming RETURNING can undo a change | It only reports affected rows | Use a transaction when you need the ability to roll back |
| Repeating a relative update | The change is applied again | Design scripts to be repeatable or check current values |

## Practical Exercise

Use the inventory_demo temporary table.

1. Preview the row with id 2.
2. Change its unit_price to 18.00 and use RETURNING.
3. Increase the quantity for id 1 by five.
4. Preview all rows whose price is below 20.00.
5. Increase the price of those rows by 1.00.
6. Preview and delete the row with id 3.
7. Run SELECT to confirm that id 3 is gone.
8. Explain what UPDATE and DELETE do when WHERE is omitted.

### Answer Guidance

Update one row:

~~~sql
UPDATE inventory_demo
SET unit_price = 18.00
WHERE id = 2
RETURNING *;
~~~

Increase a quantity:

~~~sql
UPDATE inventory_demo
SET quantity = quantity + 5
WHERE id = 1
RETURNING *;
~~~

Delete the selected test row:

~~~sql
DELETE FROM inventory_demo
WHERE id = 3
RETURNING *;
~~~

Without WHERE, UPDATE affects every row and DELETE removes every row. Preview conditions using SELECT and inspect the returned rows before continuing.

## Knowledge Check

1. What does UPDATE do?
2. What does SET specify?
3. What does WHERE control in an UPDATE or DELETE?
4. What happens when UPDATE has no WHERE clause?
5. What happens when DELETE has no WHERE clause?
6. What does RETURNING show?
7. Why should you preview a DELETE using SELECT?
8. Does a preview guarantee that another session cannot change the row before your write?
9. Why might a relative update produce a different result if run twice?

### Check Your Understanding

1. It changes values in existing rows.
2. The new values to assign to one or more columns.
3. The rows targeted by the change or removal.
4. Every row in the table is updated.
5. Every row in the table is deleted.
6. Values from rows affected by the statement.
7. It confirms which rows match the intended condition before they are removed.
8. No. Concurrent activity can change the data; transactions and suitable locking may be needed for critical work.
9. It applies the relative change again, such as adding five a second time.

## Summary

UPDATE changes existing rows; DELETE removes rows. WHERE controls which rows are affected, so a missing or incorrect condition can cause a serious mistake. Preview the same condition with SELECT, verify the target rows, then execute the change and inspect RETURNING. For important changes, use a transaction so you can verify the result before committing.

## Key Terminology

| Term | Meaning |
|---|---|
| UPDATE | SQL command that changes values in existing rows |
| SET | Clause that specifies new column values |
| DELETE | SQL command that removes rows from a table |
| WHERE | Clause that selects the rows affected by a statement |
| RETURNING | PostgreSQL clause that displays values from rows changed or deleted |
| Temporary table | A table scoped to a database session or transaction, depending on its definition |
| Target rows | The rows an UPDATE or DELETE is intended to affect |
| Preview query | A SELECT that checks the rows matching a modification condition |

## Further Reading

- [PostgreSQL Documentation: UPDATE](https://www.postgresql.org/docs/current/sql-update.html)
- [PostgreSQL Documentation: DELETE](https://www.postgresql.org/docs/current/sql-delete.html)
- [PostgreSQL Documentation: RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
