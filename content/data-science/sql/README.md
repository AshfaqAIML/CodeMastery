# SQL — Publication Package

**Canonical source:** courses/data-science/sql/

**Website subject slug:** sql

**Domain:** data-science

**Published Core SQL adapter:** 12 chapter modules · 47 lessons · 3 original introductions preserved

**Canonical roadmap:** 23 chapters · 92 lesson slots; Chapters 13–19 add twenty-eight completed professional-extension manuscripts, while Chapters 20–23 remain planned (17 lesson slots).

This directory is the database publication adapter for the canonical SQL manuscripts. Do not author lesson prose here. Edit the Markdown under courses/data-science/sql/; the seed loads each completed lesson from its canonical file when run.

## Publication contents

| Item | Count |
|---|---:|
| Chapter modules | 12 |
| Total lessons | 47 |
| Preserved live introductions | 3 |
| New completed manuscripts | 44 |
| SVG teaching assets | 11 |

The preserved tutorials retain their existing database slugs: select-and-where, joins, and aggregations.

## Data preservation rules

The seed imports the original SQL introductions from the base catalog only as a fallback for a fresh database. When a tutorial already exists, its content, title, summary, quizzes, and learner-progress references are left intact. The seed changes only its chapter module assignment, order, and published flag.

The remaining 44 Core SQL lessons load from canonical Markdown. Professional SQL extension lessons are not included in this adapter until their complete manuscripts and publication mapping are reviewed. Frontmatter is removed before storage, lesson metadata is mapped to platform tutorial fields, and relative SVG references are rewritten to stable raw GitHub URLs for the database-backed lesson reader. The canonical Markdown retains portable relative asset links.

The seed upserts the subject, chapter modules, and tutorials by stable slugs. It does not delete tutorials, quizzes, progress, bookmarks, notes, or learning-path records. The old fundamentals module is deleted only when it is empty after its three introductions are moved.

## Static audit and preparation

Run from the repository root:

    bun scripts/audit-sql-course.ts
    bunx tsc --noEmit --skipLibCheck content/data-science/sql/seed.ts
    bun run content:manifest
    bun scripts/build-course-catalog.ts

The audit is read-only and does not require database credentials. The seed requires DATABASE_URL and an existing data-science domain. After this PR is merged and the intended target database is confirmed, the seed can be applied with:

    bun content/data-science/sql/seed.ts
    bun tools/import-course/check-seed-db.ts content/data-science/sql/seed.ts

The seed has not been run as part of this PR. The website subject remains COMING_SOON until the publication seed is deliberately applied and the live subject and lesson routes are verified.
