---
lesson_id: PYTHON-ENGINEERING-CH05-L07
title: "SQL Interview Mastery"
chapter_id: PYTHON-ENGINEERING-CH05
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 7
tags: "python-mastery"
original_slug: "chapter-55-sql-interview-mastery"
---

**Summary.** SQL (Structured Query Language) is the primary language used to interact with relational databases.
**Prerequisites.** None recorded.

---

# SQL Interview Mastery

## Concept Explanation

SQL (Structured Query Language) is the primary language used to interact with relational databases.

### Data analysts use SQL to:

Retrieve dataFilter recordsAggregate informationCombine multiple datasetsGenerate reports

Almost every data analyst interview includes SQL questions, because companies store most business data in relational databases.

### Examples of databases using SQL:

### MySQLPostgreSQLMicrosoft SQL ServerOracleSQLite

Mastering SQL is one of the most important skills for a data analyst.

## Relational Database Structure

Data in relational databases is stored in tables.

### Example table:

### Customers Table

### Each table contains:

### Rows → recordsColumns → attributesPrimary keys → unique identifiers

Analysts query these tables to extract useful insights.

## Basic SQL Query

The most common SQL command is SELECT.

### Example:

```py
SELECT * FROM customers;
```

This retrieves all columns and rows from the table.

### Example result:

### AliSaraJohn

## Selecting Specific Columns

Often analysts need only specific columns.

### Example:

```py
SELECT name, cityFROM customers;
```

### Output:

### name cityAli DelhiSara MumbaiJohn Bangalore

This improves query efficiency.

## Filtering Data with WHERE

The WHERE clause filters records.

### Example:

```py
SELECT *FROM customersWHERE city = 'Delhi';
```

### Result:

### Ali | Delhi

### Common filtering operators:

### = equal> greater than< less than>= greater or equal<= less or equal!= not equal

## Logical Operators

SQL supports logical conditions.

### Example:

```py
SELECT *FROM customersWHERE city = 'Delhi' AND id > 1;
```

### Operators:

### ANDORNOT

These allow complex filtering.

## Sorting Results

Data can be sorted using ORDER BY.

### Example:

```py
SELECT *FROM customersORDER BY name ASC;
```

### Descending order:

```py
ORDER BY name DESC;
```

Sorting helps organize query results.

## Aggregation Functions

SQL provides functions to summarize data.

### Common aggregation functions:

### COUNT()SUM()AVG()MIN()MAX()

### Example:

```py
SELECT COUNT(*)FROM customers;
```

This counts the number of rows.

### Example:

```py
SELECT AVG(price)FROM products;
```

This calculates the average price.

## GROUP BY

GROUP BY groups rows with similar values.

### Example table:

### Query:

```py
SELECT product, SUM(sales)FROM sales_tableGROUP BY product;
```

### Result:

### Laptop 2200Phone 800

GROUP BY is frequently used in analytics.

## HAVING Clause

HAVING filters grouped results.

### Example:

```py
SELECT product, SUM(sales)FROM sales_tableGROUP BY productHAVING SUM(sales) > 1000;
```

HAVING works after aggregation.

## SQL Joins

Real databases contain multiple tables.

Joins combine data from different tables.

### Example tables:

### Orders

### Customers

### Query:

```py
SELECT orders.order_id, customers.nameFROM ordersJOIN customersON orders.customer_id = customers.customer_id;
```

### Result:

### Ali2 Sara

## Types of Joins

### Common join types:

### INNER JOINLEFT JOINRIGHT JOINFULL JOIN

### Example:

```py
SELECT *FROM ordersLEFT JOIN customersON orders.customer_id = customers.customer_id;
```

LEFT JOIN keeps all rows from the left table.

## Subqueries

A subquery is a query inside another query.

### Example:

```py
SELECT nameFROM customersWHERE id IN ( SELECT customer_id FROM orders);
```

Subqueries allow complex data retrieval.

## Window Functions

Window functions perform calculations across rows.

### Example:

```py
SELECT name, salary, RANK() OVER (ORDER BY salary DESC)FROM employees;
```

This ranks employees by salary.

### Common window functions:

### RANK()ROW_NUMBER()DENSE_RANK()LEAD()LAG()

These are commonly tested in interviews.

## Common SQL Interview Questions

### Example Question 1:

Find the second highest salary.

### Example solution:

```py
SELECT MAX(salary)FROM employeesWHERE salary < ( SELECT MAX(salary) FROM employees);
```

### Example Question 2:

Find duplicate records.

```py
SELECT email, COUNT(*)FROM usersGROUP BY emailHAVING COUNT(*) > 1;
```

## Query Optimization Tips

Efficient queries improve database performance.

### Best practices:

Use indexesAvoid SELECT *Filter early using WHEREUse appropriate joinsLimit large result sets

Optimized queries run faster and reduce database load.

## Real-World Data Analysis Example

### Example question:

Find total revenue per product.

### Query:

```py
SELECT product_id, SUM(price * quantity) AS revenueFROM salesGROUP BY product_id;
```

Result helps businesses understand top-performing products.

## Common Mistakes

Using SELECT * unnecessarily.

Forgetting GROUP BY with aggregation.

Incorrect join conditions.

Ignoring NULL values.

## Interview Questions

### Common SQL interview questions include:

What is the difference between WHERE and HAVING?What is a JOIN?What are window functions?What is a subquery?What is indexing?

### Example question:

### Difference between INNER JOIN and LEFT JOIN?

### Answer:

INNER JOIN returns matching rows from both tables, while LEFT JOIN returns all rows from the left table and matching rows from the right table.

## Practice Questions

- Write a query to find the highest salary.

- Find customers who placed orders.

- Calculate total sales per product.

- Find duplicate records.

- Rank employees by salary.

## Mini Project

## Sales Analytics Query

### Example:

```py
SELECT product, SUM(quantity) AS total_salesFROM ordersGROUP BY productORDER BY total_sales DESC;
```

This identifies the best-selling products.

## Key Takeaways

SQL is the core tool for data analysts.

### Important concepts include:

SELECT queriesFiltering with WHEREAggregationsGROUP BYJOIN operationsWindow functions

Strong SQL skills are essential for data analyst interviews and real-world data analysis tasks.

## Summary

SQL (Structured Query Language) is the primary language used to retrieve and analyze data stored in relational databases. It is one of the most essential skills for data analysts because most business data is stored in database systems such as MySQL, PostgreSQL, SQL Server, or Oracle.

SQL allows analysts to select, filter, aggregate, and combine data from database tables. The most commonly used command is SELECT, which retrieves data from a table. Analysts often filter data using the WHERE clause, sort results using ORDER BY, and summarize information using aggregation functions such as COUNT, SUM, AVG, MIN, and MAX.

To analyze grouped data, SQL uses the GROUP BY clause, which allows analysts to calculate aggregated values for different categories. The HAVING clause is used to filter grouped results after aggregation.

In real-world databases, data is often spread across multiple tables. SQL JOIN operations allow analysts to combine related data from different tables. Common join types include INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL JOIN.

SQL also supports subqueries, which are queries nested inside other queries, allowing more complex data retrieval. Advanced SQL features such as window functions enable operations like ranking rows, calculating running totals, and performing advanced analytics.

During interviews, candidates are often asked to write queries that solve real-world problems, such as finding duplicate records, calculating business metrics, ranking results, or identifying top-performing products.

Strong SQL skills allow analysts to efficiently extract insights from large datasets and generate meaningful business reports, making SQL a fundamental tool for both data analyst interviews and professional analytics work.

