-- Northstar Retail capstone
-- Migration 004: record payment attempts and financial events separately from order lines.

BEGIN;

CREATE TABLE northstar.payment_event (
    payment_event_id bigint GENERATED ALWAYS AS IDENTITY,
    order_id bigint NOT NULL,
    source_system text NOT NULL,
    source_event_ref text NOT NULL,
    event_type text NOT NULL,
    event_outcome text NOT NULL,
    event_amount numeric(12, 2) NOT NULL,
    occurred_at timestamptz NOT NULL,
    recorded_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT payment_event_pk PRIMARY KEY (payment_event_id),
    CONSTRAINT payment_event_source_ref_uq
        UNIQUE (source_system, source_event_ref),
    CONSTRAINT payment_event_order_fk
        FOREIGN KEY (order_id)
        REFERENCES northstar.sales_order (order_id)
        ON DELETE RESTRICT,
    CONSTRAINT payment_event_source_system_not_blank_ck
        CHECK (btrim(source_system) <> ''),
    CONSTRAINT payment_event_source_ref_not_blank_ck
        CHECK (btrim(source_event_ref) <> ''),
    CONSTRAINT payment_event_type_ck
        CHECK (event_type IN ('capture', 'refund', 'reversal')),
    CONSTRAINT payment_event_outcome_ck
        CHECK (event_outcome IN ('succeeded', 'failed')),
    CONSTRAINT payment_event_amount_positive_ck
        CHECK (event_amount > 0)
);

COMMENT ON TABLE northstar.payment_event IS
    'One row per payment attempt or capture, refund, or reversal event.';
COMMENT ON COLUMN northstar.payment_event.event_amount IS
    'Always stored as a positive amount; event type determines the accounting direction.';

COMMIT;
