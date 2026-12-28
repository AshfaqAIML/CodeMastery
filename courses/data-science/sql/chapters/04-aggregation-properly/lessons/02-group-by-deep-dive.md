---
lesson_id: SQL-CH04-L02
title: "GROUP BY Deep Dive"
chapter_id: SQL-CH04
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 40
order: 2
tags: "sql,group-by,aggregation,grouping-keys,result-grain,postgresql"
---

# GROUP BY Deep Dive

## Why This Lesson Matters

In the previous lesson, you learned to calculate one total for the entire orders table. But a shop owner usually wants more detail:

- How many orders did each customer place?
- How much did each customer spend?
- Which product has the greatest number of sales?
- How many orders were placed at each price?

These questions need more than one summary for the whole table. They need one summary for each category. SQL uses GROUP BY to make those categories.

Think of sorting receipts into separate piles, one pile per customer. You can count and add the receipts in each pile. GROUP BY tells SQL how to form those piles, and aggregate functions calculate a summary for each one.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain how GROUP BY divides rows into groups.
- Select grouping columns and aggregate expressions correctly.
- Describe what one result row represents.
- Group by more than one column or by an expression.
- Explain how NULL values behave as grouping keys.
- Avoid selecting ungrouped columns that have no defined value per group.

## Prerequisites and Sample Data

Use the users and orders tables created in Chapter 1.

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

Sara has no order in this sample. The orders table has three rows. The user_id column identifies the customer who placed each order.

## Create One Group per Customer

Start with a simple question: how many orders has each customer placed?

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count
FROM orders
GROUP BY user_id
ORDER BY user_id;
~~~

The result is:

| user_id | order_count |
|---:|---:|
| 1 | 2 |
| 2 | 1 |

SQL reads the rows in orders, collects rows with the same user_id, and calculates COUNT(*) for each group.

The important point is that the result has one row per distinct grouping value. If NULL is present in the grouping column, those rows form one additional NULL group. User ID 1 forms one group and user ID 2 forms another. Sara does not appear because no order row exists for her. GROUP BY cannot create a group for a customer that is not present in the input rows.

## What Does One Output Row Represent?

A **grouping key** is the column or expression that decides which rows belong together. In the previous example, user_id is the grouping key.

The **grain** of a result describes what one output row represents. In this query, one output row represents one customer ID that has at least one order.

That sentence is more than documentation. It helps you predict how many rows the query should return and which information can be shown safely.

Now add the total value per customer:

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count,
    SUM(total) AS amount_spent
FROM orders
GROUP BY user_id
ORDER BY user_id;
~~~

Expected result:

| user_id | order_count | amount_spent |
|---:|---:|---:|
| 1 | 2 | 1548.00 |
| 2 | 1 | 499.00 |

There are two output rows because there are two customer IDs in the orders table. Each row describes all orders belonging to that one customer ID.

## Include a Name by Joining Users

A numeric ID is useful for grouping, but a report may be easier to read with the customer's name. Join users to orders and then group:

~~~sql
SELECT
    u.id,
    u.name,
    COUNT(o.id) AS order_count,
    SUM(o.total) AS amount_spent
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY u.id;
~~~

Why group by both u.id and u.name? The query displays both values. SQL needs a defined value for every selected column that is not itself aggregated. Grouping by the customer's ID and name makes the row's identity clear.

We use INNER JOIN here, so Sara is absent because she has no matching order. The previous chapter showed how LEFT JOIN can preserve users without orders. Be careful when changing the join type because it affects both which rows exist before grouping and what COUNT measures.

Some database systems, including PostgreSQL, recognise certain functional dependencies, such as a primary key determining the other columns of the same table. That can allow additional selected columns without listing every one in GROUP BY. This course uses the clearer beginner rule: select grouping columns or aggregate expressions, and explicitly group the descriptive columns you need.

## Group by More Than One Column

A grouping key can contain several columns. Suppose you want an order count for each combination of customer and order total:

~~~sql
SELECT
    user_id,
    total,
    COUNT(*) AS orders_at_this_total
FROM orders
GROUP BY user_id, total
ORDER BY user_id, total;
~~~

A separate group is formed for each distinct combination of user_id and total.

This is not the same as grouping by user alone. If a customer has several orders with different totals, each distinct total creates another group for that customer.

Use multiple grouping columns only when the question asks for a summary at that level of detail. More grouping columns usually mean more groups and more output rows.

## Group by an Expression

You can group by a calculation rather than only a stored column. For example, you can place orders into price bands:

~~~sql
SELECT
    CASE
        WHEN total IS NULL THEN 'Unknown'
        WHEN total < 500 THEN 'Under 500'
        WHEN total < 1000 THEN '500 to 999.99'
        ELSE '1000 or more'
    END AS order_band,
    COUNT(*) AS order_count,
    SUM(total) AS band_total
FROM orders
GROUP BY
    CASE
        WHEN total IS NULL THEN 'Unknown'
        WHEN total < 500 THEN 'Under 500'
        WHEN total < 1000 THEN '500 to 999.99'
        ELSE '1000 or more'
    END
ORDER BY order_band;
~~~

CASE checks conditions and returns a value. Here it assigns each order to one of three labels. GROUP BY then groups rows that receive the same label.

For the sample data, the 249.00 and 499.00 orders share the "Under 500" group. The 1299.00 order belongs to "1000 or more". The middle band has no input rows, so it does not appear.

When you group by a long expression, repeating that expression can make a query harder to maintain. Later lessons and courses introduce additional ways to organise complex queries. For now, keep the expression exact and test it carefully.

## What Happens to NULL Grouping Values?

NULL represents a missing or unknown value. When you group rows by a column that contains NULL, SQL places the NULL values into one group.

Imagine these order rows:

| id | sales_region |
|---:|---|
| 1 | North |
| 2 | South |
| 3 | NULL |
| 4 | NULL |

This query returns one group for North, one for South, and one group whose sales_region is NULL:

~~~sql
WITH regional_orders (id, sales_region) AS (
    VALUES
        (1, 'North'),
        (2, 'South'),
        (3, NULL::text),
        (4, NULL::text)
)
SELECT
    sales_region,
    COUNT(*) AS order_count
FROM regional_orders
GROUP BY sales_region;
~~~

The WITH clause creates a small temporary result for this statement. The key lesson is that the two missing region values appear in one NULL group for grouping purposes. This does not mean that NULL values are equal in every SQL comparison. Chapter 2 explained the special logic for NULL. GROUP BY simply collects rows with the same grouping value, including the missing-value group.

## GROUP BY Is Not ORDER BY

GROUP BY forms groups. It does not promise that result rows will appear in a particular order.

If you want customers sorted by their order counts, use ORDER BY:

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count
FROM orders
GROUP BY user_id
ORDER BY order_count DESC, user_id;
~~~

The DESC keyword sorts from highest to lowest count. The user_id provides a predictable tie-breaker. As Chapter 2 explained, a result's order is only guaranteed when you specify ORDER BY.

## A Useful Query-Building Routine

When writing a grouped query, work through these questions:

1. What is the question I need to answer?
2. What does one output row represent?
3. Which column or expression defines each group?
4. Which values should be summarised with aggregate functions?
5. Which source rows should be included?
6. How should the final groups be sorted?

Then write the query:

~~~sql
SELECT grouping_key, aggregate_expression
FROM source_table
WHERE row_filter
GROUP BY grouping_key
ORDER BY sort_expression;
~~~

This is a learning template. A real query can have joins, multiple grouping columns, or no WHERE clause. The important part is to define the output row before writing the syntax.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Assuming GROUP BY sorts rows | Grouping does not guarantee output order | Add ORDER BY for a required order |
| Selecting a column not grouped or aggregated | SQL cannot choose a single value for a group without a rule | Group the column or aggregate it |
| Grouping by a name when names are not unique | Different people with the same name may be combined | Use a stable key such as a customer ID |
| Adding too many grouping columns | Creates more detailed groups than the question requires | Decide the result grain first |
| Expecting users without orders to appear | The input comes from orders or an INNER JOIN | Use an appropriate LEFT JOIN when every user must remain |
| Expecting a NULL group to be split into separate rows | GROUP BY collects NULL grouping values into one group | Interpret the NULL group as missing classification |

## Practical Exercise

Use the course orders table.

1. Count how many orders each user_id has placed.
2. Calculate the total order value per user_id.
3. Add the customer's name by joining to users.
4. Group by both user_id and total. Explain why this produces a different level of detail.
5. Create three order-value bands: below 500, 500 to below 1000, and 1000 or more.
6. Sort each grouped result explicitly.
7. Explain in one sentence what one row represents in each query.

### Answer Guidance

A correct starting query is:

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count,
    SUM(total) AS total_value
FROM orders
GROUP BY user_id
ORDER BY user_id;
~~~

To include the customer's name:

~~~sql
SELECT
    u.id,
    u.name,
    COUNT(o.id) AS order_count,
    SUM(o.total) AS total_value
FROM users AS u
INNER JOIN orders AS o
    ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY u.id;
~~~

One row in the first query represents one user ID that occurs in orders. One row in the second query represents one user who has at least one matching order. Grouping by both user ID and total instead represents one user-and-total combination.

## Knowledge Check

1. What does GROUP BY do?
2. What is a grouping key?
3. What does the grain of a grouped result mean?
4. How many groups are created by the sample orders when grouping only by user_id?
5. Why does Sara not appear in the sample grouped result?
6. What changes when you add total to the grouping key?
7. Does GROUP BY guarantee output order?
8. How does GROUP BY treat NULL grouping values?
9. Why should a report usually group by a stable identifier rather than a non-unique name?

### Check Your Understanding

1. It divides input rows into groups with the same grouping value, then aggregate functions can summarise each group.
2. The column or expression that decides which rows belong together.
3. It states what one output row represents.
4. Two groups: user IDs 1 and 2.
5. There is no order row for Sara, so no group is formed from the orders input.
6. Rows are separated by each user-and-total combination, creating more detailed groups.
7. No. Use ORDER BY.
8. Rows with NULL in the grouping key are placed in one NULL group.
9. Different people can share the same name, while a stable identifier distinguishes them.

## Summary

GROUP BY creates one result group for each distinct combination of grouping values. Aggregate functions then calculate one summary per group. Decide what one output row represents before writing the query. You can group by one or several columns and by expressions. Grouping does not sort the final result, so use ORDER BY. Missing grouping values are collected into a NULL group.

## Key Terminology

| Term | Meaning |
|---|---|
| GROUP BY | Divides rows into groups with matching grouping values |
| Grouping key | The column or expression that defines a group |
| Grain | The real-world meaning represented by one output row |
| Group | The set of input rows that share a grouping value |
| Grouped query | A query that uses GROUP BY to create group summaries |
| Grouping expression | A calculation used to decide which group a row belongs to |
| Functional dependency | A relationship where one value determines another value |
| NULL group | The group containing rows with a NULL grouping value |

## Further Reading

- [PostgreSQL Documentation: GROUP BY and HAVING](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP)
- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [SQLBolt: Aggregate Functions](https://sqlbolt.com/lesson/select_queries_with_aggregates)
