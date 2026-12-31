-- Northstar Retail capstone — Lesson 3 staging layer.
-- Apply once after the five northstar destination migrations.

BEGIN;

CREATE SCHEMA IF NOT EXISTS northstar_stage;

CREATE TABLE northstar_stage.import_batch (
    batch_id text PRIMARY KEY,
    source_label text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT import_batch_id_not_blank_ck CHECK (btrim(batch_id) <> ''),
    CONSTRAINT import_batch_label_not_blank_ck CHECK (btrim(source_label) <> '')
);

CREATE TABLE northstar_stage.quarantine (
    quarantine_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    entity_name text NOT NULL,
    source_row_no integer NOT NULL,
    reason_code text NOT NULL,
    reason_detail text NOT NULL,
    raw_payload jsonb NOT NULL,
    quarantined_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT quarantine_source_row_positive_ck CHECK (source_row_no > 0),
    CONSTRAINT quarantine_reason_not_blank_ck CHECK (btrim(reason_code) <> ''),
    CONSTRAINT quarantine_issue_uq UNIQUE (batch_id, entity_name, source_row_no, reason_code)
);

CREATE TABLE northstar_stage.store_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    store_code text,
    store_name text,
    is_active text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE TABLE northstar_stage.customer_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    customer_reference text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE TABLE northstar_stage.product_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    sku text,
    product_name text,
    category text,
    current_catalogue_price text,
    is_active text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE TABLE northstar_stage.order_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    source_system text,
    source_order_ref text,
    store_code text,
    customer_reference text,
    order_status text,
    currency_code text,
    created_at text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE TABLE northstar_stage.order_item_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    source_system text,
    source_order_ref text,
    line_number text,
    sku text,
    quantity text,
    unit_price_at_sale text,
    line_discount_amount text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE TABLE northstar_stage.payment_event_raw (
    batch_id text NOT NULL REFERENCES northstar_stage.import_batch(batch_id),
    source_row_no integer NOT NULL,
    source_system text,
    source_event_ref text,
    order_source_system text,
    order_source_ref text,
    event_type text,
    event_outcome text,
    event_amount text,
    occurred_at text,
    staged_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (batch_id, source_row_no)
);

CREATE OR REPLACE FUNCTION northstar_stage.try_numeric(p_value text)
RETURNS numeric
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
    IF NULLIF(btrim(p_value), '') IS NULL THEN
        RETURN NULL;
    END IF;
    RETURN btrim(p_value)::numeric;
EXCEPTION WHEN OTHERS THEN
    RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION northstar_stage.try_integer(p_value text)
RETURNS integer
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
    IF NULLIF(btrim(p_value), '') IS NULL THEN
        RETURN NULL;
    END IF;
    RETURN btrim(p_value)::integer;
EXCEPTION WHEN OTHERS THEN
    RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION northstar_stage.try_timestamptz(p_value text)
RETURNS timestamptz
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
    IF NULLIF(btrim(p_value), '') IS NULL THEN
        RETURN NULL;
    END IF;
    RETURN btrim(p_value)::timestamptz;
EXCEPTION WHEN OTHERS THEN
    RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION northstar_stage.try_boolean(p_value text)
RETURNS boolean
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
    v text := lower(btrim(p_value));
BEGIN
    IF v IN ('true', 't', '1', 'yes', 'y') THEN
        RETURN true;
    ELSIF v IN ('false', 'f', '0', 'no', 'n') THEN
        RETURN false;
    END IF;
    RETURN NULL;
END;
$$;

COMMIT;
