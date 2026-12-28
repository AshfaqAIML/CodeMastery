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
| `chapters/NN-…/lessons/NN-….md` | Lesson files — retain the original body of published lessons; supplemental visual labs may be appended without rewriting that body. Planned lessons hold the generation spec. |

## Current State and How to Continue

The curriculum is fully designed (14 chapters, 59 lessons). Four intro lessons are already published on the website and preserved verbatim here (marked `published`). All 14 chapters are now complete: fifty-five lessons have full learner-facing manuscripts and embedded SVG diagrams. Together with the four preserved published lessons, all 59 lessons have content. The current repository status is 4 published lessons and 55 completed manuscripts, with no planned lessons remaining. The website course remains marked COMING SOON until the content is deliberately published through the deployment pipeline.

## Latest Completed Chapter

Chapter 14 — Final Assessment and Next Steps is complete. Its three lessons guide learners through a course-wide self-assessment, a 30-question mock final with answer guidance, and a practical transition into algorithms. Three original SVG diagrams are embedded in the learner-facing Markdown using relative paths.

## Visual Upgrade Progress

Chapter 1 has been upgraded to a real-time Three.js 3D guided workbench inspired by the referenced OS Visualized lesson experience. Its six lessons have synchronized step-by-step explanations alongside actual 3D geometry, perspective, lighting, shadows, animated state changes, orbit/zoom controls and object selection. The workbench includes lesson navigation, step progress, previous/next, replay, autoplay/pause and keyboard controls. It requires internet access for Three.js and OrbitControls from public CDNs. Existing lesson SVGs remain embedded as static fallbacks, and the original exploratory 3D playground remains available separately. This actual 3D, lesson-centred approach—not flat SVG slides or isometric-looking 2D artwork—is the visual standard for upcoming chapter upgrades.

Chapter 2 has been enhanced with twelve original SVG diagrams (three per lesson) and an interactive Three.js lab for complexity growth, dynamic-array capacity, memory layout and optional browser benchmarking.

Chapter 3 — Arrays and Dynamic Arrays — has been enhanced with fifteen original SVG diagrams (three per lesson) and a standalone interactive Three.js lab. The lab demonstrates indexed reads and updates, insertion/deletion shifts, append/pop, linear search, traversal, length versus capacity, geometric resizing and row-major matrix offsets. The SVGs are embedded directly in the five lesson Markdown files using relative paths. The 3D view is conceptual, depends on a Three.js CDN, and has static SVG fallbacks. Continue the visual upgrade in syllabus order; preserve existing lesson bodies and append visual sections rather than rewriting published material.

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

When a diagram materially improves understanding: create an accurate original SVG, use a descriptive filename, store it beside the lesson or in the chapter's directory, embed it with Markdown image syntax and descriptive alt text, and keep tables and code examples portable for DOCX/PDF export and the website importer. Code examples must be complete and runnable. Add multiple original, lesson-specific SVGs when they improve comprehension, and embed them directly in Markdown with descriptive alt text and relative paths. For operations that benefit from experimentation, add a standalone interactive simulation with clear controls, reset behaviour and explanatory feedback. Three-dimensional demonstrations must include a static SVG fallback and document any external runtime dependency; never make core explanations depend on the simulation loading.

### Research and Reference Policy

Prefer official documentation and reputable sources. Verify claims. Never fabricate citations, publications or URLs. Keep a reference list for source-dependent material and distinguish established facts from illustrative examples.

### Chapter-Generation Output Requirements

Every chapter-generation task must produce: the complete learner-facing lesson manuscript(s) in the correct directory · relevant SVG diagrams or other supporting assets · exercises and assessments · references · and an honest status record (`planned` → `in-progress` → `review` → `completed`; `published` only when live on the website).

### Status Conventions

Planned lessons here carry status `planned`; the 4 published intro lessons carry status `published`. A file's existence never implies completion.
