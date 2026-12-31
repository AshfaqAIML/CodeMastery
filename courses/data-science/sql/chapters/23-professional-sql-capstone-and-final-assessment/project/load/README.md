# Northstar Retail load workspace

This folder contains the staging layer and repeatable batch checks for Chapter 23, Lesson 3.

## Files

- 001_create_staging.sql — creates the staging schema, batch register, six raw landing tables, quarantine table, and safe parsing helpers.
- 002_validate_and_quarantine.sql — records the first applicable field/format validation failure for each invalid source row.
- 003_reconcile_batch.sql — reports staged and quarantined row counts for the selected batch.
- ../data/*.csv — fictional teaching source files with source row numbers and the common batch ID DEMO-2026-01.

## Requirements and setup

Use the PostgreSQL database in which the five Northstar destination migrations from ../migrations have already been applied. Run these commands from this load directory using psql. Replace the database connection value with your own development connection; do not commit credentials.

First apply the staging DDL:

~~~bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 001_create_staging.sql
~~~

Register the batch once:

~~~sql
INSERT INTO northstar_stage.import_batch (batch_id, source_label)
VALUES ('DEMO-2026-01', 'Northstar fictional January teaching export');
~~~

Import each data file. These are psql client-side COPY commands; execute them from psql:

~~~sql
\copy northstar_stage.store_raw (batch_id, source_row_no, store_code, store_name, is_active) FROM '../data/stores.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.customer_raw (batch_id, source_row_no, customer_reference) FROM '../data/customers.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.product_raw (batch_id, source_row_no, sku, product_name, category, current_catalogue_price, is_active) FROM '../data/products.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.order_raw (batch_id, source_row_no, source_system, source_order_ref, store_code, customer_reference, order_status, currency_code, created_at) FROM '../data/orders.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.order_item_raw (batch_id, source_row_no, source_system, source_order_ref, line_number, sku, quantity, unit_price_at_sale, line_discount_amount) FROM '../data/order_items.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.payment_event_raw (batch_id, source_row_no, source_system, source_event_ref, order_source_system, order_source_ref, event_type, event_outcome, event_amount, occurred_at) FROM '../data/payment_events.csv' WITH (FORMAT csv, HEADER true)
~~~

Then run validation and inspect the quarantine:

~~~bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -v batch_id=DEMO-2026-01 -f 002_validate_and_quarantine.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -v batch_id=DEMO-2026-01 -f 003_reconcile_batch.sql
~~~

The six sample files contain 20 rows in total: 2 stores, 2 customers, 3 products, 4 orders, 4 order items, and 5 payment events. The data is deliberately valid, so a first run should create no quarantine rows. Add invalid records only in a separate test batch; do not alter the baseline sample if you want the documented totals to remain reproducible.

## Loading into destination tables

The lesson demonstrates the parent-first insert patterns and the checks required before using ON CONFLICT handling. The staging and validation scripts do not automatically insert into the destination schema. This separation is intentional: learners must perform duplicate classification and missing-reference checks, then run the inserts in the correct order. A blind ON CONFLICT DO NOTHING can conceal a conflicting source payload and is not a substitute for that review.

## Idempotency

Keep source keys and batch row identifiers. Before re-running a load, compare the incoming normalised payload with rows already in northstar. Count exact repeats and quarantine a repeated key whose business fields differ. Do not overwrite an existing order, event, or historical order-item value automatically.

## Scope

The sample project is a teaching workflow, not a general-purpose ETL framework. It does not provide production scheduling, file checksums, concurrent worker locks, or an enterprise migration ledger. Lesson 5 will complete the test, security, review, and evidence work.
