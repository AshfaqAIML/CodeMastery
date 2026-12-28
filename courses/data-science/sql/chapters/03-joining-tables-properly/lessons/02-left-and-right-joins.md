---
lesson_id: SQL-CH03-L02
title: "LEFT and RIGHT Joins"
chapter_id: SQL-CH03
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 2
tags: "sql,left-join,right-join,outer-join,null,postgresql"
---

# LEFT and RIGHT Joins

## Why This Lesson Matters

In the previous lesson, you learned that an INNER JOIN keeps only matching pairs. That is useful when you want to see orders alongside the customers who placed them. But business questions often ask for something different:

- Show every customer, including customers who have never ordered.
- Show every department, including departments that currently have no employees.
- Show every product, including products that have never been sold.

An INNER JOIN cannot answer these questions by itself because it removes rows with no match.

A **LEFT JOIN** keeps every row from the table on the left side of the join and adds matching columns from the right side. If no match exists, the right-side columns contain NULL. Think of a class register matched with an exam-results list: every learner remains on the register, even when a result has not yet been recorded.

A LEFT JOIN is a type of **outer join**. Outer joins preserve rows from one or both sides even when a match is missing.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between INNER JOIN and LEFT JOIN.
- Keep all rows from the left table, even when no match exists.
- Interpret NULL values introduced by an outer join.
- Rewrite a RIGHT JOIN as a LEFT JOIN by reversing table order.
- Place filters in ON or WHERE deliberately.
- Find rows that have no matching row in another table.

## Prerequisites and Sample Data

Use the course's users and orders tables.

| users.id | users.name |
|---:|---|
| 1 | Amina |
| 2 | Bilal |
| 3 | Sara |

| orders.id | orders.user_id | orders.total |
|---:|---:|---:|
| 1 | 1 | 249.00 |
| 2 | 1 | 1299.00 |
| 3 | 2 | 499.00 |

Sara is a new user with no order. You can add a row for her in your practice database:

~~~sql
INSERT INTO users (name, email)
VALUES ('Sara', 'sara@example.test');
~~~

If Sara is already present, do not insert her again. Inspect the users table first.

## INNER JOIN Versus LEFT JOIN

The inner join:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
ORDER BY u.id, o.id;
~~~

returns only users who have orders. Sara is absent.

Now change one word:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
ORDER BY u.id, o.id;
~~~

The result includes Sara:

| name | order_id | total |
|---|---:|---:|
| Amina | 1 | 249.00 |
| Amina | 2 | 1299.00 |
| Bilal | 3 | 499.00 |
| Sara | NULL | NULL |

The row for Sara is not a real order. PostgreSQL fills the missing right-side values with NULL to show that no matching order was found.

**NULL** represents a missing or unknown value. It is not the number zero, an empty string, or the text "NULL". A NULL in the order columns here means there is no matching order row for Sara. It does not mean Sara has an order whose total is zero.

## Read the Words LEFT and RIGHT Literally

In this query:

~~~sql
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
~~~

users is the left table because it appears before LEFT JOIN. orders is the right table because it appears after it.

The LEFT JOIN rule is:

- Keep every row from users.
- Add an orders row where the ON condition finds a match.
- When there is no matching order, return the user row and place NULL in the orders columns.

A **RIGHT JOIN** does the opposite: it keeps every row from the table on the right and attaches matching rows from the table on the left.

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
RIGHT JOIN orders AS o
    ON o.user_id = u.id
ORDER BY o.id;
~~~

This query keeps every order. If an order had no matching user, it would still appear, with NULL values for the user columns. In our practice schema, a foreign-key constraint normally prevents that situation, but the join's rule is still important.

## RIGHT JOIN Can Usually Be Rewritten as LEFT JOIN

Many developers prefer LEFT JOIN because it lets them read the query from the table whose rows they want to preserve.

The previous RIGHT JOIN can be written like this:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM orders AS o
LEFT JOIN users AS u
    ON u.id = o.user_id
ORDER BY o.id;
~~~

Both statements preserve all orders and attach any matching user. The tables have changed positions, but the relationship remains the same.

This is a useful reading habit: rather than memorising two separate rules, ask which table must keep all its rows. Put that table first and use LEFT JOIN.

## Find Rows That Have No Match

One common task is to find customers who have never placed an order. A LEFT JOIN gives us a way to do this:

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
WHERE o.id IS NULL
ORDER BY u.id;
~~~

The LEFT JOIN preserves each user. For a user with no order, o.id is NULL. The WHERE condition then keeps only those unmatched users.

Why check o.id rather than o.total? An order ID is a key that belongs to a real order row. It should not be NULL for a real order. The total might be NULL in a different schema if it were optional, so checking a non-nullable key is the clearest test.

This pattern is often called an **anti-join**: it finds rows on one side for which no related row exists on the other side.

## A Crucial Difference: ON Versus WHERE

The placement of a filter can change the meaning of an outer join. This is one of the most important ideas in the lesson.

Suppose the question is:

"Show every user, but attach only orders whose total is at least 500."

Put the order filter inside ON:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
   AND o.total >= 500
ORDER BY u.id, o.id;
~~~

Every user remains. Orders below 500 do not count as a qualifying match. Amina has one qualifying order, Bilal has none because his order is 499, and Sara has none. Bilal and Sara therefore appear with NULL order columns.

Now compare this query:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
WHERE o.total >= 500
ORDER BY u.id, o.id;
~~~

The WHERE condition is applied to the joined result. Rows whose o.total is NULL do not pass the comparison, and rows with totals below 500 are removed. Bilal and Sara disappear. This query no longer behaves like "keep every user"; it returns only joined rows whose order total is at least 500.

Why? SQL first forms the join result according to the ON rule, then filters the resulting rows with WHERE. Chapter 2 taught you that comparisons involving NULL produce UNKNOWN rather than TRUE. A WHERE clause keeps rows only when its condition is TRUE.

**A practical rule:** use ON to define which right-side rows count as matches when you still want to preserve every left-side row. Use WHERE when you intend to filter the completed result, including possibly removing preserved rows.

## Visualising a LEFT JOIN

The illustration below shows the three steps: keep each left-side user, attach a matching order where available, and fill the missing order fields with NULL when there is no match.

![LEFT JOIN keeps all users and fills unmatched order columns with NULL](../assets/left-join-preserves-left-side.svg)

## What About FULL OUTER JOIN?

A **FULL OUTER JOIN** preserves unmatched rows from both sides. Matching rows are combined; a user without an order and an order without a user can both remain in the result. It is useful for comparing two lists and finding missing relationships on either side.

This course focuses on INNER, LEFT and RIGHT joins first. Remember the principle: an outer join preserves rows that an inner join would discard. You can explore FULL OUTER JOIN after you are comfortable with these patterns.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Expecting LEFT JOIN to return only matches | It preserves all left-side rows | Identify which side must remain |
| Treating NULL as zero | NULL means missing or unknown, not a numeric value | Interpret missing joined columns as no match |
| Putting a right-table filter in WHERE unintentionally | It may remove rows preserved by LEFT JOIN | Put match criteria in ON when preserving the left side |
| Checking an optional data column for no match | A real matching row may contain NULL in that column | Check a non-nullable key such as the right table's primary key |
| Thinking RIGHT JOIN preserves the first table | It preserves the table after RIGHT JOIN | Read left and right from the SQL text |
| Adding DISTINCT to remove repeated left rows | A one-to-many relationship legitimately repeats the left row | Decide what one output row should represent |

## Practical Exercise

Use users and orders. Add a user with no orders if your sample data does not already contain one.

1. Write an INNER JOIN that shows all users who have orders.
2. Change it to a LEFT JOIN. Predict which additional row appears.
3. Find all users with no order by checking the joined order ID for NULL.
4. Write a RIGHT JOIN that preserves every order.
5. Rewrite that RIGHT JOIN as a LEFT JOIN by reversing the table order.
6. Write a LEFT JOIN that keeps every user but only attaches orders of at least 500.
7. Move the total condition from ON to WHERE. Explain which users disappear and why.

### Answer Guidance

To find users without orders:

~~~sql
SELECT u.id, u.name
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
WHERE o.id IS NULL;
~~~

To preserve every user while attaching only orders with a total of at least 500:

~~~sql
SELECT u.name, o.id AS order_id, o.total
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
   AND o.total >= 500
ORDER BY u.id, o.id;
~~~

In the sample, Sara remains even though she has no order. Bilal remains with NULL order columns because his only order does not meet the ON condition. If the condition is moved to WHERE, users without a qualifying order are removed from the final result.

## Knowledge Check

1. Which side of a LEFT JOIN is always preserved?
2. What values appear in right-side columns when no match exists?
3. Does NULL mean zero?
4. How can you find users who have no orders?
5. How can a RIGHT JOIN be rewritten as a LEFT JOIN?
6. What is the difference between putting a condition in ON and putting it in WHERE?
7. Why is a non-nullable primary key a good column for detecting an unmatched row?
8. What does FULL OUTER JOIN preserve?

### Check Your Understanding

1. The table written before LEFT JOIN.
2. NULL values are supplied for the missing right-side columns.
3. No. NULL represents a missing or unknown value.
4. LEFT JOIN orders and filter with WHERE orders.id IS NULL.
5. Reverse the table order and use LEFT JOIN.
6. ON determines which rows count as matches; WHERE filters the result after the join.
7. A real row must have its primary key, so a NULL key indicates no matching row was supplied.
8. It keeps unmatched rows from both sides as well as matching combinations.

## Summary

LEFT JOIN keeps every row from its left table and adds matching right-side data. When no match exists, the right-side columns are NULL. RIGHT JOIN preserves the right table and can usually be rewritten by reversing the table order and using LEFT JOIN. Use ON for match rules and WHERE for filtering the completed result. A LEFT JOIN followed by a NULL check on a non-nullable right-side key is a reliable way to find missing relationships.

## Key Terminology

| Term | Meaning |
|---|---|
| Outer join | A join that keeps some rows even when no match exists |
| LEFT JOIN | Keeps every row from the left table |
| RIGHT JOIN | Keeps every row from the right table |
| FULL OUTER JOIN | Keeps unmatched rows from both sides |
| NULL | A missing or unknown value |
| Anti-join | A pattern for finding rows with no related match |
| Preserved side | The side whose rows are kept even when no match exists |
| Match condition | The ON rule that decides whether two rows are related |

## Further Reading

- [PostgreSQL Documentation: Joined Tables](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN)
- [PostgreSQL Tutorial: PostgreSQL LEFT JOIN](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-left-join/)
- [SQLBolt: Lesson 7 — OUTER JOINs](https://sqlbolt.com/lesson/select_queries_with_outer_joins)
