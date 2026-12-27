---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01-L11
title: "SQL Aggregations"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-11-sql-aggregations"
---

**Summary.** SQL Aggregations are used to summarize data.
**Prerequisites.** None recorded.

---

# SQL Aggregations

## Explanation

SQL Aggregations are used to summarize data.

### In simple words:

### SQL aggregation functions help us calculate totals, averages, counts, and more

### Example:

A company has sales data.

### SQL helps us answer:

- Total sales

- Average sales

- Number of customers

## Key Concepts

## What are Aggregation Functions?

### Aggregation functions help us:

- Combine multiple rows

- Return a single result

## Important Aggregation Functions

### SUM

### SUM helps us calculate total

### COUNT

### COUNT helps us count rows

### AVG

### AVG helps us calculate average

### MAX

### MAX helps us find highest value

### MIN

### MIN helps us find lowest value

## GROUP BY

### GROUP BY helps us group data based on a column

### Example:

- Sales by product

- Sales by region

## HAVING

### HAVING helps us filter grouped data

### Difference:

- WHERE → filters before grouping

- HAVING → filters after grouping

## Real-Life Business Examples

### Example 1: Sales Analysis

### SQL helps us:

- Total sales by product

- Average sales by region

### Example 2: Employee Data

### SQL helps us:

- Count employees per department

- Max salary

### Example 3: Customer Analysis

### SQL helps us:

- Number of orders per customer

- High-value customers

## Step-by-Step Explanation

## SUM

```py
SELECT SUM(sales) FROM orders;
```

### SQL helps us calculate total sales

## COUNT

```py
SELECT COUNT(*) FROM customers;
```

### SQL helps us count total customers

## AVG

```py
SELECT AVG(sales) FROM orders;
```

### SQL helps us calculate average

## GROUP BY

```py
SELECT product, SUM(sales)FROM ordersGROUP BY product;
```

### SQL helps us:

- Group by product

- Calculate total sales

## HAVING

```py
SELECT product, SUM(sales)FROM ordersGROUP BY productHAVING SUM(sales) > 1000;
```

### SQL helps us:

- Filter grouped data

## WHERE vs HAVING

```py
SELECT product, SUM(sales)FROM ordersWHERE sales > 100GROUP BY productHAVING SUM(sales) > 500;
```

### SQL helps us:

- WHERE → filter rows

- HAVING → filter groups

## Tools / Techniques Used

## Tools

- MySQL

- PostgreSQL

## Techniques

- Aggregation

- Grouping

- Filtering

## Common Mistakes

### ❌ Using WHERE instead of HAVING

### Wrong results

### ❌ Forgetting GROUP BY

### Error

### ❌ Using non-aggregated column incorrectly

### Query fails

### ❌ Confusing COUNT(*) vs COUNT(column)

### Different results

### ❌ Not understanding grouping

### Wrong insights

## Interview Questions

### Q1: What are aggregation functions?

### Answer:

Aggregation functions help us summarize data by calculating values like SUM, COUNT, and AVG.

### Q2: What is GROUP BY?

### Answer:

GROUP BY helps us group data based on a column and perform aggregation on each group.

### Q3: What is HAVING?

### Answer:

HAVING helps us filter grouped data after aggregation.

### Q4: Difference between WHERE and HAVING?

### Answer:

- WHERE filters rows before grouping

- HAVING filters groups after aggregation

### Q5: What is COUNT(*)?

### Answer:

COUNT(*) helps us count all rows in a table.

## Mini Practice Tasks

### Task 1

### Write query:

### Total sales

### Task 2

### Write query:

### Count customers

### Task 3

### Write query:

### Sales by product

### Task 4

### Write query:

### Products with sales > 1000

## Summary

## Final Interview Tip

### Instead of saying:

### “I know GROUP BY”

### Say:

“Aggregation functions and GROUP BY help us summarize data, while HAVING helps us filter grouped results for business insights.”

## Key Takeaways (recorded)

- Aggregation functions help us summarize data
- Functions:
- SUM
- COUNT
- AVG
- MAX
- MIN
- GROUP BY helps us group data
- HAVING helps us filter grouped data

