---
lesson_id: SQL-CH07-L02
title: "Keys That Mean Something"
chapter_id: SQL-CH07
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 55
order: 2
tags: "sql,postgresql,primary-key,foreign-key,composite-key,referential-integrity"
---

# Keys That Mean Something

## Why This Lesson Matters

A shop may have two customers named Ayesha Khan. A customer may place many orders. One order may contain several products. How can the database tell these records apart and keep their relationships correct?

A **key** is a column, or a group of columns, used to identify a row or connect it to another row. Think of a library card number: two readers may share the same name, but they should not share the same card number. A database key provides a dependable way to refer to a record even when ordinary descriptive details change.

In the previous lesson, you chose types for identifiers and other values. Now you will use keys to give rows identity and protect the links between tables.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain primary keys, candidate keys, natural keys, and surrogate keys.
- Create primary keys, including composite primary keys.
- Use foreign keys to protect relationships between tables.
- Model one-to-many and many-to-many relationships.
- Choose an appropriate action when a referenced row is deleted.
- Diagnose common key and relationship mistakes.

## Prerequisites

You should understand CREATE TABLE, INTEGER or BIGINT, INSERT, and the idea that a relational database stores related information in separate tables.

## A Primary Key Gives Each Row a Reliable Identity

A **primary key** is a column, or combination of columns, that identifies each row in a table. Every primary-key value must be unique and cannot be NULL. A table can declare only one primary key, although that key can contain more than one column.

For example, a customer name is not a reliable primary key:

| customer_name | city |
|---|---|
| Ayesha Khan | Srinagar |
| Ayesha Khan | Baramulla |

The name is repeated, so it cannot identify one row on its own. Add a separate identifier:

~~~sql
CREATE TABLE customers_key_practice (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    city TEXT NOT NULL
);
~~~

The database generates a customer_id for each new customer. The PRIMARY KEY rule prevents two rows from having the same ID and prevents the ID from being NULL.

Insert two people with the same name:

~~~sql
INSERT INTO customers_key_practice (full_name, city)
VALUES
    ('Ayesha Khan', 'Srinagar'),
    ('Ayesha Khan', 'Baramulla')
RETURNING customer_id, full_name, city;
~~~

The IDs differ even though the names match. This is why applications should refer to customer_id rather than guessing which Ayesha is intended.

## Candidate Keys: Other Values That Could Identify a Row

A **candidate key** is a minimal column or combination of columns that could uniquely identify each row. A customer might have a generated customer_id and a unique membership number. Both may be candidate keys.

~~~sql
CREATE TABLE members_key_practice (
    member_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    membership_code VARCHAR(20) NOT NULL UNIQUE,
    full_name TEXT NOT NULL
);
~~~

Here member_id is the chosen primary key. membership_code is another candidate key, protected by UNIQUE and NOT NULL. A table can have multiple UNIQUE constraints, but only one primary key.

Some values should not be treated as keys merely because they currently appear unique. A person's email address may change or be shared by family members. A passport number or national identifier may be sensitive and may have special rules. Before choosing a real-world value as a key, ask whether it is guaranteed unique, stable, always present, and appropriate to expose to related tables.

## Natural Keys and Surrogate Keys

A **natural key** uses a value that already has meaning in the real world, such as a country code or a carefully governed product code.

A **surrogate key** is an identifier created only to identify the row, such as customer_id.

A surrogate key often makes a practical primary key because it is short and does not change when a person's name, email, or address changes. It does not remove the need for natural uniqueness rules. A product SKU may still need UNIQUE even when product_id is the primary key.

A common practical design is therefore:

- A generated surrogate primary key for stable internal references.
- UNIQUE constraints on natural values that must not repeat.
- Foreign keys that point to the primary key.

Neither approach is automatically best for every design. A natural key can be appropriate when it is genuinely stable and guaranteed unique. A surrogate key is often easier when business identifiers can change.

## Foreign Keys Keep Relationships Honest

A **foreign key** is a column or group of columns whose values must match an allowed key in another table. It is like writing a library card number on a loan record: the number must belong to a real reader.

The table containing the foreign key is commonly called the child table. The referenced table is commonly called the parent table. These words describe the relationship, not which table is more important.

~~~sql
CREATE TABLE orders_key_practice (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL
        REFERENCES customers_key_practice (customer_id),
    ordered_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
~~~

The customer_id in orders_key_practice must refer to an existing customer. If you try to insert an order for customer_id 999999 and no such customer exists, PostgreSQL rejects the row.

~~~sql
-- This works only if customer ID 1 exists.
INSERT INTO orders_key_practice (customer_id)
VALUES (1);

-- This should fail if customer ID 999999 does not exist.
INSERT INTO orders_key_practice (customer_id)
VALUES (999999);
~~~

A foreign key does not create the parent row for you. Insert the customer first, then insert the order. The foreign key checks the relationship when the child row is written or updated.

The referencing and referenced columns need compatible types, and the referenced columns must be a primary key, a suitable unique constraint, or another supported unique target. In most beginner designs, reference the parent's primary key.

## One-to-Many Relationships

A **one-to-many relationship** means one parent row can be related to several child rows, while each child row belongs to one parent.

For example:

- One customer can place many orders.
- Each order belongs to one customer.

The foreign key goes on the many side: orders contains customer_id. Do not place a list of order IDs inside one customer cell. Relational tables represent each relationship through rows and keys.

~~~sql
SELECT
    c.customer_id,
    c.full_name,
    o.order_id,
    o.ordered_at
FROM customers_key_practice AS c
LEFT JOIN orders_key_practice AS o
    ON o.customer_id = c.customer_id
ORDER BY c.customer_id, o.order_id;
~~~

The LEFT JOIN keeps customers who have not placed an order yet. A customer's order columns appear as NULL when no matching order exists.

## Many-to-Many Relationships Need a Linking Table

A **many-to-many relationship** means multiple rows in either table can be connected to multiple rows in the other.

An order can contain many products, and a product can appear in many orders. A single product_id column in orders is not enough to represent that structure. A linking table, often called a junction or bridge table, represents each order line.

~~~sql
CREATE TABLE products_key_practice (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_name TEXT NOT NULL,
    sku VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE order_items_key_practice (
    order_id BIGINT NOT NULL
        REFERENCES orders_key_practice (order_id),
    product_id BIGINT NOT NULL
        REFERENCES products_key_practice (product_id),
    quantity INTEGER NOT NULL,
    PRIMARY KEY (order_id, product_id)
);
~~~

The composite primary key (order_id, product_id) means that a product can appear at most once in a given order. It can appear in a different order because that order has a different order_id.

If a shop allows the same product to appear on separate lines in one order—for example, different discounts or delivery batches—use a separate order_item_id or include a line number in the key:

~~~sql
CREATE TABLE order_lines_key_practice (
    order_item_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id BIGINT NOT NULL
        REFERENCES orders_key_practice (order_id),
    line_number INTEGER NOT NULL,
    product_id BIGINT NOT NULL
        REFERENCES products_key_practice (product_id),
    quantity INTEGER NOT NULL,
    UNIQUE (order_id, line_number)
);
~~~

This is an example of selecting a key based on the real business rule rather than copying a pattern without thinking.

## Composite Keys

A **composite key** uses more than one column to identify a row. The linking-table key above combines order_id and product_id. Neither column alone is unique in that table, but the pair is unique.

Composite keys are useful when the combination itself identifies the relationship, such as a student's enrolment in a particular course:

~~~sql
CREATE TABLE course_enrolments (
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    enrolled_on DATE NOT NULL DEFAULT CURRENT_DATE,
    PRIMARY KEY (student_id, course_id)
);
~~~

The example assumes student_id and course_id reference real student and course tables; those references are omitted so the key idea stays clear. In a complete schema, define those parent tables and add foreign-key constraints.

## What Happens When a Parent Row Is Deleted?

Suppose a customer has existing orders and someone tries to delete that customer. The database needs a declared rule for the child rows.

Common foreign-key actions include:

| Action | Meaning | Typical use |
|---|---|---|
| NO ACTION | Reject the operation if it would leave an invalid reference | Default choice in many designs |
| RESTRICT | Reject deletion while referencing rows exist | Protect important parent records |
| CASCADE | Delete the referencing child rows too | Child rows cannot exist independently |
| SET NULL | Set child foreign-key values to NULL | Relationship is optional and child row remains |
| SET DEFAULT | Replace the child value with its default | A valid default reference exists |

For example, cascading deletion from customers to orders can erase an entire purchase history. It is not automatically a good choice simply because the SQL is shorter. Use CASCADE only when deleting the parent should genuinely delete the child data. For customer and financial history, restricting deletion or using a soft-delete/status column may be safer.

~~~sql
CREATE TABLE customer_notes_key_practice (
    note_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT REFERENCES customers_key_practice (customer_id)
        ON DELETE SET NULL,
    note_text TEXT NOT NULL
);
~~~

Here a note remains even if its customer is removed, but its customer_id becomes NULL. That is appropriate only if the note is allowed to exist without a customer. Since the foreign key is nullable, the relationship is optional.

## Build and Test a Small Relationship

Use this compact sequence to practise the rules. It creates independent tables with clear names:

~~~sql
CREATE TABLE key_demo_customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL
);

CREATE TABLE key_demo_orders (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL
        REFERENCES key_demo_customers (customer_id)
        ON DELETE RESTRICT,
    order_date DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO key_demo_customers (full_name)
VALUES ('Sara Ali'), ('Irfan Ahmad')
RETURNING customer_id, full_name;

-- Use an ID returned by the previous statement.
INSERT INTO key_demo_orders (customer_id)
VALUES (1)
RETURNING *;

SELECT
    c.full_name,
    o.order_id,
    o.order_date
FROM key_demo_customers AS c
LEFT JOIN key_demo_orders AS o
    ON o.customer_id = c.customer_id;
~~~

If the generated ID values are not 1 and 2 because the table has been used before, substitute the IDs returned by INSERT. Never rely on a generated sequence restarting at 1.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Using a person's name as a primary key | Names can repeat or change | Use a stable identifier |
| Assuming an identity column is unique by itself | Generation does not enforce the uniqueness rule | Add PRIMARY KEY or UNIQUE |
| Inserting a child row before its parent | The foreign key cannot find the referenced row | Insert parent first |
| Placing a list of IDs in one text field | Relationships are difficult to validate and query | Use a child or junction table |
| Adding a foreign key to the one side | It does not represent a one-to-many relationship correctly | Put it on the many side |
| Cascading every delete | Important history may disappear | Choose delete behaviour from the business lifecycle |
| Making every foreign key NOT NULL automatically | Some relationships may be optional | Decide whether the relationship is required |
| Forgetting the actual uniqueness rule | A product could appear twice in one order unexpectedly | Use a composite key or line identifier that matches the business rule |

## Practical Exercise

Design a simple course enrolment system:

1. Create a students table with a generated primary key and a full name.
2. Create a courses table with a generated primary key and a unique course code.
3. Create an enrolments table that links students and courses.
4. Make the pair (student_id, course_id) the primary key of enrolments.
5. Add foreign keys to the two parent tables.
6. Insert two students, two courses, and three enrolments.
7. Attempt to insert the same student-course pair twice.
8. Attempt to enrol a student ID that does not exist.
9. Explain why the database rejects the two invalid attempts.

### Answer Guidance

The enrolments table should contain both foreign keys and a composite primary key. The duplicate attempt violates the composite primary key, because the same student-course pair already exists. The nonexistent student violates the student foreign key, because a child row cannot point to a parent row that is absent. The course_code UNIQUE constraint protects the natural business code even though course_id is the chosen primary key.

## Knowledge Check

1. What makes a primary key different from an ordinary column?
2. Can a table have more than one primary key?
3. What is a candidate key?
4. Why might a surrogate key be useful?
5. Which table normally contains the foreign key in a one-to-many relationship?
6. What does a foreign-key constraint prevent?
7. Why is a junction table useful for many-to-many relationships?
8. What is a composite key?
9. What is the risk of ON DELETE CASCADE?
10. When is a nullable foreign key appropriate?

### Check Your Understanding

1. It uniquely identifies every row and cannot be NULL.
2. No. A table can have one primary key, made from one or several columns.
3. A minimal column or set of columns that could uniquely identify rows.
4. It provides a stable internal identifier even when descriptive or business values change.
5. The child or many-side table.
6. A child row from referring to a nonexistent or disallowed parent key.
7. It stores each association as a row and can hold attributes of that association.
8. A key made from two or more columns whose combination identifies a row.
9. It may delete dependent records, including history, that should have been retained.
10. When a child row is allowed to exist without a parent relationship.

## Summary

Primary keys identify rows, candidate keys are other possible unique identifiers, and foreign keys connect rows while checking that references are valid. Natural keys come from business meaning; surrogate keys are created to identify records. One-to-many relationships put the foreign key on the many side. Many-to-many relationships use a junction table. Composite keys protect uniqueness across a combination of columns. Most importantly, choose delete behaviour according to the real lifecycle of the data.

## Key Terminology

| Term | Meaning |
|---|---|
| Key | Column or column group used to identify or connect rows |
| Primary key | The chosen unique, non-null row identifier |
| Candidate key | Minimal column set that could uniquely identify a row |
| Natural key | Identifier that already has meaning outside the database |
| Surrogate key | Identifier created specifically for database identity |
| Foreign key | Rule requiring a value to match a referenced key |
| Parent table | Table whose key is referenced |
| Child table | Table that contains the foreign key |
| Referential integrity | Protection that keeps references valid |
| Composite key | Key made from more than one column |
| Junction table | Table that represents a many-to-many relationship |
| One-to-many | One parent row can be linked to several child rows |
| Many-to-many | Rows in each table can relate to multiple rows in the other |
| CASCADE | Foreign-key action that propagates a parent delete or update to child rows |
| RESTRICT | Foreign-key action that prevents a parent operation while references exist |

## Further Reading

- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: Identity Columns](https://www.postgresql.org/docs/current/ddl-identity-columns.html)
- [PostgreSQL Documentation: CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html)
