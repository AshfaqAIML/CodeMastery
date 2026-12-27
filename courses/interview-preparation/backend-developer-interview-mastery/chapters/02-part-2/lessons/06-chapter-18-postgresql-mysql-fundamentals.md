---
lesson_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02-L06
title: "PostgreSQL / MySQL Fundamentals"
chapter_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY-CH02
course_id: BACKEND-DEVELOPER-INTERVIEW-MASTERY
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "backend-developer-interview-mastery"
original_slug: "chapter-18-postgresql-mysql-fundamentals"
---

**Summary.** PostgreSQL and MySQL are two of the most widely used relational database management systems (RDBMS). They are used in: Web applications Enterprise systems Backend APIs Understanding their fundamentals is essential for backend development and interviews.
**Prerequisites.** None recorded.

---

# PostgreSQL / MySQL Fundamentals

## Introduction

PostgreSQL and MySQL are two of the most widely used relational database management systems (RDBMS).

They are used in:

Web applications

Enterprise systems

Backend APIs

Understanding their fundamentals is essential for backend development and interviews.

## What is PostgreSQL?

### Definition

### PostgreSQL is an advanced, open-source relational database known for:

- Reliability

- Advanced features

- Strong compliance with SQL standards

## What is MySQL?

### Definition

### MySQL is a popular relational database known for:

- Simplicity

- Speed

- Wide adoption

## PostgreSQL vs MySQL

## Core Concepts of Relational Databases

## Tables

Data is stored in tables.

### Example:

## Rows

Each row represents a record.

## Columns

Each column represents a field.

## Primary Key

- Unique identifier

- Cannot be null

### Example:

- id

## Foreign Key

- Links two tables

### Example:

- user_id in orders table

## Creating a Table

```text
CREATE TABLE users ( id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100));
```

## Insert Data

```text
INSERT INTO users (name, email)VALUES ('Ali', 'a@mail.com');
```

## Fetch Data

```text
SELECT * FROM users;
```

## Update Data

```text
UPDATE usersSET name = 'Ahmed'WHERE id = 1;
```

## Delete Data

```text
DELETE FROM usersWHERE id = 1;
```

## Data Types

### Common Data Types

- INTEGER → numbers

- VARCHAR → text

- TEXT → long text

- BOOLEAN → true/false

- DATE → date

### Example

### age INTEGER,is_active BOOLEAN

## Constraints

Constraints ensure data validity.

### NOT NULL

### Field cannot be empty

### UNIQUE

### No duplicate values

### PRIMARY KEY

### Unique identifier

### FOREIGN KEY

### Maintains relationships

### Example

### email VARCHAR(100) UNIQUE NOT NULL

## Indexing

### What is Index?

Index improves query speed.

### Example

```text
CREATE INDEX idx_user_emailON users(email);
```

### Why Important

- Faster searches

- Better performance

## Joins (Basic Idea)

Used to combine data from multiple tables.

### Example

### Users and Orders:

```text
SELECT users.name, orders.itemFROM usersJOIN orders ON users.id = orders.user_id;
```

## Normalization

### Definition

Process of organizing data to reduce redundancy.

### Benefits

- Avoid duplication

- Improve consistency

- Easier updates

## Example

### Instead of storing user data multiple times:

- Use separate tables

- Link using foreign keys

## Transactions

### Definition

A transaction is a group of operations executed together.

### Example

```text
BEGIN;UPDATE accounts SET balance = balance - 100 WHERE id = 1;UPDATE accounts SET balance = balance + 100 WHERE id = 2;COMMIT;
```

### If Error Occurs

```text
ROLLBACK;
```

## ACID Properties

### Atomicity

### All operations succeed or fail together

### Consistency

### Database remains valid

### Isolation

### Transactions do not interfere

### Durability

### Changes are permanent

## Database Connection in Backend

### Example (Python concept):

```text
import psycopg2conn = psycopg2.connect( database="test", user="user", password="pass")
```

## ORM Example (SQLAlchemy)

### user = User(name="Ali")db.add(user)db.commit()

## Real-World Example: E-Commerce

### Tables:

- Users

- Products

- Orders

### Relationships:

- User places order

- Order contains products

## Common Mistakes

- Not using indexes

- Poor table design

- Ignoring constraints

- Writing inefficient queries

- Not using transactions

## Key Concepts to Remember

- PostgreSQL and MySQL are relational databases

- Data stored in tables

- SQL used to query data

- Constraints ensure data validity

- Index improves performance

- Transactions ensure reliability

## Interview Questions and Answers

### What is PostgreSQL?

An advanced relational database system.

### What is MySQL?

A popular relational database used in web applications.

### What is a primary key?

A unique identifier for each record.

### What is a foreign key?

A key used to link tables.

### What is indexing?

A technique to improve query performance.

## Interview Tip

### Always explain with:

- Table example

- Query example

- Real-world use case

## Mini Practice Task

### Design tables:

- Users

- Orders

### Think:

- Primary key

- Foreign key

## Chapter Summary

## Key Takeaways (recorded)

- PostgreSQL and MySQL are widely used databases
- Tables store structured data
- SQL is used for operations
- Indexing improves performance
- Transactions ensure consistency

