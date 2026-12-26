# CSS

> CSS in depth — layout, design systems, and production styling patterns.

| | |
|---|---|
| **Slug** | `css-design-systems` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/css-design-systems` (in-app: Home → Browse → CSS) |
| **Domain** | web-development |
| **Category** | Web |
| **Order** | 68 |
| **Size** | 5 modules, 51 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–24 | 12 |
| 3 | Part 3 — Chapters 25–36 | 12 |
| 4 | Part 4 — Chapters 37–48 | 12 |
| 5 | Part 5 — Chapters 49–51 | 3 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/web-development/css-design-systems/seed.ts   # type-check
bun content/web-development/css-design-systems/seed.ts                              # upsert into DATABASE_URL
```

