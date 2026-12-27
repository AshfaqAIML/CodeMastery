---
lesson_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01-L12
title: "SQL Joins"
chapter_id: FRESHER-TO-JOB-READY-DATA-ANALYST-CH01
course_id: FRESHER-TO-JOB-READY-DATA-ANALYST
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 12
tags: "fresher-to-job-ready-data-analyst"
original_slug: "chapter-12-sql-joins"
---

**Summary.** SQL Joins are used to combine data from multiple tables.
**Prerequisites.** None recorded.

---

# SQL Joins

## Explanation

SQL Joins are used to combine data from multiple tables.

### In simple words:

### SQL joins help us connect different tables and get complete information

### Example:

- One table has customer data

- Another table has order data

### SQL joins help us combine both and answer:

- Which customer placed which order?

## Key Concepts

## Why Joins are Needed?

### In real-world databases:

- Data is stored in multiple tables

- Tables are connected using keys

### SQL joins help us combine these tables for analysis

## Types of Joins

### INNER JOIN

### INNER JOIN helps us return matching data from both tables

### LEFT JOIN

### LEFT JOIN helps us return all data from left table + matching from right

### RIGHT JOIN

### RIGHT JOIN helps us return all data from right table + matching from left

### FULL JOIN

### FULL JOIN helps us return all data from both tables

## Keys Used in Joins

- Primary Key → unique identifier

- Foreign Key → connects tables

## Real-Life Business Examples

### Example 1: E-commerce

### Tables:

- Customers

- Orders

### SQL joins help us:

- Find which customer placed which order

### Example 2: Company Data

### Tables:

- Employees

- Departments

### SQL joins help us:

- Assign employees to departments

### Example 3: Sales System

### Tables:

- Products

- Sales

### SQL joins help us:

- Find product sales details

## Step-by-Step Explanation

## Example Tables

### Customers Table

### Orders Table

## INNER JOIN

```py
SELECT customers.name, orders.amountFROM customersINNER JOIN ordersON customers.customer_id = orders.customer_id;
```

### SQL joins help us:

- Get only matching records

## LEFT JOIN

```py
SELECT customers.name, orders.amountFROM customersLEFT JOIN ordersON customers.customer_id = orders.customer_id;
```

### SQL joins help us:

- Get all customers

- Even if no orders

## RIGHT JOIN

```py
SELECT customers.name, orders.amountFROM customersRIGHT JOIN ordersON customers.customer_id = orders.customer_id;
```

### SQL joins help us:

- Get all orders

- Even if no customer info

## FULL JOIN

```py
SELECT *FROM customersFULL JOIN ordersON customers.customer_id = orders.customer_id;
```

### SQL joins help us:

- Get all records from both tables

## Tools / Techniques Used

## Tools

- MySQL

- PostgreSQL

## Techniques

- Table joining

- Key matching

- Data integration

## Common Mistakes

### ❌ Wrong join condition

### Incorrect results

### ❌ Forgetting ON clause

### Error

### ❌ Using INNER JOIN instead of LEFT JOIN

### Missing data

### ❌ Not understanding table relationships

### Confusion

### ❌ Duplicate results due to wrong joins

### Wrong insights

## Interview Questions

### Q1: What is a JOIN?

### Answer:

A JOIN is used to combine data from two or more tables based on a common column.

### Q2: What is INNER JOIN?

### Answer:

INNER JOIN returns only the matching records from both tables.

### Q3: What is LEFT JOIN?

### Answer:

LEFT JOIN returns all records from the left table and matching records from the right table.

### Q4: Difference between INNER JOIN and LEFT JOIN?

### Answer:

- INNER JOIN → only matching rows

- LEFT JOIN → all left table rows + matching right rows

### Q5: What is a foreign key?

### Answer:

A foreign key is a column that connects one table to another.

## Mini Practice Tasks

### Task 1

### Write query:

### Combine customers and orders

### Task 2

### Write query:

### Show all customers even if no orders

### Task 3

### Identify:

### Which join shows only matching data?

### Task 4

### Given:

### Two tables

### Which join will you use to get all data?

## Summary

## Final Interview Tip

### Instead of saying:

### “I know joins”

### Say:

“SQL joins help us combine data from multiple tables using keys, which allows us to perform complete and meaningful analysis.”

## Key Takeaways (recorded)

- SQL joins help us combine tables
- Types:
- INNER JOIN → matching only
- LEFT JOIN → all left + match
- RIGHT JOIN → all right + match
- Always:
- Use correct join condition
- Understand relationships

