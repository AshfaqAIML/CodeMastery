# Advanced Backend and System Design

> Designing robust backends — architecture, scaling, caching, and system design.

| | |
|---|---|
| **Slug** | `advanced-backend-and-system-design` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/advanced-backend-and-system-design` (in-app: Home → Browse → Advanced Backend and System Design) |
| **Domain** | backend-systems |
| **Category** | Systems |
| **Order** | 54 |
| **Size** | 2 modules, 16 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–16 | 4 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/backend-systems/advanced-backend-and-system-design/seed.ts   # type-check
bun content/backend-systems/advanced-backend-and-system-design/seed.ts                              # upsert into DATABASE_URL
```

