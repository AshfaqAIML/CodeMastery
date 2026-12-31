-- Northstar Retail capstone
-- Migration 001: create the project schema and reference entities.
-- Apply once to a clean database. The migration owns its transaction.

BEGIN;

CREATE SCHEMA northstar;

CREATE TABLE northstar.store (
    store_id bigint GENERATED ALWAYS AS IDENTITY,
    store_code text NOT NULL,
    store_name text NOT NULL,
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT store_pk PRIMARY KEY (store_id),
    CONSTRAINT store_code_uq UNIQUE (store_code),
    CONSTRAINT store_code_not_blank_ck
        CHECK (btrim(store_code) <> ''),
    CONSTRAINT store_name_not_blank_ck
        CHECK (btrim(store_name) <> '')
);

CREATE TABLE northstar.customer (
    customer_id bigint GENERATED ALWAYS AS IDENTITY,
    customer_reference text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT customer_pk PRIMARY KEY (customer_id),
    CONSTRAINT customer_reference_uq UNIQUE (customer_reference),
    CONSTRAINT customer_reference_not_blank_ck
        CHECK (btrim(customer_reference) <> '')
);

CREATE TABLE northstar.product (
    product_id bigint GENERATED ALWAYS AS IDENTITY,
    sku text NOT NULL,
    product_name text NOT NULL,
    category text NOT NULL,
    current_catalogue_price numeric(12, 2) NOT NULL DEFAULT 0,
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT product_pk PRIMARY KEY (product_id),
    CONSTRAINT product_sku_uq UNIQUE (sku),
    CONSTRAINT product_sku_not_blank_ck
        CHECK (btrim(sku) <> ''),
    CONSTRAINT product_name_not_blank_ck
        CHECK (btrim(product_name) <> ''),
    CONSTRAINT product_category_not_blank_ck
        CHECK (btrim(category) <> ''),
    CONSTRAINT product_catalogue_price_nonnegative_ck
        CHECK (current_catalogue_price >= 0)
);

COMMENT ON TABLE northstar.store IS
    'One row per Northstar Retail store.';
COMMENT ON TABLE northstar.customer IS
    'One row per stable customer reference; personal contact details are out of scope.';
COMMENT ON TABLE northstar.product IS
    'Current product catalogue data; historical selling prices are stored on order items.';

COMMIT;
