---
lesson_id: SQL-CH05-L01
title: "Subquery Fundamentals"
chapter_id: SQL-CH05
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 1
tags: "sql,subqueries,scalar-subquery,list-subquery,in,postgresql"
---

# Subquery Fundamentals

## Why This Lesson Matters

A shop owner asks: "Which orders are larger than the average order?" You could calculate the average separately, write it down, and then use that number in another query. SQL can calculate the average and use it in the same statement.

A **subquery** is a query placed inside another SQL statement. The inner query supplies a value or a set of rows that the outer query uses. Think of a form that asks another office for a number before completing the main form. The smaller request is the subquery; the main request is the outer query.

Subqueries are useful when one question depends on the answer to another question. This lesson focuses on two common shapes: a subquery that returns one value and a subquery that returns a list of values.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an inner query and an outer query are.
- Use a scalar subquery where one value is expected.
- Use a list subquery with IN.
- Predict what happens when a scalar subquery returns zero, one, or more than one row.
- Recognise the difference between a subquery's number of columns and number of rows.
- Keep a subquery readable and check that its result shape matches where it is used.

## Prerequisites and Practice Tables

The examples use the course's shop database. Its orders table contains one row per order:

| id | user_id | total |
|---:|---:|---:|
| 1 | 1 | 249.00 |
| 2 | 1 | 1299.00 |
| 3 | 2 | 499.00 |

The users table contains customer information. The course has already introduced SELECT, WHERE, joins, aggregates, and GROUP BY. You will use those skills inside a query rather than learn them again here.

## A Query Inside Another Query

First, calculate the average order total:

~~~sql
SELECT AVG(total)
FROM orders;
~~~

Now use that result to find orders above the average:

~~~sql
SELECT
    id,
    user_id,
    total
FROM orders
WHERE total > (
    SELECT AVG(total)
    FROM orders
)
ORDER BY total DESC;
~~~

The query inside the parentheses runs as a subquery. It returns the average order total. The outer query compares every order total with that value and keeps the orders that are larger.

For the sample values, the average is about 682.33, so only the order worth 1299.00 is returned.

Notice the structure:

1. The outer query asks which order rows should be displayed.
2. The inner query calculates a value needed by the outer query.
3. The result of the inner query is supplied to the comparison in WHERE.

You do not need to run the inner query separately or copy its answer into the outer query. PostgreSQL evaluates the statement as a whole and chooses an execution plan.

## Scalar Subqueries: One Value

A **scalar** value is one value, like 682.33 or the text "Amina". A **scalar subquery** is a subquery used in a place where a single value is expected. It must return one column and at most one row.

This is a scalar subquery because AVG returns one value:

~~~sql
SELECT
    id,
    total
FROM orders
WHERE total > (
    SELECT AVG(total)
    FROM orders
);
~~~

A scalar subquery can also appear in the SELECT list:

~~~sql
SELECT
    u.id,
    u.name,
    (
        SELECT COUNT(*)
        FROM orders AS o
        WHERE o.user_id = u.id
    ) AS order_count
FROM users AS u
ORDER BY u.id;
~~~

This query shows a count beside each user. It refers to the current user row inside the subquery, so it is also an example of a correlated subquery. Chapter 5 Lesson 2 will explain that relationship carefully. For now, focus on the idea that the parentheses contain a separate query that produces one value for the outer SELECT list.

### What If It Returns No Rows?

A scalar subquery that returns no rows produces NULL in a scalar expression context:

~~~sql
SELECT (
    SELECT total
    FROM orders
    WHERE id = -1
) AS missing_order_total;
~~~

If there is no order with ID -1, the result is one output row whose value is NULL. The inner query found no matching value.

### What If It Returns More Than One Row?

This query is not a valid scalar subquery if the table contains several orders:

~~~sql
SELECT
    id,
    total
FROM orders
WHERE total > (
    SELECT total
    FROM orders
);
~~~

The inner query returns several rows, but the greater-than comparison expects one value on its right side. PostgreSQL reports an error because the subquery used as an expression returned more than one row.

Do not "fix" this by adding LIMIT 1 without deciding which row you need. If you genuinely need one row, define which one with ORDER BY and a suitable tie-breaker. If you need a set of values, use a list comparison such as IN instead.

## List Subqueries: Several Values in One Column

A **list subquery** returns one column and can return several rows. It is often used with IN, which tests whether a value appears among the returned values.

Question: "Which users have at least one order?"

One way to answer is to return the user IDs found in orders, then test whether each user ID is in that list:

~~~sql
SELECT
    id,
    name
FROM users
WHERE id IN (
    SELECT user_id
    FROM orders
)
ORDER BY id;
~~~

The inner query returns a one-column list of user_id values. The outer query returns users whose id appears in that list.

You can read it as: show each user whose ID is among the customer IDs recorded in orders.

The subquery may return repeated IDs because a customer can place several orders. IN tests membership, so repeated values do not change the answer. Adding DISTINCT inside the subquery is usually unnecessary for correctness:

~~~sql
SELECT id, name
FROM users
WHERE id IN (
    SELECT DISTINCT user_id
    FROM orders
);
~~~

This version may be easier to understand as a set of unique IDs, but do not assume DISTINCT makes it faster. The query planner can often optimise membership checks without it.

## Match the Result Shape to the Operator

The position where a subquery appears determines what shape it must return.

| Where the subquery is used | Expected shape |
|---|---|
| Beside a comparison such as total greater than a subquery | One column and at most one row |
| After IN | One column, with zero or more rows |
| In a FROM clause as a derived table | A table-shaped result, with named columns |
| Inside EXISTS | Any number of rows and columns; only existence matters |

A **derived table** is a subquery used as a temporary table in the FROM clause. For example:

~~~sql
SELECT
    order_totals.user_id,
    order_totals.total_spent
FROM (
    SELECT
        user_id,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
) AS order_totals
ORDER BY order_totals.user_id;
~~~

The inner query creates a temporary result with one row per user ID. The outer query reads that result as if it were a table. PostgreSQL requires a name for the derived table, so this example uses order_totals.

## Use Aliases to Keep Nested Queries Clear

When both the outer and inner query read the same table, give them different aliases. This avoids confusion about which row a column belongs to.

~~~sql
SELECT
    outer_order.id,
    outer_order.total
FROM orders AS outer_order
WHERE outer_order.total > (
    SELECT AVG(inner_order.total)
    FROM orders AS inner_order
)
ORDER BY outer_order.total DESC;
~~~

The aliases outer_order and inner_order help you read the two roles. The subquery is not correlated here because it does not refer to the current row from outer_order. It calculates one overall average.

This distinction matters. A subquery is not automatically correlated just because it appears inside another query. It becomes correlated when it refers to a value supplied by the outer query.

## Be Careful with NULL in IN Lists

Chapter 2 explained that NULL represents a missing or unknown value and that comparisons can produce UNKNOWN. The same idea matters with IN.

If a list contains NULL and the value being checked does not match any known list value, the membership test may be UNKNOWN rather than FALSE. A WHERE clause keeps only TRUE rows, so this can affect results.

For this reason, inspect the source column and understand whether it can contain NULL. If you are checking for the absence of a relationship, NOT EXISTS is often clearer and safer than NOT IN when the inner list might contain NULL. The next lesson will introduce EXISTS and NOT EXISTS as tools for related-row questions.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Returning multiple rows from a scalar subquery | A scalar comparison expects one value | Use an aggregate, a clear single-row filter, or a list operator |
| Returning more than one column to IN | IN compares one expression with one-column results | Select only the intended comparison column |
| Adding LIMIT 1 without ORDER BY | The chosen row may be unpredictable | Define which row is wanted and sort deliberately |
| Assuming every subquery is correlated | Many subqueries do not refer to the outer row | Look for an outer alias used inside the inner query |
| Assuming IN is affected by duplicate list values | Membership does not need each value to be unique | Use DISTINCT only when it clarifies the purpose |
| Ignoring NULL inside a membership list | The result can become UNKNOWN | Check nullability and consider EXISTS / NOT EXISTS |

## Practical Exercise

Use the orders and users tables.

1. Find orders whose total is above the average order total.
2. Find users whose IDs appear in the orders table.
3. Count the number of rows and columns returned by the inner query in each example.
4. Use a scalar subquery to display the overall average in a SELECT expression.
5. Run a scalar subquery that finds no row and explain the NULL result.
6. Explain why selecting every order total is not valid in a scalar comparison.
7. Describe when an inner query is correlated.

### Answer Guidance

A correct above-average query is:

~~~sql
SELECT id, user_id, total
FROM orders
WHERE total > (
    SELECT AVG(total)
    FROM orders
);
~~~

A correct customer-membership query is:

~~~sql
SELECT id, name
FROM users
WHERE id IN (
    SELECT user_id
    FROM orders
);
~~~

The average subquery returns one column and one row. The IN subquery returns one column and may return several rows. A no-match scalar subquery returns NULL. A scalar comparison cannot accept multiple rows. A subquery is correlated when it refers to a column from the outer query.

## Knowledge Check

1. What is a subquery?
2. What is the difference between a scalar subquery and a list subquery?
3. How many columns can a scalar subquery return?
4. What happens when a scalar subquery returns no rows?
5. What happens when a scalar subquery used with greater-than returns multiple rows?
6. What shape must a subquery after IN return?
7. Does IN require the inner query to return unique values?
8. What makes a subquery correlated?
9. Why should you be careful with NULL in a list used by NOT IN?

### Check Your Understanding

1. A query nested inside another SQL statement.
2. A scalar subquery supplies one value; a list subquery supplies one column containing zero or more values.
3. One column and at most one row.
4. In a scalar expression context, it produces NULL.
5. PostgreSQL raises an error because the comparison expects one value.
6. One column and zero or more rows.
7. No. Duplicate list values do not change membership.
8. It refers to a value from the outer query.
9. NULL can make a non-match evaluate to UNKNOWN, so rows may be filtered unexpectedly.

## Summary

A subquery is a query inside another statement. Match its result shape to the place where it is used. A scalar subquery returns one column and at most one row; an IN subquery returns one column and can return many rows. A scalar subquery with no row produces NULL, while too many rows cause an error in a scalar comparison. Check aliases, row counts, columns, and NULL behaviour before relying on a nested query.

## Key Terminology

| Term | Meaning |
|---|---|
| Subquery | A query placed inside another SQL statement |
| Outer query | The statement that contains and uses the subquery |
| Inner query | The query nested inside the outer statement |
| Scalar | A single value |
| Scalar subquery | A subquery that supplies one value |
| List subquery | A one-column subquery that can return many values |
| Derived table | A subquery used as a table in a FROM clause |
| Correlated subquery | A subquery that refers to a column from the outer query |
| Membership test | A check of whether a value appears in a set, often using IN |

## Further Reading

- [PostgreSQL Documentation: Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL Documentation: Scalar Subqueries](https://www.postgresql.org/docs/current/sql-expressions.html#SQL-SYNTAX-SCALAR-SUBQUERIES)
- [PostgreSQL Tutorial: Subquery](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-subquery/)
