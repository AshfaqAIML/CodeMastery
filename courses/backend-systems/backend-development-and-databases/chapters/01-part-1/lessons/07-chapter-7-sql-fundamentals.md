---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L07
title: "SQL Fundamentals"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "backend-development-and-databases"
original_slug: "chapter-7-sql-fundamentals"
---

**Summary.** Backend applications are nothing without data.
**Prerequisites.** None recorded.

---

# SQL Fundamentals

### (SELECT, JOIN, GROUP BY, Subqueries)

## Introduction (Why This Matters in Backend)

Backend applications are nothing without data.

### Where is data stored?

### 👉 In databases

### 🔹 Real Backend Examples:

- User login → fetch user from DB

- E-commerce → store products

- Banking → store transactions

### 👉 As a backend developer, you must:

- Retrieve data

- Insert data

- Update data

- Delete data

### 👉 This is done using SQL (Structured Query Language)

### 🔹 Why SQL is Important?

- Used in almost every backend system

- Required in interviews

- Critical for performance

### 👉 If you master SQL:

- You can build real applications

- You can optimize queries

- You will clear backend interviews

## Core Concepts

## What is a Database?

A database is a system to store and manage data.

### 🔹 Types of Databases:

- Relational (SQL) → MySQL, PostgreSQL

- NoSQL → MongoDB

### 🔹 Table Structure:

Users Table+----+--------+-----+| id | name | age |+----+--------+-----+| 1 | Ali | 25 || 2 | Sara | 30 |

### 👉 Data stored in rows and columns

## SELECT (Most Important)

SELECT is used to retrieve data.

### Basic Syntax:

```sql
SELECT * FROM users;
```

### Specific Columns:

```sql
SELECT name, age FROM users;
```

### With Condition:

```sql
SELECT * FROM users WHERE age > 25;
```

### Sorting:

```sql
SELECT * FROM users ORDER BY age DESC;
```

### Limit:

```sql
SELECT * FROM users LIMIT 5;
```

### Backend Insight:

- Most used query in backend

## WHERE Clause (Filtering Data)

### Example:

```sql
SELECT * FROM users WHERE name = 'Ali';
```

### Operators:

### Example:

```sql
SELECT * FROM users WHERE age > 20 AND age < 30;
```

## JOIN (Very Important)

JOIN is used to combine data from multiple tables.

### Example Tables:

### Usersid | name1 | AliOrdersid | user_id | product1 | 1 | Phone

### INNER JOIN:

```sql
SELECT users.name, orders.productFROM usersJOIN orders ON users.id = orders.user_id;
```

### Types of JOIN:

### Backend Insight:

- Used in real applications frequently

## GROUP BY (Aggregation)

Used to group data.

### Example:

```sql
SELECT age, COUNT(*)FROM usersGROUP BY age;
```

### Common Functions:

### Example:

```sql
SELECT AVG(age) FROM users;
```

## HAVING Clause

Used with GROUP BY.

### Example:

```sql
SELECT age, COUNT(*)FROM usersGROUP BY ageHAVING COUNT(*) > 1;
```

## Subqueries (Advanced Concept)

A query inside another query.

### Example:

```sql
SELECT * FROM usersWHERE age > (SELECT AVG(age) FROM users);
```

### Backend Use:

- Complex filtering

- Nested logic

## INSERT, UPDATE, DELETE

### INSERT:

```sql
INSERT INTO users (name, age)VALUES ('Ali', 25);
```

### UPDATE:

```sql
UPDATE usersSET age = 26WHERE name = 'Ali';
```

### DELETE:

```sql
DELETE FROM usersWHERE name = 'Ali';
```

## Indexes (Performance Concept)

### What is Index?

- Improves query speed

- Works like book index

### Example:

```sql
CREATE INDEX idx_name ON users(name);
```

### Backend Insight:

- Important for large data

## Real-World Examples

### Example 1: Fetch Users

```sql
SELECT * FROM users;
```

### Example 2: User Orders

```sql
SELECT users.name, orders.productFROM usersJOIN orders ON users.id = orders.user_id;
```

### Example 3: Count Users

```sql
SELECT COUNT(*) FROM users;
```

### Example 4: Filter Data

```sql
SELECT * FROM users WHERE age > 25;
```

## Code Examples (Backend Pattern)

### Pattern 1: Fetch Data

```sql
SELECT * FROM table;
```

### Pattern 2: Filter Data

```sql
SELECT * FROM table WHERE condition;
```

### Pattern 3: Join Tables

```sql
SELECT * FROM a JOIN b;
```

### Pattern 4: Aggregate

```sql
SELECT COUNT(*) FROM table;
```

## Common Mistakes

### ❌ Using SELECT * in production

### ❌ Missing indexes

### ❌ Incorrect JOIN conditions

### ❌ Not using WHERE clause

### ❌ Ignoring performance

## Interview Questions with Answers

### Q1: What is SQL?

### Language to interact with database

### Q2: What is SELECT?

### Retrieve data

### Q3: What is JOIN?

### Combine tables

### Q4: What is GROUP BY?

### Group data

### Q5: Difference between WHERE and HAVING?

- WHERE → filter rows

- HAVING → filter groups

### Q6: What is subquery?

### Query inside query

### Q7: What is index?

### Improves query speed

### Q8: What is primary key?

### Unique identifier

## Summary (Quick Revision)

- SQL = database query language

- Key operations:

- SELECT

- INSERT

- UPDATE

- DELETE

- JOIN → combine tables

- GROUP BY → aggregation

- Subquery → nested query

- Index → performance boost

### 👉 Master SQL fundamentals =

### ✔ Strong backend skills

### ✔ Efficient data handling

### ✔ High interview success 🚀

