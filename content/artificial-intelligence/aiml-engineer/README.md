# AI/ML Engineering Mastery Handbook

> A full path to AI/ML engineering — 102 chapters from basics to professional practice.

| | |
|---|---|
| **Slug** | `aiml-engineer` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/aiml-engineer` (in-app: Home → Browse → AI/ML Engineering Mastery Handbook) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 64 |
| **Size** | 9 modules, 102 lessons |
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
| 7 | Part 7 — Chapters 73–84 | 12 |
| 8 | Part 8 — Chapters 85–96 | 12 |
| 9 | Part 9 — Chapters 97–102 | 6 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/aiml-engineer/seed.ts   # type-check
bun content/artificial-intelligence/aiml-engineer/seed.ts                              # upsert into DATABASE_URL
```

