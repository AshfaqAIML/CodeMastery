# From Neurons to GPT

> The history and inner workings of AI — from early neurons to GPT.

| | |
|---|---|
| **Slug** | `from-neurons-to-gpt` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/from-neurons-to-gpt` (in-app: Home → Browse → From Neurons to GPT) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 71 |
| **Size** | 3 modules, 31 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–24 | 12 |
| 3 | Part 3 — Chapters 25–31 | 7 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/from-neurons-to-gpt/seed.ts   # type-check
bun content/artificial-intelligence/from-neurons-to-gpt/seed.ts                              # upsert into DATABASE_URL
```

