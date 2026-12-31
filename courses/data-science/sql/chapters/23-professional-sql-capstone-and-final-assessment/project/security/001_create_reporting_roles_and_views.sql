-- Northstar Retail capstone — reporting security boundary.
-- One-time setup script. Apply after all five northstar migrations.
-- Run as a database administrator. The installer must be able to SET ROLE
-- northstar_report_owner after role creation (for example, by being a member
-- of that role or by using a trusted administrative session).
-- Do not store passwords in this file.

BEGIN;

CREATE ROLE northstar_report_owner NOLOGIN;
CREATE ROLE northstar_analyst NOLOGIN;

GRANT USAGE ON SCHEMA northstar TO northstar_report_owner;

GRANT SELECT ON TABLE
    northstar.store,
    northstar.customer,
    northstar.product,
    northstar.sales_order,
    northstar.sales_order_item,
    northstar.payment_event
TO northstar_report_owner;

CREATE SCHEMA northstar_reporting
    AUTHORIZATION northstar_report_owner;

REVOKE ALL ON SCHEMA northstar_reporting FROM PUBLIC;
GRANT USAGE ON SCHEMA northstar_reporting TO northstar_analyst;

SET ROLE northstar_report_owner;

CREATE VIEW northstar_reporting.store_monthly_scorecard
WITH (security_barrier = true) AS
WITH order_totals AS (
    SELECT
        order_id,
        SUM(quantity) AS units_sold,
        SUM(ROUND(
            quantity * unit_price_at_sale - line_discount_amount,
            2
        )) AS net_merchandise_sales
    FROM northstar.sales_order_item
    GROUP BY order_id
)
SELECT
    s.store_id,
    s.store_code,
    s.store_name,
    date_trunc('month', o.created_at AT TIME ZONE 'UTC')::date
        AS month_start,
    COUNT(*) AS completed_orders,
    SUM(COALESCE(ot.units_sold, 0)) AS units_sold,
    SUM(COALESCE(ot.net_merchandise_sales, 0)) AS net_merchandise_sales,
    ROUND(
        SUM(COALESCE(ot.net_merchandise_sales, 0)) / NULLIF(COUNT(*), 0),
        2
    ) AS average_order_value
FROM northstar.sales_order AS o
JOIN northstar.store AS s
    ON s.store_id = o.store_id
LEFT JOIN order_totals AS ot
    ON ot.order_id = o.order_id
WHERE o.order_status = 'completed'
GROUP BY
    s.store_id,
    s.store_code,
    s.store_name,
    date_trunc('month', o.created_at AT TIME ZONE 'UTC')::date;

CREATE VIEW northstar_reporting.product_performance
WITH (security_barrier = true) AS
SELECT
    p.product_id,
    p.sku,
    p.product_name,
    p.category,
    SUM(i.quantity) AS units_sold,
    COUNT(DISTINCT o.order_id) AS completed_orders,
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
GROUP BY
    p.product_id,
    p.sku,
    p.product_name,
    p.category;

CREATE VIEW northstar_reporting.customer_activity
WITH (security_barrier = true) AS
WITH order_totals AS (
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
    COUNT(o.order_id) AS completed_orders,
    MIN(o.created_at) AS first_completed_order_at,
    MAX(o.created_at) AS latest_completed_order_at,
    COALESCE(SUM(ot.net_merchandise_sales), 0) AS net_merchandise_sales
FROM northstar.customer AS c
LEFT JOIN northstar.sales_order AS o
    ON o.customer_id = c.customer_id
   AND o.order_status = 'completed'
LEFT JOIN order_totals AS ot
    ON ot.order_id = o.order_id
GROUP BY c.customer_id, c.customer_reference;

CREATE VIEW northstar_reporting.payment_reconciliation_by_order
WITH (security_barrier = true) AS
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
        SUM(CASE
            WHEN event_outcome = 'succeeded' AND event_type = 'capture'
                THEN event_amount
            WHEN event_outcome = 'succeeded'
                 AND event_type IN ('refund', 'reversal')
                THEN -event_amount
            ELSE 0
        END) AS net_payment_activity,
        COUNT(*) FILTER (
            WHERE event_outcome = 'failed'
        ) AS failed_payment_attempts
    FROM northstar.payment_event
    GROUP BY order_id
)
SELECT
    o.source_order_ref,
    o.order_status,
    o.created_at,
    COALESCE(m.net_merchandise_sales, 0) AS net_merchandise_sales,
    COALESCE(p.net_payment_activity, 0) AS net_payment_activity,
    COALESCE(p.net_payment_activity, 0)
        - COALESCE(m.net_merchandise_sales, 0) AS payment_minus_sales,
    COALESCE(p.failed_payment_attempts, 0) AS failed_payment_attempts
FROM northstar.sales_order AS o
LEFT JOIN merchandise_by_order AS m
    ON m.order_id = o.order_id
LEFT JOIN payments_by_order AS p
    ON p.order_id = o.order_id;

RESET ROLE;

GRANT SELECT ON ALL TABLES IN SCHEMA northstar_reporting
TO northstar_analyst;

ALTER DEFAULT PRIVILEGES
    FOR ROLE northstar_report_owner
    IN SCHEMA northstar_reporting
    GRANT SELECT ON TABLES TO northstar_analyst;

COMMIT;
