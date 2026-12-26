# Backend Development and Databases

> Backend development with databases — SQL, design, and data modeling.

| | |
|---|---|
| **Slug** | `backend-development-and-databases` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/backend-development-and-databases` (in-app: Home → Browse → Backend Development and Databases) |
| **Domain** | backend-systems |
| **Category** | Programming |
| **Order** | 66 |
| **Size** | 2 modules, 15 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–15 | 3 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/backend-systems/backend-development-and-databases/seed.ts   # type-check
bun content/backend-systems/backend-development-and-databases/seed.ts                              # upsert into DATABASE_URL
```

