# SQL Chapter 14 — Completion Report

**Chapter:** 14 — Expressions, Conditional Logic, and Type Conversion  
**Branch:** `content/sql-chapter-13-ddl-schema-lifecycle`  
**Status:** Four learner-facing lesson manuscripts and fourteen original SVG assets committed; review pending.

## Lessons

| Lesson | Topic | Status |
|---|---|---|
| 1 | SQL Expressions, Operators, and Precedence | completed |
| 2 | CASE Expressions for Business Rules | completed |
| 3 | NULL-Safe Calculations with COALESCE and NULLIF | completed |
| 4 | Explicit Casting and Safe Type Conversion | completed |

Each manuscript exceeds the repository's 750-word release floor and includes learning objectives, prerequisites, explanations, worked SQL, exercises with answer guidance, common mistakes, a summary, key terminology, a knowledge check, and official further reading.

## Visual assets

Fourteen topic-specific SVG files were added under:

`courses/data-science/sql/chapters/14-expressions-conditional-logic-and-type-conversion/assets/`

The diagrams cover expression construction, operator precedence, calculated columns, CASE decision paths and rule order, conditional aggregation, NULL versus zero and empty text, COALESCE fallbacks, NULLIF division guards, conversion pipelines, validation, precision and scale, CASE type resolution, and the two PostgreSQL cast syntaxes.

## Repository updates

- Added the Chapter 14 overview and lesson/asset index.
- Marked Chapter 14 completed in the canonical syllabus.
- Updated course documentation and the read-only audit expectations to 14 materialised chapters, 55 lesson files, 3 published introductions, and 52 completed manuscripts.
- Updated the canonical roadmap to 37 remaining lesson slots across Chapters 15–23.
- Kept `content/data-science/sql/seed.ts`, `course.json`, the production database, and live website publication unchanged.

## Technical references

The lessons use the PostgreSQL documentation for [value expressions and casts](https://www.postgresql.org/docs/current/sql-expressions.html), [operator precedence](https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-PRECEDENCE), [conditional expressions](https://www.postgresql.org/docs/current/functions-conditional.html), [type conversion](https://www.postgresql.org/docs/current/typeconv.html), and [numeric types](https://www.postgresql.org/docs/current/datatype-numeric.html).

## Validation boundary

The manuscripts were checked for the repository's minimum word count before being created. Chapter 14's paths, filenames, and SVG references were written to match the existing chapter conventions. The local Bun course audit, TypeScript/lint checks, PostgreSQL execution tests, and live website rendering have not yet been run in a local repository checkout. CI status must be checked before the draft pull request is merged. Completion here describes authored and committed content, not live publication.
