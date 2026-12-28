# Machine Learning — Publication Package

> **Canonical source:** `courses/artificial-intelligence/machine-learning/`
>
> **Website subject slug:** `machine-learning`
>
> **Domain:** `artificial-intelligence`
>
> **Curriculum:** 12 chapter modules · 48 lessons · 4 existing live introductions preserved

This directory is the database publication adapter for the canonical Machine Learning manuscripts. Do not author lesson prose here. Write and review the Markdown under `courses/artificial-intelligence/machine-learning/`; this seed reads those files at runtime and publishes their contents to the CodeMastery database.

## Publication contents

| Item | Count |
|---|---:|
| Chapter modules | 12 |
| Total lessons | 48 |
| Existing live introduction records preserved | 4 |
| Completed Markdown manuscripts to import | 44 |
| Lesson-specific SVG diagrams | 20+ |

The four original live lessons retain their database slugs: `introduction-to-ml`, `linear-regression`, `classification`, and `model-evaluation`. When those records already exist, the seed changes only their chapter module, order and published flag. Their content, tutorial IDs, quizzes and learner progress remain attached to the original records. On a fresh database, the original catalog seed supplies the four lessons as a fallback.

The remaining 44 lessons are loaded from canonical Markdown. YAML frontmatter is removed before storage. Local SVG references are checked against the repository and rewritten to stable raw GitHub URLs for the database-backed lesson reader. The Markdown continues to use portable relative paths for GitHub review and document export.

## Seed and verification

Run the database-free manuscript audit first. Then, after the base catalog has been seeded and the canonical Markdown is present on `main` (the published SVG URLs point to the main branch), type-check and run the adapter:

```bash
bun run content:audit:machine-learning
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/machine-learning/seed.ts
bun run content:seed:machine-learning
bun run content:manifest
bun scripts/build-course-catalog.ts
```

The seed is idempotent. It upserts the Machine Learning subject, 12 ordered chapter modules and 48 lesson records. It removes the old `fundamentals` module only when it is empty after the original lessons have been moved. It verifies that at least 12 chapter modules and 48 published lessons exist before reporting success.

The seed requires `DATABASE_URL` and an existing `artificial-intelligence` domain. Run it only against the intended database. To run every complete course package, use `bun run db:seed:courses`; that command also performs the repository's learning-path rewiring pass and requires the configured database connection.

## Status

The 12-chapter, 48-lesson manuscript is complete and the publication adapter is prepared. **The website database has not been seeded by this repository change.** Do not describe the course as live until the seed has run against the intended database and the subject page, chapter listing, lesson routes, images and preserved legacy lessons have been checked on the website.
