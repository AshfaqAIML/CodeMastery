---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH03-L01
title: "Aggregation Functions"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH03
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-25-aggregation-functions"
---

**Summary.** Aggregation Functions are among the most frequently used SQL functions.
**Prerequisites.** None recorded.

---

# Aggregation Functions

Aggregation Functions are among the most frequently used SQL functions.

They help summarize large amounts of data into meaningful statistics.

### In AI/ML, Data Science, and Data Analytics, aggregation functions are heavily used for:

- Data Exploration

- Feature Engineering

- Business Reporting

- Statistical Analysis

- Dashboard Creation

### Interviewers frequently ask:

- What are Aggregate Functions?

- What does COUNT() do?

- What does SUM() do?

- What does AVG() do?

- What does MIN() do?

- What does MAX() do?

- Can aggregate functions be used with WHERE?

- Can aggregate functions be used with GROUP BY?

- Can aggregate functions be used with HAVING?

## What are Aggregate Functions?

## Definition

Aggregate Functions perform calculations on multiple rows and return a single result.

## Example

### Employee Salaries:

### Aggregate Function:

```py
SELECT AVG(Salary)FROM Employees;
```

### Output:

### 50000

Multiple rows become one result.

## Important Interview Questions

- What are Aggregate Functions?

## Short Interview Answer

Aggregate functions calculate summary values from multiple rows.

## Quick Revision Sheet

### Many Rows↓One Result

## COUNT()

## Definition

COUNT() counts the number of rows.

## Syntax

```py
SELECT COUNT(*)FROM Employees;
```

## Example

### Query:

```py
SELECT COUNT(*)FROM Employees;
```

### Output:

### 3

## Important Interview Questions

- What does COUNT() do?

## Short Interview Answer

COUNT() returns the total number of rows.

## Quick Revision Sheet

### COUNT()↓Number Of Rows

## COUNT(column_name)

## Example

### Query:

```py
SELECT COUNT(Phone)FROM Employees;
```

### Output:

### 2

NULL values are ignored.

## Important Interview Questions

- Difference between COUNT(*) and COUNT(column)?

## Short Interview Answer

COUNT(*) counts all rows, while COUNT(column) ignores NULL values.

## SUM()

## Definition

SUM() calculates the total of numeric values.

## Example

### Query:

```py
SELECT SUM(Salary)FROM Employees;
```

### Output:

### 150000

## Important Interview Questions

- What does SUM() do?

## Short Interview Answer

SUM() adds numeric values together.

## Quick Revision Sheet

### SUM()↓Total

## AVG()

## Definition

AVG() calculates the average value.

## Example

```py
SELECT AVG(Salary)FROM Employees;
```

### Output:

### 50000

### Calculation:

### (40000 + 50000 + 60000)÷3

## Important Interview Questions

- What does AVG() do?

## Short Interview Answer

AVG() calculates the average of numeric values.

## Quick Revision Sheet

### AVG()↓Average

## MIN()

## Definition

MIN() returns the smallest value.

## Example

```py
SELECT MIN(Salary)FROM Employees;
```

### Output:

### 40000

## Important Interview Questions

- What does MIN() do?

## Short Interview Answer

MIN() returns the smallest value in a column.

## Quick Revision Sheet

### MIN()↓Smallest

## MAX()

## Definition

MAX() returns the largest value.

## Example

```py
SELECT MAX(Salary)FROM Employees;
```

### Output:

### 60000

## Important Interview Questions

- What does MAX() do?

## Short Interview Answer

MAX() returns the largest value in a column.

## Quick Revision Sheet

### MAX()↓Largest

## Using Multiple Aggregate Functions Together

## Example

```py
SELECTCOUNT(*),SUM(Salary),AVG(Salary),MIN(Salary),MAX(Salary)FROM Employees;
```

### Output:

## Important Interview Questions

- Can multiple aggregate functions be used together?

## Short Interview Answer

Yes, multiple aggregate functions can be used in the same query.

## Aggregate Functions with WHERE

## Example

```py
SELECT AVG(Salary)FROM EmployeesWHERE Department='AI';
```

### Workflow:

### WHERE↓Filter Rows↓AVG()

## Important Interview Questions

- Can aggregate functions be used with WHERE?

## Short Interview Answer

Yes, WHERE filters rows before aggregation.

## Quick Revision Sheet

### WHERE↓Aggregate Function

## Aggregate Functions with GROUP BY

Very important interview topic.

## Example

### Query:

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY Department;
```

### Output:

## Important Interview Questions

- Why are aggregate functions used with GROUP BY?

## Short Interview Answer

GROUP BY allows aggregate calculations for each group separately.

## Quick Revision Sheet

### GROUP BY↓Aggregate Per Group

## Aggregate Functions with HAVING

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY DepartmentHAVING AVG(Salary) > 40000;
```

### Output:

## Important Interview Questions

- Why use HAVING with aggregate functions?

## Short Interview Answer

HAVING filters groups using aggregate results.

## Quick Revision Sheet

### GROUP BY↓Aggregate↓HAVING

## Aggregate Functions and NULL Values

## Example Table

### Query:

```py
SELECT AVG(Salary)FROM Employees;
```

### Calculation:

### (40000 + 60000)÷2

NULL is ignored.

## Important Interview Questions

- Do aggregate functions ignore NULL values?

## Short Interview Answer

Most aggregate functions ignore NULL values.

## SQL Execution Order

### Query:

```py
SELECT Department,AVG(Salary)FROM EmployeesWHERE Salary > 20000GROUP BY DepartmentHAVING AVG(Salary) > 40000;
```

### Execution:

### FROM↓WHERE↓GROUP BY↓Aggregation↓HAVING↓SELECT

## Important Interview Questions

- When are aggregate functions calculated?

## Short Interview Answer

Aggregate functions are calculated after GROUP BY processing.

## Real-World AI/ML Example

### Customer Table

### Query:

```py
SELECT Country,SUM(Purchase),AVG(Purchase)FROM CustomersGROUP BY Country;
```

### Output:

### Useful for:

- Customer Segmentation

- Business Analytics

- Feature Engineering

## Important Interview Questions

- Why are aggregate functions useful in AI/ML?

## Short Interview Answer

Aggregate functions help summarize and analyze large datasets efficiently.

## Common Mistakes

## Using Aggregate Function in WHERE

### Wrong:

### WHERE AVG(Salary) > 50000

### Correct:

### HAVING AVG(Salary) > 50000

## Forgetting GROUP BY

### Wrong:

```py
SELECT Department,AVG(Salary)FROM Employees;
```

### Correct:

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY Department;
```

## Important Interview Questions

- Common aggregation mistakes?

## Short Interview Answer

Using aggregates in WHERE and forgetting GROUP BY are common mistakes.

## Advantages of Aggregate Functions

## Definition

Benefits.

### Data Summarization

### Reporting

### Analytics

### Business Insights

### Feature Engineering

## Important Interview Questions

- Advantages of aggregate functions?

## Short Interview Answer

Aggregate functions simplify large datasets into useful summary information.

## Quick Revision Sheet

### ✓ Summaries✓ Analytics✓ Reporting

## Frequently Asked Interview Questions

## Q1. What are Aggregate Functions?

### Answer

Functions that summarize multiple rows into one result.

## Q2. What does COUNT() do?

### Answer

Counts rows.

## Q3. What does SUM() do?

### Answer

Calculates totals.

## Q4. What does AVG() do?

### Answer

Calculates averages.

## Q5. What does MIN() do?

### Answer

Returns the smallest value.

## Q6. What does MAX() do?

### Answer

Returns the largest value.

## Q7. Do aggregate functions ignore NULL values?

### Answer

Most aggregate functions ignore NULL values.

## Q8. Can aggregate functions be used with WHERE?

### Answer

Yes, after row filtering.

## Q9. Can aggregate functions be used with GROUP BY?

### Answer

Yes.

## Q10. Can aggregate functions be used with HAVING?

### Answer

Yes.

## Chapter 11.8 Quick Revision Sheet

Aggregate Functions↓Summary StatisticsCOUNT()RowsSUM()TotalAVG()AverageMIN()SmallestMAX()LargestWorkflow:WHERE↓GROUP BY↓Aggregate↓HAVING

## Ultimate Interview Cheat Sheet

Aggregate FunctionsPurpose:Summarize DataFunctions:COUNT()SUM()AVG()MIN()MAX()COUNT(*)All RowsCOUNT(Column)Ignore NULLImportant Combination:GROUP BY+Aggregate FunctionsInterview Tip:Aggregate Functions=Most Important SQL Analysis Tools

## Top Interview Questions from Chapter 11.8

- What are Aggregate Functions?

- What does COUNT() do?

- What does SUM() do?

- What does AVG() do?

- What does MIN() do?

- What does MAX() do?

- Do aggregate functions ignore NULL values?

- Can aggregate functions be used with WHERE?

- Can aggregate functions be used with GROUP BY?

- Can aggregate functions be used with HAVING?

### Model Answer

### What are Aggregate Functions in SQL?

Aggregate Functions are SQL functions that perform calculations on multiple rows and return a single summarized result. Common aggregate functions include COUNT(), SUM(), AVG(), MIN(), and MAX().

## Part 11 Completed ✅

✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY✓ Chapter 11.4 GROUP BY✓ Chapter 11.5 HAVING Clause✓ Chapter 11.6 JOINs✓ Chapter 11.7 Subqueries✓ Chapter 11.8 Aggregation Functions

