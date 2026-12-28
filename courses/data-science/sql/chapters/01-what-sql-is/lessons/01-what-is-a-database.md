---
lesson_id: SQL-CH01-L01
title: "What Is a Database?"
chapter_id: SQL-CH01
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 25
order: 1
tags: "database,relational-database,table,row,column,primary-key,foreign-key"
---

# What Is a Database?

## Why This Lesson Matters

Imagine running a small online shop. You need to remember who your customers are, what they bought, how much each order cost, and when the order was placed. A notebook might work for a few customers. A spreadsheet may work for a small list. But as the shop grows, people need to find information quickly, update it safely, and connect related records without mixing them up.

A **database** is an organised place where information is stored so that software and people can find, update, and manage it reliably. In this course, we will work mainly with a *relational database*: a database that organises information into tables and connects those tables through relationships.

The language we use to ask questions of a relational database is **SQL**, usually pronounced “S-Q-L” or “sequel”. SQL stands for Structured Query Language. SQL is not the database itself. It is the language we use to communicate with a database system.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a database is and why software uses one.
- Distinguish a database, a DBMS, and SQL.
- Identify tables, rows, columns, and values.
- Explain how primary keys and foreign keys connect related tables.
- Describe when a relational database is more suitable than one large spreadsheet.

## Prerequisites

No prior database or SQL knowledge is required. This lesson begins with everyday examples and introduces each database term before using it further.

## Database, DBMS, and SQL: Three Different Things

These terms are related, but they do not mean the same thing.

| Term | Plain-language meaning | Example |
|---|---|---|
| Database | The organised collection of stored information | The shop's users and orders |
| Database management system (DBMS) | The software that stores, protects, and manages databases | PostgreSQL |
| SQL | The language used to request information or make permitted changes | `SELECT name FROM users;` |

Think of a library. The collection of books is like the database. The library's organised system for cataloguing, lending, and returning books is like the DBMS. The request you make to find a book is like a query written in SQL.

**PostgreSQL** is the database system used for the practical exercises in this course. It is a widely used open-source relational DBMS. Other systems, including MySQL, SQLite, SQL Server, and Oracle Database, also work with SQL, although some details and features differ between them.

## Tables, Rows, and Columns

A relational database stores information in **tables**. A table is similar to a carefully organised spreadsheet: it describes one kind of thing, such as a user, a product, or an order.

A table has:

- **Columns**: the named properties we store, such as a person's name or email address.
- **Rows**: individual records. One row represents one particular item or person.
- **Values**: the actual pieces of information stored where a row and a column meet.

For example, a small `users` table might look like this:

| id | name | email |
|---:|---|---|
| 1 | Amina | amina@example.test |
| 2 | Bilal | bilal@example.test |
| 3 | Sana | sana@example.test |

Here, `id`, `name`, and `email` are columns. Amina's complete record is one row. The value `amina@example.test` is one cell value.

A table should describe one kind of thing consistently. The `users` table describes users. An `orders` table describes orders. This separation makes information easier to maintain and connect.

## How Two Tables Can Be Related

An order belongs to a user. We could copy the user's name and email into every order row, but that repeats information and creates opportunities for mistakes. Instead, we store the user once and refer to that user from the order.

![A users table and an orders table connected by the user ID: the user ID is the primary key in users and a foreign key in orders.](../assets/database-tables-and-relationships.svg)

The important terms are:

- A **primary key** is a column, or group of columns, that uniquely identifies each row in a table. In our example, `users.id` identifies one user.
- A **foreign key** is a column, or group of columns, that refers to a key in another table. In our example, `orders.user_id` points to `users.id`.

The primary key helps distinguish one row from every other row. The foreign key expresses a relationship and allows the database to check that an order does not refer to a user that does not exist. We will study keys and constraints properly in Chapter 7; for now, remember that keys help tables refer to one another safely.

## What Does SQL Do?

SQL lets us describe what information we want. A request for data is called a **query**.

For example:

```sql
SELECT name
FROM users;
```

Read it in plain English: “Select the name column from the users table.” The database returns the names it finds.

We can also ask for related information from more than one table:

```sql
SELECT users.name, orders.total
FROM users
JOIN orders ON orders.user_id = users.id;
```

This is a **JOIN**: it combines related rows from tables. We will learn the different kinds of joins carefully in Chapter 3.

Or we can ask the database to calculate a summary:

```sql
SELECT user_id, COUNT(*) AS order_count
FROM orders
GROUP BY user_id;
```

This groups orders by user and counts the orders in each group. The operation is called **aggregation**. We will study it in Chapter 4.

These three small examples preview the course's central skills: selecting information, joining related tables, and summarising rows. Do not worry about memorising the syntax yet. Each idea will be rebuilt step by step.

## Why Use a Database Instead of One Large Spreadsheet?

A spreadsheet is useful, and it is often the right tool for small, personal tasks. A database becomes valuable when information must be shared and managed consistently.

A relational DBMS can:

1. **Reduce accidental inconsistency.** Rules can prevent duplicate identifiers or invalid references.
2. **Connect related information.** Users, orders, products, and payments can be stored separately and queried together.
3. **Handle concurrent work.** Multiple people or application requests can work with the same database under controlled rules.
4. **Protect important changes.** Transactions can group related changes so they succeed or fail together.
5. **Control access.** Database permissions can restrict who may read or change particular information.

A database does not automatically make every design correct. Poorly designed tables and careless queries can still cause errors. The goal of this course is to help you use SQL thoughtfully.

## A Small Mental Model

When you write a SQL query, you describe the result or change you want. The DBMS interprets that request, works with the stored data, and returns a result or a status.

```text
Your question
     |
     v
SQL statement
     |
     v
Database management system
     |
     v
Stored tables  ----->  Result or change
```

You do not need to know the internal storage engine to begin writing queries. The separate DBMS course covers those deeper internals.

## Practical Exercise

Use the small shop example above. Do this before reading the answer guidance.

1. In the `users` table, identify the columns and count the rows.
2. Explain the difference between a row and a column in your own words.
3. State why `id` is a better identifier for a user than the person's name.
4. In the `orders` table from the diagram, identify the column that refers to a user.
5. Explain why storing a user's name in every order row can create repeated information.
6. Write one sentence explaining the difference between SQL and PostgreSQL.

### Answer Guidance

1. The columns are `id`, `name`, and `email`; the example contains three user rows.
2. A column describes one property shared by records. A row contains the values for one particular record.
3. Two people can have the same name, but the primary key must uniquely identify each user.
4. `orders.user_id` refers to `users.id`.
5. If the user's name changes, repeated copies may not all be updated. Keeping the user in one place avoids that particular inconsistency.
6. SQL is the language used to communicate with a database; PostgreSQL is software that manages relational databases and understands SQL.

## Common Beginner Mistakes

- **Calling SQL a database.** SQL is a language; PostgreSQL is a DBMS; a database is the organised information managed by that software.
- **Confusing a row with a column.** A row is one record; a column is one named property.
- **Assuming a name is always unique.** Names can repeat. A primary key provides a dependable identifier.
- **Thinking a foreign key copies another row.** It stores a reference to a related key; it does not copy the whole record.
- **Believing every database is relational.** This course focuses on relational databases, but other database models also exist.

## Knowledge Check

Answer without looking back at the lesson.

1. What is a database?
2. What does a DBMS do?
3. What is SQL used for?
4. In a table, what is the difference between a row and a column?
5. What problem does a primary key solve?
6. What does a foreign key refer to?
7. Why might a shop store users and orders in separate tables?
8. What does a JOIN allow a query to do?

### Check Your Understanding

1. A database is an organised collection of information that can be stored, found, and managed.
2. A DBMS is the software that manages databases and controls access to their data.
3. SQL is used to request information and perform supported operations on relational data.
4. A row is one record; a column is one property recorded for each row.
5. It uniquely identifies a row.
6. It refers to a key in another table, expressing a relationship.
7. The tables describe different things; separating them avoids unnecessary repetition and lets them be connected through keys.
8. A JOIN combines related rows from two or more tables.

## Summary

A relational database organises information into tables. Tables contain rows and columns. A DBMS such as PostgreSQL manages the database, while SQL is the language used to work with its data. Primary keys identify rows, and foreign keys connect related tables. These ideas are the foundation for every query in this course.

## Key Terminology

| Term | Meaning |
|---|---|
| Database | An organised collection of stored information |
| Relational database | A database that organises information into related tables |
| DBMS | Software that manages databases |
| SQL | Structured Query Language; the language used to work with relational data |
| Table | A named collection of rows and columns describing one kind of thing |
| Row | One record in a table |
| Column | A named property recorded for rows |
| Primary key | A value that uniquely identifies a row |
| Foreign key | A value that refers to a key in another table |
| Query | A request written in a query language, such as SQL |
| JOIN | An operation that combines related rows from tables |
| Aggregation | An operation that summarises multiple rows, often with a count or total |

## Further Reading

- [PostgreSQL: What Is PostgreSQL?](https://www.postgresql.org/about/)
- [PostgreSQL Tutorial: Introduction](https://www.postgresql.org/docs/current/tutorial.html)
- [SQLBolt: Introduction to SQL](https://sqlbolt.com/)
