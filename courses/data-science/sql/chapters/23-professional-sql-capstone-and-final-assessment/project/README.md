# Northstar Retail database project

This directory contains the reusable PostgreSQL migration sequence for the Chapter 23 capstone.

## Requirements

- PostgreSQL with support for identity columns and `timestamptz`.
- A database created for this project.
- A database user with permission to create the `northstar` schema, tables, constraints, and indexes.
- The PostgreSQL `psql` client.

## Migration order

Apply each migration exactly once, in this order:

1. `001_create_reference_tables.sql`
2. `002_create_sales_orders.sql`
3. `003_create_sales_order_items.sql`
4. `004_create_payment_events.sql`
5. `005_add_reporting_indexes.sql`

Each file owns a transaction boundary. Do not run these files against a database where the same migrations have already been applied. A real shared environment should use a migration runner with a version ledger and locking; this project directory demonstrates the SQL changes and dependency order.

## Apply from a shell

Set `DATABASE_URL` to a connection string for a clean development database, then run:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 \
  -f migrations/001_create_reference_tables.sql \
  -f migrations/002_create_sales_orders.sql \
  -f migrations/003_create_sales_order_items.sql \
  -f migrations/004_create_payment_events.sql \
  -f migrations/005_add_reporting_indexes.sql
```

In PowerShell, set the variable with `$env:DATABASE_URL = "..." ` and use `psql $env:DATABASE_URL -v ON_ERROR_STOP=1 -f migrations/001_create_reference_tables.sql` for each file in sequence.

Do not commit real database passwords or connection strings to the repository.

## Schema boundary

All project tables are in the `northstar` schema. The six core entities are store, customer, product, sales_order, sales_order_item, and payment_event. Customer contact information and payment-card details are deliberately excluded.

## Reporting definitions

- Net merchandise sales are calculated from completed order lines as `ROUND(quantity * unit_price_at_sale - line_discount_amount, 2)`.
- Net payment activity is calculated separately from successful captures less successful refunds and reversals.
- Order and payment event timestamps use `timestamptz`; the capstone's reporting calendar is UTC.
- Monetary values are INR only in this scoped project.

## Verification

After applying migrations, confirm that the schema contains six base tables and inspect the primary-key, foreign-key, unique, and check constraints. Lesson 2 provides the verification queries and insert tests. Data backfills, staging, rejection, and reconciliation are introduced in Lesson 3.
