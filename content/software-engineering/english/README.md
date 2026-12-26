# English

> Essential English for developers — read, write, and communicate in tech.

| | |
|---|---|
| **Slug** | `english` |
| **Live status** | COMING_SOON — visible on the platform |
| **Live reference** | `GET /api/subjects/english` (in-app: Home → Browse → English) |
| **Domain** | software-engineering |
| **Category** | Career |
| **Order** | 69 |
| **Size** | 1 module, 5 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–5 | 5 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/software-engineering/english/seed.ts   # type-check
bun content/software-engineering/english/seed.ts                              # upsert into DATABASE_URL
```

