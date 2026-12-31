-- Northstar Retail capstone
-- Migration 002: create orders after store and customer reference tables.

BEGIN;

CREATE TABLE northstar.sales_order (
    order_id bigint GENERATED ALWAYS AS IDENTITY,
    source_system text NOT NULL,
    source_order_ref text NOT NULL,
    store_id bigint NOT NULL,
    customer_id bigint,
    order_status text NOT NULL,
    currency_code text NOT NULL DEFAULT 'INR',
    created_at timestamptz NOT NULL,
    recorded_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT sales_order_pk PRIMARY KEY (order_id),
    CONSTRAINT sales_order_source_ref_uq
        UNIQUE (source_system, source_order_ref),
    CONSTRAINT sales_order_store_fk
        FOREIGN KEY (store_id)
        REFERENCES northstar.store (store_id)
        ON DELETE RESTRICT,
    CONSTRAINT sales_order_customer_fk
        FOREIGN KEY (customer_id)
        REFERENCES northstar.customer (customer_id)
        ON DELETE RESTRICT,
    CONSTRAINT sales_order_source_system_not_blank_ck
        CHECK (btrim(source_system) <> ''),
    CONSTRAINT sales_order_source_ref_not_blank_ck
        CHECK (btrim(source_order_ref) <> ''),
    CONSTRAINT sales_order_status_ck
        CHECK (order_status IN ('completed', 'cancelled')),
    CONSTRAINT sales_order_currency_ck
        CHECK (currency_code = 'INR')
);

COMMENT ON TABLE northstar.sales_order IS
    'One row per checkout transaction. customer_id is NULL for a guest purchase.';
COMMENT ON COLUMN northstar.sales_order.created_at IS
    'Time the checkout occurred in the source business process.';
COMMENT ON COLUMN northstar.sales_order.recorded_at IS
    'Time the order row was recorded in this database.';

COMMIT;
