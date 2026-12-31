# Data Structures

> Course ID `DATA-STRUCTURES` · domain `computer-science` · **20-chapter curriculum** · 89 planned lessons (4 preserved published lessons; 60 completed manuscripts; 25 planned extension lessons). Site status: **COMING SOON** until the complete advanced extension is deliberately published.

Arrays, linked lists, stacks, queues, hash tables, trees, heaps, graphs and advanced structures used in indexing, storage, spatial search, persistent systems and concurrent software.

## Course Identity

| Field | Value |
|---|---|
| Course title | Data Structures |
| Course ID | `DATA-STRUCTURES` |
| Domain | `computer-science` |
| Course slug | `data-structures` |
| Level | beginner-friendly, progressive to advanced |
| Curriculum | 20 chapters; 89 planned lessons |
| Current authored content | 15 chapters; 64 learner-facing lesson manuscripts |
| Site status | COMING SOON — do not mark published until the full course is intentionally released |
| Tagline | How data is organised — the heart of computer science. |

**Target learners.** Absolute beginners. Every term is explained on first use. The first 14 chapters establish the core; Chapters 15–20 form the advanced extension.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | Course instructions and generation contract. |
| `chapter_outline.md` | Authoritative 20-chapter syllabus, lesson plans, dependencies, visual asset index and completion criteria. |
| `chapters/NN-…/NN-….md` | Chapter overview, objectives, lesson index, activities and assessment. |
| `chapters/NN-…/lessons/NN-….md` | Learner-facing manuscripts with frontmatter, examples, exercises and embedded diagrams. |
| `chapters/NN-…/lessons/*.svg` | Lesson-specific diagrams stored beside the lesson that references them. |

## Current State and How to Continue

The original 14-chapter core track is preserved: 59 lessons, comprising four legacy lessons already published and 55 completed learner-facing manuscripts. The expanded programme contains 20 chapters and 89 planned lessons. Chapter 15 — Advanced Range-Query Structures — is authored with five complete lessons and ten original SVG diagrams. Chapters 16–20 have approved lesson plans in `chapter_outline.md`, but their manuscripts and SVG assets remain planned.

Do not claim the whole course is complete while any of Chapters 16–20 remain planned. Do not mark the site published merely because Markdown files exist. Website content is controlled by the canonical seed and release pipeline.

## Latest Completed Chapter

**Chapter 15 — Advanced Range-Query Structures** covers interval boundaries, prefix sums, Fenwick trees, segment trees, lazy propagation, sparse tables and workload-based structure selection. Five learner-facing lessons contain Python examples, complexity analysis, exercises, answer guidance, common mistakes, terminology and assessments. Ten original SVG diagrams are embedded with descriptive alt text and relative paths.

## Visual Upgrade Progress

Chapter 1 has a real-time Three.js guided workbench. Chapter 2 has twelve original SVG diagrams and an interactive Three.js lab for complexity growth, dynamic-array capacity, memory layout and benchmarking. Chapter 3 has fifteen original SVG diagrams and a Three.js lab for indexed operations, shifting, capacity, geometric growth and row-major offsets. Chapter 15 adds ten topic-specific, static SVGs for range boundaries, prefix-sum update costs, Fenwick blocks, segment-tree interval decomposition, lazy tags, sparse-table overlap and structure selection.

## Chapter-Generation Instructions

Any future agent generating a chapter **must**:

1. Read this README and the authoritative `chapter_outline.md`.
2. Follow the approved 20-chapter order and lesson titles. Never renumber existing chapters or lessons.
3. Inspect preceding chapters and existing assets. Avoid repeating taught material; add genuine depth or a new application.
4. Write for absolute beginners first, then build toward advanced professional understanding.
5. Include measurable objectives, prerequisites, step-by-step teaching, worked examples, runnable demonstrations, real-world applications, exercises with answer guidance, common mistakes, a summary, key terminology, knowledge assessment and credible references.
6. Create original, topic-specific SVGs for major concepts and embed them in the exact lesson where they are taught. Prefer one or more dedicated diagrams per lesson.
7. Give every SVG a descriptive filename, responsive `viewBox`, accessible `<title>` and `<desc>`, readable labels, a consistent identity and no external dependencies. Add useful alt text and captions; do not leave unreferenced or broken assets.
8. Use interactive labs only as supplements; static manuscripts and diagrams must remain independently understandable.
9. Validate frontmatter, sequential IDs, word count, code examples, local links and image references.
10. Update the canonical publication seed only when a lesson is ready for the website pipeline. Never report planned content as published.

### Mandatory Educational Writing Standard

Use plain natural language. Define unfamiliar terms at first use. Explain why each idea matters and show the steps of important operations. Do not compress complex ideas into a short paragraph. Cover normal cases, edge cases, trade-offs and common misconceptions without sacrificing technical accuracy.

### Mandatory Visual Standard

Choose the diagram type that best explains the concept: memory layout, hierarchy, flowchart, decision map, comparison, operation trace, mathematical plot, spatial partition, state transition or system architecture. Avoid decorative shapes and generic artwork. Keep diagrams mobile-readable and dependency-free.

### Status Conventions

The four legacy lessons retain their `published` status and content. Completed manuscripts remain `completed`. Chapters 16–20 and their lessons remain `planned` until manuscripts and assets are actually authored, reviewed and validated. File existence alone does not mean a lesson is complete.
