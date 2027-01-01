# DBMS

 curriculum/dbms-22-chapters-visual-expansion
> Course ID `DBMS` · domain `data-science` · 22 chapters · 90 lessons · 3 published lessons · 41 completed manuscripts · 46 planned lessons · site status: **coming soon**.
=======
> Course ID `DBMS` · domain `data-science` · 12 chapters · 47 lessons · 3 published lessons · 32 completed manuscripts · 12 planned lessons · site status: **coming soon**.
 main

Normalization, ACID, indexing, transactions, and concurrency. How real databases are designed.

## Course Identity

| Field | Value |
|---|---|
| Course title | DBMS |
| Course ID | `DBMS` |
| Domain | `data-science` |
| Course slug (permanent) | `dbms` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 3 published intro lessons preserved verbatim |
| Tagline | Designing databases that scale. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

**Course objectives.** Explain what a database management system does that files cannot: safe concurrent access, transactions and crash recovery. Design relational schemas: keys, relationships and normalisation applied to real requirements. Predict query behaviour: how the engine executes a query and what indexes actually do. Administer the basics that matter: users and permissions, backups, and the modern database families' trade-offs.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |
| `chapters/NN-…/lessons/NN-….md` | Lesson files — published lessons hold their live content verbatim; completed lessons hold finished manuscripts; planned lessons hold the generation spec. |

## Current State and How to Continue

 curriculum/dbms-22-chapters-visual-expansion
The expanded curriculum contains 22 chapters and 90 lessons. Three introduction lessons are already published on the website and preserved verbatim here (marked `published`). Chapters 1 through 8 are complete at manuscript level. Chapter 9 is complete at manuscript level. Chapter 10 is complete at manuscript level: Lessons 10.1 (OLTP versus OLAP), 10.2 (Column Stores, Gently), 10.3 (NoSQL Families and When They Fit) and 10.4 (Distributed SQL, Gently) have complete learner-facing manuscripts. Chapter 11 is in progress: Lessons 11.1 (Relations, Attributes and Tuples), 11.2 (Keys and Integrity in the Relational Model) and 11.3 (Relational Algebra: Selection, Projection and Sets) have complete learner-facing manuscripts; Lesson 11.4 remains planned. Across the course, 40 lessons have completed manuscripts, 3 are published introductions, and 47 lessons remain `planned`; each planned file records what must be taught, in what sequence, with which activities.

**Mandatory DBMS rule:** keep the course between 18 and 25 meaningful chapters inclusive (approved plan: 22), with 4–8 lessons per chapter. Preserve completed and published manuscripts verbatim. Create original, topic-specific SVGs for major concepts, normally one per visualisable lesson, and link each diagram from the exact lesson with descriptive alt text and a caption.
=======
The curriculum is fully designed (12 chapters, 47 lessons). 3 intro lessons are already published on the website and preserved verbatim here (marked `published`). Chapters 1 through 8 are complete at manuscript level. Chapter 9 is now in progress: Lessons 1 (Users, Roles and Grants) and 2 (Least Privilege in Practice) are completed learner-facing manuscripts; Lessons 3–4 remain planned. Across the course, 32 lessons have completed manuscripts and 12 lessons remain `planned`; each planned file records what must be taught, in what sequence, with which activities.
 main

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

Planned lessons here carry status `planned`; completed manuscripts carry status `completed`; the 3 live intro lessons carry status `published`. A file's existence never implies completion.
