# SQL Chapter 16 — Completion Report

**Chapter:** 16 — Set Operations and Advanced Predicates  
**Branch:** `content/sql-chapter-15-built-in-functions`  
**Status:** Four learner-facing lesson manuscripts and eighteen original SVG assets committed; review pending.

## Lessons

| Lesson | Topic | Status |
|---|---|---|
| 1 | UNION, UNION ALL, INTERSECT, and EXCEPT | completed |
| 2 | EXISTS and NOT EXISTS for Relationship Tests | completed |
| 3 | IN, ANY, ALL, and Quantified Comparisons | completed |
| 4 | Advanced Text Matching and Pattern Search | completed |

Each manuscript exceeds the repository's 750-word release floor and includes learning objectives, prerequisites, detailed explanations, worked SQL, practice exercises with answer guidance, common mistakes, a summary, key terminology, a knowledge check, and official further reading.

## Visual assets

Eighteen original SVG diagrams were added under:

`courses/data-science/sql/chapters/16-set-operations-and-advanced-predicates/assets/`

The diagrams cover set operations, positional/type compatibility, duplicate behaviour, intersections and differences, correlated existence checks, join multiplication, anti-joins, NOT IN and NULL, IN membership, ANY and ALL logic, quantified NULL behaviour, LIKE wildcards and escaping, pattern-language choice, regex anchors, and safe pattern search.

## Repository updates

- Added the Chapter 16 overview, four lesson manuscripts, and eighteen SVG assets.
- Marked Chapter 16 completed in the canonical syllabus.
- Updated course documentation and read-only audit expectations to 16 materialised chapters / 63 lesson files (3 published introductions and 60 completed manuscripts).
- Updated the remaining roadmap to 7 chapters / 29 lesson slots across Chapters 17–23.
- Updated publication-adapter roadmap documentation without changing the actual Core SQL publication mapping.

## Technical references

The lessons use the PostgreSQL documentation for [combining queries](https://www.postgresql.org/docs/current/queries-union.html), [subquery expressions](https://www.postgresql.org/docs/current/functions-subquery.html), [row and array comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html), [pattern matching](https://www.postgresql.org/docs/current/functions-matching.html), and [set-operation type resolution](https://www.postgresql.org/docs/current/typeconv-union-case.html).

## Validation boundary

The lesson manuscripts were checked against the repository's 750-word release floor before being created. Code fences, chapter links, and SVG references were checked. The local Bun course audit, TypeScript/lint checks, PostgreSQL execution tests, and live website rendering have not yet been run in a local checkout. CI status must be confirmed before merging the draft pull request. Completion here describes authored and committed content, not live publication.
