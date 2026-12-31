---
lesson_id: SQL-CH13-L04
title: "Schemas, Namespaces, and Database Introspection"
chapter_id: SQL-CH13
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 90
order: 4
tags: "sql,postgresql,schemas,search-path,information-schema,metadata"
---

# Schemas, Namespaces, and Database Introspection

## Why This Lesson Matters

As a database grows, it may contain dozens or hundreds of tables, views, functions, and other objects. Keeping every object in one shared naming area can become difficult. Two teams may want to use a table name such as events, while one table belongs to an application and another belongs to a reporting process.

PostgreSQL uses **schemas** to organise objects within a database. A schema is a namespace: it gives objects a named place and helps prevent collisions between objects with the same name. You have already created shop_ops in Lesson 1. Now you will learn how to work with schemas deliberately, understand search_path, and inspect a database's metadata using SQL.

**Database introspection** means asking the database to describe its own structure. Instead of opening every table manually, you can query information about tables, columns, constraints, and other objects. This is useful when debugging a database, documenting a project, checking a migration, or building a repeatable validation script.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between a database and a schema.
- Create a schema and use schema-qualified object names.
- Explain how PostgreSQL resolves unqualified names through search_path.
- Inspect the current schema and search path.
- Query information_schema to list tables, columns, and constraints.
- Explain when a schema-qualified name is safer than an unqualified name.
- Move an object to another schema and verify its new location.

## Prerequisites

You should understand the database and table concepts from Chapter 1, DDL from Lesson 1, and basic SELECT filtering and ordering. The queries here use PostgreSQL metadata views. Some details of the system catalog are PostgreSQL-specific, while the information schema is based on the SQL standard.

## Database, Schema, and Table Are Different Levels

A **database** is a managed collection of data objects within a database server. A **schema** is a namespace inside one database. A **table** is an object inside a schema. These words describe different levels.

Think of a database as a library building. Schemas are named sections of the library. Tables are the catalogues or registers stored inside those sections. The library building is not the same thing as any one section, and a section is not the same thing as one catalogue.

![Database, schema, and table hierarchy: one database contains several schemas, and each schema contains its own database objects.](../assets/12-database-schema-namespace.svg)

**Figure 13.12 — Database namespaces.** A database can contain several schemas, each with its own objects.

For example:

- shop_ops.products is the products table in the shop_ops schema.
- reporting.products is a different table with the same short name in the reporting schema.
- Both tables can exist in the same database because their fully qualified names are different.

A name written as schema_name.object_name is called a **schema-qualified name**. Use it when you need to identify an object unambiguously.

## Create and Use Schemas

Create a schema with:

~~~sql
CREATE SCHEMA reporting;
~~~

If your setup may be run more than once, you can use:

~~~sql
CREATE SCHEMA IF NOT EXISTS reporting;
~~~

As with CREATE TABLE IF NOT EXISTS, this prevents a name-conflict error but does not prove that the existing schema has the ownership or privilege arrangement you expect.

Now create a table inside it:

~~~sql
CREATE TABLE reporting.monthly_sales (
    report_month DATE NOT NULL,
    total_sales NUMERIC(14, 2) NOT NULL,
    order_count INTEGER NOT NULL
);
~~~

The schema-qualified name makes the location explicit. You can query it the same way:

~~~sql
SELECT *
FROM reporting.monthly_sales;
~~~

You may organise objects by purpose:

| Schema | Example purpose | Example objects |
|---|---|---|
| shop_ops | Operational application data | products, orders, order_lines |
| staging | Raw or temporary import tables | raw_orders, imported_products |
| reporting | Reporting views or prepared result tables | monthly_sales, customer_summary |

This is an organisational choice, not a universal rule. A small project may need only one application schema. A larger project may use separate schemas for applications, imports, reporting, or extensions.

## Understand search_path

Writing a fully qualified name every time can be verbose. PostgreSQL offers search_path, which is the list of schemas it checks when you use an unqualified object name.

Inspect the current path:

~~~sql
SHOW search_path;
~~~

Inspect the current schema selected for unqualified object creation:

~~~sql
SELECT current_schema();
~~~

Suppose your path includes shop_ops. You may then query:

~~~sql
SELECT *
FROM products;
~~~

PostgreSQL resolves products by checking schemas in the search path in order. If more than one schema contains a table with the same name, the first matching object is selected.

You can change the path for the current session:

~~~sql
SET search_path TO shop_ops, public;
~~~

Now unqualified object names are resolved by checking shop_ops before public. This is convenient for an interactive session or a controlled application connection. It is not a reason to write ambiguous production SQL.

![search_path resolution: PostgreSQL checks listed schemas in order and uses the first matching object name.](../assets/13-search-path-resolution.svg)

**Figure 13.13 — search_path resolution.** Order matters when two schemas contain an object with the same short name.

For migrations, critical reports, and shared application code, prefer schema-qualified object names. A path can be changed by connection configuration or session settings. An unqualified name can therefore refer to a different object than you intended.

A search path also has a security dimension. If a role can create objects in a schema that appears early in another role's search path, names may resolve to objects the application did not expect. In security-sensitive routines and application connections, control the path and the privileges on its schemas. Chapter 21 studies database security in greater detail.

## Inspect Tables with information_schema

PostgreSQL provides the **information schema**, a set of views that describe database objects using standardised metadata. It is designed to be more portable than PostgreSQL's internal system catalog, although not every PostgreSQL-specific feature appears there.

List ordinary tables and views that are visible to your current role:

~~~sql
SELECT
    table_schema,
    table_name,
    table_type
FROM information_schema.tables
WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY table_schema, table_name;
~~~

This query excludes PostgreSQL's internal catalogue area and the information schema itself. The results show the schema, object name, and table type.

To inspect columns:

~~~sql
SELECT
    table_schema,
    table_name,
    ordinal_position,
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'shop_ops'
  AND table_name = 'products'
ORDER BY ordinal_position;
~~~

The ordinal_position column shows the order of columns in the table. is_nullable indicates whether the column is defined to permit NULL values. column_default shows its default expression when one is defined. This is a direct way to check whether the table structure matches a migration requirement.

## Inspect Constraints

You can list table-level constraints through information_schema.table_constraints:

~~~sql
SELECT
    table_schema,
    table_name,
    constraint_name,
    constraint_type
FROM information_schema.table_constraints
WHERE table_schema = 'shop_ops'
  AND table_name = 'products'
ORDER BY constraint_name;
~~~

Common constraint types include PRIMARY KEY, UNIQUE, FOREIGN KEY, and CHECK. For a key constraint, you may also need to inspect which columns participate in it. The information_schema.key_column_usage view helps with that:

~~~sql
SELECT
    table_schema,
    table_name,
    constraint_name,
    column_name,
    ordinal_position
FROM information_schema.key_column_usage
WHERE table_schema = 'shop_ops'
  AND table_name = 'products'
ORDER BY constraint_name, ordinal_position;
~~~

Do not assume that one metadata query reveals every detail about every PostgreSQL object. The information schema is intended to provide standardised metadata. PostgreSQL's system catalogs expose additional engine-specific information. Start with the information schema for common structural checks, then use official PostgreSQL catalog documentation when a PostgreSQL-specific feature is required.

![Metadata inspection flow: select a schema and object, query information_schema, and review columns, defaults, and constraints.](../assets/14-metadata-inspection-flow.svg)

**Figure 13.14 — Database introspection.** Metadata queries help compare the real database with the intended design.

## Move an Object Between Schemas

To demonstrate a schema move, first create a disposable table in shop_ops:

~~~sql
CREATE TABLE shop_ops.monthly_sales_to_move (
    report_month DATE NOT NULL,
    total_sales NUMERIC(14, 2) NOT NULL
);
~~~

Now move that table:

~~~sql
ALTER TABLE shop_ops.monthly_sales_to_move
SET SCHEMA reporting;
~~~

Its new qualified name is reporting.monthly_sales_to_move. The data and table definition remain with the object; only its schema location changes. Verify the new location:

~~~sql
SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_name = 'monthly_sales_to_move';
~~~

The result should identify reporting as the schema. External application queries and scripts that use the old qualified name must be updated.

Use schema moves carefully. Check privileges, dependencies, views, migration files, and the application's assumptions before changing the namespace. A successful ALTER statement does not update every external configuration file.

## A Note on Privileges

Schemas also act as access boundaries. Creating a schema and reading an object inside it are separate permissions. A role commonly needs USAGE on a schema to resolve objects inside it, while CREATE on a schema permits creating objects there. Object-level permissions then determine whether the role can read or change a particular table.

For example, a reporting role should not automatically receive permission to modify operational tables simply because it can see a schema name. Chapter 21 develops the full least-privilege model, role design, views, and row-level security.

## Practical Activity

Create three schemas:

- shop_ops for operational tables;
- staging for imported data;
- reporting for report outputs.

Then complete these tasks:

1. Create a products table in shop_ops.
2. Create a products staging table with text columns for imported values.
3. Create a monthly_sales reporting table.
4. Query information_schema.tables to list the three tables.
5. Query information_schema.columns to inspect the product table.
6. Query information_schema.table_constraints to list its rules.
7. Change search_path in a test session and confirm which table name resolves.
8. Move a disposable table to another schema and verify its new qualified name.

**Evidence to save:** the schema creation statements, metadata queries, captured results, and a short explanation of why you used qualified names in the final scripts.

## Exercises

1. Explain the difference between a database, a schema, and a table.
2. Two schemas contain a table called products. How can you query each one explicitly?
3. What does search_path control?
4. Write a query that lists all columns in shop_ops.products in ordinal order.
5. Which information schema view lists table constraints?
6. A migration renames a schema. What other consumers should be reviewed?
7. Why might an application avoid relying on an uncontrolled search_path?

## Worked Answer Guidance

**Exercise 1:** A database is the managed collection of objects. A schema is a namespace inside that database. A table is an object inside a schema.

**Exercise 2:** Use qualified names:

~~~sql
SELECT * FROM shop_ops.products;
SELECT * FROM reporting.products;
~~~

**Exercise 3:** It controls the schemas PostgreSQL searches for an unqualified object name and the schema used for creating unqualified objects.

**Exercise 4:**

~~~sql
SELECT
    ordinal_position,
    column_name,
    data_type
FROM information_schema.columns
WHERE table_schema = 'shop_ops'
  AND table_name = 'products'
ORDER BY ordinal_position;
~~~

**Exercise 5:** Use information_schema.table_constraints. For columns involved in key constraints, inspect information_schema.key_column_usage as well.

**Exercise 6:** Review views and database routines, migration scripts, application SQL, ORM schema mappings, ETL jobs, dashboards, reports, monitoring checks, and deployment configuration.

**Exercise 7:** Because the connection's path may change or contain a writable schema before the intended schema. Unqualified names may resolve to unexpected objects. Explicit qualification makes the target clear; controlled paths and privileges reduce the remaining risk.

## Common Mistakes

- Treating a schema and a database as the same object.
- Assuming two tables with the same short name must conflict even when they are in different schemas.
- Forgetting that search_path order affects name resolution.
- Running a metadata query without filtering the schema and object name.
- Assuming information_schema exposes every PostgreSQL-specific feature.
- Moving a table without updating external consumers of its old qualified name.
- Treating the ability to name a schema as proof that the current role has privileges on every object inside it.

## Lesson Summary

A PostgreSQL database can contain many schemas, and each schema can contain objects such as tables and views. A schema-qualified name identifies an object explicitly. search_path controls how PostgreSQL finds unqualified names. The information schema provides SQL views for inspecting tables, columns, and constraints. These tools make schema changes easier to review and verify.

## Key Terminology

- **Database:** A managed collection of database objects.
- **Schema:** A namespace inside a database that groups objects.
- **Namespace:** A naming area that helps distinguish objects.
- **Schema-qualified name:** An object name written with its schema, such as shop_ops.products.
- **search_path:** The ordered list of schemas PostgreSQL searches for unqualified names.
- **Metadata:** Information describing database objects rather than the business records themselves.
- **Information schema:** A collection of standardised metadata views.
- **Database introspection:** Querying the database to inspect its own structure.

## Knowledge Check

1. What is the relationship between a database and a schema?
2. What does a schema-qualified table name look like?
3. How does search_path resolve a short table name?
4. Which view lists table columns and their data types?
5. Which view lists table constraints?
6. Why is information_schema more portable than PostgreSQL system catalogs?
7. What should be reviewed before moving a table to another schema?

## Further Reading

- [PostgreSQL Schemas](https://www.postgresql.org/docs/current/ddl-schemas.html)
- [PostgreSQL CREATE SCHEMA](https://www.postgresql.org/docs/current/sql-createschema.html)
- [PostgreSQL Information Schema](https://www.postgresql.org/docs/current/information-schema.html)
- [PostgreSQL ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)
