# HTML

> Master HTML — structure, semantics, forms, and accessibility.

| | |
|---|---|
| **Slug** | `html-foundations` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/html-foundations` (in-app: Home → Browse → HTML) |
| **Domain** | web-development |
| **Category** | Web |
| **Order** | 72 |
| **Size** | 4 modules, 37 lessons |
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
| 4 | Part 4 — Chapters 37–37 | 1 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/web-development/html-foundations/seed.ts   # type-check
bun content/web-development/html-foundations/seed.ts                              # upsert into DATABASE_URL
```

