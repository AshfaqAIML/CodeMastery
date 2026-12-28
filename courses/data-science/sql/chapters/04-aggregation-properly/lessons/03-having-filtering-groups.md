---
lesson_id: SQL-CH04-L03
title: "HAVING: Filtering Groups"
chapter_id: SQL-CH04
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 3
tags: "sql,having,where,group-by,aggregate-filtering,postgresql"
---

# HAVING: Filtering Groups

## Why This Lesson Matters

Imagine a shop owner asks two questions:

- Show orders that are worth at least 500.
- Show customers who have placed at least two orders.

Both questions involve filtering, but they do not filter the same thing. The first question selects individual order rows. The second question selects customers after their orders have been counted.

SQL uses WHERE to filter individual rows before grouping. It uses HAVING to filter groups after GROUP BY has formed them and aggregate functions have calculated their summaries.

Think of a teacher marking assignments. First, the teacher chooses which assignments count for the exercise. Then the teacher totals the marks for each student. Finally, the teacher selects students whose total reaches a required threshold. The first selection is like WHERE; the final selection is like HAVING.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what HAVING does.
- Distinguish row filtering with WHERE from group filtering with HAVING.
- Filter groups using COUNT, SUM, AVG, MIN, and MAX.
- Use WHERE and HAVING together in a single query.
- Explain the logical order of filtering and aggregation.
- Read a HAVING condition and predict which groups remain.

## Prerequisites and Sample Data

Use the course orders table:

| id | user_id | total |
|---:|---:|---:|
| 1 | 1 | 249.00 |
| 2 | 1 | 1299.00 |
| 3 | 2 | 499.00 |

User 1 has two orders. User 2 has one order. We will group by user_id so each resulting group represents one customer ID that appears in orders.

## WHERE Filters Rows Before Grouping

First, select only orders whose total is at least 500:

~~~sql
SELECT
    user_id,
    id AS order_id,
    total
FROM orders
WHERE total >= 500
ORDER BY user_id, id;
~~~

This returns the 1299.00 order. The 249.00 and 499.00 rows are removed before any grouping happens.

If you then group the filtered rows, the aggregate functions see only the order rows that passed WHERE:

~~~sql
SELECT
    user_id,
    COUNT(*) AS qualifying_orders,
    SUM(total) AS qualifying_total
FROM orders
WHERE total >= 500
GROUP BY user_id
ORDER BY user_id;
~~~

The query returns one group for user 1, with one qualifying order worth 1299.00. User 2 no longer appears because their only order is below 500.

This answers: "For each customer, summarise the orders worth at least 500." It does not answer: "Which customers placed at least two orders?"

## HAVING Filters Completed Groups

To find customers who placed at least two orders, count each customer's orders and keep groups whose count is at least two:

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) >= 2
ORDER BY user_id;
~~~

The result is:

| user_id | order_count |
|---:|---:|
| 1 | 2 |

The database first forms one group for each user ID. COUNT(*) calculates each group's order count. HAVING then removes groups whose count is below two.

The important difference is what each condition can describe:

- WHERE total >= 500 asks whether an individual order row qualifies.
- HAVING COUNT(*) >= 2 asks whether the completed customer group qualifies.

## Filter by a Group's Total

HAVING can use any aggregate expression that makes sense for the question. For example, show customers whose combined order value is greater than 1000:

~~~sql
SELECT
    user_id,
    SUM(total) AS customer_total
FROM orders
GROUP BY user_id
HAVING SUM(total) > 1000
ORDER BY customer_total DESC;
~~~

User 1 has 249.00 + 1299.00 = 1548.00, so the group remains. User 2 has 499.00, so that group is removed.

Notice that the HAVING condition repeats SUM(total). It does not use the alias customer_total. In PostgreSQL, a SELECT-list alias is not available in HAVING at the same query level. Write the aggregate expression in the HAVING condition.

## Use WHERE and HAVING Together

Sometimes a question asks you to filter source rows first and then filter the resulting summaries.

Question: "Among orders worth at least 200, show customers whose combined qualifying order value is greater than 1000."

~~~sql
SELECT
    user_id,
    COUNT(*) AS qualifying_order_count,
    SUM(total) AS qualifying_total
FROM orders
WHERE total >= 200
GROUP BY user_id
HAVING SUM(total) > 1000
ORDER BY qualifying_total DESC;
~~~

The steps are:

1. WHERE removes source order rows whose total is below 200.
2. GROUP BY groups the remaining orders by user_id.
3. COUNT and SUM calculate a summary for each customer group.
4. HAVING keeps only groups whose qualifying total is greater than 1000.
5. ORDER BY sorts the groups that remain.

In our sample, all three orders pass the WHERE condition because their totals are at least 200. User 1 has a combined total of 1548.00 and remains. User 2 has 499.00 and is removed by HAVING.

If you change the WHERE condition to total >= 500, the 249.00 and 499.00 rows are removed before grouping. User 1 then has only one qualifying order worth 1299.00; user 2 has no qualifying row and does not form a group.

## The Logical Order of a Grouped Query

A beginner often reads SQL from top to bottom and assumes it is processed in the same order. The query's written order is designed for humans. Its logical processing order is different.

For a query using all of these clauses, a useful simplified order is:

1. FROM and JOIN identify the source rows.
2. WHERE filters individual source rows.
3. GROUP BY forms groups from the rows that remain.
4. HAVING filters those groups.
5. SELECT calculates the output columns.
6. ORDER BY sorts the final result.

This is a logical model for understanding query meaning, not a promise about the database engine's physical execution steps. The optimiser may choose a different physical plan while preserving the query's result.

![Rows are filtered by WHERE, grouped and summarised, then selected by HAVING](../assets/group-aggregate-having-flow.svg)

## HAVING Without GROUP BY

You can also write HAVING in a query that has no explicit GROUP BY:

~~~sql
SELECT
    COUNT(*) AS order_count,
    SUM(total) AS total_value
FROM orders
HAVING COUNT(*) >= 3;
~~~

Without GROUP BY, the entire filtered input is treated as one group. Here, the query returns one summary row if the table contains at least three rows. If the condition is not true, it returns no row.

This is less common in beginner reports, but it reinforces the meaning of HAVING: it filters the aggregate group, not individual source rows.

## Do Not Move Every Condition into HAVING

You could write:

~~~sql
SELECT
    user_id,
    COUNT(*) AS qualifying_orders
FROM orders
GROUP BY user_id
HAVING SUM(total) >= 500;
~~~

This asks for groups whose combined total is at least 500. It does not remove individual orders below 500 before counting them.

For example, User 1's two orders both contribute to the sum, including the 249.00 order. If the question instead asks to count only orders worth at least 500, put that row condition in WHERE.

A good habit is to translate the business question into plain language before choosing the clause:

- "Each order must..." usually suggests a row filter in WHERE.
- "Customers whose total..." or "groups with at least..." usually suggests HAVING.

These are clues, not rigid keyword rules. Always identify exactly what object is being filtered.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Using WHERE with COUNT(*) for a group condition | WHERE is applied before groups are calculated | Use HAVING for aggregate conditions |
| Using HAVING for a simple row condition | It hides the intended row-level filter and may change the result | Filter source rows with WHERE |
| Placing every condition in WHERE | Aggregate values do not exist at the row-filter stage | Separate row conditions from group conditions |
| Putting every condition in HAVING | Rows that should have been removed first may still affect the aggregate | Filter source rows before grouping |
| Referring to a SELECT alias in PostgreSQL HAVING | The alias is not available at that logical stage | Repeat the aggregate expression |
| Thinking the written SQL order is the engine's physical order | SQL uses a logical query model and the optimiser chooses a plan | Learn the logical stages, not an assumed execution sequence |

## Practical Exercise

Use the orders table.

1. Write a query that shows customers with at least two orders.
2. Write a query that shows customers whose combined order value is over 1000.
3. Filter individual orders to those with a total of at least 500, then count and sum them per customer.
4. Add a HAVING condition that keeps only customers with at least one qualifying order.
5. Explain why changing the WHERE condition to HAVING SUM(total) >= 500 does not mean the same thing as filtering individual orders.
6. Write a query without GROUP BY that returns the overall order count only if it is at least three.

### Answer Guidance

To find customers with at least two orders:

~~~sql
SELECT user_id, COUNT(*) AS order_count
FROM orders
GROUP BY user_id
HAVING COUNT(*) >= 2
ORDER BY user_id;
~~~

To total only orders worth at least 500:

~~~sql
SELECT
    user_id,
    COUNT(*) AS qualifying_order_count,
    SUM(total) AS qualifying_total
FROM orders
WHERE total >= 500
GROUP BY user_id
HAVING COUNT(*) >= 1
ORDER BY user_id;
~~~

WHERE decides which individual orders enter the calculation. HAVING decides which completed customer groups remain. These conditions answer different questions even when they contain similar numbers.

## Knowledge Check

1. What does WHERE filter?
2. What does HAVING filter?
3. Why can HAVING use COUNT(*) while WHERE cannot use that group result at the same stage?
4. In what order do WHERE, GROUP BY, and HAVING logically apply?
5. Can WHERE and HAVING appear in the same query?
6. What does HAVING COUNT(*) >= 2 mean?
7. Does HAVING require an explicit GROUP BY?
8. Why should you not move a row-level condition from WHERE to HAVING without checking the meaning?

### Check Your Understanding

1. Individual source rows before grouping.
2. Completed groups after aggregate values have been calculated.
3. WHERE is applied before groups and their aggregate values exist.
4. WHERE first, then GROUP BY, then HAVING.
5. Yes. WHERE filters rows before grouping; HAVING filters the groups afterward.
6. Keep groups containing at least two input rows.
7. No. Without GROUP BY, the whole input can be treated as one group.
8. The two clauses filter different things, so moving a condition can change which rows contribute to the aggregate.

## Summary

WHERE filters individual rows before grouping. GROUP BY forms groups. Aggregate functions calculate summaries for those groups. HAVING then filters the groups using conditions such as COUNT(*) >= 2 or SUM(total) > 1000. You can use WHERE and HAVING together when the question requires both row-level and group-level conditions. Decide what you are filtering before choosing the clause.

## Key Terminology

| Term | Meaning |
|---|---|
| HAVING | Filters groups after grouping and aggregation |
| WHERE | Filters individual source rows before grouping |
| Group condition | A rule that decides whether a completed group should remain |
| Row condition | A rule that decides whether an individual source row should enter the query |
| Logical query order | The conceptual order in which SQL clauses determine a query's meaning |
| Aggregate expression | An expression such as COUNT(*) or SUM(total) that summarises rows |
| Query optimiser | The database component that chooses an efficient way to execute a query |

## Further Reading

- [PostgreSQL Documentation: GROUP BY and HAVING](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP)
- [PostgreSQL Documentation: SELECT](https://www.postgresql.org/docs/current/sql-select.html)
- [SQLBolt: Aggregate Functions](https://sqlbolt.com/lesson/select_queries_with_aggregates)
