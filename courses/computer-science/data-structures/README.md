# Data Structures

> Course ID `DATA-STRUCTURES` · domain `computer-science` · **20-chapter curriculum** · 89-lesson curriculum (69 authored and published lessons; 20 lessons planned across Chapters 17–20). Site status: **PUBLISHED** for the current 16-chapter, 69-lesson release. The repository catalogue records the course as live (COMPLETE), not awaiting a database seed.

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
| Current authored content | 16 chapters; 69 learner-facing lessons |
| Site status | PUBLISHED — current site inventory: 16 chapters and 69 lessons; Chapters 17–20 are planned extensions |
| Tagline | How data is organised — the heart of computer science. |

**Target learners.** Absolute beginners. Every term is explained on first use. The first 14 chapters establish the core; Chapters 15–20 form the advanced extension.

**Course objectives.** Explain what each structure stores, which operations it supports and what those operations cost. Implement core structures from scratch, select structures for real workloads, and reason about memory and complexity. Extend that understanding to range queries, string indexing, spatial data, persistence, storage engines and concurrent access.

## Repository Navigation

| Path | Meaning |
|---|---|
| `README.md` | Course instructions and generation contract. |
| `chapter_outline.md` | Authoritative 20-chapter syllabus, lesson plans, dependencies, visual asset index and completion criteria. |
| `chapters/NN-…/NN-….md` | Chapter overview, objectives, lesson index, activities and assessment. |
| `chapters/NN-…/lessons/NN-….md` | Learner-facing manuscripts with frontmatter, examples, exercises and embedded diagrams. |
| `chapters/NN-…/lessons/*.svg` | Lesson-specific diagrams stored beside the lesson that references them. |

## Current State and How to Continue

The original 14-chapter core track is preserved: 59 lessons, comprising four legacy lessons already published and 55 completed learner-facing manuscripts. Chapters 15 and 16 add ten more completed manuscripts, bringing the authored inventory to 69 lessons across 16 chapters. The expanded curriculum contains 20 chapters and 89 lessons in total. The current published site inventory is 16 chapters and 69 lessons. Chapters 17–20 have approved lesson plans in `chapter_outline.md`, but their manuscripts and SVG assets remain planned.

Do not claim the full 20-chapter curriculum is complete while any of Chapters 17–20 remain planned. The current 16-chapter, 69-lesson release is published. Future chapters must pass the canonical seed, audit and release workflow before being described as live.

## Latest Completed Chapters

**Chapter 15 — Advanced Range-Query Structures** covers interval boundaries, prefix sums, Fenwick trees, segment trees, lazy propagation, sparse tables and workload-based structure selection. It contains five learner-facing lessons and ten original SVG diagrams.

**Chapter 16 — Advanced String Indexes** covers suffixes, suffix arrays, prefix doubling, binary-search pattern lookup, LCP arrays, Kasai's algorithm, suffix trees, suffix automata and workload-based structure selection. It contains five learner-facing lessons and eleven original SVG diagrams, including a dedicated prefix-doubling visual. The Python examples include direct reference implementations for validation.

## Visual Upgrade Progress

Chapter 1 has a real-time Three.js guided workbench. Chapter 2 has twelve original SVG diagrams and an interactive Three.js lab for complexity growth, dynamic-array capacity, memory layout and benchmarking. Chapter 3 has fifteen original SVG diagrams and a Three.js lab for indexed operations, shifting, capacity, geometric growth and row-major offsets.

Chapter 15 adds ten topic-specific SVGs for range boundaries, prefix-sum update costs, Fenwick blocks, segment-tree interval decomposition, lazy tags, sparse-table overlap and structure selection. Chapter 16 adds eleven visuals for suffix formation, trie/index comparison, suffix ordering, prefix doubling, pattern intervals, LCP values, repeated substrings, suffix-tree compression, suffix-automaton states and workload selection. All these diagrams are static, responsive and dependency-free.

## Chapter-Generation Instructions

Any future agent generating a chapter **must**:

1. Read this README and the authoritative `chapter_outline.md`.
2. Follow the approved 20-chapter order and lesson titles. Never renumber existing chapters or lessons.
3. Inspect preceding chapters and existing assets. Avoid repeating taught material; add genuine depth or a new application.
4. Write for absolute beginners first, then build toward advanced professional understanding.
5. Include measurable objectives, prerequisites, step-by-step teaching, worked examples, runnable demonstrations, real-world applications, exercises with answer guidance, common mistakes, a summary, key terminology, knowledge assessment and credible references.
6. Create original, topic-specific SVGs for major concepts and embed them in the exact lesson where they are taught. Prefer one or more dedicated diagrams per lesson.
7. Give every SVG a descriptive filename, responsive viewBox, accessible `<title>` and `<desc>`, readable labels, a consistent identity and no external dependencies. Add useful alt text and captions; do not leave unreferenced or broken assets.
8. Use interactive labs only as supplements; static manuscripts and diagrams must remain independently understandable.
9. Validate frontmatter, sequential IDs, word count, code examples, local links and image references.
10. Update the canonical publication seed only when a lesson is ready for the website pipeline. Never report planned content as published.

### Mandatory Educational Writing Standard

Use plain natural language. Define unfamiliar terms at first use. Explain why each idea matters and show the steps of important operations. Do not compress complex ideas into a short paragraph. Cover normal cases, edge cases, trade-offs and common misconceptions without sacrificing technical accuracy.

### Mandatory Visual Standard

Choose the diagram type that best explains the concept: memory layout, hierarchy, flowchart, decision map, comparison, operation trace, mathematical plot, spatial partition, state transition or system architecture. Avoid decorative shapes and generic artwork. Keep diagrams mobile-readable and dependency-free.

### Status Conventions

The four legacy lessons retain their `published` status and content. Completed manuscripts remain `completed`. Chapters 17–20 and their lessons remain `planned` until manuscripts and assets are actually authored, reviewed and validated. File existence alone does not mean a lesson is complete.
