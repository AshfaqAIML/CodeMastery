# AI/ML Handbook Volume 1

> The complete AI/ML handbook — concepts, math, and models built from scratch.

| | |
|---|---|
| **Slug** | `ai-ml-handbook-volume-1` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/ai-ml-handbook-volume-1` (in-app: Home → Browse → AI/ML Handbook Volume 1) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 62 |
| **Size** | 7 modules, 73 lessons |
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
| 4 | Part 4 — Chapters 37–48 | 12 |
| 5 | Part 5 — Chapters 49–60 | 12 |
| 6 | Part 6 — Chapters 61–72 | 12 |
| 7 | Part 7 — Chapters 73–73 | 1 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/ai-ml-handbook-volume-1/seed.ts   # type-check
bun content/artificial-intelligence/ai-ml-handbook-volume-1/seed.ts                              # upsert into DATABASE_URL
```

