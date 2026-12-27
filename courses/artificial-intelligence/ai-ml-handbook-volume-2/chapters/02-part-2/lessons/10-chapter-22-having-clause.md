---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L10
title: "HAVING Clause"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-22-having-clause"
---

**Summary.** The HAVING clause is one of the most important SQL concepts that follows GROUP BY.
**Prerequisites.** None recorded.

---

# HAVING Clause

The HAVING clause is one of the most important SQL concepts that follows GROUP BY.

After grouping data, we often want to filter the groups themselves.

This is where HAVING is used.

### Interviewers frequently ask:

- What is HAVING?

- Why is HAVING needed?

- Difference between WHERE and HAVING?

- Can HAVING be used without GROUP BY?

- How does HAVING work with COUNT()?

- How does HAVING work with SUM()?

- SQL execution order involving HAVING?

## What is HAVING?

## Definition

HAVING is used to filter grouped data after the GROUP BY operation.

## Simple Idea

WHERE filters rows.

HAVING filters groups.

## Example

### Employee Table

### Group counts:

### Query:

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY DepartmentHAVING COUNT(*) > 1;
```

### Output:

Sales is removed.

## Important Interview Questions

- What is HAVING?

- Why is HAVING used?

## Short Interview Answer

HAVING filters groups created by GROUP BY.

## Quick Revision Sheet

### GROUP BY↓HAVING↓Filtered Groups

## Why Do We Need HAVING?

## Problem

WHERE cannot filter aggregate results.

### Wrong:

```py
SELECT Department,COUNT(*)FROM EmployeesWHERE COUNT(*) > 1GROUP BY Department;
```

This produces an error.

## Solution

Use HAVING.

### Correct:

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY DepartmentHAVING COUNT(*) > 1;
```

## Important Interview Questions

- Why can't WHERE use aggregate functions?

## Short Interview Answer

WHERE executes before grouping, so aggregate values do not exist yet.

## Difference Between WHERE and HAVING

One of the most common interview questions.

## Example

### WHERE:

### WHERE Salary > 50000

Filters employees.

### HAVING:

### HAVING AVG(Salary) > 50000

Filters departments.

## Important Interview Questions

- Difference between WHERE and HAVING?

## Short Interview Answer

WHERE filters rows before grouping, while HAVING filters groups after grouping.

## Quick Revision Sheet

### WHERE↓RowsHAVING↓Groups

## HAVING with COUNT()

## Example Table

### Query:

```py
SELECT Department,COUNT(*)FROM EmployeesGROUP BY DepartmentHAVING COUNT(*) >= 2;
```

### Output:

## Important Interview Questions

- How does HAVING work with COUNT()?

## Short Interview Answer

HAVING can filter groups based on row counts.

## Quick Revision Sheet

### COUNT()↓HAVING

## HAVING with SUM()

## Example Table

### Query:

```py
SELECT Department,SUM(Salary)FROM EmployeesGROUP BY DepartmentHAVING SUM(Salary) > 70000;
```

### Output:

## Important Interview Questions

- How does HAVING work with SUM()?

## Short Interview Answer

HAVING filters groups based on total values.

## HAVING with AVG()

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY DepartmentHAVING AVG(Salary) > 40000;
```

### Output:

## Important Interview Questions

- How does HAVING work with AVG()?

## Short Interview Answer

HAVING filters groups using average values.

## HAVING with MIN()

## Example

```py
SELECT Department,MIN(Salary)FROM EmployeesGROUP BY DepartmentHAVING MIN(Salary) > 30000;
```

Only departments whose minimum salary exceeds 30,000 are returned.

## Important Interview Questions

- Can HAVING use MIN()?

## Short Interview Answer

Yes, HAVING works with MIN().

## HAVING with MAX()

## Example

```py
SELECT Department,MAX(Salary)FROM EmployeesGROUP BY DepartmentHAVING MAX(Salary) > 70000;
```

Returns departments with very high salaries.

## Important Interview Questions

- Can HAVING use MAX()?

## Short Interview Answer

Yes, HAVING works with MAX().

## HAVING with Multiple Conditions

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY DepartmentHAVING AVG(Salary) > 50000AND COUNT(*) > 5;
```

Both conditions must be true.

## Important Interview Questions

- Can HAVING contain multiple conditions?

## Short Interview Answer

Yes, logical operators such as AND and OR can be used.

## GROUP BY + HAVING + ORDER BY

A very common interview pattern.

## Example

```py
SELECT Department,AVG(Salary)FROM EmployeesGROUP BY DepartmentHAVING AVG(Salary) > 40000ORDER BY AVG(Salary) DESC;
```

### Workflow:

### GROUP BY↓HAVING↓ORDER BY

## Important Interview Questions

- Can HAVING and ORDER BY be used together?

## Short Interview Answer

Yes, HAVING filters groups and ORDER BY sorts them.

## SQL Execution Order

One of the most important interview topics.

### Query:

```py
SELECT Department,AVG(Salary)FROM EmployeesWHERE Salary > 20000GROUP BY DepartmentHAVING AVG(Salary) > 40000ORDER BY AVG(Salary) DESC;
```

### Execution:

### FROM↓WHERE↓GROUP BY↓HAVING↓SELECT↓ORDER BY

## Important Interview Questions

- What is SQL execution order?

## Short Interview Answer

SQL processes FROM, WHERE, GROUP BY, HAVING, SELECT, and then ORDER BY.

## Quick Revision Sheet

### FROM↓WHERE↓GROUP BY↓HAVING↓SELECT↓ORDER BY

## Real-World AI/ML Example

### Customer Table

### Query:

```py
SELECT Country,SUM(Purchase)FROM CustomersGROUP BY CountryHAVING SUM(Purchase) > 600;
```

### Output:

### Useful for:

- Customer Analytics

- Business Intelligence

- Sales Analysis

## Important Interview Questions

- Why is HAVING useful in data analysis?

## Short Interview Answer

HAVING helps analyze groups that meet specific business criteria.

## Can HAVING Be Used Without GROUP BY?

## Example

```py
SELECT COUNT(*)FROM EmployeesHAVING COUNT(*) > 10;
```

This is valid in many SQL databases.

The entire table is treated as one group.

## Important Interview Questions

- Can HAVING be used without GROUP BY?

## Short Interview Answer

Yes, when aggregate functions are used, the entire result can be treated as a single group.

## Common Mistakes

## Using WHERE Instead of HAVING

### Wrong:

### WHERE COUNT(*) > 5

### Correct:

### HAVING COUNT(*) > 5

## Forgetting GROUP BY

### Wrong:

```py
SELECT Department,COUNT(*)FROM EmployeesHAVING COUNT(*) > 1;
```

May produce errors or unexpected behavior.

## Important Interview Questions

- Common HAVING mistakes?

## Short Interview Answer

Using WHERE with aggregates and forgetting GROUP BY are common mistakes.

## Advantages of HAVING

## Definition

Benefits of HAVING.

### Group Filtering

### Business Analysis

### Better Reporting

### Aggregate-Based Conditions

## Important Interview Questions

- Advantages of HAVING?

## Short Interview Answer

HAVING enables filtering based on aggregate calculations.

## Quick Revision Sheet

### ✓ Group Filtering✓ Aggregate Conditions

## Frequently Asked Interview Questions

## Q1. What is HAVING?

### Answer

A clause used to filter grouped results.

## Q2. Why is HAVING needed?

### Answer

To filter groups after aggregation.

## Q3. Difference between WHERE and HAVING?

### Answer

WHERE filters rows; HAVING filters groups.

## Q4. Can HAVING use COUNT()?

### Answer

Yes.

## Q5. Can HAVING use SUM()?

### Answer

Yes.

## Q6. Can HAVING use AVG()?

### Answer

Yes.

## Q7. Can HAVING use MIN()?

### Answer

Yes.

## Q8. Can HAVING use MAX()?

### Answer

Yes.

## Q9. Can HAVING be used without GROUP BY?

### Answer

Yes.

## Q10. What is SQL execution order?

### Answer

FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.

## Chapter 11.5 Quick Revision Sheet

HAVING↓Filter GroupsWHERE↓Filter RowsAggregate Functions:COUNT()SUM()AVG()MIN()MAX()Execution Order:FROM↓WHERE↓GROUP BY↓HAVING↓SELECT↓ORDER BY

## Ultimate Interview Cheat Sheet

HAVINGDefinition:Filter Grouped DataUsed With:GROUP BYCommon Functions:COUNT()SUM()AVG()MIN()MAX()WHERE:RowsHAVING:GroupsInterview Tip:Aggregate Condition=HAVING

## Top Interview Questions from Chapter 11.5

- What is HAVING?

- Why is HAVING needed?

- Difference between WHERE and HAVING?

- Can HAVING use COUNT()?

- Can HAVING use SUM()?

- Can HAVING use AVG()?

- Can HAVING use MIN()?

- Can HAVING use MAX()?

- Can HAVING be used without GROUP BY?

- What is SQL execution order?

### Model Answer

### What is the difference between WHERE and HAVING?

WHERE filters individual rows before grouping occurs, while HAVING filters groups after GROUP BY and aggregate calculations have been performed.

### Progress Check

✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY✓ Chapter 11.4 GROUP BY✓ Chapter 11.5 HAVING Clause

