# Backend Developer Interview Mastery

> Master backend interviews — questions, deep dives, and answers.

| | |
|---|---|
| **Slug** | `backend-developer-interview-mastery` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/backend-developer-interview-mastery` (in-app: Home → Browse → Backend Developer Interview Mastery) |
| **Domain** | interview-preparation |
| **Category** | Career |
| **Order** | 65 |
| **Size** | 4 modules, 43 lessons |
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
| 4 | Part 4 — Chapters 37–43 | 7 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/interview-preparation/backend-developer-interview-mastery/seed.ts   # type-check
bun content/interview-preparation/backend-developer-interview-mastery/seed.ts                              # upsert into DATABASE_URL
```

