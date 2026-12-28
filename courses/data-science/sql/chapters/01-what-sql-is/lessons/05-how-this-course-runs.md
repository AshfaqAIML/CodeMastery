---
lesson_id: SQL-CH01-L05
title: "How This Course Runs"
chapter_id: SQL-CH01
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 5
tags: "postgresql,psql,pgadmin,database-setup,practice-dataset,course-roadmap"
---

# How This Course Runs

## Why This Lesson Matters

You now know that a relational database stores information in tables, that PostgreSQL is a database management system, and that SQL is the language used to work with the data. The next step is to practise with a real database rather than only reading examples.

This lesson prepares your workspace, creates a small practice database, and explains how the course is organised. You will use the same small shop example introduced in this chapter so that each new SQL idea has familiar data to work with.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the role of the PostgreSQL server and a SQL client.
- Install or access PostgreSQL and connect with psql or pgAdmin.
- Create the course practice database and its sample tables.
- Run the introductory SELECT, JOIN, and GROUP BY queries.
- Follow a repeatable routine for practising later SQL lessons.

## Prerequisites

You should have completed the previous lesson, "What Is a Database?", and have access to a computer where you can install PostgreSQL or connect to an approved PostgreSQL server. Installing software may require administrator permission. Do not use a production database for course exercises.

## The Course's Practice Environment

We will use **PostgreSQL** for hands-on work. PostgreSQL is free, open-source, and supports the core relational SQL features used throughout the course. Most lessons focus on SQL concepts that transfer to other relational systems. When a command is specific to PostgreSQL, the lesson will say so.

You need two things:

- **PostgreSQL server:** the software that runs the database and executes SQL statements.
- **A client:** a tool that lets you connect to the server and send SQL.

Two suitable clients are:

- **pgAdmin:** a graphical tool. You can create databases, open a query editor, run SQL, and inspect tables.
- **psql:** PostgreSQL's command-line client. It is useful for repeatable practice and for understanding what your tools are doing.

Choose either one. You do not need both to complete the course.

## Install PostgreSQL

Download a supported PostgreSQL release from the [official PostgreSQL downloads page](https://www.postgresql.org/download/). Choose the instructions for your operating system and follow the installer or package-manager guidance.

During installation:

1. Keep the PostgreSQL server component selected.
2. Set a password for the administrative database role when the installer asks.
3. Keep the default port unless you already use it for another PostgreSQL server. The common default is `5432`.
4. Install or select a client such as pgAdmin or psql.
5. Finish the installation and start the PostgreSQL service if it did not start automatically.

**Important:** the password is for your local database installation. Use a password you can manage securely. Do not place real passwords in lesson files, screenshots, Git commits, or public code.

### Check the Installation with psql

Open a terminal.

On Windows, open Command Prompt or PowerShell. If the PostgreSQL installer added the command-line tools to your PATH, run:

```powershell
psql --version
```

If Windows says that `psql` is not recognised, open the SQL Shell (psql) shortcut installed with PostgreSQL, or add the PostgreSQL `bin` directory to your PATH. The exact directory depends on the installed version and installation location.

On macOS or Linux, open Terminal and run:

```bash
psql --version
```

The command should print the installed client version. This checks that the client is available; it does not yet prove that the server is running or that a connection works.

## Connect to PostgreSQL

If you use SQL Shell (psql), accept the local defaults when they match your installation, and enter the password you chose during setup.

You can also connect explicitly from a terminal:

```bash
psql -h localhost -p 5432 -U postgres
```

The options mean:

| Option | Meaning |
|---|---|
| `-h localhost` | Connect to the PostgreSQL server on this computer |
| `-p 5432` | Use port 5432 |
| `-U postgres` | Connect as the database role named `postgres` |

Your administrative role may have a different name. Use the role created by your installation if it is not `postgres`.

After connecting, the prompt usually changes to show the current database and role. Run:

```sql
SELECT version();
```

This is a SQL statement. It asks PostgreSQL to report its version and confirms that the server can execute a query.

### Using pgAdmin Instead

Open pgAdmin, register or select your local PostgreSQL server, and enter the password when prompted. Expand the server in the browser panel. Select a database, open **Query Tool**, type a SQL statement, and use the execute button.

The exact layout can vary slightly between pgAdmin versions. The important point is that the Query Tool sends SQL to the database selected in the browser panel.

## Create the Course Practice Database

A **database connection** is the link between your client and one database on a server. PostgreSQL can manage several databases, so we will create a separate one for this course.

When connected to an existing database as a role allowed to create databases, run:

```sql
CREATE DATABASE sql_course;
```

If PostgreSQL reports that the database already exists, do not create another one with a different name just to continue. Connect to the existing `sql_course` database instead.

In `psql`, switch to the new database with:

```text
\c sql_course
```

The `\c` command is a **psql meta-command**, not SQL. Meta-commands are instructions understood by the psql client itself, so they do not use the same syntax as SQL statements.

In pgAdmin, refresh the Databases list, select `sql_course`, and open its Query Tool. Make sure the Query Tool is connected to `sql_course` before creating tables.

You can check the current database with this SQL query:

```sql
SELECT current_database();
```

It should return `sql_course`.

## Create a Tiny Practice Dataset

We will use a small online shop. A user can place one or more orders. Each order refers to the user who placed it.

First create the `users` table:

```sql
CREATE TABLE users (
    id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name text NOT NULL,
    email text UNIQUE
);
```

Then create the `orders` table:

```sql
CREATE TABLE orders (
    id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id),
    total numeric(10, 2) NOT NULL CHECK (total >= 0)
);
```

A few details to notice:

- `CREATE TABLE` is a SQL command that creates a table.
- `integer` stores whole numbers; `text` stores text; `numeric(10, 2)` stores decimal numbers with up to two digits after the decimal point.
- `PRIMARY KEY` identifies each row.
- `REFERENCES users(id)` makes `orders.user_id` refer to a user.
- `NOT NULL` requires a value. `UNIQUE` prevents duplicate non-null email values. `CHECK` rejects a negative order total.

These are PostgreSQL-compatible table definitions. We will study data types, keys, and constraints in detail in Chapter 7. For now, run the statements in the order shown: create `users` before creating `orders`, because the second table refers to the first.

Add two users:

```sql
INSERT INTO users (name, email)
VALUES
    ('Amina', 'amina@example.test'),
    ('Bilal', 'bilal@example.test');
```

Add three orders:

```sql
INSERT INTO orders (user_id, total)
VALUES
    (1, 249.00),
    (1, 1299.00),
    (2, 499.00);
```

The identity columns generate IDs for new rows. In a brand-new database with no previous inserts, the first two users receive IDs 1 and 2. If you already inserted rows, inspect the actual IDs before inserting orders; never assume an identifier without checking it.

## Run the Three Preview Queries

You have now created data. Try the three SQL ideas introduced in this chapter.

**Read rows with SELECT:**

```sql
SELECT id, name, email
FROM users;
```

**Combine related tables with JOIN:**

```sql
SELECT users.name, orders.total
FROM users
JOIN orders ON orders.user_id = users.id;
```

**Summarise rows with GROUP BY:**

```sql
SELECT user_id, COUNT(*) AS order_count, SUM(total) AS total_spent
FROM orders
GROUP BY user_id;
```

Compare the results. The first query returns user details. The second displays each order alongside its user's name. The third returns one summary row per user ID. In the next chapters, you will learn each operation carefully and understand how to predict its result before running it.

## A Repeatable Practice Routine

For every lesson, follow this routine:

1. Read the explanation and write down the question the query is meant to answer.
2. Predict which rows and columns should appear before executing the query.
3. Type the SQL yourself instead of only copying it.
4. Run it against the practice database.
5. Compare the actual result with your prediction.
6. Change one condition and observe what changes.
7. Complete the exercise and knowledge check without looking at the answer guidance.
8. Save useful queries in a clearly named `.sql` file so you can revisit them.

A query that runs without an error is not automatically a correct query. Check whether it answers the intended question and whether its result contains the rows you expected.

## Course Roadmap

The course contains 12 chapters and 47 lessons. The three introductory lessons in this chapter are already published on the website. The two new Chapter 1 lessons complete the foundations; the remaining chapters will turn each preview into confident working skill.

| Chapter | What you will learn |
|---|---|
| 1. What SQL Is | Databases, tables, and the first previews |
| 2. Your First Queries, Properly | SELECT, filtering, sorting, limits, and NULL |
| 3. Joining Tables, Properly | Inner, outer, multi-table, and self joins |
| 4. Aggregation, Properly | COUNT, SUM, AVG, GROUP BY, and HAVING |
| 5. Subqueries and CTEs | Nested queries and readable query steps |
| 6. Modifying Data Safely | INSERT, UPDATE, DELETE, and transactions |
| 7. Designing Tables in Practice | Data types, keys, constraints, and normalisation |
| 8. Views, Indexes and Query Plans | Reusable queries and performance inspection |
| 9. Analytical SQL | Window functions, dates, cohorts, and funnels |
| 10. SQL inside Applications | Connections, safe parameters, ORMs, and pagination |
| 11. Capstone Project | Load data, answer questions, and present findings |
| 12. Final Assessment and Next Steps | Review, mock assessment, and next learning steps |

The SQL course teaches how to work with relational data. The separate DBMS course covers deeper topics such as storage, internal execution, and recovery. The Data Science and Data Engineering courses build on SQL for broader analytical and data-platform work.

## Practical Exercise

Complete this setup independently.

1. Confirm that the PostgreSQL client is installed.
2. Connect to the local server.
3. Create or connect to `sql_course`.
4. Run `SELECT current_database();`.
5. Create the `users` and `orders` tables.
6. Insert the two users and three orders.
7. Run all three preview queries.
8. Save the table definitions and queries in a file named `chapter-01-practice.sql`.

### Answer Guidance

Your practice database should contain two tables. The `users` table should contain two rows; the `orders` table should contain three rows. The SELECT query should show two users. The JOIN query should show three order rows with the matching user names. The GROUP BY query should show two summary rows: one for each user who has orders.

If your results differ, inspect the rows in both tables before changing the SQL. Check that the `user_id` values in `orders` match real `users.id` values.

## Common Setup Problems

| Symptom | What to check |
|---|---|
| `psql` is not recognised | Use the SQL Shell shortcut or add PostgreSQL's `bin` directory to PATH |
| Connection refused | Confirm the PostgreSQL service is running and the host and port are correct |
| Password authentication failed | Check the role name and enter the password configured for that role |
| Database already exists | Connect to the existing `sql_course` database instead of creating another |
| Relation does not exist | Confirm you are connected to `sql_course` and that the table was created successfully |
| Foreign-key error while inserting orders | Check that each `user_id` exists in `users.id` |

Do not solve a connection problem by disabling database authentication or exposing a password. Fix the connection settings and keep credentials private.

## Knowledge Check

1. What is the difference between a PostgreSQL server and the psql client?
2. Why do we create a separate `sql_course` database?
3. Which command confirms the database to which your current session is connected?
4. Why must the `users` table be created before the `orders` table in this example?
5. Is `\c sql_course` SQL?
6. What should the JOIN preview return?
7. What is the purpose of saving your queries in a `.sql` file?
8. Why should you predict the result before running a query?

### Check Your Understanding

1. The server manages the database and executes statements; psql is a client that connects to it and sends commands.
2. It keeps course exercises separate from other databases and projects.
3. `SELECT current_database();`
4. The orders table contains a foreign key that refers to `users(id)`, so the referenced table must exist first.
5. No. It is a psql meta-command.
6. One row per matching order, showing the user's name and the order total.
7. It preserves your work so it can be rerun, reviewed, and improved.
8. Predicting makes you think about the meaning of the query instead of treating execution without an error as proof of correctness.

## Summary

You now have a PostgreSQL practice environment and a small database with related `users` and `orders` tables. You have run a SELECT query, a JOIN, and a GROUP BY query. Keep this database for the rest of the course. The next chapter begins the detailed study of SELECT, filtering, ordering, limiting, and NULL values.

## Key Terminology

| Term | Meaning |
|---|---|
| PostgreSQL server | The service that manages databases and executes SQL |
| Client | A tool used to connect to a database server |
| psql | PostgreSQL's command-line client |
| pgAdmin | A graphical administration and query tool for PostgreSQL |
| Database connection | A session linking a client to a server and database |
| CREATE DATABASE | SQL command that creates a database |
| CREATE TABLE | SQL command that creates a table |
| INSERT | SQL command that adds rows |
| Identity column | A column whose values are generated automatically |
| Constraint | A rule that restricts which values can be stored |
| Meta-command | A command handled by a client such as psql, rather than by the SQL server |

## Further Reading

- [PostgreSQL Downloads](https://www.postgresql.org/download/)
- [PostgreSQL Documentation: Getting Started](https://www.postgresql.org/docs/current/tutorial.html)
- [PostgreSQL Documentation: psql](https://www.postgresql.org/docs/current/app-psql.html)
- [pgAdmin Documentation](https://www.pgadmin.org/docs/)
