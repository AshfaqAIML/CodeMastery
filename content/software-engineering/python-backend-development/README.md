# Python Backend Development

> Python backend development — from APIs to production services.

| | |
|---|---|
| **Slug** | `python-backend-development` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/python-backend-development` (in-app: Home → Browse → Python Backend Development) |
| **Domain** | software-engineering |
| **Category** | Programming |
| **Order** | 77 |
| **Size** | 3 modules, 30 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–24 | 12 |
| 3 | Part 3 — Chapters 25–30 | 6 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/software-engineering/python-backend-development/seed.ts   # type-check
bun content/software-engineering/python-backend-development/seed.ts                              # upsert into DATABASE_URL
```

