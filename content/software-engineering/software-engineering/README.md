# Software Engineering

> Learn how real software is planned, built, tested, and maintained - from requirements to architecture and quality.

| | |
|---|---|
| **Slug** | `software-engineering` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/software-engineering` (in-app: Home → Browse → Software Engineering) |
| **Domain** | software-engineering |
| **Category** | Software Engineering |
| **Order** | 20 |
| **Size** | 1 module, 13 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Engineering Practices | 0 |
| 2 | Part 1 - Software Engineering | 13 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/software-engineering/software-engineering/seed.ts   # type-check
bun content/software-engineering/software-engineering/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Supersedes the base-catalog stub.** The live site shows only this course's modules; the seed removes the superseded base-catalog modules (a no-op on production, where they are already gone). Note: the production DB still has an empty `fundamentals` module under Software Engineering (0 lessons) that a fresh seed will not recreate.

