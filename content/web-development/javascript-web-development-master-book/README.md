# JavaScript for Web Development Master Book

> The complete JavaScript web development master book.

| | |
|---|---|
| **Slug** | `javascript-web-development-master-book` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/javascript-web-development-master-book` (in-app: Home → Browse → JavaScript for Web Development Master Book) |
| **Domain** | web-development |
| **Category** | Web |
| **Order** | 74 |
| **Size** | 3 modules, 35 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–24 | 12 |
| 3 | Part 3 — Chapters 25–35 | 11 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/web-development/javascript-web-development-master-book/seed.ts   # type-check
bun content/web-development/javascript-web-development-master-book/seed.ts                              # upsert into DATABASE_URL
```

