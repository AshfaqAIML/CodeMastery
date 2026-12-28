---
lesson_id: SQL-CH04-L04
title: "Aggregation Pitfalls"
chapter_id: SQL-CH04
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 45
order: 4
tags: "sql,aggregation-pitfalls,join-fanout,null,count-distinct,grain,postgresql"
---

# Aggregation Pitfalls

## Why This Lesson Matters

An aggregate query can run successfully and still give the wrong answer. A report might show a customer spending twice as much as they really did. A count may include a row that does not represent a real order. A missing value may quietly reduce an average. A result may group two different customers together because they share a name.

These mistakes are dangerous because the query often looks reasonable and produces neat numbers. This lesson brings together the most important habits from the chapter: know the meaning of one row, understand which rows reach an aggregate, and verify what each calculation is counting or adding.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why selecting an ungrouped column can make a grouped query invalid.
- Detect a join that multiplies rows before aggregation.
- Choose COUNT(*) or COUNT(primary_key) correctly after a LEFT JOIN.
- Explain the difference between COUNT(DISTINCT value) and SUM(DISTINCT value).
- Interpret NULL values in aggregate results.
- Check the grain of a report before trusting its totals.

## Pitfall: Selecting a Hidden, Ungrouped Column

Suppose you want one order count per customer. This query is valid:

~~~sql
SELECT
    user_id,
    COUNT(*) AS order_count
FROM orders
GROUP BY user_id;
~~~

Now add the order ID:

~~~sql
SELECT
    user_id,
    id,
    COUNT(*) AS order_count
FROM orders
GROUP BY user_id;
~~~

PostgreSQL rejects this query because id is neither part of the grouping key nor an aggregate expression. Each customer group may contain several order IDs. SQL has no rule for choosing one of those IDs to display in a single summary row.

The query is asking for two different levels of detail at once: one row per customer and one specific order ID. Decide which level the report needs.

If you need one row per order, do not group by customer. If you need one row per customer, group by customer and use aggregates for order-level values.

## Pitfall: Joining Before Aggregating Can Multiply Values

Chapter 3 introduced users, orders, products, and order_items. One order may contain several item rows. Joining orders to order_items repeats the order header on every matching item row.

Imagine this order:

| order_id | order_total |
|---:|---:|
| 10 | 100.00 |

Its item rows are:

| order_item_id | order_id | product |
|---:|---:|---|
| 1 | 10 | Notebook |
| 2 | 10 | Pen |
| 3 | 10 | Folder |

After joining the tables, the order total appears three times:

| order_id | order_total | product |
|---:|---:|---|
| 10 | 100.00 | Notebook |
| 10 | 100.00 | Pen |
| 10 | 100.00 | Folder |

This query is therefore wrong for calculating order-header revenue:

~~~sql
SELECT SUM(o.total) AS revenue
FROM orders AS o
INNER JOIN order_items AS oi
    ON oi.order_id = o.id;
~~~

For the one order shown, it returns 300.00 rather than 100.00. The join has not changed the stored order total; it has repeated that value for every matching item row.

This is called **join fan-out** or row multiplication. It happens when a row on one side matches multiple rows on the other side.

The mistake is not fixed safely by adding DISTINCT:

~~~sql
SELECT SUM(DISTINCT o.total) AS revenue
FROM orders AS o
INNER JOIN order_items AS oi
    ON oi.order_id = o.id;
~~~

SUM(DISTINCT o.total) adds each different total value once. If two separate orders both have a total of 100.00, one of them will be ignored by the calculation even though both are real orders. DISTINCT removes repeated values, not repeated business entities.

The safer habit is to aggregate each value at its own grain. For example, calculate order-header revenue directly from the orders table:

~~~sql
SELECT SUM(total) AS order_header_revenue
FROM orders;
~~~

If the question is about the value of product lines, calculate from the item rows:

~~~sql
SELECT SUM(quantity * unit_price) AS item_line_value
FROM order_items;
~~~

These are different measures. Order-header totals describe whole orders; item-line values describe products within orders. They may reconcile when the business data is consistent, but they should not be mixed casually in one joined aggregate.

More advanced query patterns can aggregate one side before joining it to another. You will learn subqueries and common table expressions in Chapter 5. Until then, do not combine values from different grains unless you can explain why each value appears exactly as many times as intended.

## Pitfall: COUNT(*) After a LEFT JOIN

A LEFT JOIN keeps every row from the left table. When there is no matching order, SQL still produces one output row for the user and fills the order columns with NULL.

Consider three users:

| user_id | name |
|---:|---|
| 1 | Amina |
| 2 | Bilal |
| 3 | Sara |

Orders exist for Amina and Bilal, but Sara has none.

This query counts joined rows:

~~~sql
SELECT
    u.id,
    u.name,
    COUNT(*) AS joined_row_count
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY u.id;
~~~

Sara receives a count of 1. Why? The LEFT JOIN preserves one row for Sara, even though the columns from orders are NULL. COUNT(*) counts that output row.

If the question asks for the number of actual orders, count a non-NULL column from the right table, ideally its primary key:

~~~sql
SELECT
    u.id,
    u.name,
    COUNT(o.id) AS order_count
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY u.id;
~~~

For Sara, COUNT(o.id) returns 0 because there is no matching order ID. This is the intended order count.

The distinction is:

- COUNT(*) counts rows in the joined result.
- COUNT(o.id) counts matched order rows because a real order row has a non-NULL primary key.

This is a highly practical rule for reporting every customer, including customers with no activity.

## Pitfall: COUNT(DISTINCT) and SUM(DISTINCT) Are Not Interchangeable

COUNT(DISTINCT user_id) answers how many different non-NULL user IDs appear:

~~~sql
SELECT COUNT(DISTINCT user_id) AS customers_with_orders
FROM orders;
~~~

It is useful when one customer can appear in many order rows and the question asks for the number of distinct customers.

SUM(DISTINCT total) is a very different calculation. It adds each different numeric total once. It does not count unique orders. Two legitimate orders with the same value are treated as one distinct total.

Do not add DISTINCT as a general repair for duplicated rows. First inspect the relationship and decide whether the report counts people, orders, order items, or money.

## Pitfall: NULL Values Can Change the Meaning of a Summary

Aggregate functions generally ignore NULL input values, except that COUNT(*) counts rows rather than values.

For example:

~~~sql
SELECT
    COUNT(*) AS rows_present,
    COUNT(total) AS known_totals,
    AVG(total) AS average_known_total
FROM orders;
~~~

If one order has a NULL total, rows_present still includes it, while known_totals and AVG(total) do not include its missing value.

A report that shows an average of known totals is not necessarily an average across all orders in the intended business sense. If missing totals represent incomplete data, you may need to report the count of missing totals alongside the average:

~~~sql
SELECT
    COUNT(*) AS all_orders,
    COUNT(total) AS orders_with_totals,
    COUNT(*) - COUNT(total) AS orders_missing_totals,
    AVG(total) AS average_of_known_totals
FROM orders;
~~~

This makes the limitation visible instead of hiding it. If a missing value is genuinely meant to be zero under a documented business rule, use a deliberate expression. Do not convert missing data to zero merely to make a report look complete.

## Pitfall: Grouping by a Name Instead of an Identifier

Names are often not unique. Two customers may both be named Amina Khan. If you group only by name, their orders may be combined into one group even though they are different people.

Prefer a stable identifier when summarising entities:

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

The ID separates people whose names happen to match. The name makes the output readable.

## Pitfall: Mixing Measures That Belong to Different Levels

Before writing a report, state its grain:

- One row per order?
- One row per customer?
- One row per product?
- One row per order item?
- One row for the entire business?

Then label each measure according to the level it describes. An order count belongs to orders. A quantity sold belongs to order items. A unique customer count belongs to people. Revenue might be defined by order totals or by item-line values, depending on the business rules.

A reliable query is not just syntactically valid. It must answer one clear question using values that match that question's level of detail.

## A Checklist Before Trusting an Aggregate Report

Use this short review whenever you write a grouped query:

1. What does one output row represent?
2. Which table contains the measure I am adding or counting?
3. Did any join cause that measure to repeat?
4. Do I need to count all result rows or only matching records?
5. What happens to NULL values?
6. Are my grouping columns stable identifiers?
7. Do the totals make sense when checked against a smaller query?

If you cannot answer these questions, do not publish the number yet. Return to the table relationships and inspect the rows.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Selecting an ungrouped detail column | A group may contain several possible values for that column | Match SELECT to the result grain |
| Summing a parent-table value after a one-to-many join | The parent value may be repeated for each child row | Aggregate at the value's original grain |
| Using SUM(DISTINCT amount) to repair fan-out | Different legitimate records can share the same amount | Fix the join or calculate the measure separately |
| Using COUNT(*) to count right-side matches after LEFT JOIN | An unmatched left row still creates a result row | Count the right-side primary key |
| Grouping by a non-unique name | Different people can be combined | Include a stable identifier |
| Ignoring NULLs in an average | The result describes only known values | Report known and missing counts |
| Assuming a query is correct because it runs | A valid query can still answer the wrong question | Check row meaning and reconcile totals |

## Practical Exercise

Use users, orders, and the four-table shop schema from Chapter 3. Work with the sample rows and the following scenarios.

1. Write a query to count orders per user. State what one row represents.
2. Add a LEFT JOIN so users with no orders remain. Compare COUNT(*) with COUNT(o.id).
3. A single order has three item rows and an order total of 100.00. Show why summing the header total after joining items returns 300.00.
4. Explain why SUM(DISTINCT o.total) is not a safe general fix.
5. Write separate queries for total order-header value and total item-line value.
6. Add a count of rows with a missing total and compare it with the number of known totals.
7. Explain why grouping only by a customer's name can combine different customers.

### Answer Guidance

For order counts while preserving every user:

~~~sql
SELECT
    u.id,
    u.name,
    COUNT(*) AS joined_rows,
    COUNT(o.id) AS actual_orders
FROM users AS u
LEFT JOIN orders AS o
    ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY u.id;
~~~

A user without orders has one preserved joined row, so joined_rows is 1, but actual_orders is 0.

For the two different value measures, use separate queries:

~~~sql
SELECT SUM(total) AS order_header_revenue
FROM orders;

SELECT SUM(quantity * unit_price) AS item_line_value
FROM order_items;
~~~

The incorrect joined sum counts an order total once for every item row. SUM(DISTINCT total) can then remove a separate order that legitimately has the same total as another order. Neither result is a reliable substitute for calculating at the correct grain.

## Knowledge Check

1. Why can a grouped query reject a selected column that is not in GROUP BY?
2. What is join fan-out?
3. Why can summing orders.total after joining order_items overstate the result?
4. Why is SUM(DISTINCT orders.total) not a universal fix?
5. After a LEFT JOIN, why can COUNT(*) return 1 for a user with no orders?
6. Which expression counts the actual orders in that situation?
7. What is the difference between COUNT(DISTINCT user_id) and SUM(DISTINCT total)?
8. Why should reports show how many source values are missing?
9. Why should a customer report group by an ID as well as a name?
10. What does it mean to calculate a measure at the correct grain?

### Check Your Understanding

1. The group can contain several values for that column, so SQL has no single defined value to display.
2. A join pattern where one row matches multiple rows and causes values to repeat in the result.
3. The order total is repeated once for every matching item row.
4. It adds different total values once, so two separate orders with the same total can be collapsed.
5. The LEFT JOIN preserves a result row for the user even when the order columns are NULL.
6. COUNT(o.id), where id is the orders primary key.
7. The first counts distinct customer IDs; the second adds distinct numeric total values.
8. Because averages and totals may describe only known values, not all source rows.
9. Different customers can share the same name.
10. The calculation is performed on rows whose meaning and level match the measure being reported.

## Summary

Aggregation errors often come from misunderstanding which rows are being counted or added. A one-to-many join can repeat parent values. COUNT(*) after a LEFT JOIN counts the preserved row even when no child exists; COUNT(child.id) counts actual matches. SUM(DISTINCT value) is not a safe repair for row multiplication. NULL values are generally ignored by value aggregates, so report missing-value counts when they matter. Decide what one row represents and calculate each measure at that grain.

## Key Terminology

| Term | Meaning |
|---|---|
| Hidden grouping | A query that mixes grouped results with a detail column that has no defined value per group |
| Join fan-out | Repetition of rows or values caused by one row matching several related rows |
| Grain | The real-world meaning and level of detail represented by one row |
| Parent value | A value belonging to a higher-level row, such as an order header total |
| Child row | A related lower-level row, such as an order item |
| COUNT(*) | Counts every row in the current input |
| COUNT(expression) | Counts only rows where the expression is not NULL |
| COUNT(DISTINCT expression) | Counts distinct non-NULL values of an expression |
| SUM(DISTINCT expression) | Adds each distinct non-NULL value once |
| Reconciliation | Checking whether a reported result agrees with another trusted calculation or source |

## Further Reading

- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: SELECT and GROUP BY](https://www.postgresql.org/docs/current/sql-select.html)
- [PostgreSQL Documentation: Table Expressions and Joins](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [SQL Antipatterns, by Bill Karwin](https://pragprog.com/titles/bksap1/sql-antipatterns/)
