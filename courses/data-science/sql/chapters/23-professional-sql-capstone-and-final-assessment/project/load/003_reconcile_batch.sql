-- Northstar Retail capstone — source staging/quarantine count summary.
-- Run with: psql ... -v batch_id=DEMO-2026-01 -f 003_reconcile_batch.sql

WITH staged AS (
    SELECT 'store'::text AS entity_name, COUNT(*)::bigint AS staged_rows
    FROM northstar_stage.store_raw WHERE batch_id = :'batch_id'
    UNION ALL
    SELECT 'customer', COUNT(*) FROM northstar_stage.customer_raw WHERE batch_id = :'batch_id'
    UNION ALL
    SELECT 'product', COUNT(*) FROM northstar_stage.product_raw WHERE batch_id = :'batch_id'
    UNION ALL
    SELECT 'order', COUNT(*) FROM northstar_stage.order_raw WHERE batch_id = :'batch_id'
    UNION ALL
    SELECT 'order_item', COUNT(*) FROM northstar_stage.order_item_raw WHERE batch_id = :'batch_id'
    UNION ALL
    SELECT 'payment_event', COUNT(*) FROM northstar_stage.payment_event_raw WHERE batch_id = :'batch_id'
),
rejected AS (
    SELECT entity_name, COUNT(DISTINCT source_row_no)::bigint AS rejected_rows
    FROM northstar_stage.quarantine
    WHERE batch_id = :'batch_id'
    GROUP BY entity_name
)
SELECT
    s.entity_name,
    s.staged_rows,
    COALESCE(r.rejected_rows, 0) AS rejected_rows,
    s.staged_rows - COALESCE(r.rejected_rows, 0) AS not_rejected_rows
FROM staged AS s
LEFT JOIN rejected AS r USING (entity_name)
ORDER BY CASE s.entity_name
    WHEN 'store' THEN 1
    WHEN 'customer' THEN 2
    WHEN 'product' THEN 3
    WHEN 'order' THEN 4
    WHEN 'order_item' THEN 5
    WHEN 'payment_event' THEN 6
END;
