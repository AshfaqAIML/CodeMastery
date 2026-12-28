# Data Structures

> Course ID `DATA-STRUCTURES` · domain `computer-science` · 14 chapters · 59 lessons · status: **coming soon** (catalog stub — 4 published intro lessons preserved verbatim).

Arrays, linked lists, stacks, queues, trees, heaps, and graphs. Learn the structures every engineer must know.

## Course Identity

| Field | Value |
|---|---|
| Course title | Data Structures |
| Course ID | `DATA-STRUCTURES` |
| Domain | `computer-science` |
| Course slug (permanent) | `data-structures` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 4 published intro lessons preserved verbatim |
| Tagline | How data is organised — the heart of computer science. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

**Course objectives.** Explain what each classic data structure is, how it stores data, and what operations it supports at what cost. Implement arrays, linked lists, stacks, queues, hash tables, trees, heaps and graphs from scratch with tests. Choose the right structure for a real problem and defend the choice with complexity and memory reasoning. Read structure documentation in any language's standard library and predict its behaviour.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |
| `chapters/NN-…/lessons/NN-….md` | Lesson files — published lessons hold their live content verbatim; planned lessons hold the generation spec. |

## Current State and How to Continue

The curriculum is fully designed (14 chapters, 59 lessons). Four intro lessons are already published on the website and preserved verbatim here (marked `published`). Chapters 1 through 12 are now complete: forty-nine lessons have full learner-facing manuscripts and embedded SVG diagrams. The current repository status is 4 published lessons, 49 completed manuscripts and 6 planned lessons. The website course remains marked COMING SOON until the content is deliberately published through the deployment pipeline.

## Latest Completed Chapter

Chapter 12 — Choosing the Right Structure is complete. Its four lessons cover workload-based structure selection, time-space trade-offs, reading library documentation and practical case studies of caches, leaderboards, loggers and social feeds. Five original SVG diagrams are embedded in the learner-facing Markdown using relative paths.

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

Planned lessons here carry status `planned`; the 4 published intro lessons carry status `published`. A file's existence never implies completion.
