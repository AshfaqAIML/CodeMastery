---
lesson_id: SQL-CH11-L02
title: "Answer the Real Questions"
chapter_id: SQL-CH11
course_id: SQL
status: completed
difficulty: "intermediate"
estimated_minutes: 100
order: 2
tags: "sql,postgresql,capstone,cte,window-functions,validation,analytics"
---

# Answer the Real Questions

## Why This Lesson Matters

In the previous lesson, you chose a dataset, identified its grain, and loaded it into a typed PostgreSQL table. The next step is to turn questions into queries that can be checked. A query that returns a number is not automatically a trustworthy answer. You must know what the number counts, which rows were included, and whether another check supports it.

A **defensible query** is a query whose purpose, rules, and result can be explained and independently checked. Think of it like a receipt: the total is useful because the items and arithmetic can be inspected. A number without its definition and supporting records is only a claim.

This lesson builds a ten-query portfolio from the UCI Online Retail data. The queries are complete examples, but you must run them against your own imported copy and document the results you actually obtain. No result values are assumed in this manuscript.

## Learning Objectives

By the end of this lesson, you should be able to:

- Translate a business question into a defined SQL measure and result grain.
- Create a reusable view for a documented subset of transaction rows.
- Use filters, aggregates, CTEs, joins, and window functions in a single analysis.
- Distinguish invoice counts, product-line counts, unit counts, and customer counts.
- Check query results through totals, subsets, and independent calculations.
- Document ten queries with assumptions, results, interpretation, and limitations.
- Explain why a correct query can still answer the wrong business question.

## Prerequisites

You should have completed Lesson 1 and created sql_capstone.retail_lines. You should understand SELECT, joins, GROUP BY, HAVING, CTEs, date functions, aggregate functions, window functions, and the difference between a row and a group.

## Agree on the Analysis Rules First

A **metric definition** states exactly how a measure is calculated. It is like agreeing on the rules of a game before keeping score. Two people can count correctly and still disagree if one counts cancelled invoices and the other does not.

For this project, use these definitions:

| Measure | Definition used in this lesson |
|---|---|
| Source row | One imported product line, identified by source_row_id |
| Invoice identifier | The invoice number recorded by the source |
| Cancellation identifier | An invoice number beginning with C |
| Positive sales line | Invoice number does not begin with C, quantity is greater than zero, and unit price is greater than zero |
| Positive line value | Quantity multiplied by unit price for a positive sales line |
| Customer | A non-null CustomerID |
| Repeat customer | A known customer with at least two distinct non-cancelled invoice identifiers |
| Reporting currency | Pounds sterling, as recorded by the source |
| Time basis | The invoice timestamp stored in the imported source; the source does not provide a separate timezone field |

These definitions are choices for this learning analysis. Positive line value is not audited cash collected, net revenue, or profit. The source does not provide payment settlement, shipping charges, taxes, product costs, or margin. State that limitation whenever you present the results.

Do not treat a row's quantity as the number of orders. One invoice can contain multiple product lines and multiple units. Do not treat COUNT(*) as a customer count. Use the measure that matches the question.

## Create a Reusable Positive-Sales View

A **view** is a named query stored in the database. It is like saving a consistent filter so that several reports use the same rule.

~~~sql
CREATE OR REPLACE VIEW sql_capstone.valid_sales_lines AS
SELECT
    source_row_id,
    invoice_no,
    stock_code,
    description,
    quantity,
    invoice_at,
    unit_price,
    customer_id,
    country,
    quantity * unit_price AS line_value
FROM sql_capstone.retail_lines
WHERE invoice_no NOT ILIKE 'C%'
  AND quantity > 0
  AND unit_price > 0
  AND invoice_at IS NOT NULL;
~~~

This view contains the positive sales lines defined above. It does not remove the original rows from retail_lines. Cancellations and other unusual records remain available for a separate diagnostic query.

The view is not a promise that each included row represents money received. It is a reusable, clearly named rule for this exercise.

## Query Portfolio: Ten Questions

Keep each query in its own SQL file in the project repository. Use a short file name such as 01-data-coverage.sql. Add a comment above the query that states its question and metric definition.

### Query 1: What does the loaded dataset cover?

**Question:** How many product-line rows and invoice identifiers are present, and what period do the timestamps cover?

~~~sql
SELECT
    COUNT(*) AS source_line_rows,
    COUNT(DISTINCT invoice_no) AS invoice_identifiers,
    COUNT(DISTINCT customer_id) AS known_customer_identifiers,
    MIN(invoice_at) AS first_invoice_timestamp,
    MAX(invoice_at) AS last_invoice_timestamp,
    COUNT(*) FILTER (
        WHERE invoice_no ILIKE 'C%'
    ) AS cancellation_marked_lines
FROM sql_capstone.retail_lines;
~~~

This is a coverage profile, not a sales result. The row count is at product-line grain. The invoice count is a distinct identifier count. The cancellation-marked line count is a line count, not a count of cancellation invoices.

**Check:** Compare the timestamp range with the source page's stated coverage. If your imported range is unexpectedly narrow, inspect the CSV export, date parsing, and excluded records before continuing.

### Query 2: Which fields need quality attention?

**Question:** How many rows have missing customer identifiers, descriptions, or non-positive quantities and prices?

~~~sql
SELECT
    COUNT(*) AS total_lines,
    COUNT(*) FILTER (
        WHERE customer_id IS NULL
    ) AS missing_customer_ids,
    COUNT(*) FILTER (
        WHERE description IS NULL
    ) AS missing_descriptions,
    COUNT(*) FILTER (
        WHERE quantity <= 0
    ) AS non_positive_quantity_lines,
    COUNT(*) FILTER (
        WHERE unit_price <= 0
    ) AS non_positive_price_lines,
    COUNT(*) FILTER (
        WHERE invoice_no ILIKE 'C%'
    ) AS cancellation_marked_lines
FROM sql_capstone.retail_lines;
~~~

These are overlapping categories. One row could have more than one issue, so do not add the category counts and expect them to equal total_lines.

**Check:** Run a sample query for the rows that need attention. A count tells you how many; a sample helps you understand why.

~~~sql
SELECT
    source_row_id,
    invoice_no,
    stock_code,
    quantity,
    unit_price,
    customer_id
FROM sql_capstone.retail_lines
WHERE customer_id IS NULL
   OR quantity <= 0
   OR unit_price <= 0
   OR invoice_no ILIKE 'C%'
ORDER BY source_row_id
LIMIT 30;
~~~

### Query 3: How does positive line value change by month?

**Question:** For each month, how many invoices, units, and pounds of positive line value were recorded?

~~~sql
SELECT
    DATE_TRUNC('month', invoice_at)::date AS sales_month,
    COUNT(DISTINCT invoice_no) AS invoice_count,
    SUM(quantity) AS units,
    ROUND(SUM(line_value), 2) AS positive_line_value_gbp
FROM sql_capstone.valid_sales_lines
GROUP BY DATE_TRUNC('month', invoice_at)::date
ORDER BY sales_month;
~~~

The unit is important: line value is quantity multiplied by unit price. It is not profit and it should not be labelled as money collected. The result has one row per calendar month.

**Check:** The sum of the monthly positive line values should equal the overall positive line value calculated from the same view, subject only to rounding for display.

### Query 4: Which countries have the largest positive line value?

**Question:** Which countries account for the largest positive line value, and how many known customers and invoices are associated with those lines?

~~~sql
SELECT
    country,
    COUNT(DISTINCT invoice_no) AS invoice_count,
    COUNT(DISTINCT customer_id) AS known_customer_count,
    SUM(quantity) AS units,
    ROUND(SUM(line_value), 2) AS positive_line_value_gbp
FROM sql_capstone.valid_sales_lines
WHERE country IS NOT NULL
GROUP BY country
ORDER BY positive_line_value_gbp DESC
LIMIT 10;
~~~

A country total is not a population-normalised comparison. It reflects the records in this retailer's dataset. A country with more orders can have a larger total even if its typical invoice is smaller.

**Check:** Remove the LIMIT and calculate the full country total. Its sum should reconcile with the overall positive line value for rows with a non-null country. If the values do not reconcile, investigate the filter or grouping.

### Query 5: Which products lead by positive line value?

**Question:** Which product codes contribute the most positive line value?

~~~sql
WITH product_totals AS (
    SELECT
        stock_code,
        MAX(description) AS product_description,
        SUM(quantity) AS units,
        SUM(line_value) AS positive_line_value
    FROM sql_capstone.valid_sales_lines
    GROUP BY stock_code
),
ranked_products AS (
    SELECT
        stock_code,
        product_description,
        units,
        ROUND(positive_line_value, 2) AS positive_line_value_gbp,
        DENSE_RANK() OVER (
            ORDER BY positive_line_value DESC
        ) AS value_rank
    FROM product_totals
)
SELECT
    stock_code,
    product_description,
    units,
    positive_line_value_gbp,
    value_rank
FROM ranked_products
WHERE value_rank <= 10
ORDER BY value_rank, stock_code;
~~~

The query groups by product code rather than description because descriptions are labels and may vary in spelling or formatting. MAX(description) selects one label to display; it does not prove that the text was identical on every source row. If a product code has multiple descriptions, inspect those values rather than treating one as the official product name.

**Check:** Compare the top products by positive line value with the top products by units. A high-volume product is not necessarily the highest-value product.

### Query 6: What does a typical invoice look like?

**Question:** What is the average positive line value and average number of units per invoice?

~~~sql
WITH invoice_totals AS (
    SELECT
        invoice_no,
        SUM(line_value) AS invoice_positive_line_value,
        SUM(quantity) AS invoice_units,
        COUNT(*) AS invoice_line_count
    FROM sql_capstone.valid_sales_lines
    GROUP BY invoice_no
)
SELECT
    COUNT(*) AS invoice_count,
    ROUND(AVG(invoice_positive_line_value), 2) AS average_invoice_line_value_gbp,
    ROUND(AVG(invoice_units), 2) AS average_units_per_invoice,
    ROUND(AVG(invoice_line_count), 2) AS average_product_lines_per_invoice
FROM invoice_totals;
~~~

This query first creates one row per invoice in the CTE. The outer query then calculates averages over invoices, not product lines. That distinction prevents an invoice with many product lines from being counted as many invoices.

**Check:** Compare the invoice count here with the number of distinct invoice identifiers in the positive-sales view. They should agree because the CTE groups that view by invoice number.

### Query 7: What is the month-to-month movement?

**Question:** How did positive line value change compared with the previous month, and what was the three-month moving average?

~~~sql
WITH monthly_sales AS (
    SELECT
        DATE_TRUNC('month', invoice_at)::date AS sales_month,
        SUM(line_value) AS positive_line_value
    FROM sql_capstone.valid_sales_lines
    GROUP BY DATE_TRUNC('month', invoice_at)::date
),
trend AS (
    SELECT
        sales_month,
        positive_line_value,
        LAG(positive_line_value) OVER (
            ORDER BY sales_month
        ) AS previous_month_value,
        AVG(positive_line_value) OVER (
            ORDER BY sales_month
            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
        ) AS three_month_average
    FROM monthly_sales
)
SELECT
    sales_month,
    ROUND(positive_line_value, 2) AS positive_line_value_gbp,
    ROUND(previous_month_value, 2) AS previous_month_gbp,
    ROUND(
        positive_line_value - previous_month_value,
        2
    ) AS change_gbp,
    ROUND(three_month_average, 2) AS three_month_average_gbp
FROM trend
ORDER BY sales_month;
~~~

LAG compares a month with the previous row in the monthly result. The moving average uses the current month and up to two preceding monthly rows. If a month is completely absent from the data, the query does not automatically create a zero row for it. Decide whether the report needs a continuous calendar and build one if the business question requires it.

**Check:** The first month has no previous month in this result, so previous_month_gbp and change_gbp should be NULL. Do not replace that unknown comparison with zero.

### Query 8: How many cancellation identifiers and negative-quantity lines appear?

**Question:** How much cancellation and negative-quantity activity is visible in the source?

~~~sql
SELECT
    COUNT(DISTINCT invoice_no) FILTER (
        WHERE invoice_no ILIKE 'C%'
    ) AS cancellation_invoice_identifiers,
    COUNT(*) FILTER (
        WHERE quantity < 0
    ) AS negative_quantity_lines,
    ROUND(
        SUM(quantity * unit_price) FILTER (
            WHERE quantity < 0
        ),
        2
    ) AS negative_quantity_line_value_gbp,
    COUNT(*) FILTER (
        WHERE quantity = 0
    ) AS zero_quantity_lines
FROM sql_capstone.retail_lines;
~~~

The first measure counts distinct invoice identifiers beginning with C. The second counts rows with negative quantity. These groups may overlap. They are diagnostics, not components that should be added together into one cancellation total.

**Check:** Inspect some cancellation and negative-quantity rows with invoice number, product code, quantity, price, and date. Do not assume every negative quantity is represented by a cancellation invoice identifier.

### Query 9: What does a customer-level summary show?

**Question:** For customers with known identifiers, what are their last recorded invoice date, invoice frequency, and positive line value?

~~~sql
WITH analysis_cutoff AS (
    SELECT MAX(invoice_at)::date AS cutoff_date
    FROM sql_capstone.valid_sales_lines
),
customer_summary AS (
    SELECT
        customer_id,
        MAX(invoice_at)::date AS last_invoice_date,
        COUNT(DISTINCT invoice_no) AS invoice_count,
        SUM(line_value) AS positive_line_value
    FROM sql_capstone.valid_sales_lines
    WHERE customer_id IS NOT NULL
    GROUP BY customer_id
)
SELECT
    cs.customer_id,
    (ac.cutoff_date - cs.last_invoice_date) AS recency_days,
    cs.invoice_count AS frequency_invoices,
    ROUND(cs.positive_line_value, 2) AS positive_line_value_gbp
FROM customer_summary AS cs
CROSS JOIN analysis_cutoff AS ac
ORDER BY cs.positive_line_value DESC
LIMIT 20;
~~~

This resembles a simple recency, frequency, and monetary-value summary. Recency is measured against the latest date in the analysed dataset, not today's date. That is more honest for an old historical dataset. The value column is still positive line value, not profit or a confirmed lifetime value.

**Check:** The customer total should equal the sum of positive line values for the non-null customer rows in the view. Customers with missing identifiers are not represented in this customer-level output.

### Query 10: How do one-time and repeat customers compare?

**Question:** Among customers with a known ID, what share of customers has at least two distinct positive invoice identifiers?

~~~sql
WITH customer_orders AS (
    SELECT
        customer_id,
        COUNT(DISTINCT invoice_no) AS invoice_count,
        SUM(line_value) AS positive_line_value
    FROM sql_capstone.valid_sales_lines
    WHERE customer_id IS NOT NULL
    GROUP BY customer_id
),
customer_groups AS (
    SELECT
        CASE
            WHEN invoice_count >= 2 THEN 'Repeat customer'
            ELSE 'One-time customer'
        END AS customer_group,
        COUNT(*) AS customers,
        SUM(invoice_count) AS invoice_count,
        SUM(positive_line_value) AS positive_line_value
    FROM customer_orders
    GROUP BY
        CASE
            WHEN invoice_count >= 2 THEN 'Repeat customer'
            ELSE 'One-time customer'
        END
)
SELECT
    customer_group,
    customers,
    invoice_count,
    ROUND(positive_line_value, 2) AS positive_line_value_gbp,
    ROUND(
        100.0 * customers
        / NULLIF(SUM(customers) OVER (), 0),
        1
    ) AS share_of_known_customers_percent
FROM customer_groups
ORDER BY customer_group;
~~~

This defines repeat customer as at least two distinct positive invoice identifiers in the available dataset. A person who purchased before or after the dataset's coverage may appear as a one-time customer here. Missing customer identifiers are excluded. Therefore, this is a repeat-purchase summary within this dataset's time window, not a permanent label about a real person.

**Check:** The group customer counts should add up to the number of distinct non-null customer IDs in the positive-sales view.

## Validate the Portfolio, Not Just Each Query

Validation means checking whether the query result is consistent with the data and definitions. Think of weighing a parcel on two scales: if the measurements disagree, investigate before printing the shipping label.

Use a short checklist for every query:

1. Does the output have the expected grain? For example, one row per month or one row per country.
2. Does the filter match the written metric definition?
3. Are NULL values included or excluded deliberately?
4. Are cancellations and returns treated as the question requires?
5. Does the total reconcile with a second query over the same rows?
6. Do joins preserve or multiply the intended rows?
7. Are date boundaries and the reporting timezone stated?
8. Can a reader trace the result to a saved query file and source record?

For example, the sum of monthly line values from Query 3 should match the total from this independent check:

~~~sql
SELECT ROUND(SUM(line_value), 2) AS total_positive_line_value_gbp
FROM sql_capstone.valid_sales_lines;
~~~

The sum of country line values from Query 4 should reconcile with the same total only when you compare countries with the same non-null country filter. Reconciliation is meaningful only when the filters and grain match.

## Avoid Join Fan-Out

A **join fan-out** occurs when one row from one table matches several rows in another table, multiplying records in the result. It is like photocopying a receipt once for every matching delivery record and then adding every copy to the total.

The Online Retail table is already at invoice-product-line grain. If you later split it into invoice headers, products, and customer tables, verify each relationship before joining them. For example, joining one invoice to five product lines correctly creates five line rows. Joining those five lines to three payment attempts may create fifteen rows unless the relationship is handled at the correct grain.

Before adding a join, write down what one row in each table represents. Then compare row counts and totals before and after the join. Do not repair a fan-out by adding DISTINCT to every aggregate. DISTINCT can hide the error and discard legitimate repeated values.

## Build a Query Portfolio That Another Person Can Review

Save the ten queries under a stable structure such as:

~~~text
sql-capstone/
  README.md
  data/
    README.md
  sql/
    01-data-coverage.sql
    02-data-quality-profile.sql
    03-monthly-positive-line-value.sql
    04-country-comparison.sql
    05-top-products.sql
    06-invoice-profile.sql
    07-monthly-trend.sql
    08-cancellation-diagnostics.sql
    09-customer-summary.sql
    10-repeat-customer-summary.sql
  results/
    README.md
~~~

Do not put the full UCI workbook into the public repository unless you have reviewed the licence, repository size, and project policy. The source URL and citation are enough to identify it. Keep generated result files only when they help reproduce or review the analysis and do not expose personal information.

For every query, write down:

| Documentation field | What to record |
|---|---|
| Query ID | Stable number and file name |
| Business question | The question in plain language |
| Metric definition | Filters, numerator, denominator, unit, and date scope |
| Result grain | What one output row represents |
| SQL | The exact query that was run |
| Validation | The cross-check or reconciliation performed |
| Result | The values returned by your local run |
| Interpretation | What the result supports |
| Limitation | What it cannot prove |

Do not type a result into the report from memory. Export or copy it from the actual query run and keep the matching SQL file with it.

## Practical Exercise

Complete the ten-query portfolio:

1. Create the valid_sales_lines view exactly as defined above.
2. Save each of the ten queries in a separate SQL file.
3. Run every query against your imported dataset.
4. Record the actual output and result grain for each.
5. Validate the monthly, country, customer, and invoice totals with independent checks.
6. Inspect cancellation and negative-quantity rows separately.
7. Compare top products by units and positive line value.
8. Write down the metric definitions for positive line value and repeat customer.
9. Explain why the historical cutoff in Query 9 is not CURRENT_DATE.
10. Ask another learner to select one query and explain its filter, grain, and limitation without reading your notes.

### Answer Guidance

The view should contain only non-cancelled invoice identifiers with positive quantities and positive unit prices, as defined for this exercise. Each query should have an explicit business question and a predictable output grain. Use COUNT(DISTINCT invoice_no) for invoice identifiers, COUNT(DISTINCT customer_id) for known customers, and SUM(quantity) for units. Use a first-stage CTE when a calculation must happen at invoice or customer grain before it is averaged or grouped again. The actual numeric outputs depend on the imported file and must be copied from the learner's own database run.

Validation should compare values calculated over matching rows. A total that differs because one query excludes null countries and another includes them is not necessarily an error; the filters must be aligned first. A repeat-customer conclusion applies only to known IDs and the period covered by the dataset.

## Common Mistakes

| Mistake | Why it causes trouble | Better habit |
|---|---|---|
| Writing SQL before defining the measure | The output may answer a different question | State the metric and grain first |
| Counting rows as invoices | One invoice can have many product lines | Count distinct invoice identifiers |
| Counting NULL customer IDs as customers | COUNT(column) ignores NULL but the population is still unclear | Define known-customer coverage |
| Calling line value revenue or profit | Payment, shipping, taxes, and costs are absent | Use the exact measure name |
| Filtering cancellations out of every query | Cancellation behaviour becomes invisible | Analyse them separately when relevant |
| Averaging product-line totals to describe invoices | Invoices with more lines receive more weight | Aggregate to invoice grain first |
| Using DISTINCT to hide a duplicated join | A structural error remains hidden | Diagnose the relationship and grain |
| Using CURRENT_DATE for an old dataset's recency | The elapsed time includes years outside its observation window | Use the documented analysis cutoff |
| Reporting top 10 without defining the ranking measure | Top by units differs from top by value | Name the ranking metric |
| Copying expected numbers from a tutorial | Your import may differ or contain errors | Record results from your own execution |
| Treating correlation as a cause | SQL describes patterns, not automatic explanations | Use cautious language and identify missing evidence |

## Knowledge Check

1. What makes a query defensible?
2. What is a metric definition?
3. Why does the positive-sales view exclude cancellation identifiers?
4. What is the grain of Query 3?
5. Why does Query 6 aggregate to invoice grain before calculating averages?
6. What does LAG return in Query 7?
7. Why can cancellation invoice counts and negative-quantity line counts overlap?
8. Why does Query 9 use the dataset's maximum timestamp as a cutoff?
9. What is join fan-out?
10. Why should you not use DISTINCT as a general repair for unexpected totals?

### Check Your Understanding

1. Its purpose, filters, grain, rules, and result can be explained and independently checked.
2. A written definition of exactly how a measure is calculated.
3. The analysis rule defines those rows as cancellation identifiers, which should be inspected separately from positive sales lines.
4. One row per calendar month.
5. Otherwise invoices with many lines may influence the average as if they were several invoices.
6. The value from the previous row in the window's specified order.
7. A cancelled invoice can also contain negative-quantity rows; one counts invoice identifiers and the other counts product-line rows.
8. It measures recency within the observed historical dataset rather than against the present day.
9. A join multiplies rows because one row matches several records on the other side.
10. DISTINCT can hide an incorrect join and discard legitimate repeated values.

## Summary

A defensible analysis starts with clear metric definitions and a known result grain. The ten-query portfolio profiles the data, measures positive line value, compares countries and products, studies invoices and customers, and keeps cancellation diagnostics separate. CTEs and window functions make multi-stage questions easier to read, but every result still needs a matching validation check. Keep the SQL, definitions, actual outputs, interpretations, and limitations together so another person can reproduce and review the work.

## Key Terminology

| Term | Meaning |
|---|---|
| Defensible query | A query whose purpose, rules, and result can be explained and checked |
| Metric definition | Exact rules for calculating a measure |
| Result grain | What one output row represents |
| View | A named query stored in the database |
| CTE | A named query step scoped to one statement |
| Reconciliation | Comparing totals calculated through independent but equivalent paths |
| Join fan-out | Row multiplication caused by one-to-many or many-to-many matches |
| Positive sales line | A line meeting the stated non-cancelled, positive-quantity and positive-price rule |
| Positive line value | Quantity multiplied by unit price for included lines |
| Recency | Time since the last observed activity within a stated cutoff |
| Frequency | Number of qualifying events or invoices in a defined period |
| Moving average | Average over a moving group of ordered rows |
| Validation | Checks that a result follows the intended rules and agrees with supporting evidence |

## Further Reading

- [PostgreSQL Documentation: Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- [PostgreSQL Documentation: Window Functions](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL Documentation: Date/Time Functions](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Documentation: Views](https://www.postgresql.org/docs/current/sql-createview.html)
- [UCI Machine Learning Repository: Online Retail](https://archive.ics.uci.edu/dataset/352/online%2Bretail)
