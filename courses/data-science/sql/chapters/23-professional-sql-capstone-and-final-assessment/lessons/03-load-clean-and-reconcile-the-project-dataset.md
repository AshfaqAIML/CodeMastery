---
lesson_id: SQL-CH23-L03
chapter_id: SQL-CH23
course_id: SQL
title: "Load, Clean, and Reconcile the Project Dataset"
status: completed
difficulty: advanced
estimated_minutes: 190
order: 3
tags: [sql, postgresql, capstone, csv, staging, data-quality, quarantine, reconciliation, idempotency]
---

# Load, Clean, and Reconcile the Project Dataset

![Northstar source files flow into raw staging, validation, and the project tables](../assets/10-northstar-ingestion-pipeline.svg)

## Lesson purpose

Lesson 2 created the six destination tables for Northstar Retail. Those tables are deliberately strict: they require valid identifiers, relationships, statuses, quantities, prices, and timestamps. Real CSV exports are rarely that tidy. They may contain extra spaces, inconsistent casing, blank strings, malformed dates, repeated rows, missing references, or values that disagree with earlier exports.

This lesson builds a controlled path from source files to those destination tables. You will preserve the original values in staging, standardise values in a separate step, reject invalid records with a reason, load parent records before child records, and reconcile the result against the source batch.

The central principle is simple: **never make a source row disappear without being able to explain what happened to it**. A row should be loaded, identified as an exact repeat, or quarantined with a specific reason. A successful SQL command is not proof that the data is complete or correct.

Northstar is a fictional teaching project. The example batch contains invented store, product, order, and payment records. It contains no real customer personal information.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why raw source records should be staged before they are inserted into strict destination tables.
- Import CSV files into PostgreSQL while preserving source values and row numbers.
- Normalise codes, identifiers, blank values, booleans, dates, timestamps, and monetary fields.
- Validate records and quarantine invalid rows with structured reason codes.
- Distinguish an exact duplicate from a conflicting duplicate.
- Make repeated imports idempotent without hiding source conflicts.
- Load data in foreign-key dependency order.
- Check missing references and protect historical selling prices.
- Reconcile staged, accepted, rejected, duplicate, and loaded records.
- Document a refresh so another engineer can reproduce and review it.

## Prerequisites

Complete Lessons 1 and 2. You should understand the six Northstar tables, primary and foreign keys, unique constraints, numeric types, timestamps with time zones, transactions, and the distinction between an order, an order line, and a payment event. You should have access to a PostgreSQL development database and the psql command-line client to run the practical lab.

## The source-to-database pipeline

A source CSV is an external representation of business events. It is not automatically a trustworthy database table. Treat ingestion as a sequence of explicit stages:

1. **Receive** — identify the source system, file, export date, and batch.
2. **Stage** — preserve source values and a stable row number as text.
3. **Profile** — inspect counts, blanks, distinct values, ranges, and duplicates.
4. **Validate** — check required fields, formats, allowed values, and relationships.
5. **Quarantine** — retain invalid rows and explain why they were not loaded.
6. **Normalise** — prepare canonical values without overwriting the raw record.
7. **Load** — insert valid rows in parent-to-child order.
8. **Reconcile** — compare input, staged, rejected, duplicate, and destination counts.

![The eight stages of the controlled import process](../assets/11-northstar-validation-stages.svg)

The stages are separate because they answer different questions. Staging asks, “What did the source send?” Validation asks, “Does it meet the rules?” Loading asks, “Can it become a valid project record?” Reconciliation asks, “Can we account for every source row?”

Do not combine all eight stages into one large INSERT that trims values, casts dates, ignores conflicts, and inserts directly into destination tables. Such a statement may be short, but when it fails you cannot tell whether the source value was malformed, a relationship was missing, or an existing record conflicted.

## Prepare a repeatable batch

A **batch** is one identifiable import run. Give it a stable label, for example DEMO-2026-01. The same label should be used by every file in that delivery. Keep the source file name, delivery date, source system, and operator in the run notes.

The supporting files for this lesson are stored under the project directory:

- [Load instructions](../project/load/README.md)
- [Staging tables and safe parsing helpers](../project/load/001_create_staging.sql)
- [Validation and quarantine statements](../project/load/002_validate_and_quarantine.sql)
- [Batch reconciliation query](../project/load/003_reconcile_batch.sql)
- [Stores CSV](../project/data/stores.csv)
- [Customers CSV](../project/data/customers.csv)
- [Products CSV](../project/data/products.csv)
- [Orders CSV](../project/data/orders.csv)
- [Order items CSV](../project/data/order_items.csv)
- [Payment events CSV](../project/data/payment_events.csv)

The sample data is intentionally small enough to inspect manually. It includes two stores, two customer references, three products, four orders (including a guest order and a cancelled order), four order lines, and five payment events. One payment attempt fails; a successful refund is recorded as a separate event.

### Register the batch

Create a batch record before importing its files:

~~~sql
INSERT INTO northstar_stage.import_batch (
    batch_id,
    source_label
)
VALUES (
    'DEMO-2026-01',
    'Northstar fictional January teaching export'
);
~~~

The batch table prevents an unexplained batch identifier from appearing in staging. In a repeat run, do not blindly insert the same batch metadata again. Decide whether the operator is resuming the same delivery or importing a new delivery. A resumed delivery should reuse its identifier and be reconciled against its existing staging rows.

### Import the CSV files

The staging schema uses text columns for source fields. This is deliberate. If a CSV contains a date such as 31/02/2026, a direct timestamp conversion can abort a bulk import before the invalid source row is recorded. Text staging preserves the original value so that a validation step can identify and quarantine it.

With the project directory as the working directory, the psql commands look like this:

~~~sql
\copy northstar_stage.store_raw (batch_id, source_row_no, store_code, store_name, is_active) FROM 'data/stores.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.customer_raw (batch_id, source_row_no, customer_reference) FROM 'data/customers.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.product_raw (batch_id, source_row_no, sku, product_name, category, current_catalogue_price, is_active) FROM 'data/products.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.order_raw (batch_id, source_row_no, source_system, source_order_ref, store_code, customer_reference, order_status, currency_code, created_at) FROM 'data/orders.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.order_item_raw (batch_id, source_row_no, source_system, source_order_ref, line_number, sku, quantity, unit_price_at_sale, line_discount_amount) FROM 'data/order_items.csv' WITH (FORMAT csv, HEADER true)
\copy northstar_stage.payment_event_raw (batch_id, source_row_no, source_system, source_event_ref, order_source_system, order_source_ref, event_type, event_outcome, event_amount, occurred_at) FROM 'data/payment_events.csv' WITH (FORMAT csv, HEADER true)
~~~

These are psql meta-commands, not SQL statements sent by an ordinary application driver. The backslash COPY command reads a file from the client machine. A server-side COPY statement instead reads from a file visible to the database server and requires different privileges.

The files include batch ID and source row number columns. In a production ingestion system, the row number should be assigned deterministically by the ingestion process and retained alongside the original filename or object identifier. A row number alone is not globally unique; it is meaningful together with the batch and entity/file.

## Preserve raw values and create a quarantine

A **staging table** is a temporary or persistent landing area between an external source and the final data model. Staging is not a substitute for the destination schema. Its job is to preserve input and make validation observable.

The supporting script creates a separate northstar_stage schema with:
- one raw table for each incoming entity/file;
- an import_batch record for the delivery;
- a quarantine table with batch, entity, source row number, reason code, explanation, and raw JSON payload;
- safe parsing functions that return NULL instead of aborting when a source value cannot be converted.

![Raw staging is preserved while failed rows are routed to quarantine](../assets/12-northstar-quarantine-path.svg)

A quarantine is not a delete bin. It is a reviewable record of a source row that did not meet the loading contract. Preserve enough information to correct the source or explain why the row was excluded. Never replace the original source value with a corrected value and then pretend that the source was clean.

### Profile before changing values

Start with simple counts and distinct-value checks:

~~~sql
SELECT
    COUNT(*) AS staged_rows,
    COUNT(*) FILTER (WHERE NULLIF(btrim(store_code), '') IS NULL)
        AS blank_store_codes,
    COUNT(DISTINCT upper(btrim(store_code))) AS distinct_normalised_codes
FROM northstar_stage.store_raw
WHERE batch_id = 'DEMO-2026-01';
~~~

Inspect the source values before deciding how to clean them:

~~~sql
SELECT
    order_status,
    COUNT(*) AS row_count
FROM northstar_stage.order_raw
WHERE batch_id = 'DEMO-2026-01'
GROUP BY order_status
ORDER BY row_count DESC, order_status;
~~~

A profile can reveal that a status appears as Completed, completed, and COMPLETED. It does not prove that every variation has the same business meaning. Agree on the allowed values first, then standardise accepted variations to one canonical value.

## Normalise carefully

Normalisation converts different source representations into a predictable form. It should be explicit, repeatable, and documented. A typical expression is:

~~~sql
upper(btrim(source_code))
~~~

For a controlled code such as a store identifier or SKU, trimming outer whitespace and using uppercase may be appropriate. Do not apply uppercase to every text field automatically. A product name or category may be case-sensitive for display or may have a controlled vocabulary of its own.

### Blank strings and NULL

A blank string and SQL NULL are not the same value.

- NULL means the source value is absent or unknown.
- An empty string means the source supplied a string containing no characters.
- A string containing spaces is not empty until those spaces are trimmed.

Use NULLIF after trimming when the business rule treats a blank as absent:

~~~sql
NULLIF(btrim(customer_reference), '') AS customer_reference
~~~

For a guest order, a blank customer reference is intentionally converted to NULL. For a store code, product SKU, order reference, or payment event reference, a blank value is invalid and must be quarantined. Do not turn every blank into NULL and hope a later foreign key will catch it.

### Numbers and money

Never use floating-point types for the Northstar money fields. The destination schema uses numeric. Use a safe parser in staging, reject non-numeric or out-of-range values, and then apply the destination precision.

~~~sql
northstar_stage.try_numeric(unit_price_at_sale)
~~~

A missing discount may be interpreted as zero only when the source contract says that an omitted discount means no discount. Otherwise quarantine the row. A value of zero is a real numeric value; it is not the same as NULL.

The destination schema expects:
- quantity as numeric(12, 3), greater than zero;
- historical unit price as numeric(12, 2), zero or greater;
- line discount as numeric(12, 2), zero or greater and no greater than gross line value;
- payment event amount as numeric(12, 2), strictly greater than zero.

Check both range and decimal scale before insertion. For example, a source unit price with three meaningful decimal places cannot be stored faithfully in numeric(12, 2); PostgreSQL may round it during assignment. Quarantine it or apply an explicitly approved rounding rule before loading. Similarly, reject values whose integer part exceeds the destination precision. Do not silently rely on destination-column coercion to clean a source value.

### Dates and timestamps

The Northstar destination uses timestamptz. A source timestamp should carry an offset or be interpreted using a documented source time zone. The batch's reporting calendar is UTC. A local timestamp without an offset is ambiguous unless the source contract states the time zone.

The safe parser in the staging script accepts values PostgreSQL can interpret as timestamptz and returns NULL for invalid values. The source contract and validation checks also require an explicit UTC marker or numeric offset (for example, Z or +05:30); otherwise PostgreSQL could interpret an offset-free value using the session time zone. Review the raw value and record a rejection reason when parsing fails. Do not assume every CSV timestamp is already UTC just because the database server uses UTC.

Use half-open UTC reporting windows later in the course: greater than or equal to the start instant and less than the next period's start instant. This avoids relying on artificial end-of-day values.

## Validate and quarantine invalid rows

Validation should happen before insertion into the strict destination tables. At minimum, validate required identifiers, allowed status values, currency, positive quantities, non-negative monetary values, date parsing, and references to parent rows.

The provided validation script handles the basic field and format checks, including the destination numeric precision and explicit timestamp offset rules. It records the first applicable issue for each row. The following example shows the pattern:

~~~sql
INSERT INTO northstar_stage.quarantine (
    batch_id,
    entity_name,
    source_row_no,
    reason_code,
    reason_detail,
    raw_payload
)
SELECT
    batch_id,
    'order_item',
    source_row_no,
    'invalid_quantity',
    'Quantity must parse as a number greater than zero.',
    to_jsonb(s)
FROM northstar_stage.order_item_raw AS s
WHERE batch_id = 'DEMO-2026-01'
  AND (
      northstar_stage.try_numeric(quantity) IS NULL
      OR northstar_stage.try_numeric(quantity) <= 0
  )
ON CONFLICT DO NOTHING;
~~~

A practical validation rule should answer three questions: which row failed, which rule failed, and what source values were received? Avoid a generic “bad row” reason that forces the next engineer to rediscover the issue.

Validation should not be limited to data types. A numeric quantity of -3 is parseable but invalid. A currency code of USD is text but violates this project's INR-only scope. A status of pending is a string but is outside the allowed order status list. A correctly formatted timestamp for an impossible business date may still need source review.

### Validate parent references

A syntactically valid order can still refer to a store that does not exist. The same is true for an order item referring to an unknown SKU or an event referring to an unknown order.

Load or validate reference records first. Then check child references against the destination tables before loading them:

~~~sql
SELECT
    o.source_row_no,
    o.source_order_ref,
    o.store_code
FROM northstar_stage.order_raw AS o
LEFT JOIN northstar.store AS s
    ON s.store_code = upper(btrim(o.store_code))
WHERE o.batch_id = 'DEMO-2026-01'
  AND s.store_id IS NULL;
~~~

The result is a list of order rows whose store reference cannot be resolved. Send those rows to quarantine with a reason such as missing_store_reference. Repeat the same idea for optional customer references, product SKUs, order references, and payment-event order references.

An empty customer reference is allowed for a guest order. A non-empty customer reference that does not match a customer row is not a guest order; it is an unresolved reference and must be investigated.

### Quarantine instead of deleting

Do not use DELETE to make a batch appear clean. The quarantine record is the evidence that a row was received and rejected. If an operator corrects the source file, import a new version or a new batch and retain the old batch's result. This creates an audit trail and makes repeated runs explainable.

## Detect duplicates without hiding conflicts

A **duplicate** is not always an error. A source system may resend the exact same record when an export is repeated. That is an exact duplicate. A source may also reuse the same identifier with a changed quantity, amount, timestamp, or status. That is a conflicting duplicate and must not be silently ignored.

### Find repeated source keys

For orders, the stable source identity is (source_system, source_order_ref). For payment events, it is (source_system, source_event_ref). Check the incoming batch before inserting:

~~~sql
SELECT
    upper(btrim(source_system)) AS source_system,
    btrim(source_order_ref) AS source_order_ref,
    COUNT(*) AS occurrences,
    COUNT(DISTINCT jsonb_build_object(
        'store_code', upper(btrim(store_code)),
        'customer_reference', NULLIF(btrim(customer_reference), ''),
        'order_status', lower(btrim(order_status)),
        'currency_code', upper(btrim(currency_code)),
        'created_at', btrim(created_at)
    )) AS distinct_payloads
FROM northstar_stage.order_raw
WHERE batch_id = 'DEMO-2026-01'
GROUP BY
    upper(btrim(source_system)),
    btrim(source_order_ref)
HAVING COUNT(*) > 1;
~~~

Interpret the result:
- occurrences greater than one and distinct_payloads equal to one means the same normalised payload was repeated;
- distinct_payloads greater than one means the same source identity carries conflicting content.

The exact payload comparison should include every business field that defines the source record. It should exclude ingestion metadata such as the file row number and the time the row was staged. For larger projects, use a canonical JSON representation or a versioned payload hash, but keep the original columns available for investigation.

### Compare with records already loaded

A repeated batch may contain a source key already present in the target table. Compare the incoming normalised business payload with the existing row before deciding what to do.

- Same key and same business values: exact repeat; count it and leave the existing row unchanged.
- Same key but different business values: conflict; quarantine it and investigate the source.
- New key: eligible for insertion if all other validation rules pass.

Do not use a blind ON CONFLICT DO NOTHING as your complete duplicate strategy. It prevents a unique-key error, but it cannot tell you whether the second payload was identical or contradictory. The unique constraint in Lesson 2 is the final protection; your import process must explain the conflict before it reaches that constraint.

For order items, the destination uniqueness rule is one line number per order. For a staged source line, identify its parent order by source system and order reference, then compare the line number and product/quantity/price/discount values. For products, the SKU is the natural key. For stores and customers, use the agreed store code and customer reference. Define the comparison fields for each entity rather than relying on an arbitrary row order.

![Exact repeated payloads are no-ops; conflicting payloads are quarantined](../assets/13-northstar-duplicate-decision.svg)

## Load in dependency order

The foreign-key model decides the loading sequence. Load parents before children:

![The Northstar parent-to-child load sequence](../assets/14-northstar-load-dependencies.svg)

1. Stores, customers, and products.
2. Sales orders.
3. Sales order items.
4. Payment events.

A product must exist before an order item can reference it. An order must exist before an item or payment event can reference it. Store and optional customer references must exist before the order can be inserted.

Use one transaction for a logically related load unit when practical. A failed child load should not leave an unexplained half-loaded batch. For large files, process controlled chunks and record each chunk's outcome rather than holding one enormous transaction open.

### Load a reference table

After validation and duplicate classification, standardise the rows and insert only eligible store records:

~~~sql
INSERT INTO northstar.store (store_code, store_name, is_active)
SELECT
    upper(btrim(store_code)),
    btrim(store_name),
    northstar_stage.try_boolean(is_active)
FROM northstar_stage.store_raw
WHERE batch_id = 'DEMO-2026-01'
  AND NULLIF(btrim(store_code), '') IS NOT NULL
  AND NULLIF(btrim(store_name), '') IS NOT NULL
  AND northstar_stage.try_boolean(is_active) IS NOT NULL
ON CONFLICT (store_code) DO NOTHING;
~~~

This pattern is safe only after the import has classified existing keys and confirmed that any conflict is an exact repeat. It is shown here to illustrate the insert shape, not as a substitute for conflict detection. If a store code already exists with a different name or active state, quarantine the incoming record rather than treating it as an exact repeat.

### Load orders using reference joins

An order's external store code and customer reference must be resolved to internal IDs. The internal identity values are database implementation details; source files should not be expected to know them.

~~~sql
INSERT INTO northstar.sales_order (
    source_system,
    source_order_ref,
    store_id,
    customer_id,
    order_status,
    currency_code,
    created_at
)
SELECT
    upper(btrim(o.source_system)),
    btrim(o.source_order_ref),
    s.store_id,
    c.customer_id,
    lower(btrim(o.order_status)),
    upper(btrim(o.currency_code)),
    northstar_stage.try_timestamptz(o.created_at)
FROM northstar_stage.order_raw AS o
JOIN northstar.store AS s
    ON s.store_code = upper(btrim(o.store_code))
LEFT JOIN northstar.customer AS c
    ON c.customer_reference = NULLIF(btrim(o.customer_reference), '')
WHERE o.batch_id = 'DEMO-2026-01';
~~~

The LEFT JOIN is intentional: NULL customer_reference remains a valid guest order. The INNER JOIN to store ensures that an order without a valid store cannot enter the destination. In a complete load job, add the validation filter, duplicate preflight, source batch restriction, and an explicit conflict policy before executing this insert.

### Preserve the historical line values

Order items must use the price and discount from the source order line. Do not join to the product table to replace the source selling price with current_catalogue_price.

~~~sql
INSERT INTO northstar.sales_order_item (
    order_id,
    line_number,
    product_id,
    quantity,
    unit_price_at_sale,
    line_discount_amount
)
SELECT
    o.order_id,
    northstar_stage.try_integer(i.line_number),
    p.product_id,
    northstar_stage.try_numeric(i.quantity),
    northstar_stage.try_numeric(i.unit_price_at_sale),
    COALESCE(northstar_stage.try_numeric(i.line_discount_amount), 0)
FROM northstar_stage.order_item_raw AS i
JOIN northstar.sales_order AS o
    ON o.source_system = upper(btrim(i.source_system))
   AND o.source_order_ref = btrim(i.source_order_ref)
JOIN northstar.product AS p
    ON p.sku = upper(btrim(i.sku))
WHERE i.batch_id = 'DEMO-2026-01';
~~~

The COALESCE in this example is valid only if the source contract explicitly defines a blank line discount as zero. If a blank discount means “unknown”, quarantine it instead. The source data contract decides; SQL should not invent a business meaning.

### Load payment events separately

Payment events are joined to orders using the stable source order key. Their amounts remain positive. Event type and outcome determine the sign used later by reporting queries.

~~~sql
INSERT INTO northstar.payment_event (
    order_id,
    source_system,
    source_event_ref,
    event_type,
    event_outcome,
    event_amount,
    occurred_at
)
SELECT
    o.order_id,
    upper(btrim(p.source_system)),
    btrim(p.source_event_ref),
    lower(btrim(p.event_type)),
    lower(btrim(p.event_outcome)),
    northstar_stage.try_numeric(p.event_amount),
    northstar_stage.try_timestamptz(p.occurred_at)
FROM northstar_stage.payment_event_raw AS p
JOIN northstar.sales_order AS o
    ON o.source_system = upper(btrim(p.order_source_system))
   AND o.source_order_ref = btrim(p.order_source_ref)
WHERE p.batch_id = 'DEMO-2026-01';
~~~

Again, run the validation, duplicate, and missing-reference checks first. Do not let an INNER JOIN silently discard an unresolved source row. Count and quarantine unmatched rows before the insert.

## Reconcile the batch

Reconciliation is the proof that each received source row has an accounted-for outcome. A basic batch summary should show, for every entity file:

- staged rows received;
- rows rejected into quarantine;
- valid candidate rows;
- exact duplicates within the batch;
- conflicting duplicates;
- rows newly inserted;
- exact repeats already present in the destination;
- unresolved references.

For a simple first check, compare raw row counts with quarantine counts:

~~~sql
SELECT
    'store' AS entity_name,
    COUNT(*) AS staged_rows,
    COUNT(DISTINCT q.source_row_no) AS quarantined_rows
FROM northstar_stage.store_raw AS s
LEFT JOIN northstar_stage.quarantine AS q
    ON q.batch_id = s.batch_id
   AND q.entity_name = 'store'
   AND q.source_row_no = s.source_row_no
WHERE s.batch_id = 'DEMO-2026-01'
GROUP BY s.batch_id;
~~~

The supporting reconciliation file reports counts for all six entity types. It is a starting point, not a full accounting ledger. Extend it with the exact-repeat, conflict, and inserted counts produced by your own loading process. Count distinct source rows when one row can have more than one quarantine reason.

A useful invariant for each input file is:

**staged rows = rejected rows + exact duplicate rows + new rows eligible for loading + unresolved rows**

The categories must be mutually exclusive in your batch report. Do not subtract the same duplicate twice because it also failed another validation. Decide the order of classification and record one final outcome per source row, while retaining all validation details.

### Check relational completeness

After loading, search for broken relationships with anti-joins. For example, every loaded order item should resolve to a product:

~~~sql
SELECT i.order_item_id
FROM northstar.sales_order_item AS i
LEFT JOIN northstar.product AS p
    ON p.product_id = i.product_id
WHERE p.product_id IS NULL;
~~~

A foreign key should make this result empty. Similar checks are useful for order-to-store, order-to-customer when customer_id is not NULL, item-to-order, and payment-event-to-order. These queries are still valuable: they document the expected relationship and can detect problems if constraints are disabled or data is moved through an unsafe process.

### Reconcile business measures, not only row counts

Row counts can agree while values are wrong. Reconcile the measures defined in Lesson 1:

~~~sql
SELECT
    COUNT(DISTINCT o.order_id) FILTER (
        WHERE o.order_status = 'completed'
    ) AS completed_orders,
    SUM(
        ROUND(
            i.quantity * i.unit_price_at_sale
            - i.line_discount_amount,
            2
        )
    ) FILTER (
        WHERE o.order_status = 'completed'
    ) AS net_merchandise_sales
FROM northstar.sales_order AS o
JOIN northstar.sales_order_item AS i
    ON i.order_id = o.order_id
WHERE o.created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'
  AND o.created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00';
~~~

Payment activity must be reconciled separately. Successful captures add to payment activity; successful refunds and reversals subtract; failed events contribute zero. Do not join raw payment events to raw order items and sum both measures in one query. That would multiply rows when an order has several lines and several events.

For the sample batch, the completed order merchandise totals are:
- ORDER-9001: 2 × INR 110.00 less INR 10.00, plus 3 × INR 18.00 = INR 264.00.
- ORDER-9002: 1 × INR 350.00 less INR 25.00 = INR 325.00.
- ORDER-9003: 5 × INR 20.00 less INR 5.00 = INR 95.00.
- ORDER-9004 is cancelled and contributes no merchandise sales.

The sample payment events include captures of INR 264.00, INR 350.00, and INR 95.00, a successful refund of INR 25.00, and a failed capture attempt of INR 100.00. Net successful payment activity is INR 684.00. The failed attempt contributes zero. This aggregate is separate from the INR 684.00 merchandise total only by coincidence in this example; always calculate and label each measure independently.

## Transactions, retries, and operational controls

A reliable import should have a documented retry policy.

- Keep the same batch ID when resuming the same received delivery.
- Do not append the same file again without checking its batch and row keys.
- Use unique source keys in destination tables as the final protection against repeated business records.
- Compare a conflicting payload with the already loaded record; do not overwrite it automatically.
- Record when a batch started, completed, or failed and who ran it.
- Make validation and reconciliation repeatable so a reviewer can reproduce the result.

For a controlled small batch, a transaction can group the insert steps:

~~~sql
BEGIN;

-- Insert validated reference rows.
-- Verify source-to-target references.
-- Insert validated orders.
-- Insert validated order items.
-- Insert validated payment events.
-- Store batch outcome and reconciliation evidence.

COMMIT;
~~~

If a required check fails, issue ROLLBACK and investigate. For a large import, a single enormous transaction may create excessive locks, WAL, and recovery work. Use documented chunks and checkpoints. A chunk is safe only when it has a stable identity and can be retried without creating duplicates.

Do not update an existing order's date, customer, or status just because a later source file differs. That may be a legitimate correction, a source-system defect, or a conflicting export. The capstone's basic destination model does not yet store source version history. Quarantine the conflict and define a controlled correction policy rather than silently rewriting history.

## Practical lab: import and reconcile Northstar

### Task A — Create staging and import the sample batch

Run the staging script, register DEMO-2026-01, and import all six CSV files. Confirm the staged counts match the files: two stores, two customers, three products, four orders, four order lines, and five payment events.

### Task B — Profile the source

Write queries to count blanks, distinct normalised codes, statuses, currencies, and timestamp parse failures. Inspect any repeated business keys before loading.

### Task C — Validate and quarantine

Run the validation script. Add at least three invalid test rows in a separate test batch: a blank SKU, a zero order-item quantity, and an unsupported payment event type. Confirm each appears in quarantine with its source row and reason.

### Task D — Load in dependency order

Load stores, customers, and products first. Then orders, order items, and payment events. Capture generated identifiers through joins or RETURNING; never assume identity values will be 1, 2, and 3.

### Task E — Test idempotency

Re-run the exact same source batch in a controlled test. Confirm the source identities do not create extra destination records. Then change one value while retaining an existing source key. Confirm that the changed payload is reported as a conflict rather than silently overwriting the existing record.

### Task F — Reconcile

Produce a batch report containing staged, rejected, exact duplicate, conflicting duplicate, inserted, and unresolved counts. Check the merchandise and payment calculations independently. Save the SQL, output, batch label, and any rejected-row notes as capstone evidence.

## Common mistakes

- **Importing directly into final tables:** malformed values fail the load before they can be recorded. Stage raw values first.
- **Converting all blanks to NULL:** a blank customer reference can mean guest purchase, but a blank SKU is invalid.
- **Using floating-point money:** use exact numeric fields and one rounding policy.
- **Assuming local times are UTC:** retain offsets and document the source time zone.
- **Ignoring duplicate conflicts:** a matching key with changed content needs review, not a blind no-op.
- **Loading child rows first:** foreign keys require valid parents to exist.
- **Letting INNER JOIN discard source rows:** anti-join and count missing references before loading.
- **Replacing historical prices with current catalogue prices:** preserve the transaction's unit_price_at_sale.
- **Reconciling only total rows:** verify business measures and relationships as well as counts.
- **Mixing payment and merchandise totals:** keep events and order lines at their own grains.

## Knowledge check

**1. Why stage raw CSV fields as text before converting them?**

To preserve the original input and prevent one malformed value from aborting the entire bulk load before it can be identified and quarantined.

**2. Why is a blank customer reference treated differently from a blank SKU?**

The project explicitly permits a guest order without a customer reference. Every order item must still identify a valid product.

**3. What is the difference between an exact duplicate and a conflicting duplicate?**

An exact duplicate has the same source identity and the same normalised business payload. A conflicting duplicate reuses the identity with different business values and needs investigation.

**4. Why is ON CONFLICT DO NOTHING insufficient as a complete import strategy?**

It avoids a uniqueness error but does not reveal whether an incoming row exactly matches the existing record or carries contradictory values.

**5. Why are stores, customers, and products loaded before order items and payment events?**

Orders and child records rely on their parent records through foreign keys. Parent-first loading makes those relationships resolvable.

**6. Why should unmatched source rows be counted before an INNER JOIN insert?**

An INNER JOIN removes unmatched rows from the result. Without a separate anti-join check, those source records can disappear without an explanation.

**7. Why should payment reconciliation be separate from merchandise reconciliation?**

Payment events and order lines have different grains and business meanings. Joining raw rows can multiply amounts and create false totals.

**8. What does reconciliation add beyond checking whether INSERT statements succeeded?**

It demonstrates that every received row has an outcome and that destination records and business measures agree with the defined source rules.

## Lesson takeaways

- Use a named batch and keep original source values in staging.
- Profile before normalising; document every transformation.
- Convert blanks to NULL only where the business rule supports it.
- Parse numeric and timestamp values safely and quarantine invalid input.
- Check required fields, allowed values, relationships, and business constraints.
- Distinguish exact repeats from conflicting duplicates before applying conflict handling.
- Load reference tables, orders, order items, and payment events in dependency order.
- Preserve historical sale prices and keep payment activity separate from merchandise sales.
- Reconcile row outcomes, referential integrity, and business measures.
- Keep batch evidence so that another engineer can reproduce the import.

## Key terminology

| Term | Meaning |
|---|---|
| Batch | One identified delivery or import run |
| Staging table | A landing table that preserves incoming source values before final validation |
| Normalisation | Converting accepted source values into a consistent representation |
| Quarantine | A retained record of rejected input, including its reason |
| Exact duplicate | A repeated source identity with an equivalent business payload |
| Conflicting duplicate | A repeated source identity with different business content |
| Idempotent import | A repeat run that does not create additional copies of the same business records |
| Reconciliation | Evidence that source rows, load outcomes, relationships, and measures are accounted for |
| Anti-join | A join pattern used to find rows that have no matching parent or reference |
| Source key | A stable identifier supplied by the originating system |

## Further reading

- [PostgreSQL COPY](https://www.postgresql.org/docs/current/sql-copy.html) — loading delimited files and COPY options.
- [PostgreSQL string functions](https://www.postgresql.org/docs/current/functions-string.html) — trimming, case conversion, and NULL handling.
- [PostgreSQL numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html) — exact numeric values and precision.
- [PostgreSQL date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html) — timestamp values and time-zone handling.
- [PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html) — conflict handling and RETURNING.
