---
lesson_id: SQL-CH07-L01
title: "Choosing Data Types"
chapter_id: SQL-CH07
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 50
order: 1
tags: "sql,postgresql,data-types,numeric,date-time,uuid,schema-design"
---

# Choosing Data Types

## Why This Lesson Matters

A database column is not just an empty box waiting for any value. It has a job. A column for a person's age should not accept a paragraph. A column for an order date should not store a value that only looks like a date. A product price should not quietly lose a fraction because the wrong numeric type was chosen.

A **data type** is the rule that describes what kind of value a column can store and how the database should interpret it. Think of a form with separate fields for a date, a phone number, and a quantity. The labels guide people toward the right answers. Database types provide that guidance and enforcement at the storage boundary.

You already know how to insert and update rows. This lesson moves one step earlier: design the columns so that ordinary mistakes become harder to make.

## Learning Objectives

By the end of this lesson, you should be able to:

- Choose integer, numeric, text, Boolean, date, timestamp, and UUID types for common tasks.
- Explain why exact decimal values are usually preferable to floating-point values for prices.
- Distinguish a calendar date from a moment in time.
- Recognise when a type is too narrow, too broad, or misleading.
- Create a small PostgreSQL table with deliberate types and test its behaviour.

## Prerequisites

You should understand tables, columns, rows, INSERT, and basic SELECT statements. You do not need to memorise every PostgreSQL type. The goal is to make a sensible choice and know where to verify details.

## Start with the Meaning of the Value

Before choosing a type, ask what the value represents. Do not choose a type only because the example data currently fits.

Imagine a shop spreadsheet:

| Column | Example value | What the value means |
|---|---|---|
| product_name | Notebook | A label made of characters |
| unit_price | 49.95 | An exact decimal amount |
| stock_quantity | 24 | A whole-number count |
| is_active | true | A yes-or-no state |
| introduced_on | 2026-04-12 | A calendar date |
| created_at | 2026-04-12 14:30:00+05:30 | A moment in time |

The same visible digits can represent different meanings. The number 24 could be a count, an age, a price, or an identifier. The business meaning—not the appearance—should drive the type.

## Whole Numbers: SMALLINT, INTEGER, and BIGINT

Use an integer type when fractions are not meaningful.

PostgreSQL provides several sizes:

| Type | General use | Approximate signed range |
|---|---|---:|
| SMALLINT | Small counts or compact values | −32 thousand to 32 thousand |
| INTEGER | Normal counts and many identifiers | −2.1 billion to 2.1 billion |
| BIGINT | Very large counts or identifiers | About −9.2 quintillion to 9.2 quintillion |

For a shop's stock count, INTEGER is a reasonable starting point:

~~~sql
CREATE TABLE stock_example (
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL
);
~~~

A quantity such as 12.5 units might be valid for a material sold by weight, but it would not fit a count of whole notebooks. If fractional quantities are possible, choose a suitable exact numeric type and decide the allowed scale.

Do not choose SMALLINT merely because today's table contains 20 rows. Choose it only when its range is safely large enough for the lifetime and purpose of the value.

## Exact Decimal Values: NUMERIC

Use NUMERIC (also called DECIMAL) when decimal precision matters, such as prices, tax rates, and measured quantities that must be represented exactly to a chosen scale.

~~~sql
CREATE TABLE price_example (
    product_name TEXT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL
);
~~~

NUMERIC(10, 2) allows up to ten digits in total, with two digits after the decimal point. For example, 12345678.90 fits; 123456789.00 does not.

Floating-point types such as REAL and DOUBLE PRECISION are designed for approximate scientific calculations. Many decimal fractions cannot be represented exactly in binary floating-point. That can produce surprising results when values are repeatedly added or compared. For ordinary currency amounts, NUMERIC with a deliberate scale is usually the safer teaching and business choice.

A type alone does not decide whether a price must be positive. A later lesson will add a CHECK rule for that business condition.

## Text: TEXT and VARCHAR

Use TEXT for labels, descriptions, names, addresses, and other character data.

~~~sql
CREATE TABLE text_example (
    display_name TEXT NOT NULL,
    short_code VARCHAR(12)
);
~~~

In PostgreSQL, TEXT and VARCHAR without a length limit both store variable-length character strings. VARCHAR(n) adds a maximum length. Use that limit when it reflects a real rule, such as a code that is contractually limited to 12 characters. Do not add arbitrary limits simply because a spreadsheet column happens to be narrow.

CHAR(n) is fixed-length and pads values with spaces. It is rarely the best default for ordinary names and descriptions.

A phone number is generally text, not an integer. It may contain a leading zero, a country prefix, spaces, or a plus sign; arithmetic on it makes no sense. Similarly, a postal code may contain letters or leading zeros. Store identifiers as text when their meaning is a label rather than a quantity.

## TRUE or FALSE: BOOLEAN

A Boolean stores one of two logical states: TRUE or FALSE. In PostgreSQL, a Boolean column can also be NULL unless you prohibit missing values.

~~~sql
CREATE TABLE feature_flags (
    feature_name TEXT PRIMARY KEY,
    is_enabled BOOLEAN NOT NULL DEFAULT FALSE
);
~~~

This example says a feature is disabled unless a different value is supplied. The NOT NULL rule means the state cannot be left unknown. The DEFAULT rule supplies a value when the insert omits the column.

Do not use free text such as 'yes', 'no', 'Y', 'N', 'enabled', and 'disabled' for a simple two-state value when BOOLEAN expresses the meaning directly.

## Dates and Times: Choose the Question First

A **DATE** records a calendar day, such as a birthday or invoice date. It does not identify a time of day.

A **TIMESTAMP** records a date and a time. PostgreSQL distinguishes:

- TIMESTAMP WITHOUT TIME ZONE: a date and clock time without time-zone conversion.
- TIMESTAMP WITH TIME ZONE, commonly written TIMESTAMPTZ: a moment in time that PostgreSQL stores internally in a time-zone-aware way and displays using the session time zone.

Use DATE for a value whose meaning is only a day:

~~~sql
CREATE TABLE events (
    event_name TEXT NOT NULL,
    event_date DATE NOT NULL
);
~~~

Use TIMESTAMPTZ for an event that happened at a particular moment, such as a payment, login, or order creation:

~~~sql
CREATE TABLE audit_example (
    action_name TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

Do not store a local appointment time as though it were a globally unique moment unless you also know which time zone it belongs to. For future appointments, a design may need the local date and time plus a named time zone, because local clock rules can change. For events that have already happened, TIMESTAMPTZ is usually the appropriate representation.

## UUID and Identifiers

An identifier gives a row a stable label. PostgreSQL supports UUID, a 128-bit identifier commonly represented as hexadecimal groups separated by hyphens.

~~~sql
CREATE TABLE external_records (
    record_id UUID PRIMARY KEY,
    description TEXT NOT NULL
);
~~~

UUIDs are useful when identifiers are created by multiple systems or need to be generated before records reach one central database. They are longer than integer identifiers and can make indexes and URLs larger. For a small single-database learning project, an INTEGER or BIGINT identity column is often simpler.

A generated identity value is convenient, but it is not automatically unique by itself. The PRIMARY KEY or UNIQUE constraint is what enforces uniqueness. You will see this distinction in the next lesson.

## A Complete Table Design

Now create a small product table that uses types according to meaning:

~~~sql
CREATE TABLE products_type_practice (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    sku VARCHAR(20) NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    introduced_on DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

The identity column generates an ID when a row is inserted. TEXT holds the name, VARCHAR limits the SKU length, NUMERIC stores a precise price, INTEGER stores a whole-unit stock count, BOOLEAN stores the active state, DATE records an optional calendar date, and TIMESTAMPTZ records when the row was created.

Insert and inspect a row:

~~~sql
INSERT INTO products_type_practice
    (product_name, sku, unit_price, stock_quantity, introduced_on)
VALUES
    ('Notebook', 'NOTE-100', 49.95, 24, DATE '2026-04-12')
RETURNING *;

SELECT
    product_id,
    product_name,
    unit_price,
    stock_quantity,
    is_active,
    introduced_on,
    created_at
FROM products_type_practice;
~~~

Notice that the insert omits product_id, is_active, and created_at. PostgreSQL generates the ID and uses the declared defaults.

## Test the Design, Not Just the Successful Insert

Try these changes one at a time and observe the result:

~~~sql
-- A decimal price is accepted by NUMERIC(10, 2).
INSERT INTO products_type_practice (product_name, sku, unit_price)
VALUES ('Pen', 'PEN-101', 12.50);

-- A whole-number quantity is accepted.
UPDATE products_type_practice
SET stock_quantity = 30
WHERE sku = 'PEN-101';

-- This should fail because text cannot be stored as an integer.
-- Run separately so you can see the type error.
INSERT INTO products_type_practice (product_name, sku, unit_price, stock_quantity)
VALUES ('Marker', 'MARK-102', 8.25, 'many');
~~~

The database rejecting a value is useful feedback. It means the table design is doing some of the quality work before the data reaches reports or applications.

## Common Mistakes

| Mistake | Why it causes trouble | Better choice |
|---|---|---|
| Storing prices as REAL or DOUBLE PRECISION | Decimal arithmetic may be approximate | NUMERIC with a suitable scale |
| Storing phone numbers as INTEGER | Leading zeros and plus signs can be lost | TEXT |
| Storing a birthday as TIMESTAMPTZ | A birthday is a calendar date, not a moment | DATE |
| Using DATE for an event that needs an exact instant | Time-of-day information is lost | TIMESTAMPTZ |
| Choosing SMALLINT because the current values are small | Future values may exceed its range | Choose by realistic lifetime range |
| Using VARCHAR(20) for every text column | Unnecessary limits become data-entry problems | TEXT unless the limit is a real rule |
| Assuming identity means unique | Explicit values or sequence resets can create collisions | Add PRIMARY KEY or UNIQUE |
| Treating NULL as zero or false | Missing and known values have different meanings | Decide whether NULL is allowed |

## Practical Exercise

Design a table for a small stationery shop's products. It needs:

- A generated product identifier.
- A product name.
- A SKU that is at most 18 characters.
- A price that supports two decimal places.
- A stock count in whole units.
- An active/inactive flag that defaults to active.
- An optional launch date.
- A timestamp that records when the row was created.

Write the CREATE TABLE statement, insert two products, and SELECT the values. Then explain why the SKU and phone number should be text, why the price should be NUMERIC, and why the creation time should be TIMESTAMPTZ.

### Answer Guidance

One suitable design is:

~~~sql
CREATE TABLE stationery_products (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    sku VARCHAR(18) NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    launch_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

A SKU is a label, not a quantity, so TEXT or VARCHAR is suitable. A price needs exact decimal handling, so NUMERIC(10, 2) is a sensible choice. The launch date has no time component. The created_at value identifies an actual event moment, so TIMESTAMPTZ is appropriate. The next lesson will add the rules that make the identifiers and relationships reliable.

## Knowledge Check

1. What does a data type tell the database?
2. Why is NUMERIC often preferred to DOUBLE PRECISION for a price?
3. When would DATE be more suitable than TIMESTAMPTZ?
4. Why is a phone number usually TEXT?
5. What does VARCHAR(18) add compared with TEXT in PostgreSQL?
6. Does an identity column guarantee uniqueness?
7. What is the difference between a missing value and zero?
8. Which type would you choose for a true/false feature flag?

### Check Your Understanding

1. It defines the kind of value a column stores and how the database interprets it.
2. NUMERIC stores decimal values exactly to the chosen precision and scale; floating-point types are approximate.
3. For a birthday, invoice date, or any value that represents a calendar day only.
4. It may contain leading zeros, a plus sign, or formatting characters, and arithmetic is not meaningful.
5. VARCHAR(18) enforces a maximum of 18 characters.
6. No. Use a PRIMARY KEY or UNIQUE constraint to enforce uniqueness.
7. Zero is a known numeric value; NULL means the value is missing or unknown.
8. BOOLEAN, with NOT NULL and a DEFAULT if the application requires a definite state.

## Summary

Choose a type from the meaning and realistic range of the value. Use integer types for whole-number counts, NUMERIC for exact decimal values, TEXT for labels, BOOLEAN for logical states, DATE for calendar days, and TIMESTAMPTZ for moments in time. Use UUID when distributed identifier generation is useful, and use identity columns when a database-generated integer is convenient. A good type makes invalid representations harder to store, but it does not replace constraints that express business rules.

## Key Terminology

| Term | Meaning |
|---|---|
| Data type | Rule describing what kind of value a column stores |
| Precision | Total number of digits a NUMERIC value can hold |
| Scale | Number of digits after the decimal point in NUMERIC |
| Integer | Whole number with no fractional part |
| Floating point | Approximate numeric representation used for scientific calculations |
| TEXT | Variable-length character data |
| VARCHAR(n) | Character data limited to at most n characters |
| BOOLEAN | Logical TRUE or FALSE value, possibly NULL unless restricted |
| DATE | Calendar date without a time of day |
| TIMESTAMP | Date and clock time |
| TIMESTAMPTZ | Time-zone-aware representation of a moment in time |
| UUID | A 128-bit identifier |
| Identity column | A column whose value PostgreSQL generates from an implicit sequence |
| NULL | A missing or unknown value, not the same as zero or an empty string |

## Further Reading

- [PostgreSQL Documentation: Data Types](https://www.postgresql.org/docs/current/datatype.html)
- [PostgreSQL Documentation: Numeric Types](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [PostgreSQL Documentation: Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Documentation: Identity Columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
