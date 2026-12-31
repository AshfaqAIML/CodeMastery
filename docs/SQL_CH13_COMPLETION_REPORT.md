# SQL Chapter 13 — Completion and Curriculum Status

## Chapter result

**Chapter 13 — DDL and Schema Lifecycle** has been authored as four complete learner-facing lessons:

1. DDL and the CREATE TABLE Blueprint
2. Changing and Retiring Tables Safely
3. Identity Columns, Sequences, and RETURNING
4. Schemas, Namespaces, and Database Introspection

Each lesson includes learning objectives, prerequisites, detailed explanations, PostgreSQL examples, practical work, exercises, worked answer guidance, common mistakes, a summary, terminology, a knowledge check, and official references.

## Visual assets

Fourteen original SVG assets were created under the chapter's assets directory. Each diagram is linked from the appropriate lesson with descriptive alt text and includes a title, description, and responsive viewBox.

## Course structure

The syllabus contains 23 chapters and 92 lesson slots. Chapters 1–12 remain the completed Core SQL course. Chapter 13 is now authored. Chapters 14–23 remain planned, with 41 lesson slots still to write.

| Status | Chapters | Lesson slots |
|---|---:|---:|
| Core SQL complete | 12 | 47 |
| Professional SQL authored in this change | 1 | 4 |
| Professional SQL still planned | 10 | 41 |
| **Total roadmap** | **23** | **92** |

The three original published introductions and 44 previously completed manuscripts are preserved. Chapter 13 adds four completed manuscripts, so the repository now has 48 completed manuscripts and 3 published introductions.

## Publication boundary

The existing database seed is deliberately unchanged. It continues to cover the original 12-chapter / 47-lesson Core SQL adapter. The new Chapter 13 content is committed to the canonical course source but is not claimed to be live on the website. The extension should be published only after the complete professional sequence has been authored, audited, integrated, and rendered successfully.

## Validation still required in a local checkout

- Run `bun scripts/audit-sql-course.ts`.
- Run the repository's type, lint, and content-manifest checks.
- Verify all SVGs render in the lesson renderer.
- Confirm Chapter 13 is not inadvertently added to the Core SQL seed before the extension is ready.
