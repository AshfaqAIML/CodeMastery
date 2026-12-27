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
- All 42 coming-soon catalog stubs now have designed curricula (programme Prompts 03–05): README.md, chapter_outline.md, chapter planning files and lesson generation specs, with their published intro lessons preserved verbatim. Source of truth: tools/courses/curricula/*.ts (see docs/CURRICULUM_DESIGN_REPORT.md).

## Regenerating and verifying

```bash
bun tools/courses/extract-content.ts          # regenerate (deterministic, idempotent)
bun tools/courses/extract-content.ts --verify # audit the tree against content/manifest.json
```

- `artificial-intelligence/` — 20 course(s) (7 coming-soon with designed curricula)
- `backend-systems/` — 7 course(s) (3 coming-soon with designed curricula)
- `cloud-devops/` — 2 course(s) (2 coming-soon with designed curricula)
- `computer-science/` — 22 course(s) (14 coming-soon with designed curricula)
- `cybersecurity/` — 2 course(s) (2 coming-soon with designed curricula)
- `data-engineering/` — 3 course(s) (3 coming-soon with designed curricula)
- `data-science/` — 3 course(s) (3 coming-soon with designed curricula)
- `interview-preparation/` — 4 course(s) (1 coming-soon with designed curricula)
- `software-engineering/` — 11 course(s) (6 coming-soon with designed curricula)
- `web-development/` — 5 course(s) (1 coming-soon with designed curricula)
