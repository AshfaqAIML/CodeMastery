---
lesson_id: AIML-ENGINEER-CH02-L10
title: "SQL Fundamentals"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 25
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-22-sql-fundamentals"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# SQL Fundamentals

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why SQL is a critical skill for AI/ML engineers in 2026

- Write confident SELECT queries with filtering, sorting, and limiting

- Handle NULL values correctly in queries and conditions

- Use all major comparison and logical operators in WHERE clauses

- Query real datasets to extract meaningful insights

- Recognize and avoid the most common SQL mistakes

- Answer SQL fundamentals questions in technical interviews

### Introduction

SQL (Structured Query Language) is the language of data. Before any model is trained, before any pipeline runs, before any feature is engineered — someone has to query a database. That someone, increasingly, is the AI/ML engineer.

In 2026, AI engineers are expected to pull their own data. You will not always have a data engineer handing you a clean CSV. You will need to write a JOIN across three tables, aggregate millions of rows, debug a window function, and explain your query in a code review. Companies like Google, Amazon, Flipkart, Swiggy, and every serious AI startup test SQL in their engineering interviews.

This chapter builds your SQL foundation from zero to confident. Every concept includes the intuition, the syntax, real examples, and the interview gotcha that trips up most candidates.

### Why SQL for AI/ML Engineers

SQL and Python are the two languages every AI/ML engineer must speak fluently. Here is where SQL fits in the workflow:

Business Question
      ↓
SQL Query on Database        ← You pull the raw data
      ↓
Python / Pandas Pipeline     ← You clean and transform it
      ↓
ML Model                     ← You train and evaluate
      ↓
SQL Dashboard / Analytics    ← You report results

SQL is faster than Pandas for aggregations on millions of rows. It runs where the data lives — no transfer needed. Every major data platform (BigQuery, Snowflake, Redshift, PostgreSQL, MySQL, SQLite) speaks SQL. Feature stores are often backed by SQL databases. A/B test analysis, cohort analysis, and business metric reporting all happen in SQL.

### Databases and Tables

### What is a Relational Database?

A relational database stores data in tables — structured grids of rows and columns. Each table represents one entity type. Tables relate to each other through shared keys.

customers table:
┌─────────────┬──────────────┬─────┬────────┐
│ customer_id │ name         │ age │ city   │
├─────────────┼──────────────┼─────┼────────┤
│ 1           │ Aryan Sharma │ 28  │ Mumbai │
│ 2           │ Priya Nair   │ 34  │ Delhi  │
│ 3           │ Ravi Kumar   │ 22  │ Pune   │
└─────────────┴──────────────┴─────┴────────┘

orders table:
┌──────────┬─────────────┬────────┬────────────┐
│ order_id │ customer_id │ amount │ order_date │
├──────────┼─────────────┼────────┼────────────┤
│ 101      │ 1           │ 1500   │ 2026-01-10 │
│ 102      │ 2           │ 3200   │ 2026-01-11 │
│ 103      │ 1           │ 800    │ 2026-01-15 │
└──────────┴─────────────┴────────┴────────────┘

customer_id appears in both tables. It is the link — the foreign key in orders that references the primary key in customers.

### Setting Up a Practice Environment

For all examples in this chapter, we use SQLite — it requires no server setup and runs entirely in Python.

```py
import sqlite3
import pandas as pd

# Create an in-memory SQLite database
conn = sqlite3.connect(":memory:")
cursor = conn.cursor()

# Create and populate sample tables
cursor.executescript("""
    CREATE TABLE customers (
        customer_id   INTEGER PRIMARY KEY,
        name          TEXT NOT NULL,
        age           INTEGER,
        city          TEXT,
        plan_type     TEXT DEFAULT 'basic',
        signup_date   TEXT,
        email         TEXT
    );

    CREATE TABLE orders (
        order_id      INTEGER PRIMARY KEY,
        customer_id   INTEGER,
        amount        REAL,
        status        TEXT,
        order_date    TEXT,
        product_name  TEXT
    );

    CREATE TABLE products (
        product_id    INTEGER PRIMARY KEY,
        product_name  TEXT,
        category      TEXT,
        price         REAL,
        stock         INTEGER
    );

    INSERT INTO customers VALUES
        (1,  'Aryan Sharma',   28, 'Mumbai',    'premium', '2024-01-15', 'aryan@email.com'),
        (2,  'Priya Nair',     34, 'Delhi',     'basic',   '2024-03-20', 'priya@email.com'),
        (3,  'Ravi Kumar',     22, 'Pune',      'standard','2024-06-01', 'ravi@email.com'),
        (4,  'Sneha Patel',    29, 'Ahmedabad', 'premium', '2023-11-10', 'sneha@email.com'),
        (5,  'Karan Mehta',    45, 'Mumbai',    'basic',   '2025-01-05', 'karan@email.com'),
        (6,  'Anjali Singh',   31, NULL,        'standard','2024-08-22', 'anjali@email.com'),
        (7,  'Deepak Verma',   NULL,'Chennai',  'basic',   '2024-12-01', 'deepak@email.com'),
        (8,  'Meera Iyer',     26, 'Bangalore', 'premium', '2025-03-15', NULL),
        (9,  'Raj Chopra',     55, 'Delhi',     'standard','2023-05-20', 'raj@email.com'),
        (10, 'Nisha Gupta',    38, 'Mumbai',    NULL,      '2024-07-30', 'nisha@email.com');

    INSERT INTO orders VALUES
        (101, 1,  1500.00, 'completed', '2026-01-10', 'Laptop Stand'),
        (102, 2,  3200.00, 'completed', '2026-01-11', 'Wireless Mouse'),
        (103, 1,   800.00, 'completed', '2026-01-15', 'USB Hub'),
        (104, 3,  5500.00, 'pending',   '2026-01-20', 'Mechanical Keyboard'),
        (105, 4,  1200.00, 'completed', '2026-02-01', 'Webcam'),
        (106, 5,   450.00, 'cancelled', '2026-02-05', 'Mouse Pad'),
        (107, 2,  2800.00, 'completed', '2026-02-10', 'Monitor Arm'),
        (108, 1,  9000.00, 'pending',   '2026-02-14', 'External SSD'),
        (109, 6,   650.00, 'completed', '2026-02-20', 'Laptop Stand'),
        (110, 8,  4200.00, 'completed', '2026-03-01', 'Ergonomic Chair'),
        (111, 9,   300.00, 'cancelled', '2026-03-05', 'Cable Organizer'),
        (112, 3,  1800.00, 'completed', '2026-03-10', 'Desk Lamp'),
        (113, 7,  7500.00, 'pending',   '2026-03-15', 'Standing Desk'),
        (114, 4,  2100.00, 'completed', '2026-03-20', 'Wireless Keyboard'),
        (115, 10, 3600.00, 'completed', '2026-03-25', 'Gaming Chair');

    INSERT INTO products VALUES
        (1, 'Laptop Stand',         'Accessories',  999.00,  150),
        (2, 'Wireless Mouse',       'Peripherals',  1599.00, 300),
        (3, 'USB Hub',              'Accessories',  799.00,  200),
        (4, 'Mechanical Keyboard',  'Peripherals',  5499.00, 75),
        (5, 'Webcam',               'Peripherals',  1199.00, 120),
        (6, 'Mouse Pad',            'Accessories',  449.00,  500),
        (7, 'Monitor Arm',          'Furniture',    2799.00, 60),
        (8, 'External SSD',         'Storage',      8999.00, 40),
        (9, 'Ergonomic Chair',      'Furniture',    15999.00,25),
        (10,'Standing Desk',        'Furniture',    24999.00,15);
""")
conn.commit()

def query(sql: str) -> pd.DataFrame:
    """Helper to run a SQL query and return a DataFrame."""
    return pd.read_sql_query(sql, conn)

print("Database ready. Tables: customers, orders, products")
```

### SELECT and FROM

SELECT and FROM are the foundation of every SQL query.

```py
-- Select all columns from customers
SELECT *
FROM customers;
 -- Select specific columns only
SELECT name, age, city
FROM customers;
 -- Add a column alias using AS
SELECT
    name         AS customer_name,
    age          AS customer_age,
    city         AS location
FROM customers;
 -- Compute a new column in the SELECT clause
SELECT
    name,
    age,
    2026 - age AS birth_year,
    UPPER(city) AS city_upper
FROM customers;
```

### The Order SQL Executes (Not the Order You Write It)

This is one of the most important concepts for writing correct SQL. Despite writing SELECT first, the database engine evaluates clauses in this order:

FROM       →  Which table(s) to use
WHERE      →  Filter rows
GROUP BY   →  Group remaining rows
HAVING     →  Filter groups
SELECT     →  Compute output columns
ORDER BY   →  Sort results
LIMIT      →  Restrict row count

This is why you cannot use a column alias defined in SELECT inside a WHERE clause — WHERE runs before SELECT.

```py
-- This FAILS — WHERE runs before SELECT, so 'birth_year' doesn't exist yet
SELECT name, 2026 - age AS birth_year
FROM customers
WHERE birth_year < 2000;   -- ERROR

-- This WORKS — repeat the expression in WHERE
SELECT name, 2026 - age AS birth_year
FROM customers
WHERE 2026 - age < 2000;
```

### WHERE — Filtering Rows

WHERE filters rows based on one or more conditions.

```py
-- Single condition
SELECT name, city, age
FROM customers
WHERE city = 'Mumbai';
 -- Numeric comparison
SELECT name, age
FROM customers
WHERE age >= 30;
 -- String comparison is case-sensitive in most databases
SELECT name, plan_type
FROM customers
WHERE plan_type = 'premium';
```

### Comparison Operators

-- All comparison operators
WHERE age = 28          -- equal
WHERE age != 28         -- not equal (also: <>)
WHERE age > 28          -- greater than
WHERE age >= 28         -- greater than or equal
WHERE age < 28          -- less than
WHERE age <= 28         -- less than or equal

### Logical Operators: AND, OR, NOT

```py
-- AND: both conditions must be true
SELECT name, city, age
FROM customers
WHERE city = 'Mumbai'
  AND age < 35;
 -- OR: at least one condition must be true
SELECT name, city
FROM customers
WHERE city = 'Mumbai'
   OR city = 'Delhi';
 -- NOT: inverts the condition
SELECT name, plan_type
FROM customers
WHERE NOT plan_type = 'basic';

-- Equivalent:
WHERE plan_type != 'basic'
 -- Combining AND and OR — use parentheses to be explicit
-- Find premium or standard customers in Mumbai or Delhi
SELECT name, city, plan_type
FROM customers
WHERE (city = 'Mumbai' OR city = 'Delhi')
  AND (plan_type = 'premium' OR plan_type = 'standard');
```

Without parentheses, AND has higher precedence than OR — this trips up many candidates.

-- What does this return? (Tricky)
WHERE city = 'Mumbai' OR city = 'Delhi' AND plan_type = 'premium'

-- SQL evaluates AND first, so this is:
WHERE city = 'Mumbai' OR (city = 'Delhi' AND plan_type = 'premium')
-- Returns ALL Mumbai customers + only premium Delhi customers
-- Almost certainly NOT what you intended. Always use parentheses.

### IN — Match Against a List

```py
-- IN replaces multiple OR conditions
SELECT name, city
FROM customers
WHERE city IN ('Mumbai', 'Delhi', 'Bangalore');

-- Equivalent but verbose:
WHERE city = 'Mumbai' OR city = 'Delhi' OR city = 'Bangalore'
 -- NOT IN — exclude a list
SELECT name, plan_type
FROM customers
WHERE plan_type NOT IN ('basic');
 -- IN with a subquery (preview of advanced SQL)
SELECT name
FROM customers
WHERE customer_id IN (
    SELECT DISTINCT customer_id
    FROM orders
    WHERE status = 'completed'
);
```

### BETWEEN — Range Filtering

```py
-- BETWEEN is inclusive on both ends
SELECT name, age
FROM customers
WHERE age BETWEEN 25 AND 35;

-- Equivalent to:
WHERE age >= 25 AND age <= 35
 -- BETWEEN with dates
SELECT order_id, amount, order_date
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31';
 -- NOT BETWEEN
SELECT name, age
FROM customers
WHERE age NOT BETWEEN 25 AND 35;
```

### LIKE — Pattern Matching

```py
-- % matches zero or more characters
-- _ matches exactly one character

-- Names starting with 'A'
SELECT name FROM customers WHERE name LIKE 'A%';

-- Names ending with 'ma'
SELECT name FROM customers WHERE name LIKE '%ma';

-- Names containing 'ar' anywhere
SELECT name FROM customers WHERE name LIKE '%ar%';

-- Names with exactly 10 characters
SELECT name FROM customers WHERE name LIKE '__________';

-- Email addresses from gmail
SELECT name, email FROM customers WHERE email LIKE '%@gmail%';
 -- NOT LIKE
SELECT name FROM customers WHERE name NOT LIKE 'A%';
```

### NULL Handling

NULL is one of the most misunderstood concepts in SQL. It represents the absence of a value — not zero, not an empty string, not false. It is unknown.

### Why NULL Comparisons Behave Unexpectedly

```py
-- This does NOT work — NULL compared with = always returns UNKNOWN, not TRUE
SELECT name FROM customers WHERE city = NULL;    -- Returns 0 rows

-- This does NOT work either
SELECT name FROM customers WHERE city != NULL;   -- Also returns 0 rows

-- The correct way to check for NULL
SELECT name FROM customers WHERE city IS NULL;

-- The correct way to check for non-NULL
SELECT name FROM customers WHERE city IS NOT NULL;
```

The rule: NULL is not equal to anything, including itself. NULL = NULL returns NULL (unknown), not TRUE.

```py
-- Find customers with a missing city
SELECT name, city
FROM customers
WHERE city IS NULL;

-- Find customers where we have their city
SELECT name, city
FROM customers
WHERE city IS NOT NULL;
```

### COALESCE — Replace NULL with a Default

COALESCE returns the first non-NULL value from a list of arguments.

```py
-- Replace NULL city with 'Unknown'
SELECT
    name,
    COALESCE(city, 'Unknown') AS city,
    COALESCE(plan_type, 'basic') AS plan_type
FROM customers;
 -- COALESCE with multiple fallbacks
-- Returns the first non-NULL value in the list
SELECT
    name,
    COALESCE(email, phone, 'no_contact') AS contact
FROM customers;
```

### NULLIF — Return NULL When Two Values Are Equal

NULLIF(a, b) returns NULL if a = b, otherwise returns a. Useful for avoiding division by zero.

-- Avoid division by zero in ratio calculations
SELECT
    product_name,
    revenue,
    NULLIF(units_sold, 0) AS units_sold_safe,
    revenue / NULLIF(units_sold, 0) AS avg_price
FROM sales;
-- When units_sold = 0: NULLIF returns NULL → division produces NULL safely

### ORDER BY — Sorting Results

```py
-- Sort ascending (default)
SELECT name, age
FROM customers
ORDER BY age;

-- Sort descending
SELECT name, age
FROM customers
ORDER BY age DESC;

-- Sort by multiple columns
SELECT name, city, age
FROM customers
ORDER BY city ASC, age DESC;
-- Within each city, sorts by age descending
 -- Sort by column position (not recommended — fragile, but you'll see it)
SELECT name, age, city
FROM customers
ORDER BY 2 DESC;   -- Sort by 2nd column (age) descending
 -- NULL values in ORDER BY
-- NULLs sort LAST by default in ASC, FIRST in DESC (database-dependent)

-- Force NULLs last regardless of sort direction (PostgreSQL/SQLite)
SELECT name, age
FROM customers
ORDER BY age ASC NULLS LAST;
```

### LIMIT and OFFSET — Pagination

```py
-- Return only the first 5 rows
SELECT name, age
FROM customers
ORDER BY age DESC
LIMIT 5;
 -- OFFSET skips rows — useful for pagination
-- Page 1: rows 1–5
SELECT name, age FROM customers ORDER BY age LIMIT 5 OFFSET 0;

-- Page 2: rows 6–10
SELECT name, age FROM customers ORDER BY age LIMIT 5 OFFSET 5;

-- Page 3: rows 11–15
SELECT name, age FROM customers ORDER BY age LIMIT 5 OFFSET 10;
 -- Top 3 highest-value completed orders
SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'completed'
ORDER BY amount DESC
LIMIT 3;
```

### DISTINCT — Remove Duplicates

```py
-- All unique cities (removes duplicates)
SELECT DISTINCT city
FROM customers;

-- All unique city + plan_type combinations
SELECT DISTINCT city, plan_type
FROM customers
ORDER BY city, plan_type;

-- Count of distinct values (preview of aggregation)
SELECT COUNT(DISTINCT city) AS unique_cities
FROM customers;
```

### Putting It All Together

Real-world queries combine multiple clauses. Read them in logical order (not execution order) to understand what they do:

```py
-- Business question: Which premium customers in Mumbai or Delhi
-- have placed completed orders over 2000?
-- Show the top 5 by order amount.

SELECT
    c.name,
    c.city,
    c.plan_type,
    o.amount,
    o.order_date,
    o.product_name
FROM customers AS c
JOIN orders AS o
    ON c.customer_id = o.customer_id
WHERE c.plan_type = 'premium'
  AND c.city IN ('Mumbai', 'Delhi')
  AND o.status = 'completed'
  AND o.amount > 2000
ORDER BY o.amount DESC
LIMIT 5;
```

### Real-World AI/ML Applications of Basic SQL

### Pulling Training Data

```py
-- Extract labeled training examples for a churn prediction model
SELECT
    customer_id,
    age,
    city,
    plan_type,
    signup_date,
    churn_label   -- target variable
FROM customer_features
WHERE signup_date >= '2024-01-01'
  AND age IS NOT NULL
  AND plan_type IS NOT NULL
ORDER BY customer_id;
```

### Quick Data Quality Check

```py
-- Check for nulls across key columns before training
SELECT
    COUNT(*)                                    AS total_rows,
    SUM(CASE WHEN age IS NULL THEN 1 ELSE 0 END) AS null_age,
    SUM(CASE WHEN city IS NULL THEN 1 ELSE 0 END) AS null_city,
    SUM(CASE WHEN plan_type IS NULL THEN 1 ELSE 0 END) AS null_plan
FROM customers;
```

### Sampling Data for Experiments

```py
-- Random 10% sample for fast iteration
-- (SQLite uses RANDOM(), PostgreSQL uses RANDOM(), MySQL uses RAND())
SELECT *
FROM customers
WHERE RANDOM() % 10 = 0;

-- Stratified sample: equal representation by plan type
SELECT * FROM customers WHERE plan_type = 'basic'    LIMIT 100
UNION ALL
SELECT * FROM customers WHERE plan_type = 'standard' LIMIT 100
UNION ALL
SELECT * FROM customers WHERE plan_type = 'premium'  LIMIT 100;
```

### Common Mistakes

### Using = Instead of IS NULL

-- WRONG — always returns 0 rows
WHERE city = NULL

-- CORRECT
WHERE city IS NULL

### Forgetting AND Has Higher Precedence Than OR

-- WRONG — ambiguous, evaluates as: Mumbai OR (Delhi AND premium)
WHERE city = 'Mumbai' OR city = 'Delhi' AND plan_type = 'premium'

-- CORRECT — explicit parentheses
WHERE (city = 'Mumbai' OR city = 'Delhi') AND plan_type = 'premium'

### SELECT * in Production

```py
-- WRONG — returns all columns, wastes network bandwidth, breaks if columns change
SELECT * FROM orders;

-- CORRECT — select only what you need
SELECT order_id, customer_id, amount, status FROM orders;
```

### Using Column Aliases in WHERE

-- WRONG — alias doesn't exist at WHERE evaluation time
SELECT amount * 0.18 AS tax FROM orders WHERE tax > 200;

-- CORRECT — repeat the expression
SELECT amount * 0.18 AS tax FROM orders WHERE amount * 0.18 > 200;
-- Or use a subquery (covered in Chapter 24)

### LIKE Without Wildcard

-- WRONG intent — this acts like = not LIKE pattern matching
WHERE name LIKE 'Aryan'  -- Only exact match, same as WHERE name = 'Aryan'

-- CORRECT for partial match
WHERE name LIKE 'Aryan%'  -- Names starting with Aryan

### Interview Questions

### Beginner Level

What is the difference between WHERE and HAVING?

WHERE filters individual rows before any grouping happens. HAVING filters groups after GROUP BY has been applied. You cannot use aggregate functions like COUNT() or SUM() in a WHERE clause — those go in HAVING. If there is no GROUP BY, use WHERE.

Why does WHERE column = NULL return no results?

Because NULL represents an unknown value. Comparing anything to NULL using = produces NULL (unknown), not TRUE or FALSE. SQL's three-valued logic means a NULL comparison never satisfies a WHERE condition. The correct operators are IS NULL and IS NOT NULL.

What is the difference between DISTINCT and GROUP BY?

Both eliminate duplicate combinations, but they serve different purposes. SELECT DISTINCT col returns unique values of that column with no aggregation. GROUP BY col groups rows for aggregation — you typically combine it with aggregate functions like COUNT(), SUM(), AVG(). For simple deduplication, use DISTINCT. For deduplication with aggregation, use GROUP BY.

What does COALESCE do?

COALESCE(a, b, c, ...) evaluates its arguments left to right and returns the first non-NULL value. It is used to provide default values when a column might be NULL. For example, COALESCE(city, 'Unknown') returns the city if it exists, otherwise returns the string 'Unknown'.

### Intermediate Level

In what order does SQL evaluate clauses in a SELECT statement?

The logical evaluation order is: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. This order has important implications: you cannot reference a SELECT alias in WHERE (WHERE runs before SELECT), but you can reference it in ORDER BY (ORDER BY runs after SELECT). Aggregate functions cannot appear in WHERE — they are computed at the GROUP BY stage.

What is the difference between IN and EXISTS?

Both can check for membership, but they work differently. IN compares a column against a list of values or a subquery result — it materializes the entire subquery result. EXISTS checks whether a subquery returns any rows at all — it short-circuits as soon as the first matching row is found. For large datasets, EXISTS is often more efficient because it stops as soon as a match is found rather than materializing all results.

What happens when you use NOT IN with a list that contains NULL?

This is a classic SQL trap. NOT IN (1, 2, NULL) always returns no rows, because SQL expands it to col != 1 AND col != 2 AND col != NULL. The last condition col != NULL evaluates to NULL (unknown), which makes the entire AND expression NULL, which is never TRUE. When using NOT IN, always ensure the subquery or list cannot return NULL values, or use NOT EXISTS instead.

### Advanced Level

How does SQL's three-valued logic work and why does it matter for NULL?

SQL uses three-valued logic: TRUE, FALSE, and UNKNOWN (NULL). Any comparison involving NULL — including NULL = NULL — returns UNKNOWN, not TRUE. In a WHERE clause, only rows where the condition evaluates to TRUE are included — UNKNOWN rows are excluded, just like FALSE rows. This is why WHERE col = NULL returns no rows. It also means NOT NULL comparisons need IS NOT NULL, not != NULL. Understanding this prevents a large class of subtle query bugs.

### Practical Exercises

Exercise 1: Write a query that returns all customers from cities other than Mumbai and Delhi, sorted by age ascending.

Exercise 2: Find all orders with amount between 1000 and 5000 that are either completed or pending. Show order ID, amount, status, sorted by amount descending.

Exercise 3: Write a query to find customers whose email is NULL and whose plan type is not premium. What is the correct way to check for NULL here?

Exercise 4: List all unique combinations of city and plan type in the customers table. How many unique combinations are there?

Exercise 5: Write a query that returns the top 3 most expensive completed orders, showing customer ID, product name, amount, and order date. Use a column alias for amount called order_value.

Exercise 6 (Tricky): Predict the output of this query and explain why:

```py
SELECT name FROM customers
WHERE city NOT IN ('Mumbai', 'Delhi', NULL);
```

### Mini Project: Customer Data Quality Report

```py
# sql_data_quality_report.py
# Uses SQL to generate a data quality report on the customers table
# Demonstrates how SQL is used in real ML preprocessing workflows

import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
cursor = conn.cursor()

# (Re-create the tables from earlier in the chapter)
cursor.executescript("""
    CREATE TABLE customers (
        customer_id INTEGER PRIMARY KEY,
        name TEXT, age INTEGER, city TEXT,
        plan_type TEXT, signup_date TEXT, email TEXT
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
""")
conn.commit()

def run_query(label: str, sql: str) -> pd.DataFrame:
    df = pd.read_sql_query(sql, conn)
    print(f"\n{'─'*50}")
    print(f" {label}")
    print(f"{'─'*50}")
    print(df.to_string(index=False))
    return df

print("=" * 50)
print("  CUSTOMER DATA QUALITY REPORT")
print("=" * 50)

# 1. Overall completeness
run_query("1. Overall completeness", """
    SELECT
        COUNT(*)                                         AS total_rows,
        SUM(CASE WHEN age IS NULL THEN 1 ELSE 0 END)    AS null_age,
        SUM(CASE WHEN city IS NULL THEN 1 ELSE 0 END)   AS null_city,
        SUM(CASE WHEN email IS NULL THEN 1 ELSE 0 END)  AS null_email,
        SUM(CASE WHEN plan_type IS NULL THEN 1 ELSE 0 END) AS null_plan,
        ROUND(100.0 * SUM(CASE WHEN age IS NULL THEN 1 ELSE 0 END)
              / COUNT(*), 1)                             AS pct_missing_age
    FROM customers
""")

# 2. Distribution of plan types (including NULL)
run_query("2. Plan type distribution", """
    SELECT
        COALESCE(plan_type, '[NULL]') AS plan_type,
        COUNT(*) AS customer_count,
        ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM customers), 1) AS pct
    FROM customers
    GROUP BY plan_type
    ORDER BY customer_count DESC
""")

# 3. City distribution
run_query("3. City distribution", """
    SELECT
        COALESCE(city, '[NULL]') AS city,
        COUNT(*) AS count
    FROM customers
    GROUP BY city
    ORDER BY count DESC
""")

# 4. Age range validation
run_query("4. Age range check", """
    SELECT
        MIN(age)  AS min_age,
        MAX(age)  AS max_age,
        ROUND(AVG(age), 1) AS avg_age,
        SUM(CASE WHEN age < 18 OR age > 100 THEN 1 ELSE 0 END) AS out_of_range
    FROM customers
    WHERE age IS NOT NULL
""")

# 5. Records needing attention for ML
run_query("5. Records requiring imputation before ML", """
    SELECT
        customer_id,
        name,
        CASE WHEN age IS NULL THEN '✗ Missing' ELSE '✓' END AS age_status,
        CASE WHEN city IS NULL THEN '✗ Missing' ELSE '✓' END AS city_status,
        CASE WHEN plan_type IS NULL THEN '✗ Missing' ELSE '✓' END AS plan_status,
        CASE WHEN email IS NULL THEN '✗ Missing' ELSE '✓' END AS email_status
    FROM customers
    WHERE age IS NULL OR city IS NULL OR plan_type IS NULL OR email IS NULL
    ORDER BY customer_id
""")

# 6. ML-ready records count
run_query("6. ML-ready records (no missing values in key features)", """
    SELECT
        COUNT(*) AS ml_ready_count,
        ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM customers), 1) AS pct_ready
    FROM customers
    WHERE age IS NOT NULL
      AND city IS NOT NULL
      AND plan_type IS NOT NULL
""")

conn.close()
print("\n" + "=" * 50)
print("  Report complete.")
print("=" * 50)
```

### Chapter Summary

- SQL is the primary language for querying relational databases and is a mandatory skill for AI/ML engineers in 2026

- SELECT specifies columns, FROM specifies the table — every query starts here

- SQL's logical evaluation order is: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT

- WHERE filters rows with comparison operators (=, !=, <, >, BETWEEN, IN, LIKE) and logical operators (AND, OR, NOT)

- AND has higher precedence than OR — always use parentheses to make complex conditions explicit

- NULL represents unknown — never use = NULL, always use IS NULL and IS NOT NULL

- COALESCE(col, default) returns the first non-NULL value — essential for handling missing data in SQL

- ORDER BY sorts results; LIMIT restricts row count; DISTINCT removes duplicates

- Column aliases defined in SELECT cannot be used in WHERE — the clause executes before SELECT

### Cheat Sheet

-- Basic query structure
SELECT col1, col2, expr AS alias
FROM table_name
WHERE condition
ORDER BY col ASC|DESC
LIMIT n OFFSET m;

-- Filtering
WHERE col = 'value'         -- equal
WHERE col != 'value'        -- not equal
WHERE col IN (a, b, c)      -- list match
WHERE col NOT IN (a, b)     -- list exclusion
WHERE col BETWEEN x AND y   -- inclusive range
WHERE col LIKE 'pat%'       -- pattern: % = any, _ = one char
WHERE col IS NULL           -- null check
WHERE col IS NOT NULL       -- non-null check

-- Logic
WHERE a AND b               -- both true
WHERE a OR b                -- either true
WHERE NOT a                 -- invert
WHERE (a OR b) AND c        -- explicit precedence

-- NULL handling
COALESCE(col, default)      -- first non-null
NULLIF(a, b)                -- null if a = b, else a

-- Deduplication
SELECT DISTINCT col
SELECT DISTINCT col1, col2

-- Execution order
-- FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT

### Revision Notes

- SQL is declarative — you say what you want, not how to get it

- NULL is unknown, not zero or empty — use IS NULL / IS NOT NULL

- AND binds tighter than OR — parentheses prevent bugs

- Execution order: FROM first, SELECT fifth — aliases in SELECT unavailable in WHERE

- BETWEEN x AND y is inclusive on both ends

- LIKE '%text%' is slow on large tables without full-text indexes — be aware in production

- SELECT * is fine for exploration, avoid it in production queries

- COALESCE is your primary NULL-replacement tool in SELECT clauses

### Further Reading

- SQLite Documentation: https://www.sqlite.org/lang.html

- PostgreSQL Tutorial: https://www.postgresql.org/docs/current/tutorial.html

- Mode SQL Tutorial: https://mode.com/sql-tutorial

- LeetCode SQL Problems: https://leetcode.com/problemset/database

- StrataScratch SQL: https://www.stratascratch.com (real company interview questions)

### Assignment

Using the database from this chapter, write SQL queries to answer these business questions:

- Find all customers who signed up in 2024 and are on the premium or standard plan. Show their name, city, and signup date, sorted by signup date.

- Find orders placed in February 2026 with amounts over 1000. Show order ID, amount, status, and product name.

- Write a query that shows each customer's name alongside their city, replacing any NULL city with the string 'City Not Provided'.

- Find all customers whose name starts with a vowel (A, E, I, O, U). Use LIKE with OR.

- How many customers have a NULL email address? Write two versions: one using IS NULL and one using COALESCE.

