# SQL

> Course ID `SQL` · domain `data-science` · 23 chapters · 92 lesson slots · status: **Core SQL and Professional SQL manuscripts complete; runtime verification and publication integration pending** (23 chapters materialised; 3 published introductions and 89 completed manuscripts; 1 chapter in review; no lessons planned).

Query, filter, join, and aggregate data with SQL — the universal language of databases.

## Course Identity

| Field | Value |
|---|---|
| Course title | SQL |
| Course ID | `SQL` |
| Domain | `data-science` |
| Course slug (permanent) | `sql` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 3 intro lessons live; 44 completed Core SQL manuscripts not yet published |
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

The curriculum roadmap contains **23 chapters and 92 lesson slots**. Chapters 1–12 form the completed Core SQL course. Chapters 13–22 are fully written: **DDL and Schema Lifecycle**; **Expressions, Conditional Logic, and Type Conversion**; **Built-In Functions and Data Transformation**; **Set Operations and Advanced Predicates**; **Data Loading, Cleaning, and Quality**; **Recursive SQL and Hierarchical Data**; **Semi-Structured Data with JSONB and Arrays**; **Transactions and Concurrency Essentials**; **SQL Security and Data Governance**; and **Production SQL Engineering and Testing**. Chapter 23, **Professional SQL Capstone and Final Assessment**, is now in progress. Its five lessons define the Northstar Retail project, implement the relational schema through five ordered migrations, build a staged CSV loading and reconciliation workflow, deliver a fourteen-query analytical portfolio, and complete the reporting security model, acceptance tests, independent review guidance, and stakeholder handover. All 92 lesson slots are materialised: the 3 original published introductions remain preserved, and 89 lesson manuscripts are marked `completed`. Chapter 23 is in `review` pending execution of the database scripts and independent sign-off.

The database publication adapter is intentionally unchanged. It still publishes only the original 12-chapter / 47-lesson Core SQL package. Chapters 13–23 and the professional-extension capstone must not be added to the seed until the complete extension has passed content review, audit, and website integration. Do not confuse a complete manuscript in Git with a lesson that is live on the website.

## Chapter-Generation Instructions

Any future agent generating a chapter of this course **must**:
1. Read this README completely.
2. Read `chapter_outline.md` — the approved syllabus and chapter order.
3. Inspect the preceding chapter and its lessons before writing new material.
4. Follow the approved 23-chapter syllabus and lesson order; never renumber existing lessons.
5. Avoid duplicating material already taught in earlier lessons.
6. Preserve the difficulty progression (basic → intermediate → advanced).
7. Match the established educational voice (simple, example-first, term-on-first-use).
8. Write the complete chapter into its correct directory under `chapters/`.
9. Include practical activities, worked examples, answer guidance, assessments, key terminology, further reading, and topic-specific SVGs where they improve understanding.
10. Validate the chapter (structure, numbering, links, frontmatter) before publishing.

### Mandatory Educational Writing Standard

Write for absolute beginners. Use: simple natural language, short meaningful explanations, everyday analogies, step-by-step demonstrations, gradual concept introduction, practical examples, worked solutions, clear exercise instructions, chapter summaries, and glossaries for unfamiliar terminology. Avoid: unexplained jargon, complicated sentences, assumed prior knowledge, compressed explanations, repetition across chapters, and artificial length. Technical accuracy is never sacrificed for simplicity.

### Standard Chapter Manuscript Structure

When turning a planned lesson into a full manuscript, include: title and why-this-matters opening · learning objectives · prerequisites · concept explanations with analogies · step-by-step examples · practical demonstrations (with an original SVG diagram where it materially helps) · exercises · worked solutions or answer guidance · common mistakes · summary · key terminology · knowledge assessment · further reading. Adapt the structure to the subject rather than applying it mechanically.

### Visual and Document Standards

When a diagram materially improves understanding: create an accurate original SVG for the specific concept, use a descriptive filename, store it in the chapter's assets directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Prefer a separate diagram for each distinct topic that benefits from visual explanation. Code examples must be complete and runnable.

### Research and Reference Policy

Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.

### Chapter-Generation Output Requirements

Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record (`planned` → `in-progress` → `review` → `completed`; `published` only when live on the website).

### Status Conventions

Planned lessons here carry status `planned`; 89 authored manuscripts carry status `completed`; the 3 original intro lessons carry status `published`. A file's existence never implies completion.


## Repository status

The syllabus contains 23 chapters and 92 lesson slots. All 23 chapters / 92 lessons are materialised (3 published introductions; 89 completed manuscripts). Chapter 23 is in review pending PostgreSQL execution, independent sign-off, and publication integration. The publication adapter remains at 12 chapters / 47 lessons and has not been expanded to include the professional extension. The live website subject remains COMING_SOON for the extension until publication and rendering are explicitly verified.
