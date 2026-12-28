---
lesson_id: SQL-CH09-L01
title: "Window Functions, Properly"
chapter_id: SQL-CH09
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 1
tags: "sql,postgresql,window-functions,row-number,rank,lag,running-total"
---

# Window Functions, Properly

## Why This Lesson Matters

A sales report often needs more than one total. You may need every order row, the customer's total spending, the order's position in that customer's history, and the difference from the previous order. A normal GROUP BY can calculate a total for each customer, but it combines the customer's rows into one result. That means the individual order rows disappear.

A **window function** performs a calculation across a related set of rows while keeping each input row visible in the result. Think of a classroom ranking sheet: each student's score remains on the sheet, but an extra column can show their rank, the class average, or a running total. The extra calculation does not remove the student's row.

This lesson introduces the OVER clause, partitions, ordering, ranking, offsets, running totals, and the frame rules that can surprise even experienced SQL writers.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between GROUP BY aggregation and a window calculation.
- Use OVER, PARTITION BY, and ORDER BY correctly.
- Apply ROW_NUMBER, RANK, and DENSE_RANK to ranking problems.
- Use LAG and LEAD to compare neighbouring rows.
- Calculate totals and averages without collapsing detail rows.
- Define an explicit window frame for reliable running calculations.
- Filter the results of a window function through a subquery or CTE.

## Prerequisites

You should know SELECT, GROUP BY, aggregate functions, joins, and CTEs. You should understand that a table's rows have a grain and that an ORDER BY outside the window controls final display order.

## An Aggregate and a Window Function Answer Different Questions

Suppose you have an order table with one row per order. A GROUP BY query can calculate each customer's total:

~~~sql
SELECT
    customer_id,
    SUM(order_total) AS customer_total
FROM window_orders_lab
GROUP BY customer_id;
~~~

The output has one row per customer. It is useful for a customer summary, but it no longer contains one row per original order.

A window calculation keeps the order rows and adds the customer's total to each one:

~~~sql
SELECT
    order_id,
    customer_id,
    order_total,
    SUM(order_total) OVER (
        PARTITION BY customer_id
    ) AS customer_total
FROM window_orders_lab;
~~~

Every order stays visible. For each order, the window sum looks across all rows belonging to the same customer and returns that customer's total alongside the individual order.

The key syntax is:

~~~sql
function_name(...) OVER (
    PARTITION BY ...
    ORDER BY ...
    ROWS BETWEEN ...
)
~~~

Not every window function needs all three clauses. OVER is the required part. PARTITION BY divides the input rows into groups for the calculation. ORDER BY defines a sequence within a group. A frame can restrict which rows around the current row are used by frame-sensitive functions.

## Build a Small Order History

Use a disposable table for the examples:

~~~sql
CREATE TABLE window_orders_lab (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    ordered_at DATE NOT NULL,
    order_total NUMERIC(10, 2) NOT NULL CHECK (order_total >= 0)
);

INSERT INTO window_orders_lab
    (customer_id, ordered_at, order_total)
VALUES
    (101, DATE '2026-01-03', 120.00),
    (101, DATE '2026-01-10', 80.00),
    (101, DATE '2026-02-05', 200.00),
    (102, DATE '2026-01-04', 150.00),
    (102, DATE '2026-01-12', 150.00),
    (102, DATE '2026-02-08', 90.00),
    (103, DATE '2026-02-02', 310.00);

SELECT *
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

There are three customers with different order histories. Customer 102 has two orders with the same total, which will help illustrate ranking ties.

## PARTITION BY: Separate the Work into Groups

A **partition** is the subset of rows that share the same partition key values. It is similar to giving each customer a separate sheet before calculating a customer-level total.

![Two customer partitions show that running totals restart for each customer while each order row remains visible.](../assets/window-function-partitions.svg)

~~~sql
SELECT
    order_id,
    customer_id,
    ordered_at,
    order_total,
    SUM(order_total) OVER (
        PARTITION BY customer_id
    ) AS customer_total
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

Each customer's sum is calculated independently. The outer ORDER BY controls how the returned rows are displayed; it does not define the window calculation. These are separate clauses with separate jobs.

Omitting PARTITION BY creates one partition containing all rows:

~~~sql
SELECT
    order_id,
    order_total,
    AVG(order_total) OVER () AS average_order_value
FROM window_orders_lab
ORDER BY order_id;
~~~

The average of the entire table appears beside every order. If you used AVG(order_total) without OVER, you would get one aggregate result instead.

## ORDER BY: Give Rows a Meaningful Sequence

A window ORDER BY defines the order used by functions such as ROW_NUMBER and LAG. Consider numbering each customer's orders from oldest to newest:

~~~sql
SELECT
    order_id,
    customer_id,
    ordered_at,
    order_total,
    ROW_NUMBER() OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
    ) AS order_position
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

The order_id is included as a tie-breaker. If two rows have the same date, ordering by date alone does not define which one comes first. A stable unique tie-breaker makes the sequence deterministic.

The function's ORDER BY does not guarantee the final output order. Keep the outer ORDER BY when the displayed result must be sorted.

## Ranking: ROW_NUMBER, RANK, and DENSE_RANK

These three functions answer related but different questions:

- ROW_NUMBER gives every row a different sequential number.
- RANK gives tied rows the same rank, then leaves gaps after a tie.
- DENSE_RANK gives tied rows the same rank without leaving gaps.

Compare them:

~~~sql
SELECT
    order_id,
    customer_id,
    order_total,
    ROW_NUMBER() OVER (
        PARTITION BY customer_id
        ORDER BY order_total DESC, order_id
    ) AS row_position,
    RANK() OVER (
        PARTITION BY customer_id
        ORDER BY order_total DESC
    ) AS amount_rank,
    DENSE_RANK() OVER (
        PARTITION BY customer_id
        ORDER BY order_total DESC
    ) AS dense_amount_rank
FROM window_orders_lab
ORDER BY customer_id, order_total DESC, order_id;
~~~

For customer 102, the two orders of 150.00 share rank 1 and dense rank 1. The 90.00 order receives rank 3 but dense rank 2. ROW_NUMBER assigns a different position to the two tied rows.

Notice that order_id is deliberately not included in the RANK and DENSE_RANK ordering. Including a unique tie-breaker there would break the tie and give the two equal amounts different ranks. Whether ties should share a rank is a business decision.

## Find the Top N Rows per Group

Window functions are commonly used to find the top few orders for each customer. You cannot normally put a window function directly in WHERE because window calculations occur after that stage of query processing. Use a CTE:

~~~sql
WITH ranked_orders AS (
    SELECT
        order_id,
        customer_id,
        ordered_at,
        order_total,
        ROW_NUMBER() OVER (
            PARTITION BY customer_id
            ORDER BY order_total DESC, order_id
        ) AS position
    FROM window_orders_lab
)
SELECT
    order_id,
    customer_id,
    ordered_at,
    order_total,
    position
FROM ranked_orders
WHERE position <= 2
ORDER BY customer_id, position;
~~~

This returns at most two rows per customer. Use RANK instead of ROW_NUMBER if the business rule says that every row tied at the second-place amount should be included, even when the result contains more than two rows for a customer.

## LAG and LEAD: Look at a Neighbouring Row

**LAG** returns a value from an earlier row in the ordered partition. **LEAD** returns a value from a later row. They are useful for comparing a current order with a previous or next order.

~~~sql
SELECT
    customer_id,
    order_id,
    ordered_at,
    order_total,
    LAG(order_total) OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
    ) AS previous_order_total,
    LEAD(order_total) OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
    ) AS next_order_total
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

The first order for each customer has no previous order, so LAG returns NULL by default. The final order has no next order, so LEAD returns NULL. That is not an error; the neighbouring row does not exist.

You can provide an offset and a default:

~~~sql
LAG(order_total, 1, 0) OVER (
    PARTITION BY customer_id
    ORDER BY ordered_at, order_id
)
~~~

This returns zero when there is no previous row. Use a default only when zero makes sense for the question. It should not hide the fact that a previous order is missing.

## Running Totals and Window Frames

A **window frame** is the subset of the current partition used by a frame-sensitive function for the current row. For a running total, each row should include all previous rows in the customer's order history plus the current row.

~~~sql
SELECT
    customer_id,
    order_id,
    ordered_at,
    order_total,
    SUM(order_total) OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_customer_total
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

Read the frame as "from the first row in this partition through the current row". ROWS refers to a physical sequence of rows in the ordered partition.

Why write the frame explicitly? When an aggregate window function has ORDER BY but no explicit frame, PostgreSQL's default frame includes rows from the start through the current row and its peers—rows tied on the window ORDER BY values. That peer behaviour can produce repeated cumulative values. For a row-by-row running total, an explicit ROWS frame and a deterministic tie-breaker make the intent clear.

You can also calculate a moving average over the current row and the two preceding rows:

~~~sql
SELECT
    customer_id,
    order_id,
    ordered_at,
    order_total,
    AVG(order_total) OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ) AS trailing_three_order_average
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

At the beginning of a customer's history, fewer than three rows are available. PostgreSQL calculates the average over the rows present in that frame. It does not invent missing orders.

## A Common Trap: LAST_VALUE

LAST_VALUE can be surprising when used with ORDER BY and the default frame. The default frame ends at the current row and its peers, so LAST_VALUE often returns the current row's value rather than the last value in the whole partition.

To retrieve the final order total for every customer, define the full partition as the frame:

~~~sql
SELECT
    customer_id,
    order_id,
    ordered_at,
    order_total,
    LAST_VALUE(order_total) OVER (
        PARTITION BY customer_id
        ORDER BY ordered_at, order_id
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS final_order_total
FROM window_orders_lab
ORDER BY customer_id, ordered_at, order_id;
~~~

This frame extends from the first row to the final row for that customer. Use it when the question is about the final value in the full ordered history.

## Window Functions and Query Processing

Window functions are evaluated after the query's WHERE, GROUP BY, and HAVING processing. They are permitted in the SELECT list and ORDER BY clause, not directly in WHERE or GROUP BY. This is why a CTE or subquery is used when you need to filter by a window result.

You can combine grouped aggregates with window functions. For example, first calculate monthly sales by customer, then rank those monthly totals:

~~~sql
WITH monthly_sales AS (
    SELECT
        customer_id,
        date_trunc('month', ordered_at)::date AS sales_month,
        SUM(order_total) AS month_total
    FROM window_orders_lab
    GROUP BY customer_id, date_trunc('month', ordered_at)::date
)
SELECT
    customer_id,
    sales_month,
    month_total,
    RANK() OVER (
        PARTITION BY sales_month
        ORDER BY month_total DESC
    ) AS monthly_rank
FROM monthly_sales
ORDER BY sales_month, monthly_rank, customer_id;
~~~

The aggregate query produces one row per customer per month. The window function ranks those grouped rows without collapsing them again.

## Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Confusing GROUP BY with a window | GROUP BY collapses rows; a window keeps them | Choose based on required result grain |
| Omitting PARTITION BY | The function may calculate across the entire result | Partition by the entity when separate calculations are needed |
| Assuming window ORDER BY sorts the final output | It controls calculation order, not guaranteed display order | Add an outer ORDER BY |
| Leaving ties without a tie-breaker for ROW_NUMBER | Row numbering among ties may be unstable | Add a unique ordering column |
| Adding a unique tie-breaker to RANK unintentionally | Tied values stop being peers | Include only the columns that define the rank |
| Filtering a window result in WHERE | Window functions are evaluated later | Use a CTE or subquery |
| Assuming the default running frame means physical rows only | Peer rows can share cumulative values | Use an explicit ROWS frame |
| Using LAST_VALUE without a full frame | It may return the current peer group's value | Define UNBOUNDED FOLLOWING when needed |
| Replacing missing LAG with zero automatically | Zero may be a false business value | Choose a default that matches the question |

## Practical Exercise

Use window_orders_lab.

1. Number each customer's orders from oldest to newest.
2. Rank all orders within each customer by order_total, preserving ties.
3. Find each customer's two highest-value orders.
4. Add the previous order amount and calculate the change from the previous order.
5. Calculate each customer's running spending total.
6. Calculate a moving average using the current and two previous orders.
7. Return each customer's final order amount on all their rows.
8. Explain why the final ORDER BY is still needed after the window ORDER BY.
9. Change the ranking function from ROW_NUMBER to RANK and describe the effect of ties.

### Answer Guidance

Use PARTITION BY customer_id for customer-specific calculations and a stable order such as ordered_at, order_id for chronological calculations. Use RANK ordered by order_total without order_id when equal values should tie. Filter a ROW_NUMBER result in an outer query or CTE. Use an explicit ROWS frame for running totals and a full-partition frame for LAST_VALUE. The outer ORDER BY controls display order.

## Knowledge Check

1. What does a window function preserve that GROUP BY usually removes?
2. What does PARTITION BY do?
3. What is the difference between window ORDER BY and outer ORDER BY?
4. How do ROW_NUMBER, RANK, and DENSE_RANK differ?
5. What does LAG return?
6. Why can you not put a window function directly in WHERE?
7. What does UNBOUNDED PRECEDING mean in a frame?
8. Why is an explicit ROWS frame useful for running totals?
9. Why can LAST_VALUE produce a surprising result?
10. How can you filter for the top three rows in each group?

### Check Your Understanding

1. The individual input rows.
2. Divides rows into groups that are processed independently by the window function.
3. Window ORDER BY controls calculation order; the outer ORDER BY controls returned-row display order.
4. ROW_NUMBER always gives unique sequential positions; RANK shares ties and leaves gaps; DENSE_RANK shares ties without gaps.
5. A value from an earlier row in the ordered partition.
6. Window functions are evaluated after WHERE.
7. The frame begins at the first row of the partition.
8. It makes row-by-row frame behaviour explicit and avoids peer-group surprises.
9. Its default ordered frame often ends at the current row and its peers, not at the end of the whole partition.
10. Calculate ROW_NUMBER in a CTE or subquery, then filter where the position is at most three.

## Summary

Window functions calculate across related rows without removing the individual rows from the result. OVER defines the calculation, PARTITION BY separates groups, and window ORDER BY defines their sequence. ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, and aggregate windows answer common analytical questions. Use CTEs to filter window results, choose tie behaviour deliberately, and define explicit frames for running totals and whole-partition values.

## Key Terminology

| Term | Meaning |
|---|---|
| Window function | Function that calculates across related rows while preserving individual output rows |
| OVER | Clause that defines the window used by a window function |
| Partition | Group of rows processed together by a window calculation |
| PARTITION BY | Divides the input rows into partitions |
| Window ORDER BY | Defines the sequence used by the window calculation |
| Window frame | Subset of a partition used for a frame-sensitive calculation |
| ROW_NUMBER | Gives every row a unique sequential number within a partition |
| RANK | Gives tied rows the same rank and leaves gaps |
| DENSE_RANK | Gives tied rows the same rank without gaps |
| LAG | Reads a value from an earlier row |
| LEAD | Reads a value from a later row |
| Running total | Cumulative sum through the current row |
| Peer rows | Rows equal on the window's ORDER BY expressions |
| UNBOUNDED PRECEDING | Frame boundary at the first row in the partition |
| UNBOUNDED FOLLOWING | Frame boundary at the last row in the partition |

## Further Reading

- [PostgreSQL Documentation: Tutorial — Window Functions](https://www.postgresql.org/docs/current/tutorial-window.html)
- [PostgreSQL Documentation: Window Functions Reference](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL Documentation: Window Function Calls and Frames](https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS)
