# Complete JavaScript for Absolute Beginners

> Course ID `COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS` · domain `computer-science` · 9 chapters · 62 lessons · status: **published (live on the website)**.

A full 58-chapter guided book covering JavaScript from absolute zero: variables, data types, functions, arrays, objects, the DOM, events, async JavaScript, APIs, and ten hands-on projects - followed by professional and career chapters (interview questions, roadmap, freelancing). Every chapter explains each term on first use, with worked examples, output blocks, exercises, MCQs, and solutions.

## Course Identity

| Field | Value |
|---|---|
| Course title | Complete JavaScript for Absolute Beginners |
| Course ID | `COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS` |
| Domain | `computer-science` |
| Course slug (permanent) | `complete-javascript-for-absolute-beginners` |
| Level | beginner-friendly, progressive |
| Site status | COMPLETE |
| Tagline | The complete JavaScript book - from your first program to your first project. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use; every lesson builds on earlier lessons in plain, everyday language.

**Course objectives.** Take the learner from zero to genuine, working competence in the subject by working through the chapters strictly in order.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, assessments. |
| `chapters/NN-…/lessons/NN-….md` | The learner-facing lesson manuscripts — the course's actual educational content. |
| `../../../content/<domain>/<slug>/` | The deployment seed (`seed.ts`) that publishes this course to the website's database. Read-only to chapter authors. |

## Chapter-Generation Instructions

Any future agent generating or editing a chapter of this course **must**:
1. Read this README completely.
2. Read `chapter_outline.md` — the approved syllabus and chapter order.
3. Inspect the preceding chapter and its lessons before writing new material.
4. Follow the approved lesson order; never renumber existing lessons.
5. Avoid duplicating material already taught in earlier lessons.
6. Preserve the difficulty progression (basic → intermediate → advanced).
7. Match the established educational voice of the existing lessons (simple, example-first, term-on-first-use).
8. Write the complete chapter into its correct directory under `chapters/`.
9. Include practical activities, worked examples and assessments in every lesson.
10. Validate the chapter (structure, numbering, links, frontmatter) before publishing.

### Mandatory Educational Writing Standard

Write for absolute beginners. Use: simple natural language, short meaningful explanations, everyday analogies, step-by-step demonstrations, gradual concept introduction, practical examples, worked solutions, clear exercise instructions, chapter summaries, and glossaries for unfamiliar terminology. Avoid: unexplained jargon, complicated sentences, assumed prior knowledge, compressed explanations, repetition across chapters, and artificial length. Technical accuracy is never sacrificed for simplicity.

### Standard Chapter Manuscript Structure

New complete chapters should contain: chapter title and introduction · learning objectives · why the subject matters · prerequisites · detailed concept explanations · step-by-step examples · practical demonstrations · diagrams where useful · exercises · worked solutions or answer guidance · common mistakes · chapter summary · key terminology · knowledge assessment · further reading. Adapt the structure to the subject rather than applying it mechanically.

### Visual and Document Standards

When a diagram materially improves understanding: create an accurate original SVG, use a descriptive filename, store it in the chapter's directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Code examples must be complete and runnable.

### Research and Reference Policy

Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.

### Chapter-Generation Output Requirements

Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record.

### Status Conventions

`planned` → `in-progress` → `review` → `completed` → `published`. A file's existence never implies completion; `published` is only used when the content is live on the website. The existing lesson manuscripts here are **published** per the site's records.

### Lossless Content Policy

The lesson manuscripts in this directory were extracted losslessly from the deployment seed. From this point the lesson files here are the canonical source: **never hand-edit `content/<domain>/<slug>/seed.ts`** (see `docs/COURSE_MIGRATION_MAP.md`).
