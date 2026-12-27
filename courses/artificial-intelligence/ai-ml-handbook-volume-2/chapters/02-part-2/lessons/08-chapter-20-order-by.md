---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L08
title: "ORDER BY"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-20-order-by"
---

**Summary.** The ORDER BY clause is used to sort query results.
**Prerequisites.** None recorded.

---

# ORDER BY

The ORDER BY clause is used to sort query results.

In real-world databases, data is often retrieved in an unordered form.

ORDER BY helps organize records in a meaningful way.

### Interviewers frequently ask:

- What is ORDER BY?

- How do you sort data?

- What is ASC?

- What is DESC?

- How do you sort multiple columns?

- Can ORDER BY be used with WHERE?

- Can ORDER BY use aliases?

## What is ORDER BY?

## Definition

ORDER BY is used to sort records returned by a query.

## Syntax

```py
SELECT column_nameFROM table_nameORDER BY column_name;
```

## Example Table

### Query:

```py
SELECT *FROM EmployeesORDER BY Salary;
```

### Output:

## Important Interview Questions

- What is ORDER BY?

- Why is ORDER BY used?

## Short Interview Answer

ORDER BY sorts query results in ascending or descending order.

## Quick Revision Sheet

### Data↓ORDER BY↓Sorted Data

## Ascending Order (ASC)

## Definition

Ascending order sorts values from smallest to largest.

### For text:

### A → Z

### For numbers:

### Small → Large

## Syntax

```py
SELECT *FROM EmployeesORDER BY Salary ASC;
```

## Example Output

## Important Interview Questions

- What does ASC mean?

## Short Interview Answer

ASC sorts data in ascending order.

## Quick Revision Sheet

### ASC↓Small To LargeA To Z

## Descending Order (DESC)

## Definition

Descending order sorts values from largest to smallest.

### For text:

### Z → A

### For numbers:

### Large → Small

## Syntax

```py
SELECT *FROM EmployeesORDER BY Salary DESC;
```

## Example Output

## Important Interview Questions

- What does DESC mean?

## Short Interview Answer

DESC sorts data in descending order.

## Quick Revision Sheet

### DESC↓Large To SmallZ To A

## Default Sorting Behavior

### If ASC or DESC is not specified:

```py
SELECT *FROM EmployeesORDER BY Salary;
```

### SQL assumes:

```py
ORDER BY Salary ASC;
```

## Important Interview Questions

- What is the default ORDER BY behavior?

## Short Interview Answer

ORDER BY sorts in ascending order by default.

## Sorting Text Data

## Example Table

### Query:

```py
SELECT *FROM EmployeesORDER BY Name ASC;
```

### Output:

### AliKamraanSara

## Important Interview Questions

- Can ORDER BY sort text?

## Short Interview Answer

Yes, ORDER BY can sort text alphabetically.

## Sorting Numeric Data

## Example

```py
SELECT *FROM EmployeesORDER BY Salary DESC;
```

Highest salary appears first.

## Important Interview Questions

- Can ORDER BY sort numbers?

## Short Interview Answer

Yes, ORDER BY can sort numeric values.

## Sorting Multiple Columns

## Definition

ORDER BY can sort using multiple columns.

## Example Table

### Query:

```py
SELECT *FROM EmployeesORDER BY Department, Name;
```

### Output:

### AI AhmedAI AliHR Sara

## How It Works

### Step 1:

### Department

sorted first.

### Step 2:

### Name

sorted within each department.

## Important Interview Questions

- How do you sort multiple columns?

## Short Interview Answer

Specify multiple columns separated by commas in ORDER BY.

## Quick Revision Sheet

### Column1↓Column2

## ORDER BY with Different Directions

## Example

```py
SELECT *FROM EmployeesORDER BY Department ASC,Salary DESC;
```

### Result:

- Department sorted A→Z

- Salary sorted highest first within each department

## Important Interview Questions

- Can multiple sort directions be used?

## Short Interview Answer

Yes, each column can have its own sorting direction.

## ORDER BY with WHERE

A very common interview topic.

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'ORDER BY Salary DESC;
```

### Workflow:

### Filter Records↓Sort Results

## Important Interview Questions

- Can ORDER BY be used with WHERE?

## Short Interview Answer

Yes, WHERE filters records first and ORDER BY sorts the filtered results.

## Quick Revision Sheet

### WHERE↓ORDER BY

## ORDER BY with Aliases

## Example

```py
SELECT Salary AS EmployeeSalaryFROM EmployeesORDER BY EmployeeSalary DESC;
```

Sorting uses alias name.

## Important Interview Questions

- Can ORDER BY use aliases?

## Short Interview Answer

Yes, ORDER BY can sort using column aliases.

## SQL Execution Order (Simplified)

### Query:

```py
SELECT NameFROM EmployeesWHERE Salary > 50000ORDER BY Salary;
```

### Execution:

### FROM↓WHERE↓SELECT↓ORDER BY

## Important Interview Questions

- When does ORDER BY execute?

## Short Interview Answer

ORDER BY executes after data retrieval and filtering.

## Real-World AI/ML Example

### Customer Table

### Highest customers:

```py
SELECT *FROM CustomersORDER BY Purchase DESC;
```

### Output:

### 700500200

### Useful for:

- Customer Analysis

- Sales Reports

- Data Exploration

## Important Interview Questions

- Why is ORDER BY useful in data analysis?

## Short Interview Answer

ORDER BY helps organize data for reporting and analysis.

## Common Mistakes

## Misspelled Keywords

### Wrong:

### ORDERBY Salary

### Correct:

### ORDER BY Salary

## Sorting Wrong Column

### Example:

### ORDER BY Name

when salary sorting is required.

## Important Interview Questions

- Common ORDER BY mistakes?

## Short Interview Answer

Misspelled keywords and incorrect sort columns are common mistakes.

## Advantages of ORDER BY

## Definition

Benefits of sorting.

### Better Analysis

### Easier Reporting

### Improved Readability

### Faster Insights

## Important Interview Questions

- Advantages of ORDER BY?

## Short Interview Answer

ORDER BY organizes data and improves readability.

## Quick Revision Sheet

### ✓ Organized Data✓ Better Analysis

## Frequently Asked Interview Questions

## Q1. What is ORDER BY?

### Answer

A clause used to sort query results.

## Q2. What does ASC mean?

### Answer

Ascending order.

## Q3. What does DESC mean?

### Answer

Descending order.

## Q4. What is the default sorting order?

### Answer

Ascending order.

## Q5. Can ORDER BY sort text?

### Answer

Yes.

## Q6. Can ORDER BY sort numbers?

### Answer

Yes.

## Q7. How do you sort multiple columns?

### Answer

Separate columns using commas.

## Q8. Can ORDER BY be used with WHERE?

### Answer

Yes.

## Q9. Can ORDER BY use aliases?

### Answer

Yes.

## Q10. Why is ORDER BY useful?

### Answer

It organizes data for easier analysis and reporting.

## Chapter 11.3 Quick Revision Sheet

ORDER BY↓Sort DataASC↓Small To LargeDESC↓Large To SmallMultiple Columns↓Column1↓Column2Workflow:WHERE↓ORDER BY

## Ultimate Interview Cheat Sheet

ORDER BYDefinition:Sort Query ResultsASC:AscendingDESC:DescendingDefault:ASCExamples:ORDER BY Salary DESCORDER BY Name ASCORDER BY Department, SalaryInterview Tip:ORDER BY=Sorting Clause

## Top Interview Questions from Chapter 11.3

- What is ORDER BY?

- What does ASC mean?

- What does DESC mean?

- What is the default sorting order?

- Can ORDER BY sort text?

- Can ORDER BY sort numbers?

- How do you sort multiple columns?

- Can ORDER BY be used with WHERE?

- Can ORDER BY use aliases?

- Why is ORDER BY useful?

### Model Answer

### What is ORDER BY in SQL?

ORDER BY is a SQL clause used to sort query results. It can sort data in ascending (ASC) or descending (DESC) order based on one or more columns.

### Progress Check

### ✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause✓ Chapter 11.3 ORDER BY

