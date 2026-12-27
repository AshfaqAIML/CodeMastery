---
lesson_id: AI-ML-HANDBOOK-VOLUME-2-CH02-L07
title: "WHERE Clause"
chapter_id: AI-ML-HANDBOOK-VOLUME-2-CH02
course_id: AI-ML-HANDBOOK-VOLUME-2
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 14
order: 7
tags: "ai-ml-handbook-volume-2"
original_slug: "chapter-19-where-clause"
---

**Summary.** The WHERE clause is one of the most important SQL concepts.
**Prerequisites.** None recorded.

---

# WHERE Clause

The WHERE clause is one of the most important SQL concepts.

In real-world applications, we rarely need all records from a table.

Instead, we filter data based on specific conditions.

### Interviewers frequently ask:

- What is the WHERE clause?

- Why is WHERE used?

- What are comparison operators?

- What are logical operators?

- What is BETWEEN?

- What is IN?

- What is LIKE?

- How do you handle NULL values?

## What is the WHERE Clause?

## Definition

The WHERE clause is used to filter records based on conditions.

## Syntax

```py
SELECT column_nameFROM table_nameWHERE condition;
```

## Example Table

### Query:

```py
SELECT *FROM EmployeesWHERE Department = 'AI';
```

### Output:

## Important Interview Questions

- What is the WHERE clause?

- Why is WHERE used?

## Short Interview Answer

The WHERE clause filters rows that satisfy a specified condition.

## Quick Revision Sheet

### Table↓WHERE Condition↓Filtered Rows

## Why is WHERE Important?

### Without WHERE:

```py
SELECT *FROM Employees;
```

Returns all records.

### With WHERE:

```py
SELECT *FROM EmployeesWHERE Department='AI';
```

Returns only required records.

## Important Interview Questions

- Why is WHERE important?

## Short Interview Answer

WHERE helps retrieve only relevant records instead of the entire table.

## Comparison Operators

Comparison operators compare values.

## Equal To (=)

### Example

```py
SELECT *FROM EmployeesWHERE Department='AI';
```

Returns employees from AI department.

## Not Equal To (!= or <>)

### Example

```py
SELECT *FROM EmployeesWHERE Department <> 'HR';
```

Returns all employees except HR.

## Greater Than (>)

### Example

```py
SELECT *FROM EmployeesWHERE Salary > 50000;
```

## Less Than (<)

### Example

```py
SELECT *FROM EmployeesWHERE Salary < 50000;
```

## Greater Than or Equal To (>=)

### Example

```py
SELECT *FROM EmployeesWHERE Salary >= 50000;
```

## Less Than or Equal To (<=)

### Example

```py
SELECT *FROM EmployeesWHERE Salary <= 50000;
```

## Important Interview Questions

- Name common comparison operators.

## Short Interview Answer

Common operators include =, <>, >, <, >=, and <=.

## Quick Revision Sheet

### =Equal<>Not Equal>Greater<Less

## Logical Operators

Logical operators combine multiple conditions.

## AND Operator

## Definition

Both conditions must be true.

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'AND Salary > 50000;
```

## Important Interview Questions

- What does AND do?

## Short Interview Answer

AND returns rows where all conditions are true.

## Quick Revision Sheet

### Condition1ANDCondition2↓Both True

## OR Operator

## Definition

At least one condition must be true.

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'OR Department='HR';
```

## Important Interview Questions

- What does OR do?

## Short Interview Answer

OR returns rows where at least one condition is true.

## Quick Revision Sheet

### Condition1ORCondition2↓Any True

## NOT Operator

## Definition

Reverses a condition.

## Example

```py
SELECT *FROM EmployeesWHERE NOT Department='HR';
```

## Important Interview Questions

- What does NOT do?

## Short Interview Answer

NOT excludes rows matching a condition.

## Quick Revision Sheet

### NOT↓Opposite Condition

## BETWEEN Operator

## Definition

Used to select values within a range.

## Example

```py
SELECT *FROM EmployeesWHERE Salary BETWEEN 40000 AND 70000;
```

Returns salaries between 40,000 and 70,000.

## Important Interview Questions

- What is BETWEEN?

## Short Interview Answer

BETWEEN filters values within a specified range.

## Quick Revision Sheet

### BETWEEN↓Range Filter

## IN Operator

## Definition

Checks whether a value exists in a list.

## Example

```py
SELECT *FROM EmployeesWHERE Department IN ('AI','HR');
```

### Equivalent to:

### Department='AI'OR Department='HR'

## Important Interview Questions

- What is IN?

## Short Interview Answer

IN checks whether a value matches one of several specified values.

## Quick Revision Sheet

### IN↓List Matching

## LIKE Operator

## Definition

Used for pattern matching.

## % Wildcard

Represents multiple characters.

### Example

```py
SELECT *FROM EmployeesWHERE Name LIKE 'A%';
```

### Returns:

### AliAhmedAyesha

## _ Wildcard

Represents one character.

### Example

```py
SELECT *FROM EmployeesWHERE Name LIKE 'A_i';
```

### Matches:

### Ali

## Important Interview Questions

- What is LIKE?

- What does % mean?

## Short Interview Answer

LIKE performs pattern matching using wildcards such as % and _.

## Quick Revision Sheet

### %Many Characters_Single Character

## What is NULL?

## Definition

NULL means no value exists.

### It does not mean:

### 0orEmpty String

## Example

Phone number is unknown.

## Important Interview Questions

- What is NULL?

## Short Interview Answer

NULL represents missing or unknown data.

## IS NULL

## Example

```py
SELECT *FROM EmployeesWHERE Phone IS NULL;
```

Returns employees with missing phone numbers.

## IS NOT NULL

## Example

```py
SELECT *FROM EmployeesWHERE Phone IS NOT NULL;
```

Returns employees with phone numbers.

## Important Interview Questions

- How do you check NULL values?

## Short Interview Answer

Use IS NULL and IS NOT NULL.

## Quick Revision Sheet

### IS NULLMissing DataIS NOT NULLAvailable Data

## Combining Multiple Conditions

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'AND Salary > 50000AND Experience > 2;
```

Multiple filters applied together.

## Important Interview Questions

- Can WHERE contain multiple conditions?

## Short Interview Answer

Yes, logical operators can combine multiple conditions.

## Real-World AI/ML Example

### Customer Table:

### Retrieve Indian customers:

```py
SELECT *FROM CustomersWHERE Country='India';
```

### Retrieve high-value customers:

```py
SELECT *FROM CustomersWHERE Purchase > 400;
```

## Important Interview Questions

- Why is WHERE important in data analysis?

## Short Interview Answer

WHERE helps filter relevant data before analysis.

## Common Mistakes

## Using = With NULL

### Wrong:

### WHERE Phone = NULL

### Correct:

### WHERE Phone IS NULL

## Incorrect Logical Conditions

### Wrong:

### Department='AI' OR Salary > 50000

when AND is required.

## Important Interview Questions

- Common mistakes with WHERE?

## Short Interview Answer

Using = NULL and incorrect logical operators are common mistakes.

## Advantages of WHERE

## Definition

Benefits of filtering.

### Faster Analysis

### Better Queries

### Reduced Data Volume

### Improved Readability

## Important Interview Questions

- Advantages of WHERE?

## Short Interview Answer

WHERE retrieves only relevant records, improving efficiency.

## Quick Revision Sheet

### ✓ Filter Data✓ Reduce Results

## Frequently Asked Interview Questions

## Q1. What is WHERE?

### Answer

A clause used to filter records.

## Q2. Why is WHERE used?

### Answer

To retrieve only relevant data.

## Q3. What does AND do?

### Answer

Requires all conditions to be true.

## Q4. What does OR do?

### Answer

Requires at least one condition to be true.

## Q5. What does NOT do?

### Answer

Reverses a condition.

## Q6. What is BETWEEN?

### Answer

Filters values within a range.

## Q7. What is IN?

### Answer

Checks values against a list.

## Q8. What is LIKE?

### Answer

Performs pattern matching.

## Q9. What is NULL?

### Answer

Represents missing or unknown data.

## Q10. How do you check NULL values?

### Answer

Using IS NULL and IS NOT NULL.

## Chapter 11.2 Quick Revision Sheet

WHERE↓Filter RecordsOperators:=<>><>=<=Logical Operators:ANDORNOTSpecial Operators:BETWEENRangeINListLIKEPattern MatchingNULL:IS NULLIS NOT NULL

## Ultimate Interview Cheat Sheet

WHEREDefinition:Filter RowsExamples:WHERE Salary > 50000WHERE Department='AI'Operators:=<>><>=<=Logical:ANDORNOTSpecial:BETWEENINLIKENULL:IS NULLIS NOT NULLInterview Tip:WHERE=Most Important Filtering Clause

## Top Interview Questions from Chapter 11.2

- What is the WHERE clause?

- Why is WHERE used?

- What are comparison operators?

- What does AND do?

- What does OR do?

- What is BETWEEN?

- What is IN?

- What is LIKE?

- What is NULL?

- How do you check NULL values?

### Model Answer

### What is the WHERE clause in SQL?

The WHERE clause is used to filter rows in a table based on specified conditions. It helps retrieve only the records that satisfy the given criteria.

### Progress Check

### ✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause

The WHERE clause is one of the most important SQL concepts.

In real-world applications, we rarely need all records from a table.

Instead, we filter data based on specific conditions.

### Interviewers frequently ask:

- What is the WHERE clause?

- Why is WHERE used?

- What are comparison operators?

- What are logical operators?

- What is BETWEEN?

- What is IN?

- What is LIKE?

- How do you handle NULL values?

## What is the WHERE Clause?

## Definition

The WHERE clause is used to filter records based on conditions.

## Syntax

```py
SELECT column_nameFROM table_nameWHERE condition;
```

## Example Table

### Query:

```py
SELECT *FROM EmployeesWHERE Department = 'AI';
```

### Output:

## Important Interview Questions

- What is the WHERE clause?

- Why is WHERE used?

## Short Interview Answer

The WHERE clause filters rows that satisfy a specified condition.

## Quick Revision Sheet

### Table↓WHERE Condition↓Filtered Rows

## Why is WHERE Important?

### Without WHERE:

```py
SELECT *FROM Employees;
```

Returns all records.

### With WHERE:

```py
SELECT *FROM EmployeesWHERE Department='AI';
```

Returns only required records.

## Important Interview Questions

- Why is WHERE important?

## Short Interview Answer

WHERE helps retrieve only relevant records instead of the entire table.

## Comparison Operators

Comparison operators compare values.

## Equal To (=)

### Example

```py
SELECT *FROM EmployeesWHERE Department='AI';
```

Returns employees from AI department.

## Not Equal To (!= or <>)

### Example

```py
SELECT *FROM EmployeesWHERE Department <> 'HR';
```

Returns all employees except HR.

## Greater Than (>)

### Example

```py
SELECT *FROM EmployeesWHERE Salary > 50000;
```

## Less Than (<)

### Example

```py
SELECT *FROM EmployeesWHERE Salary < 50000;
```

## Greater Than or Equal To (>=)

### Example

```py
SELECT *FROM EmployeesWHERE Salary >= 50000;
```

## Less Than or Equal To (<=)

### Example

```py
SELECT *FROM EmployeesWHERE Salary <= 50000;
```

## Important Interview Questions

- Name common comparison operators.

## Short Interview Answer

Common operators include =, <>, >, <, >=, and <=.

## Quick Revision Sheet

### =Equal<>Not Equal>Greater<Less

## Logical Operators

Logical operators combine multiple conditions.

## AND Operator

## Definition

Both conditions must be true.

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'AND Salary > 50000;
```

## Important Interview Questions

- What does AND do?

## Short Interview Answer

AND returns rows where all conditions are true.

## Quick Revision Sheet

### Condition1ANDCondition2↓Both True

## OR Operator

## Definition

At least one condition must be true.

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'OR Department='HR';
```

## Important Interview Questions

- What does OR do?

## Short Interview Answer

OR returns rows where at least one condition is true.

## Quick Revision Sheet

### Condition1ORCondition2↓Any True

## NOT Operator

## Definition

Reverses a condition.

## Example

```py
SELECT *FROM EmployeesWHERE NOT Department='HR';
```

## Important Interview Questions

- What does NOT do?

## Short Interview Answer

NOT excludes rows matching a condition.

## Quick Revision Sheet

### NOT↓Opposite Condition

## BETWEEN Operator

## Definition

Used to select values within a range.

## Example

```py
SELECT *FROM EmployeesWHERE Salary BETWEEN 40000 AND 70000;
```

Returns salaries between 40,000 and 70,000.

## Important Interview Questions

- What is BETWEEN?

## Short Interview Answer

BETWEEN filters values within a specified range.

## Quick Revision Sheet

### BETWEEN↓Range Filter

## IN Operator

## Definition

Checks whether a value exists in a list.

## Example

```py
SELECT *FROM EmployeesWHERE Department IN ('AI','HR');
```

### Equivalent to:

### Department='AI'OR Department='HR'

## Important Interview Questions

- What is IN?

## Short Interview Answer

IN checks whether a value matches one of several specified values.

## Quick Revision Sheet

### IN↓List Matching

## LIKE Operator

## Definition

Used for pattern matching.

## % Wildcard

Represents multiple characters.

### Example

```py
SELECT *FROM EmployeesWHERE Name LIKE 'A%';
```

### Returns:

### AliAhmedAyesha

## _ Wildcard

Represents one character.

### Example

```py
SELECT *FROM EmployeesWHERE Name LIKE 'A_i';
```

### Matches:

### Ali

## Important Interview Questions

- What is LIKE?

- What does % mean?

## Short Interview Answer

LIKE performs pattern matching using wildcards such as % and _.

## Quick Revision Sheet

### %Many Characters_Single Character

## What is NULL?

## Definition

NULL means no value exists.

### It does not mean:

### 0orEmpty String

## Example

Phone number is unknown.

## Important Interview Questions

- What is NULL?

## Short Interview Answer

NULL represents missing or unknown data.

## IS NULL

## Example

```py
SELECT *FROM EmployeesWHERE Phone IS NULL;
```

Returns employees with missing phone numbers.

## IS NOT NULL

## Example

```py
SELECT *FROM EmployeesWHERE Phone IS NOT NULL;
```

Returns employees with phone numbers.

## Important Interview Questions

- How do you check NULL values?

## Short Interview Answer

Use IS NULL and IS NOT NULL.

## Quick Revision Sheet

### IS NULLMissing DataIS NOT NULLAvailable Data

## Combining Multiple Conditions

## Example

```py
SELECT *FROM EmployeesWHERE Department='AI'AND Salary > 50000AND Experience > 2;
```

Multiple filters applied together.

## Important Interview Questions

- Can WHERE contain multiple conditions?

## Short Interview Answer

Yes, logical operators can combine multiple conditions.

## Real-World AI/ML Example

### Customer Table:

### Retrieve Indian customers:

```py
SELECT *FROM CustomersWHERE Country='India';
```

### Retrieve high-value customers:

```py
SELECT *FROM CustomersWHERE Purchase > 400;
```

## Important Interview Questions

- Why is WHERE important in data analysis?

## Short Interview Answer

WHERE helps filter relevant data before analysis.

## Common Mistakes

## Using = With NULL

### Wrong:

### WHERE Phone = NULL

### Correct:

### WHERE Phone IS NULL

## Incorrect Logical Conditions

### Wrong:

### Department='AI' OR Salary > 50000

when AND is required.

## Important Interview Questions

- Common mistakes with WHERE?

## Short Interview Answer

Using = NULL and incorrect logical operators are common mistakes.

## Advantages of WHERE

## Definition

Benefits of filtering.

### Faster Analysis

### Better Queries

### Reduced Data Volume

### Improved Readability

## Important Interview Questions

- Advantages of WHERE?

## Short Interview Answer

WHERE retrieves only relevant records, improving efficiency.

## Quick Revision Sheet

### ✓ Filter Data✓ Reduce Results

## Frequently Asked Interview Questions

## Q1. What is WHERE?

### Answer

A clause used to filter records.

## Q2. Why is WHERE used?

### Answer

To retrieve only relevant data.

## Q3. What does AND do?

### Answer

Requires all conditions to be true.

## Q4. What does OR do?

### Answer

Requires at least one condition to be true.

## Q5. What does NOT do?

### Answer

Reverses a condition.

## Q6. What is BETWEEN?

### Answer

Filters values within a range.

## Q7. What is IN?

### Answer

Checks values against a list.

## Q8. What is LIKE?

### Answer

Performs pattern matching.

## Q9. What is NULL?

### Answer

Represents missing or unknown data.

## Q10. How do you check NULL values?

### Answer

Using IS NULL and IS NOT NULL.

## Chapter 11.2 Quick Revision Sheet

WHERE↓Filter RecordsOperators:=<>><>=<=Logical Operators:ANDORNOTSpecial Operators:BETWEENRangeINListLIKEPattern MatchingNULL:IS NULLIS NOT NULL

## Ultimate Interview Cheat Sheet

WHEREDefinition:Filter RowsExamples:WHERE Salary > 50000WHERE Department='AI'Operators:=<>><>=<=Logical:ANDORNOTSpecial:BETWEENINLIKENULL:IS NULLIS NOT NULLInterview Tip:WHERE=Most Important Filtering Clause

## Top Interview Questions from Chapter 11.2

- What is the WHERE clause?

- Why is WHERE used?

- What are comparison operators?

- What does AND do?

- What does OR do?

- What is BETWEEN?

- What is IN?

- What is LIKE?

- What is NULL?

- How do you check NULL values?

### Model Answer

### What is the WHERE clause in SQL?

The WHERE clause is used to filter rows in a table based on specified conditions. It helps retrieve only the records that satisfy the given criteria.

### Progress Check

### ✓ Chapter 11.1 SELECT Statement✓ Chapter 11.2 WHERE Clause

