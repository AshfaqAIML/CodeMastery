---
lesson_id: SQL-CH15-L04
title: "Conditional Aggregates and Multi-Level Grouping"
chapter_id: SQL-CH15
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 115
order: 4
tags: "sql,postgresql,conditional-aggregation,filter,grouping-sets,rollup,cube"
---

# Conditional Aggregates and Multi-Level Grouping

## Why This Lesson Matters

A basic sales report might show total revenue for each product. A manager often needs more: total revenue by product and payment status, number of completed orders, value of refunded orders, and subtotals by product category and across the entire shop.

SQL can calculate several related measures from the same set of rows. It can also produce detail rows, subtotals, and grand totals in one query using GROUPING SETS, ROLLUP, and CUBE. These features make reporting more compact, but they introduce extra NULL values and grouping levels that must be labelled correctly.

This lesson teaches how to calculate conditional measures and how to build multi-level summaries without losing track of what each output row represents.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain conditional aggregation and why it is useful.
- Use aggregate FILTER (WHERE ...) to include only qualifying rows.
- Build equivalent conditional measures with SUM(CASE ...).
- Choose the correct grain before grouping a report.
- Use GROUPING SETS for a selected collection of summaries.
- Use ROLLUP for hierarchical subtotals.
- Use CUBE for combinations of grouping dimensions.
- Use GROUPING to distinguish subtotal NULLs from NULL values in the source data.
- Validate totals so detail rows and subtotals are not accidentally added twice.

## Prerequisites

You should understand GROUP BY, HAVING, COUNT, SUM, AVG, CASE, and NULL. Chapters 4 and 14 provide the required foundations.

## Start with a Small Sales Dataset

The examples use an inline order-line dataset. Each row represents one order line, not one whole order:

~~~sql
WITH sales(region, category, payment_status, quantity, line_total) AS (
    VALUES
        ('North', 'Books', 'paid', 2, 600::numeric),
        ('North', 'Books', 'refunded', 1, 300::numeric),
        ('North', 'Stationery', 'paid', 5, 250::numeric),
        ('South', 'Books', 'paid', 3, 900::numeric),
        ('South', 'Stationery', 'pending', 4, 200::numeric),
        ('South', 'Stationery', 'paid', 2, 100::numeric)
)
SELECT *
FROM sales;
~~~

This dataset is small enough to inspect by hand. The category and region columns identify the groups; payment_status determines which rows should contribute to some measures; line_total is the numeric amount.

## The Meaning of Grain

The **grain** of a dataset describes what one row represents. In this sample, one row is an order line. If you join it to another table containing several payment events for the same order, the join could duplicate order lines and inflate totals. Before writing aggregates, state the grain and check that joins preserve it.

![Grain before aggregation](../assets/11-grain-before-aggregation.svg)

A correct aggregation cannot repair a duplicated input dataset. Validate the number of rows and the uniqueness of keys before trusting the summary.

## Conditional Aggregation with FILTER

The FILTER clause applies a condition to the input rows of an individual aggregate. This allows several measures to be calculated from one grouped query:

~~~sql
WITH sales(region, category, payment_status, line_total) AS (
    VALUES
        ('North', 'Books', 'paid', 600::numeric),
        ('North', 'Books', 'refunded', 300::numeric),
        ('North', 'Stationery', 'paid', 250::numeric),
        ('South', 'Books', 'paid', 900::numeric),
        ('South', 'Stationery', 'pending', 200::numeric),
        ('South', 'Stationery', 'paid', 100::numeric)
)
SELECT
    region,
    COUNT(*) AS all_lines,
    COUNT(*) FILTER (WHERE payment_status = 'paid') AS paid_lines,
    SUM(line_total) FILTER (WHERE payment_status = 'paid') AS paid_value,
    SUM(line_total) FILTER (WHERE payment_status = 'refunded') AS refunded_value
FROM sales
GROUP BY region
ORDER BY region;
~~~

Each aggregate has its own filter. The query still returns one row per region, but the measures count or total different subsets.

If no row satisfies a SUM filter, the result is NULL rather than zero. That distinction may be important: no matching record is not always the same as a known amount of zero. Use COALESCE only when the report's definition explicitly says that an empty matching set should display as zero.

![Conditional aggregate filter](../assets/12-aggregate-filter.svg)

## Conditional Aggregation with CASE

Before FILTER was available, conditional aggregation was often written using CASE. The pattern remains useful and is widely recognised:

~~~sql
WITH sales(region, payment_status, line_total) AS (
    VALUES
        ('North', 'paid', 600::numeric),
        ('North', 'refunded', 300::numeric),
        ('South', 'paid', 900::numeric),
        ('South', 'pending', 200::numeric)
)
SELECT
    region,
    SUM(
        CASE WHEN payment_status = 'paid'
             THEN line_total
             ELSE 0::numeric
        END
    ) AS paid_value,
    COUNT(
        CASE WHEN payment_status = 'paid'
             THEN 1
        END
    ) AS paid_lines
FROM sales
GROUP BY region;
~~~

The SUM expression contributes the line total for paid rows and zero for all others. The COUNT expression returns 1 for paid rows and NULL otherwise; COUNT ignores NULL values.

FILTER is concise when the same aggregate is being limited by a condition. CASE is useful when each row must contribute a different value, or when the transformed result is needed elsewhere in the expression.

### Several conditional measures in one pass

A customer report may need completed order count, cancelled count, and completed value:

~~~sql
WITH order_data(customer_id, status, order_total) AS (
    VALUES
        (1, 'completed', 500::numeric),
        (1, 'cancelled', 200::numeric),
        (1, 'completed', 750::numeric),
        (2, 'pending', 100::numeric),
        (2, 'completed', 300::numeric)
)
SELECT
    customer_id,
    COUNT(*) FILTER (WHERE status = 'completed') AS completed_orders,
    COUNT(*) FILTER (WHERE status = 'cancelled') AS cancelled_orders,
    SUM(order_total) FILTER (WHERE status = 'completed') AS completed_value
FROM order_data
GROUP BY customer_id
ORDER BY customer_id;
~~~

This is easier to maintain than running three unrelated queries and trying to combine the results later.

## GROUPING SETS: Choose Specific Summary Levels

A normal GROUP BY creates one set of groups. GROUPING SETS allows you to request several grouping definitions at once.

~~~sql
WITH sales(region, category, line_total) AS (
    VALUES
        ('North', 'Books', 600::numeric),
        ('North', 'Stationery', 250::numeric),
        ('South', 'Books', 900::numeric),
        ('South', 'Stationery', 200::numeric)
)
SELECT
    region,
    category,
    SUM(line_total) AS revenue
FROM sales
GROUP BY GROUPING SETS (
    (region, category),
    (region),
    ()
)
ORDER BY region, category;
~~~

The query returns three levels: detail by region and category, a subtotal for each region, and one grand total. The empty grouping set () means aggregate all rows into one group.

Choose GROUPING SETS when the report needs a specific combination of summaries rather than every possible combination.

![Grouping sets levels](../assets/13-grouping-sets-levels.svg)

## ROLLUP: Build Hierarchical Subtotals

ROLLUP creates a hierarchy of grouping levels, moving from detail to progressively higher-level subtotals:

~~~sql
GROUP BY ROLLUP(region, category)
~~~

This is equivalent to grouping by (region, category), then (region), then the empty grouping set. The order of columns matters: with ROLLUP(region, category), region is the higher-level total and category is nested inside it.

A full example:

~~~sql
WITH sales(region, category, line_total) AS (
    VALUES
        ('North', 'Books', 600::numeric),
        ('North', 'Stationery', 250::numeric),
        ('South', 'Books', 900::numeric),
        ('South', 'Stationery', 200::numeric)
)
SELECT
    region,
    category,
    SUM(line_total) AS revenue
FROM sales
GROUP BY ROLLUP(region, category);
~~~

The output includes each region/category pair, a region subtotal, and a grand total. ROLLUP is well suited to reports that show a hierarchy such as year → quarter → month or region → category → product.

![Rollup hierarchy](../assets/14-rollup-cube-comparison.svg)

## CUBE: Generate Every Combination

CUBE generates grouping sets for every combination of the listed dimensions. For two dimensions, CUBE(region, category) includes:

- (region, category): detailed combinations.
- (region): totals by region.
- (category): totals by category.
- (): grand total.

~~~sql
WITH sales(region, category, line_total) AS (
    VALUES
        ('North', 'Books', 600::numeric),
        ('North', 'Stationery', 250::numeric),
        ('South', 'Books', 900::numeric),
        ('South', 'Stationery', 200::numeric)
)
SELECT
    region,
    category,
    SUM(line_total) AS revenue
FROM sales
GROUP BY CUBE(region, category);
~~~

CUBE can grow rapidly because the number of possible grouping sets increases with each added dimension. With n dimensions, the full cube contains 2^n grouping combinations. Use it when those combinations are genuinely needed, not simply because the syntax is available.

![Cube combinations](../assets/14-rollup-cube-comparison.svg)

## GROUPING: Identify Subtotal Rows

ROLLUP, CUBE, and GROUPING SETS create NULL placeholders in columns that are not part of a particular grouping level. A source row may also contain an actual NULL value. The GROUPING function tells you whether a column was omitted from the current grouping set.

~~~sql
WITH sales(region, category, line_total) AS (
    VALUES
        ('North', 'Books', 600::numeric),
        ('North', 'Stationery', 250::numeric),
        ('South', 'Books', 900::numeric),
        ('South', 'Stationery', 200::numeric)
)
SELECT
    region,
    category,
    SUM(line_total) AS revenue,
    GROUPING(region, category) AS grouping_mask,
    CASE
        WHEN GROUPING(region, category) = 3 THEN 'Grand total'
        WHEN GROUPING(category) = 1 THEN 'Region subtotal'
        ELSE 'Region and category detail'
    END AS row_level
FROM sales
GROUP BY ROLLUP(region, category)
ORDER BY GROUPING(region, category), region, category;
~~~

For GROUPING(region, category), a mask of 0 means both columns are present in the grouping. A mask of 1 means category was rolled up. A mask of 3 means both columns were rolled up. This makes it possible to label totals instead of presenting every generated NULL as though the source value were missing.

The bit position is determined by the argument order. Read the column order carefully before interpreting a grouping mask.

## Validate Totals Before Presenting a Report

Subtotal rows and detail rows overlap: a regional subtotal already includes its detail categories. A grand total includes all the regional totals. Do not sum every row in a ROLLUP result again as though each row represented a separate transaction. That would double-count revenue.

A useful validation is to compare the detail total against the grand total from the same filtered dataset. The two should agree. If they do not, inspect join duplication, filters, NULL handling, and the grain of the source data.

## Common Mistakes

- **Grouping before checking the grain.** Duplicated input rows inflate every measure.
- **Using CASE when FILTER would be clearer.** Both can work; choose the form that communicates the measure.
- **Assuming an empty filtered SUM returns zero.** SUM returns NULL when no non-NULL input values are available.
- **Confusing subtotal NULLs with source NULLs.** Use GROUPING to identify rolled-up columns.
- **Using CUBE with too many dimensions.** The number of grouping combinations grows exponentially.
- **Reordering ROLLUP dimensions without noticing.** Column order determines the hierarchy.
- **Adding detail, subtotal, and grand-total rows together.** These rows overlap and will double-count.
- **Forgetting a report label.** A NULL in a subtotal column should be described as a total level, not as missing source data.

## Practice Exercises

### Exercise A — Conditional measures

Using an inline dataset, return revenue from paid rows and revenue from refunded rows for each region using FILTER.

### Exercise B — Compare FILTER and CASE

Write the same paid-revenue measure using SUM(FILTER) and SUM(CASE). Explain why the results agree.

### Exercise C — Build a rollup

Return detail by region and category, region subtotals, and a grand total.

### Exercise D — Label subtotal rows

Add GROUPING(region, category) and a CASE expression that distinguishes detail, region subtotal, and grand total.

## Worked Answers

**Exercise A**

~~~sql
WITH sales(region, status, amount) AS (
    VALUES
        ('North', 'paid', 100::numeric),
        ('North', 'refunded', 20::numeric),
        ('South', 'paid', 150::numeric),
        ('South', 'refunded', 30::numeric)
)
SELECT
    region,
    SUM(amount) FILTER (WHERE status = 'paid') AS paid_amount,
    SUM(amount) FILTER (WHERE status = 'refunded') AS refunded_amount
FROM sales
GROUP BY region;
~~~

**Exercise B**

~~~sql
SELECT
    SUM(amount) FILTER (WHERE status = 'paid') AS paid_filter,
    SUM(CASE WHEN status = 'paid' THEN amount ELSE 0::numeric END)
        AS paid_case
FROM (
    VALUES
        ('paid', 100::numeric),
        ('refunded', 20::numeric)
) AS sales(status, amount);
~~~

Both total the paid amount. FILTER excludes rows from that aggregate; CASE supplies zero for rows that do not match.

**Exercise C**

~~~sql
SELECT region, category, SUM(amount)
FROM (
    VALUES
        ('North', 'Books', 100::numeric),
        ('North', 'Stationery', 50::numeric),
        ('South', 'Books', 150::numeric)
) AS sales(region, category, amount)
GROUP BY ROLLUP(region, category);
~~~

**Exercise D**

Add GROUPING(region, category) and use mask 3 for the grand total, mask 1 for a region subtotal, and mask 0 for detail. The order of arguments determines the mask interpretation.

## Summary

Conditional aggregation calculates several measures from one input dataset. FILTER limits the rows seen by one aggregate, while CASE can conditionally transform the value each row contributes. GROUPING SETS requests specific summary levels, ROLLUP builds hierarchical subtotals, and CUBE creates all combinations. GROUPING distinguishes subtotal placeholders from source NULLs. Define the grain, label each output level, and avoid adding overlapping subtotal rows twice.

## Key Terminology

- **Grain:** What one row in a dataset represents.
- **Conditional aggregation:** Calculating an aggregate using only rows that satisfy a condition.
- **FILTER:** A clause that limits the rows passed to one aggregate function.
- **Grouping set:** A particular list of columns used to form one level of groups.
- **ROLLUP:** A grouping operation that creates hierarchical subtotals.
- **CUBE:** A grouping operation that creates every combination of the selected dimensions.
- **Subtotal:** An aggregate over a higher-level group.
- **Grand total:** An aggregate across all input rows.
- **Grouping mask:** The bit pattern returned by GROUPING to identify columns omitted from the current grouping set.

## Knowledge Check

1. What is conditional aggregation?
2. How does FILTER apply to an aggregate?
3. Why can SUM(CASE ...) return the same total as SUM(...) FILTER (...)? 
4. What does the grain of a dataset describe?
5. What does the empty grouping set () produce?
6. Which grouping levels does ROLLUP(region, category) create?
7. How does CUBE differ from ROLLUP?
8. Why can the number of CUBE grouping sets become large?
9. How does GROUPING distinguish subtotal NULLs from source NULLs?
10. Why is it incorrect to sum every detail, subtotal, and grand-total row in one ROLLUP output?

## Further Reading

- [PostgreSQL Table Expressions — GROUP BY, GROUPING SETS, CUBE, and ROLLUP](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [PostgreSQL Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Grouping Operations](https://www.postgresql.org/docs/current/functions-aggregate.html#FUNCTIONS-GROUPING-TABLE)
