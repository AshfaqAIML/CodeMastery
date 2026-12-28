---
lesson_id: SQL-CH04-L01
title: "The Five Core Aggregates"
chapter_id: SQL-CH04
course_id: SQL
status: completed
difficulty: "beginner"
estimated_minutes: 35
order: 1
tags: "sql,aggregate-functions,count,sum,avg,min,max,null,postgresql"
---

# The Five Core Aggregates

## Why This Lesson Matters

A shop owner may ask: How many orders did we receive? How much money did customers spend? What was the average order value? What was the smallest order and the largest one?

You could answer by reading every order row and calculating everything by hand. That becomes slow and error-prone when a table contains thousands or millions of records. SQL provides **aggregate functions**: built-in operations that take values from several rows and return one summary value.

Think of a basket of receipts. Instead of reading each receipt aloud, you might count them, add their totals, calculate an average, or identify the highest and lowest amount. SQL can do those jobs directly.

This lesson introduces the five core aggregate functions: **COUNT**, **SUM**, **AVG**, **MIN**, and **MAX**. You will also learn an important rule: missing values represented by NULL are not treated like ordinary numbers.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain what an aggregate function does.
- Count rows and non-NULL values with COUNT.
- Add values with SUM and calculate an average with AVG.
- Find the smallest and largest values with MIN and MAX.
- Describe how aggregate functions treat NULL.
- Distinguish an empty result from a result whose values are all NULL.

## Prerequisites and Sample Data

The course practice database contains an orders table. From the Chapter 1 example, it has these rows:

| id | user_id | total |
|---:|---:|---:|
| 1 | 1 | 249.00 |
| 2 | 1 | 1299.00 |
| 3 | 2 | 499.00 |

Each row represents one order. The total column stores its price.

Your own IDs may differ if you have practised by inserting more data. The calculations below use only the three sample values shown here.

## COUNT: How Many?

COUNT counts. It can count rows or count non-NULL values in a particular column.

To count every row in the orders table:

~~~sql
SELECT COUNT(*) AS order_count
FROM orders;
~~~

The result is:

| order_count |
|---:|
| 3 |

The asterisk in COUNT(*) means that SQL counts rows. It does not mean "count the values in every column". Each row contributes one to the count, even if some non-key column contains NULL.

Now count values in a specific column:

~~~sql
SELECT COUNT(total) AS orders_with_a_total
FROM orders;
~~~

COUNT(total) counts only rows where total is not NULL. If all three rows contain a total, this also returns 3. If one order has a NULL total, COUNT(*) still counts that order row, but COUNT(total) does not count its missing total.

You can also count distinct customer IDs:

~~~sql
SELECT COUNT(DISTINCT user_id) AS customers_with_orders
FROM orders;
~~~

DISTINCT asks SQL to consider each different non-NULL value once for this count. In the sample data, two different user IDs appear, so the answer is 2. This counts customers who appear in orders, not every user in the users table.

## SUM: Add the Values

SUM adds numeric values:

~~~sql
SELECT SUM(total) AS total_revenue
FROM orders;
~~~

For the sample rows:

- 249.00
- 1299.00
- 499.00

The calculation is 249.00 + 1299.00 + 499.00 = 2047.00.

| total_revenue |
|---:|
| 2047.00 |

SUM(total) ignores NULL values. If a row has no recorded total, SQL does not treat that missing value as zero; it simply does not add it. This is different from deciding that the order was free. The business meaning of a missing total must be checked before interpreting the result.

## AVG: Calculate the Average

AVG calculates the arithmetic mean: add the non-NULL values and divide by how many non-NULL values there are.

~~~sql
SELECT AVG(total) AS average_order_value
FROM orders;
~~~

For our sample:

\[
\frac{249.00 + 1299.00 + 499.00}{3} = 682.333\ldots
\]

PostgreSQL returns a numeric result with the precision appropriate to the input type. You can round the displayed result:

~~~sql
SELECT ROUND(AVG(total), 2) AS average_order_value
FROM orders;
~~~

This returns 682.33. ROUND changes the displayed calculation result; it does not change the original order totals stored in the table.

Like SUM, AVG ignores NULL values. It divides by the number of values that are present, not by the total number of rows.

## MIN and MAX: The Smallest and Largest

MIN returns the smallest non-NULL value. MAX returns the largest non-NULL value.

~~~sql
SELECT
    MIN(total) AS smallest_order,
    MAX(total) AS largest_order
FROM orders;
~~~

The result is:

| smallest_order | largest_order |
|---:|---:|
| 249.00 | 1299.00 |

These functions work with more than numbers. For example, MIN and MAX can compare dates or text values according to the data type's ordering rules. With text, that ordering is based on the database's collation rules; it is not necessarily a measure of real-world importance.

## One Query, Five Answers

You do not need five separate queries to answer five related questions. Put the aggregate expressions in one SELECT list:

~~~sql
SELECT
    COUNT(*) AS order_count,
    SUM(total) AS total_revenue,
    ROUND(AVG(total), 2) AS average_order_value,
    MIN(total) AS smallest_order,
    MAX(total) AS largest_order
FROM orders;
~~~

This query returns one row with five summary columns. Because there is no GROUP BY, it summarises the entire input table as one whole.

An aggregate query without GROUP BY still returns one row when there are no input rows. In PostgreSQL, COUNT(*) is 0 in that situation, while SUM, AVG, MIN, and MAX return NULL because there is no value to summarise.

## NULL Behaviour: The Detail That Changes the Answer

Chapter 2 introduced NULL as a missing or unknown value. Aggregate functions do not all treat it in the same way as COUNT(*).

Suppose a simplified order table contains:

| id | total |
|---:|---:|
| 1 | 100.00 |
| 2 | NULL |
| 3 | 300.00 |

Then:

~~~sql
WITH sample_orders (id, total) AS (
    VALUES
        (1, 100.00::numeric),
        (2, NULL::numeric),
        (3, 300.00::numeric)
)
SELECT
    COUNT(*) AS row_count,
    COUNT(total) AS known_totals,
    SUM(total) AS sum_of_known_totals,
    AVG(total) AS average_of_known_totals,
    MIN(total) AS smallest_known_total,
    MAX(total) AS largest_known_total
FROM sample_orders;
~~~

The values are:

- COUNT(*) = 3 because three rows exist.
- COUNT(total) = 2 because only two totals are known.
- SUM(total) = 400.00 because NULL is ignored.
- AVG(total) = 200.00 because 400.00 is divided by two known values.
- MIN(total) = 100.00.
- MAX(total) = 300.00.

The WITH clause creates a small temporary result for this statement, so the NULL example can be run without adding a permanent practice table.

**Do not silently replace missing information with zero.** A missing order value and a real zero-value order mean different things. If the business has a confirmed rule that a missing value should be treated as zero, make that decision explicit with COALESCE or a data-cleaning step. Do not assume it.

For a report that should display zero when no order total is available, you might write:

~~~sql
SELECT COALESCE(SUM(total), 0) AS total_revenue
FROM orders;
~~~

COALESCE returns the first argument that is not NULL. This changes how the result is presented; it does not prove that the missing totals were actually zero.

## Aggregates Can Use a Filter

You already know WHERE from Chapter 2. It can restrict the rows that reach an aggregate.

~~~sql
SELECT
    COUNT(*) AS large_order_count,
    SUM(total) AS large_order_revenue
FROM orders
WHERE total >= 500;
~~~

Only rows with a total of at least 500 are included in the calculation. From the sample, the 1299.00 order qualifies; the 249.00 and 499.00 orders do not.

The aggregate functions then summarise the filtered set. Chapter 4 Lesson 3 will distinguish filtering individual rows with WHERE from filtering completed groups with HAVING.

## Common Mistakes

| Mistake | Why it is wrong | Better habit |
|---|---|---|
| Using COUNT(column) when you mean all rows | NULL values in that column are not counted | Use COUNT(*) for rows |
| Assuming SUM converts NULL to zero | Missing values are ignored, not interpreted as zero | Check what NULL means in the source |
| Dividing by the total row count when calculating an average manually | The number of known values may be smaller | Use AVG or count only non-NULL values |
| Expecting SUM to return zero for an empty input | PostgreSQL returns NULL when there is nothing to sum | Use COALESCE only when zero is the correct reporting rule |
| Treating MIN and MAX as meaningful for text without checking order rules | Text ordering follows collation, not business importance | Use the correct data type and interpretation |
| Running five queries when one summary is enough | Repeats work and can make reporting inconsistent | Put related aggregates in one SELECT |

## Practical Exercise

Use the course orders table.

1. Count all order rows.
2. Count orders with a known total.
3. Add all order totals.
4. Calculate the average order total rounded to two decimal places.
5. Find the smallest and largest order totals in one query.
6. Count distinct users who have placed orders.
7. Calculate the number and total value of orders whose total is at least 500.
8. Explain the difference between COUNT(*) and COUNT(total).

### Answer Guidance

A compact summary query is:

~~~sql
SELECT
    COUNT(*) AS order_count,
    COUNT(total) AS known_total_count,
    SUM(total) AS total_value,
    ROUND(AVG(total), 2) AS average_value,
    MIN(total) AS smallest_value,
    MAX(total) AS largest_value,
    COUNT(DISTINCT user_id) AS customers_with_orders
FROM orders;
~~~

For the three sample rows, the expected values are 3 rows, 3 known totals, 2047.00 total value, 682.33 average, 249.00 minimum, 1299.00 maximum, and 2 distinct customers with orders.

The separate filtered question can be answered with:

~~~sql
SELECT COUNT(*) AS large_orders, SUM(total) AS large_order_value
FROM orders
WHERE total >= 500;
~~~

With the sample, it returns one large order worth 1299.00.

## Knowledge Check

1. What is an aggregate function?
2. What is the difference between COUNT(*) and COUNT(total)?
3. What does SUM(total) return for the sample data?
4. How does AVG decide which values to include in its calculation?
5. What do MIN and MAX return?
6. Which aggregate functions ignore NULL input values?
7. What does COUNT(*) return when the input contains no rows?
8. Why can replacing NULL with zero be misleading?
9. What is the purpose of COALESCE in a summary query?

### Check Your Understanding

1. A function that summarises values from multiple rows into a result.
2. COUNT(*) counts rows; COUNT(total) counts only rows whose total is not NULL.
3. 2047.00.
4. It averages the non-NULL values only.
5. The smallest and largest non-NULL values.
6. SUM, AVG, MIN and MAX ignore NULL inputs; COUNT(expression) ignores NULL as well. COUNT(*) counts rows.
7. Zero.
8. NULL means missing or unknown, while zero is a real numeric value.
9. It can provide a chosen fallback value when an expression returns NULL, when that fallback is justified.

## Summary

The five core aggregate functions summarise many rows: COUNT counts, SUM adds, AVG calculates an average, MIN finds the smallest value, and MAX finds the largest. COUNT(*) counts rows, while COUNT(column) counts only non-NULL values. SUM, AVG, MIN, and MAX ignore NULL inputs. When there are no values to summarise, PostgreSQL returns NULL for these value aggregates, while COUNT returns zero. Always understand the data before turning missing information into zero.

## Key Terminology

| Term | Meaning |
|---|---|
| Aggregate function | A function that summarises values from multiple rows |
| COUNT(*) | Counts all input rows |
| COUNT(expression) | Counts rows where the expression is not NULL |
| SUM | Adds non-NULL numeric values |
| AVG | Calculates the average of non-NULL values |
| MIN | Returns the smallest non-NULL value |
| MAX | Returns the largest non-NULL value |
| DISTINCT | Considers different values only, for the operation where it is used |
| NULL | A missing or unknown value |
| COALESCE | Returns the first argument that is not NULL |

## Further Reading

- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: Aggregate Expressions](https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-AGGREGATES)
- [SQLBolt: Aggregate Functions](https://sqlbolt.com/lesson/select_queries_with_aggregates)
