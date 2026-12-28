# Data Structures — Publication Package

> **Canonical source:** `courses/computer-science/data-structures/`
>
> **Website subject slug:** `data-structures`
>
> **Domain:** `computer-science`
>
> **Curriculum:** 14 chapter modules · 59 lessons · 4 original lessons preserved from the live catalog

This directory is the database publication adapter for the canonical Markdown course. Do not author lesson prose here. Update the Markdown under `courses/computer-science/data-structures/`, then regenerate or review the seed metadata in `seed.ts`.

## Publication contents

| Item | Count |
|---|---:|
| Chapter modules | 14 |
| Total lessons | 59 |
| Preserved live introductory lessons | 4 |
| New completed manuscripts to publish | 55 |
| Original SVG diagrams embedded in lessons | 80+ |

The four legacy lessons are Arrays, Linked Lists, Stacks and Queues, and Trees and Binary Search Trees. They are identified by their original database slugs: `arrays`, `linked-lists`, `stacks-and-queues`, and `trees`.

## Data preservation rules

The seed imports the four original tutorial records from the base catalog only as a fallback for a fresh database. When a record already exists in the database, its content, title, summary, quizzes and learner history are left intact. The seed changes only its module assignment, order and published flag so that the existing lesson appears in Chapter 1.

The remaining 55 lessons are loaded from the canonical Markdown files. YAML frontmatter is removed before storage. Local SVG references are converted to stable raw GitHub URLs for the website reader; the canonical Markdown continues to use portable relative paths for GitHub and document export.

The seed uses upserts keyed by subject slug, module slug and tutorial slug. It does not delete tutorials, quizzes, progress records, bookmarks, notes or learning-path records. The old `linear-structures` module is deleted only when it has become empty after the four introductory lessons have been moved.

## Seed and verification

Run after the base catalog has been seeded:

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/data-structures/seed.ts
bun content/computer-science/data-structures/seed.ts
bun run content:manifest
bun scripts/build-course-catalog.ts
```

The seed verifies that at least 14 chapter modules and 59 published lessons exist after execution. It requires `DATABASE_URL` and an existing `computer-science` domain.

To run all complete course seeds, use `bun run db:seed:courses`. That command also performs its documented learning-path rewiring pass and therefore requires the deployment database connection.

## Status

The canonical manuscripts are complete. This package prepares all 59 lessons for database publication. The course should be described as live only after the seed has been run against the intended database and the website's subject and lesson routes have been checked.
