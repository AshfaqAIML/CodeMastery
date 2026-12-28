---
lesson_id: SQL-CH07-L03
title: "Constraints and Defaults"
chapter_id: SQL-CH07
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 3
tags: "sql,postgresql,constraints,not-null,unique,check,default,foreign-key"
---

# Constraints and Defaults

## Why This Lesson Matters

Choosing the right type prevents some bad values, but it does not express every rule a business needs. A NUMERIC price can still be negative. A TEXT email address can still be entered twice. An order can still refer to a customer who does not exist unless the relationship is protected.

A **constraint** is a rule the database checks before accepting a row or a change. Think of the checks at the entrance to a building: a ticket may be required, a valid pass must be shown, and a room may have a maximum capacity. The rules are checked at the door rather than relying on every visitor to remember them.

A **default** is a value the database supplies when an INSERT does not provide one. It is like a form field with a preselected answer that a person may replace when needed.

This lesson turns the type and key choices from the previous lessons into enforceable rules.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain and use NOT NULL, UNIQUE, CHECK, DEFAULT, PRIMARY KEY, and FOREIGN KEY.
- Name constraints so that their purpose is clear.
- Choose between column-level and table-level constraints.
- Combine constraints to express a complete rule.
- Test valid and invalid inserts and updates.
- Recognise rules that should not be implemented as a simple CHECK constraint.

## Prerequisites

You should understand data types, primary keys, foreign keys, INSERT, UPDATE, and DELETE. The examples use PostgreSQL.

## NOT NULL: A Value Must Be Present

A **NULL** is a marker meaning a value is missing or unknown. It is not the same as zero, FALSE, or an empty string.

NOT NULL says that the column must have a value:

~~~sql
CREATE TABLE required_fields_demo (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone_number TEXT
);
~~~

The full_name value is required. phone_number is optional because it has no NOT NULL rule. That decision reflects a possible business rule: the shop can create a customer record without a phone number.

Try inserting a row without a name:

~~~sql
-- This fails because full_name is required.
INSERT INTO required_fields_demo (phone_number)
VALUES ('0194-123456');
~~~

Try inserting a row with an empty name:

~~~sql
INSERT INTO required_fields_demo (full_name)
VALUES ('');
~~~

This second insert is accepted by NOT NULL because an empty string is still a value. If blank names are also forbidden, add an appropriate CHECK rule. NOT NULL and CHECK solve different problems.

## UNIQUE: Prevent Repeated Values

A **UNIQUE** constraint prevents duplicate values in a column or combination of columns.

~~~sql
CREATE TABLE accounts_constraint_demo (
    account_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL
);
~~~

The username must be present and cannot be repeated. The rule belongs in the database because two different users or application requests might attempt to register the same username at nearly the same time.

You can also make a combination unique. For example, a shop may allow the same product code in different warehouse locations, but not twice in the same location:

~~~sql
CREATE TABLE warehouse_stock_demo (
    warehouse_code TEXT NOT NULL,
    sku TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    CONSTRAINT warehouse_sku_once
        UNIQUE (warehouse_code, sku)
);
~~~

Neither warehouse_code nor sku has to be unique by itself. The pair must be unique.

In PostgreSQL, a UNIQUE constraint normally treats NULL values as distinct, so more than one row may contain NULL in a column covered by UNIQUE. If a value must always exist and must not repeat, combine UNIQUE with NOT NULL. This avoids relying on a subtle NULL rule.

## CHECK: Enforce a Condition

A **CHECK** constraint requires an expression to be satisfied by the row being inserted or updated. It is useful for rules such as non-negative quantities, supported status values, and a minimum amount.

~~~sql
CREATE TABLE products_constraint_demo (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    sku TEXT NOT NULL UNIQUE,
    unit_price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT product_price_nonnegative
        CHECK (unit_price >= 0),
    CONSTRAINT product_stock_nonnegative
        CHECK (stock_quantity >= 0)
);
~~~

Now a negative price or stock count is rejected. The constraint names explain the business rule and make later maintenance easier.

A CHECK condition needs careful thought when NULL is possible. In PostgreSQL, a CHECK constraint passes when its expression is TRUE or NULL. For example, CHECK (unit_price > 0) does not by itself reject NULL, because the comparison with NULL evaluates to unknown rather than false. If a price is required, combine the check with NOT NULL.

~~~sql
CREATE TABLE positive_price_demo (
    unit_price NUMERIC(10, 2) NOT NULL
        CHECK (unit_price > 0)
);
~~~

Here zero, negative values, and NULL are all rejected. If a free product is legitimate, use a non-negative rule instead: CHECK (unit_price >= 0).

## DEFAULT: Supply a Value When One Is Omitted

A **DEFAULT** provides a value when an INSERT does not specify the column, or when the INSERT explicitly uses the DEFAULT keyword.

~~~sql
CREATE TABLE support_tickets_demo (
    ticket_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

This insert uses both defaults:

~~~sql
INSERT INTO support_tickets_demo (subject)
VALUES ('Cannot sign in')
RETURNING *;
~~~

The database supplies 'open' for status and the current time for created_at.

A default is not the same as NOT NULL. If you explicitly provide NULL, the default is not substituted:

~~~sql
-- This fails because status is NOT NULL.
INSERT INTO support_tickets_demo (subject, status)
VALUES ('Password reset', NULL);
~~~

If NULL is allowed, an explicit NULL stays NULL. Use DEFAULT or omit the column when you want the default value.

## PRIMARY KEY and FOREIGN KEY Are Constraints Too

A PRIMARY KEY combines uniqueness and NOT NULL for the chosen row identifier. A FOREIGN KEY prevents a row from pointing at a missing referenced key.

~~~sql
CREATE TABLE constraint_customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL
);

CREATE TABLE constraint_orders (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    order_total NUMERIC(10, 2) NOT NULL
        CHECK (order_total >= 0),
    ordered_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT order_customer_exists
        FOREIGN KEY (customer_id)
        REFERENCES constraint_customers (customer_id)
        ON DELETE RESTRICT
);
~~~

The order table now expresses several rules:

- Every order has a unique generated order_id.
- Every order must belong to a customer.
- The customer must exist.
- An order total cannot be negative.
- The order time is supplied when it is omitted.
- A customer cannot be deleted while orders still reference that customer.

The rules are stored with the table, so they apply regardless of whether the row is inserted from a website, a spreadsheet import, a script, or another application.

## Column-Level and Table-Level Constraints

A constraint can be written next to a column or separately at table level.

~~~sql
CREATE TABLE registration_constraint_demo (
    registration_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    course_code TEXT NOT NULL,
    registered_on DATE NOT NULL DEFAULT CURRENT_DATE,
    CONSTRAINT one_registration_per_course
        UNIQUE (email, course_code)
);
~~~

The primary key and email rules appear beside the columns. The final UNIQUE constraint applies to the combination of email and course_code. Naming a constraint makes the table definition easier to understand and the resulting database errors more informative.

Use a column-level constraint for a simple rule tied to one column. Use a table-level constraint when the rule involves more than one column or when grouping named constraints makes the design clearer.

## Test the Rules Deliberately

Use the products_constraint_demo table and test these examples separately:

~~~sql
-- Valid row.
INSERT INTO products_constraint_demo
    (product_name, sku, unit_price, stock_quantity)
VALUES
    ('Notebook', 'NOTE-200', 49.95, 20);

-- Duplicate SKU: should fail.
INSERT INTO products_constraint_demo
    (product_name, sku, unit_price)
VALUES
    ('Another notebook', 'NOTE-200', 55.00);

-- Negative stock: should fail.
INSERT INTO products_constraint_demo
    (product_name, sku, unit_price, stock_quantity)
VALUES
    ('Pen', 'PEN-201', 10.00, -4);

-- Negative price: should fail.
INSERT INTO products_constraint_demo
    (product_name, sku, unit_price)
VALUES
    ('Damaged item', 'DAM-202', -5.00);

-- Omitted stock uses the default of zero.
INSERT INTO products_constraint_demo
    (product_name, sku, unit_price)
VALUES
    ('Eraser', 'ERA-203', 8.00)
RETURNING *;
~~~

After each failed statement, read the error. It normally identifies the violated constraint or the column that rejected the value. A rejected statement is evidence that the rule is active.

Constraints also apply to UPDATE statements. A row that was valid yesterday cannot be changed into an invalid row today.

## What CHECK Should Not Try to Do

A CHECK constraint should express a condition about the row being checked. Do not use a CHECK expression to look up another table or to enforce a rule that depends on other rows. PostgreSQL does not guarantee cross-row or cross-table CHECK conditions as a general integrity mechanism.

For example, suppose an order's total must equal the sum of its order lines. That calculation spans multiple rows. A simple CHECK on the orders row is not the right tool. Depending on the application, the total may be calculated in a query, maintained by carefully designed application logic or triggers, or stored as a deliberate snapshot with reconciliation.

Similarly, avoid putting time-dependent conditions such as CHECK (expires_at > CURRENT_TIMESTAMP) into a constraint and expecting old rows to be rechecked automatically as time passes. A row is checked when it is inserted or updated; time passing does not itself update the row.

Use the right level of enforcement:
- Column and table constraints for row-level rules.
- Foreign keys for references to other rows.
- UNIQUE constraints for uniqueness across rows.
- Transactions, triggers, application logic, or scheduled validation for more complex rules.
- Human approval for decisions that cannot be reduced to a data rule.

## Defaults Are Convenience, Not Validation

A default can make inserts simpler, but it does not prove that the selected value is correct. A default status of 'open' is useful only if new tickets really should begin as open. If the status column accepts any text, a typo such as 'opne' may still be stored.

Combine a DEFAULT with a CHECK or a reference table when the allowed values are limited:

~~~sql
CREATE TABLE ticket_status_demo (
    ticket_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open'
        CHECK (status IN ('open', 'in_progress', 'closed'))
);
~~~

For a small fixed set of states, this CHECK is readable. If the list is managed by users or changes frequently, a separate status lookup table and a foreign key may be more appropriate.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Assuming NOT NULL rejects empty text | Empty text is not NULL | Add a CHECK when blank values are forbidden |
| Assuming UNIQUE always rejects multiple NULL values | PostgreSQL normally treats NULLs as distinct for UNIQUE | Add NOT NULL when a value is required |
| Using CHECK without NOT NULL for a required value | A CHECK can pass when its expression is NULL | Combine CHECK and NOT NULL |
| Thinking DEFAULT replaces explicit NULL | Defaults apply when the column is omitted or DEFAULT is used | Omit the column or write DEFAULT |
| Forgetting to name important constraints | Errors and migrations become harder to interpret | Give business rules descriptive names |
| Putting cross-table logic in CHECK | It is not a reliable way to enforce other-row data | Use foreign keys or suitable multi-row logic |
| Believing defaults validate all input | A caller can supply a different value | Use CHECK, FK, UNIQUE, and NOT NULL as needed |
| Treating a database constraint as business approval | A valid value may still be the wrong decision | Keep review and approval for business judgement |

## Practical Exercise

Create a small table for shop products with:

- A generated primary key.
- A required product name.
- A required SKU that must be unique.
- A non-negative NUMERIC price with two decimal places.
- A non-negative INTEGER stock quantity that defaults to zero.
- An active flag that defaults to TRUE.
- A created timestamp that defaults to the current time.

Then test a valid row and at least four invalid cases: missing name, duplicate SKU, negative price, and negative stock. Also test what happens when you explicitly insert NULL into the active flag.

### Answer Guidance

A suitable definition is:

~~~sql
CREATE TABLE shop_constraint_practice (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    sku VARCHAR(20) NOT NULL UNIQUE,
    unit_price NUMERIC(10, 2) NOT NULL
        CONSTRAINT shop_price_nonnegative CHECK (unit_price >= 0),
    stock_quantity INTEGER NOT NULL DEFAULT 0
        CONSTRAINT shop_stock_nonnegative CHECK (stock_quantity >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

The test cases should fail for different reasons. Missing or NULL product_name violates NOT NULL. A repeated SKU violates UNIQUE. A negative price or stock count violates CHECK. An explicit NULL for is_active violates NOT NULL; omitting is_active uses its DEFAULT.

## Knowledge Check

1. What is a database constraint?
2. How is NOT NULL different from a rule that rejects an empty string?
3. What does UNIQUE protect?
4. Why might UNIQUE need to be combined with NOT NULL?
5. What does CHECK do?
6. Why does CHECK (price > 0) not replace NOT NULL?
7. When is a DEFAULT applied?
8. What happens when a caller explicitly inserts NULL into a column with a DEFAULT?
9. Why should important constraints be named?
10. Why is a cross-table total usually not a simple CHECK constraint?

### Check Your Understanding

1. A rule that the database checks before accepting a row or change.
2. NOT NULL rejects NULL; an empty string is still a present text value.
3. It prevents duplicate values or duplicate combinations of values.
4. Because PostgreSQL normally allows multiple NULL values under a UNIQUE constraint.
5. It requires a row-level expression to evaluate to TRUE or NULL.
6. A comparison with NULL can evaluate to NULL, which satisfies CHECK; NOT NULL is a separate rule.
7. When the insert omits the column or explicitly specifies DEFAULT.
8. The explicit NULL is used; it is not replaced by the default, and NOT NULL may reject it.
9. Names explain the intended rule and make errors and later maintenance clearer.
10. Because it depends on multiple rows; use a design suited to cross-row logic.

## Summary

Constraints make table rules enforceable. Use NOT NULL for required values, UNIQUE for values or combinations that must not repeat, CHECK for row-level conditions, DEFAULT for values supplied when an insert omits a column, PRIMARY KEY for row identity, and FOREIGN KEY for valid relationships. Combine rules when needed: CHECK alone does not reject NULL, and DEFAULT does not replace an explicit NULL. Keep cross-row rules out of ordinary CHECK constraints and choose enforcement that matches the actual scope of the rule.

## Key Terminology

| Term | Meaning |
|---|---|
| Constraint | A database-enforced rule about stored data |
| NOT NULL | Requires a column to contain a value |
| UNIQUE | Prevents duplicate values or combinations |
| CHECK | Requires a row-level condition to pass |
| DEFAULT | Supplies a value when an insert omits a column or requests DEFAULT |
| PRIMARY KEY | Unique, non-null identifier for each row |
| FOREIGN KEY | Rule requiring a value to reference an allowed key |
| NULL | Missing or unknown value |
| Constraint name | Descriptive identifier for a rule |
| Referential integrity | Assurance that references between tables remain valid |
| Lookup table | Table listing allowed values or categories |
| Cross-row rule | A business condition that depends on more than one row |

## Further Reading

- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
- [PostgreSQL Documentation: INSERT](https://www.postgresql.org/docs/current/sql-insert.html)
- [PostgreSQL Documentation: Data Types](https://www.postgresql.org/docs/current/datatype.html)
