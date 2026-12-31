---
lesson_id: SQL-CH17-L02
chapter_id: SQL-CH17
course_id: SQL
title: "Profiling Data Before Cleaning"
status: completed
difficulty: intermediate
estimated_minutes: 105
order: 2
tags: [sql, postgresql, data-quality, profiling, staging]
---

# Profiling Data Before Cleaning

## Why This Lesson Matters

Cleaning without profiling is guessing. A value such as an empty customer email might mean “not collected”, “not required”, or “the export removed it”. A status of Delivered, delivered, and DELIVERED may represent one category with inconsistent spelling—or three values with different meanings. A very large order amount may be an error, a bulk purchase, or a legitimate outlier.

Profiling means measuring the data before deciding what to change. It replaces vague statements such as “the file looks messy” with evidence: 14 blank identifiers, 3 invalid dates, 26 non-standard status labels, and 8 repeated business keys.

The staging table from Lesson 1 is intentionally permissive. This lesson uses it as a source for profiling queries. The goal is not to fix records yet. The goal is to understand the shape, completeness, validity, uniqueness, and business plausibility of the batch.

## Learning Objectives

You will learn to:

- Define the grain of a dataset and identify its candidate business key.
- Measure row counts, NULLs, blank text, distinct values, and duplicate groups.
- Profile categories, numeric ranges, and date patterns.
- Separate missingness from invalidity and business-rule violations.
- Write repeatable profile queries for a named import batch.
- Turn findings into explicit, testable cleaning rules.

## Prerequisites

Complete Lesson 1 and understand COUNT, GROUP BY, CASE, common table expressions, and NULL semantics. The examples use the staging_order_rows table created there.

## Begin with Grain and Identity

Before running queries, state what one row is meant to represent. This is the **grain** of the dataset. For an order export, it might be one row per order, one row per order line, or one row per payment. Those are different datasets. If the grain is unclear, a repeated order identifier may be a legitimate multi-line order rather than a duplicate.

Write the grain in ordinary language before writing SQL:

- One row represents one order.
- source_order_id identifies that order within the source system.
- customer_email may be missing and is not an order identifier.
- An order can have one current status in this export.
- Amount is a currency measure, not an arbitrary text label.

A candidate key is a set of fields expected to identify one row. It is only a candidate until profiling and source documentation support the rule.

## A First Batch Profile

![Profiling begins with row volume, completeness, distinctness, and validity.](../assets/05-profile-before-transform.svg)

Always limit queries to a batch. Otherwise, a profile may combine today's import with previous loads and produce misleading results.

~~~sql
SELECT
    batch_id,
    count(*) AS rows_landed,
    count(*) FILTER (WHERE source_order_id IS NULL) AS missing_order_id,
    count(*) FILTER (
        WHERE source_order_id IS NOT NULL
          AND btrim(source_order_id) = ''
    ) AS blank_order_id,
    count(DISTINCT NULLIF(btrim(source_order_id), '')) AS distinct_order_ids,
    count(*) FILTER (WHERE customer_email IS NULL) AS missing_email
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
GROUP BY batch_id;
~~~

COUNT(*) counts rows. COUNT(column) counts only non-NULL values. COUNT(DISTINCT expression) counts distinct non-NULL results. These differences matter when measuring missingness. A blank string is not NULL, so test it separately or use NULLIF to turn it into NULL for a calculation.

Build a completeness profile for important source fields:

~~~sql
SELECT
    count(*) AS total_rows,
    count(*) FILTER (WHERE customer_email IS NULL) AS email_nulls,
    count(*) FILTER (WHERE btrim(coalesce(customer_email, '')) = '') AS email_missing_or_blank,
    count(*) FILTER (WHERE amount_text IS NULL) AS amount_nulls,
    count(*) FILTER (WHERE btrim(coalesce(amount_text, '')) = '') AS amount_missing_or_blank
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a';
~~~

The email blank count includes both NULL and blank text. If you need separate counts, keep separate predicates. Profile output should make definitions obvious; a metric with an unclear denominator is not useful.

## Inspect Categories and Their Variants

Unexpected category values are easier to see as a frequency table:

~~~sql
SELECT
    coalesce(NULLIF(btrim(status_text), ''), '[missing]') AS raw_status,
    count(*) AS rows_in_category
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
GROUP BY coalesce(NULLIF(btrim(status_text), ''), '[missing]')
ORDER BY rows_in_category DESC, raw_status;
~~~

This reveals case differences, trailing spaces, alternate spellings, and genuinely unfamiliar statuses. Do not automatically map every unusual spelling to the nearest familiar value. First decide whether the difference is cosmetic or meaningful. A typo such as Delivred may be a clear correction; a new status such as Returned must be understood before it is mapped.

![A category frequency table exposes spelling variants without changing their source values.](../assets/06-null-blank-and-invalid-value-profile.svg)

## Profile Numeric and Date Fields Without Unsafe Casts

Because amount_text is text, this query identifies values that do not match a simple non-negative decimal format:

~~~sql
SELECT
    amount_text,
    count(*) AS occurrences
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(amount_text), '') IS NOT NULL
  AND btrim(amount_text) !~ '^[0-9]{1,10}([.][0-9]{1,2})?$'
GROUP BY amount_text
ORDER BY occurrences DESC, amount_text;
~~~

The regular expression is a provisional format rule, not a universal definition of money. It rejects currency symbols, comma grouping, and negative amounts. If the source legitimately sends those forms, define a deliberate parser rather than quietly broadening the rule.

Profile plausible numeric values only after they pass the agreed syntax:

~~~sql
WITH candidates AS (
    SELECT btrim(amount_text) AS amount_text
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
      AND btrim(coalesce(amount_text, '')) ~ '^[0-9]{1,10}([.][0-9]{1,2})?$'
),
measures AS (
    SELECT amount_text::numeric(12,2) AS amount
    FROM candidates
)
SELECT
    count(*) AS convertible_rows,
    min(amount) AS minimum_amount,
    max(amount) AS maximum_amount,
    avg(amount) AS average_amount
FROM measures;
~~~

The conversion happens only on rows that pass the agreed simple numeric pattern. A production rule may need an upper limit, permitted currency, and sign policy. A valid numeric value can still be invalid for the business.

Date profiling starts with source patterns and impossible values. For an ISO date source, a quick syntax scan is:

~~~sql
SELECT order_date_text, count(*) AS occurrences
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(order_date_text), '') IS NOT NULL
  AND btrim(order_date_text) !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
GROUP BY order_date_text
ORDER BY occurrences DESC;
~~~

This checks shape, not calendar validity. For example, a string can look like YYYY-MM-DD but describe a day that does not exist. Later cleaning must validate calendar values as well as syntax.

## Find Duplicate Candidates

First group by the proposed business key:

~~~sql
SELECT
    NULLIF(lower(btrim(source_order_id)), '') AS normalised_order_id,
    count(*) AS occurrences,
    min(loaded_at) AS first_seen,
    max(loaded_at) AS last_seen
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(source_order_id), '') IS NOT NULL
GROUP BY lower(btrim(source_order_id))
HAVING count(*) > 1
ORDER BY occurrences DESC, normalised_order_id;
~~~

This is a **candidate duplicate** profile. It reveals rows that share the normalised identifier, but it does not decide which one is correct. Some source files contain updates, corrections, or split transactions. Compare the rest of the fields and source rules before deduplicating.

![A quality rule routes each profiled row toward accepted, rejected, or human review.](../assets/07-quality-rules-and-outcomes.svg)

## Build a Rule Register

Every cleaning decision should be written down before it is applied. A useful rule register includes:

| Field | Meaning |
|---|---|
| Rule ID | Stable identifier such as EMAIL-001 |
| Field | Source field being checked |
| Condition | Exact SQL predicate or business condition |
| Action | Accept, standardise, quarantine, or review |
| Reason | Why the rule exists |
| Owner | Person or team responsible for the decision |
| Version | Version of the import/cleaning rules |

Examples:

- ORDER-ID-001: order identifier must not be NULL or blank; quarantine if absent.
- AMOUNT-001: amount must be a non-negative decimal with at most two decimal places; reject any row outside the source contract.
- DATE-001: order date must be a real calendar date in the documented source format.
- STATUS-001: known casing variants are mapped to one standard label; unknown labels go to review.
- DUP-001: repeated order identifiers are reviewed using source update time and provenance rules.

A rule should be testable. “Email should look okay” is not enough. Define what you will accept, what you will reject, and what needs a human.

## Check the Grain of Measures

Profiling row counts alone can hide a grain mismatch. If a file represents order lines but you treat it as one row per order, repeated order IDs may appear to be duplicates. If an amount is a line amount, summing one copy per order can understate revenue. If it is an order total repeated on every line, summing it can overstate revenue.

![Dataset grain determines what a row count and a SUM actually mean.](../assets/08-measure-grain-and-duplicate-profile.svg)

Ask three questions before writing a total:

1. What real-world event does one row represent?
2. At what level is each numeric measure defined?
3. Which fields identify that event at that level?

A profile should include representative rows from the largest groups, not only summary numbers. Samples help explain the result but must not replace complete counts.

## Common Mistakes

- **Cleaning while profiling.** You erase evidence before recording what arrived.
- **Counting blank text as NULL.** Empty strings and whitespace require explicit handling.
- **Casting every text value at once.** One malformed value can fail the whole query.
- **Calling every repeated key a duplicate.** The proposed key may not match the dataset's true grain.
- **Treating regex as business validation.** A correctly shaped number can still be unreasonable.
- **Using only averages.** A mean can hide skew, extreme values, and category imbalance.
- **Combining batches.** Always scope a profile to a specific, identifiable batch.

## Practice Exercises

**Exercise A.** Write a query that counts rows with missing or blank source order IDs in one batch.

**Exercise B.** List all distinct non-blank status values and the number of rows in each.

**Exercise C.** Find candidate duplicate source order IDs after trimming whitespace and ignoring case.

**Exercise D.** Explain why a decimal-format check does not prove that an amount is acceptable.

## Worked Answers

~~~sql
-- A: missing or blank identifiers
SELECT count(*) AS missing_ids
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(source_order_id), '') IS NULL;

-- B: status frequency
SELECT btrim(status_text) AS status_value, count(*) AS rows
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(status_text), '') IS NOT NULL
GROUP BY btrim(status_text)
ORDER BY rows DESC, status_value;

-- C: candidate duplicate identifiers
SELECT lower(btrim(source_order_id)) AS candidate_key, count(*) AS copies
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a'
  AND NULLIF(btrim(source_order_id), '') IS NOT NULL
GROUP BY lower(btrim(source_order_id))
HAVING count(*) > 1;
~~~

**D.** Syntax answers whether text can be interpreted as a decimal. Business validation answers whether the value is permitted—for example, whether negative values are allowed, whether a maximum applies, and whether currency and precision are correct.

## Operational Checklist

A useful profile has a clear batch filter, a declared row grain, stable metric names, and explicit denominators. Capture the query or script version so the same profile can be rerun on a corrected file. When comparing two batches, check whether the source schema or business rules changed; otherwise an apparent quality regression may simply be a change in the producer's format.

Do not publish a single “data quality score” without showing its dimensions. Completeness, validity, uniqueness, consistency, timeliness, and business plausibility answer different questions. A batch can score well on completeness and still contain invalid dates. A dashboard should show both the count and rate for important checks, as well as the threshold that triggers review.

For every unexpected pattern, record a concrete example and the decision owner. A technical analyst can show that a status is new; the business owner decides whether it is allowed. A value can be statistically unusual and entirely valid. Keep human decisions separate from mechanical tests so the pipeline can be rerun without inventing business meaning.

## Summary

Profiling documents the condition of a batch before modification. Start with grain and candidate keys, then measure volume, missingness, category variants, syntax, ranges, and duplicate groups. Keep missing, invalid, and suspicious-but-possibly-valid values separate. Convert observations into explicit rules with owners and actions. Only after the profile is understood should cleaning begin.

## Key Terminology

- **Profiling:** Measuring and summarising data to understand its quality and structure.
- **Grain:** The real-world meaning of one row.
- **Candidate key:** Field or fields expected to identify one row, pending verification.
- **Completeness:** How much required information is present.
- **Validity:** Whether a value follows its allowed format and domain.
- **Uniqueness:** Whether a key identifies only one row at the declared grain.
- **Outlier:** A value far from the common pattern; not automatically an error.
- **Rule register:** A documented list of validation and cleaning decisions.

## Knowledge Check

1. What must be defined before deciding that repeated identifiers are duplicates?
2. Why should a profile be filtered to a single batch?
3. What is the difference between NULL and an empty string?
4. Why is COUNT(column) not always equal to COUNT(*)?
5. What does a regular expression prove about an amount—and what does it not prove?
6. Why should unknown status labels be reviewed instead of automatically mapped?
7. What is the difference between a candidate duplicate and a confirmed duplicate?
8. Name four dimensions that belong in a practical data profile.

## Further Reading

- [PostgreSQL — Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL — Pattern Matching](https://www.postgresql.org/docs/current/functions-matching.html)
- [PostgreSQL — Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
