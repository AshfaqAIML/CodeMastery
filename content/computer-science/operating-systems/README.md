# Operating Systems

> From zero to interview ready — processes, memory, scheduling, and more.

| | |
|---|---|
| **Slug** | `operating-systems` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/operating-systems` (in-app: Home → Browse → Operating Systems) |
| **Domain** | computer-science |
| **Category** | Systems |
| **Order** | 5 |
| **Size** | 1 module, 16 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Source** | [`source/live-export.json`](./source/live-export.json) — live-site export snapshot |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Operating Systems — From Zero to Interview Ready | 16 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/operating-systems/seed.ts   # type-check
bun content/computer-science/operating-systems/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Recovered course.** The live site replaced the original 4-lesson catalog stub with this 16-lesson course. The recovered seed removes superseded base-catalog modules when it runs, so a fresh database matches the live site. The original 4 stub lessons remain in `prisma/seed.ts` for history.

