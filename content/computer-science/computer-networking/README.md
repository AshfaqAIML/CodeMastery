# Computer Networking

> From zero to interview ready — protocols, routing, DNS, HTTP, and more.

| | |
|---|---|
| **Slug** | `computer-networking` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/computer-networking` (in-app: Home → Browse → Computer Networking) |
| **Domain** | computer-science |
| **Category** | Systems |
| **Order** | 6 |
| **Size** | 1 module, 18 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Source** | [`source/live-export.json`](./source/live-export.json) — live-site export snapshot |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Computer Networking — From Zero to Interview Ready | 18 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/computer-networking/seed.ts   # type-check
bun content/computer-science/computer-networking/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Recovered course.** Seed generated on 2026-12-27 from the live site's public API (the source was never committed to GitHub). The former `computer-networks` catalog stub (3 intro lessons, COMING_SOON) was retired from the catalog on 2026-12-27 — this 18-lesson course is the networks offering.

