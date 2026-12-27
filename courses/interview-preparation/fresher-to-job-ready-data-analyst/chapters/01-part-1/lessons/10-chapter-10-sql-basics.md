---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01-L10
title: "SQL Basics"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-10-sql-basics"
---

**Summary.** SQL (Structured Query Language) is used to work with data in databases.
**Prerequisites.** None recorded.

---

# SQL Basics

## Explanation

SQL (Structured Query Language) is used to work with data in databases.

### In simple words:

### SQL helps us talk to the database and get the data we need

### Example:

A database has thousands of records.

### SQL helps us:

- Get specific data

- Filter data

- Sort data

## Key Concepts

## What is SQL?

### SQL is a language used to:

- Retrieve data

- Filter data

- Sort data

## Basic SQL Commands

### SELECT

### SELECT helps us choose columns

### WHERE

### WHERE helps us filter data

### ORDER BY

### ORDER BY helps us sort data

## SQL Table Example

## Real-Life Business Examples

### Example 1: Sales Data

### SQL helps us:

- Get all sales records

- Filter high-value sales

### Example 2: Employee Database

### SQL helps us:

- Find employees with salary > 2000

- Sort employees by salary

### Example 3: Product Data

### SQL helps us:

- Retrieve product list

- Sort by price

## Step-by-Step Explanation

## SELECT (Retrieve Data)

### SELECT helps us get data from table

### Example:

```py
SELECT * FROM employees;
```

### Meaning:

- Get all columns

### Select specific columns:

```py
SELECT name, salary FROM employees;
```

## WHERE (Filter Data)

### WHERE helps us filter rows

### Example:

```py
SELECT * FROM employeesWHERE salary > 1500;
```

### Meaning:

- Get employees with salary greater than 1500

### Multiple conditions:

```py
SELECT * FROM employeesWHERE salary > 1500 AND name = 'A';
```

## ORDER BY (Sort Data)

### ORDER BY helps us sort results

### Example:

```py
SELECT * FROM employeesORDER BY salary ASC;
```

### ASC = ascending

```py
SELECT * FROM employeesORDER BY salary DESC;
```

### DESC = descending

## Combining All

```py
SELECT name, salaryFROM employeesWHERE salary > 1000ORDER BY salary DESC;
```

### SQL helps us:

- Select

- Filter

- Sort

## Tools / Techniques Used

## Tools

- MySQL

- PostgreSQL

- SQL Server

## Techniques

- Data retrieval

- Filtering

- Sorting

## Common Mistakes

### ❌ Forgetting WHERE condition

### Returns unwanted data

### ❌ Using wrong column name

### Error

### ❌ Confusing ASC and DESC

### Wrong sorting

### ❌ Not using quotes for text

### Error

### ❌ Using SELECT * unnecessarily

### Inefficient

## Interview Questions

### Q1: What is SQL?

### Answer:

SQL is a language used to retrieve, filter, and manipulate data in databases.

### Q2: What does SELECT do?

### Answer:

SELECT helps us retrieve data from a table.

### Q3: What is WHERE clause?

### Answer:

WHERE helps us filter data based on conditions.

### Q4: What is ORDER BY?

### Answer:

ORDER BY helps us sort data in ascending or descending order.

### Q5: Difference between ASC and DESC?

### Answer:

- ASC → ascending order

- DESC → descending order

## Mini Practice Tasks

### Task 1

### Write query:

### Get all data from table

### Task 2

### Write query:

### Get employees with salary > 2000

### Task 3

### Write query:

### Sort data by salary descending

### Task 4

### Combine:

### Filter + sort

## Summary

## Final Interview Tip

### Instead of saying:

### “I know SQL basics”

### Say:

“SQL helps us retrieve, filter, and sort data efficiently using commands like SELECT, WHERE, and ORDER BY.”

## Key Takeaways (recorded)

- SQL helps us retrieve and analyze data
- Basic commands:
- SELECT → retrieve
- WHERE → filter
- ORDER BY → sort
- Always:
- Use correct syntax
- Apply conditions properly

