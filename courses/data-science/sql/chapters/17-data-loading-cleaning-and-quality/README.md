# Chapter 17 — Data Loading, Cleaning, and Quality

**Status:** completed — four learner-facing manuscripts and sixteen original topic-specific SVG diagrams are complete.

**Purpose:** Import external data reproducibly, profile quality, transform values, and reconcile curated records.

## Learning Outcomes

After completing this chapter, learners can:

- Load CSV files through PostgreSQL COPY or the psql client-side \\copy command.
- Create raw staging tables that preserve source values and import metadata.
- Profile completeness, validity, uniqueness, categories, numeric ranges, dates, and dataset grain.
- Standardise text and categories without destroying source evidence.
- Convert text to numeric and date types only after validation.
- Route accepted, rejected, duplicate, and uncertain rows to explicit outcomes.
- Promote records with destination constraints and a deliberate ON CONFLICT policy.
- Reconcile source batches, processing dispositions, and curated tables using row counts, keys, and control totals.

## Lesson Index

| Lesson | Title | Main focus | Manuscript |
|---|---|---|---|
| 1 | Importing CSV Data with COPY and Staging Tables | COPY, \\copy, CSV format, raw staging, batch metadata | [Open lesson](lessons/01-importing-csv-data-with-copy-and-staging-tables.md) |
| 2 | Profiling Data Before Cleaning | Grain, completeness, validity, distributions, candidate duplicates | [Open lesson](lessons/02-profiling-data-before-cleaning.md) |
| 3 | Cleaning and Standardising Imported Values | Text normalisation, mappings, safe numeric/date conversion, previews | [Open lesson](lessons/03-cleaning-and-standardising-imported-values.md) |
| 4 | Deduplication, Validation, and Reconciliation | Deterministic winner selection, quarantine, constraints, UPSERT, control totals | [Open lesson](lessons/04-deduplication-validation-and-reconciliation.md) |

## Visual Asset Index

All diagrams are original SVG files with accessible title and description elements. Each is embedded in its related lesson and stored separately for reuse in the website and document exports.

### Import and staging

- [01 — CSV import pipeline](assets/01-csv-to-staging-pipeline.svg)
- [02 — Server-side COPY versus psql \\copy](assets/02-copy-server-vs-psql-client.svg)
- [03 — CSV quoting and NULL semantics](assets/03-csv-null-and-quote-semantics.svg)
- [04 — Batch load audit trail](assets/04-batch-load-audit-trail.svg)

### Profiling

- [05 — Profile before transformation](assets/05-profile-before-transform.svg)
- [06 — NULL, blank, invalid, and valid values](assets/06-null-blank-and-invalid-value-profile.svg)
- [07 — Quality rules and outcomes](assets/07-quality-rules-and-outcomes.svg)
- [08 — Grain, duplicate groups, and measure meaning](assets/08-measure-grain-and-duplicate-profile.svg)

### Cleaning and standardisation

- [09 — Standardisation pipeline](assets/09-standardisation-pipeline.svg)
- [10 — Text cleanup guardrails](assets/10-normalise-text-with-guardrails.svg)
- [11 — Safe date and number conversion](assets/11-safe-date-and-number-conversion.svg)
- [12 — Transactional cleaning preview](assets/12-transactional-cleaning-preview.svg)

### Deduplication and reconciliation

- [13 — Deterministic duplicate winner](assets/13-dedupe-with-deterministic-winner.svg)
- [14 — Validation and quarantine lanes](assets/14-validation-and-quarantine-lanes.svg)
- [15 — Reconciliation control totals](assets/15-reconciliation-control-totals.svg)
- [16 — Constrained curated UPSERT](assets/16-curated-upsert-with-constraints.svg)

## Practical Lab

Use one imported order batch throughout the chapter:

1. Preserve an immutable source CSV and record its identity.
2. Load it into a permissive staging table with a batch identifier.
3. Profile the landed rows and write a rule register.
4. Create typed candidates without changing the raw staging fields.
5. Separate accepted, rejected, duplicate, and review records.
6. Promote one validated row per business key into a constrained table.
7. Reconcile landed rows, dispositions, accepted keys, and accepted monetary totals.

The lab is designed around a PostgreSQL database. The source table names in the lessons are illustrative and are created or introduced in the earlier lesson before later lessons use them. Replace the example batch label with the identifier assigned by your own import process.

## Assessment

The chapter knowledge check should verify all four lessons. Learners should be able to explain the difference between a successful file load and valid business data, show the SQL used to profile a batch, defend a standardisation decision, and prove that every input row received an outcome.

A chapter is mastered when a learner can reproduce a batch from the original file, explain each transformation and rejection, and reconcile the accepted records with the curated destination.

## Dependencies

Chapters 6, 7, and 14 — safe data changes and transactions, table design and constraints, expressions, NULL handling, and type conversion.

## References

- [PostgreSQL — COPY](https://www.postgresql.org/docs/current/sql-copy.html)
- [PostgreSQL — INSERT and ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html)
- [PostgreSQL — Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PostgreSQL — Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [PostgreSQL — String Functions](https://www.postgresql.org/docs/current/functions-string.html)
- [PostgreSQL — Date/Time Functions](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL — Window Functions](https://www.postgresql.org/docs/current/functions-window.html)
