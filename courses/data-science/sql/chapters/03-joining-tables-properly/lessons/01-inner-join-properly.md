---
lesson_id: SQL-CH03-L01
title: "INNER JOIN, Properly"
chapter_id: SQL-CH03
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 1
tags: "sql,inner-join,relationships,join-condition,postgresql"
---

# INNER JOIN, Properly

## Why This Lesson Matters

A shop keeps customer details in one table and purchases in another. A school might keep students in one table and exam results in another. A hospital might store patients and appointments separately. This is useful because each fact has a natural place, but it creates a practical question: how do we read related facts together?

A **join** combines information from two tables by comparing values that describe the same relationship. An **INNER JOIN** returns only the row combinations for which the join condition finds a match on both sides. Think of two guest lists: an inner join is the list of people whose names appear on both lists. Someone who appears on only one list is not included.

You have already seen a short JOIN example in Chapter 1. This lesson turns that preview into a repeatable method. The most important habit is to predict what one output row represents before writing the query.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an INNER JOIN keeps and what it leaves out.
- Identify the related columns that form a join condition.
- Use table aliases and qualified column names to make a query readable.
- Predict how one-to-many relationships affect the number of output rows.
- Recognise accidental row multiplication instead of hiding it with DISTINCT.

## Prerequisites and the Practice Tables

This lesson uses the PostgreSQL practice database from Chapter 1. It contains two tables:

**users** stores one row for each customer.

| id | name | email |
|---:|---|---|
| 1 | Amina | amina@example.test |
| 2 | Bilal | bilal@example.test |

**orders** stores one row for each order.

| id | user_id | total |
|---:|---:|---:|
| 1 | 1 | 249.00 |
| 2 | 1 | 1299.00 |
| 3 | 2 | 499.00 |

The column **users.id** identifies a user. The column **orders.user_id** records the user who placed an order. The value in orders.user_id refers to users.id. This is the relationship we will use.

A **primary key** is a column, or group of columns, that uniquely identifies a row. A **foreign key** is a value in one table that refers to a key in another table. You met both ideas in Chapter 1; here they become the bridge for a query.

## The Basic Shape of an INNER JOIN

Study this query:

~~~sql
SELECT
    users.name,
    orders.id AS order_id,
    orders.total
FROM users
INNER JOIN orders
    ON orders.user_id = users.id
ORDER BY orders.id;
~~~

Read it in parts:

1. SELECT chooses the columns to display.
2. FROM users starts with the users table.
3. INNER JOIN orders makes the orders table available for matching.
4. ON states how a user row and an order row are related.
5. ORDER BY sorts the finished result by order ID.

The **join condition** is the comparison after ON. It tells the database which rows belong together. Here, an order belongs beside the user whose ID equals the order's user_id.

The result is:

| name | order_id | total |
|---|---:|---:|
| Amina | 1 | 249.00 |
| Amina | 2 | 1299.00 |
| Bilal | 3 | 499.00 |

There are three output rows because there are three matching orders. Amina appears twice because she has two matching orders. That is not a duplicate error. Each row represents one user-order pair.

## Predict the Row Count Before You Run the Query

A join does not automatically produce one row per user or one row per order. The join produces one row for every matching pair.

Imagine these two lists:

- User 1 is Amina.
- Order 1 belongs to User 1.
- Order 2 also belongs to User 1.

Amina therefore matches two order rows. The result contains two pairs:

- Amina + Order 1
- Amina + Order 2

Bilal matches one order, so he contributes one pair. The total is three pairs.

This is a **one-to-many relationship**: one user can be related to many orders, while each order in this example belongs to one user. In a one-to-many join, the row from the one-side may repeat once for each matching row on the many-side.

Before executing a join, ask:

- What does one row in the first table represent?
- What does one row in the second table represent?
- Which values connect them?
- Can one row on either side match several rows on the other side?
- What should one row in the final result represent?

These questions prevent many beginner mistakes.

## Use Short, Clear Table Aliases

When queries grow, repeating long table names makes them harder to read. A **table alias** is a temporary short name used inside one query.

~~~sql
SELECT
    u.id AS user_id,
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
ORDER BY o.id;
~~~

Here, u means users and o means orders. The aliases exist only for this statement; they do not rename the actual tables.

A column can be written as table_alias.column_name. This is called a **qualified column name**. Qualification is especially important when both tables contain a column named id. Writing only id would be unclear, but u.id and o.id identify the intended columns.

Use aliases that communicate meaning. u and o are short and understandable for these two familiar tables. In a longer query, names such as customer, purchase, and item may be clearer than a collection of unrelated single letters.

## The Join Condition Is Not Optional

Consider this query:

~~~sql
SELECT
    u.name,
    o.id AS order_id
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id;
~~~

The ON condition connects each order to its owner.

If you remove the relationship condition and ask SQL to combine every user with every order, you create a **Cartesian product**: every row from one table is paired with every row from the other table. Two users and three orders would produce six combinations, including false combinations such as Amina paired with Bilal's order.

A Cartesian product is sometimes intentional, but it is not a substitute for a missing relationship condition. When a join unexpectedly returns far more rows than expected, inspect the ON condition first.

## More Than One Condition

A join condition can contain multiple comparisons. Suppose you only want to match orders belonging to a particular user and having a total above 500:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
   AND o.total > 500;
~~~

The condition still connects the two tables through their relationship, then restricts which pairs qualify. In this example only Amina's 1299.00 order qualifies.

For beginners, keep the relationship condition easy to recognise. Add extra conditions only when they express a real rule in the question.

## What Happens When There Is No Match?

An INNER JOIN leaves out a row if it has no matching row on the other side. Imagine adding a new user named Sara who has not placed an order. A query joining users to orders with INNER JOIN will not show Sara.

Likewise, if an orders row could not find a matching user, it would not appear in the inner-join result. In our practice schema, the foreign-key constraint prevents a normal order from referring to a user ID that does not exist. You will learn how to keep unmatched rows in the next lesson.

Notice the difference between these two statements:

- The user exists in the users table.
- The user appears in this INNER JOIN result.

The second is only true when a matching order exists.

## A Second Worked Example: Count Orders per User

You can join the same tables and choose a different set of output columns:

~~~sql
SELECT
    u.id,
    u.name,
    o.id AS order_id
FROM users AS u
JOIN orders AS o
    ON o.user_id = u.id
WHERE u.id = 1
ORDER BY o.id;
~~~

The word JOIN without the word INNER means INNER JOIN in PostgreSQL and standard SQL usage. This query returns two rows because user 1 has two orders. The WHERE condition filters the joined result to Amina's user ID.

The query's meaning is: show each order that belongs to user 1. It is not: show one row for user 1. Always describe the output row in a sentence. Here, one output row represents one matching order belonging to the selected user.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Joining two tables without the relationship condition | Every possible pair may be produced | Write and inspect the ON condition |
| Joining users.id to orders.id | Both columns are IDs, but they identify different things | Join orders.user_id to users.id |
| Assuming one output row per user | A user with several orders appears several times | Predict the relationship's cardinality |
| Using SELECT * in every join | Repeated names and unnecessary columns make output confusing | Choose and qualify the columns needed |
| Adding DISTINCT to hide repeated customers | Repeated users may represent valid separate orders | Decide what one result row should represent |
| Writing an ambiguous id column | Both tables may contain a column named id | Qualify it with an alias |

**Do not treat every repeated value as a duplicate row.** Amina appears twice because she has two orders. Removing one row would discard a real fact.

## Practical Exercise

Use the users and orders tables from the course database.

1. Write a query that shows each user's name beside each order total.
2. Include the order ID and sort by it.
3. Use the aliases u and o.
4. Predict the number of result rows before executing the query.
5. Add a WHERE condition for user ID 1. How many rows remain?
6. Change the selected columns so the result shows the email address rather than the user's name.
7. In one sentence, explain why a user can appear more than once.

### Answer Guidance

One correct answer is:

~~~sql
SELECT
    u.name,
    u.email,
    o.id AS order_id,
    o.total
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
ORDER BY o.id;
~~~

With the sample data, the result contains three rows. Adding WHERE u.id = 1 leaves two rows. The user appears more than once because each matching order creates a separate user-order pair.

Do not worry if your generated IDs differ from the sample. Inspect your own rows and use the real key values in your explanation.

## Knowledge Check

1. In plain language, what does an INNER JOIN return?
2. What is the purpose of the ON condition?
3. Why does Amina appear twice in the sample result?
4. Which columns connect users to orders?
5. If a user has no orders, will an INNER JOIN show that user?
6. What is a Cartesian product?
7. Why can SELECT DISTINCT be a dangerous way to fix a join that returns too many rows?
8. What does one row represent in the first worked example?

### Check Your Understanding

1. It returns combinations of rows where the join condition finds a match on both sides.
2. It describes how rows from the two tables are related and which pairs should match.
3. She has two orders, so there are two valid user-order pairs.
4. orders.user_id refers to users.id.
5. No. The inner join excludes a user without a matching order.
6. It pairs every row from one table with every row from the other table.
7. It can hide a mistaken join while also removing legitimate repeated values or rows.
8. One matching user-order pair, with the user's name and the order details.

## Summary

An INNER JOIN combines rows that satisfy a relationship condition. The ON clause defines that relationship. In a one-to-many relationship, a row from the one-side can appear several times because it matches several rows on the many-side. Use aliases and qualified column names to keep the query clear. Most importantly, decide what one output row represents and predict the row count before running the query.

## Key Terminology

| Term | Meaning |
|---|---|
| Join | A query operation that combines related rows from tables |
| INNER JOIN | A join that keeps only matching row combinations |
| Join condition | The rule, usually written after ON, that determines which rows match |
| Primary key | A value that uniquely identifies a row |
| Foreign key | A value that refers to a key in another table |
| Table alias | A temporary short name for a table in one query |
| Qualified column name | A column reference that includes its table or alias |
| One-to-many relationship | A relationship in which one row can be related to several rows in another table |
| Cartesian product | Every possible combination of rows from two tables |
| Cardinality | The number of rows or the shape of a relationship |

## Further Reading

- [PostgreSQL Documentation: Table Expressions and Joins](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [SQLBolt: Lesson 6 — Multi-table Queries with JOINs](https://sqlbolt.com/lesson/select_queries_with_joins)
- [PostgreSQL Tutorial: PostgreSQL Joins](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-joins/)
