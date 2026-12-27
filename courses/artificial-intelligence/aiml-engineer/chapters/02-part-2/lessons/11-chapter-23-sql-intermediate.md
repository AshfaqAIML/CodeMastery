---
lesson_id: AIML-ENGINEER-CH02-L11
title: "SQL Intermediate"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 30
order: 11
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-23-sql-intermediate"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# SQL Intermediate

### Learning Objectives

By the end of this chapter you will be able to:

- Use all aggregate functions confidently with GROUP BY and HAVING

- Write every type of JOIN and know exactly when to use each

- Build subqueries — scalar, correlated, and inline views

- Combine result sets using UNION, INTERSECT, and EXCEPT

- Apply intermediate SQL patterns used daily in AI/ML data workflows

- Solve the join and aggregation questions that appear in every technical interview

### Introduction

Intermediate SQL is where the real power of relational databases becomes visible. Basic SELECT queries retrieve data. Intermediate SQL transforms, combines, and summarizes it — turning raw tables into insights, training datasets, and business metrics.

Every data-intensive interview at a tech company tests this material. Joins, aggregations, and subqueries are not optional knowledge for an AI/ML engineer. They are the difference between waiting for a data engineer to hand you a file and pulling exactly the dataset you need in thirty seconds.

This chapter covers the full intermediate SQL toolkit with real examples drawn from data scenarios you will actually encounter in AI/ML work.

### Aggregate Functions

Aggregate functions collapse multiple rows into a single summary value. They are the foundation of every analytics query.

### The Core Aggregate Functions

```py
-- COUNT — number of rows
SELECT COUNT(*) AS total_customers FROM customers;
-- COUNT(*) counts all rows including NULLs

SELECT COUNT(age) AS customers_with_age FROM customers;
-- COUNT(col) counts only non-NULL values in that column

SELECT COUNT(DISTINCT city) AS unique_cities FROM customers;
-- COUNT(DISTINCT col) counts unique non-NULL values
 -- SUM — total of numeric values
SELECT SUM(amount) AS total_revenue FROM orders;

-- SUM with condition (conditional aggregation)
SELECT
    SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) AS completed_revenue,
    SUM(CASE WHEN status = 'pending'   THEN amount ELSE 0 END) AS pending_revenue,
    SUM(CASE WHEN status = 'cancelled' THEN amount ELSE 0 END) AS cancelled_revenue
FROM orders;
 -- AVG — arithmetic mean (ignores NULLs)
SELECT AVG(amount) AS avg_order_value FROM orders;

SELECT AVG(age) AS avg_age FROM customers;
-- NULLs in age are ignored — AVG is over non-NULL rows only
 -- MIN and MAX
SELECT
    MIN(amount) AS smallest_order,
    MAX(amount) AS largest_order,
    MAX(amount) - MIN(amount) AS order_range
FROM orders;

SELECT
    MIN(signup_date) AS earliest_signup,
    MAX(signup_date) AS latest_signup
FROM customers;
```

### Aggregate Functions and NULLs

Understanding how aggregates handle NULL is critical:

```py
SELECT
    COUNT(*)    AS total_rows,        -- 10: counts all rows
    COUNT(age)  AS non_null_age,      -- 9: skips the NULL age
    COUNT(city) AS non_null_city,     -- 9: skips the NULL city
    AVG(age)    AS avg_age,           -- Computed over 9 rows, ignores NULL
    SUM(age)    AS sum_age            -- Sums 9 values, treats NULL as absent
FROM customers;
```

The rule: all aggregate functions except COUNT(*) ignore NULL values. This is usually correct behavior but can produce misleading results — always verify your NULL handling matches your intent.

### GROUP BY

GROUP BY partitions rows into groups based on one or more columns, then applies aggregate functions to each group independently.

```py
-- Count customers per city
SELECT
    city,
    COUNT(*) AS customer_count
FROM customers
GROUP BY city
ORDER BY customer_count DESC;
 -- Total and average order amount by status
SELECT
    status,
    COUNT(*)            AS order_count,
    SUM(amount)         AS total_amount,
    ROUND(AVG(amount), 2) AS avg_amount,
    MIN(amount)         AS min_amount,
    MAX(amount)         AS max_amount
FROM orders
GROUP BY status
ORDER BY total_amount DESC;
 -- Group by multiple columns
SELECT
    city,
    plan_type,
    COUNT(*) AS count
FROM customers
WHERE city IS NOT NULL
  AND plan_type IS NOT NULL
GROUP BY city, plan_type
ORDER BY city, count DESC;
```

### The GROUP BY Rule

Every column in SELECT must either:

- Appear in the GROUP BY clause, or

- Be inside an aggregate function

```py
-- WRONG — name is not in GROUP BY and not aggregated
SELECT city, name, COUNT(*)
FROM customers
GROUP BY city;   -- ERROR in most databases

-- CORRECT
SELECT city, COUNT(*) AS count
FROM customers
GROUP BY city;

-- CORRECT — name inside aggregate
SELECT city, COUNT(*), MAX(name) AS sample_name
FROM customers
GROUP BY city;
```

### Grouping with NULLs

GROUP BY treats all NULL values as a single group:

SELECT
    COALESCE(city, '[No City]') AS city,
    COUNT(*) AS count
FROM customers
GROUP BY city
ORDER BY count DESC;
-- NULL city customers appear as one group

### HAVING — Filtering Groups

HAVING filters groups after GROUP BY has been applied. It is the WHERE clause for groups.

```py
-- Cities with more than 1 customer
SELECT
    city,
    COUNT(*) AS customer_count
FROM customers
WHERE city IS NOT NULL
GROUP BY city
HAVING COUNT(*) > 1
ORDER BY customer_count DESC;
 -- Plan types with average customer age above 30
SELECT
    plan_type,
    COUNT(*)          AS count,
    ROUND(AVG(age),1) AS avg_age
FROM customers
WHERE age IS NOT NULL
GROUP BY plan_type
HAVING AVG(age) > 30
ORDER BY avg_age DESC;
 -- Customers with more than one order (multi-order buyers)
SELECT
    customer_id,
    COUNT(*)   AS order_count,
    SUM(amount) AS total_spent
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 1
ORDER BY total_spent DESC;
```

### WHERE vs HAVING Side by Side

```py
-- WHERE filters BEFORE grouping — reduces the rows being grouped
-- HAVING filters AFTER grouping — reduces the groups in the output

-- "Among completed orders, which customers spent over 3000 total?"
SELECT
    customer_id,
    SUM(amount) AS total_spent
FROM orders
WHERE status = 'completed'        -- Filter rows first (only completed orders)
GROUP BY customer_id
HAVING SUM(amount) > 3000         -- Then filter groups (only big spenders)
ORDER BY total_spent DESC;
 -- Common mistake: putting aggregate conditions in WHERE
-- WRONG
SELECT customer_id, SUM(amount)
FROM orders
WHERE SUM(amount) > 3000     -- ERROR: aggregate in WHERE
GROUP BY customer_id;

-- CORRECT
SELECT customer_id, SUM(amount) AS total
FROM orders
GROUP BY customer_id
HAVING SUM(amount) > 3000;
```

### JOINs

A JOIN combines rows from two or more tables based on a related column — usually a primary key and a foreign key relationship.

### Visual Overview of JOIN Types### INNER JOIN

Returns only rows where the join condition matches in both tables. Non-matching rows from either table are excluded.

```py
-- Customers and their orders (only customers who have ordered)
SELECT
    c.name,
    c.city,
    o.order_id,
    o.amount,
    o.status,
    o.order_date
FROM customers AS c
INNER JOIN orders AS o
    ON c.customer_id = o.customer_id
ORDER BY c.name, o.order_date;
 -- Table aliases (c and o) make queries readable
-- ON specifies the join condition — usually a primary/foreign key match
-- Multiple joins can be chained:

SELECT
    c.name,
    o.product_name,
    o.amount,
    p.category,
    p.price AS list_price
FROM customers AS c
INNER JOIN orders AS o
    ON c.customer_id = o.customer_id
INNER JOIN products AS p
    ON o.product_name = p.product_name
WHERE o.status = 'completed'
ORDER BY o.amount DESC;
 -- Aggregation with JOIN
-- Total spent per customer (only customers who have orders)
SELECT
    c.name,
    c.city,
    c.plan_type,
    COUNT(o.order_id)    AS order_count,
    SUM(o.amount)        AS total_spent,
    ROUND(AVG(o.amount), 2) AS avg_order_value
FROM customers AS c
INNER JOIN orders AS o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name, c.city, c.plan_type
ORDER BY total_spent DESC;
```

### LEFT JOIN

Returns all rows from the left table. For rows in the left table with no match in the right table, the right-side columns are filled with NULL.

```py
-- ALL customers and their orders (including customers with no orders)
SELECT
    c.name,
    c.city,
    o.order_id,
    o.amount,
    o.status
FROM customers AS c
LEFT JOIN orders AS o
    ON c.customer_id = o.customer_id
ORDER BY c.name;
-- Customers with no orders appear with NULL in all order columns
 -- Find customers who have NEVER placed an order
-- Classic pattern: LEFT JOIN + IS NULL on the right table's key
SELECT
    c.customer_id,
    c.name,
    c.city,
    c.plan_type
FROM customers AS c
LEFT JOIN orders AS o
    ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;
-- o.order_id is NULL only when no matching order exists
 -- Count orders per customer including zero-order customers
SELECT
    c.name,
    c.city,
    COUNT(o.order_id) AS order_count,   -- COUNT(col) ignores NULLs → shows 0
    COALESCE(SUM(o.amount), 0) AS total_spent
FROM customers AS c
LEFT JOIN orders AS o
    ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name, c.city
ORDER BY total_spent DESC;
```

### RIGHT JOIN

Returns all rows from the right table. For rows in the right table with no match in the left table, left-side columns are NULL. In practice, most engineers rewrite RIGHT JOINs as LEFT JOINs by swapping table order — it is easier to reason about.

```py
-- All orders and their customer details
-- (RIGHT JOIN orders means all orders appear even without a matching customer)
SELECT
    c.name,
    o.order_id,
    o.amount,
    o.status
FROM customers AS c
RIGHT JOIN orders AS o
    ON c.customer_id = o.customer_id;

-- Equivalent LEFT JOIN (swap table order):
SELECT
    c.name,
    o.order_id,
    o.amount,
    o.status
FROM orders AS o
LEFT JOIN customers AS c
    ON c.customer_id = o.customer_id;
```

### FULL OUTER JOIN

Returns all rows from both tables. Where there is no match, NULLs fill the missing side. Note: SQLite does not support FULL OUTER JOIN natively — it is emulated with UNION.

```py
-- PostgreSQL / SQL Server syntax
SELECT
    c.customer_id,
    c.name,
    o.order_id,
    o.amount
FROM customers AS c
FULL OUTER JOIN orders AS o
    ON c.customer_id = o.customer_id;

-- SQLite equivalent (LEFT JOIN UNION RIGHT-side-only):
SELECT c.customer_id, c.name, o.order_id, o.amount
FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id
UNION
SELECT c.customer_id, c.name, o.order_id, o.amount
FROM orders o LEFT JOIN customers c ON c.customer_id = o.customer_id
WHERE c.customer_id IS NULL;
```

### CROSS JOIN

Returns the Cartesian product — every row from the left table paired with every row from the right table. N × M rows total.

```py
-- Generate all possible customer-product combinations
-- Useful for recommendation system candidate generation
SELECT
    c.customer_id,
    c.name,
    p.product_name,
    p.category,
    p.price
FROM customers AS c
CROSS JOIN products AS p
ORDER BY c.customer_id, p.price;
-- 10 customers × 10 products = 100 rows
 -- Practical use: generate a date × category grid for reporting
-- even when some combinations have no data
SELECT dates.report_date, cats.category
FROM (SELECT DISTINCT order_date AS report_date FROM orders) AS dates
CROSS JOIN (SELECT DISTINCT category FROM products) AS cats
ORDER BY dates.report_date, cats.category;
```

### SELF JOIN

A table joined to itself. Used when rows within the same table have a relationship to each other.

```py
-- Find pairs of customers from the same city
SELECT
    a.name AS customer_1,
    b.name AS customer_2,
    a.city
FROM customers AS a
INNER JOIN customers AS b
    ON a.city = b.city
    AND a.customer_id < b.customer_id  -- Avoid duplicates and self-pairs
ORDER BY a.city, a.name;
 -- Practical ML use: find similar customers
-- (customers with same plan type and city — candidate pairs for collaborative filtering)
SELECT
    a.customer_id AS customer_a,
    b.customer_id AS customer_b,
    a.city,
    a.plan_type
FROM customers AS a
INNER JOIN customers AS b
    ON a.city = b.city
    AND a.plan_type = b.plan_type
    AND a.customer_id < b.customer_id
ORDER BY a.city, a.plan_type;
```

### Subqueries

A subquery is a query nested inside another query. It can appear in SELECT, FROM, or WHERE clauses.

### Scalar Subquery

Returns exactly one row and one column. Can be used anywhere a single value is expected.

```py
-- Show each order's amount and how it compares to the overall average
SELECT
    order_id,
    customer_id,
    amount,
    (SELECT AVG(amount) FROM orders) AS overall_avg,
    amount - (SELECT AVG(amount) FROM orders) AS diff_from_avg,
    CASE
        WHEN amount > (SELECT AVG(amount) FROM orders) THEN 'Above average'
        ELSE 'Below average'
    END AS classification
FROM orders
ORDER BY amount DESC;
 -- Find customers older than the average customer age
SELECT name, age, city
FROM customers
WHERE age > (SELECT AVG(age) FROM customers WHERE age IS NOT NULL)
ORDER BY age DESC;
```

### Subquery in FROM (Inline View / Derived Table)

A subquery in the FROM clause creates a temporary table for the outer query.

```py
-- Average revenue per city (requires two levels of aggregation)
-- Step 1 (inner): total revenue per customer
-- Step 2 (outer): average of those totals per city

SELECT
    city,
    ROUND(AVG(customer_total), 2) AS avg_customer_revenue,
    COUNT(*) AS customer_count
FROM (
    SELECT
        c.customer_id,
        c.city,
        COALESCE(SUM(o.amount), 0) AS customer_total
    FROM customers AS c
    LEFT JOIN orders AS o
        ON c.customer_id = o.customer_id
    WHERE c.city IS NOT NULL
    GROUP BY c.customer_id, c.city
) AS customer_revenue
GROUP BY city
ORDER BY avg_customer_revenue DESC;
 -- Classify customers by spend tier, then count each tier
SELECT
    spend_tier,
    COUNT(*) AS customer_count
FROM (
    SELECT
        c.customer_id,
        SUM(o.amount) AS total_spent,
        CASE
            WHEN SUM(o.amount) >= 10000 THEN 'High Value'
            WHEN SUM(o.amount) >= 3000  THEN 'Medium Value'
            WHEN SUM(o.amount) > 0      THEN 'Low Value'
            ELSE 'No Orders'
        END AS spend_tier
    FROM customers AS c
    LEFT JOIN orders AS o
        ON c.customer_id = o.customer_id
    GROUP BY c.customer_id
) AS classified
GROUP BY spend_tier
ORDER BY customer_count DESC;
```

### Subquery in WHERE

```py
-- Find customers who have placed at least one completed order
SELECT name, city, plan_type
FROM customers
WHERE customer_id IN (
    SELECT DISTINCT customer_id
    FROM orders
    WHERE status = 'completed'
)
ORDER BY name;
 -- Find customers who have NEVER placed a completed order
SELECT name, city, plan_type
FROM customers
WHERE customer_id NOT IN (
    SELECT DISTINCT customer_id
    FROM orders
    WHERE status = 'completed'
        AND customer_id IS NOT NULL  -- Critical: NOT IN fails with NULLs
)
ORDER BY name;
 -- Products that have been ordered
SELECT product_name, category, price
FROM products
WHERE product_name IN (
    SELECT DISTINCT product_name FROM orders
)
ORDER BY price DESC;
```

### Correlated Subquery

A correlated subquery references a column from the outer query. It executes once per row of the outer query — powerful but can be slow on large tables.

```py
-- For each customer, show their highest order amount
SELECT
    c.name,
    c.city,
    (
        SELECT MAX(o.amount)
        FROM orders AS o
        WHERE o.customer_id = c.customer_id  -- References outer query's c
    ) AS max_order_amount
FROM customers AS c
ORDER BY max_order_amount DESC NULLS LAST;
 -- Find orders that are above the average for that specific customer
-- (not the global average, but each customer's personal average)
SELECT
    o.order_id,
    o.customer_id,
    o.amount,
    o.product_name
FROM orders AS o
WHERE o.amount > (
    SELECT AVG(o2.amount)
    FROM orders AS o2
    WHERE o2.customer_id = o.customer_id  -- Per-customer average
)
ORDER BY o.customer_id, o.amount DESC;
```

### EXISTS and NOT EXISTS

EXISTS checks whether a subquery returns any rows. It stops as soon as the first matching row is found — often faster than IN for large tables.

-- Customers who have placed at least one order (using EXISTS)
SELECT name, city
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
)
ORDER BY name;
 -- Customers who have no orders at all (using NOT EXISTS)
SELECT name, city, plan_type
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.customer_id
)
ORDER BY name;
 -- EXISTS is safer than NOT IN when subquery might return NULLs
-- These two are equivalent in behavior when no NULLs are present,
-- but NOT EXISTS is always safe:

-- Potentially dangerous (if customer_id can be NULL in orders):
WHERE customer_id NOT IN (SELECT customer_id FROM orders)

-- Always safe:
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)

### UNION, INTERSECT, EXCEPT

These set operators combine the results of two or more SELECT statements.

### Rules for Set Operators

- Both SELECT statements must return the same number of columns

- Corresponding columns must have compatible data types

- Column names come from the first SELECT

### UNION — Combine and Deduplicate

-- All cities where customers live OR where orders were shipped
-- (hypothetical — here combining premium and high-spend customers)

-- Premium plan customers
SELECT customer_id, name, 'premium_plan' AS source
FROM customers
WHERE plan_type = 'premium'

UNION

-- High-spend customers (any plan)
SELECT c.customer_id, c.name, 'high_spender' AS source
FROM customers AS c
INNER JOIN orders AS o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name
HAVING SUM(o.amount) > 5000;
-- UNION removes duplicates — a customer who is both premium AND high-spend
-- appears only once

### UNION ALL — Combine Without Deduplication

```py
-- Combine completed and pending orders into one result set
-- Use UNION ALL when you want all rows including duplicates
-- (and it's faster than UNION since no deduplication step)

SELECT order_id, amount, status, order_date, 'recent' AS batch
FROM orders
WHERE order_date >= '2026-02-01'

UNION ALL

SELECT order_id, amount, status, order_date, 'older' AS batch
FROM orders
WHERE order_date < '2026-02-01'

ORDER BY order_date DESC;
```

### INTERSECT — Common Rows

```py
-- Customers who are both premium AND have placed completed orders
SELECT customer_id FROM customers WHERE plan_type = 'premium'
INTERSECT
SELECT DISTINCT customer_id FROM orders WHERE status = 'completed';
```

### EXCEPT — Rows in First Set Not in Second

```py
-- Premium customers who have NOT placed any completed order
SELECT customer_id FROM customers WHERE plan_type = 'premium'
EXCEPT
SELECT DISTINCT customer_id FROM orders WHERE status = 'completed';
```

### Putting It All Together — Real ML Query Patterns

### Pattern 1: Building a Feature Table for ML

```py
-- Assemble a customer feature table for churn prediction
-- Combines: customer attributes + order behavior + recency
SELECT
    c.customer_id,
    c.age,
    COALESCE(c.city, 'Unknown')      AS city,
    COALESCE(c.plan_type, 'basic')   AS plan_type,
    COUNT(o.order_id)                AS total_orders,
    COALESCE(SUM(o.amount), 0)       AS total_spent,
    COALESCE(AVG(o.amount), 0)       AS avg_order_value,
    COALESCE(MAX(o.amount), 0)       AS max_order_value,
    SUM(CASE WHEN o.status = 'completed' THEN 1 ELSE 0 END) AS completed_orders,
    SUM(CASE WHEN o.status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_orders,
    MAX(o.order_date)                AS last_order_date
FROM customers AS c
LEFT JOIN orders AS o
    ON c.customer_id = o.customer_id
WHERE c.age IS NOT NULL
GROUP BY
    c.customer_id, c.age, c.city, c.plan_type
ORDER BY c.customer_id;
```

### Pattern 2: Class Distribution Check

```py
-- Check label distribution before training — critical for imbalance detection
SELECT
    churn_label,
    COUNT(*) AS count,
    ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS percentage
FROM training_data
GROUP BY churn_label;
```

### Pattern 3: Identifying Data Quality Issues with JOIN

```py
-- Find orphaned orders (orders with no matching customer)
SELECT o.order_id, o.customer_id, o.amount
FROM orders AS o
LEFT JOIN customers AS c
    ON o.customer_id = c.customer_id
WHERE c.customer_id IS NULL;
```

### Common Mistakes

### Forgetting GROUP BY Includes All Non-Aggregated SELECT Columns

```py
-- WRONG
SELECT city, plan_type, COUNT(*)
FROM customers
GROUP BY city;  -- Missing plan_type → error in strict SQL databases

-- CORRECT
SELECT city, plan_type, COUNT(*)
FROM customers
GROUP BY city, plan_type;
```

### Using WHERE Instead of HAVING for Aggregate Conditions

```py
-- WRONG
SELECT customer_id, COUNT(*) AS orders
FROM orders
WHERE COUNT(*) > 2           -- ERROR: aggregate in WHERE
GROUP BY customer_id;

-- CORRECT
SELECT customer_id, COUNT(*) AS orders
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 2;
```

### COUNT(*) vs COUNT(column) Confusion

```py
-- COUNT(*) — counts all rows including NULLs
-- COUNT(col) — counts only non-NULL values in that column
-- These give different results when the column has NULLs!

SELECT
    COUNT(*)   AS all_rows,         -- 10
    COUNT(age) AS rows_with_age,    -- 9 (one NULL age)
    COUNT(city) AS rows_with_city   -- 9 (one NULL city)
FROM customers;
```

### NOT IN With Possible NULLs

```py
-- WRONG — returns 0 rows if subquery contains any NULLs
SELECT * FROM customers
WHERE customer_id NOT IN (
    SELECT customer_id FROM orders  -- If any customer_id is NULL here → disaster
);

-- CORRECT — filter NULLs out of the subquery
SELECT * FROM customers
WHERE customer_id NOT IN (
    SELECT customer_id FROM orders WHERE customer_id IS NOT NULL
);

-- SAFEST — use NOT EXISTS instead
SELECT * FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id
);
```

### Joining on the Wrong Column

```py
-- WRONG — joining on name instead of the unique key
SELECT c.name, o.amount
FROM customers c
JOIN orders o ON c.name = o.product_name;  -- Accidental cross-join!

-- CORRECT — always join on the primary/foreign key
SELECT c.name, o.amount
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id;
```

### Interview Questions

### Beginner Level

What is the difference between INNER JOIN and LEFT JOIN?

INNER JOIN returns only rows where the join condition matches in both tables — non-matching rows are excluded from the result. LEFT JOIN returns all rows from the left table regardless of whether they match the right table. For left-table rows with no match, right-side columns are filled with NULL. Use INNER JOIN when you only want matched pairs. Use LEFT JOIN when you need all records from one table, including those with no corresponding record in the other.

What is the difference between WHERE and HAVING?

WHERE filters individual rows before grouping — it runs before GROUP BY. HAVING filters groups after grouping — it runs after GROUP BY. Aggregate functions like COUNT(), SUM(), and AVG() cannot be used in WHERE because aggregation has not happened yet. They belong in HAVING. A simple rule: if the filter involves an aggregate function, use HAVING. Otherwise use WHERE.

What does COUNT(*) vs COUNT(column) return?

COUNT(*) counts every row in the result set, including rows where all columns are NULL. COUNT(column) counts only rows where that specific column is NOT NULL. They give different results when the column contains NULL values. Use COUNT(*) to count total rows. Use COUNT(column) when you specifically want to know how many rows have a value in that column.

### Intermediate Level

How do you find rows in Table A that have no match in Table B?

The two standard patterns are LEFT JOIN with IS NULL check and NOT EXISTS. For LEFT JOIN: SELECT a.* FROM A LEFT JOIN B ON A.id = B.a_id WHERE B.a_id IS NULL. For NOT EXISTS: SELECT * FROM A WHERE NOT EXISTS (SELECT 1 FROM B WHERE B.a_id = A.id). Both work correctly. The NOT EXISTS form is often more readable and avoids the NULL trap that affects NOT IN when the subquery might return NULLs.

What is a correlated subquery and when would you use it?

A correlated subquery is a subquery that references a column from the outer query. It executes once for each row processed by the outer query, making it potentially slow on large tables. Use it when you need a per-row computation that depends on the current outer row — for example, finding orders above each customer's personal average, or returning the most recent order for each customer. For performance-critical queries, correlated subqueries can often be rewritten as window functions.

What is the difference between UNION and UNION ALL?

Both combine result sets from two SELECT statements. UNION removes duplicate rows from the combined result — it performs a deduplication step. UNION ALL keeps all rows including duplicates and is faster because it skips deduplication. Use UNION ALL when you know there are no duplicates or when duplicates are intentional. Use UNION only when deduplication is required, as it adds computational overhead.

### Advanced Level

When would you use EXISTS over IN, and why?

EXISTS is preferred over IN in several scenarios. First, safety with NULLs: NOT IN returns no rows if the subquery produces any NULL values, while NOT EXISTS handles NULLs correctly. Second, performance on large subqueries: EXISTS short-circuits — it stops at the first matching row. IN typically materializes the entire subquery result. Third, readability for existence checks: EXISTS (SELECT 1 FROM ...) clearly expresses intent. Use IN when comparing against a small list of values. Prefer EXISTS for subquery-based membership tests, especially with NOT.

Explain the difference between a derived table and a correlated subquery.

A derived table is a subquery in the FROM clause — it executes once, produces a temporary result set, and the outer query operates on that result. It is independent of the outer query. A correlated subquery is a subquery in SELECT or WHERE that references the outer query's columns — it executes once per row of the outer query. Derived tables are generally more efficient because they execute once. Correlated subqueries are more flexible for per-row operations but can be slow for large datasets. In modern SQL, window functions often replace both patterns more elegantly.

### Practical Exercises

Exercise 1: Write a query that shows each city alongside the number of customers, average age, and total number of orders placed by customers in that city. Include cities even if customers in that city have placed no orders.

Exercise 2: Find all products that appear in at least one completed order. Show product name, category, list price, and the number of times it was ordered. Sort by order count descending.

Exercise 3: Write a query to find the top spending customer in each city. Show city, customer name, and their total spend.

Exercise 4: Using a subquery, find all orders where the amount is above the average order amount for that same status group (i.e., a completed order must be above the average for completed orders, not the global average).

Exercise 5: Write a query that returns customers who have placed orders but ALL of their orders have been cancelled — they have never had a completed or pending order.

Exercise 6 (Challenge): Build a customer segmentation query that classifies each customer as: 'Champion' (3+ completed orders AND total spend > 5000), 'Loyal' (2+ completed orders), 'At Risk' (has orders but last order was before 2026-02-01), 'Lost' (only cancelled orders), 'Prospect' (no orders at all). Return customer name, city, plan type, and segment.

### Mini Project: SQL-Powered ML Feature Store

```py
# sql_feature_store.py
# Builds a complete ML feature table using SQL queries
# Demonstrates real-world intermediate SQL in an AI/ML context

import sqlite3
import pandas as pd

# ─── Database Setup ────────────────────────────────────────────

conn = sqlite3.connect(":memory:")
cursor = conn.cursor()

cursor.executescript("""
    CREATE TABLE customers (
        customer_id INTEGER PRIMARY KEY,
        name TEXT, age INTEGER, city TEXT,
        plan_type TEXT, signup_date TEXT, email TEXT
    );
    CREATE TABLE orders (
        order_id INTEGER PRIMARY KEY,
        customer_id INTEGER, amount REAL,
        status TEXT, order_date TEXT, product_name TEXT
    );
    CREATE TABLE products (
        product_id INTEGER PRIMARY KEY,
        product_name TEXT, category TEXT,
        price REAL, stock INTEGER
    );

    INSERT INTO customers VALUES
        (1,'Aryan Sharma',28,'Mumbai','premium','2024-01-15','aryan@email.com'),
        (2,'Priya Nair',34,'Delhi','basic','2024-03-20','priya@email.com'),
        (3,'Ravi Kumar',22,'Pune','standard','2024-06-01','ravi@email.com'),
        (4,'Sneha Patel',29,'Ahmedabad','premium','2023-11-10','sneha@email.com'),
        (5,'Karan Mehta',45,'Mumbai','basic','2025-01-05','karan@email.com'),
        (6,'Anjali Singh',31,NULL,'standard','2024-08-22','anjali@email.com'),
        (7,'Deepak Verma',NULL,'Chennai','basic','2024-12-01','deepak@email.com'),
        (8,'Meera Iyer',26,'Bangalore','premium','2025-03-15',NULL),
        (9,'Raj Chopra',55,'Delhi','standard','2023-05-20','raj@email.com'),
        (10,'Nisha Gupta',38,'Mumbai',NULL,'2024-07-30','nisha@email.com');

    INSERT INTO orders VALUES
        (101,1,1500.00,'completed','2026-01-10','Laptop Stand'),
        (102,2,3200.00,'completed','2026-01-11','Wireless Mouse'),
        (103,1,800.00,'completed','2026-01-15','USB Hub'),
        (104,3,5500.00,'pending','2026-01-20','Mechanical Keyboard'),
        (105,4,1200.00,'completed','2026-02-01','Webcam'),
        (106,5,450.00,'cancelled','2026-02-05','Mouse Pad'),
        (107,2,2800.00,'completed','2026-02-10','Monitor Arm'),
        (108,1,9000.00,'pending','2026-02-14','External SSD'),
        (109,6,650.00,'completed','2026-02-20','Laptop Stand'),
        (110,8,4200.00,'completed','2026-03-01','Ergonomic Chair'),
        (111,9,300.00,'cancelled','2026-03-05','Cable Organizer'),
        (112,3,1800.00,'completed','2026-03-10','Desk Lamp'),
        (113,7,7500.00,'pending','2026-03-15','Standing Desk'),
        (114,4,2100.00,'completed','2026-03-20','Wireless Keyboard'),
        (115,10,3600.00,'completed','2026-03-25','Gaming Chair');

    INSERT INTO products VALUES
        (1,'Laptop Stand','Accessories',999.00,150),
        (2,'Wireless Mouse','Peripherals',1599.00,300),
        (3,'USB Hub','Accessories',799.00,200),
        (4,'Mechanical Keyboard','Peripherals',5499.00,75),
        (5,'Webcam','Peripherals',1199.00,120),
        (6,'Mouse Pad','Accessories',449.00,500),
        (7,'Monitor Arm','Furniture',2799.00,60),
        (8,'External SSD','Storage',8999.00,40),
        (9,'Ergonomic Chair','Furniture',15999.00,25),
        (10,'Standing Desk','Furniture',24999.00,15);
""")
conn.commit()

def run(label, sql):
    df = pd.read_sql_query(sql, conn)
    print(f"\n{'='*60}")
    print(f"  {label}")
    print(f"{'='*60}")
    print(df.to_string(index=False))
    return df

# ─── Query 1: Customer Feature Table ──────────────────────────

run("Feature Table: Customer Behavioral Features", """
    SELECT
        c.customer_id,
        COALESCE(c.age, -1)          AS age,
        COALESCE(c.city,'Unknown')   AS city,
        COALESCE(c.plan_type,'basic') AS plan_type,
        COUNT(o.order_id)            AS total_orders,
        COALESCE(SUM(o.amount),0)    AS total_spent,
        COALESCE(ROUND(AVG(o.amount),2),0) AS avg_order_value,
        SUM(CASE WHEN o.status='completed' THEN 1 ELSE 0 END) AS completed_orders,
        SUM(CASE WHEN o.status='cancelled' THEN 1 ELSE 0 END) AS cancelled_orders,
        SUM(CASE WHEN o.status='pending'   THEN 1 ELSE 0 END) AS pending_orders,
        MAX(o.order_date) AS last_order_date
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id
    GROUP BY c.customer_id, c.age, c.city, c.plan_type
    ORDER BY total_spent DESC
""")

# ─── Query 2: Customer Segments ───────────────────────────────

run("Customer Segmentation for ML Targeting", """
    SELECT
        c.name,
        COALESCE(c.city,'Unknown') AS city,
        COALESCE(c.plan_type,'basic') AS plan_type,
        COALESCE(SUM(o.amount),0) AS total_spent,
        COUNT(o.order_id) AS total_orders,
        CASE
            WHEN COUNT(o.order_id) = 0 THEN 'Prospect'
            WHEN SUM(CASE WHEN o.status='cancelled' THEN 1 ELSE 0 END)
                 = COUNT(o.order_id) THEN 'Lost'
            WHEN COUNT(CASE WHEN o.status='completed' THEN 1 END) >= 2
                 AND SUM(o.amount) > 5000 THEN 'Champion'
            WHEN COUNT(CASE WHEN o.status='completed' THEN 1 END) >= 2
                 THEN 'Loyal'
            WHEN MAX(o.order_date) < '2026-02-01' THEN 'At Risk'
            ELSE 'Active'
        END AS segment
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id
    GROUP BY c.customer_id, c.name, c.city, c.plan_type
    ORDER BY total_spent DESC
""")

# ─── Query 3: Product Affinity Table ──────────────────────────

run("Product Affinity (for Recommendation System)", """
    SELECT
        p.category,
        o.product_name,
        COUNT(*) AS times_ordered,
        ROUND(AVG(o.amount),2) AS avg_sale_price,
        p.price AS list_price,
        ROUND(100.0*(AVG(o.amount)-p.price)/p.price, 1) AS pct_diff_from_list
    FROM orders o
    INNER JOIN products p ON o.product_name = p.product_name
    WHERE o.status = 'completed'
    GROUP BY p.category, o.product_name, p.price
    ORDER BY times_ordered DESC, avg_sale_price DESC
""")

# ─── Query 4: Zero-Order Customers ────────────────────────────

run("Never-Ordered Customers (Cold Start Problem)", """
    SELECT c.customer_id, c.name, c.city, c.plan_type
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id
    WHERE o.order_id IS NULL
    ORDER BY c.signup_date
""")

# ─── Pull feature table into Python for ML ────────────────────

print(f"\n{'='*60}")
print("  Pulling feature table into Pandas for ML training")
print(f"{'='*60}")

feature_df = pd.read_sql_query("""
    SELECT
        c.customer_id,
        COALESCE(c.age, 0) AS age,
        CASE WHEN c.city = 'Mumbai' THEN 1 ELSE 0 END AS is_mumbai,
        CASE WHEN c.plan_type = 'premium' THEN 2
             WHEN c.plan_type = 'standard' THEN 1
             ELSE 0 END AS plan_score,
        COUNT(o.order_id) AS total_orders,
        COALESCE(SUM(o.amount), 0) AS total_spent,
        SUM(CASE WHEN o.status='cancelled' THEN 1 ELSE 0 END) AS cancelled
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id
    GROUP BY c.customer_id, c.age, c.city, c.plan_type
""", conn)

print(f"\nShape: {feature_df.shape}")
print(f"Columns: {list(feature_df.columns)}")
print(f"Missing values:\n{feature_df.isnull().sum()}")
print(f"\nFeature summary:")
print(feature_df.describe().round(2).to_string())

conn.close()
print("\n✓ SQL Feature Store complete.")
```

### Chapter Summary

- Aggregate functions (COUNT, SUM, AVG, MIN, MAX) collapse rows into summary values — they ignore NULLs except COUNT(*)

- GROUP BY partitions rows into groups; every non-aggregated SELECT column must appear in GROUP BY

- WHERE filters rows before grouping; HAVING filters groups after grouping — aggregate functions belong in HAVING

- INNER JOIN returns only matching rows; LEFT JOIN returns all left rows with NULLs for unmatched right rows

- The LEFT JOIN + WHERE right_key IS NULL pattern finds rows in one table with no match in another

- Subqueries can appear in SELECT (scalar), FROM (derived table), or WHERE (filter or EXISTS check)

- NOT IN is dangerous when the subquery can return NULLs — prefer NOT EXISTS for safety

- UNION deduplicates; UNION ALL keeps all rows and is faster; INTERSECT finds common rows; EXCEPT finds set differences

- Correlated subqueries execute once per outer row — powerful but potentially slow on large tables

### Cheat Sheet

-- Aggregation
SELECT col, COUNT(*), SUM(x), AVG(x), MIN(x), MAX(x)
FROM t GROUP BY col HAVING COUNT(*) > 1;

-- Conditional aggregation
SUM(CASE WHEN status='done' THEN amount ELSE 0 END)
COUNT(CASE WHEN status='done' THEN 1 END)

-- JOIN patterns
FROM a INNER JOIN b ON a.id = b.a_id   -- matched rows only
FROM a LEFT  JOIN b ON a.id = b.a_id   -- all a, NULL for unmatched b
FROM a LEFT  JOIN b ON a.id = b.a_id WHERE b.id IS NULL  -- a with no b

-- Subquery locations
WHERE col IN (SELECT col FROM t WHERE ...)   -- filter by list
FROM (SELECT ... FROM t) AS sub             -- derived table
SELECT (SELECT MAX(x) FROM t) AS max_x     -- scalar

-- EXISTS patterns
WHERE EXISTS (SELECT 1 FROM b WHERE b.id = a.id)
WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.id = a.id)

-- Set operators
SELECT ... UNION     SELECT ...  -- combine, deduplicate
SELECT ... UNION ALL SELECT ...  -- combine, keep duplicates
SELECT ... INTERSECT SELECT ...  -- common rows
SELECT ... EXCEPT    SELECT ...  -- first minus second

### Revision Notes

- COUNT(*) = all rows; COUNT(col) = non-NULL rows only

- GROUP BY + HAVING always pair together; WHERE cannot use aggregates

- LEFT JOIN IS NULL = anti-join (find unmatched rows)

- NOT IN with NULLs in subquery → 0 rows returned (use NOT EXISTS)

- Correlated subquery = runs once per outer row (slow); derived table = runs once (fast)

- UNION deduplicates (slower); UNION ALL does not (faster)

- Join condition goes in ON; row filters go in WHERE; group filters go in HAVING

- Always alias tables when joining (c for customers, o for orders)

### Further Reading

- PostgreSQL JOIN docs: https://www.postgresql.org/docs/current/queries-table-expressions.html

- Use The Index Luke (JOIN internals): https://use-the-index-luke.com

- SQLZoo JOIN exercises: https://sqlzoo.net/wiki/The_JOIN_operation

- LeetCode Database problems: https://leetcode.com/problemset/database

- StrataScratch (real interview SQL): https://www.stratascratch.com

### Assignment

Using the database from this chapter, complete these tasks:

- Write a query that shows, for each plan type, the number of customers, average age, total revenue from completed orders, and the name of the highest-spending customer in that plan type.

- Find all pairs of customers who have ordered the same product. Show customer 1 name, customer 2 name, and the shared product name. Avoid showing the same pair twice.

- Build a product performance report: for each product category, show total units sold (completed orders only), total revenue, average discount from list price, and the best-selling product in that category.

- Write a query using NOT EXISTS to find customers who have a premium plan but have never placed a completed order. These are churned premium customers.

- Using UNION ALL, create a combined activity log that shows all customer signups (from the customers table) and all order placements (from the orders table) in a single chronological feed with columns: event_date, event_type, customer_id, description.

