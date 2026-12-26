# CPP For DSA

> Logic building and C++ prerequisites for DSA - think like a programmer, then code it.

| | |
|---|---|
| **Slug** | `cpp-for-dsa` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/cpp-for-dsa` (in-app: Home → Browse → CPP For DSA) |
| **Domain** | computer-science |
| **Category** | Programming Languages |
| **Order** | 4 |
| **Size** | 1 module, 20 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Part 1 - CPP For DSA | 20 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/cpp-for-dsa/seed.ts   # type-check
bun content/computer-science/cpp-for-dsa/seed.ts                              # upsert into DATABASE_URL
```

