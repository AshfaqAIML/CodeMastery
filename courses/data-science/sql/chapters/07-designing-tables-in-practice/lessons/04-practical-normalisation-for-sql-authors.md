---
lesson_id: SQL-CH07-L04
title: "Practical Normalisation for SQL Authors"
chapter_id: SQL-CH07
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 4
tags: "sql,postgresql,normalization,1nf,2nf,3nf,relational-design"
---

# Practical Normalisation for SQL Authors

## Why This Lesson Matters

Imagine a spreadsheet where every order row repeats the customer's name, phone number, product name, and current product price. When a customer changes their phone number, you must find every old order row and update it. Miss one row and the database now contains two phone numbers for the same customer. If a product name changes, the same problem appears again.

**Normalisation** is the process of organising related data into tables so each fact is stored in the right place and unnecessary duplication is reduced. Think of a well-organised filing cabinet: customer details belong in the customer folder, product details belong in the product folder, and each order records which customer placed it. You do not rewrite every customer's address on every receipt just to remember who bought something.

Normalisation is not about splitting everything into the maximum possible number of tables. It is about choosing a sensible level of organisation, with clear relationships and a row meaning that can be explained in one sentence.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain table grain and why it should be decided before columns are added.
- Recognise repeating groups and non-atomic values in a messy table.
- Explain the practical ideas behind First, Second, and Third Normal Forms.
- Split customer, order, product, and order-line facts into related tables.
- Identify when a repeated value is an intentional historical snapshot.
- Avoid both unnecessary duplication and excessive table splitting.

## Prerequisites

You should understand data types, primary keys, foreign keys, and constraints from the previous three lessons. You should also be comfortable with SELECT and JOIN.

## Start with the Grain: What Does One Row Mean?

The **grain** of a table is the precise meaning of one row. Before creating a table, finish this sentence:

> One row in this table represents ...

Examples:

- One row in customers represents one customer.
- One row in products represents one product.
- One row in orders represents one order header.
- One row in order_items represents one product line within one order.

When the grain is unclear, columns begin to represent different things in the same row. That is a warning sign.

Consider this poorly designed order spreadsheet:

| order_no | customer_name | customer_phone | product_1 | qty_1 | product_2 | qty_2 |
|---|---|---|---|---:|---|---:|
| 501 | Sara Ali | 0194-111111 | Notebook | 2 | Pen | 3 |
| 502 | Sara Ali | 0194-111111 | Marker | 1 | NULL | NULL |

The table has several problems. The number of product columns is fixed. What happens when an order contains five products? The customer details repeat on every order. Product names and order information are mixed together. Querying all products sold becomes awkward because the first product is stored in one column and the second in another.

A relational design stores repeating facts as rows in a separate table rather than inventing more numbered columns.

## First Normal Form: Store One Value per Cell

**First Normal Form (1NF)** is the basic rule that a table's columns contain values at the intended level of detail rather than lists or repeating groups packed into one cell.

A field such as product_list = 'Notebook, Pen, Marker' is difficult to filter and join reliably. A field such as phone_numbers = '0194-111111, 0194-222222' creates similar problems. The database cannot treat each item as a separate value without repeatedly parsing text.

A better order-line table has one row per product line:

| order_no | customer_name | product_name | quantity |
|---|---|---|---:|
| 501 | Sara Ali | Notebook | 2 |
| 501 | Sara Ali | Pen | 3 |
| 502 | Sara Ali | Marker | 1 |

Now a query can group by product or order naturally. This table is a useful step, but it repeats customer and product facts. 1NF alone does not solve every duplication problem.

## The Three Practical Normal Forms

The next two forms explain why some columns belong in separate tables.

### Second Normal Form: Depend on the Whole Key

**Second Normal Form (2NF)** matters when a table has a composite key. Every non-key column should depend on the whole key, not merely one part of it.

In the order-line example, suppose the key is (order_no, product_id). The customer name depends on order_no, because an order has one customer. The product name depends on product_id, because a product has one name in the product catalogue. Neither depends on the full pair. Those facts belong in their own tables.

The order-line table should focus on facts about the particular line, such as quantity and the sale price for that line.

For a simple single-column primary key, a partial dependency on part of a composite key cannot occur. Other design problems may still exist.

### Third Normal Form: Keep Facts with the Thing They Describe

**Third Normal Form (3NF)** aims to keep non-key facts dependent on the key, the whole key, and nothing but the key. In practical terms, do not store a fact in a table when it really describes another entity and can be reached through that entity.

Imagine an employee table that stores employee_id, employee_name, department_id, and department_name. The department name depends on department_id, not directly on employee_id. If the department is renamed, every employee row may need an update. Store department details once in a departments table and let employees refer to the department.

Normal forms have precise formal definitions. The rules above are practical beginner-level explanations, not a replacement for the formal theory. They are enough to recognise many common design mistakes in everyday application schemas.

## A Better Order System

For a small shop, start with four tables:

- customers: one row per customer.
- products: one row per product in the catalogue.
- orders: one row per order header.
- order_items: one row per product line inside an order.

The order_items table resolves the many-to-many relationship between orders and products. The diagram shows the key links:

![A normalised shop order schema with customers, orders, products, and order items connected by primary and foreign keys.](../assets/normalised-order-schema.svg)

Create the tables in parent-first order so the foreign keys can reference existing tables:

~~~sql
CREATE TABLE normalised_customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone_number TEXT
);

CREATE TABLE normalised_products (
    product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sku VARCHAR(20) NOT NULL UNIQUE,
    product_name TEXT NOT NULL,
    current_unit_price NUMERIC(10, 2) NOT NULL
        CHECK (current_unit_price >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE normalised_orders (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL
        REFERENCES normalised_customers (customer_id)
        ON DELETE RESTRICT,
    ordered_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE normalised_order_items (
    order_id BIGINT NOT NULL
        REFERENCES normalised_orders (order_id)
        ON DELETE CASCADE,
    line_number INTEGER NOT NULL,
    product_id BIGINT NOT NULL
        REFERENCES normalised_products (product_id)
        ON DELETE RESTRICT,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price_at_sale NUMERIC(10, 2) NOT NULL
        CHECK (unit_price_at_sale >= 0),
    PRIMARY KEY (order_id, line_number)
);
~~~

The primary key of normalised_order_items is (order_id, line_number). An order can therefore contain multiple lines, and the same product may appear on more than one line if the business needs that. Each line refers to a product and records the quantity and sale price.

The CASCADE action from orders to order_items means deleting an order deletes its dependent lines. This is suitable for a practice schema where lines have no independent life, but a real business may need to retain financial history and use a status or cancellation record instead. The example deliberately uses RESTRICT for customer and product references to avoid accidental loss of parent records.

## Add a Small, Reproducible Example

Insert a customer and two products:

~~~sql
INSERT INTO normalised_customers (full_name, phone_number)
VALUES ('Sara Ali', '0194-111111')
RETURNING customer_id;

INSERT INTO normalised_products (sku, product_name, current_unit_price)
VALUES
    ('NOTE-501', 'Notebook', 49.95),
    ('PEN-502', 'Blue Pen', 12.50)
RETURNING product_id, sku, product_name, current_unit_price;
~~~

Use the IDs returned by your database in the next statements. The values below assume customer_id = 1 and product IDs 1 and 2 in a fresh practice database:

~~~sql
INSERT INTO normalised_orders (customer_id)
VALUES (1)
RETURNING order_id;
~~~

Assume the returned order_id is 1, then add two lines:

~~~sql
INSERT INTO normalised_order_items
    (order_id, line_number, product_id, quantity, unit_price_at_sale)
VALUES
    (1, 1, 1, 2, 49.95),
    (1, 2, 2, 3, 12.50);
~~~

The database now stores the customer once, each product once, the order header once, and one row for each product line.

## Read the Data with JOINs

Normalisation does not mean that you must show users four separate tables. JOIN combines the related rows when a report needs a complete view.

~~~sql
SELECT
    o.order_id,
    o.ordered_at,
    c.full_name,
    p.sku,
    p.product_name,
    oi.quantity,
    oi.unit_price_at_sale,
    oi.quantity * oi.unit_price_at_sale AS line_total
FROM normalised_orders AS o
JOIN normalised_customers AS c
    ON c.customer_id = o.customer_id
JOIN normalised_order_items AS oi
    ON oi.order_id = o.order_id
JOIN normalised_products AS p
    ON p.product_id = oi.product_id
ORDER BY o.order_id, oi.line_number;
~~~

To calculate order totals, aggregate the line totals:

~~~sql
SELECT
    o.order_id,
    c.full_name,
    SUM(oi.quantity * oi.unit_price_at_sale) AS order_total
FROM normalised_orders AS o
JOIN normalised_customers AS c
    ON c.customer_id = o.customer_id
JOIN normalised_order_items AS oi
    ON oi.order_id = o.order_id
GROUP BY o.order_id, c.full_name
ORDER BY o.order_id;
~~~

The order total is calculated from the lines. This avoids storing a second copy of a value that can be derived from existing data. If a business has a valid reason to store a posted invoice total or a tax/discount snapshot, that is a deliberate design decision that needs a clear update and reconciliation policy.

## One Important Exception: Historical Facts

Notice that order_items stores unit_price_at_sale even though products already has current_unit_price. Is that a normalisation mistake?

Not necessarily. The two columns answer different questions:

- current_unit_price: What is the product's price now?
- unit_price_at_sale: What price did the customer agree to pay for this order line?

Suppose a notebook costs 49.95 in April and 55.00 in June. An April receipt must continue to show 49.95. If the order line joined to the product's current price, the old receipt would silently change when the catalogue price changes.

The repeated numeric value is an intentional historical snapshot. It records a fact about the sale, not merely a copy of the current catalogue value. The table should make that meaning clear through the column name.

The same reasoning may apply to shipping addresses, tax rates, discounts, and item descriptions on invoices. Store a snapshot when the business needs to preserve what was true at the time of the transaction. Document why it exists and how it is maintained.

## When Not to Split Further

A design can be over-normalised for its actual needs. Do not create a separate table for every word or every attribute just because a table could be smaller.

For example, a product table with a simple category label may be perfectly adequate when categories are fixed and have no additional attributes. A separate categories table becomes useful when categories need their own description, status, hierarchy, permissions, or other relationships—or when the business wants a controlled list referenced by many products.

Use a separate table when the information has its own identity, is shared by multiple records, changes independently, or participates in relationships. Keep a column in the current table when the value is a simple attribute of that row and there is no meaningful independent entity to manage.

A useful design review asks:
- What does one row represent?
- What identifies that row?
- Which facts describe that entity?
- Which facts belong to another entity?
- Which values repeat because they are shared facts?
- Which repeated values are intentional historical snapshots?
- Which joins will normal application queries need?

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Adding product_1, product_2, product_3 columns | The number of products is capped and queries become awkward | Store one order line per row |
| Putting comma-separated lists in a cell | Values cannot be constrained or joined cleanly | Model repeated values as rows |
| Repeating customer details on every order line | Changes must be repeated and may become inconsistent | Store customer facts in customers |
| Repeating product catalogue details in every order | Product updates create anomalies | Store current product facts in products |
| Forgetting the grain | One row may describe multiple different things | Write the one-row sentence before designing |
| Assuming every repeated value is wrong | Historical values may need to be preserved | Distinguish current facts from transaction snapshots |
| Splitting every attribute into its own table | Queries become needlessly complicated | Split only when an entity or rule justifies it |
| Storing a calculated total without a policy | Stored totals can disagree with their source lines | Calculate it or define snapshot/reconciliation rules |

## Practical Exercise

A messy sales spreadsheet contains:

- Order number and order date.
- Customer name and phone number.
- Product SKU and product name.
- Product category name.
- Quantity sold.
- Unit price charged at the time of sale.

Redesign it as a normalised schema. State the grain of each table, choose primary keys, and add foreign keys. Then answer:

1. Which fields describe a customer?
2. Which fields describe a product?
3. Which fields describe an order?
4. Which fields describe an individual order line?
5. Why should the historical unit price remain on the order line?
6. How would you query a complete sales report without storing every detail in one table?

### Answer Guidance

A reasonable design contains customers, products, product_categories (when categories have their own managed identity or attributes), orders, and order_items. The grain is one customer, one product, one category, one order header, and one order line respectively. The order_items row contains order_id and product_id (or a line identifier), quantity, and unit_price_at_sale. The historical unit price remains because it records the agreed sale price, which may differ from today's catalogue price. Use JOINs to produce the report.

There can be more than one valid schema. Explain the business assumptions behind optional category tables, key selection, and deletion behaviour instead of treating one diagram as universally correct.

## Knowledge Check

1. What does table grain mean?
2. What is the main 1NF warning sign in a spreadsheet?
3. What problem does 2NF address when a table has a composite key?
4. What is the practical idea behind 3NF?
5. Why are customers and products stored separately from orders?
6. What is the grain of an order_items table?
7. Why might a sale price be stored on an order line even when the product has a current price?
8. Does normalisation mean every repeated value must be removed?
9. How do JOINs help after tables are normalised?
10. What question should be answered before a table is designed?

### Check Your Understanding

1. The precise meaning of one row in a table.
2. Lists or repeating groups stored inside cells or spread across numbered columns.
3. It addresses non-key facts that depend on only part of a composite key.
4. Keep non-key facts with the entity they describe rather than depending on another non-key fact.
5. Those facts describe independent entities and can change separately.
6. One product line within one order.
7. It preserves the historical price charged at the time of sale.
8. No. Some repeated values are deliberate historical snapshots or justified design choices.
9. JOINs reconstruct a useful combined view from related tables.
10. "One row in this table represents what?"

## Summary

Normalisation organises facts around clear entities and relationships. Start by defining table grain. First Normal Form discourages lists and repeating groups in cells. Second Normal Form prevents non-key facts from depending on only part of a composite key. Third Normal Form keeps facts with the entity they describe. A practical shop schema separates customers, products, orders, and order lines, then uses JOINs when a combined report is needed. Preserve intentional historical snapshots—such as the price charged at sale—and avoid splitting tables without a real design reason.

## Key Terminology

| Term | Meaning |
|---|---|
| Normalisation | Organising data into related tables to reduce avoidable duplication and anomalies |
| Grain | The exact meaning of one row in a table |
| Repeating group | Repeated columns or a list-like cell used to store multiple values |
| First Normal Form (1NF) | Basic organisation that avoids repeating groups and list-packed cells |
| Second Normal Form (2NF) | Rule addressing partial dependency on part of a composite candidate key |
| Third Normal Form (3NF) | Rule that removes inappropriate dependency of non-key facts on other non-key facts |
| Partial dependency | A non-key fact depends on only part of a composite key |
| Transitive dependency | A non-key fact depends on another non-key fact rather than directly on a key |
| Anomaly | An insert, update, or delete problem caused by avoidable duplication |
| Junction table | Table that stores relationships between two other tables |
| Historical snapshot | Value intentionally stored to preserve what was true at a past event |
| Denormalisation | Deliberately introducing some duplication to meet a measured operational need |

## Further Reading

- [PostgreSQL Documentation: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL Documentation: Table Expressions and Joins](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- Bill Karwin, *SQL Antipatterns: Avoiding the Pitfalls of Database Programming*.
- Ramez Elmasri and Shamkant B. Navathe, *Fundamentals of Database Systems* — relational design and normal forms.
