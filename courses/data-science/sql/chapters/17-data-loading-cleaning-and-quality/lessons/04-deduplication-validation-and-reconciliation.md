---
lesson_id: SQL-CH17-L04
chapter_id: SQL-CH17
course_id: SQL
title: "Deduplication, Validation, and Reconciliation"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 4
tags: [sql, postgresql, deduplication, validation, reconciliation]
---

# Deduplication, Validation, and Reconciliation

## Why This Lesson Matters

An import can contain all expected rows and still be wrong. The same order may appear twice. An identifier may be missing. A repeated source row may be a correction rather than a duplicate. A destination table may already contain a record from an earlier run. If the pipeline simply inserts everything—or silently ignores conflicts—the final table can be incomplete, duplicated, or impossible to audit.

This lesson turns a cleaned candidate set into a controlled promotion process. It defines a deterministic duplicate winner, preserves records that need review, enforces important rules in the destination schema, and compares source and destination results using reconciliation checks.

The central idea is that a trustworthy pipeline must account for every input row. Each record should be accepted, rejected with a reason, classified as a duplicate, or sent for human review. “It disappeared during processing” is not an acceptable outcome.

## Learning Objectives

You will learn to:

- Distinguish repeated rows from duplicate business entities.
- Rank duplicate candidates using a documented and deterministic ordering.
- Separate accepted, rejected, duplicate, and review queues.
- Enforce uniqueness and required values in the curated destination.
- Use ON CONFLICT intentionally for repeatable promotion.
- Reconcile counts and numeric totals between source, accepted, and destination data.
- Record enough evidence to explain the result of an import batch.

## Prerequisites

Complete Lessons 1–3. You should understand staging, CTEs, ROW_NUMBER, unique constraints, transactions, INSERT, and aggregate queries.

## Define the Business Key Before Deduplicating

A duplicate rule is only as good as its key. If one row represents an order, source_order_id may be a suitable business key. If one row represents an order line, the key may need both order ID and line number. The key must reflect the grain established during profiling.

Do not use every column as the duplicate key by default. Two legitimate transactions can have the same customer, amount, and date. Conversely, two versions of one order can differ in status or timestamp while still representing the same business order.

A **duplicate candidate** is a set of rows sharing the proposed business key. The pipeline then applies a documented decision rule to select a survivor or send the group to review.

## Select a Winner Deterministically

ROW_NUMBER can rank rows inside each duplicate group. The ORDER BY must express a defensible priority, and the final tie-breaker must make the ordering deterministic.

![Duplicate resolution ranks records by source priority, recency, and a stable tie-breaker.](../assets/13-dedupe-with-deterministic-winner.svg)

For example, suppose the source supplies an update timestamp and the business has confirmed that the latest source update is authoritative. The staging row identifier can break remaining ties:

~~~sql
WITH keyed AS (
    SELECT
        staging_row_id,
        NULLIF(lower(btrim(source_order_id)), '') AS business_key,
        customer_email,
        order_date_text,
        amount_text,
        status_text,
        loaded_at
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
),
ranked AS (
    SELECT
        *,
        row_number() OVER (
            PARTITION BY business_key
            ORDER BY loaded_at DESC, staging_row_id DESC
        ) AS duplicate_rank
    FROM keyed
    WHERE business_key IS NOT NULL
)
SELECT *
FROM ranked
ORDER BY business_key, duplicate_rank;
~~~

This example uses load time as a stand-in because the staging schema has no source update timestamp. In a real dataset, prefer the source's authoritative version or modified-at field. A later arrival is not necessarily a better record: it could be a stale replay. Document the ordering rule, including the tie-breaker.

Do not delete losing rows immediately. Store them in a duplicate-review table or label them in a batch result table. Retention lets the team inspect conflicting amounts, status changes, and source corrections later.

Rows without a business key cannot be safely grouped. Route them to a missing-key quarantine rather than assigning them all the same NULL key and choosing one winner.

## Separate Validation Outcomes

A practical promotion process has separate lanes:

- **Accepted:** all required technical and business checks pass.
- **Rejected:** a deterministic rule proves that the row is not acceptable.
- **Duplicate:** another row has been selected as the representative for the same business key.
- **Review:** the rule cannot safely decide, or the source conflicts with established expectations.

![Rows move to accepted, rejected, duplicate, and human-review outcomes with reasons.](../assets/14-validation-and-quarantine-lanes.svg)

A quarantine table should preserve the source row key, batch, raw values or a reference to them, the failed rule, and the time of decision. Avoid a table that only stores a free-form error message. A stable rule identifier helps group and resolve recurring issues.

For a simple missing-key quarantine, a query can identify records without altering staging:

~~~sql
SELECT
    staging_row_id,
    batch_id,
    source_order_id,
    'ORDER-ID-001' AS rule_id,
    'Source order identifier is missing or blank' AS reason
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(source_order_id), '') IS NULL;
~~~

For larger pipelines, materialise each outcome so that counts and review queues are reproducible. The raw staging record should remain available even after a quarantine decision.

## Materialise Candidate and Outcome Records

The examples below use two batch-scoped tables. The candidate table holds typed rows that have passed the cleaning rules and duplicate decision. The outcome table stores one final disposition for every staged row. The rule identifier and reason explain rejected and review decisions.

~~~sql
CREATE TABLE accepted_order_candidates (
    batch_id text NOT NULL,
    source_order_id text NOT NULL,
    customer_email text,
    order_date date NOT NULL,
    amount numeric(12,2) NOT NULL CHECK (amount >= 0),
    status text NOT NULL,
    PRIMARY KEY (batch_id, source_order_id)
);

CREATE TABLE order_batch_outcomes (
    batch_id text NOT NULL,
    staging_row_id bigint NOT NULL,
    disposition text NOT NULL CHECK (
        disposition IN ('accepted', 'rejected', 'duplicate', 'review')
    ),
    rule_id text,
    reason text,
    decided_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (batch_id, staging_row_id)
);
~~~

Populate these tables from the validated candidate pipeline and the classification rules established in Lessons 2 and 3. Do not write an accepted disposition until the corresponding candidate row is ready for promotion. If multiple validation rules fire for one row, retain all rule-level findings in a separate detail table or define a documented priority for the single final disposition shown here.

## Enforce the Curated Table's Contract

The curated table should express the rules that must always be true:

~~~sql
CREATE TABLE curated_orders (
    source_order_id text PRIMARY KEY,
    customer_email text,
    order_date date NOT NULL,
    amount numeric(12,2) NOT NULL CHECK (amount >= 0),
    status text NOT NULL CHECK (
        status IN ('new', 'processing', 'shipped', 'delivered', 'cancelled')
    ),
    source_batch_id text NOT NULL,
    curated_at timestamptz NOT NULL DEFAULT now()
);
~~~

The primary key prevents more than one curated row with the same source order ID. NOT NULL prevents required fields from being absent. CHECK limits amount and status to the agreed domain. These rules protect the destination even if a future import script contains a bug.

Remember that a uniqueness constraint does not automatically decide how to handle missing values. PostgreSQL's ordinary UNIQUE rules treat NULL values as distinct by default, so a nullable unique column can hold multiple NULLs. A primary key avoids this problem by requiring a non-NULL key.

## Promote with an Explicit Conflict Policy

After validation and duplicate resolution, an accepted candidate can be inserted. ON CONFLICT can make reprocessing safe when the chosen key and update policy are deliberate.

~~~sql
INSERT INTO curated_orders (
    source_order_id, customer_email, order_date,
    amount, status, source_batch_id
)
SELECT
    source_order_id, customer_email, order_date,
    amount, status, batch_id
FROM accepted_order_candidates
WHERE batch_id = 'orders-2026-12-31-a'
ON CONFLICT (source_order_id)
DO UPDATE SET
    customer_email = EXCLUDED.customer_email,
    order_date = EXCLUDED.order_date,
    amount = EXCLUDED.amount,
    status = EXCLUDED.status,
    source_batch_id = EXCLUDED.source_batch_id,
    curated_at = now();
~~~

The example assumes accepted_order_candidates is a reviewed, typed candidate table with one row per source_order_id. EXCLUDED refers to the proposed row that conflicted. This UPSERT replaces the destination values with the incoming accepted values. That is only correct when the batch is authoritative and older data must be replaced. Some systems should use DO NOTHING, compare source version timestamps, or create a conflict-review task instead.

Avoid adding ON CONFLICT DO NOTHING just to make a load finish. It can hide the fact that a different incoming record collided with an existing key. A conflict is information; decide what it means.

## Reconcile Counts and Measures

Reconciliation compares what entered the pipeline with what left it. At minimum, account for source rows, accepted rows, rejected rows, duplicates, and review rows. The outcome categories should be mutually exclusive for a simple accounting equation:

**Landed rows = accepted + rejected + duplicate + review**

If a row can trigger more than one rule, define which outcome has priority or store rule-level findings separately from the single final disposition.

![Reconciliation compares landed, accepted, quarantined, duplicate, and curated control totals.](../assets/15-reconciliation-control-totals.svg)

A batch summary can be built from an outcome table:

~~~sql
SELECT
    batch_id,
    count(*) AS classified_rows,
    count(*) FILTER (WHERE disposition = 'accepted') AS accepted_rows,
    count(*) FILTER (WHERE disposition = 'rejected') AS rejected_rows,
    count(*) FILTER (WHERE disposition = 'duplicate') AS duplicate_rows,
    count(*) FILTER (WHERE disposition = 'review') AS review_rows,
    count(*) FILTER (WHERE disposition = 'accepted')
      + count(*) FILTER (WHERE disposition = 'rejected')
      + count(*) FILTER (WHERE disposition = 'duplicate')
      + count(*) FILTER (WHERE disposition = 'review') AS accounted_rows
FROM order_batch_outcomes
WHERE batch_id = 'orders-2026-12-31-a'
GROUP BY batch_id;
~~~

Compare amount totals carefully. The source may contain invalid text, duplicates, or multiple grains. Reconcile the raw source total only after defining how invalid and duplicate amounts should be treated. For accepted rows, compare the sum of validated amounts before and after promotion:

~~~sql
SELECT
    (SELECT sum(amount) FROM accepted_order_candidates
     WHERE batch_id = 'orders-2026-12-31-a') AS accepted_total,
    (SELECT sum(amount) FROM curated_orders
     WHERE source_batch_id = 'orders-2026-12-31-a') AS curated_total;
~~~

This equality is expected only if every accepted row for the batch was promoted and the target policy does not exclude or rewrite amounts. If the two values differ, investigate; do not simply adjust one side to match.

Also reconcile keys in both directions:

~~~sql
SELECT source_order_id
FROM accepted_order_candidates
WHERE batch_id = 'orders-2026-12-31-a'
EXCEPT
SELECT source_order_id
FROM curated_orders
WHERE source_batch_id = 'orders-2026-12-31-a';
~~~

This query depends on the target batch field recording the most recent batch that wrote the row. If a row can be updated by a later batch, use a separate promotion history table rather than treating the current row as a permanent history record.

## Make Reprocessing Auditable

A robust import run should be repeatable. Give every batch a stable identifier, record the source file and rule-set version, and store the start/end time, input rows, accepted rows, rejected rows, duplicate count, and reconciliation result.

Keep separate histories for source arrivals and destination changes. A curated row tells you the current state; it does not necessarily tell you every source value and decision that produced it. For important pipelines, record the source row ID, batch ID, mapping version, and promotion timestamp in an audit table.

![A curated write is protected by a unique business key and a recorded batch decision.](../assets/16-curated-upsert-with-constraints.svg)

Run the final promotion inside a transaction when the workflow needs all-or-nothing behaviour. Validate that the candidate set has one row per target key, inspect the intended UPDATE/INSERT counts, run the promotion, and reconcile before COMMIT. If an assertion fails, ROLLBACK and preserve the failed batch for correction.

## Common Mistakes

- **Deduplicating before defining grain.** Repeated identifiers may represent legitimate child rows.
- **Choosing a winner without deterministic ordering.** Tied values may produce inconsistent results.
- **Deleting duplicates immediately.** The source conflict may be a correction that needs investigation.
- **Using DO NOTHING for every conflict.** A conflicting value can be meaningful and should not disappear silently.
- **Treating NULL as an ordinary unique value.** PostgreSQL's default unique NULL behaviour may differ from the business rule.
- **Reconciling only row counts.** Counts can match while amounts, keys, or category totals differ.
- **Overwriting current rows as if they were history.** Use batch and promotion history when lineage matters.

## Practice Exercises

**Exercise A.** Rank repeated order IDs so that the most recently loaded record wins, with staging_row_id as a stable tie-breaker.

**Exercise B.** Explain why records with blank order IDs should not all be grouped into one duplicate partition.

**Exercise C.** A second import contains the same order ID but a different amount. Why is DO NOTHING not automatically safe?

**Exercise D.** State the batch accounting equation and name two additional reconciliation checks beyond counts.

## Worked Answers

~~~sql
SELECT
    staging_row_id,
    source_order_id,
    row_number() OVER (
        PARTITION BY lower(btrim(source_order_id))
        ORDER BY loaded_at DESC, staging_row_id DESC
    ) AS duplicate_rank
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(source_order_id), '') IS NOT NULL;
~~~

**B.** NULL or blank identifiers do not identify an entity. Grouping them together would falsely declare unrelated rows duplicates. Quarantine them under a missing-key rule.

**C.** The incoming amount may be a correction, an error, or a stale replay. The pipeline must compare source version/provenance and apply a documented conflict policy.

**D.** Landed rows must equal accepted + rejected + duplicate + review when the dispositions are mutually exclusive. Additional checks include comparing accepted and curated amount totals, comparing business keys in both directions, and validating category totals or date ranges.

## Operational Checklist

Before promotion, prove that the accepted candidate set contains no NULL business keys and no repeated destination keys. Verify that each required typed column is populated and that every CHECK condition is satisfied. Record the chosen winner for each duplicate group and retain the losing rows with their reasons. A reviewer should be able to answer “why was this row selected?” without reverse-engineering a query written months earlier.

Define what a second run means. Reprocessing the same batch should normally produce the same outcomes, not additional business events. A corrected source file should have a new version or batch identifier and an explicit rule for superseding the earlier load. A late-arriving update should be compared using source version or event time, not merely arrival order.

Reconciliation must use the same business grain on both sides. Compare accepted keys and destination keys, accepted counts and destination counts, and numeric control totals with the same inclusion rules. When a mismatch exists, isolate the affected keys and classify the cause: rejected conversion, duplicate selection, missing promotion, conflict policy, or destination-side change. Never make a control total balance by deleting unexplained rows.

## Summary

Deduplication begins with the dataset's grain and a confirmed business key. Rank candidates with a documented and deterministic order; preserve losing rows and uncertain conflicts for review. The curated schema should enforce non-null, uniqueness, and domain rules. UPSERT must express a deliberate conflict policy. Reconciliation then proves that every landed row has an outcome and that accepted records and measures reached the destination as expected.

## Key Terminology

- **Duplicate candidate:** Rows that share a proposed business key and need a decision.
- **Deterministic ordering:** A complete ordering rule that produces repeatable ranking.
- **Quarantine:** A retained area for rejected or unresolved records.
- **Disposition:** The final outcome assigned to an input row.
- **UPSERT:** Insert a row or update the existing row that conflicts with a chosen unique key.
- **Reconciliation:** Comparing input, processing outcomes, and destination results.
- **Control total:** A count or numeric measure used to verify a batch.
- **Lineage:** The recorded path from a source value through transformations and promotion.

## Knowledge Check

1. Why should the dataset grain be defined before deduplication?
2. What makes a ROW_NUMBER ordering deterministic?
3. Why should duplicate losers be retained?
4. What does a primary key enforce that a nullable UNIQUE column may not?
5. What does EXCLUDED refer to in an ON CONFLICT DO UPDATE clause?
6. Why is DO NOTHING not a complete data-quality strategy?
7. State the mutually exclusive batch accounting equation.
8. Name two ways to reconcile data beyond row counts.
9. Why may a current curated table not be sufficient as a history of source decisions?
10. What should happen when promotion or reconciliation fails?

## Further Reading

- [PostgreSQL — Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL — INSERT and ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html)
- [PostgreSQL — Window Functions](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL — Combining Queries](https://www.postgresql.org/docs/current/queries-union.html)
