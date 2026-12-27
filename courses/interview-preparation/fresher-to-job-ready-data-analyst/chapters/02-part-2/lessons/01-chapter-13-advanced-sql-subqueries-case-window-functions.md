---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH02-L01
title: "Advanced SQL (Subqueries, CASE, Window Functions)"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH02
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-13-advanced-sql-subqueries-case-window-functions"
---

**Summary.** Advanced SQL helps us solve complex data problems.
**Prerequisites.** None recorded.

---

# Advanced SQL (Subqueries, CASE, Window Functions)

## Explanation

Advanced SQL helps us solve complex data problems.

### In simple words:

### Advanced SQL features help us write smarter queries and get deeper insights

### Example:

### Basic SQL tells:

- Total sales

### Advanced SQL helps us:

- Top-selling products

- Rank customers

- Apply conditions

## Key Concepts

## What is Advanced SQL?

### Advanced SQL includes:

- Subqueries

- CASE statements

- Window functions

These help us perform complex analysis.

## Subquery

### A query inside another query

## CASE Statement

### CASE helps us apply conditions (like IF in Excel)

## Window Functions

### Window functions help us:

- Rank data

- Calculate running totals

- Compare rows

## Real-Life Business Examples

### Example 1: Top Customers

### SQL helps us:

- Find customers with highest spending

### Example 2: Employee Ranking

### SQL helps us:

- Rank employees by salary

### Example 3: Sales Trends

### SQL helps us:

- Calculate cumulative sales

## Step-by-Step Explanation

## Subquery

Subqueries help us use results of one query inside another.

### Example:

```py
SELECT nameFROM customersWHERE customer_id IN ( SELECT customer_id FROM orders WHERE amount > 500);
```

### SQL helps us:

- Find customers with high-value orders

## CASE Statement

CASE helps us apply conditions.

### Example:

```py
SELECT name,CASE WHEN salary > 2000 THEN 'High' ELSE 'Low'END AS salary_levelFROM employees;
```

### SQL helps us:

- Categorize data

## Window Function (RANK)

Window functions help us rank data.

### Example:

```py
SELECT name, salary,RANK() OVER (ORDER BY salary DESC) AS rankFROM employees;
```

### SQL helps us:

- Rank employees

## Running Total

```py
SELECT order_date, amount,SUM(amount) OVER (ORDER BY order_date) AS running_totalFROM orders;
```

### SQL helps us:

- Calculate cumulative values

## Partition (Group Inside Window)

```py
SELECT product, region, sales,SUM(sales) OVER (PARTITION BY region) AS region_totalFROM sales;
```

### SQL helps us:

- Analyze data within groups

## Tools / Techniques Used

## Tools

- MySQL

- PostgreSQL

## Techniques

- Nested queries

- Conditional logic

- Ranking and analytics

## Common Mistakes

### ❌ Wrong subquery logic

### Incorrect results

### ❌ Missing END in CASE

### Error

### ❌ Confusing GROUP BY with window functions

### Wrong output

### ❌ Not understanding partition

### Incorrect grouping

### ❌ Overcomplicating queries

### Hard to debug

## Interview Questions

### Q1: What is a subquery?

### Answer:

A subquery is a query inside another query used to perform complex filtering or calculations.

### Q2: What is CASE statement?

### Answer:

CASE helps us apply conditional logic in SQL, similar to IF in Excel.

### Q3: What are window functions?

### Answer:

Window functions help us perform calculations across rows without grouping, such as ranking and running totals.

### Q4: Difference between GROUP BY and window function?

### Answer:

- GROUP BY → combines rows

- Window function → keeps rows and adds calculations

### Q5: What is RANK?

### Answer:

RANK() helps us assign ranking to rows based on a condition.

## Mini Practice Tasks

### Task 1

### Write subquery:

### Find customers with orders > 1000

### Task 2

### Use CASE:

### Categorize sales (High/Low)

### Task 3

### Use RANK:

### Rank products by sales

### Task 4

### Write query:

### Running total of sales

## Summary

## Final Interview Tip

### Instead of saying:

### “I know advanced SQL”

### Say:

“Advanced SQL features like subqueries, CASE, and window functions help us perform complex analysis such as ranking, categorization, and cumulative calculations.”

## Key Takeaways (recorded)

- Advanced SQL helps us solve complex problems
- Key topics:
- Subqueries
- CASE
- Window functions
- Window functions help us:
- Rank
- Calculate running totals
- Analyze groups

