---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L12
title: "Subqueries"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-24-subqueries"
---

**Summary.** Subqueries are one of the most powerful SQL concepts.
**Prerequisites.** None recorded.

---

# Subqueries

Subqueries are one of the most powerful SQL concepts.

They allow one query to use the result of another query.

### Interviewers frequently ask:

- What is a Subquery?

- Why are Subqueries used?

- What are the types of Subqueries?

- What is a Single-Row Subquery?

- What is a Multiple-Row Subquery?

- What is a Correlated Subquery?

- Can Subqueries be used in SELECT?

- Can Subqueries be used in FROM?

- Can Subqueries be used in WHERE?

## What is a Subquery?

## Definition

A Subquery is a query written inside another SQL query.

### It is also called:

### Nested QueryorInner Query

## Basic Structure

```py
SELECT column_nameFROM table_nameWHERE column_name =( SELECT column_name FROM another_table);
```

The inner query executes first.

The outer query uses the result.

## Important Interview Questions

- What is a Subquery?

- Why is a Subquery used?

## Short Interview Answer

A Subquery is a query inside another query whose result is used by the outer query.

## Quick Revision Sheet

### Outer Query↓Uses↓Inner Query Result

## Why Are Subqueries Needed?

Sometimes information needed for filtering is not known beforehand.

### Example:

Find employees earning more than average salary.

Average salary must be calculated first.

Then employees can be filtered.

This requires two steps.

Subqueries make this possible.

## Important Interview Questions

- Why are Subqueries useful?

## Short Interview Answer

Subqueries allow one query to use results produced by another query.

## Example: Average Salary

## Employee Table

### Average Salary:

```py
SELECT AVG(Salary)FROM Employees;
```

### Result:

### 56666

### Find employees above average:

```py
SELECT Name, SalaryFROM EmployeesWHERE Salary >( SELECT AVG(Salary) FROM Employees);
```

### Output:

## Important Interview Questions

- Explain a Subquery example.

## Short Interview Answer

The inner query calculates the average salary and the outer query finds employees above that value.

## Types of Subqueries

### Main types:

### Single-Row Subquery

### Multiple-Row Subquery

### Correlated Subquery

## Quick Revision Sheet

### Single RowMultiple RowCorrelated

## Single-Row Subquery

## Definition

Returns only one value.

## Example

```py
SELECT *FROM EmployeesWHERE Salary >( SELECT AVG(Salary) FROM Employees);
```

AVG returns one value.

## Important Interview Questions

- What is a Single-Row Subquery?

## Short Interview Answer

A Single-Row Subquery returns one value.

## Quick Revision Sheet

### Subquery↓One Value

## Multiple-Row Subquery

## Definition

Returns multiple values.

## Example Table

### Managers

### Query:

```py
SELECT *FROM EmployeesWHERE Department IN( SELECT Department FROM Managers);
```

### Subquery returns:

### AIHR

Multiple values returned.

## Important Interview Questions

- What is a Multiple-Row Subquery?

## Short Interview Answer

A Multiple-Row Subquery returns more than one value.

## Quick Revision Sheet

### Subquery↓Many Values

## Correlated Subquery

One of the most important interview topics.

## Definition

A Correlated Subquery depends on values from the outer query.

### Unlike normal subqueries:

### Outer Query↔Inner Query

Both interact.

## Example

```py
SELECT NameFROM Employees E1WHERE Salary >( SELECT AVG(Salary) FROM Employees E2 WHERE E1.Department = E2.Department);
```

### Meaning:

Find employees earning above the average salary of their department.

## Important Interview Questions

- What is a Correlated Subquery?

## Short Interview Answer

A Correlated Subquery uses values from the outer query and executes repeatedly.

## Quick Revision Sheet

### Outer Query↓Inner Query↓Repeated Execution

## Subquery in WHERE Clause

Most common usage.

## Example

```py
SELECT *FROM EmployeesWHERE Salary >( SELECT AVG(Salary) FROM Employees);
```

The WHERE clause uses the subquery result.

## Important Interview Questions

- Where are Subqueries commonly used?

## Short Interview Answer

Subqueries are commonly used inside WHERE clauses.

## Subquery with IN

## Example

```py
SELECT *FROM EmployeesWHERE Department IN( SELECT Department FROM Managers);
```

Useful when multiple values are returned.

## Important Interview Questions

- Why combine IN with Subqueries?

## Short Interview Answer

IN allows filtering using multiple values returned by a subquery.

## Subquery in FROM Clause

## Definition

A subquery can act as a temporary table.

## Example

```py
SELECT AVG(Salary)FROM( SELECT Salary FROM Employees) AS TempTable;
```

### The subquery becomes:

### Temporary Table

## Important Interview Questions

- Can a Subquery be used in FROM?

## Short Interview Answer

Yes, subqueries can create temporary tables in the FROM clause.

## Subquery in SELECT Clause

## Example

```py
SELECT Name,( SELECT AVG(Salary) FROM Employees) AS AverageSalaryFROM Employees;
```

### Output:

## Important Interview Questions

- Can a Subquery be used in SELECT?

## Short Interview Answer

Yes, subqueries can generate calculated values in SELECT.

## EXISTS with Subqueries

## Definition

EXISTS checks whether rows exist.

## Example

```py
SELECT *FROM Departments DWHERE EXISTS( SELECT * FROM Employees E WHERE D.Department_ID = E.Department_ID);
```

Returns departments that have employees.

## Important Interview Questions

- What does EXISTS do?

## Short Interview Answer

EXISTS checks whether a subquery returns rows.

## Quick Revision Sheet

### Rows Exist?↓TRUE

## SQL Execution Order

### Example:

```py
SELECT NameFROM EmployeesWHERE Salary >( SELECT AVG(Salary) FROM Employees);
```

### Execution:

### Inner Query↓Outer Query

The subquery executes first.

## Important Interview Questions

- Which query executes first?

## Short Interview Answer

The inner query executes before the outer query.

## Real-World AI/ML Example

### Customer Table

### Find customers above average purchase:

```py
SELECT *FROM CustomersWHERE Purchase >( SELECT AVG(Purchase) FROM Customers);
```

### Useful for:

- Customer Segmentation

- Data Analysis

- Feature Engineering

## Important Interview Questions

- Why are Subqueries useful in AI/ML?

## Short Interview Answer

Subqueries help create advanced filters and analytical features.

## Common Mistakes

## Returning Multiple Values with =

### Wrong:

### WHERE Department =( SELECT Department FROM Managers)

If multiple rows exist.

### Correct:

### WHERE Department IN( SELECT Department FROM Managers)

## Forgetting Alias in FROM Subquery

### Wrong:

### FROM( SELECT Salary FROM Employees)

### Correct:

### FROM( SELECT Salary FROM Employees) AS TempTable

## Important Interview Questions

- Common Subquery mistakes?

## Short Interview Answer

Using = with multiple values and missing aliases are common mistakes.

## Advantages of Subqueries

## Definition

Benefits of Subqueries.

### Flexible Queries

### Better Filtering

### Complex Analysis

### Dynamic Conditions

## Important Interview Questions

- Advantages of Subqueries?

## Short Interview Answer

Subqueries enable powerful and flexible SQL queries.

## Quick Revision Sheet

### ✓ Flexibility✓ Advanced Filtering✓ Analysis

## Frequently Asked Interview Questions

## Q1. What is a Subquery?

### Answer

A query inside another query.

## Q2. Why are Subqueries used?

### Answer

To use the result of one query inside another.

## Q3. What is a Single-Row Subquery?

### Answer

A subquery returning one value.

## Q4. What is a Multiple-Row Subquery?

### Answer

A subquery returning multiple values.

## Q5. What is a Correlated Subquery?

### Answer

A subquery that depends on the outer query.

## Q6. Can Subqueries be used in WHERE?

### Answer

Yes.

## Q7. Can Subqueries be used in FROM?

### Answer

Yes.

## Q8. Can Subqueries be used in SELECT?

### Answer

Yes.

## Q9. What does EXISTS do?

### Answer

Checks whether rows exist.

## Q10. Which query executes first?

### Answer

The inner query.

## Chapter 11.7 Quick Revision Sheet

Subquery↓Query Inside QueryTypes:Single RowMultiple RowCorrelatedLocations:WHEREFROMSELECTExecution:Inner Query↓Outer QueryEXISTS↓Check Rows

## Ultimate Interview Cheat Sheet

SubqueryDefinition:Query Inside QueryUses:FilteringAnalysisDynamic ConditionsTypes:Single RowMultiple RowCorrelatedImportant Keywords:INEXISTSInterview Tip:Subquery=Result Used By Another Query

## Top Interview Questions from Chapter 11.7

- What is a Subquery?

- Why are Subqueries used?

- What is a Single-Row Subquery?

- What is a Multiple-Row Subquery?

- What is a Correlated Subquery?

- Can Subqueries be used in WHERE?

- Can Subqueries be used in FROM?

- Can Subqueries be used in SELECT?

- What does EXISTS do?

- Which query executes first?

### Model Answer

### What is a Correlated Subquery?

A Correlated Subquery is a subquery that depends on values from the outer query. Unlike regular subqueries, it executes repeatedly for each row processed by the outer query.

### Progress Check

✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY✓ Chapter 11.4 GROUP BY✓ Chapter 11.5 HAVING Clause✓ Chapter 11.6 JOINs✓ Chapter 11.7 Subqueries

