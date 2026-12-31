-- Northstar Retail capstone — analytical query portfolio.
-- PostgreSQL; read-only SELECT statements.
-- Run after applying the Northstar migrations and loading the Lesson 3 sample data.
-- All report periods use UTC. Monetary values are INR.
-- Each numbered query is independent and can be run on its own.

-- Q01. Store scorecard: completed orders, units, net sales, and AOV.
WITH line_totals AS (
    SELECT
        order_id,
        SUM(quantity) AS units_sold,
        SUM(ROUND(
            quantity * unit_price_at_sale - line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
),
order_facts AS (
    SELECT
        o.order_id,
        o.store_id,
        COALESCE(lt.units_sold, 0) AS units_sold,
        COALESCE(lt.net_merchandise_sales, 0) AS net_merchandise_sales
    FROM northstar.sales_order AS o
    LEFT JOIN line_totals AS lt USING (order_id)
    WHERE o.order_status = 'completed'
      AND o.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
      AND o.created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'
)
SELECT
    s.store_code,
    s.store_name,
    COUNT(*) AS completed_orders,
    SUM(f.units_sold) AS units_sold,
    SUM(f.net_merchandise_sales) AS net_merchandise_sales,
    ROUND(SUM(f.net_merchandise_sales) / NULLIF(COUNT(*), 0), 2) AS average_order_value
FROM order_facts AS f
JOIN northstar.store AS s USING (store_id)
GROUP BY s.store_id, s.store_code, s.store_name
ORDER BY net_merchandise_sales DESC;

-- Q02. Product and category performance.
SELECT
    p.category,
    p.sku,
    p.product_name,
    SUM(i.quantity) AS units_sold,
    COUNT(DISTINCT o.order_id) AS completed_orders,
    SUM(ROUND(
        i.quantity * i.unit_price_at_sale - i.line_discount_amount,
        2
    )) AS net_merchandise_sales
FROM northstar.product AS p
JOIN northstar.sales_order_item AS i USING (product_id)
JOIN northstar.sales_order AS o USING (order_id)
WHERE o.order_status = 'completed'
  AND o.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND o.created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'
GROUP BY p.product_id, p.category, p.sku, p.product_name
ORDER BY p.category, net_merchandise_sales DESC, p.sku;

-- Q03. Store share of completed net merchandise sales.
WITH store_sales AS (
    SELECT
        s.store_id,
        s.store_code,
        s.store_name,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.store AS s
    JOIN northstar.sales_order AS o USING (store_id)
    JOIN northstar.sales_order_item AS i USING (order_id)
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

-- Q04. Daily store trend with prior active day and running total.
WITH daily_sales AS (
    SELECT
        s.store_id,
        s.store_code,
        (o.created_at AT TIME ZONE 'UTC')::date AS utc_sale_date,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.store AS s
    JOIN northstar.sales_order AS o USING (store_id)
    JOIN northstar.sales_order_item AS i USING (order_id)
    WHERE o.order_status = 'completed'
    GROUP BY s.store_id, s.store_code,
             (o.created_at AT TIME ZONE 'UTC')::date
)
SELECT
    store_code,
    utc_sale_date,
    net_merchandise_sales,
    LAG(net_merchandise_sales) OVER (
        PARTITION BY store_id ORDER BY utc_sale_date
    ) AS previous_active_day_sales,
    SUM(net_merchandise_sales) OVER (
        PARTITION BY store_id
        ORDER BY utc_sale_date
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS running_sales
FROM daily_sales
ORDER BY store_code, utc_sale_date;

-- Q05. Identified-customer activity. Guest orders are not assigned to a customer.
WITH order_values AS (
    SELECT
        order_id,
        SUM(ROUND(
            quantity * unit_price_at_sale - line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
)
SELECT
    c.customer_reference,
    COUNT(*) AS completed_orders,
    MIN(o.created_at) AS first_completed_order_at,
    MAX(o.created_at) AS latest_completed_order_at,
    SUM(COALESCE(v.net_merchandise_sales, 0)) AS net_merchandise_sales
FROM northstar.customer AS c
JOIN northstar.sales_order AS o USING (customer_id)
LEFT JOIN order_values AS v USING (order_id)
WHERE o.order_status = 'completed'
GROUP BY c.customer_id, c.customer_reference
ORDER BY net_merchandise_sales DESC;

-- Q06. Customer order sequence and time since previous completed order.
SELECT
    c.customer_reference,
    o.source_order_ref,
    o.created_at,
    ROW_NUMBER() OVER (
        PARTITION BY c.customer_id
        ORDER BY o.created_at, o.order_id
    ) AS completed_order_number,
    LAG(o.created_at) OVER (
        PARTITION BY c.customer_id
        ORDER BY o.created_at, o.order_id
    ) AS previous_order_at,
    ROUND(
        EXTRACT(EPOCH FROM (
            o.created_at - LAG(o.created_at) OVER (
                PARTITION BY c.customer_id
                ORDER BY o.created_at, o.order_id
            )
        )) / 86400.0,
        2
    ) AS days_since_previous_order
FROM northstar.customer AS c
JOIN northstar.sales_order AS o USING (customer_id)
WHERE o.order_status = 'completed'
ORDER BY c.customer_reference, completed_order_number;

-- Q07. Order-value distribution and average order value at order grain.
WITH order_values AS (
    SELECT
        o.order_id,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS order_net_sales
    FROM northstar.sales_order AS o
    JOIN northstar.sales_order_item AS i USING (order_id)
    WHERE o.order_status = 'completed'
    GROUP BY o.order_id
)
SELECT
    COUNT(*) AS completed_orders_with_lines,
    SUM(order_net_sales) AS total_net_merchandise_sales,
    ROUND(AVG(order_net_sales), 2) AS average_order_value,
    MIN(order_net_sales) AS smallest_order_value,
    MAX(order_net_sales) AS largest_order_value,
    percentile_disc(0.5) WITHIN GROUP (ORDER BY order_net_sales) AS median_order_value
FROM order_values;

-- Q08. Payment-event summary. Failed events are counted but contribute zero.
SELECT
    COALESCE(SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded' AND event_type = 'capture'
    ), 0) AS successful_captures,
    COALESCE(SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded' AND event_type = 'refund'
    ), 0) AS successful_refunds,
    COALESCE(SUM(event_amount) FILTER (
        WHERE event_outcome = 'succeeded' AND event_type = 'reversal'
    ), 0) AS successful_reversals,
    COUNT(*) FILTER (
        WHERE event_outcome = 'failed'
    ) AS failed_event_count,
    COALESCE(SUM(CASE
        WHEN event_outcome = 'succeeded' AND event_type = 'capture'
            THEN event_amount
        WHEN event_outcome = 'succeeded' AND event_type IN ('refund', 'reversal')
            THEN -event_amount
        ELSE 0
    END), 0) AS net_payment_activity
FROM northstar.payment_event;

-- Q09. Compare sales and payment activity after each is aggregated by order.
WITH merchandise_by_order AS (
    SELECT
        o.order_id,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order AS o
    JOIN northstar.sales_order_item AS i USING (order_id)
    WHERE o.order_status = 'completed'
    GROUP BY o.order_id
),
payments_by_order AS (
    SELECT
        order_id,
        SUM(CASE
            WHEN event_outcome = 'succeeded' AND event_type = 'capture'
                THEN event_amount
            WHEN event_outcome = 'succeeded'
                 AND event_type IN ('refund', 'reversal')
                THEN -event_amount
            ELSE 0
        END) AS net_payment_activity,
        COUNT(*) FILTER (WHERE event_outcome = 'failed') AS failed_attempts
    FROM northstar.payment_event
    GROUP BY order_id
)
SELECT
    o.source_order_ref,
    COALESCE(m.net_merchandise_sales, 0) AS net_merchandise_sales,
    COALESCE(p.net_payment_activity, 0) AS net_payment_activity,
    COALESCE(p.net_payment_activity, 0)
        - COALESCE(m.net_merchandise_sales, 0) AS payment_minus_sales,
    COALESCE(p.failed_attempts, 0) AS failed_attempts
FROM northstar.sales_order AS o
LEFT JOIN merchandise_by_order AS m USING (order_id)
LEFT JOIN payments_by_order AS p USING (order_id)
WHERE o.order_status = 'completed'
ORDER BY o.source_order_ref;

-- Q10. Top three products within each category by net merchandise sales.
WITH product_sales AS (
    SELECT
        p.product_id,
        p.category,
        p.sku,
        p.product_name,
        SUM(i.quantity) AS units_sold,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.product AS p
    JOIN northstar.sales_order_item AS i USING (product_id)
    JOIN northstar.sales_order AS o USING (order_id)
    WHERE o.order_status = 'completed'
    GROUP BY p.product_id, p.category, p.sku, p.product_name
),
ranked AS (
    SELECT
        *,
        DENSE_RANK() OVER (
            PARTITION BY category
            ORDER BY net_merchandise_sales DESC
        ) AS category_rank
    FROM product_sales
)
SELECT
    category,
    sku,
    product_name,
    units_sold,
    net_merchandise_sales,
    category_rank
FROM ranked
WHERE category_rank <= 3
ORDER BY category, category_rank, sku;

-- Q11. Monthly sales with month-over-month change and cumulative sales.
WITH monthly_sales AS (
    SELECT
        date_trunc('month', o.created_at AT TIME ZONE 'UTC')::date AS month_start,
        SUM(ROUND(
            i.quantity * i.unit_price_at_sale - i.line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order AS o
    JOIN northstar.sales_order_item AS i USING (order_id)
    WHERE o.order_status = 'completed'
    GROUP BY date_trunc('month', o.created_at AT TIME ZONE 'UTC')::date
),
comparisons AS (
    SELECT
        month_start,
        net_merchandise_sales,
        LAG(net_merchandise_sales) OVER (ORDER BY month_start) AS prior_month_sales,
        SUM(net_merchandise_sales) OVER (
            ORDER BY month_start
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS cumulative_sales
    FROM monthly_sales
)
SELECT
    month_start,
    net_merchandise_sales,
    prior_month_sales,
    net_merchandise_sales - prior_month_sales AS month_over_month_change,
    ROUND(
        100.0 * (net_merchandise_sales - prior_month_sales)
        / NULLIF(prior_month_sales, 0),
        2
    ) AS month_over_month_percent,
    cumulative_sales
FROM comparisons
ORDER BY month_start;

-- Q12. Store/category detail, category subtotal, and grand total.
SELECT
    CASE WHEN GROUPING(s.store_name) = 1
         THEN 'ALL STORES' ELSE s.store_name END AS store_group,
    CASE WHEN GROUPING(p.category) = 1
         THEN 'ALL CATEGORIES' ELSE p.category END AS category_group,
    SUM(ROUND(
        i.quantity * i.unit_price_at_sale - i.line_discount_amount,
        2
    )) AS net_merchandise_sales
FROM northstar.sales_order AS o
JOIN northstar.store AS s USING (store_id)
JOIN northstar.sales_order_item AS i USING (order_id)
JOIN northstar.product AS p USING (product_id)
WHERE o.order_status = 'completed'
GROUP BY GROUPING SETS (
    (s.store_name, p.category),
    (p.category),
    ()
)
ORDER BY GROUPING(s.store_name), store_group, category_group;

-- Q13. Data-quality exception: completed orders without item rows.
SELECT
    o.order_id,
    o.source_system,
    o.source_order_ref,
    o.created_at
FROM northstar.sales_order AS o
WHERE o.order_status = 'completed'
  AND NOT EXISTS (
      SELECT 1
      FROM northstar.sales_order_item AS i
      WHERE i.order_id = o.order_id
  )
ORDER BY o.created_at, o.order_id;

-- Q14. Query-plan example. EXPLAIN ANALYZE executes the SELECT.
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, created_at, store_id
FROM northstar.sales_order
WHERE store_id = (
      SELECT store_id FROM northstar.store WHERE store_code = 'ST-001'
  )
  AND created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00';
