# Complete Python

> Professional Python engineering — tools, patterns, and production skills.

| | |
|---|---|
| **Slug** | `python-engineering` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/python-engineering` (in-app: Home → Browse → Complete Python) |
| **Domain** | software-engineering |
| **Category** | Programming |
| **Order** | 80 |
| **Size** | 6 modules, 69 lessons |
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
| 6 | Part 6 — Chapters 61–69 | 9 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/software-engineering/python-engineering/seed.ts   # type-check
bun content/software-engineering/python-engineering/seed.ts                              # upsert into DATABASE_URL
```

