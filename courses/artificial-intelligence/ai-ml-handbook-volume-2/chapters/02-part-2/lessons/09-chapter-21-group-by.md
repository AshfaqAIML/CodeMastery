---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L09
title: "GROUP BY"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 9
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-21-group-by"
---

**Summary.** GROUP BY is one of the most important SQL clauses for data analysis.
**Prerequisites.** None recorded.

---

# GROUP BY

GROUP BY is one of the most important SQL clauses for data analysis.

In real-world databases, we often need summaries instead of individual records.

### Examples:

- Total sales per country

- Number of employees per department

- Average salary by team

- Maximum purchase per customer group

GROUP BY helps create these summaries.

### Interviewers frequently ask:

- What is GROUP BY?

- Why is GROUP BY used?

- What are Aggregate Functions?

- How does GROUP BY work?

- What is COUNT()?

- What is SUM()?

- What is AVG()?

- Difference between WHERE and GROUP BY?

## What is GROUP BY?

## Definition

GROUP BY groups rows that have the same values into summary groups.

## Example Table

### Instead of viewing all records individually:

### AIAIAIHRHR

### GROUP BY creates groups:

### AI GroupHR Group

## Important Interview Questions

- What is GROUP BY?

- Why is GROUP BY used?

## Short Interview Answer

GROUP BY combines rows with the same values into groups for analysis and aggregation.

## Quick Revision Sheet

### Rows↓Groups↓Summary

## Why is GROUP BY Important?

### Without GROUP BY:

```py
SELECT DepartmentFROM Employees;
```

### Output:

### AIHRAIHRAI

### With GROUP BY:

```py
SELECT DepartmentFROM EmployeesGROUP BY Department;
```

### Output:

### AIHR

## Important Interview Questions

- Why is GROUP BY useful?

## Short Interview Answer

GROUP BY organizes records into meaningful categories for analysis.

## What are Aggregate Functions?

## Definition

Aggregate Functions perform calculations on groups of rows.

### Common aggregate functions:

### COUNT()

### SUM()

### AVG()

### MIN()

### MAX()

## Important Interview Questions

- What are Aggregate Functions?

## Short Interview Answer

Aggregate functions calculate summary statistics from multiple rows.

## Quick Revision Sheet

### COUNTSUMAVGMINMAX

## COUNT()

## Definition

Counts the number of rows.

## Example Table

### Query:

```py
SELECT COUNT(*)FROM Employees;
```

### Output:

### 4

## Important Interview Questions

- What does COUNT() do?

## Short Interview Answer

COUNT() returns the number of rows.

## Quick Revision Sheet

### COUNT()↓Number Of Rows

## COUNT() with GROUP BY

## Example

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY Department;
```

### Output:

## Important Interview Questions

- How does COUNT() work with GROUP BY?

## Short Interview Answer

COUNT() calculates row counts within each group.

## SUM()

## Definition

Adds values together.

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

SUM() calculates the total of numeric values.

## Quick Revision Sheet

### SUM()↓Total

## SUM() with GROUP BY

## Example

```py
SELECT Department,SUM(Salary)FROM EmployeesGROUP BY Department;
```

### Output:

## Important Interview Questions

- How does SUM() work with GROUP BY?

## Short Interview Answer

SUM() calculates totals within each group.

## AVG()

## Definition

Calculates the average value.

## Example

```py
SELECT AVG(Salary)FROM Employees;
```

### Output:

### 50000

## Important Interview Questions

- What does AVG() do?

## Short Interview Answer

AVG() calculates the average of numeric values.

## Quick Revision Sheet

### AVG()↓Average

## AVG() with GROUP BY

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY Department;
```

### Output:

## Important Interview Questions

- How does AVG() work with GROUP BY?

## Short Interview Answer

AVG() calculates averages within each group.

## MIN()

## Definition

Returns the smallest value.

## Example

```py
SELECT MIN(Salary)FROM Employees;
```

### Output:

### 40000

## Important Interview Questions

- What does MIN() do?

## Short Interview Answer

MIN() returns the smallest value.

## Quick Revision Sheet

### MIN()↓Smallest Value

## MAX()

## Definition

Returns the largest value.

## Example

```py
SELECT MAX(Salary)FROM Employees;
```

### Output:

### 60000

## Important Interview Questions

- What does MAX() do?

## Short Interview Answer

MAX() returns the largest value.

## Quick Revision Sheet

### MAX()↓Largest Value

## Using Multiple Aggregate Functions

## Example

```py
SELECTCOUNT(*),SUM(Salary),AVG(Salary),MIN(Salary),MAX(Salary)FROM Employees;
```

### Output:

### CountTotalAverageMinimumMaximum

## Important Interview Questions

- Can multiple aggregate functions be used together?

## Short Interview Answer

Yes, multiple aggregate functions can be used in a single query.

## GROUP BY with Multiple Columns

## Example Table

### Query:

```py
SELECT Department, City,COUNT(*)FROM EmployeesGROUP BY Department, City;
```

### Output:

## Important Interview Questions

- Can GROUP BY use multiple columns?

## Short Interview Answer

Yes, GROUP BY can group records using multiple columns.

## Quick Revision Sheet

### Column1+Column2↓Grouping

## GROUP BY with WHERE

## Example

```py
SELECT Department,COUNT(*)FROM EmployeesWHERE Salary > 40000GROUP BY Department;
```

### Workflow:

### WHERE↓GROUP BY↓Aggregation

## Important Interview Questions

- Can GROUP BY be used with WHERE?

## Short Interview Answer

Yes, WHERE filters rows before grouping occurs.

## SQL Execution Order (Simplified)

### Query:

```py
SELECT Department,COUNT(*)FROM EmployeesWHERE Salary > 40000GROUP BY Department;
```

### Execution:

### FROM↓WHERE↓GROUP BY↓SELECT

## Important Interview Questions

- When does GROUP BY execute?

## Short Interview Answer

GROUP BY executes after WHERE filtering and before SELECT output.

## Real-World AI/ML Example

### Customer Table

### Query:

```py
SELECT Country,SUM(Purchase)FROM CustomersGROUP BY Country;
```

### Output:

### Useful for:

- Customer Analytics

- Business Intelligence

- Data Analysis

## Important Interview Questions

- Why is GROUP BY useful in AI/ML?

## Short Interview Answer

GROUP BY helps summarize and analyze large datasets efficiently.

## Common Mistakes

## Missing GROUP BY Column

### Wrong:

```py
SELECT Department,COUNT(*)FROM Employees;
```

### Correct:

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY Department;
```

## Grouping Wrong Column

Using incorrect grouping criteria produces misleading results.

## Important Interview Questions

- Common GROUP BY mistakes?

## Short Interview Answer

Missing grouping columns and incorrect grouping criteria are common mistakes.

## Advantages of GROUP BY

## Definition

Benefits of grouping.

### Data Summarization

### Better Analysis

### Faster Reporting

### Business Insights

## Important Interview Questions

- Advantages of GROUP BY?

## Short Interview Answer

GROUP BY helps summarize data and generate meaningful insights.

## Quick Revision Sheet

### ✓ Summarization✓ Analysis✓ Reporting

## Frequently Asked Interview Questions

## Q1. What is GROUP BY?

### Answer

A clause used to group rows with similar values.

## Q2. Why is GROUP BY used?

### Answer

To summarize and analyze data.

## Q3. What is COUNT()?

### Answer

Counts rows.

## Q4. What is SUM()?

### Answer

Calculates totals.

## Q5. What is AVG()?

### Answer

Calculates averages.

## Q6. What is MIN()?

### Answer

Returns the smallest value.

## Q7. What is MAX()?

### Answer

Returns the largest value.

## Q8. Can GROUP BY use multiple columns?

### Answer

Yes.

## Q9. Can GROUP BY be used with WHERE?

### Answer

Yes.

## Q10. Why is GROUP BY important?

### Answer

It summarizes data for analysis and reporting.

## Chapter 11.4 Quick Revision Sheet

GROUP BY↓Group Records↓SummaryAggregate Functions:COUNT()RowsSUM()TotalAVG()AverageMIN()SmallestMAX()LargestWorkflow:WHERE↓GROUP BY↓Aggregation

## Ultimate Interview Cheat Sheet

GROUP BYDefinition:Group Similar RowsPurpose:SummarizationFunctions:COUNT()SUM()AVG()MIN()MAX()Example:SELECT Department,COUNT(*)FROM EmployeesGROUP BY Department;Interview Tip:GROUP BY=Most Important SQL Analysis Clause

## Top Interview Questions from Chapter 11.4

- What is GROUP BY?

- Why is GROUP BY used?

- What are Aggregate Functions?

- What does COUNT() do?

- What does SUM() do?

- What does AVG() do?

- What does MIN() do?

- What does MAX() do?

- Can GROUP BY use multiple columns?

- Can GROUP BY be used with WHERE?

### Model Answer

### What is GROUP BY in SQL?

GROUP BY is a SQL clause used to group rows that have the same values in specified columns. It is commonly used with aggregate functions such as COUNT(), SUM(), AVG(), MIN(), and MAX() to summarize data.

### Progress Check

✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY✓ Chapter 11.4 GROUP BY

