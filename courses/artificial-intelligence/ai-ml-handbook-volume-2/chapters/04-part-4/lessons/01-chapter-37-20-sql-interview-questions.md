---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH04-L01
title: "20 SQL Interview Questions"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH04
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-37-20-sql-interview-questions"
---

**Summary.** This chapter focuses on the most important SQL interview questions.
**Prerequisites.** None recorded.

---

# 20 SQL Interview Questions

### SQL is one of the most frequently tested skills in:

- AI/ML Interviews

- Data Science Interviews

- Data Analyst Interviews

- Business Intelligence Roles

- Software Engineering Interviews

### Interviewers often ask both:

### Theory Questions

### and

### Query-Based Questions

This chapter focuses on the most important SQL interview questions.

## Q1. What is SQL?

## Short Answer

SQL (Structured Query Language) is a language used to manage and query relational databases.

## Detailed Explanation

### SQL allows users to:

- Retrieve Data

- Insert Data

- Update Data

- Delete Data

- Manage Databases

## Follow-Up Question

Name some popular databases.

### Answer

- MySQL

- PostgreSQL

- Oracle Database

- Microsoft SQL Server

## Q2. What is the difference between SQL and NoSQL?

## Short Answer

SQL databases use structured tables, while NoSQL databases use flexible data models.

## Follow-Up Question

Give an example of a NoSQL database.

### Answer

### MongoDB

## Q3. What is a Primary Key?

## Short Answer

A Primary Key uniquely identifies each row in a table.

## Example

Employee_ID is the Primary Key.

## Follow-Up Question

### Can a Primary Key contain NULL values?

### Answer

No.

## Q4. What is a Foreign Key?

## Short Answer

A Foreign Key creates a relationship between two tables.

## Example

### EmployeesEmployee_ID↓DepartmentsEmployee_ID

## Follow-Up Question

### Why are Foreign Keys important?

### Answer

They maintain data integrity between related tables.

## Q5. What is the SELECT statement?

## Short Answer

Used to retrieve data from a table.

## Example

```py
SELECT *FROM Employees;
```

## Q6. What is the WHERE clause?

## Short Answer

Used to filter rows.

## Example

```py
SELECT *FROM EmployeesWHERE Salary > 50000;
```

## Q7. Difference between WHERE and HAVING?

## Short Answer

WHERE filters rows before grouping.

HAVING filters groups after aggregation.

## Q8. What is ORDER BY?

## Short Answer

Used to sort query results.

## Example

```py
SELECT *FROM EmployeesORDER BY Salary DESC;
```

## Q9. What is GROUP BY?

## Short Answer

Used to group rows sharing common values.

## Example

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY Department;
```

## Q10. What is HAVING?

## Short Answer

Used to filter grouped results.

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY DepartmentHAVING AVG(Salary) > 50000;
```

## Q11. What is an INNER JOIN?

## Short Answer

Returns only matching records from both tables.

## Example

```py
SELECT Name, DepartmentFROM EmployeesINNER JOIN DepartmentsON Employees.ID = Departments.ID;
```

## Q12. What is a LEFT JOIN?

## Short Answer

Returns all rows from the left table and matching rows from the right table.

## Q13. Difference between INNER JOIN and LEFT JOIN?

## Q14. What is a Subquery?

## Short Answer

A query inside another query.

## Example

```py
SELECT *FROM EmployeesWHERE Salary >( SELECT AVG(Salary) FROM Employees);
```

## Q15. What is COUNT()?

## Short Answer

Counts rows.

## Example

```py
SELECT COUNT(*)FROM Employees;
```

## Q16. What is the difference between COUNT(*) and COUNT(column)?

## Short Answer

COUNT(*) counts all rows.

COUNT(column) ignores NULL values.

## Q17. What is AVG()?

## Short Answer

Calculates average values.

## Example

```py
SELECT AVG(Salary)FROM Employees;
```

## Q18. Difference between DELETE, DROP, and TRUNCATE?

## Q19. What is Normalization?

## Short Answer

The process of organizing data to reduce redundancy and improve consistency.

## Benefits

- Less Duplication

- Better Integrity

- Easier Maintenance

## Q20. What is an Index?

## Short Answer

A database object that improves query speed.

## Example

### Without Index:

### Slow Search

### With Index:

### Fast Search

## Follow-Up Question

### What is the disadvantage of indexes?

### Answer

Indexes require additional storage and can slow INSERT, UPDATE, and DELETE operations.

## Bonus Practical SQL Questions

## Question

Find the second highest salary.

### Query

```py
SELECT MAX(Salary)FROM EmployeesWHERE Salary <( SELECT MAX(Salary) FROM Employees);
```

## Question

Count employees in each department.

### Query

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY Department;
```

## Question

Find departments with more than 10 employees.

### Query

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY DepartmentHAVING COUNT(*) > 10;
```

## Question

Retrieve top 5 highest salaries.

### Query

```py
SELECT *FROM EmployeesORDER BY Salary DESCLIMIT 5;
```

## Frequently Asked SQL Coding Questions

### Find Duplicate Records

### Find Second Highest Salary

### Find Top N Records

### Count Records Per Group

### Employees Above Average Salary

### JOIN Queries

### Aggregate Queries

### Subquery Questions

## SQL Interview Strategy

### Know:

### SELECTWHEREORDER BYGROUP BYHAVINGJOINSUBQUERYCOUNTSUMAVGMINMAX

These topics cover most internship interviews.

## Chapter 13.4 Quick Revision Sheet

### SQL↓SELECT↓WHERE↓ORDER BY↓GROUP BY↓HAVING↓JOINs↓Subqueries↓COUNTSUMAVGMINMAX↓Indexes

## Top 10 Most Important SQL Interview Questions

- What is SQL?

- Difference between SQL and NoSQL?

- What is a Primary Key?

- What is a Foreign Key?

- Difference between WHERE and HAVING?

- What is GROUP BY?

- What is INNER JOIN?

- What is a Subquery?

- Difference between DELETE, TRUNCATE, and DROP?

- What is an Index?

## Ultra-Short Interview Answers

### What is SQL?

A language used for managing relational databases.

### What is a Primary Key?

A unique identifier for table rows.

### What is a Foreign Key?

A key that links two tables.

### What is GROUP BY?

Groups rows with similar values.

### What is HAVING?

Filters grouped data.

### What is an INNER JOIN?

Returns matching rows from both tables.

### What is a Subquery?

A query inside another query.

### What is COUNT(*)?

Counts all rows.

### What is Normalization?

Organizing data to reduce redundancy.

### What is an Index?

A structure that improves query performance.

### Progress Check

✓ Chapter 13.1 50 Python Interview Questions✓ Chapter 13.2 50 Machine Learning Interview Questions✓ Chapter 13.3 30 Deep Learning Interview Questions✓ Chapter 13.4 20 SQL Interview Questions

