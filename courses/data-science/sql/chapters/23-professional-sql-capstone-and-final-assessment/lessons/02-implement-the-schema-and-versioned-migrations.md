---
lesson_id: SQL-CH23-L02
chapter_id: SQL-CH23
course_id: SQL
title: "Implement the Schema and Versioned Migrations"
status: completed
difficulty: advanced
estimated_minutes: 165
order: 2
tags: [sql, postgresql, capstone, ddl, schema-design, migrations, constraints]
---

# Implement the Schema and Versioned Migrations

![Northstar Retail relational schema](../assets/05-northstar-relational-schema.svg)

## Lesson purpose

Lesson 1 defined the Northstar Retail requirements, six core entities, their relationships, table grain, business rules, and acceptance criteria. This lesson turns that design into a real PostgreSQL schema.

You will create the reference tables, orders, order lines, and payment events using ordered SQL migration files. Each migration has a clear purpose, named constraints, stable source identifiers, and deliberate data types. You will also learn how to apply the migrations to a clean database, inspect the result, and test important integrity rules before loading the project dataset.

The schema is intentionally designed around the business meaning established in Lesson 1. It keeps product lines separate from payment events, preserves the selling price at the time of an order, allows guest purchases, and stores timestamps with time-zone information. Later lessons will add data, analytical queries, roles, and a complete test pack.

## Learning Objectives

By the end of this lesson, you should be able to:

- Translate an entity and grain model into PostgreSQL tables and relationships.
- Choose primary keys, natural business keys, foreign keys, and appropriate data types.
- Use named constraints to protect required fields and business rules.
- Preserve historical order prices instead of relying on a changing catalogue price.
- Allow optional customer references while requiring valid store, product, and order relationships.
- Separate order items from payment events to avoid mixing different grains.
- Organise the schema in ordered, repeatable migration files.
- Apply migrations to a clean database and verify the resulting structure.
- Recognise rules that cannot be enforced by a simple row-level CHECK constraint.

## Prerequisites

Learners should have completed Lesson 1 and should understand tables, primary keys, foreign keys, unique constraints, check constraints, numeric types, and transactions. Chapter 13 introduced DDL and schema lifecycle; Chapter 22 covered versioned migrations and environment changes.

## Revisit the agreed model

The six entities remain:

| Table | One row represents | Main relationship |
|---|---|---|
| `northstar.store` | One retail location | A store has many orders |
| `northstar.customer` | One stable customer reference | A customer may have many orders |
| `northstar.product` | One catalogue product | A product may appear on many order lines |
| `northstar.sales_order` | One checkout transaction | An order has many lines and payment events |
| `northstar.sales_order_item` | One line within one order | Each line belongs to one order and one product |
| `northstar.payment_event` | One payment attempt or financial event | Each event belongs to one order |

The schema uses a dedicated `northstar` schema instead of placing project tables directly in the default `public` schema. A PostgreSQL schema is a namespace that groups database objects. This makes the project's object boundary easier to inspect and allows later lessons to grant reporting roles access to selected objects.

![Relationships and key constraints](../assets/06-northstar-keys-and-relationships.svg)

## Choose identifiers deliberately

A **primary key** uniquely identifies a row inside the database. For the capstone, each table uses a generated `bigint` identity column as its primary key:

```sql
store_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY
```

The database generates the value when a row is inserted. `GENERATED ALWAYS` discourages application code from supplying arbitrary identity values during ordinary inserts. Identity values are technical row identifiers; they should not be treated as gapless business numbers.

A **natural key** is an identifier that already has meaning outside the database. Examples include a store code, product SKU, customer reference, or source-system record reference. Natural keys need protection as well:

- `store_code` is unique within the retail database.
- `customer_reference` is unique.
- `sku` is unique.
- A source order is identified by the pair `(source_system, source_order_ref)`.
- A source payment event is identified by `(source_system, source_event_ref)`.

The source-system pairs are important for import repeatability.

![Keys and relationships in the Northstar schema](../assets/06-northstar-keys-and-relationships.svg) A source export may be loaded again after a failed batch. A unique source key lets the database recognise the same source record instead of treating every repeated import as a new business event. The later data-loading lesson will decide how duplicates are handled and reported; a uniqueness constraint is the final integrity guard, not a complete import workflow.

## Migration sequence

The project uses five ordered migration files:

| Version | File | Purpose |
|---|---|---|
| 001 | `001_create_reference_tables.sql` | Create the schema, stores, customers, and products |
| 002 | `002_create_sales_orders.sql` | Create orders and their store/customer references |
| 003 | `003_create_sales_order_items.sql` | Create product lines and line-level rules |
| 004 | `004_create_payment_events.sql` | Create separate payment-event records |
| 005 | `005_add_reporting_indexes.sql` | Add indexes for the anticipated joins and reporting filters |

The SQL files are stored in the chapter's `project/migrations/` directory. They are complete migration scripts, not fragments to paste into an existing table.

![Five-step migration sequence](../assets/07-northstar-migration-sequence.svg)

### Why the order matters

A table that contains a foreign key must reference a table that already exists. Therefore, the reference entities are created first. Orders follow because they reference stores and customers. Order items and payment events follow because they both reference orders; order items also reference products.

The order of creation is a dependency order, not just a numbering preference. A migration that creates a child table before the referenced table exists will fail.

![Northstar migration sequence](../assets/07-northstar-migration-sequence.svg)

Each migration has one purpose and is intended to be applied once. If a migration has already been applied in a shared environment, do not edit it to change the schema. Create a new corrective migration instead. This keeps the history understandable and allows another environment to reproduce the same sequence.

## Migration 001 — reference tables

The first migration creates the dedicated schema and the three reference tables.

```sql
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
```

The `btrim` checks reject strings that contain only ordinary leading or trailing spaces. They do not automatically standardise every spelling or case variation. The data-loading process must still define how source codes and names are normalised before insertion.

The product table includes the current catalogue price. This is useful for current product administration, but it is not the price used to calculate a past sale. Historical selling prices belong to order items and are captured in Migration 003.

The customer table deliberately stores a stable reference rather than a name, phone number, email address, or street address. The capstone does not need those personal details to answer its reporting questions.

## Migration 002 — sales orders

An order belongs to exactly one store and may belong to one customer. The nullable customer foreign key represents a guest purchase.

```sql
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
```

Notice the distinction between `created_at` and `recorded_at`:

- `created_at` is when the checkout transaction occurred in the source business process.
- `recorded_at` is when this database row was recorded.

A delayed import may be recorded today even though the order occurred earlier. Reporting by `recorded_at` would answer a different question from reporting by order time. Keep the business timestamp explicit.

The `ON DELETE RESTRICT` action prevents a store or customer from being deleted while an order still refers to it. Historical records should not become detached simply because a reference entity is no longer active. Mark a store or product inactive when it should no longer be offered; do not erase history to hide it.

The currency check intentionally allows only INR because Lesson 1 limited this capstone to one currency. If multi-currency support becomes a requirement, that is a schema and reporting change requiring a new migration and an explicit conversion policy.

## Migration 003 — sales order items

An order can contain multiple product lines. Each line stores the selling price and discount that applied at the time the order was placed.

```sql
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
```

The unique pair `(order_id, line_number)` stops the same line number appearing twice within one order. The separate identity primary key gives every line a simple internal identifier for references and troubleshooting.

The quantity uses `numeric(12, 3)` to allow fractional quantities where the retail scenario needs them, such as weight-based products. A quantity must still be greater than zero.

The selling price is a historical snapshot. If the catalogue price changes next month, an order from today must retain the price that was actually charged. The `current_catalogue_price` on the product and `unit_price_at_sale` on the order line serve different purposes.

### Rounding policy

For reports, calculate the net line amount using one documented rule:

```sql
ROUND(
    quantity * unit_price_at_sale - line_discount_amount,
    2
) AS net_line_amount
```

This capstone rounds the final line amount to two decimal places. It does not round the unit price or quantity again inside the expression. The stored discount is already a two-decimal monetary amount.

The check constraint prevents a discount larger than the unrounded gross line amount. It cannot enforce rules that depend on other rows, such as “every completed order must have at least one order item”. Those rules need a controlled transaction workflow or a data-quality validation query, which will be developed in later lessons.

## Migration 004 — payment events

Payment activity is recorded separately from merchandise lines. One order may have more than one payment event, including failed attempts and a later refund.

```sql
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
```

Every event amount is stored as a positive number. Its meaning comes from `event_type` and `event_outcome`:

| Event type | Outcome | Contribution to net payment activity |
|---|---|---:|
| capture | succeeded | Add event amount |
| refund | succeeded | Subtract event amount |
| reversal | succeeded | Subtract event amount |
| capture | failed | Zero |
| refund | failed | Zero |
| reversal | failed | Zero |

This prevents the same refund from being represented once as a negative amount and again as a refund event. The later reconciliation query will apply the event rule explicitly.

The schema does not yet prevent total successful refunds from exceeding successful captures. That is a rule involving multiple event rows and requires a reconciliation test or carefully controlled payment workflow. A row-level `CHECK` constraint cannot safely sum other rows in the same table.

![Integrity constraints and business-rule boundaries](../assets/08-northstar-integrity-controls.svg)

## Migration 005 — reporting indexes

Primary-key and unique constraints create supporting unique indexes automatically. Do not add a second ordinary index on the same key simply because it appears in the relationship diagram.

The project adds indexes for common report access paths:

```sql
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
```

These indexes are hypotheses based on the project's anticipated filters and joins. They are not a promise that every report will use them or become faster. Later, when representative data and queries exist, inspect plans and adjust based on measured evidence. An index also adds storage and maintenance work to inserts and updates.

The migration uses ordinary `CREATE INDEX` statements inside a transaction. For a large live table, a production rollout may require `CREATE INDEX CONCURRENTLY`, which cannot run inside an explicit transaction block. Follow the migration runner's transaction rules and the operational guidance from Chapter 22.

## Apply the migrations

The complete scripts are in the project directory:

- [Migration 001 — Reference tables](../project/migrations/001_create_reference_tables.sql)
- [Migration 002 — Sales orders](../project/migrations/002_create_sales_orders.sql)
- [Migration 003 — Sales order items](../project/migrations/003_create_sales_order_items.sql)
- [Migration 004 — Payment events](../project/migrations/004_create_payment_events.sql)
- [Migration 005 — Reporting indexes](../project/migrations/005_add_reporting_indexes.sql)

The project setup file explains the expected order and the connection requirements. In a clean development database, run each file once in numerical order. For example, from a shell with `DATABASE_URL` already set:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 \
  -f project/migrations/001_create_reference_tables.sql \
  -f project/migrations/002_create_sales_orders.sql \
  -f project/migrations/003_create_sales_order_items.sql \
  -f project/migrations/004_create_payment_events.sql \
  -f project/migrations/005_add_reporting_indexes.sql
```

The `ON_ERROR_STOP` option makes psql stop when a script reports an error. Each file owns its transaction boundary with `BEGIN` and `COMMIT`. If a migration framework wraps scripts in transactions automatically, remove the explicit transaction wrapper or configure the runner so that the transaction is not nested.

These files are a learning project's migration sequence. In a shared environment, use the migration runner's version ledger and locking so that a migration is applied once and concurrent deployers do not race. Do not rerun an already applied migration against a database that already contains its objects.

![Northstar schema build and verification workflow](../assets/09-northstar-schema-build-and-verify.svg)

## Inspect the resulting schema

After the migrations run, inspect the schema and tables:

```sql
SELECT
    table_schema,
    table_name
FROM information_schema.tables
WHERE table_schema = 'northstar'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

Expected tables:

| Table |
|---|
| `customer` |
| `payment_event` |
| `product` |
| `sales_order` |
| `sales_order_item` |
| `store` |

Inspect constraints:

```sql
SELECT
    conrelid::regclass AS table_name,
    conname AS constraint_name,
    contype AS constraint_type
FROM pg_constraint
WHERE connamespace = 'northstar'::regnamespace
ORDER BY table_name, constraint_name;
```

PostgreSQL uses constraint type codes such as `p` for primary key, `f` for foreign key, `u` for unique, and `c` for check. Use catalogue results to verify what was created rather than relying only on the migration text.

## Insert a small reference example

After the schema exists, create a store and product and capture their generated identifiers:

```sql
INSERT INTO northstar.store (store_code, store_name)
VALUES ('ST-001', 'Northstar Central')
RETURNING store_id;

INSERT INTO northstar.product (
    sku,
    product_name,
    category,
    current_catalogue_price
)
VALUES (
    'SKU-1001',
    'Everyday Notebook',
    'Stationery',
    120.00
)
RETURNING product_id;
```

The generated IDs in your database may differ from anyone else's. Use the returned IDs in later inserts rather than assuming that the first row will always receive identifier 1. Sequence values are not guaranteed to be gapless.

Create a customer reference only when one is known:

```sql
INSERT INTO northstar.sales_order (
    source_system,
    source_order_ref,
    store_id,
    customer_id,
    order_status,
    created_at
)
VALUES (
    'pos-east',
    'ORDER-9001',
    1,
    NULL,
    'completed',
    TIMESTAMPTZ '2026-01-15 10:30:00+00'
);
```

The numeric store ID above is illustrative. In a real run, replace it with the `store_id` returned by the store insert. The `NULL` customer reference demonstrates a guest order, not a missing or invalid store.

## Understand which rules live where

Not every business rule can be expressed as a table constraint.

| Rule | Enforcement location |
|---|---|
| Each order references one valid store | NOT NULL and foreign key |
| Customer reference may be absent, but if present must exist | Nullable foreign key |
| A SKU is unique | UNIQUE constraint |
| Quantity must be positive | CHECK constraint |
| A discount cannot exceed gross line value | CHECK constraint |
| Each source payment event is imported once | UNIQUE source-system/event reference |
| Completed order has at least one line | Workflow or cross-table validation |
| Total successful refunds do not exceed captures | Reconciliation logic or controlled payment workflow |
| Analyst can read approved reports but cannot update source tables | Roles, grants, views, and permission tests |

A common design mistake is to force every business rule into a `CHECK` constraint. PostgreSQL check constraints validate expressions for the current row. They should not be used to query other rows or tables. Use foreign keys, unique constraints, controlled transactions, and well-designed tests at the appropriate level.

## Migration review and failure handling

Before applying a migration to an important database, ask:

1. Is this a new version, or has the file already been applied?
2. Does each foreign key reference a table created earlier?
3. Are names explicit and unique within their scope?
4. Could any constraint reject historical data that already exists?
5. Which table locks will be acquired and how long might they last?
6. Is the migration transactional in the chosen runner?
7. What evidence will confirm the schema is correct?
8. Is a recovery plan available if the deployment fails?

A development database can be dropped and rebuilt while experimenting. A shared or production database cannot be treated that way. Do not manually delete migration ledger entries or drop tables merely to make a script run again. Investigate the database's actual state and create a corrective migration where necessary.

![From migration files to verified schema](../assets/09-northstar-schema-build-and-verify.svg)

## Practical lab: build the Northstar schema

### Task A — Apply the migration sequence

Create a clean development database and apply migrations 001–005 in order. Capture the successful command output and the database version used.

### Task B — Verify the schema

Run the information-schema query and the `pg_constraint` query. Confirm that all six tables exist, primary keys are present, and the expected foreign keys and checks have been created.

### Task C — Test allowed inserts

Insert:
- Two stores with different store codes.
- One customer reference.
- Two products with different SKUs.
- One completed order linked to a store and the customer.
- One guest order with a NULL customer.
- Two order lines for the first order.
- One successful capture and one failed capture for the first order.

Use `RETURNING` to capture identifiers. Do not hard-code generated IDs.

### Task D — Test rejected data

In a rollback-only test transaction, try:
- A duplicate SKU.
- An order with a non-existent store ID.
- An order item with a zero quantity.
- A negative unit price.
- A discount greater than the gross line amount.
- A payment event with an unsupported event type.
- A duplicate source event reference.

Each invalid insert should fail for the intended constraint. If it succeeds, investigate the schema rather than changing the expected result to make the test pass.

### Task E — Demonstrate historical price preservation

Insert an order item with a selling price different from the product's current catalogue price. Then update the product's current catalogue price. Query the order item and confirm that `unit_price_at_sale` is unchanged.

### Task F — Write a migration record

Document the five filenames, their dependency order, the schema objects each creates, the verification query, the database version, and any issue you encountered. Keep this record for Lesson 5's final evidence pack.

## Knowledge check

**1. Why does the migration sequence create products and stores before orders and order items?**

Because foreign-key constraints can only reference tables that already exist when the child table is created.

**2. Why is `customer_id` nullable on sales orders?**

The business allows guest purchases without an identified customer reference.

**3. Why keep both `current_catalogue_price` and `unit_price_at_sale`?**

The catalogue price describes the product now; the order-line price preserves the selling price used for a historical transaction.

**4. Why use a unique pair of source-system and source-record references?**

The same source reference may be used by different source systems. The pair provides a stable import identity and helps prevent repeated records from being inserted as new events.

**5. Why should order items and payment events be separate tables?**

They have different grains and represent different business facts. Combining their raw rows can multiply both sets of amounts.

**6. Can a CHECK constraint enforce that every completed order has at least one item?**

Not by itself. The rule depends on other rows in another table and needs a transaction workflow, suitable deferred mechanism, or data-quality validation.

**7. Why are identity values not guaranteed to be gapless?**

Identity columns use sequences, and sequence values are not reclaimed when transactions roll back or when allocated values are otherwise unused.

**8. Why should an applied migration file not be edited in place?**

Changing an applied file can cause databases with different histories to diverge. A new corrective migration preserves an auditable sequence.

## Lesson takeaways

- Create tables from agreed entities and grain, not from a convenient spreadsheet layout.
- Use primary keys for internal identity and unique natural/source keys for business identity.
- Use foreign keys and named checks to enforce row-level integrity.
- Preserve historical selling prices on order items.
- Keep payment events separate from sales order lines.
- Use a dedicated schema and deliberate data types.
- Apply ordered, versioned migrations only once and verify the resulting catalogue.
- Recognise cross-row business rules that require workflows or reconciliation tests rather than row-level CHECK constraints.

## Further reading

- [PostgreSQL CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html) — table definitions, identity columns, and constraints.
- [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — primary keys, unique constraints, foreign keys, and checks.
- [PostgreSQL numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html) — exact numeric storage.
- [PostgreSQL date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html) — timestamp and time-zone behaviour.
- [PostgreSQL CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) — index creation and operational considerations.
