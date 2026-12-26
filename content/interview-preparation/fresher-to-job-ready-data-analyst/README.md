# Fresher to Job-Ready Data Analyst

> From fresher to job-ready data analyst — the complete roadmap.

| | |
|---|---|
| **Slug** | `fresher-to-job-ready-data-analyst` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/fresher-to-job-ready-data-analyst` (in-app: Home → Browse → Fresher to Job-Ready Data Analyst) |
| **Domain** | interview-preparation |
| **Category** | Data |
| **Order** | 70 |
| **Size** | 4 modules, 47 lessons |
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
| 4 | Part 4 — Chapters 37–47 | 11 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/interview-preparation/fresher-to-job-ready-data-analyst/seed.ts   # type-check
bun content/interview-preparation/fresher-to-job-ready-data-analyst/seed.ts                              # upsert into DATABASE_URL
```

