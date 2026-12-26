# Advanced Python

> Master Python functions, classes, objects & OOP — 51-part deep-dive from absolute beginner to advanced.

| | |
|---|---|
| **Slug** | `advanced-python` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/advanced-python` (in-app: Home → Browse → Advanced Python) |
| **Domain** | computer-science |
| **Category** | Programming |
| **Order** | 81 |
| **Size** | 7 modules, 48 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Parts 1–7 | 7 |
| 2 | Parts 8–14 | 7 |
| 3 | Parts 15–21 | 7 |
| 4 | Parts 22–29 | 7 |
| 5 | Parts 30–37 | 7 |
| 6 | Parts 38–46 | 7 |
| 7 | Parts 47–52 | 6 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/advanced-python/seed.ts   # type-check
bun content/computer-science/advanced-python/seed.ts                              # upsert into DATABASE_URL
```

