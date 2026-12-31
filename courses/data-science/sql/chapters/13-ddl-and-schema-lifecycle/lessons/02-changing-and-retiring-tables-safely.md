---
lesson_id: SQL-CH13-L02
title: "Changing and Retiring Tables Safely"
chapter_id: SQL-CH13
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 95
order: 2
tags: "sql,postgresql,alter-table,migrations,delete,truncate,drop"
---

# Changing and Retiring Tables Safely

## Why This Lesson Matters

A table is rarely finished forever. A shop may begin by storing a product's name and price, then later need a barcode, a supplier reference, a tax category, or a reorder threshold. A database structure must be able to change as the business changes.

The danger is that a table may already contain thousands or millions of records. Changing its structure without checking those records can cause errors, remove information, or break software that still expects the old structure. A schema change is therefore not just a command to remember. It is a small release that needs a plan.

In this lesson, you will use ALTER TABLE to add, rename, convert, and remove columns. You will also compare DELETE, TRUNCATE, and DROP. These three commands can all appear in cleanup work, but they do not do the same thing.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why a schema change should be treated as a migration.
- Use ALTER TABLE to add, rename, change, and remove columns.
- Backfill existing rows before enforcing a new required-value rule.
- Inspect existing data before changing a column's type.
- Distinguish DELETE, TRUNCATE, and DROP.
- Use transactions and verification queries around supported changes.
- Describe how dependencies and application versions affect a schema change.

## Prerequisites

You should understand tables, constraints, UPDATE, DELETE, and transactions. Lesson 1 introduced the product table in the shop_ops schema. This lesson continues with that table.

## A Schema Change Is a Migration

A **database migration** is a recorded change that moves a database from one known structure to another. A migration might create a new table, add a column, change a constraint, or retire an obsolete object.

Think of a house renovation. You would not remove a supporting wall simply because the instruction is short. You would inspect the structure, check what depends on it, plan temporary support, perform the work, and confirm that the house remains safe. A schema change deserves the same discipline.

![A safe schema migration flow: inspect dependencies, test the change, apply it, verify the result, and release compatible application code.](../assets/04-alter-table-migration-flow.svg)

**Figure 13.4 — A safe schema migration.** Do not begin with the ALTER command; begin by understanding the existing data and its users.

A safe change usually follows this sequence:

1. **Inspect:** find the table definition, row count, constraints, indexes, views, and known application queries.
2. **Define:** state exactly what must change and what must remain valid.
3. **Prepare:** check whether existing data can satisfy the new rule.
4. **Test:** apply the migration to a development or test database with representative data.
5. **Apply:** use a reviewed migration, with a transaction where the operation supports it and where the lock duration is acceptable.
6. **Verify:** query the resulting structure and data, then run the application tests that use the table.
7. **Record:** keep the migration file and explain how the deployment can be recovered or corrected.

A developer's local database is not proof that the production database is identical. Migration files make the change repeatable and visible.

## Add a Column

Use ALTER TABLE ... ADD COLUMN to add a column:

~~~sql
ALTER TABLE shop_ops.products
ADD COLUMN reorder_level INTEGER;
~~~

Existing rows have no value supplied for this new column, so the value is initially NULL when no default is specified. That may be acceptable for an optional field. It is not acceptable when every existing product must have a defined reorder level.

You can add a default:

~~~sql
ALTER TABLE shop_ops.products
ADD COLUMN is_taxable BOOLEAN NOT NULL DEFAULT TRUE;
~~~

The default is used for future inserts that omit the column. PostgreSQL also handles existing rows according to the default rules of the version and type of the operation. For a non-volatile constant default, current PostgreSQL can store the default in table metadata rather than rewriting every row immediately. A volatile default may require a table rewrite. The operational cost therefore depends on the expression and database version.

The teaching point is not to guess the performance. Check the PostgreSQL documentation and consider table size, lock requirements, and application traffic before a large production migration.

## Add a Required Column in Stages

Suppose every product must have a supplier code, but old rows do not yet contain one. This is unsafe as a one-step change:

~~~sql
ALTER TABLE shop_ops.products
ADD COLUMN supplier_code TEXT NOT NULL;
~~~

If existing rows cannot satisfy the NOT NULL requirement, PostgreSQL rejects the change. A safer plan separates the structural change from the data backfill.

First add the column as optional:

~~~sql
ALTER TABLE shop_ops.products
ADD COLUMN supplier_code TEXT;
~~~

Then populate known values. The following update is only an example; in a real system the mapping must come from a trusted source:

~~~sql
UPDATE shop_ops.products
SET supplier_code = 'SUP-DEFAULT'
WHERE supplier_code IS NULL;
~~~

Check whether any rows remain incomplete:

~~~sql
SELECT COUNT(*) AS products_missing_supplier
FROM shop_ops.products
WHERE supplier_code IS NULL;
~~~

Only after the result is zero, and after confirming that the chosen values are correct, enforce the rule:

~~~sql
ALTER TABLE shop_ops.products
ALTER COLUMN supplier_code SET NOT NULL;
~~~

The sequence matters. A NOT NULL constraint describes the final state. The backfill makes the existing data fit that state.

Do not use a fake placeholder just to make a migration pass if the value has real business meaning. If you do not know a supplier, the correct design may be a nullable relationship, a controlled unknown-supplier record, or a separate review workflow.

## Change a Default

A default can be added or removed:

~~~sql
ALTER TABLE shop_ops.products
ALTER COLUMN stock_quantity SET DEFAULT 0;

ALTER TABLE shop_ops.products
ALTER COLUMN stock_quantity DROP DEFAULT;
~~~

Changing a default does not rewrite all existing rows. It changes what PostgreSQL supplies for later inserts that omit the column. If you want existing rows to change, you need an UPDATE statement and a clear rule.

This difference is easy to overlook. A default is an instruction for future omitted values, not a command to replace every value already stored.

## Rename a Column

A rename changes the name used by later queries:

~~~sql
ALTER TABLE shop_ops.products
RENAME COLUMN product_name TO display_name;
~~~

The data remains in the column; the identifier changes. But application code, views, scripts, reports, and other database objects may still refer to the old name. The database may update some dependent objects, but it cannot rewrite every external application query or report.

For a live application with several versions running at once, a staged migration may be safer:

1. Add the new column while keeping the old one.
2. Update application code to read from and write to the new form.
3. Backfill and verify the new values.
4. Release code that no longer needs the old column.
5. Remove the old column in a later migration after confirming there are no users.

This is often called an **expand-and-contract** approach: expand the schema in a backward-compatible way, move users to the new structure, then contract by removing the old structure.

![An expand-and-contract migration: add a compatible field, move application usage, backfill and verify, then remove the obsolete field.](../assets/05-expand-and-contract.svg)

**Figure 13.5 — Expand and contract.** Avoid removing an old field while active application code still depends on it.

## Change a Column's Data Type

Use ALTER COLUMN ... TYPE to change the type. If PostgreSQL cannot use a suitable automatic conversion, provide a USING expression:

~~~sql
ALTER TABLE shop_ops.products
ALTER COLUMN unit_price TYPE NUMERIC(12, 2)
USING unit_price::NUMERIC(12, 2);
~~~

This conversion is straightforward because the old column is already numeric. A conversion from text to numeric needs more inspection:

~~~sql
ALTER TABLE shop_ops.imported_prices
ALTER COLUMN price_text TYPE NUMERIC(12, 2)
USING TRIM(price_text)::NUMERIC(12, 2);
~~~

Do not run that conversion blindly if the text may contain values such as 'unknown', '₹250', or an empty string. A single unconvertible value can cause the statement to fail. Profile the data first:

~~~sql
SELECT price_text
FROM shop_ops.imported_prices
WHERE price_text IS NOT NULL
  AND TRIM(price_text) !~ '^[0-9]+(\.[0-9]{1,2})?$';
~~~

This pattern is only a simple positive-decimal check; the correct rule depends on the source format. It does not handle every locale, currency format, or negative-value policy.

A type conversion can rewrite a table and its indexes, so large tables need careful timing and testing. If a conversion requires a complicated cleanup, a staged new-column approach can be safer than converting the original column in one step.

![Type-change preflight: inspect source values, validate the conversion expression, test the result, then change the column type.](../assets/06-type-change-preflight.svg)

**Figure 13.6 — Type-change preflight.** The USING expression must be valid for the values already stored.

## Remove a Column or Table

A column can be removed:

~~~sql
ALTER TABLE shop_ops.products
DROP COLUMN old_label;
~~~

This is a destructive change. It removes the column's data. It may also remove indexes and constraints that involve the column. Dependencies outside the table can prevent the command unless you deliberately use CASCADE. Do not add CASCADE merely to silence an error; first find out what depends on the object.

A complete table can be removed with:

~~~sql
DROP TABLE shop_ops.old_products;
~~~

After DROP TABLE, the table object is gone. This is not the same as deleting every row while keeping the table definition.

## DELETE, TRUNCATE, and DROP Are Different

These statements are often confused because they can all leave a table with fewer records, or no records. Their targets are different.

![DELETE, TRUNCATE, and DROP comparison: one removes selected rows, one empties rows, and one removes the table object.](../assets/07-delete-truncate-drop.svg)

**Figure 13.7 — Three removal operations.** Always identify whether you intend to remove selected rows, all rows, or the object itself.

| Command | What it removes | Does the table structure remain? |
|---|---|---|
| DELETE | Rows matching an optional WHERE condition | Yes |
| TRUNCATE | All rows from the named table(s), subject to options and descendant tables | Yes |
| DROP TABLE | The table object and its stored rows | No |

### DELETE

DELETE can remove selected rows:

~~~sql
DELETE FROM shop_ops.products
WHERE is_active = FALSE;
~~~

Without a WHERE clause, it targets every row:

~~~sql
DELETE FROM shop_ops.products;
~~~

The table still exists. A transaction can roll back a DELETE before commit. Row-level DELETE triggers can run, and PostgreSQL checks relevant constraints.

### TRUNCATE

TRUNCATE quickly empties a table:

~~~sql
TRUNCATE TABLE shop_ops.products;
~~~

PostgreSQL TRUNCATE obtains an ACCESS EXCLUSIVE lock on the affected tables. It blocks concurrent operations on those tables while the lock is held. By default, associated sequences continue from their current state. RESTART IDENTITY asks PostgreSQL to restart sequences owned by identity or serial columns:

~~~sql
TRUNCATE TABLE shop_ops.products RESTART IDENTITY;
~~~

Be particularly careful with CASCADE. It can include tables that reference the named table through foreign keys. Use it only after identifying every affected table and confirming that clearing them is intended.

PostgreSQL TRUNCATE is transaction-safe for table data: if the surrounding transaction rolls back, the truncation is rolled back. That does not make it harmless. Its scope and lock are still broad, so verify the target and impact first.

### DROP TABLE

DROP TABLE removes the table definition itself:

~~~sql
DROP TABLE shop_ops.old_products;
~~~

Use this only when the object is genuinely no longer required and its dependencies have been checked. If you drop a table that a view, application, or foreign key relies on, you may interrupt other work.

## Preview Before Destructive Work

For a DELETE, preview the intended rows first:

~~~sql
SELECT product_id, sku, product_name
FROM shop_ops.products
WHERE is_active = FALSE;
~~~

Check the number of rows:

~~~sql
SELECT COUNT(*) AS rows_to_remove
FROM shop_ops.products
WHERE is_active = FALSE;
~~~

Then use a transaction while practising:

~~~sql
BEGIN;

DELETE FROM shop_ops.products
WHERE is_active = FALSE;

SELECT COUNT(*) AS remaining_inactive_products
FROM shop_ops.products
WHERE is_active = FALSE;

ROLLBACK;
~~~

The final ROLLBACK is intentional: it demonstrates the operation without preserving the deletion. In a real workflow, replace it with COMMIT only after the target and result have been verified and the change has been approved. Never run destructive examples against production data just to learn what a command does.

## Practical Activity

Use a disposable copy of the shop_ops.products table.

1. Add an optional barcode column.
2. Populate it for a few test rows.
3. Add a new required field using a staged add, backfill, verify, and NOT NULL sequence.
4. Change one safe column type and explain the conversion expression.
5. Rename a column in the test copy and list the application queries that would need to change.
6. Compare DELETE, TRUNCATE, and DROP using separate disposable tables.
7. Demonstrate a rollback and inspect the table after rollback.

**Evidence to save:** migration SQL, pre-change and post-change table inspection, data checks, and a short note describing the lock, dependency, or compatibility risks.

## Exercises

1. A new required field must be added to a table with existing rows. Explain why adding it immediately with NOT NULL may fail and write a staged migration.
2. A developer wants to change a text price column to NUMERIC. List the checks that should happen before the ALTER statement.
3. Which command should be used to remove only inactive products while preserving the table?
4. Which command removes a table object entirely?
5. A teammate suggests TRUNCATE ... CASCADE to clear a single table. What must you inspect first?
6. Why might renaming a column break an application even when PostgreSQL accepts the rename?

## Worked Answer Guidance

**Exercise 1:** Add the column as nullable, backfill every existing row using trustworthy values, query for remaining NULLs, then apply NOT NULL. Set a default separately if future inserts should receive a value.

~~~sql
ALTER TABLE shop_ops.products
ADD COLUMN supplier_code TEXT;

-- Backfill from a trusted mapping source, not an invented value.
UPDATE shop_ops.products p
SET supplier_code = m.supplier_code
FROM trusted_supplier_mapping m
WHERE m.product_id = p.product_id;

SELECT COUNT(*)
FROM shop_ops.products
WHERE supplier_code IS NULL;

-- Run only after the count is zero and the data has been reviewed.
ALTER TABLE shop_ops.products
ALTER COLUMN supplier_code SET NOT NULL;
~~~

**Exercise 2:** Profile all distinct text formats, count invalid or blank values, decide how currency symbols and separators will be handled, validate that values fit the target precision and scale, and test the conversion on a copy. Use a USING expression that is valid for every remaining row. Do not silently coerce unknown text to zero.

**Exercise 3:** Use DELETE with a WHERE clause, after previewing the same predicate with SELECT.

**Exercise 4:** Use DROP TABLE, but first inspect dependencies and confirm the object is no longer required.

**Exercise 5:** Identify tables that reference the target through foreign keys, all data that would be removed, the effect on dependent application workflows, and whether the broad lock is acceptable. Prefer RESTRICT unless a fully reviewed operation requires cascading.

**Exercise 6:** Application SQL, views, reports, ORM mappings, ETL jobs, and deployed application versions may still use the old column name. A migration must account for all consumers, not only the database statement.

## Common Mistakes

- Adding a NOT NULL column without checking how existing rows will receive a value.
- Assuming SET DEFAULT changes existing rows.
- Running a type conversion without profiling every value.
- Removing a column before searching for its consumers.
- Confusing DELETE with TRUNCATE or DROP.
- Using CASCADE to make an error disappear instead of investigating the dependency.
- Assuming a successful DDL statement means all application versions remain compatible.

## Lesson Summary

ALTER TABLE changes an existing object's structure. A safe migration begins with inspection, tests the data, changes the table in a planned order, and verifies the outcome. DELETE removes selected rows, TRUNCATE empties rows more broadly, and DROP removes the table object. These commands are not interchangeable.

## Key Terminology

- **Migration:** A recorded, repeatable change from one database structure to another.
- **Backfill:** Populating a new or incomplete column for records that already exist.
- **Expand-and-contract:** A staged migration that keeps old and new application versions compatible during a transition.
- **USING:** An expression PostgreSQL applies to existing column values during certain type changes.
- **CASCADE:** An instruction that can extend an operation to dependent objects.
- **TRUNCATE:** A command that empties table rows while retaining the table.
- **DROP:** A command that removes a database object.

## Knowledge Check

1. What problem does ALTER TABLE solve?
2. Why should a required column often be added in stages?
3. Does changing a default update existing rows?
4. What does USING do during a type change?
5. How does DELETE differ from TRUNCATE?
6. What does DROP TABLE remove?
7. Why should CASCADE be treated carefully?
8. Why is a column rename also an application compatibility concern?

## Further Reading

- [PostgreSQL ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)
- [PostgreSQL Modifying Tables](https://www.postgresql.org/docs/current/ddl-alter.html)
- [PostgreSQL TRUNCATE](https://www.postgresql.org/docs/current/sql-truncate.html)
