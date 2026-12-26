# Complete JavaScript for Absolute Beginners

> The complete JavaScript book - from your first program to your first project.

| | |
|---|---|
| **Slug** | `complete-javascript-for-absolute-beginners` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/complete-javascript-for-absolute-beginners` (in-app: Home → Browse → Complete JavaScript for Absolute Beginners) |
| **Domain** | computer-science |
| **Category** | Programming Languages |
| **Order** | 3 |
| **Size** | 9 modules, 62 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 - Programming Foundations | 3 |
| 2 | Part 2 - JavaScript Fundamentals | 7 |
| 3 | Part 3 - Modern JavaScript | 7 |
| 4 | Part 4 - DOM Manipulation | 8 |
| 5 | Part 5 - Advanced JavaScript | 10 |
| 6 | Part 6 - APIs and Real-World Development | 8 |
| 7 | Part 7 - Professional JavaScript | 6 |
| 8 | Part 8 - JavaScript Projects | 10 |
| 9 | Part 9 - Career Preparation | 3 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/complete-javascript-for-absolute-beginners/seed.ts   # type-check
bun content/computer-science/complete-javascript-for-absolute-beginners/seed.ts                              # upsert into DATABASE_URL
```

