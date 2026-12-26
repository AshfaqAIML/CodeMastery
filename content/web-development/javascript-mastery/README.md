# JavaScript

> JavaScript in depth — fundamentals to advanced patterns, with exercises and MCQs.

| | |
|---|---|
| **Slug** | `javascript-mastery` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/javascript-mastery` (in-app: Home → Browse → JavaScript) |
| **Domain** | web-development |
| **Category** | Web |
| **Order** | 73 |
| **Size** | 5 modules, 54 lessons |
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
| 5 | Part 5 — Chapters 49–54 | 6 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/web-development/javascript-mastery/seed.ts   # type-check
bun content/web-development/javascript-mastery/seed.ts                              # upsert into DATABASE_URL
```

