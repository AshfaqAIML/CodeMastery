---
lesson_id: SQL-CH05-L02
title: "Correlated Subqueries"
chapter_id: SQL-CH05
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 2
tags: "sql,correlated-subqueries,exists,not-exists,outer-query,postgresql"
---

# Correlated Subqueries

## Why This Lesson Matters

Imagine a shop owner asks: "Show every customer who has placed at least one order." The question must be answered separately for each customer: does an order exist that belongs to this particular user?

A **correlated subquery** is a subquery that refers to a value from the outer query. It is called correlated because the inner query is connected to the current row being considered by the outer query.

Think of checking each name on a guest list against a second list. For every name, you ask whether a matching entry exists. The check depends on the name currently being examined.

In the previous lesson, you used independent subqueries that calculated an overall average or returned a list of IDs. Now you will learn queries where the inner statement uses a value from the outer row.

## Learning Objectives

By the end of this lesson, you should be able to:

- Identify the outer query and the correlated inner query.
- Use EXISTS to test whether a related row exists.
- Use NOT EXISTS to find rows without a related match.
- Use a correlated aggregate to compare a row with its own group's value.
- Explain why correlation does not guarantee a literal one-execution-per-row physical plan.
- Recognise when EXISTS communicates intent more clearly than a regular join.

## Prerequisites and Practice Tables

Use the course's users and orders tables:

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

Sara has no order. The orders.user_id column identifies the customer who placed each order.

## The First Correlated Query

Question: "Show users who have at least one order."

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
)
ORDER BY u.id;
~~~

The inner query refers to u.id, which belongs to the current row of the outer users query. That reference is the correlation.

Read the statement in two roles:

- Outer query: considers each user and decides whether to keep them.
- Inner query: looks for an order whose user_id matches that user's id.

The EXISTS expression is TRUE when the inner query returns at least one row. The columns selected inside the EXISTS query do not matter; only the existence of a row matters. SELECT 1 is a common convention because it makes that purpose clear.

The sample result contains Amina and Bilal. Sara is excluded because no order row matches her ID.

## EXISTS Does Not Return the Inner Rows

Do not confuse EXISTS with a join. The query does not attach order details to the user. It asks only whether at least one related order exists.

If Amina has two orders, she still appears once in this query. The outer table contributes one user row, and EXISTS tests that row without producing a separate result row for every matching order.

This is valuable when the question is about whether a relationship exists rather than about the details of each related row.

You could write the query with an INNER JOIN, but the join would produce one Amina row for every matching order:

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
ORDER BY u.id;
~~~

With the sample data, Amina appears twice. Adding DISTINCT could remove that repetition, but EXISTS already expresses the intended question directly: keep the user if at least one order exists.

## NOT EXISTS: Find the Missing Relationship

Question: "Show users who have never placed an order."

~~~sql
SELECT
    u.id,
    u.name
FROM users AS u
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
)
ORDER BY u.id;
~~~

NOT EXISTS is TRUE when the inner query returns no rows. Sara appears because no order belongs to her. Amina and Bilal do not appear because each has at least one order.

This is an **anti-join pattern**: it finds rows in one table for which no related row exists in another table. Chapter 3 introduced the same business question using LEFT JOIN followed by a NULL check. NOT EXISTS is another clear way to express it.

For comparison, a LEFT JOIN version is:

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

Both queries express the same intent when o.id is a non-nullable primary key. Use the form that makes your intended relationship easiest to read and maintain.

## A Correlated Aggregate: Compare Each Order with Its Customer's Average

A more advanced question is: "Which orders are larger than the average order for that same customer?"

The overall average is not enough. Each order must be compared with the average for the user who placed it.

~~~sql
SELECT
    current_order.id,
    current_order.user_id,
    current_order.total
FROM orders AS current_order
WHERE current_order.total > (
    SELECT AVG(customer_order.total)
    FROM orders AS customer_order
    WHERE customer_order.user_id = current_order.user_id
)
ORDER BY current_order.user_id, current_order.total DESC;
~~~

The inner query refers to current_order.user_id from the outer query. For each outer order, it calculates the average total among orders belonging to that same user. The outer query keeps the order if its total is greater than that customer's average.

For Amina's two orders, the average is 774.00. Her 1299.00 order is above that average; her 249.00 order is below it. Bilal has only one order, so that order equals his own average and is not greater than it.

This example shows why the correlation matters: the inner query uses a different outer user ID as the outer rows change.

## A Useful Detail About Execution

It is helpful to imagine the correlated condition being evaluated for each outer row. That is the right way to understand its meaning.

However, do not assume the database must physically run the inner query from the beginning once for every row. PostgreSQL's query planner can transform a statement into a different execution strategy when it can preserve the same result. The SQL describes the logic you want; the execution plan describes how the database carries it out.

You will learn to inspect query plans in Chapter 8. For now, focus on correctness and clear intent. Do not reject a correlated query just because it looks like repeated work, and do not assume it will always be faster than a join. Measure performance when it matters.

## Correlated Subquery Versus Independent Subquery

Compare these two patterns.

**Independent subquery:**

~~~sql
SELECT id, total
FROM orders
WHERE total > (
    SELECT AVG(total)
    FROM orders
);
~~~

The inner query calculates one average for all orders. It does not refer to a row from the outer query.

**Correlated subquery:**

~~~sql
SELECT
    current_order.id,
    current_order.user_id,
    current_order.total
FROM orders AS current_order
WHERE current_order.total > (
    SELECT AVG(customer_order.total)
    FROM orders AS customer_order
    WHERE customer_order.user_id = current_order.user_id
);
~~~

The inner query refers to current_order.user_id. It calculates a separate customer-level average for the current order's user.

The difference is not simply where the subquery appears. It is whether the inner query needs a value from the outer row.

## Avoid Ambiguous Alias References

Always make it clear which query owns a column. For example, in the correlated average query:

- current_order is the outer row being tested.
- customer_order is the set of rows used to calculate that customer's average.
- customer_order.user_id = current_order.user_id is the link between them.

If you accidentally compare customer_order.user_id with itself, the subquery no longer refers to the outer row. It may calculate a different result from the one you intended.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Forgetting the outer reference | The subquery becomes independent of the current row | Identify the correlated column in the inner WHERE |
| Selecting order details inside EXISTS and expecting them to appear outside | EXISTS only tests whether a row exists | Use a JOIN when you need related columns |
| Assuming EXISTS returns one row per matching inner row | It returns a TRUE/FALSE existence test for the outer row | Think in terms of the outer query's rows |
| Using NOT IN without checking NULLs | A NULL in the inner list can make the result UNKNOWN | Consider NOT EXISTS for absence checks |
| Assuming the database literally executes once per outer row | The optimizer may choose another equivalent plan | Separate logical meaning from physical execution |
| Assuming correlation is always slow | Performance depends on data, indexes, and the selected plan | Measure with EXPLAIN when performance matters |

## Practical Exercise

Use users and orders.

1. Find users who have at least one order using EXISTS.
2. Find users who have no orders using NOT EXISTS.
3. Rewrite the second query with LEFT JOIN and a NULL check.
4. Compare the number of rows returned by the EXISTS query with an INNER JOIN that selects only user details.
5. Find each order that is above its customer's average order total.
6. Point to the exact expression that makes the average query correlated.
7. Explain why EXISTS does not show every order row.

### Answer Guidance

Users with orders:

~~~sql
SELECT u.id, u.name
FROM users AS u
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
);
~~~

Users without orders:

~~~sql
SELECT u.id, u.name
FROM users AS u
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.user_id = u.id
);
~~~

Above each customer's average:

~~~sql
SELECT current_order.id, current_order.user_id, current_order.total
FROM orders AS current_order
WHERE current_order.total > (
    SELECT AVG(customer_order.total)
    FROM orders AS customer_order
    WHERE customer_order.user_id = current_order.user_id
);
~~~

The condition customer_order.user_id = current_order.user_id refers to the outer row. EXISTS keeps each qualifying user once; a regular join can repeat a user for every matching order.

## Knowledge Check

1. What makes a subquery correlated?
2. What does EXISTS test?
3. Why can SELECT 1 be used inside EXISTS?
4. What does NOT EXISTS mean?
5. Why does EXISTS return Amina once even though she has two orders?
6. What is an anti-join pattern?
7. Which part of the average-order example makes it correlated?
8. Does correlation guarantee that PostgreSQL physically runs the inner query once per outer row?
9. When should you prefer a join over EXISTS?

### Check Your Understanding

1. The inner query refers to a column from the outer query.
2. Whether the inner query returns at least one row.
3. The selected value is ignored; the existence of a row is what matters.
4. The inner query returns no rows for the current outer row.
5. EXISTS tests existence and does not produce one output row per matching order.
6. A pattern that returns rows with no related match in another table.
7. customer_order.user_id = current_order.user_id.
8. No. The optimizer can choose an equivalent execution strategy.
9. When the output needs columns from the related table or needs one row per matching pair.

## Summary

A correlated subquery refers to the current outer row. EXISTS checks whether at least one related row exists; NOT EXISTS checks that none exists. These expressions are especially clear when the question is about the presence or absence of a relationship. A correlated aggregate can calculate a value for the current group, such as a customer's average order. The query's logic may be understood row by row, but the optimizer is free to choose an efficient physical plan.

## Key Terminology

| Term | Meaning |
|---|---|
| Correlated subquery | A subquery that refers to a value from the outer query |
| Outer reference | A column reference that belongs to the outer query |
| EXISTS | A condition that is TRUE when the subquery returns at least one row |
| NOT EXISTS | A condition that is TRUE when the subquery returns no rows |
| Anti-join | A pattern for finding rows without a related match |
| Query planner | The database component that chooses how to execute a query |
| Logical meaning | The result the SQL statement describes |
| Physical execution plan | The operations the database chooses to produce that result |

## Further Reading

- [PostgreSQL Documentation: Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html)
- [PostgreSQL Documentation: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL Tutorial: EXISTS](https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-exists/)
