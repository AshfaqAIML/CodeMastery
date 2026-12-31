-- Northstar Retail capstone
-- Migration 003: create item-level sale facts after orders and products exist.

BEGIN;

CREATE TABLE northstar.sales_order_item (
    order_item_id bigint GENERATED ALWAYS AS IDENTITY,
    order_id bigint NOT NULL,
    line_number integer NOT NULL,
    product_id bigint NOT NULL,
    quantity numeric(12, 3) NOT NULL,
    unit_price_at_sale numeric(12, 2) NOT NULL,
    line_discount_amount numeric(12, 2) NOT NULL DEFAULT 0,

    CONSTRAINT sales_order_item_pk PRIMARY KEY (order_item_id),
    CONSTRAINT sales_order_item_order_line_uq
        UNIQUE (order_id, line_number),
    CONSTRAINT sales_order_item_order_fk
        FOREIGN KEY (order_id)
        REFERENCES northstar.sales_order (order_id)
        ON DELETE RESTRICT,
    CONSTRAINT sales_order_item_product_fk
        FOREIGN KEY (product_id)
        REFERENCES northstar.product (product_id)
        ON DELETE RESTRICT,
    CONSTRAINT sales_order_item_line_number_positive_ck
        CHECK (line_number > 0),
    CONSTRAINT sales_order_item_quantity_positive_ck
        CHECK (quantity > 0),
    CONSTRAINT sales_order_item_unit_price_nonnegative_ck
        CHECK (unit_price_at_sale >= 0),
    CONSTRAINT sales_order_item_discount_nonnegative_ck
        CHECK (line_discount_amount >= 0),
    CONSTRAINT sales_order_item_discount_not_above_gross_ck
        CHECK (line_discount_amount <= quantity * unit_price_at_sale)
);

COMMENT ON TABLE northstar.sales_order_item IS
    'One row per product line on an order. The unit price is preserved at sale time.';
COMMENT ON COLUMN northstar.sales_order_item.unit_price_at_sale IS
    'Historical selling price; do not replace it with the current catalogue price.';
COMMENT ON COLUMN northstar.sales_order_item.line_discount_amount IS
    'Non-negative line discount in INR; net line amount is rounded to two decimal places in reports.';

COMMIT;
