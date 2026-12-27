# CodeMastery — Canonical Course Library

> One canonical directory per course, organised domain → course → chapters → lessons,
> as defined by the Master Repository Transformation Programme (Prompt 02).
> Master inventory: `docs/COURSE_CATALOG.md`; provenance: `docs/COURSE_MIGRATION_MAP.md`.

## What lives here

| Path | Meaning |
|---|---|
| `<domain>/<course>/README.md` | The course's instruction manual and generation contract. |
| `<domain>/<course>/chapter_outline.md` | The definitive syllabus for the course. |
| `<domain>/<course>/chapters/NN-…/NN-….md` | Chapter documents. |
| `<domain>/<course>/chapters/NN-…/lessons/NN-….md` | Learner-facing lesson manuscripts (canonical content). |
| `<domain>/README.md` | Domain index of its courses. |

## Relationship to `content/` and the website

- This library is the **canonical home of the educational manuscripts**.
- `content/<domain>/<slug>/seed.ts` files are **deployment artifacts** that publish the courses to the website's database. They are generated — never hand-edit them.
- The lesson files here were extracted losslessly from those seeds; from this point forward, content work happens HERE and flows to the site through the content pipeline (see `docs/COURSE_MIGRATION_MAP.md` and the programme's Prompt 07).
- Coming-soon courses (catalog stubs) receive their directories as their curricula are designed (Prompts 03–05).

## Regenerating and verifying

```bash
bun tools/courses/extract-content.ts          # regenerate (deterministic, idempotent)
bun tools/courses/extract-content.ts --verify # audit the tree against content/manifest.json
```

- `artificial-intelligence/` — 13 course(s)
- `backend-systems/` — 4 course(s)
- `computer-science/` — 8 course(s)
- `interview-preparation/` — 3 course(s)
- `software-engineering/` — 5 course(s)
- `web-development/` — 4 course(s)

