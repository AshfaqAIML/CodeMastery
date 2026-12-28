# Machine Learning

> Course ID `MACHINE-LEARNING` · domain `artificial-intelligence` · 12 chapters · 48 lessons · status: **coming soon** (catalog stub — 4 published intro lessons preserved verbatim).

From linear regression to neural networks. Learn how machines learn — supervised, unsupervised, and the math behind it.

## Course Identity

| Field | Value |
|---|---|
| Course title | Machine Learning |
| Course ID | `MACHINE-LEARNING` |
| Domain | `artificial-intelligence` |
| Course slug (permanent) | `machine-learning` |
| Level | beginner-friendly, progressive |
| Site status | COMING SOON — 4 published intro lessons preserved verbatim |
| Tagline | Teaching computers to learn from data. |

**Target learners.** Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

**Course objectives.** Explain what learning from data means and which problems genuinely call for machine learning. Train, evaluate and improve the core models — regression, classification, clustering — with honest measurements. Run a real end-to-end workflow: question, data cleaning, split, baseline, model, evaluation and presentation. Diagnose the classic failures — leakage, overfitting, imbalance — before they fool anyone.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | This file — the course's instruction manual and generation contract. |
| `chapter_outline.md` | The definitive syllabus: every chapter, its purpose, lessons, objectives and dependencies, in order. |
| `chapters/NN-…/NN-….md` | One chapter document per chapter: overview, objectives, lesson index, activities, knowledge check. |
| `chapters/NN-…/lessons/NN-….md` | Lesson files — published content, completed manuscripts, and planned lesson specifications. |

## Current State and How to Continue

The curriculum is fully designed (12 chapters, 48 lessons). Four introductory lessons are already published on the website and preserved verbatim here. Eighteen additional manuscripts are complete in the canonical course library: two in Chapter 1, four in Chapter 2, four in Chapter 3, four in Chapter 4, and four in Chapter 5. These eighteen manuscripts are not yet published on the website. The remaining 26 lessons are planned; each file records what must be taught, in what sequence, with which activities.

Current manuscript inventory: 4 published lessons · 18 completed manuscripts · 26 planned lessons. Do not describe the eighteen completed manuscripts as live until the website publication pipeline has run and the lesson routes have been verified.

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

Planned lessons here carry status `planned`; completed manuscripts carry status `completed`; and the 4 lessons already live on the website carry status `published`. A completed manuscript is not counted as published until the website import and route checks succeed. A file's existence never implies completion.
