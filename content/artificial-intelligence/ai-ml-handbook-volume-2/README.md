# AI/ML Handbook Volume 2

> Interview-ready AI/ML — deep dives with clear answers.

| | |
|---|---|
| **Slug** | `ai-ml-handbook-volume-2` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/ai-ml-handbook-volume-2` (in-app: Home → Browse → AI/ML Handbook Volume 2) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 63 |
| **Size** | 5 modules, 52 lessons |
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
| 5 | Part 5 — Chapters 49–52 | 4 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/ai-ml-handbook-volume-2/seed.ts   # type-check
bun content/artificial-intelligence/ai-ml-handbook-volume-2/seed.ts                              # upsert into DATABASE_URL
```

