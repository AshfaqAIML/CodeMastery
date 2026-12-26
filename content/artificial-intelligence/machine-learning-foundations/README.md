# Machine Learning Foundations

> Machine learning foundations — core concepts and intuition.

| | |
|---|---|
| **Slug** | `machine-learning-foundations` |
| **Live status** | COMING_SOON — visible on the platform |
| **Live reference** | `GET /api/subjects/machine-learning-foundations` (in-app: Home → Browse → Machine Learning Foundations) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 75 |
| **Size** | 1 module, 7 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–7 | 7 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/machine-learning-foundations/seed.ts   # type-check
bun content/artificial-intelligence/machine-learning-foundations/seed.ts                              # upsert into DATABASE_URL
```

