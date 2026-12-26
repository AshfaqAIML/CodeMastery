# AI From Scratch

> The complete AI journey — from machine learning fundamentals to production systems.

| | |
|---|---|
| **Slug** | `ai-from-scratch` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/ai-from-scratch` (in-app: Home → Browse → AI From Scratch) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 55 |
| **Size** | 2 modules, 17 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–17 | 5 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/ai-from-scratch/seed.ts   # type-check
bun content/artificial-intelligence/ai-from-scratch/seed.ts                              # upsert into DATABASE_URL
```

