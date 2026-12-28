# SQL

> Course ID `SQL` · domain `data-science` · 12 chapters · 47 lessons · status: **content complete; publication pending** (12 chapters complete; 3 live intro lessons preserved; 44 new manuscripts completed; no lessons planned).

Query, filter, join, and aggregate data with SQL — the universal language of databases.

## Course Identity

| Field | Value |
|---|---|
| Course title | SQL |
| Course ID | `SQL` |
| Domain | `data-science` |
| Course slug (permanent) | `sql` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 3 intro lessons live; 44 completed manuscripts not yet published |
| Tagline | The language of relational data. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

**Course objectives.** Read and write SQL confidently: queries, joins, aggregations, subqueries and window functions on real data. Modify data safely: inserts, updates, deletes and transactions that protect against mistakes. Design practical tables: types, keys and constraints that keep data clean at the source. Use SQL from real applications: parameterised queries, query plans and performance basics.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |
| `chapters/NN-…/lessons/NN-….md` | Lesson files — published lessons hold their live content verbatim; completed lessons hold full manuscripts; planned lessons hold generation specifications. |

## Current State and How to Continue

The curriculum is fully designed (12 chapters, 47 lessons), and all twelve chapters are now complete as learner-facing content. Forty-four new manuscripts are marked `completed`, while the three original introductory lessons remain marked `published` and are preserved verbatim. No lessons remain planned. Chapter 11 contains the sourced capstone workflow, ten-query portfolio, validation checks, and findings report. Chapter 12 contains the course-wide skill review, a 100-mark mock assessment with a marking key, and DBMS/Data Science next-step guidance. The website subject remains `COMING_SOON`: the new manuscripts have not been deliberately published through the production database.

## Chapter-Generation Instructions

Any future agent generating a chapter of this course **must**:
1. Read this README completely.
2. Read `chapter_outline.md` — the approved syllabus and chapter order.
3. Inspect the preceding chapter and its lessons before writing new material.
4. Follow the approved lesson order; never renumber existing lessons.
5. Avoid duplicating material already taught in earlier lessons.
6. Preserve the difficulty progression (basic → intermediate → advanced).
7. Match the established educational voice (simple, example-first, term-on-first-use).
8. Write the complete chapter into its correct directory under `chapters/`.
9. Include practical activities, worked examples and assessments in every lesson.
10. Validate the chapter (structure, numbering, links, frontmatter) before publishing.

### Mandatory Educational Writing Standard

Write for absolute beginners. Use: simple natural language, short meaningful explanations, everyday analogies, step-by-step demonstrations, gradual concept introduction, practical examples, worked solutions, clear exercise instructions, chapter summaries, and glossaries for unfamiliar terminology. Avoid: unexplained jargon, complicated sentences, assumed prior knowledge, compressed explanations, repetition across chapters, and artificial length. Technical accuracy is never sacrificed for simplicity.

### Standard Chapter Manuscript Structure

When turning a planned lesson into a full manuscript, include: title and why-this-matters opening · learning objectives · prerequisites · concept explanations with analogies · step-by-step examples · practical demonstrations (with an original SVG diagram where it materially helps) · exercises · worked solutions or answer guidance · common mistakes · summary · key terminology · knowledge assessment · further reading. Adapt the structure to the subject rather than applying it mechanically.

### Visual and Document Standards

When a diagram materially improves understanding: create an accurate original SVG, use a descriptive filename, store it beside the lesson or in the chapter's directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Code examples must be complete and runnable.

### Research and Reference Policy

Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.

### Chapter-Generation Output Requirements

Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record (`planned` → `in-progress` → `review` → `completed`; `published` only when live on the website).

### Status Conventions

Planned lessons here carry status `planned`; forty-four authored manuscripts carry status `completed`; the 3 original intro lessons carry status `published`. A file's existence never implies completion.


## Repository status

The canonical course content is complete: 12 chapters, 47 lesson slots, three preserved published introductions and 44 completed manuscripts. The publication adapter and its static audit are prepared under this directory. The database seed has not been run; the live website subject remains COMING_SOON until publication is explicitly performed and verified.
