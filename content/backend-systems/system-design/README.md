# System Design

> Design systems that scale - from requests and clients to trade-offs and capacity thinking.

| | |
|---|---|
| **Slug** | `system-design` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/system-design` (in-app: Home → Browse → System Design) |
| **Domain** | backend-systems |
| **Category** | Backend |
| **Order** | 10 |
| **Size** | 1 module, 18 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 - System Design | 18 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/backend-systems/system-design/seed.ts   # type-check
bun content/backend-systems/system-design/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Supersedes the base-catalog stub.** The live site shows only the 18-lesson course module; the seed removes the superseded 3-lesson base-catalog module when it runs (a no-op on production, where it is already gone).

