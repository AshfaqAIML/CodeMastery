---
lesson_id: SQL-CH05-L03
title: "CTEs for Readable Queries"
chapter_id: SQL-CH05
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 3
tags: "sql,cte,with,common-table-expression,query-readability,postgresql"
---

# CTEs for Readable Queries

## Why This Lesson Matters

A query can become difficult to understand when it contains several nested subqueries. The SQL may be correct, but the reader has to keep track of several levels of parentheses and remember what each inner calculation means.

A **common table expression**, usually called a **CTE**, gives a subquery a temporary name inside one SQL statement. You define it with WITH, then use that name like a table in the main query. Think of preparing labelled trays before serving a meal: each tray contains one prepared part, and the final step combines the trays in a clear order.

CTEs help you break a complicated task into meaningful steps. They are especially useful when you want to show how one calculation feeds another.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what a CTE is and where it exists.
- Create a CTE with WITH and give it a clear name.
- Use one CTE in the main query and define multiple CTEs in sequence.
- Rewrite a nested query as named steps.
- Understand that a CTE improves structure but does not automatically make a query faster.
- Keep each CTE focused on one understandable purpose.

## Prerequisites

You should understand subqueries, aggregate functions, GROUP BY, and filtering. Lessons 1 and 2 introduced independent and correlated subqueries.

## Your First CTE

Question: "How much has each customer spent, and show only customers whose total is at least 500?"

First, write the aggregation as a subquery:

~~~sql
SELECT
    customer_totals.user_id,
    customer_totals.total_spent
FROM (
    SELECT
        user_id,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
) AS customer_totals
WHERE customer_totals.total_spent >= 500
ORDER BY customer_totals.user_id;
~~~

The inner query calculates one total per user. The outer query filters those totals. This is correct, but the nested structure can become awkward when more steps are added.

Now give the inner result a name with WITH:

~~~sql
WITH customer_totals AS (
    SELECT
        user_id,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
)
SELECT
    customer_totals.user_id,
    customer_totals.total_spent
FROM customer_totals
WHERE customer_totals.total_spent >= 500
ORDER BY customer_totals.user_id;
~~~

The result is the same. The CTE is named customer_totals. The main query reads it like a table.

The general pattern is:

~~~sql
WITH cte_name AS (
    SELECT ...
)
SELECT ...
FROM cte_name;
~~~

The word WITH introduces one or more named query results. The parentheses contain the query for that result. The main statement follows after the CTE definition.

The following diagram shows how two named calculations can feed one final query:

![A CTE pipeline with order counts and customer totals feeding a final SELECT](../assets/cte-query-pipeline.svg)

## CTEs Are Temporary Names, Not Permanent Tables

A CTE exists only for the single SQL statement that contains it. It does not create a permanent table, and it does not add a new table to the database.

When the statement finishes, the CTE name is no longer available. A later statement cannot use it unless it defines the CTE again.

This makes CTEs useful for organising a report without changing the database structure. A CTE is also not automatically a saved view. A view is a named database object that persists until it is changed or removed; a CTE is local to one statement.

## Give Each CTE One Job

A readable query often has several steps. You can name each one and then use the earlier CTE in the next one.

Question: "Show each customer who has at least two orders and their total order value."

~~~sql
WITH order_counts AS (
    SELECT
        user_id,
        COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
),
customer_totals AS (
    SELECT
        user_id,
        SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
)
SELECT
    u.id,
    u.name,
    order_counts.order_count,
    customer_totals.total_spent
FROM users AS u
JOIN order_counts
    ON order_counts.user_id = u.id
JOIN customer_totals
    ON customer_totals.user_id = u.id
WHERE order_counts.order_count >= 2
ORDER BY customer_totals.total_spent DESC;
~~~

This statement has two CTEs:

- order_counts calculates the number of orders for each user.
- customer_totals calculates the total value of orders for each user.

The main query joins each named result to users and keeps customers with at least two orders.

The CTEs have separate responsibilities. That makes them easier to inspect and test. You can run each inner SELECT alone while developing the full statement.

## A CTE Can Refer to an Earlier CTE

A later CTE can use an earlier CTE in the same WITH section. This lets you build a sequence where each step adds one idea.

~~~sql
WITH order_counts AS (
    SELECT
        user_id,
        COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
),
active_customers AS (
    SELECT
        user_id,
        order_count
    FROM order_counts
    WHERE order_count >= 2
)
SELECT
    u.name,
    active_customers.order_count
FROM active_customers
JOIN users AS u
    ON u.id = active_customers.user_id
ORDER BY u.name;
~~~

The second CTE uses order_counts. The final query uses active_customers. Read the sequence from top to bottom, following the names.

Separate CTEs are not always needed. If two steps are short and clear, a single query may be easier. Use a named step when the name helps explain the purpose of the result.

## Rewrite a Nested Query as a CTE Pipeline

Suppose the question is "Find each customer whose order total is above the average for all orders and show the customer's name."

A nested form is:

~~~sql
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
JOIN orders AS o
    ON o.user_id = u.id
WHERE o.total > (
    SELECT AVG(total)
    FROM orders
)
ORDER BY o.total DESC;
~~~

The average is hidden inside the WHERE condition. We can name that calculation:

~~~sql
WITH overall_average AS (
    SELECT AVG(total) AS average_total
    FROM orders
)
SELECT
    u.name,
    o.id AS order_id,
    o.total
FROM users AS u
JOIN orders AS o
    ON o.user_id = u.id
CROSS JOIN overall_average
WHERE o.total > overall_average.average_total
ORDER BY o.total DESC;
~~~

The CTE returns one row with one average value. CROSS JOIN combines that one-row result with each joined user-order row. Because the CTE contains one aggregate row, it supplies the same average to each row.

This example shows that a CTE is not a different calculation. It is a way to name and organise a query result. Use CROSS JOIN only when the one-row result is intentional and you understand that it will be paired with every row from the other side.

## CTE Names and Column Names Matter

Choose names that describe the data returned:

- customer_totals is clearer than temp1.
- order_counts is clearer than q2.
- overall_average is clearer than value.

Give calculated columns clear names with AS. The main query should read almost like a description of the question.

Avoid vague names such as data, result, or final unless they genuinely describe a meaningful step. A CTE name should help the next reader understand what that block contains.

## A Note About Performance

A CTE is primarily a way to organise a query. Do not assume that wrapping a SELECT in WITH automatically makes it faster.

PostgreSQL can inline or materialize CTEs depending on the query, version, and whether you specify materialization behaviour. A materialized CTE is evaluated into an intermediate result for the statement; an inlined CTE can be folded into the surrounding query. These are planning choices, not reasons to choose a CTE solely for speed.

For beginner work, choose CTEs when they make the logic easier to read and test. Later, in Chapter 8, you will learn to inspect execution plans rather than guessing about performance.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Expecting a CTE to exist after the statement | A CTE is scoped to one statement | Define it again or use a view for a reusable database object |
| Forgetting the main query after WITH | WITH defines results but does not display them by itself | Follow the CTE definitions with a main statement |
| Giving a CTE an unclear name | Readers cannot tell what it contains | Name it after the rows or calculation it represents |
| Referencing a later CTE from an earlier one | The ordinary WITH sequence is read from earlier definitions to later ones | Define dependencies in order |
| Splitting every tiny expression into a separate CTE | Extra layers can make the query harder to follow | Create a step only when it clarifies the logic |
| Assuming WITH is automatically faster | Readability and execution speed are different questions | Measure performance with a query plan when needed |

## Practical Exercise

Use the orders and users tables.

1. Write a CTE called customer_totals that calculates each user's total spending.
2. Use the CTE to display only customers who spent at least 500.
3. Create a second CTE called order_counts that counts each user's orders.
4. Join both named results to users and display the customer's name, order count, and total spent.
5. Add another CTE that keeps users with at least two orders.
6. Rewrite an above-average order query using a CTE named overall_average.
7. Explain why a CTE is not a permanent table.
8. State why WITH should not be assumed to make a query faster.

### Answer Guidance

One possible solution is:

~~~sql
WITH customer_totals AS (
    SELECT user_id, SUM(total) AS total_spent
    FROM orders
    GROUP BY user_id
),
order_counts AS (
    SELECT user_id, COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
)
SELECT
    u.name,
    order_counts.order_count,
    customer_totals.total_spent
FROM users AS u
JOIN order_counts
    ON order_counts.user_id = u.id
JOIN customer_totals
    ON customer_totals.user_id = u.id
WHERE order_counts.order_count >= 2
ORDER BY customer_totals.total_spent DESC;
~~~

The CTEs are temporary named results available only to this statement. A CTE can make a query easier to understand, but the query planner determines how the statement is executed.

## Knowledge Check

1. What does CTE stand for?
2. Which keyword introduces a CTE?
3. How long does a CTE exist?
4. Can one CTE refer to an earlier CTE in the same WITH clause?
5. Why should CTE names describe their contents?
6. Does a CTE create a permanent table?
7. What is the difference between a CTE and a view?
8. Does WITH automatically make a query faster?
9. What does materialization mean in this context?

### Check Your Understanding

1. Common table expression.
2. WITH.
3. For the single statement that defines it.
4. Yes, later CTEs can refer to earlier CTEs.
5. Clear names make the purpose of each step easier to understand.
6. No. It is a named result local to the statement.
7. A view is a persistent database object; a CTE is statement-scoped.
8. No. Performance depends on the query and its execution plan.
9. The CTE result is produced as an intermediate result for use within the statement.

## Summary

A CTE gives a subquery a clear name inside one SQL statement. WITH introduces one or more named results, and the main query can use them like tables. Multiple CTEs let you divide a complex question into understandable steps. CTEs are not permanent tables and are not automatically faster. Use them when they make your SQL easier to read, explain, and maintain.

## Key Terminology

| Term | Meaning |
|---|---|
| CTE | Common table expression; a named query result for one statement |
| WITH | The keyword that introduces CTE definitions |
| CTE pipeline | Several named query steps that feed a final statement |
| Scope | The part of a program or query where a name is available |
| Materialization | Producing an intermediate result for use within a query |
| Inlining | Folding a named query into the surrounding query during planning |
| View | A persistent named database query object |
| CROSS JOIN | A join that pairs each row on one side with every row on the other side |

## Further Reading

- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- [PostgreSQL Documentation: SELECT](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL Documentation: EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
