# Git, GitHub & Developer Tools — Publication Package

**Canonical source:** `courses/software-engineering/git-github-and-developer-tools/`

**Website subject slug:** `git-github-and-developer-tools`

**Domain:** `software-engineering`

**Curriculum:** 10 chapter modules · 39 lessons · 1 original live introduction preserved

This directory is the database publication adapter for the canonical Git, GitHub & Developer Tools manuscripts. Do not author lesson prose here. Write and review the Markdown under `courses/software-engineering/git-github-and-developer-tools/`; the seed reads those files and publishes their contents to the CodeMastery database.

## Publication contents

| Item | Count |
|---|---:|
| Chapter modules | 10 |
| Total lessons | 39 |
| Existing live introduction records preserved | 1 |
| Completed Markdown manuscripts to import | 38 |
| Original SVG teaching assets across the course | 40 |

The original tutorial retains its existing database slug: `introduction-to-git-github-and-developer-tools`. When that record already exists, the seed changes only its chapter assignment, order and published flag. Its existing content, tutorial ID, quizzes and learner-progress links remain intact. On a fresh database, the base catalog seed in `prisma/seed-subjects-4.ts` supplies the original introduction as a fallback.

The remaining 38 lessons are loaded from canonical Markdown. YAML frontmatter is removed before storage. Lesson metadata is mapped to platform tutorial fields, and local SVG references are checked against the repository and rewritten to stable raw GitHub URLs for the database-backed lesson reader. Canonical Markdown keeps portable relative image paths for GitHub review and document export.

## Seed and verification

Run from the repository root:

```bash
bun run content:audit:git-github
bunx tsc --noEmit --skipLibCheck content/software-engineering/git-github-and-developer-tools/seed.ts
bun run content:seed:git-github
bun run content:manifest
bun scripts/build-course-catalog.ts
```

The manuscript audit is read-only and does not require database credentials. The seed is an idempotent upsert. It preserves the existing introduction, upserts the 10 ordered chapter modules and imports the 38 completed Markdown manuscripts. It removes the old `fundamentals` module only if it is empty after the existing introduction has been moved. It never deletes tutorials, quizzes, learner progress, bookmarks or notes.

The seed requires `DATABASE_URL` and an existing `software-engineering` domain. Run it only against the intended database, after this canonical content and the publication adapter have been merged to `main`. To seed only this course from the all-course runner, use `bun scripts/seed-all-courses.ts --only git-github-and-developer-tools`.

## Publication status

The 10-chapter, 39-lesson manuscript is complete and this adapter prepares its database publication. **The website database has not been seeded by this repository change.** Keep the website subject in `COMING_SOON` until the adapter has been deliberately run against the intended database and the subject page, all 10 chapter listings, lesson routes, diagrams and preserved legacy introduction have been checked on the live website.
