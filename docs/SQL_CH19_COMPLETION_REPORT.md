# SQL Chapter 19 — Completion Report

**Chapter:** 19 — Semi-Structured Data with JSONB and Arrays  
**Branch:** `content/sql-chapter-15-built-in-functions`  
**Status:** Four learner-facing manuscripts and sixteen original SVG assets committed; review pending.

## Lessons

1. JSON and JSONB: Choosing a Storage Type
2. Extracting and Filtering JSON Fields
3. Building and Updating JSON Documents
4. PostgreSQL Arrays and the Relational Trade-Off

The lessons cover storage representation, hybrid relational/document modelling, SQL NULL versus JSON null and missing keys, JSONB extraction and containment, existence operators, JSONPath, LATERAL expansion, GIN and expression indexes, JSON construction and aggregation, jsonb_set, shallow merge and deletion, array operators, unnest, and the trade-off between arrays and child tables.

## Visual assets

Sixteen original SVG diagrams were added under `courses/data-science/sql/chapters/19-semi-structured-data-jsonb-and-arrays/assets/`. Every asset has an SVG title, description, role, and accessible label reference. All sixteen are indexed in the chapter overview and assigned to the relevant lesson.

## Repository updates

- Added four completed lesson manuscripts, chapter overview, and sixteen SVGs.
- Updated canonical syllabus and course documentation.
- Updated read-only audit expectations to **19 materialised chapters / 75 lesson files** (3 preserved published introductions and 72 completed manuscripts).
- Updated roadmap to **4 chapters / 17 lesson slots** (Chapters 20–23).
- Kept the separate 12-chapter / 47-lesson publication adapter unchanged.

## Validation boundary

Content and diagram references have been authored and committed. A full repository audit, TypeScript/lint checks, PostgreSQL execution tests, CI confirmation, and live website rendering remain to be performed. Completion here means canonical manuscript content is authored, not deployed.
