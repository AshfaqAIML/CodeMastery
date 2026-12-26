# Python DSA

> Data structures and algorithms in Python — intuition, practice, and interviews.

| | |
|---|---|
| **Slug** | `python-dsa` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/python-dsa` (in-app: Home → Browse → Python DSA) |
| **Domain** | computer-science |
| **Category** | Programming |
| **Order** | 79 |
| **Size** | 3 modules, 30 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | [`source/book.json`](./source/book.json) — original CodeVerse book |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 — Chapters 1–12 | 12 |
| 2 | Part 2 — Chapters 13–24 | 12 |
| 3 | Part 3 — Chapters 25–30 | 6 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/python-dsa/seed.ts   # type-check
bun content/computer-science/python-dsa/seed.ts                              # upsert into DATABASE_URL
```

