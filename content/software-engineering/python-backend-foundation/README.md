# Python Backend Foundation

> Python backend foundations — fundamentals through advanced topics.

| | |
|---|---|
| **Slug** | `python-backend-foundation` |
| **Live status** | COMING_SOON — visible on the platform |
| **Live reference** | `GET /api/subjects/python-backend-foundation` (in-app: Home → Browse → Python Backend Foundation) |
| **Domain** | software-engineering |
| **Category** | Programming |
| **Order** | 78 |
| **Size** | 1 module, 10 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–10 | 10 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/software-engineering/python-backend-foundation/seed.ts   # type-check
bun content/software-engineering/python-backend-foundation/seed.ts                              # upsert into DATABASE_URL
```

