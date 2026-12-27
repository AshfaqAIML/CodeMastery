---
lesson_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01-L09
title: "Database Design"
chapter_id: BACKEND-DEVELOPMENT-AND-DATABASES-CH01
course_id: BACKEND-DEVELOPMENT-AND-DATABASES
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "backend-development-and-databases"
original_slug: "chapter-9-database-design"
---

**Summary.** Writing queries is one part of backend development.
**Prerequisites.** None recorded.

---

# Database Design

### (Normalization, Relationships, Schema Design, Real-World Modeling)

## Introduction (Why This Matters in Backend)

Writing queries is one part of backend development.

Designing the database correctly is even more important.

### 🔹 Why Database Design Matters?

### A poorly designed database leads to:

### ❌ Duplicate data

### ❌ Inconsistent data

### ❌ Difficult queries

### ❌ Poor performance

### 🔹 Real Example:

### Bad design:

### Users Tablename | order1 | order2 | order3

### Good design:

### Users Table + Orders Table

### 👉 Backend developers must:

- Design tables

- Define relationships

- Ensure data consistency

### 👉 If you master this:

- You build scalable systems

- You write efficient queries

- You perform well in interviews

## Core Concepts

## What is Database Design?

### Database design is:

### 👉 Organizing data into tables

### 👉 Defining relationships between tables

### 🔹 Goals:

- Reduce redundancy

- Improve performance

- Maintain consistency

## Normalization (Very Important)

### Normalization means:

### 👉 Organizing data to remove duplication

### 🔹 Why Normalize?

- Avoid repeated data

- Reduce storage

- Improve consistency

## Normal Forms (Interview Important)

### 🔹 1st Normal Form (1NF)

### Rule:

- No repeating groups

- Atomic values

### ❌ Bad:

### Username | phonesAli | 123,456

### ✅ Good:

### UserPhonesname | phoneAli | 123Ali | 456

### 🔹 2nd Normal Form (2NF)

### Rule:

- Remove partial dependency

### 👉 Data should depend on whole primary key

### 🔹 3rd Normal Form (3NF)

### Rule:

- Remove transitive dependency

### ❌ Bad:

### Userid | city_id | city_name

### ✅ Good:

### Users Tableid | city_idCity Tableid | city_name

### Backend Insight:

- Most systems use up to 3NF

## Relationships (Very Important)

### 🔹 Types of Relationships:

### One-to-One

### User → Profile

### One-to-Many (Most Common)

### User → Orders

### Example:

### Usersid | nameOrdersid | user_id

### Many-to-Many

### Students ↔ Courses

### Example:

### Student_Coursestudent_id | course_id

### Backend Insight:

- Most real systems use:

- One-to-many

- Many-to-many

## Primary Key & Foreign Key

### 🔹 Primary Key

- Unique identifier

- Cannot be null

### id INT PRIMARY KEY

### 🔹 Foreign Key

- Links tables

### user_id INT REFERENCES users(id)

### Backend Insight:

- Ensures data integrity

## Schema Design (Practical)

### Example: E-commerce System

### Users Table:

### id | name | email

### Products Table:

### id | name | price

### Orders Table:

### id | user_id | product_id

### Relationships:

- User → Orders

- Product → Orders

## Denormalization (Advanced Concept)

### 🔹 What is Denormalization?

### 👉 Adding redundancy for performance

### Example:

### Orders Tableuser_name stored directly

### Why Use?

- Faster queries

- Less joins

### Trade-off:

## Constraints (Data Integrity)

### Types:

- NOT NULL

- UNIQUE

- PRIMARY KEY

- FOREIGN KEY

### Example:

### email VARCHAR UNIQUE NOT NULL

### Backend Insight:

- Prevent invalid data

## ER Diagram (Conceptual Understanding)

### 🔹 What is ER Diagram?

### Shows:

- Entities (tables)

- Relationships

### Example:

### User → Order → Product

### Backend Insight:

- Used before building DB

## Real-World Examples

### Example 1: User-Order Relationship

### User → Orders (One-to-Many)

### Example 2: Many-to-Many

### Students ↔ Courses

### Example 3: Normalized Data

### Separate tables for:

- User

- Address

### Example 4: Denormalized Data

### Store extra fields for speed

## Code Examples (SQL Design)

### Create Table:

```sql
CREATE TABLE users ( id INT PRIMARY KEY, name VARCHAR);
```

### Foreign Key:

```sql
CREATE TABLE orders ( id INT, user_id INT REFERENCES users(id));
```

### Many-to-Many Table:

```sql
CREATE TABLE student_course ( student_id INT, course_id INT);
```

### Constraints:

### email VARCHAR UNIQUE NOT NULL

## Common Mistakes

### ❌ Not normalizing data

### ❌ Too many tables (over-normalization)

### ❌ Missing foreign keys

### ❌ Poor relationships

### ❌ No constraints

## Interview Questions with Answers

### Q1: What is normalization?

### Removing duplicate data

### Q2: What is 1NF?

### Atomic values

### Q3: What is 2NF?

### No partial dependency

### Q4: What is 3NF?

### No transitive dependency

### Q5: What is primary key?

### Unique identifier

### Q6: What is foreign key?

### Links tables

### Q7: One-to-many example?

### User → Orders

### Q8: What is denormalization?

### Adding redundancy for performance

## Summary (Quick Revision)

- Database design = organizing data

- Normalize data:

- 1NF

- 2NF

- 3NF

- Relationships:

- One-to-one

- One-to-many

- Many-to-many

- Keys:

- Primary

- Foreign

- Use constraints for integrity

### 👉 Master database design =

### ✔ Scalable systems

### ✔ Clean data structure

### ✔ Strong interview performance 🚀

