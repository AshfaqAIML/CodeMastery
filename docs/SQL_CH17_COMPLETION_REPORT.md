# SQL Chapter 17 — Completion Report

**Chapter:** 17 — Data Loading, Cleaning, and Quality  
**Branch:** `content/sql-chapter-15-built-in-functions`  
**Status:** Four learner-facing manuscripts and sixteen original SVG assets committed; review pending.

## Lessons

| Lesson | Topic | Words excluding fenced code | Status |
|---|---|---:|---|
| 1 | Importing CSV Data with COPY and Staging Tables | 1,851 | completed |
| 2 | Profiling Data Before Cleaning | 1,826 | completed |
| 3 | Cleaning and Standardising Imported Values | 1,841 | completed |
| 4 | Deduplication, Validation, and Reconciliation | 2,245 | completed |

Each manuscript exceeds the repository's 750-word release floor and includes learning objectives, prerequisites, detailed explanations, runnable PostgreSQL examples, topic-specific SVG diagrams, practice exercises with worked answers, operational checklists, common mistakes, summaries, key terminology, knowledge checks, and further reading.

## Visual assets

Sixteen original SVG diagrams were added under:

`courses/data-science/sql/chapters/17-data-loading-cleaning-and-quality/assets/`

The diagrams cover the CSV-to-staging workflow, server-side COPY versus psql \\copy, CSV quoting and NULL interpretation, batch provenance, profiling dimensions, missing and invalid values, quality outcomes, row grain, text standardisation, guarded type conversion, transaction previews, deterministic duplicate ranking, quarantine lanes, control totals, and constrained UPSERT.

Every SVG includes an accessible title and description and is linked from the chapter overview and the relevant lesson manuscript.

## Repository updates

- Added the Chapter 17 overview, four lesson manuscripts, and sixteen SVG assets.
- Marked Chapter 17 completed in the canonical syllabus.
- Updated course documentation and read-only audit expectations to **17 materialised chapters / 67 lesson files** (3 preserved published introductions and 64 completed manuscripts).
- Updated the remaining roadmap to **6 chapters / 25 lesson slots** across Chapters 18–23.
- Updated publication-adapter roadmap documentation without changing the actual Core SQL publication mapping.

## Technical references

The lessons use the official PostgreSQL documentation for [COPY](https://www.postgresql.org/docs/current/sql-copy.html), [INSERT and ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html), [constraints](https://www.postgresql.org/docs/current/ddl-constraints.html), [aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html), [string functions](https://www.postgresql.org/docs/current/functions-string.html), and [window functions](https://www.postgresql.org/docs/current/functions-window.html).

## Validation boundary

The four lesson manuscripts were measured at more than 750 words after excluding fenced code. Their frontmatter IDs and lesson order were checked before commit. The chapter overview lists four lessons and sixteen assets. The local Bun course audit, TypeScript/lint checks, PostgreSQL execution tests, and live website rendering have not yet been run in a local checkout. CI status must be confirmed before merging the draft pull request. Completion here describes authored and committed canonical content, not live publication.
