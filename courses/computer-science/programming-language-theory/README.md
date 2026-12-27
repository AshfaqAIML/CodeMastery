# Programming Language Theory

> Course ID `PROGRAMMING-LANGUAGE-THEORY` · domain `computer-science` · 10 chapters · 38 lessons · status: **coming soon** (catalog stub — 1 published intro lessons preserved verbatim).

Explore programming language theory: syntax vs semantics, paradigms, type systems, lambda calculus, and how language design shapes how we think.

## Course Identity

| Field | Value |
|---|---|
| Course title | Programming Language Theory |
| Course ID | `PROGRAMMING-LANGUAGE-THEORY` |
| Domain | `computer-science` |
| Course slug (permanent) | `programming-language-theory` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 1 published intro lessons preserved verbatim |
| Tagline | The science behind programming languages. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

**Course objectives.** Explain core language concepts — syntax, semantics, scope, types, memory models and paradigms — with precision but without formalism overload. Analyse an unfamiliar programming language by asking the right questions instead of memorising its manual. Compare languages and paradigms on binding, typing and abstraction, and predict how each design choice shapes everyday code. Follow a small toy interpreter to see semantics made concrete, and reason about language features' trade-offs.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |
| `chapters/NN-…/lessons/NN-….md` | Lesson files — published lessons hold their live content verbatim; planned lessons hold the generation spec. |

## Current State and How to Continue

The curriculum is fully designed (10 chapters, 38 lessons). 1 intro lesson is already published on the website and preserved verbatim here (marked `published`). All other lessons are `planned`: each file records exactly what must be taught, in what sequence, with which activities.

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

Planned lessons here carry status `planned`; the 1 published intro lesson carries status `published`. A file's existence never implies completion.
