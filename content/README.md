# CodeMastery Content Library

This directory contains the **database publication packages** for CodeMastery courses
(`https://code-mastery-inky.vercel.app`). Each directory holds an idempotent seed, import
configuration and documentation. Canonical learner-facing manuscripts may live under
`courses/`; a publication seed can load them without maintaining a second copy of the prose.

```
content/
├── README.md            ← you are here (organization rules)
├── catalog.md           ← full course inventory, cross-checked with the live site
├── manifest.json        ← machine-readable index (bun run content:manifest)
├── artificial-intelligence/   ← domain groups
│   ├── agentic-ai/
│   │   ├── README.md    ← course card: status, counts, source, notes
│   │   ├── seed.ts      ← idempotent Prisma upsert (subject → modules → tutorials → path)
│   │   ├── course.json  ← import-pipeline configuration
│   │   └── source/      ← original book JSON (or live-site export for recovered courses)
│   └── ...
├── backend-systems/
├── computer-science/
├── interview-preparation/
├── software-engineering/
└── web-development/
```

## How the platform gets its content

The website renders content from its database (Neon Postgres on Vercel), **not** from these
files directly. This library produces that database content:

```
DOCX book ──▶ tools/import-course/pipeline.py ─┐
CodeVerse book ──▶ tools/import-course/codverse.py ─┤──▶ content/<domain>/<slug>/seed.ts ──▶ Postgres ──▶ /api/* ──▶ site
plain-chapter book ──▶ tools/import-course/book.py ─┘
```

1. `bun run db:seed` — bootstraps the **base catalog** (`prisma/seed.ts`): domains,
   46 catalog subjects with their intro lessons, base learning paths, achievements.
2. `bun run db:seed:courses` — runs **every course seed** in this library
   (`scripts/seed-all-courses.ts`), in domain/slug order.
3. Every seed is an **idempotent upsert** — safe to re-run any time; it never duplicates.

Seeds are pointed at the database from `DATABASE_URL` in `.env` (Postgres in production,
SQLite for local development — see `docs/local-development.md`).

## Canonical Markdown publication adapters

### Data Structures

`computer-science/data-structures/` is the publication adapter for the canonical manuscript set in `courses/computer-science/data-structures/`. The seed preserves four existing live introductions and imports the remaining 55 completed Markdown lessons. It rewrites relative SVG links for the website reader and does not replace learner-progress or quiz records.

Run its read-only audit with `bun run content:audit:data-structures`, type-check the seed, and apply it only to the intended database with `bun run content:seed:data-structures` after review.

### SQL

`data-science/sql/` is the publication adapter for `courses/data-science/sql/`. It maps 12 canonical chapter overviews and 47 lesson entries into the subject → module → tutorial model. The three original SQL introductions are preserved by their existing tutorial slugs; the other 44 full manuscripts load from canonical Markdown at seed time. Relative SVG links are converted to stable raw GitHub URLs for the website reader.

Run the read-only audit with `bun run content:audit:sql` and type-check the seed with `bunx tsc --noEmit --skipLibCheck content/data-science/sql/seed.ts`. The SQL database seed is `bun run content:seed:sql`; it must only be run against the intended database after review. Preparing this adapter does not publish the course: the website subject remains `COMING_SOON` until the seed is deliberately applied and live routes are verified.

## Canonical Markdown publication adapter: Machine Learning

`artificial-intelligence/machine-learning/` is the publication adapter for the canonical manuscript set in `courses/artificial-intelligence/machine-learning/`. The course contains 12 chapter modules and 48 lessons. Its seed imports 44 completed manuscripts from Markdown and preserves the four original live introduction records (`introduction-to-ml`, `linear-regression`, `classification`, and `model-evaluation`). Existing legacy records are moved into Chapter 1 by changing only their module/order placement and published flag, so tutorial IDs, quizzes and learner progress remain intact. On a fresh database, the base catalog supplies those four records as fallback content.

The seed strips Markdown frontmatter, validates course/chapter/lesson IDs and completion status, checks local image files, and rewrites relative SVG links to stable raw GitHub URLs. Run the offline manuscript audit first. Type-check and run the database adapter only after the canonical manuscript branch has been merged to `main`:

```bash
bun run content:audit:machine-learning
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/machine-learning/seed.ts
bun run content:seed:machine-learning
bun run content:manifest
bun scripts/build-course-catalog.ts
```

The adapter is committed, but this change does not execute it against the website database. Keep the course described as coming soon until the seed has run against the intended database and the website subject, chapter and lesson routes have been checked.

## Canonical Markdown publication adapter: Git, GitHub & Developer Tools

`software-engineering/git-github-and-developer-tools/` is the publication adapter for the canonical manuscripts in `courses/software-engineering/git-github-and-developer-tools/`. The course contains 10 ordered chapter modules and 39 lessons. Its one original live introduction (`introduction-to-git-github-and-developer-tools`) is preserved by its existing database slug, tutorial ID, content, quizzes and learner-progress references; the seed moves only its chapter placement, order and published flag. On a fresh database, the original base-catalog lesson in `prisma/seed-subjects-4.ts` is the fallback source.

The other 38 lessons load from their canonical Markdown files. The seed validates course, chapter, lesson IDs and completion status, strips frontmatter, extracts lesson metadata, checks local SVG paths and rewrites relative image links to stable raw GitHub URLs. It upserts the 10 chapter modules and 38 completed manuscripts. The old `fundamentals` module is removed only if it is empty after the original introduction is moved; tutorials, quizzes and learner records are never deleted.

Run from the repository root:

```bash
bun run content:audit:git-github
bunx tsc --noEmit --skipLibCheck content/software-engineering/git-github-and-developer-tools/seed.ts
bun run content:seed:git-github
bun run content:manifest
bun scripts/build-course-catalog.ts
```

The audit is read-only and requires no database credentials. The seed requires `DATABASE_URL` and an existing `software-engineering` domain; run it only against the intended database after review. The seed has **not** been run as part of this repository integration. Keep the website subject `COMING_SOON` until the seed is deliberately applied and the subject page, all 10 chapter listings, lesson routes, SVG assets and preserved introduction are verified on the live website.

## Directory naming rules

- Domain directories use the platform's domain slugs (`computer-science`, `web-development`, …).
- Course directories use the subject slug exactly as it appears in the URL/API
  (`/api/subjects/<slug>`) — never invent new spellings.
- A course is added under the domain shown on the live site. When in doubt, check
  `GET /api/subjects/<slug>` → `domain.slug`.

## Adding a new course (checklist)

1. **Prepare the source.** Put the book/source material in
   `content/<domain>/<slug>/source/` (or keep it out of git if it is binary DOCX — see
   `tools/import-course/README.md`).
2. **Create `course.json`** in the course directory — subject record (slug, name, tagline,
   description, icon, color, category, order, status), learning-path record, optional units.
   Copy an existing course directory as a template.
3. **Generate the seed** with the matching import pipeline (see `tools/import-course/README.md`),
   or write `seed.ts` by hand following the same upsert pattern.
4. **Write the course `README.md`** (copy an existing one; keep the table format).
5. **Verify:** `bunx tsc --noEmit --skipLibCheck content/<domain>/<slug>/seed.ts`
6. **Seed & check:** `bun content/<domain>/<slug>/seed.ts`, then
   `bun tools/import-course/check-seed-db.ts content/<domain>/<slug>/seed.ts`.
7. **Regenerate the manifest:** `bun run content:manifest`, and update `catalog.md`.

New domain directories can be added freely — the manifest and the seed runner discover
them automatically. No structural change is needed to add courses.

## Conventions learned from the audit (2026-12-27)

- **Status:** `COMPLETE` requires > 10 published tutorials; it is declared in the seed
  (`status:` field) and in `course.json` so regeneration is faithful.
  `scripts/setup-course-status.ts` is a status-only safety net (it no longer moves
  subjects into a "Completed" domain — that experiment was reverted).
- **Superseded stubs:** when a full course replaces a base-catalog stub
  (`operating-systems`, `system-design`, `software-engineering`), the course seed removes
  the superseded modules so a fresh database matches the live site.
- **Kept stubs:** `agentic-ai` keeps its base-catalog intro module — base + course = the
  live content (31 lessons).
- **Outline previews:** `scripts/seed-course-outlines.ts` now preserves any existing
  non-placeholder lesson with a matching title, moving it into the designed chapter
  without replacing its authored body or creating a duplicate preview row. This keeps
  canonical Markdown adapters safe when the outline preview seed is rerun.
- **Quizzes:** quiz answer keys live only in the database (the API never exposes them).
  When recovering content from the live site, quiz answers cannot be exported — see
  `content/computer-science/logic-building-cpp/README.md`.

## What is NOT here

- **The base catalog** (46 stub subjects with intro lessons) lives in `prisma/seed.ts`.
  Those subjects are listed in `catalog.md` and in `manifest.json` under `catalogSubjects`.
- **This application's code** lives in `src/` — see the top-level `README.md`.
