---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH03-L11
title: "SQL Interview Questions (Basic → Advanced)"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH03
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-35-sql-interview-questions-basic-advanced"
---

**Summary.** SQL interview questions test the ability to retrieve, manipulate, and analyze data from databases.
**Prerequisites.** None recorded.

---

# SQL Interview Questions (Basic → Advanced)

## Explanation

SQL interview questions test the ability to retrieve, manipulate, and analyze data from databases.

### In simple terms:

SQL interview preparation helps us solve real data problems using queries.

## Key Concepts

## What Interviewers Check

### SQL interviews evaluate:

- Query writing ability

- Understanding of data

- Problem-solving approach

## Levels of Questions

### Basic Level

- SELECT

- WHERE

- ORDER BY

### Intermediate Level

- GROUP BY

- HAVING

- JOINS

### Advanced Level

- Subqueries

- Window functions

- CASE statements

## Important Topics

- Filtering

- Aggregation

- Joins

- Ranking

- Data transformation

## Real-Life Business Examples

### Example 1: Sales Data

### SQL helps us:

- Calculate total sales

- Identify top products

### Example 2: Employee Data

### SQL helps us:

- Analyze salaries

- Rank employees

### Example 3: Customer Data

### SQL helps us:

- Find top customers

- Analyze purchase behavior

## Step-by-Step Explanation

## Basic Level

### Q1: Get all data

```py
SELECT * FROM employees;
```

### Q2: Filter data

```py
SELECT * FROM employeesWHERE salary > 2000;
```

### Q3: Sort data

```py
SELECT * FROM employeesORDER BY salary DESC;
```

## Intermediate Level

### Q4: Total salary by department

```py
SELECT department, SUM(salary)FROM employeesGROUP BY department;
```

### Q5: Departments with salary greater than 5000

```py
SELECT department, SUM(salary)FROM employeesGROUP BY departmentHAVING SUM(salary) > 5000;
```

### Q6: Join tables

```py
SELECT e.name, d.department_nameFROM employees eINNER JOIN departments dON e.department_id = d.department_id;
```

## Advanced Level

### Q7: Subquery

```py
SELECT nameFROM employeesWHERE salary > ( SELECT AVG(salary) FROM employees);
```

### Q8: Rank employees

```py
SELECT name, salary,RANK() OVER (ORDER BY salary DESC) AS rankFROM employees;
```

### Q9: Running total

```py
SELECT date, SUM(sales)OVER (ORDER BY date) AS running_totalFROM sales;
```

## Tools / Techniques Used

## Tools

- MySQL

- PostgreSQL

## Techniques

- Query writing

- Aggregation

- Joins

- Window functions

## Common Mistakes

- Using incorrect join conditions

- Forgetting GROUP BY with aggregation

- Misusing HAVING instead of WHERE

- Not understanding the problem before writing query

- Lack of practice

## Interview Questions

### Q1: What is GROUP BY?

Answer: GROUP BY groups data based on a column and allows aggregation.

### Q2: What is JOIN?

Answer: JOIN combines data from multiple tables using a common column.

### Q3: Difference between WHERE and HAVING?

Answer: WHERE filters rows before grouping, HAVING filters after grouping.

### Q4: What is a subquery?

Answer: A subquery is a query inside another query.

### Q5: What is a window function?

Answer: Window functions perform calculations across rows without grouping them.

## Mini Practice Tasks

### Task 1

### Write a SELECT query

### Task 2

### Write a GROUP BY query

### Task 3

### Write a JOIN query

### Task 4

### Write a window function query

## Summary

## Final Interview Tip

### Instead of saying:

### “I know SQL”

### Say:

“SQL helps us retrieve, analyze, and manipulate data efficiently using joins, aggregations, and advanced functions.”

## Key Takeaways (recorded)

- SQL interviews focus on:
- Basic queries
- Joins
- Aggregation
- Advanced functions
- Key to success:
- Practice regularly
- Understand problem clearly
- Write clean queries

