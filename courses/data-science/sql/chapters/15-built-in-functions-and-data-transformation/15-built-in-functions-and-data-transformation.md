---
chapter_id: SQL-CH15
chapter_number: 15
title: "Built-In Functions and Data Transformation"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 15
---

# Chapter 15 — Built-In Functions and Data Transformation

## Chapter Overview

SQL includes a broad collection of functions that make everyday data work more reliable. String functions can clean imported text and build consistent labels. Numeric functions can round, measure, and transform amounts. Date and time functions can build reporting periods from timestamps. Aggregate functions can calculate several conditional measures and create summaries at more than one level.

This chapter brings those functions together in a practical reporting context. It is not a catalogue of every available function. Instead, it teaches a carefully selected set of functions that solve recurring problems in data cleaning, finance, operations, and business reporting.

The examples use PostgreSQL. Each lesson begins with small inline datasets so the core SQL can be tested without depending on a hidden application schema. Where a function has PostgreSQL-specific behaviour, that behaviour is identified.

## Why This Chapter Matters

Applications and imported spreadsheets rarely deliver data in exactly the form a report needs. Text may have inconsistent spaces and capitalisation. Numbers may need a defined rounding rule. Timestamps may need to be grouped by the business's reporting time zone. Managers may need both detailed totals and subtotals by region or category.

Built-in functions allow these transformations to happen consistently in SQL. But an incorrect transformation can make data less accurate: trimming an identifier can change it, rounding each line can differ from rounding a final total, ignoring the time zone can move an order into the wrong day, and adding subtotal rows twice can inflate a report.

## Prerequisites

Learners should have completed Chapter 4 (aggregation), Chapter 9 (analytical SQL and dates), and Chapter 14 (expressions, conditional logic, NULL handling, and type conversion). Chapter 7's data types are also important.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Clean text using TRIM, case functions, string extraction, replacement, and concatenation.
- Explain character length versus byte length.
- Use regular expressions for controlled text transformations.
- Calculate business measures with ABS, ROUND, TRUNC, FLOOR, CEIL, MOD, POWER, and related functions.
- Choose numeric types and rounding policies deliberately.
- Use DATE, TIMESTAMP, TIMESTAMPTZ, and INTERVAL according to the meaning of the data.
- Extract date parts and group events into reporting periods.
- Format date/time values for display without turning reporting keys into text.
- Filter time-based reports using explicit time-zone boundaries and half-open ranges.
- Use aggregate FILTER and CASE for conditional measures.
- Build GROUPING SETS, ROLLUP, and CUBE summaries.
- Distinguish source NULL values from subtotal placeholders with GROUPING.
- Validate grouping grain and avoid double-counting overlapping totals.

## Lessons

1. [String Functions for Text Cleaning](./lessons/01-string-functions-for-text-cleaning.md) — completed
2. [Numeric Functions, Rounding, and Measures](./lessons/02-numeric-functions-rounding-and-measures.md) — completed
3. [Date and Time Functions for Reporting Periods](./lessons/03-date-time-functions-for-reporting-periods.md) — completed
4. [Conditional Aggregates and Multi-Level Grouping](./lessons/04-conditional-aggregates-and-multi-level-grouping.md) — completed

## SVG Visual Asset Index

The following original diagrams are linked from the relevant lessons.

| Figure | Lesson | Asset | Visual purpose |
|---|---|---|---|
| 15.1 | Lesson 1 | [Text cleaning pipeline](./assets/01-text-cleaning-pipeline.svg) | Shows raw text moving through cleaning steps. |
| 15.2 | Lesson 1 | [Case normalisation](./assets/02-case-normalisation.svg) | Compares inconsistent casing with a normalised display value. |
| 15.3 | Lesson 1 | [Literal and pattern replacement](./assets/03-literal-and-pattern-replacement.svg) | Distinguishes literal replacement from regular-expression cleaning. |
| 15.4 | Lesson 2 | [Rounding scale](./assets/04-rounding-scale.svg) | Shows how a requested decimal scale changes a numeric result. |
| 15.5 | Lesson 2 | [Floor and ceiling boundaries](./assets/05-floor-ceil-boundaries.svg) | Compares FLOOR, CEIL, and TRUNC for positive and negative values. |
| 15.6 | Lesson 2 | [Row versus total rounding](./assets/06-row-vs-total-rounding.svg) | Explains why rounding each row can differ from rounding a sum. |
| 15.7 | Lesson 3 | [Date and timestamp types](./assets/07-date-timestamp-types.svg) | Separates calendar dates, local timestamps, and time-zone-aware instants. |
| 15.8 | Lesson 3 | [DATE_TRUNC reporting periods](./assets/08-date-trunc-periods.svg) | Shows timestamps grouped into day, month, and quarter periods. |
| 15.9 | Lesson 3 | [Time-zone reporting](./assets/09-time-zone-reporting.svg) | Shows one instant represented in different local clock zones. |
| 15.10 | Lesson 3 | [Half-open date range](./assets/10-half-open-date-range.svg) | Shows an included start boundary and excluded next-period boundary. |
| 15.11 | Lesson 4 | [Grain before aggregation](./assets/11-grain-before-aggregation.svg) | Explains why each input row's meaning must be known before grouping. |
| 15.12 | Lesson 4 | [Aggregate FILTER](./assets/12-aggregate-filter.svg) | Shows separate filters applied to separate aggregate measures. |
| 15.13 | Lesson 4 | [GROUPING SETS levels](./assets/13-grouping-sets-levels.svg) | Shows detail, regional subtotal, and grand-total groupings. |
| 15.14 | Lesson 4 | [ROLLUP and CUBE](./assets/14-rollup-cube-comparison.svg) | Compares hierarchical rollups with all dimension combinations. |

## Practical Chapter Work

Create a small reporting dataset that contains customer names, item descriptions, quantities, prices, order timestamps, sales regions, product categories, and payment statuses.

First, clean the text fields for display and comparison while keeping the source values available. Calculate gross revenue, discounts, and margin measures with an intentional numeric precision and documented rounding rule. Group timestamped sales into monthly periods in a stated reporting time zone. Finally, produce paid and refunded totals, regional subtotals, category subtotals, and a grand total.

Validate the report by checking the input row grain, comparing detail totals against summary totals, testing NULL and empty text cases, and checking events close to reporting-period boundaries.

## Knowledge Check

1. Which string function removes leading and trailing spaces?
2. What is the difference between LENGTH and OCTET_LENGTH?
3. Why does REGEXP_REPLACE often need the 'g' flag when removing every non-digit character?
4. How does ROUND differ from TRUNC?
5. Why does FLOOR(-12.2) return -13 while TRUNC(-12.2) returns -12?
6. Why can rounding each transaction line differ from rounding the final sum?
7. What is the difference between TIMESTAMP and TIMESTAMPTZ?
8. Why should a report group by a complete month value rather than only the month number?
9. What is the advantage of an inclusive-start, exclusive-end reporting range?
10. How does FILTER apply a condition to an aggregate?
11. What grouping levels does ROLLUP(region, category) produce?
12. How does CUBE differ from ROLLUP?
13. What does GROUPING identify in a subtotal result?
14. Why should subtotal and grand-total rows not be summed again with detail rows?

## Key Terminology

- **String function:** A function that examines or transforms text.
- **Regular expression:** A pattern used to identify text that matches a rule.
- **Numeric measure:** A calculated value with a defined business meaning and unit.
- **Rounding policy:** A documented rule specifying when and how values are rounded.
- **TIMESTAMPTZ:** A PostgreSQL timestamp type representing an instant with time-zone-aware input/output behaviour.
- **INTERVAL:** A value representing a duration or calendar interval.
- **Reporting period:** A defined time window used for filtering or grouping.
- **Grain:** What one row in the source dataset represents.
- **Conditional aggregation:** Calculating a measure from only the rows that satisfy a condition.
- **Grouping set:** A particular list of columns that defines one grouping level.
- **ROLLUP:** A grouping operation that produces hierarchical subtotals.
- **CUBE:** A grouping operation that produces every combination of selected dimensions.
- **GROUPING:** A function that identifies columns omitted from the current grouping set.

## Further Reading

- [PostgreSQL String Functions and Operators](https://www.postgresql.org/docs/current/functions-string.html)
- [PostgreSQL Mathematical Functions and Operators](https://www.postgresql.org/docs/current/functions-math.html)
- [PostgreSQL Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html)
- [PostgreSQL Formatting Functions](https://www.postgresql.org/docs/current/functions-formatting.html)
- [PostgreSQL Table Expressions — GROUP BY, GROUPING SETS, CUBE, and ROLLUP](https://www.postgresql.org/docs/current/queries-table-expressions.html)
- [PostgreSQL Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html)
