# Master English Easily

> Master English easily — 40 chapters of practical language building.

| | |
|---|---|
| **Slug** | `master-english-easily` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/master-english-easily` (in-app: Home → Browse → Master English Easily) |
| **Domain** | interview-preparation |
| **Category** | Career |
| **Order** | 76 |
| **Size** | 4 modules, 40 lessons |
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
| 4 | Part 4 — Chapters 37–40 | 4 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/interview-preparation/master-english-easily/seed.ts   # type-check
bun content/interview-preparation/master-english-easily/seed.ts                              # upsert into DATABASE_URL
```

