# Backend Engineering to AI Systems

> From backend engineering to AI systems — the bridging roadmap.

| | |
|---|---|
| **Slug** | `backend-engineering-to-ai-systems` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/backend-engineering-to-ai-systems` (in-app: Home → Browse → Backend Engineering to AI Systems) |
| **Domain** | backend-systems |
| **Category** | Programming |
| **Order** | 67 |
| **Size** | 7 modules, 75 lessons |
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
| 7 | Part 7 — Chapters 73–75 | 3 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/backend-systems/backend-engineering-to-ai-systems/seed.ts   # type-check
bun content/backend-systems/backend-engineering-to-ai-systems/seed.ts                              # upsert into DATABASE_URL
```

