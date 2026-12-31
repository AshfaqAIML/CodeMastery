-- Northstar Retail capstone — basic field/format validation.
-- Run with: psql ... -v batch_id=DEMO-2026-01 -f 002_validate_and_quarantine.sql
-- This script records the first applicable issue per row. Add separate
-- checks for conflicting duplicates and unresolved parent references.

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'store', source_row_no,
       'invalid_store_fields',
       'Store code/name must be nonblank and is_active must be recognisable.',
       to_jsonb(s)
FROM northstar_stage.store_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(store_code), '') IS NULL
      OR NULLIF(btrim(store_name), '') IS NULL
      OR northstar_stage.try_boolean(is_active) IS NULL
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'customer', source_row_no,
       'invalid_customer_reference',
       'Customer reference must be nonblank.',
       to_jsonb(s)
FROM northstar_stage.customer_raw AS s
WHERE batch_id = :'batch_id'
  AND NULLIF(btrim(customer_reference), '') IS NULL
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'product', source_row_no,
       'invalid_product_fields',
       'SKU, name, and category must be nonblank; price must parse and be nonnegative; is_active must be recognisable.',
       to_jsonb(s)
FROM northstar_stage.product_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(sku), '') IS NULL
      OR NULLIF(btrim(product_name), '') IS NULL
      OR NULLIF(btrim(category), '') IS NULL
      OR northstar_stage.try_numeric(current_catalogue_price) IS NULL
      OR northstar_stage.try_numeric(current_catalogue_price) < 0
      OR round(northstar_stage.try_numeric(current_catalogue_price), 2) <> northstar_stage.try_numeric(current_catalogue_price)
      OR abs(northstar_stage.try_numeric(current_catalogue_price)) >= 10000000000
      OR northstar_stage.try_boolean(is_active) IS NULL
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'order', source_row_no,
       'invalid_order_fields',
       'Source key, store code, status, INR currency, and a parseable order timestamp are required; customer reference may be blank for a guest.',
       to_jsonb(s)
FROM northstar_stage.order_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_order_ref), '') IS NULL
      OR NULLIF(btrim(store_code), '') IS NULL
      OR NULLIF(btrim(order_status), '') IS NULL
      OR lower(btrim(order_status)) NOT IN ('completed', 'cancelled')
      OR NULLIF(btrim(currency_code), '') IS NULL
      OR upper(btrim(currency_code)) <> 'INR'
      OR northstar_stage.try_timestamptz(created_at) IS NULL
      OR btrim(created_at) !~* '(Z|[+-][0-9]{2}:[0-9]{2})
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'order_item', source_row_no,
       'invalid_order_item_fields',
       'Source order key and SKU are required; line number and quantity must be positive; price and discount must parse, be nonnegative, and discount must not exceed gross.',
       to_jsonb(s)
FROM northstar_stage.order_item_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_order_ref), '') IS NULL
      OR NULLIF(btrim(sku), '') IS NULL
      OR northstar_stage.try_integer(line_number) IS NULL
      OR northstar_stage.try_integer(line_number) <= 0
      OR northstar_stage.try_numeric(quantity) IS NULL
      OR northstar_stage.try_numeric(quantity) <= 0
      OR round(northstar_stage.try_numeric(quantity), 3) <> northstar_stage.try_numeric(quantity)
      OR abs(northstar_stage.try_numeric(quantity)) >= 1000000000
      OR northstar_stage.try_numeric(unit_price_at_sale) IS NULL
      OR northstar_stage.try_numeric(unit_price_at_sale) < 0
      OR round(northstar_stage.try_numeric(unit_price_at_sale), 2) <> northstar_stage.try_numeric(unit_price_at_sale)
      OR abs(northstar_stage.try_numeric(unit_price_at_sale)) >= 10000000000
      OR northstar_stage.try_numeric(line_discount_amount) IS NULL
      OR northstar_stage.try_numeric(line_discount_amount) < 0
      OR round(northstar_stage.try_numeric(line_discount_amount), 2) <> northstar_stage.try_numeric(line_discount_amount)
      OR abs(northstar_stage.try_numeric(line_discount_amount)) >= 10000000000
      OR northstar_stage.try_numeric(line_discount_amount) >
         northstar_stage.try_numeric(quantity) * northstar_stage.try_numeric(unit_price_at_sale)
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'payment_event', source_row_no,
       'invalid_payment_event_fields',
       'Event and order source keys are required; type/outcome must be allowed; amount must be positive and occurrence time parseable.',
       to_jsonb(s)
FROM northstar_stage.payment_event_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_event_ref), '') IS NULL
      OR NULLIF(btrim(order_source_system), '') IS NULL
      OR NULLIF(btrim(order_source_ref), '') IS NULL
      OR NULLIF(btrim(event_type), '') IS NULL
      OR lower(btrim(event_type)) NOT IN ('capture', 'refund', 'reversal')
      OR NULLIF(btrim(event_outcome), '') IS NULL
      OR lower(btrim(event_outcome)) NOT IN ('succeeded', 'failed')
      OR northstar_stage.try_numeric(event_amount) IS NULL
      OR northstar_stage.try_numeric(event_amount) <= 0
      OR round(northstar_stage.try_numeric(event_amount), 2) <> northstar_stage.try_numeric(event_amount)
      OR abs(northstar_stage.try_numeric(event_amount)) >= 10000000000
      OR northstar_stage.try_timestamptz(occurred_at) IS NULL
      OR btrim(occurred_at) !~* '(Z|[+-][0-9]{2}:[0-9]{2})
  )
ON CONFLICT DO NOTHING;

  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'order_item', source_row_no,
       'invalid_order_item_fields',
       'Source order key and SKU are required; line number and quantity must be positive; price and discount must parse, be nonnegative, and discount must not exceed gross.',
       to_jsonb(s)
FROM northstar_stage.order_item_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_order_ref), '') IS NULL
      OR NULLIF(btrim(sku), '') IS NULL
      OR northstar_stage.try_integer(line_number) IS NULL
      OR northstar_stage.try_integer(line_number) <= 0
      OR northstar_stage.try_numeric(quantity) IS NULL
      OR northstar_stage.try_numeric(quantity) <= 0
      OR northstar_stage.try_numeric(unit_price_at_sale) IS NULL
      OR northstar_stage.try_numeric(unit_price_at_sale) < 0
      OR northstar_stage.try_numeric(line_discount_amount) IS NULL
      OR northstar_stage.try_numeric(line_discount_amount) < 0
      OR northstar_stage.try_numeric(line_discount_amount) >
         northstar_stage.try_numeric(quantity) * northstar_stage.try_numeric(unit_price_at_sale)
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'payment_event', source_row_no,
       'invalid_payment_event_fields',
       'Event and order source keys are required; type/outcome must be allowed; amount must be positive and occurrence time parseable.',
       to_jsonb(s)
FROM northstar_stage.payment_event_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_event_ref), '') IS NULL
      OR NULLIF(btrim(order_source_system), '') IS NULL
      OR NULLIF(btrim(order_source_ref), '') IS NULL
      OR NULLIF(btrim(event_type), '') IS NULL
      OR lower(btrim(event_type)) NOT IN ('capture', 'refund', 'reversal')
      OR NULLIF(btrim(event_outcome), '') IS NULL
      OR lower(btrim(event_outcome)) NOT IN ('succeeded', 'failed')
      OR northstar_stage.try_numeric(event_amount) IS NULL
      OR northstar_stage.try_numeric(event_amount) <= 0
      OR northstar_stage.try_timestamptz(occurred_at) IS NULL
  )
ON CONFLICT DO NOTHING;

  )
ON CONFLICT DO NOTHING;

  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'order_item', source_row_no,
       'invalid_order_item_fields',
       'Source order key and SKU are required; line number and quantity must be positive; price and discount must parse, be nonnegative, and discount must not exceed gross.',
       to_jsonb(s)
FROM northstar_stage.order_item_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_order_ref), '') IS NULL
      OR NULLIF(btrim(sku), '') IS NULL
      OR northstar_stage.try_integer(line_number) IS NULL
      OR northstar_stage.try_integer(line_number) <= 0
      OR northstar_stage.try_numeric(quantity) IS NULL
      OR northstar_stage.try_numeric(quantity) <= 0
      OR northstar_stage.try_numeric(unit_price_at_sale) IS NULL
      OR northstar_stage.try_numeric(unit_price_at_sale) < 0
      OR northstar_stage.try_numeric(line_discount_amount) IS NULL
      OR northstar_stage.try_numeric(line_discount_amount) < 0
      OR northstar_stage.try_numeric(line_discount_amount) >
         northstar_stage.try_numeric(quantity) * northstar_stage.try_numeric(unit_price_at_sale)
  )
ON CONFLICT DO NOTHING;

INSERT INTO northstar_stage.quarantine
    (batch_id, entity_name, source_row_no, reason_code, reason_detail, raw_payload)
SELECT batch_id, 'payment_event', source_row_no,
       'invalid_payment_event_fields',
       'Event and order source keys are required; type/outcome must be allowed; amount must be positive and occurrence time parseable.',
       to_jsonb(s)
FROM northstar_stage.payment_event_raw AS s
WHERE batch_id = :'batch_id'
  AND (
      NULLIF(btrim(source_system), '') IS NULL
      OR NULLIF(btrim(source_event_ref), '') IS NULL
      OR NULLIF(btrim(order_source_system), '') IS NULL
      OR NULLIF(btrim(order_source_ref), '') IS NULL
      OR NULLIF(btrim(event_type), '') IS NULL
      OR lower(btrim(event_type)) NOT IN ('capture', 'refund', 'reversal')
      OR NULLIF(btrim(event_outcome), '') IS NULL
      OR lower(btrim(event_outcome)) NOT IN ('succeeded', 'failed')
      OR northstar_stage.try_numeric(event_amount) IS NULL
      OR northstar_stage.try_numeric(event_amount) <= 0
      OR northstar_stage.try_timestamptz(occurred_at) IS NULL
  )
ON CONFLICT DO NOTHING;
