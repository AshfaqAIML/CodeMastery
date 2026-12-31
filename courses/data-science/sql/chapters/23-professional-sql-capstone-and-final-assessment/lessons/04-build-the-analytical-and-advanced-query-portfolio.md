---
lesson_id: SQL-CH23-L04
chapter_id: SQL-CH23
course_id: SQL
title: "Build the Analytical and Advanced Query Portfolio"
status: completed
difficulty: advanced
estimated_minutes: 200
order: 4
tags: [sql, postgresql, capstone, analytics, window-functions, cte, reporting, reconciliation]
---

# Build the Analytical and Advanced Query Portfolio

![The Northstar analytical portfolio turns defined business measures into report-ready results](../assets/15-northstar-analytics-portfolio.svg)

## Lesson purpose

The Northstar database now has a defined business model, a versioned schema, and a repeatable path for loading and checking source data. The next task is to answer business questions with SQL.

A query portfolio is not a collection of unrelated SELECT statements. It is a set of documented, reproducible queries that use agreed definitions, respect the grain of each table, handle time correctly, and produce results that a reviewer can explain. A manager should be able to see how a sales figure was calculated and which records were included.

This lesson builds that portfolio from the fictional Northstar sample batch. You will calculate store and product performance, customer activity, order values, payment activity, growth trends, rankings, and data-quality exceptions. You will also use common table expressions (CTEs), window functions, filtered aggregates, and grouping sets to turn the relational model into decision-ready information.

The sample batch has only one month of data and no repeat completed purchases by an identified customer. Some time-series and repeat-customer outputs therefore have limited or empty results. That is a property of the sample, not a reason to invent data or change the metric.

## Learning Objectives

By the end of this lesson, you should be able to:

- Translate stakeholder questions into precise measures and report grains.
- Build reusable order-level and product-level CTEs before joining different facts.
- Calculate completed-order merchandise sales, units, order counts, and average order value.
- Compare stores and products using ranking and percentage-of-total window functions.
- Build monthly trends, running totals, and period-over-period comparisons.
- Summarise customer activity without treating guest orders as identified customers.
- Calculate payment activity separately from merchandise sales.
- Reconcile payment and sales measures at a shared order grain.
- Use grouping sets for detail rows and subtotals.
- Document query assumptions, limitations, and performance considerations.

## Prerequisites

Complete Lessons 1–3. You should know the Northstar tables, their row grains, the INR-only rule, UTC reporting boundaries, the completed/cancelled order statuses, and the payment-event rules. The staging and sample-data workflow from Lesson 3 should be complete before attempting to run these reports.

## Start with a question and a measure

A business question is not yet a report definition. Consider the request:

> “Show me how each store performed last month.”

Before writing SQL, decide what “performed” means.

For this capstone, the store scorecard uses:
- **Completed orders:** the number of distinct orders with order_status = completed.
- **Units sold:** the sum of quantities from completed order lines.
- **Net merchandise sales:** the sum of each completed line's quantity multiplied by its historical selling price, less its line discount, with the line amount rounded to two decimal places.
- **Average order value (AOV):** net merchandise sales divided by completed-order count.

AOV is an order-level measure. It must not be calculated by averaging order-item rows, because an order with more product lines would then receive more weight. First calculate the value of each order, then average those order values.

The report grain must also be clear: one row per store and reporting month. A report at product grain, customer grain, or payment-event grain answers a different question and may require a different query.

![Facts at their own grains are aggregated before a report combines them](../assets/16-northstar-grain-safe-aggregation.svg)

### Create a report dictionary

A **report dictionary** is a small catalogue of metric definitions and their important rules. It stops two teams from using the same label for different calculations.

| Metric | Definition | Include | Exclude or special handling |
|---|---|---|---|
| Completed orders | Count of distinct completed order_id values | Completed orders in the UTC period | Cancelled orders |
| Units sold | Sum of quantity on lines belonging to completed orders | Historical order-line quantities | Cancelled-order lines |
| Net merchandise sales | Sum of rounded net line amounts | Completed order lines | Payment captures and refunds |
| Average order value | Net merchandise sales divided by completed orders | Completed orders at order grain | Do not average line values |
| Net payment activity | Successful captures less successful refunds and reversals | Successful payment events | Failed events contribute zero |
| Identified customer orders | Completed orders with a non-NULL customer reference | Customer-linked orders | Guest orders are reported separately |
| Repeat customer | Identified customer with at least two completed orders in the stated period | Completed customer-linked orders | Guest transactions cannot be assigned to a customer |

Use the same definitions in SQL, dashboard labels, and stakeholder notes. A query that returns a number without documenting the meaning is not a dependable business report.

## Prepare a safe analytical foundation

A **common table expression**, or CTE, is a named query block introduced with WITH. It lets you calculate a result in a readable stage, then refer to that stage in the query that follows.

For this project, a useful starting point is to calculate line totals at order grain:

~~~sql
WITH order_line_totals AS (
    SELECT
        order_id,
        SUM(quantity) AS total_units,
        SUM(
            ROUND(
                quantity * unit_price_at_sale - line_discount_amount,
                2
            )
        ) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
)
SELECT
    o.order_id,
    o.order_status,
    COALESCE(olt.total_units, 0) AS total_units,
    COALESCE(olt.net_merchandise_sales, 0) AS net_merchandise_sales
FROM northstar.sales_order AS o
LEFT JOIN order_line_totals AS olt
    ON olt.order_id = o.order_id
ORDER BY o.order_id;
~~~

The CTE produces at most one row per order. That is important. If an order has three item rows, the CTE reduces them to one order-level result before anything else is joined to it.

Use LEFT JOIN here because the query is also useful for finding orders without lines. A missing item total becomes zero in the display, but do not mistake that zero for a valid completed sale. Lesson 5 will test business exceptions such as completed orders without item rows.

## Build the store performance scorecard

The complete query portfolio is stored in [project/queries/northstar_analytics_portfolio.sql](../project/queries/northstar_analytics_portfolio.sql). Run the file after the destination schema has been created and the sample batch has been loaded. Each numbered section is an independent SELECT query.

The following example calculates monthly store KPIs at store grain:

~~~sql
WITH order_line_totals AS (
    SELECT
        order_id,
        SUM(quantity) AS total_units,
        SUM(ROUND(
            quantity * unit_price_at_sale - line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
),
completed_order_facts AS (
    SELECT
        o.order_id,
        o.store_id,
        o.created_at,
        COALESCE(olt.total_units, 0) AS total_units,
        COALESCE(olt.net_merchandise_sales, 0) AS net_merchandise_sales
    FROM northstar.sales_order AS o
    LEFT JOIN order_line_totals AS olt
        ON olt.order_id = o.order_id
    WHERE o.order_status = 'completed'
      AND o.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
      AND o.created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'
)
SELECT
    s.store_code,
    s.store_name,
    COUNT(*) AS completed_orders,
    SUM(cof.total_units) AS units_sold,
    SUM(cof.net_merchandise_sales) AS net_merchandise_sales,
    ROUND(
        SUM(cof.net_merchandise_sales) / NULLIF(COUNT(*), 0),
        2
    ) AS average_order_value
FROM completed_order_facts AS cof
JOIN northstar.store AS s
    ON s.store_id = cof.store_id
GROUP BY s.store_id, s.store_code, s.store_name
ORDER BY net_merchandise_sales DESC;
~~~

The date filter uses a **half-open interval**: the start is included and the next period's start is excluded. Both boundaries carry UTC offsets. A timestamp exactly at midnight on February 1 belongs to February, not January.

The result for the sample batch is:

| Store | Completed orders | Units | Net merchandise sales | AOV |
|---|---:|---:|---:|---:|
| ST-001 — Northstar Central | 2 | 10 | INR 359.00 | INR 179.50 |
| ST-002 — Northstar Riverside | 1 | 1 | INR 325.00 | INR 325.00 |
| **Total** | **3** | **11** | **INR 684.00** | **INR 228.00** |

The cancelled order is excluded from completed-order measures. The guest order is still a valid sale and contributes to the store's totals, even though it has no customer reference.

### Why the CTE is at order grain

A direct join between sales_order, sales_order_item, and payment_event can multiply facts. Imagine one order with three product lines and two payment events. Joining all three tables produces six combinations for that order. If the query then sums line values and payment amounts, each can be repeated.

The safe pattern is to aggregate each one-to-many child table to one row per order first. Only then join those order-level results to the order table or to each other.

![Independent child facts are rolled up before their order-level results meet](../assets/17-northstar-multi-fact-aggregation.svg)

## Compare stores and products

A store manager may ask for each store's share of total sales. A merchandising manager may ask which products lead within each category. These reports use similar sales facts but different groupings.

### Calculate each store's share

After the store totals have been calculated, a **window function** can compare each row with the whole result without collapsing the rows:

~~~sql
WITH store_sales AS (
    SELECT
        s.store_id,
        s.store_code,
        s.store_name,
        SUM(
            ROUND(
                i.quantity * i.unit_price_at_sale - i.line_discount_amount,
                2
            )
        ) AS net_merchandise_sales
    FROM northstar.store AS s
    JOIN northstar.sales_order AS o
        ON o.store_id = s.store_id
    JOIN northstar.sales_order_item AS i
        ON i.order_id = o.order_id
    WHERE o.order_status = 'completed'
    GROUP BY s.store_id, s.store_code, s.store_name
)
SELECT
    store_code,
    store_name,
    net_merchandise_sales,
    ROUND(
        100.0 * net_merchandise_sales
        / NULLIF(SUM(net_merchandise_sales) OVER (), 0),
        2
    ) AS sales_share_percent
FROM store_sales
ORDER BY net_merchandise_sales DESC;
~~~

SUM(net_merchandise_sales) OVER () calculates the total across the result while retaining one row per store. For the sample batch, Northstar Central contributes about 52.49% of net merchandise sales and Northstar Riverside about 47.51%.

The query intentionally reports stores with completed transactions. To include active stores with no completed sales, start from the store table and use a LEFT JOIN to a separately aggregated sales result, then COALESCE the missing total to zero.

### Rank products within their category

Ranking is useful when the business needs the leading products in each category. Aggregate to product grain first, then apply DENSE_RANK:

~~~sql
WITH product_sales AS (
    SELECT
        p.product_id,
        p.sku,
        p.product_name,
        p.category,
        SUM(i.quantity) AS units_sold,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.product AS p
    JOIN northstar.sales_order_item AS i
        ON i.product_id = p.product_id
    JOIN northstar.sales_order AS o
        ON o.order_id = i.order_id
    WHERE o.order_status = 'completed'
    GROUP BY p.product_id, p.sku, p.product_name, p.category
),
ranked_products AS (
    SELECT
        *,
        DENSE_RANK() OVER (
            PARTITION BY category
            ORDER BY net_merchandise_sales DESC
        ) AS category_sales_rank
    FROM product_sales
)
SELECT
    category,
    sku,
    product_name,
    units_sold,
    net_merchandise_sales,
    category_sales_rank
FROM ranked_products
WHERE category_sales_rank <= 3
ORDER BY category, category_sales_rank, sku;
~~~

PARTITION BY category starts a separate ranking inside each category. DENSE_RANK gives tied values the same rank and does not leave gaps after a tie. The sample contains three products, so the result shows all three. A larger dataset would make the top-three filter more useful.

![Product ranking uses category partitions and ordered sales values](../assets/18-northstar-product-ranking.svg)

A product ranking based on revenue answers a different question from a ranking based on units. State the ranking measure in the report title or subtitle. Do not label both simply “top products”.

## Analyse customer activity

Customer reporting requires a careful distinction between an identified customer and a guest purchase. The database stores a customer reference, not contact details. Guest orders have customer_id IS NULL; they should still count as sales but must not be assigned to an invented customer.

### Summarise identified customers

~~~sql
SELECT
    c.customer_reference,
    COUNT(*) AS completed_orders,
    MIN(o.created_at) AS first_completed_order_at,
    MAX(o.created_at) AS most_recent_completed_order_at,
    SUM(olt.net_merchandise_sales) AS lifetime_net_merchandise_sales
FROM northstar.customer AS c
JOIN northstar.sales_order AS o
    ON o.customer_id = c.customer_id
JOIN (
    SELECT
        order_id,
        SUM(ROUND(
            quantity * unit_price_at_sale - line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
) AS olt
    ON olt.order_id = o.order_id
WHERE o.order_status = 'completed'
GROUP BY c.customer_id, c.customer_reference
ORDER BY lifetime_net_merchandise_sales DESC;
~~~

This query includes only completed orders for identified customers. A separate operational report can show guest order counts and sales without trying to identify the people who placed them.

### Find repeat customers with a window function

A **repeat customer** is a customer reference with at least two completed orders in the reporting period or lifetime scope chosen by the analyst. Decide which scope is intended. The next query sequences each customer's completed orders:

~~~sql
WITH customer_order_sequence AS (
    SELECT
        c.customer_reference,
        o.order_id,
        o.created_at,
        ROW_NUMBER() OVER (
            PARTITION BY c.customer_id
            ORDER BY o.created_at, o.order_id
        ) AS completed_order_number,
        LAG(o.created_at) OVER (
            PARTITION BY c.customer_id
            ORDER BY o.created_at, o.order_id
        ) AS previous_order_at
    FROM northstar.customer AS c
    JOIN northstar.sales_order AS o
        ON o.customer_id = c.customer_id
    WHERE o.order_status = 'completed'
)
SELECT
    customer_reference,
    order_id,
    created_at,
    completed_order_number,
    ROUND(
        EXTRACT(EPOCH FROM (created_at - previous_order_at)) / 86400.0,
        2
    ) AS days_since_previous_order
FROM customer_order_sequence
ORDER BY customer_reference, completed_order_number;
~~~

ROW_NUMBER numbers each customer's orders. LAG retrieves the preceding order timestamp within that customer's partition. The first order has no previous timestamp, so the elapsed-days result is NULL.

The sample batch has one completed order for each identified customer. It therefore cannot demonstrate a second completed purchase. Add a second order for one customer in a separate practice batch to see a repeat sequence; do not count the cancelled order as a completed purchase.

![Customer order history is sequenced within each customer partition](../assets/19-northstar-customer-journey.svg)

## Build a time-series view

A time series arranges measures by time. For Northstar, use UTC to define the reporting day and month. timestamptz stores an absolute instant; the expression created_at AT TIME ZONE 'UTC' converts that instant to a UTC timestamp for calendar grouping.

The portfolio includes a monthly query that calculates:
- monthly merchandise sales;
- previous month's sales with LAG;
- month-over-month difference and percentage;
- cumulative sales with a running SUM.

A running total uses an explicit window frame. For a month sequence:

~~~sql
SUM(monthly_sales) OVER (
    ORDER BY month_start
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
) AS cumulative_sales
~~~

LAG(monthly_sales) returns the previous row's value in the specified order. When there is no previous month, the result is NULL. The percentage change should use NULLIF(previous_month_sales, 0) so a zero denominator does not cause a division error.

The sample includes January only. Its previous-month and month-over-month values are therefore NULL. A production report that must display months with no sales should use a calendar table or generate_series to create a continuous month spine, then left join monthly aggregates to that spine. Otherwise, a month with no transaction rows disappears entirely and the LAG result refers to the previous month that has activity, which might not be the previous calendar month.

![Monthly facts feed period comparisons and a running cumulative result](../assets/20-northstar-time-series.svg)

## Keep payment activity separate

The payment-event table records attempts and financial events, not product lines. Each event amount is positive. Event type and outcome define its contribution:

| Event | Outcome | Contribution |
|---|---|---:|
| capture | succeeded | Add |
| refund | succeeded | Subtract |
| reversal | succeeded | Subtract |
| any event | failed | Zero |

A conditional aggregate can calculate the separate payment measures:

~~~sql
SELECT
    SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded'
          AND event_type = 'capture'
    ) AS successful_captures,
    SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded'
          AND event_type = 'refund'
    ) AS successful_refunds,
    SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded'
          AND event_type = 'reversal'
    ) AS successful_reversals,
    COUNT(*) FILTER (
        WHERE event_outcome = 'failed'
    ) AS failed_event_count
FROM northstar.payment_event;
~~~

The sample contains INR 709.00 of successful captures, INR 25.00 of successful refunds, no reversals, and one failed attempt. Net payment activity is INR 684.00:

~~~sql
SUM(
    CASE
        WHEN event_outcome = 'succeeded' AND event_type = 'capture'
            THEN event_amount
        WHEN event_outcome = 'succeeded' AND event_type IN ('refund', 'reversal')
            THEN -event_amount
        ELSE 0
    END
)
~~~

A failed capture is not money collected. It should be visible in an operational payment-attempt report but contribute zero to net payment activity.

### Reconcile payments to merchandise sales

Compare the two measures only after each has been aggregated to one row per order:

~~~sql
WITH merchandise_by_order AS (
    SELECT
        o.order_id,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order AS o
    JOIN northstar.sales_order_item AS i
        ON i.order_id = o.order_id
    WHERE o.order_status = 'completed'
    GROUP BY o.order_id
),
payments_by_order AS (
    SELECT
        order_id,
        SUM(
            CASE
                WHEN event_outcome = 'succeeded'
                     AND event_type = 'capture' THEN event_amount
                WHEN event_outcome = 'succeeded'
                     AND event_type IN ('refund', 'reversal') THEN -event_amount
                ELSE 0
            END
        ) AS net_payment_activity,
        COUNT(*) FILTER (
            WHERE event_outcome = 'failed'
        ) AS failed_payment_attempts
    FROM northstar.payment_event
    GROUP BY order_id
)
SELECT
    o.source_order_ref,
    COALESCE(m.net_merchandise_sales, 0) AS net_merchandise_sales,
    COALESCE(p.net_payment_activity, 0) AS net_payment_activity,
    COALESCE(p.net_payment_activity, 0)
        - COALESCE(m.net_merchandise_sales, 0) AS payment_minus_sales,
    COALESCE(p.failed_payment_attempts, 0) AS failed_payment_attempts
FROM northstar.sales_order AS o
LEFT JOIN merchandise_by_order AS m
    ON m.order_id = o.order_id
LEFT JOIN payments_by_order AS p
    ON p.order_id = o.order_id
WHERE o.order_status = 'completed'
ORDER BY o.source_order_ref;
~~~

For the sample's three completed orders, payment activity and net merchandise sales match at order level. That is the expected teaching result, not a universal rule for every payment system. Real payment timing, fees, tips, deposits, partial captures, chargebacks, and settlement differences may require a more detailed reconciliation model.

![Payment events and merchandise facts reconcile only after independent order-level aggregation](../assets/21-northstar-payment-reconciliation.svg)

A difference is an investigation signal, not automatic proof of fraud or an accounting error. Define acceptable timing and business exceptions with the finance stakeholder before turning a difference into an alert.

## Use grouping sets for detail and subtotals

Sometimes a manager wants product sales by store and category, a category subtotal across stores, and a grand total in one result. GROUPING SETS can calculate several grouping levels in one query:

~~~sql
SELECT
    CASE
        WHEN GROUPING(s.store_name) = 1 THEN 'ALL STORES'
        ELSE s.store_name
    END AS store_group,
    CASE
        WHEN GROUPING(p.category) = 1 THEN 'ALL CATEGORIES'
        ELSE p.category
    END AS category_group,
    SUM(ROUND(
        i.quantity * i.unit_price_at_sale - i.line_discount_amount,
        2
    )) AS net_merchandise_sales
FROM northstar.sales_order AS o
JOIN northstar.store AS s
    ON s.store_id = o.store_id
JOIN northstar.sales_order_item AS i
    ON i.order_id = o.order_id
JOIN northstar.product AS p
    ON p.product_id = i.product_id
WHERE o.order_status = 'completed'
GROUP BY GROUPING SETS (
    (s.store_name, p.category),
    (p.category),
    ()
)
ORDER BY GROUPING(s.store_name), store_group, category_group;
~~~

The GROUPING function distinguishes a subtotal-generated NULL from an actual NULL value in the source. The query deliberately includes store/category detail rows, category subtotals across all stores, and a grand total. The detailed rows plus subtotal rows are different aggregation levels; do not sum the entire output again as if every row represented a separate sale.

## Package, review, and run the portfolio

The companion file project/queries/northstar_analytics_portfolio.sql contains fourteen independent, numbered queries:
1. completed-order store scorecard;
2. product and category performance;
3. store share of total merchandise sales;
4. daily store sales trend;
5. identified-customer activity;
6. customer order sequence and recency;
7. order-value distribution and average order value;
8. payment-event summary;
9. order-level merchandise/payment reconciliation;
10. top products within each category;
11. monthly growth and running total;
12. detail, subtotal, and grand total with grouping sets;
13. completed orders without item rows;
14. a representative query-plan inspection.

The query portfolio README gives the execution order, expected sample totals, report definitions, and interpretation notes.

Run the file only after the Northstar destination migrations and the Lesson 3 loading workflow have populated the destination tables. The portfolio contains read-only SELECT statements plus an EXPLAIN ANALYZE SELECT; it does not create or modify project data.

### Review the result before sharing it

For every query, ask:
- Is the output grain stated?
- Is each measure defined in the report dictionary?
- Are cancelled orders and failed payment events handled correctly?
- Are UTC boundaries explicit?
- Are NULL and guest-customer cases deliberate?
- Are child tables aggregated before they are joined to another one-to-many child?
- Does the query return a useful result when a store or month has no activity?
- Can a stakeholder understand the column names without reading the SQL?

Save a short result note with the query run date, batch identifier, database version, and any data exceptions. Do not paste credentials or customer information into the evidence pack.

## Performance: measure before tuning

A readable query is easier to review, but readability alone does not guarantee fast execution. The schema already includes indexes for common order, product, and payment access paths. Whether a query uses an index depends on row counts, data distribution, predicates, join order, statistics, and the query planner's estimates.

Use EXPLAIN to inspect the planned operations. Use EXPLAIN (ANALYZE, BUFFERS) in a controlled environment when you want actual execution timing and buffer information:

~~~sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT
    order_id,
    created_at,
    store_id
FROM northstar.sales_order
WHERE store_id = 1
  AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00';
~~~

EXPLAIN ANALYZE executes the statement. It is generally safe for a SELECT, but it should not be casually applied to data-changing statements. Use representative data and a repeatable environment. A tiny sample dataset is useful for learning query logic but is not enough to justify a production index or a performance guarantee.

## Practical lab: deliver the Northstar query portfolio

### Task A — Confirm the reporting contract

Write a one-page dictionary for completed orders, units sold, net merchandise sales, AOV, payment activity, and repeat customers. State the row grain and UTC date boundaries for every report.

### Task B — Run the first scorecards

Run queries Q01–Q03 in the portfolio file. Check the store totals against INR 684.00 overall and verify that the store shares add to approximately 100% (allowing for rounding).

### Task C — Analyse product and customer activity

Run product ranking and customer sequencing. Explain why the sample shows no repeat completed customer. Add a separate practice order for an existing customer and repeat the analysis in a test database.

### Task D — Reconcile the payment ledger

Run the payment summary and order-level reconciliation. Verify that the failed INR 100.00 capture attempt contributes zero and that the successful INR 25.00 refund reduces payment activity.

### Task E — Build the time series

Run the monthly trend query. Explain why January has no month-over-month comparison. Add a second month of practice records, then verify the previous-month and cumulative calculations.

### Task F — Review query plans

Choose two queries and inspect their plans. Record estimated rows, actual rows where available, scan and join types, execution environment, and whether the plan gives you a reason to change an index. Do not add an index merely because a table has a foreign key.

### Task G — Publish a query catalogue

For each portfolio query, record its business question, grain, main measure, filters, owner/stakeholder, and a small expected-result check. Keep this catalogue for Lesson 5's review and presentation pack.

## Common mistakes

- **Summing order totals after joining to payment events:** child rows multiply; aggregate each fact to order grain first.
- **Calculating AOV from item rows:** calculate one value per order before taking the average.
- **Including cancelled orders in merchandise sales:** use the documented completed status.
- **Treating failed payment attempts as money collected:** failed events contribute zero.
- **Treating a refund as a negative source amount:** source event amounts are positive; event type determines direction.
- **Calling guest orders customer purchases:** report guest activity separately.
- **Using the server's local time zone implicitly:** define UTC reporting boundaries and calendar grouping.
- **Treating missing months as zero without a calendar spine:** a missing row is not a zero-valued month.
- **Summing detail and subtotal rows together:** grouping sets intentionally return multiple aggregation levels.
- **Tuning from a tiny sample:** inspect representative plans and tune only when representative evidence supports a change.

## Knowledge check

**1. Why does the store scorecard aggregate item rows before calculating AOV?**

Because AOV is defined at order grain. Averaging line values would give orders with more lines extra weight.

**2. What does SUM(value) OVER () do differently from SUM(value) with GROUP BY?**

The window function calculates a total over the result while retaining each input row. GROUP BY would collapse the rows into groups.

**3. Why are order lines and payment events aggregated separately before reconciliation?**

They are independent one-to-many facts. Joining raw rows can multiply both merchandise and payment amounts.

**4. Why does the first order in a customer's sequence have NULL for days since the previous order?**

There is no previous order in that customer's partition, so LAG returns NULL.

**5. Why does January have no month-over-month percentage in the sample?**

The dataset has no earlier monthly row. A missing prior period should remain NULL, not be treated as zero without an explicit rule.

**6. What does DENSE_RANK do when two products have the same measure?**

It assigns the same rank to ties and does not leave a gap in the next rank.

**7. Why is a grouping-set subtotal not another independent sale?**

It is a summary of detail rows at a higher aggregation level. Adding detail and subtotal rows together double counts the same activity.

**8. What evidence should support an index change?**

Representative query plans, realistic row counts and data distribution, actual workload, and measured improvement weighed against storage and write overhead.

## Lesson takeaways

- Translate each business question into a documented measure and output grain.
- Aggregate order lines to order grain before calculating AOV or combining them with payment facts.
- Use CTEs to make analytical pipelines readable and window functions to compare rows without collapsing them.
- Rank products within categories and sequence customer orders within customer partitions.
- Use UTC month boundaries and explicit time-series logic.
- Keep merchandise sales and payment activity separate until each is aggregated to a common grain.
- Use grouping sets carefully and label subtotal rows.
- Inspect query plans and tune only when representative evidence supports a change.
- Preserve the query definitions and expected checks as a reviewable portfolio.

## Key terminology

| Term | Meaning |
|---|---|
| Measure | A numeric value that answers a business question |
| Grain | What one output row represents |
| Query portfolio | A documented set of queries that answer agreed questions |
| Common table expression (CTE) | A named query block created with WITH |
| Window function | A function that calculates across related rows while retaining row-level output |
| Partition | The group of rows a window function processes together |
| Running total | A cumulative sum over an ordered sequence |
| Average order value (AOV) | Merchandise value divided by the number of completed orders |
| Calendar spine | A continuous set of reporting dates or periods, including periods with no activity |
| Grouping sets | A way to calculate multiple grouping levels in one query |
| Query plan | The database's chosen sequence of operations for executing a query |

## Further reading

- [PostgreSQL window functions](https://www.postgresql.org/docs/current/tutorial-window.html) — window syntax and row-wise analytics.
- [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) — aggregate expressions and filtered aggregates.
- [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html) — CTEs, grouping sets, and query clauses.
- [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html) — query-plan inspection and execution analysis.
