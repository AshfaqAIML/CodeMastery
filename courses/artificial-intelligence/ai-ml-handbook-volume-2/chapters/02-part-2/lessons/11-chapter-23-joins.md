---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L11
title: "JOINs"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-23-joins"
---

**Summary.** JOINs are among the most important SQL concepts.
**Prerequisites.** None recorded.

---

# JOINs

JOINs are among the most important SQL concepts.

In real-world databases, data is usually stored across multiple tables.

To retrieve related information, we use JOINs.

### Interviewers frequently ask:

- What is a JOIN?

- Why are JOINs needed?

- What is an INNER JOIN?

- What is a LEFT JOIN?

- What is a RIGHT JOIN?

- What is a FULL JOIN?

- Difference between JOIN and UNION?

- Which JOIN is most commonly used?

## What is a JOIN?

## Definition

A JOIN combines rows from two or more tables based on a related column.

## Why JOINs Are Needed

In database design, information is often split into multiple tables.

### Example:

### Employees Table

### Departments Table

### To see employee names and departments together:

### Employees+Departments

We use a JOIN.

## Important Interview Questions

- What is a JOIN?

- Why are JOINs used?

## Short Interview Answer

A JOIN combines related data from multiple tables using a common column.

## Quick Revision Sheet

### Table A+Table B↓JOIN

## Types of JOINs

### The four main JOINs are:

### INNER JOIN

### LEFT JOIN

### RIGHT JOIN

### FULL JOIN

## Quick Overview

### INNERMatching RowsLEFTAll Left RowsRIGHTAll Right RowsFULLAll Rows

## What is an INNER JOIN?

## Definition

INNER JOIN returns only rows that match in both tables.

## Example Tables

### Employees

### Departments

### Query:

```py
SELECT Name, DepartmentFROM EmployeesINNER JOIN DepartmentsON Employees.Employee_ID =Departments.Employee_ID;
```

### Output:

Kamraan is excluded because no match exists.

## Visualization

### Table A ∩ Table B

## Important Interview Questions

- What is INNER JOIN?

## Short Interview Answer

INNER JOIN returns only matching records from both tables.

## Quick Revision Sheet

### INNER JOIN↓Common Rows

## What is a LEFT JOIN?

## Definition

### LEFT JOIN returns:

- All rows from the left table

- Matching rows from the right table

## Example

### Query:

```py
SELECT Name, DepartmentFROM EmployeesLEFT JOIN DepartmentsON Employees.Employee_ID =Departments.Employee_ID;
```

### Output:

Kamraan remains because LEFT JOIN keeps all left table rows.

## Visualization

### All Left+Matching Right

## Important Interview Questions

- What is LEFT JOIN?

## Short Interview Answer

LEFT JOIN returns all rows from the left table and matching rows from the right table.

## Quick Revision Sheet

### LEFT JOIN↓Keep Left Table

## What is a RIGHT JOIN?

## Definition

### RIGHT JOIN returns:

- All rows from the right table

- Matching rows from the left table

## Example

### Departments

### Query:

```py
SELECT Name, DepartmentFROM EmployeesRIGHT JOIN DepartmentsON Employees.Employee_ID =Departments.Employee_ID;
```

### Output:

Finance remains because RIGHT JOIN keeps all right table rows.

## Visualization

### Matching Left+All Right

## Important Interview Questions

- What is RIGHT JOIN?

## Short Interview Answer

RIGHT JOIN returns all rows from the right table and matching rows from the left table.

## Quick Revision Sheet

### RIGHT JOIN↓Keep Right Table

## What is a FULL JOIN?

## Definition

FULL JOIN returns all rows from both tables.

Matching rows are merged.

Non-matching rows contain NULL values.

## Example

### Output:

## Visualization

### All Left+All Right

## Important Interview Questions

- What is FULL JOIN?

## Short Interview Answer

FULL JOIN returns all records from both tables.

## Quick Revision Sheet

### FULL JOIN↓Everything

## Visual Comparison of JOINs

INNER JOINOnly MatchesLEFT JOINAll Left + MatchesRIGHT JOINAll Right + MatchesFULL JOINEverything

## JOIN Condition (ON)

## Definition

The ON clause specifies how tables are connected.

## Example

### ON Employees.Employee_ID =Departments.Employee_ID

### The common column is:

### Employee_ID

## Important Interview Questions

- What is the ON clause?

## Short Interview Answer

The ON clause specifies the matching condition between tables.

## Multiple JOINs

Real databases often use multiple tables.

## Example

```py
SELECT *FROM EmployeesINNER JOIN DepartmentsON Employees.Employee_ID =Departments.Employee_IDINNER JOIN SalariesON Employees.Employee_ID =Salaries.Employee_ID;
```

Combines three tables.

## Important Interview Questions

- Can multiple JOINs be used?

## Short Interview Answer

Yes, SQL supports joining multiple tables.

## JOIN vs UNION

A very common interview question.

## Example

### JOIN:

### Name + Department

### UNION:

### Query1 Results+Query2 Results

## Important Interview Questions

- Difference between JOIN and UNION?

## Short Interview Answer

JOIN combines columns from related tables, while UNION combines rows from query results.

## Quick Revision Sheet

### JOIN↓ColumnsUNION↓Rows

## SQL Execution Order for JOINs

### Example:

```py
SELECT Name, DepartmentFROM EmployeesINNER JOIN DepartmentsON Employees.Employee_ID =Departments.Employee_IDWHERE Department='AI';
```

### Execution:

### FROM↓JOIN↓ON↓WHERE↓SELECT

## Important Interview Questions

- How are JOIN queries executed?

## Short Interview Answer

SQL first combines tables using JOIN and then applies filtering conditions.

## Real-World AI/ML Example

### Customers Table

### Orders Table

### Query:

```py
SELECT Name, PurchaseFROM CustomersINNER JOIN OrdersON Customers.Customer_ID =Orders.Customer_ID;
```

### Output:

### Useful for:

- Customer Analytics

- Sales Reports

- ML Feature Engineering

## Important Interview Questions

- Why are JOINs important in AI/ML?

## Short Interview Answer

JOINs combine data from multiple tables for feature creation and analysis.

## Common Mistakes

## Missing ON Clause

### Wrong:

```py
SELECT *FROM EmployeesJOIN Departments;
```

Can create unwanted results.

### Correct:

```py
SELECT *FROM EmployeesJOIN DepartmentsON Employees.Employee_ID =Departments.Employee_ID;
```

## Joining Wrong Columns

Incorrect join conditions can create duplicate or incorrect records.

## Important Interview Questions

- Common JOIN mistakes?

## Short Interview Answer

Missing ON conditions and incorrect join columns are common mistakes.

## Advantages of JOINs

## Definition

Benefits of JOINs.

### Combine Related Data

### Better Analysis

### Feature Engineering

### Reporting

### Reduced Data Duplication

## Important Interview Questions

- Advantages of JOINs?

## Short Interview Answer

JOINs enable combining related data for analysis and reporting.

## Quick Revision Sheet

### ✓ Combine Data✓ Analysis✓ Reporting

## Frequently Asked Interview Questions

## Q1. What is a JOIN?

### Answer

A method for combining data from multiple tables.

## Q2. Why are JOINs used?

### Answer

To retrieve related information stored in different tables.

## Q3. What is INNER JOIN?

### Answer

Returns only matching records.

## Q4. What is LEFT JOIN?

### Answer

Returns all rows from the left table and matching rows from the right table.

## Q5. What is RIGHT JOIN?

### Answer

Returns all rows from the right table and matching rows from the left table.

## Q6. What is FULL JOIN?

### Answer

Returns all rows from both tables.

## Q7. What is the ON clause?

### Answer

Defines the matching condition between tables.

## Q8. Can multiple JOINs be used?

### Answer

Yes.

## Q9. Difference between JOIN and UNION?

### Answer

JOIN combines columns; UNION combines rows.

## Q10. Why are JOINs important?

### Answer

They combine related data for analysis and reporting.

## Chapter 11.6 Quick Revision Sheet

JOIN↓Combine TablesINNER JOIN↓Matching RowsLEFT JOIN↓All Left RowsRIGHT JOIN↓All Right RowsFULL JOIN↓All RowsJOIN↓ColumnsUNION↓Rows

## Ultimate Interview Cheat Sheet

JOINDefinition:Combine Related TablesTypes:INNER JOINMatching RecordsLEFT JOINKeep Left TableRIGHT JOINKeep Right TableFULL JOINKeep EverythingImportant Clause:ON=Matching ConditionInterview Tip:INNER JOIN=Most Common JOIN

## Top Interview Questions from Chapter 11.6

- What is a JOIN?

- Why are JOINs used?

- What is INNER JOIN?

- What is LEFT JOIN?

- What is RIGHT JOIN?

- What is FULL JOIN?

- What is the ON clause?

- Can multiple JOINs be used?

- Difference between JOIN and UNION?

- Why are JOINs important?

### Model Answer

### What is the difference between INNER JOIN and LEFT JOIN?

INNER JOIN returns only matching records from both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table. If no match exists, NULL values are returned for the right table columns.

### Progress Check

✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY✓ Chapter 11.4 GROUP BY✓ Chapter 11.5 HAVING Clause✓ Chapter 11.6 JOINs

