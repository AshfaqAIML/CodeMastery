---
lesson_id: SQL-CH17-L03
chapter_id: SQL-CH17
course_id: SQL
title: "Cleaning and Standardising Imported Values"
status: completed
difficulty: intermediate
estimated_minutes: 115
order: 3
tags: [sql, postgresql, data-cleaning, type-conversion, standardisation]
---

# Cleaning and Standardising Imported Values

## Why This Lesson Matters

Two values can look different but mean the same thing: "DELIVERED", "Delivered ", and " delivered". Two values can also look similar but mean different things: a blank string may mean “not supplied”, while a zero amount may mean “free”. Cleaning is not merely making text look tidy. It is translating source values into a documented, consistent representation without changing their meaning.

This lesson builds a transformation pipeline from the raw staging table created in Lesson 1. It keeps the original fields intact, creates normalised candidate values, validates types and business rules, and separates acceptable rows from records that need review.

The key habit is to make each transformation visible and testable. Do not overwrite the evidence. Do not convert an unknown status into a familiar one just to make a query succeed. Do not replace every missing value with zero.

## Learning Objectives

By the end, you can:

- Distinguish trimming, normalisation, standardisation, and imputation.
- Remove irrelevant whitespace and map known category variants.
- Convert source text to typed numeric and date values only after validation.
- Preserve missing values and distinguish them from zero or empty text.
- Use CTE stages to make a cleaning pipeline readable.
- Preview transformations and compare source values with cleaned results before promotion.

## Prerequisites

Complete Lessons 1 and 2. You should be comfortable with text functions, CASE, NULLIF, COALESCE, regular expressions, CTEs, and explicit casts.

## The Transformation Pipeline

![Raw values move through normalisation, mapping, validation, and a typed result.](../assets/09-standardisation-pipeline.svg)

A safe pipeline has four conceptual layers:

1. **Normalise syntax:** trim unnecessary whitespace and apply consistent casing where appropriate.
2. **Standardise known meaning:** map documented variants to canonical values.
3. **Validate:** test whether the result is allowed by the source contract and business rules.
4. **Convert and classify:** turn valid text into a database type and route invalid or uncertain values to review.

These steps are related but not interchangeable. Lowercasing a category changes its representation. Mapping it to an approved category changes its business meaning. Validation decides whether that mapping is justified.

## Clean Text Without Losing Information

Use BTRIM to remove leading and trailing spaces. Use NULLIF to convert a blank result into SQL NULL when the business rule says blank means missing. Use LOWER for case-insensitive identifiers and labels, but do not lowercase names where display case matters.

~~~sql
WITH normalised AS (
    SELECT
        staging_row_id,
        source_order_id,
        NULLIF(btrim(customer_email), '') AS email_trimmed,
        lower(NULLIF(btrim(customer_email), '')) AS email_key,
        NULLIF(btrim(status_text), '') AS status_trimmed
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
)
SELECT *
FROM normalised
ORDER BY staging_row_id;
~~~

A business may treat email addresses as case-insensitive for matching, but email standards and provider behaviour have nuances. Store the original value for display and audit, and use a separate comparison key only where the product's identity rules support it. Do not assume that every identifier is safe to lowercase.

Repeated internal whitespace can be reduced with REGEXP_REPLACE:

~~~sql
SELECT
    customer_email,
    regexp_replace(btrim(customer_email), '[[:space:]]+', ' ', 'g') AS collapsed_whitespace
FROM staging_order_rows
WHERE batch_id = 'orders-2026-12-31-a';
~~~

This pattern is useful for ordinary whitespace in text fields. It is not a complete Unicode normalisation strategy. If a source can contain visually equivalent Unicode characters, define a Unicode policy at ingestion or application level and test it with representative values.

![Text cleanup uses explicit, reversible steps rather than broad replacement.](../assets/10-normalise-text-with-guardrails.svg)

## Standardise Known Categories

Suppose the source contract confirms that delivered, DELIVERED, and Delivered all mean the same state. Map those known values explicitly:

~~~sql
WITH source_values AS (
    SELECT
        staging_row_id,
        lower(btrim(status_text)) AS status_key
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
),
mapped AS (
    SELECT
        staging_row_id,
        status_key,
        CASE status_key
            WHEN 'new' THEN 'new'
            WHEN 'processing' THEN 'processing'
            WHEN 'shipped' THEN 'shipped'
            WHEN 'delivered' THEN 'delivered'
            WHEN 'cancelled' THEN 'cancelled'
            WHEN 'canceled' THEN 'cancelled'
            ELSE NULL
        END AS canonical_status
    FROM source_values
)
SELECT
    status_key,
    canonical_status,
    CASE
        WHEN status_key IS NULL THEN 'missing'
        WHEN canonical_status IS NULL THEN 'needs_review'
        ELSE 'accepted'
    END AS status_outcome
FROM mapped
ORDER BY status_key;
~~~

Notice that an unknown value is not silently converted to cancelled or pending. It is given a review outcome. A newly introduced status may be valid and simply not yet present in the mapping table. In a long-running pipeline, store mappings in a reference table with effective dates and ownership rather than embedding a large CASE expression in many scripts.

## Convert Numeric Text Safely

A cast can fail when one row contains a currency symbol, a comma, or a word. First profile the format, then make the accepted syntax explicit.

~~~sql
WITH source_values AS (
    SELECT
        staging_row_id,
        NULLIF(btrim(amount_text), '') AS amount_text
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
),
validated AS (
    SELECT
        staging_row_id,
        amount_text,
        amount_text ~ '^[0-9]{1,10}([.][0-9]{1,2})?$' AS syntax_is_valid
    FROM source_values
)
SELECT
    staging_row_id,
    amount_text,
    CASE
        WHEN syntax_is_valid THEN amount_text::numeric(12,2)
        ELSE NULL
    END AS amount_value,
    CASE
        WHEN amount_text IS NULL THEN 'missing'
        WHEN syntax_is_valid THEN 'convertible'
        ELSE 'invalid_format'
    END AS conversion_outcome
FROM validated
ORDER BY staging_row_id;
~~~

The CASE expression prevents the cast from being requested for values that do not match the accepted format. The format itself is an example policy: it allows digits and up to two decimal places, but not a leading minus sign, thousands separators, or a currency prefix. Adapt it to a documented source contract.

A value such as 999999999999.99 may match the pattern but exceed the capacity of NUMERIC(12,2). Business range validation and target precision checks are separate from syntax checks. Test maximums before promotion.

## Validate Calendar Dates, Not Just Their Shape

A string such as 2025-02-31 has the shape YYYY-MM-DD but is not a real calendar date. A robust simple ISO-date parser can split the parts, validate their numeric ranges, construct a date from the first day of the month plus an offset, and compare the resulting year, month, and day back to the input.

~~~sql
WITH source_values AS (
    SELECT
        staging_row_id,
        NULLIF(btrim(order_date_text), '') AS raw_date
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
),
parts AS (
    SELECT
        staging_row_id,
        raw_date,
        substring(raw_date FROM 1 FOR 4) AS year_text,
        substring(raw_date FROM 6 FOR 2) AS month_text,
        substring(raw_date FROM 9 FOR 2) AS day_text
    FROM source_values
    WHERE raw_date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
),
numbers AS (
    SELECT
        staging_row_id,
        raw_date,
        year_text::integer AS year_no,
        month_text::integer AS month_no,
        day_text::integer AS day_no
    FROM parts
),
candidates AS (
    SELECT
        staging_row_id,
        raw_date,
        year_no,
        month_no,
        day_no,
        CASE
            WHEN year_no BETWEEN 1 AND 9999
             AND month_no BETWEEN 1 AND 12
             AND day_no BETWEEN 1 AND 31
            THEN make_date(year_no, month_no, 1) + (day_no - 1)
            ELSE NULL
        END AS candidate_date
    FROM numbers
)
SELECT
    staging_row_id,
    raw_date,
    CASE
        WHEN candidate_date IS NOT NULL
         AND extract(year FROM candidate_date) = year_no
         AND extract(month FROM candidate_date) = month_no
         AND extract(day FROM candidate_date) = day_no
        THEN candidate_date
        ELSE NULL
    END AS parsed_order_date
FROM candidates;
~~~

The construction uses the first day of a valid month and adds the day offset. The final comparison rejects dates that roll into the next month. Rows that do not match the ISO pattern are absent from this candidate query and must be classified separately as invalid format; do not let them disappear from the batch accounting.

For more complicated source formats, timezone rules, or locale-specific dates, use a documented parser in an ETL layer or a carefully tested database function. The important principle is that the parser's behaviour is known, tested, and observable.

![Type conversion checks syntax, range, and calendar meaning before producing typed values.](../assets/11-safe-date-and-number-conversion.svg)

## Preserve Missingness and Meaning

NULL, empty text, zero, and a special sentinel are not automatically equivalent.

- NULL means the database value is missing or unknown.
- Empty text is a real string with zero characters.
- Zero is a numeric value.
- A sentinel such as N/A is ordinary text until a rule interprets it.

Use NULLIF only for documented missing-value markers. Use COALESCE only when the report or business rule genuinely defines a fallback. Replacing an unknown amount with zero can turn “not supplied” into “free”, changing financial results.

Do not apply TRIM and LOWER to every column automatically. An account code may be case-sensitive. A postal code may contain meaningful spacing. A product label may need its display casing. Standardisation is field-specific and must be supported by the field's contract.

## Preview Before Promoting

Build a candidate query that returns both the raw field and its transformed value. Review examples and aggregate outcomes before writing to a curated table.

~~~sql
WITH preview AS (
    SELECT
        staging_row_id,
        amount_text AS raw_amount,
        CASE
            WHEN NULLIF(btrim(amount_text), '') ~ '^[0-9]{1,10}([.][0-9]{1,2})?$'
            THEN btrim(amount_text)::numeric(12,2)
            ELSE NULL
        END AS amount_value,
        CASE
            WHEN NULLIF(btrim(amount_text), '') IS NULL THEN 'missing'
            WHEN btrim(amount_text) ~ '^[0-9]{1,10}([.][0-9]{1,2})?$' THEN 'accepted'
            ELSE 'invalid'
        END AS outcome
    FROM staging_order_rows
    WHERE batch_id = 'orders-2026-12-31-a'
)
SELECT outcome, count(*) AS rows
FROM preview
GROUP BY outcome
ORDER BY outcome;
~~~

For a controlled production workflow, wrap promotion in a transaction. Create a temporary candidate table, inspect rejected rows, compare counts, then commit only after the checks pass. If the preview is wrong, roll back and adjust the rule instead of editing raw staging values.

![A transaction provides a review point between candidate transformation and permanent promotion.](../assets/12-transactional-cleaning-preview.svg)

## Common Mistakes

- **Using COALESCE to hide missing data.** A fallback is a business decision, not a cosmetic fix.
- **Lowercasing every identifier.** Some keys are case-sensitive or display-sensitive.
- **Treating regex as complete validation.** Syntax, type capacity, calendar validity, and business rules are distinct.
- **Relying on forgiving date parsers.** Some parsing functions can normalise invalid components. Test round-trip behaviour or validate calendar parts explicitly.
- **Overwriting the raw values.** This destroys provenance and makes corrections difficult to audit.
- **Mapping every unknown category to a default.** Unknown values may represent new valid business states.
- **Ignoring locale and timezone.** Numeric separators and timestamps may be interpreted differently across sources.

## Practice Exercises

**Exercise A.** Convert a blank email to NULL while preserving the original email value in the staging table.

**Exercise B.** Map known status variants to canonical labels and route unknown values to review.

**Exercise C.** Explain why 2025-02-31 must not be accepted simply because it matches an ISO date regular expression.

**Exercise D.** A source sends N/A for missing amounts. What evidence is needed before converting N/A to NULL?

## Worked Answers

**A.** Use a SELECT expression such as NULLIF(btrim(customer_email), ''). Do not update the staging column; materialise the expression in a candidate table.

**B.** Apply a CASE expression to lower(btrim(status_text)) for known variants, and return a separate outcome such as needs_review when no mapping matches.

**C.** The expression checks character shape only. Calendar validity requires that the month and day exist for that year. A safe parser must reject the date rather than silently move it into March.

**D.** Confirm that the source contract reserves N/A to mean missing and that it cannot be a legitimate business label. Record the conversion rule and keep the original raw field.

## Operational Checklist

For every field, document the original type, accepted formats, missing-value markers, canonical output, validation condition, failure disposition, and owner of the rule. Test both ordinary and boundary values: blank text, whitespace, a valid zero, a negative number, an excessive number, a leap day, an impossible date, and an unfamiliar category. Store example inputs and expected outputs with the transformation script so later changes can be regression-tested.

Compare a sample of raw and cleaned values side by side. Review not only successful conversions but also every category of rejection. A clean query that drops failed rows is difficult to audit. The output should make the decision visible: accepted, missing, invalid format, invalid range, unsupported category, or human review.

When the pipeline's rules change, give the new rule set a version. Reprocess the original staged batch into a new candidate result rather than editing a prior curated row without history. This makes it possible to explain why a row accepted last month is quarantined today and to reproduce an earlier result for an audit.

## Summary

Cleaning should be a staged and documented transformation. Normalise only what the field contract allows, map only known variants, validate syntax and business meaning separately, and convert values only after they are safe. Preserve the original source fields and make every rejection or review outcome visible. A trustworthy clean table is not just tidier; its changes can be explained and repeated.

## Key Terminology

- **Normalisation:** Making representation consistent without necessarily changing meaning.
- **Standardisation:** Mapping known representations to an agreed canonical value.
- **Imputation:** Filling missing data using an explicit method and assumption.
- **Validation:** Checking a value against technical and business rules.
- **Parsing:** Interpreting text as a typed value.
- **Canonical value:** The approved representation used for a concept.
- **Provenance:** Information about where a value originated and how it changed.
- **Quarantine:** A controlled area for rejected or unresolved records.

## Knowledge Check

1. Why should raw source fields remain unchanged?
2. What is the difference between trimming and standardising?
3. Why does a valid numeric syntax not guarantee a valid amount?
4. Why can 2025-02-31 pass a regex but fail calendar validation?
5. When is NULLIF appropriate?
6. Why can COALESCE(amount, 0) be misleading?
7. What should happen to a previously unseen status label?
8. Why should candidate results be previewed before permanent promotion?

## Further Reading

- [PostgreSQL — String Functions and Operators](https://www.postgresql.org/docs/current/functions-string.html)
- [PostgreSQL — Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html)
- [PostgreSQL — Date/Time Functions](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL — Data Types](https://www.postgresql.org/docs/current/datatype.html)
