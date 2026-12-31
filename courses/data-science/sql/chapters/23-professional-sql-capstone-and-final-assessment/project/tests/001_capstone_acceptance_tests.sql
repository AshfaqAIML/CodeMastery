\set ON_ERROR_STOP on

-- Northstar Retail capstone — deterministic sample acceptance checks.
-- Run after migrations, Lesson 3 data loading, and Lesson 5 reporting security setup.
-- Run in the dedicated database containing the exact DEMO-2026-01 sample records.

BEGIN;

DO $$
DECLARE
    v_count bigint;
    v_units numeric;
    v_sales numeric;
    v_aov numeric;
    v_captures numeric;
    v_refunds numeric;
    v_reversals numeric;
    v_net_payments numeric;
    v_failed bigint;
    v_store_sales numeric;
    v_price numeric;
    v_catalogue_price numeric;
BEGIN
    -- The sample contains four orders: three completed and one cancelled.
    SELECT COUNT(*) INTO v_count
    FROM northstar.sales_order
    WHERE source_system = 'pos-east'
      AND source_order_ref IN (
          'ORDER-9001', 'ORDER-9002', 'ORDER-9003', 'ORDER-9004'
      );
    IF v_count <> 4 THEN
        RAISE EXCEPTION 'Expected 4 sample orders; found %', v_count;
    END IF;

    SELECT COUNT(*) INTO v_count
    FROM northstar.sales_order
    WHERE source_system = 'pos-east'
      AND source_order_ref LIKE 'ORDER-900%'
      AND order_status = 'completed';
    IF v_count <> 3 THEN
        RAISE EXCEPTION 'Expected 3 completed sample orders; found %', v_count;
    END IF;

    SELECT COUNT(*) INTO v_count
    FROM northstar.sales_order
    WHERE source_system = 'pos-east'
      AND source_order_ref = 'ORDER-9004'
      AND order_status = 'cancelled';
    IF v_count <> 1 THEN
        RAISE EXCEPTION 'Expected ORDER-9004 to be cancelled';
    END IF;

    -- Guest purchase remains a valid completed order with a NULL customer.
    IF NOT EXISTS (
        SELECT 1
        FROM northstar.sales_order
        WHERE source_system = 'pos-east'
          AND source_order_ref = 'ORDER-9002'
          AND order_status = 'completed'
          AND customer_id IS NULL
    ) THEN
        RAISE EXCEPTION 'Expected ORDER-9002 to remain a guest order';
    END IF;

    -- Merchandise measures are aggregated from completed order lines.
    WITH order_totals AS (
        SELECT
            o.order_id,
            SUM(i.quantity) AS units,
            SUM(ROUND(
                i.quantity * i.unit_price_at_sale - i.line_discount_amount,
                2
            )) AS net_sales
        FROM northstar.sales_order AS o
        JOIN northstar.sales_order_item AS i
            ON i.order_id = o.order_id
        WHERE o.source_system = 'pos-east'
          AND o.source_order_ref LIKE 'ORDER-900%'
          AND o.order_status = 'completed'
        GROUP BY o.order_id
    )
    SELECT
        SUM(units),
        SUM(net_sales),
        ROUND(SUM(net_sales) / NULLIF(COUNT(*), 0), 2)
    INTO v_units, v_sales, v_aov
    FROM order_totals;

    IF v_units IS DISTINCT FROM 11 THEN
        RAISE EXCEPTION 'Expected 11 completed-order units; found %', v_units;
    END IF;
    IF v_sales IS DISTINCT FROM 684.00 THEN
        RAISE EXCEPTION 'Expected INR 684.00 merchandise sales; found %', v_sales;
    END IF;
    IF v_aov IS DISTINCT FROM 228.00 THEN
        RAISE EXCEPTION 'Expected INR 228.00 AOV; found %', v_aov;
    END IF;

    -- Payment events are checked independently from merchandise lines.
    SELECT
        COALESCE(SUM(event_amount) FILTER (
            WHERE event_outcome = 'succeeded' AND event_type = 'capture'
        ), 0),
        COALESCE(SUM(event_amount) FILTER (
            WHERE event_outcome = 'succeeded' AND event_type = 'refund'
        ), 0),
        COALESCE(SUM(event_amount) FILTER (
            WHERE event_outcome = 'succeeded' AND event_type = 'reversal'
        ), 0),
        COUNT(*) FILTER (WHERE event_outcome = 'failed'),
        COALESCE(SUM(CASE
            WHEN event_outcome = 'succeeded' AND event_type = 'capture'
                THEN event_amount
            WHEN event_outcome = 'succeeded'
                 AND event_type IN ('refund', 'reversal')
                THEN -event_amount
            ELSE 0
        END), 0)
    INTO v_captures, v_refunds, v_reversals, v_failed, v_net_payments
    FROM northstar.payment_event
    WHERE source_system = 'pay-east'
      AND source_event_ref IN (
          'PAY-7001', 'PAY-7002', 'PAY-7003', 'PAY-7004', 'PAY-7005'
      );

    IF v_captures IS DISTINCT FROM 709.00 THEN
        RAISE EXCEPTION 'Expected INR 709.00 successful captures; found %', v_captures;
    END IF;
    IF v_refunds IS DISTINCT FROM 25.00 THEN
        RAISE EXCEPTION 'Expected INR 25.00 successful refunds; found %', v_refunds;
    END IF;
    IF v_reversals IS DISTINCT FROM 0.00 THEN
        RAISE EXCEPTION 'Expected INR 0.00 successful reversals; found %', v_reversals;
    END IF;
    IF v_failed <> 1 THEN
        RAISE EXCEPTION 'Expected 1 failed payment event; found %', v_failed;
    END IF;
    IF v_net_payments IS DISTINCT FROM 684.00 THEN
        RAISE EXCEPTION 'Expected INR 684.00 net payment activity; found %', v_net_payments;
    END IF;

    -- Sample completed orders should all have at least one item row.
    SELECT COUNT(*) INTO v_count
    FROM northstar.sales_order AS o
    WHERE o.source_system = 'pos-east'
      AND o.source_order_ref LIKE 'ORDER-900%'
      AND o.order_status = 'completed'
      AND NOT EXISTS (
          SELECT 1
          FROM northstar.sales_order_item AS i
          WHERE i.order_id = o.order_id
      );
    IF v_count <> 0 THEN
        RAISE EXCEPTION 'Found % completed sample orders without item rows', v_count;
    END IF;

    -- The historical unit price must not be replaced by the current catalogue price.
    SELECT i.unit_price_at_sale, p.current_catalogue_price
    INTO v_price, v_catalogue_price
    FROM northstar.sales_order AS o
    JOIN northstar.sales_order_item AS i
        ON i.order_id = o.order_id
    JOIN northstar.product AS p
        ON p.product_id = i.product_id
    WHERE o.source_system = 'pos-east'
      AND o.source_order_ref = 'ORDER-9001'
      AND i.line_number = 1;

    IF v_price IS DISTINCT FROM 110.00 OR v_catalogue_price IS DISTINCT FROM 120.00 THEN
        RAISE EXCEPTION
            'Expected historical price INR 110.00 and current catalogue price INR 120.00; found % and %',
            v_price, v_catalogue_price;
    END IF;

    -- The reporting view must return the documented sample store value.
    SELECT net_merchandise_sales INTO v_store_sales
    FROM northstar_reporting.store_monthly_scorecard
    WHERE store_code = 'ST-001'
      AND month_start = DATE '2026-01-01';

    IF v_store_sales IS DISTINCT FROM 359.00 THEN
        RAISE EXCEPTION 'Expected ST-001 January net sales INR 359.00; found %', v_store_sales;
    END IF;

    SELECT net_merchandise_sales INTO v_store_sales
    FROM northstar_reporting.store_monthly_scorecard
    WHERE store_code = 'ST-002'
      AND month_start = DATE '2026-01-01';

    IF v_store_sales IS DISTINCT FROM 325.00 THEN
        RAISE EXCEPTION 'Expected ST-002 January net sales INR 325.00; found %', v_store_sales;
    END IF;

    -- A security test proves both the approved interface and the denied base tables.
    IF NOT has_schema_privilege(
        'northstar_analyst', 'northstar_reporting', 'USAGE'
    ) THEN
        RAISE EXCEPTION 'northstar_analyst lacks reporting schema USAGE';
    END IF;

    IF has_schema_privilege('northstar_analyst', 'northstar', 'USAGE') THEN
        RAISE EXCEPTION 'northstar_analyst unexpectedly has operational schema USAGE';
    END IF;

    IF NOT has_table_privilege(
        'northstar_analyst',
        'northstar_reporting.store_monthly_scorecard',
        'SELECT'
    ) THEN
        RAISE EXCEPTION 'northstar_analyst cannot SELECT the store scorecard view';
    END IF;

    IF NOT has_table_privilege(
        'northstar_analyst',
        'northstar_reporting.product_performance',
        'SELECT'
    ) OR NOT has_table_privilege(
        'northstar_analyst',
        'northstar_reporting.customer_activity',
        'SELECT'
    ) OR NOT has_table_privilege(
        'northstar_analyst',
        'northstar_reporting.payment_reconciliation_by_order',
        'SELECT'
    ) THEN
        RAISE EXCEPTION 'northstar_analyst lacks SELECT on one or more approved reporting views';
    END IF;

    IF has_table_privilege(
        'northstar_analyst', 'northstar.sales_order', 'SELECT'
    ) THEN
        RAISE EXCEPTION 'northstar_analyst unexpectedly has direct sales_order SELECT';
    END IF;

    IF has_table_privilege(
        'northstar_analyst', 'northstar.sales_order', 'INSERT'
    ) OR has_table_privilege(
        'northstar_analyst', 'northstar.sales_order', 'UPDATE'
    ) OR has_table_privilege(
        'northstar_analyst', 'northstar.sales_order', 'DELETE'
    ) THEN
        RAISE EXCEPTION 'northstar_analyst unexpectedly has operational write privileges';
    END IF;

    RAISE NOTICE 'PASS: Northstar sample acceptance and reporting privilege assertions completed.';
END;
$$;

ROLLBACK;
