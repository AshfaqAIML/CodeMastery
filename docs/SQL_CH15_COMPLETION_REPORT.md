# SQL Chapter 15 — Completion Report

**Chapter:** 15 — Built-In Functions and Data Transformation  
**Branch:** `content/sql-chapter-13-ddl-schema-lifecycle`  
**Status:** Four learner-facing lesson manuscripts and fourteen original SVG assets committed; review pending.

## Lessons

| Lesson | Topic | Status |
|---|---|---|
| 1 | String Functions for Text Cleaning | completed |
| 2 | Numeric Functions, Rounding, and Measures | completed |
| 3 | Date and Time Functions for Reporting Periods | completed |
| 4 | Conditional Aggregates and Multi-Level Grouping | completed |

Each manuscript exceeds the repository's 750-word release floor and includes learning objectives, prerequisites, explanations, worked SQL, practice exercises with answer guidance, common mistakes, a summary, key terminology, a knowledge check, and official further reading.

## Visual assets

Fourteen original SVG diagrams were added under:

`courses/data-science/sql/chapters/15-built-in-functions-and-data-transformation/assets/`

The diagrams cover the text-cleaning pipeline, case normalisation, literal and pattern replacement, numeric rounding, floor/ceiling/truncation, row versus total rounding, date/time types, DATE_TRUNC reporting periods, time-zone conversion, half-open date ranges, source grain, aggregate FILTER, GROUPING SETS, and ROLLUP/CUBE.

## Repository updates

- Added the Chapter 15 overview, four lessons, and fourteen SVG assets.
- Marked Chapter 15 completed in the canonical syllabus.
- Updated course documentation and read-only audit expectations to 15 materialised chapters / 59 lesson files (3 published introductions and 56 completed manuscripts).
- Updated the remaining roadmap to 8 chapters / 33 lesson slots across Chapters 16–23.
- Updated the publication adapter documentation without changing the actual Core SQL publication boundary.

## Technical references

The lessons use the PostgreSQL documentation for [string functions](https://www.postgresql.org/docs/current/functions-string.html), [mathematical functions](https://www.postgresql.org/docs/current/functions-math.html), [date/time functions](https://www.postgresql.org/docs/current/functions-datetime.html), [date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html), [table expressions and grouping sets](https://www.postgresql.org/docs/current/queries-table-expressions.html), and [aggregate/grouping functions](https://www.postgresql.org/docs/current/functions-aggregate.html).

## Validation boundary

The four lesson manuscripts were checked against the repository's 750-word minimum before being created. Their chapter links and SVG references follow the existing relative-path convention. The local Bun course audit, TypeScript/lint checks, PostgreSQL execution tests, and live website rendering have not yet been run in a local checkout. The Vercel check must be confirmed before merging the draft pull request. Completion here describes authored and committed content, not live publication.
