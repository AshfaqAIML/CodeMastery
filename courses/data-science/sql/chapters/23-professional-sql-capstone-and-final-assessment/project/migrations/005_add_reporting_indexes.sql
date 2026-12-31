-- Northstar Retail capstone
-- Migration 005: add indexes for expected store, customer, product, and payment access paths.
-- These are initial hypotheses; validate them against representative workload plans.

BEGIN;

CREATE INDEX sales_order_store_created_idx
    ON northstar.sales_order (store_id, created_at);

CREATE INDEX sales_order_customer_created_idx
    ON northstar.sales_order (customer_id, created_at)
    WHERE customer_id IS NOT NULL;

CREATE INDEX sales_order_item_product_idx
    ON northstar.sales_order_item (product_id);

CREATE INDEX payment_event_order_occurred_idx
    ON northstar.payment_event (order_id, occurred_at);

CREATE INDEX payment_event_occurred_idx
    ON northstar.payment_event (occurred_at);

COMMIT;
