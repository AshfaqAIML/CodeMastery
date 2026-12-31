---
lesson_id: SQL-CH13-L01
title: "DDL and the CREATE TABLE Blueprint"
chapter_id: SQL-CH13
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 90
order: 1
tags: "sql,postgresql,ddl,create-table,schema,table-design"
---

# DDL and the CREATE TABLE Blueprint

## Why This Lesson Matters

A database table is not just a blank grid. It is a structure with rules. Those rules determine what kind of information can be stored, which values are required, how a row is identified, and which mistakes the database will reject.

Imagine opening a stock register for a shop. One worker writes a product price as 250, another writes ₹250, and another writes "two hundred and fifty". A human may understand that these values look similar, but a database cannot safely treat them as the same numeric value. A table definition gives the database a clear blueprint: a price is a number, a product code must be unique, and a stock quantity cannot be negative.

In earlier chapters, you learned to query and modify existing tables. This lesson moves one step earlier in the lifecycle: creating the structures those queries and changes depend on. You will learn PostgreSQL's Data Definition Language, or **DDL**, and use CREATE TABLE to create a practical table with deliberate types and rules.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what DDL does and distinguish it from statements that read or change rows.
- Read the main parts of a CREATE TABLE statement.
- Choose PostgreSQL data types based on the meaning of each column.
- Use identity columns, defaults, and constraints in a table definition.
- Create and inspect a table in a named schema.
- Explain why IF NOT EXISTS is not a substitute for a proper schema migration.
- Test the table with valid and invalid example rows.

## Prerequisites

You should understand the ideas introduced in Chapters 1, 6, and 7: databases and tables, INSERT and UPDATE, data types, primary keys, foreign keys, and constraints. You do not need to memorise every PostgreSQL type. The important skill is to choose a type for the value you are storing and to check the official reference when a less common type is needed.

All examples use PostgreSQL. A few commands, such as the psql \d inspection command, belong to the psql terminal rather than standard SQL. They are labelled when used.

## DDL: Defining the Shape of a Database

**Data Definition Language (DDL)** is the part of SQL used to create or change database structures. A structure is an object such as a schema, table, view, or index.

Think of a database as a building. Tables are rooms that hold information. A DDL statement is like constructing a room or changing its layout. It defines the place where information will live; it does not normally describe the business action of adding one product or changing one customer's address.

| Statement family | Main purpose | Examples |
|---|---|---|
| DDL | Define or change database objects | CREATE TABLE, ALTER TABLE, DROP TABLE |
| DML | Insert, change, or remove table rows | INSERT, UPDATE, DELETE |
| Query statements | Read data | SELECT |
| Transaction control | Group or undo work | BEGIN, COMMIT, ROLLBACK |

You have already used several of these commands. The important point is that they solve different problems. CREATE TABLE establishes the shape of the register. INSERT adds a product to that register. SELECT reads what is recorded.

![DDL command lifecycle: define a structure, create the object, inspect the result, and then use DML to add or change rows.](../assets/01-ddl-command-lifecycle.svg)

**Figure 13.1 — DDL command lifecycle.** The table structure is created first; ordinary row operations happen afterwards.

## The CREATE TABLE Blueprint

The general form of a simple PostgreSQL table definition is:

~~~sql
CREATE TABLE schema_name.table_name (
    column_name data_type column_rule,
    another_column another_type another_rule,
    table_level_rule
);
~~~

Read it from top to bottom:

1. CREATE TABLE tells PostgreSQL that you are defining a new table.
2. The schema and table name identify where the object should be created.
3. Each column definition gives a column a name and a data type.
4. Optional column rules define defaults and restrictions.
5. Table-level constraints describe rules that may involve one or more columns.
6. The semicolon marks the end of the statement.

A **column** is one named property of the entity. A **row** is one stored record. For a product table, a row represents one product, while columns might record its product code, name, price, quantity, and creation time.

A table definition is therefore a small data model. Before writing SQL, answer two questions: what does one row represent, and what facts must be stored about that one thing?

![CREATE TABLE blueprint: a table name, column definitions, types, defaults, and constraints combine into a database object.](../assets/02-create-table-blueprint.svg)

**Figure 13.2 — CREATE TABLE blueprint.** A table is assembled from its name, columns, types, and rules.

## Choosing Data Types

A **data type** tells PostgreSQL what kind of value a column is expected to hold. It affects which values can be stored and which operations make sense.

| Type | Suitable use | Example |
|---|---|---|
| INTEGER | Whole numbers within its range | stock quantity, number of attempts |
| BIGINT | Whole numbers with a larger range | generated internal identifiers |
| TEXT | Variable-length text | product name, description |
| VARCHAR(40) | Text with a declared maximum length | product code limited to 40 characters |
| NUMERIC(10, 2) | Exact decimal values with a defined precision and scale | a price with two decimal places |
| BOOLEAN | True/false state | active or inactive |
| DATE | Calendar date without a time of day | expiry date |
| TIMESTAMPTZ | A point in time interpreted with time-zone rules | when a record was created |

The choice should follow meaning, not appearance. A product code such as 00057 may contain only digits, but it is an identifier, not a number to add or multiply. If you store it as an integer, the leading zero disappears. Store such a code as text.

For money, NUMERIC(10, 2) is commonly appropriate when you need exact decimal arithmetic. The first number is the maximum count of significant decimal digits; the second is the number of digits after the decimal point. The declared type is not a replacement for a business rule: you should still decide whether negative prices are allowed.

Do not select a larger or more complicated type just because it exists. Choose the simplest type that represents the meaning and range of the value correctly.

## Worked Example: Create a Shop Product Table

We will build one small example and keep using it in this chapter. First, create a schema called shop_ops. A **schema** is a named area inside a database that groups database objects. You will study schemas in more detail in Lesson 4.

~~~sql
CREATE SCHEMA IF NOT EXISTS shop_ops;
~~~

Next, create a product table:

~~~sql
CREATE TABLE shop_ops.products (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku VARCHAR(40) NOT NULL,
    product_name TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT products_sku_unique UNIQUE (sku),
    CONSTRAINT products_price_nonnegative CHECK (unit_price >= 0),
    CONSTRAINT products_stock_nonnegative CHECK (stock_quantity >= 0)
);
~~~

Let us read the important parts.

- product_id is the internal identifier. PostgreSQL generates a value for it because it is declared as an identity column. The primary key rule also makes it the table's row identifier.
- sku is a product code. NOT NULL means every product must have a code. The UNIQUE constraint prevents two products from using the same code.
- product_name is required text.
- unit_price stores an exact decimal value. The check constraint rejects a negative price.
- stock_quantity is a whole number. If an INSERT statement omits it, PostgreSQL uses the default value 0. The check constraint prevents negative stock.
- is_active defaults to TRUE, so the application does not have to supply that value for every new product.
- created_at defaults to the current timestamp when a row is inserted.

A **default** is a value PostgreSQL supplies when an INSERT statement does not provide a value for that column. A default is not the same as NOT NULL. A default provides a value when one is omitted; NOT NULL rejects a NULL value. A user can still explicitly supply NULL unless a NOT NULL rule prevents it.

The constraint names are intentional. PostgreSQL can create automatic names, but descriptive names make an error message and a later schema inspection easier to understand.

## Column Rules and Table Rules

A rule can be written beside a column or as a separate table constraint.

This is a column-level rule:

~~~sql
unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0)
~~~

This is a table-level rule:

~~~sql
CONSTRAINT products_price_nonnegative CHECK (unit_price >= 0)
~~~

For a condition involving one column, either style can be reasonable. Table-level constraints are especially useful when a rule involves multiple columns. For example, imagine a booking with a start and end date. The rule is about the relationship between two values:

~~~sql
CONSTRAINT booking_dates_valid CHECK (ends_at > starts_at)
~~~

The database checks that condition whenever a row is inserted or updated. This is important because rules stored only in application code can be bypassed by another application, a data import, or a person using a SQL client. A database constraint protects the table regardless of which authorised writer submits the change.

![Column rules: required values, defaults, unique values, and checked ranges protect different aspects of a row.](../assets/03-column-constraints.svg)

**Figure 13.3 — Column and table rules.** Types describe values; constraints describe which values and combinations are acceptable.

## Test the Table Instead of Trusting the Statement

A statement that executes successfully proves that PostgreSQL accepted the definition. It does not prove that you designed the right table. Test a normal row:

~~~sql
INSERT INTO shop_ops.products
    (sku, product_name, unit_price, stock_quantity)
VALUES
    ('LMP-001', 'Desk Lamp', 1299.50, 12);
~~~

Then read it:

~~~sql
SELECT *
FROM shop_ops.products;
~~~

PostgreSQL should generate product_id, set is_active to true, and set created_at to the insertion time. The exact timestamp depends on when you run the statement, so do not expect a fixed timestamp in an example result.

Now test a negative price:

~~~sql
INSERT INTO shop_ops.products
    (sku, product_name, unit_price, stock_quantity)
VALUES
    ('LMP-002', 'Broken Price Example', -25.00, 3);
~~~

This insert should fail because it violates products_price_nonnegative. That failure is evidence that the rule is active. In a real script, run intentional failure tests in a disposable database or a transaction that you roll back.

You can also test the unique rule by inserting a second row with the SKU LMP-001. PostgreSQL should reject the duplicate. A database is not supposed to accept every input; a well-designed table rejects values that contradict its rules.

## Inspecting a Table

If you use the psql terminal, this command displays a table's columns, types, defaults, indexes, and constraints:

~~~text
\d shop_ops.products
~~~

The \d command is a psql meta-command, not portable SQL. In a graphical database tool, use its table structure or properties view. In Lesson 4, you will also learn SQL queries that inspect metadata.

## A Note About IF NOT EXISTS

You may see this form:

~~~sql
CREATE TABLE IF NOT EXISTS shop_ops.products (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY
);
~~~

It prevents PostgreSQL from raising an error simply because a relation with that name already exists. It does **not** verify that the existing table has the columns, types, defaults, or constraints you intended. If a table named products already exists but has a different structure, IF NOT EXISTS does not repair it.

This option is useful for some repeatable setup tasks, but it should not be treated as a complete database migration system. Schema changes need explicit inspection and verification, which is the subject of Lesson 2.

## CREATE TABLE AS: A Different Kind of Table Creation

PostgreSQL also supports CREATE TABLE AS SELECT. It creates a new table from the result of a query:

~~~sql
CREATE TABLE shop_ops.active_product_snapshot AS
SELECT product_id, sku, product_name, unit_price
FROM shop_ops.products
WHERE is_active = TRUE;
~~~

This is useful for a snapshot or analysis result. It is not a replacement for a carefully designed operational table. The new table's columns are derived from the query output; it does not automatically recreate the original table's complete primary keys, foreign keys, checks, defaults, and indexes. A snapshot also does not automatically update when the source table changes.

Use ordinary CREATE TABLE when you are designing a durable structure with explicit rules. Use CREATE TABLE AS when you intentionally want a table populated from a query result and understand what is, and is not, copied.

## Practical Activity

Create a new schema named training_shop and a table named products with:

- an identity primary key;
- a required and unique product code;
- a required product name;
- an exact decimal price that cannot be negative;
- a non-negative integer stock count that defaults to zero;
- an active flag that defaults to true;
- a creation timestamp with a default.

Insert two valid rows. Then attempt one duplicate product code, one negative price, and one negative stock quantity. Record which rules reject each row. Inspect the finished table definition.

**Evidence to save:** a SQL file containing the schema and table definition, the successful inserts, the SELECT output, and a short explanation of each rejected test.

## Exercises

### Exercise 1 — Choose the Type

A clinic database needs to store these values: patient reference P-0042, patient age in completed years, consultation fee with two decimal places, appointment date, and whether the appointment has been confirmed.

Choose an appropriate type for each. Explain why the patient reference should not automatically be an integer simply because it contains digits.

### Exercise 2 — Design a Workshop Table

Create a workshops table with a generated identifier, unique workshop code, required title, maximum participant count, and active state. The participant count must be positive. Give the table constraint a descriptive name.

### Exercise 3 — Predict the Constraint Result

Assume the product table from this lesson exists. Predict which of these inserts should succeed and why:

~~~sql
INSERT INTO shop_ops.products (sku, product_name, unit_price, stock_quantity)
VALUES ('MUG-001', 'Ceramic Mug', 180.00, 5);

INSERT INTO shop_ops.products (sku, product_name, unit_price, stock_quantity)
VALUES ('MUG-001', 'Second Mug', 220.00, 4);

INSERT INTO shop_ops.products (sku, product_name, unit_price, stock_quantity)
VALUES ('MUG-002', 'Travel Mug', 220.00, -1);

INSERT INTO shop_ops.products (sku, product_name, unit_price, stock_quantity)
VALUES ('MUG-003', 'Thermal Mug', 0.00, DEFAULT);
~~~

### Exercise 4 — Explain IF NOT EXISTS

A colleague adds CREATE TABLE IF NOT EXISTS to a setup script and says, "Now the table is guaranteed to have the correct structure." Explain why that statement is wrong and describe the check that should follow.

## Worked Answer Guidance

**Exercise 1:** Use TEXT or a suitably bounded VARCHAR for the patient reference because it is a code, not a quantity. Use INTEGER for age if the system stores completed years. Use NUMERIC(10, 2) for an exact decimal fee. Use DATE for a calendar appointment date, and BOOLEAN for confirmation. If an appointment also needs a time and time-zone interpretation, choose an appropriate timestamp type rather than forcing a time into a DATE.

**Exercise 2:**

~~~sql
CREATE TABLE training_shop.workshops (
    workshop_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    workshop_code VARCHAR(30) NOT NULL UNIQUE,
    title TEXT NOT NULL,
    max_participants INTEGER NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT workshops_max_participants_positive
        CHECK (max_participants > 0)
);
~~~

The unique rule protects workshop codes. The check protects the permitted range. The table also requires a title and a participant limit.

**Exercise 3:** The first insert should succeed if the SKU is not already present. The second should fail because it repeats MUG-001. The third should fail because stock cannot be negative. The fourth should succeed if the SKU is new: a zero price is not negative, and DEFAULT asks PostgreSQL to use the column's default value. A business may choose to forbid a free product, but that is a different rule and would need a different constraint.

**Exercise 4:** IF NOT EXISTS avoids a name-conflict error; it does not compare or repair the existing object's definition. Inspect the table using psql or metadata queries, compare its columns and constraints to the intended design, and apply a reviewed migration if it differs.

## Common Mistakes

- Choosing a numeric type for an identifier whose leading zeros or letters matter.
- Using FLOAT for values that require exact decimal arithmetic without understanding approximation.
- Assuming a default also prevents explicit NULL values.
- Forgetting that every row represents one specific entity or event.
- Treating IF NOT EXISTS as a schema verification command.
- Creating a table and never testing the constraints with both valid and invalid input.

## Lesson Summary

DDL defines database objects. CREATE TABLE creates a table from a deliberate list of columns, data types, defaults, and constraints. Types describe the kind of value; constraints describe which values and combinations are acceptable. Test both successful and failing input so you know that the table enforces the rules you intended.

## Key Terminology

- **DDL:** SQL statements used to define and change database objects.
- **Table definition:** The list of a table's columns, types, defaults, and constraints.
- **Data type:** The category of value a column stores.
- **Default:** A value supplied when an INSERT omits a column.
- **Constraint:** A rule that PostgreSQL checks when rows are inserted or updated.
- **Identity column:** A column whose values are generated automatically from an associated sequence.
- **Schema:** A namespace inside a database that groups database objects.
- **Table grain:** A statement describing what one row represents.

## Knowledge Check

1. What is the main difference between DDL and DML?
2. Why is a product code such as 00057 usually stored as text?
3. What does NUMERIC(10, 2) describe?
4. How does a default differ from a NOT NULL constraint?
5. Why might a table-level CHECK constraint be better for a rule involving two columns?
6. What does CREATE TABLE IF NOT EXISTS not guarantee?
7. How would you prove that a negative stock value is rejected?

## Further Reading

- [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
- [PostgreSQL Data Types](https://www.postgresql.org/docs/current/datatype.html)
- [PostgreSQL Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
