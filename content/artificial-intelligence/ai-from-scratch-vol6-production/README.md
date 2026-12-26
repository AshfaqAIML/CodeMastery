# AI From Scratch: Volume 6 - Production

> Shipping AI to production ΓÇö serving, evaluation, and MLOps.

| | |
|---|---|
| **Slug** | `ai-from-scratch-vol6-production` |
| **Live status** | NOT published on the live site |
| **Publishing** | `bun content/artificial-intelligence/ai-from-scratch-vol6-production/seed.ts` (idempotent upsert) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 61 |
| **Size** | 12 modules, 143 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/ai-from-scratch-vol6-production/seed.ts   # type-check
bun content/artificial-intelligence/ai-from-scratch-vol6-production/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Not published on the live site.** This is a ready-to-run seed for the full “AI From Scratch” volume curriculum; the live site currently publishes only the condensed `ai-from-scratch` course. Run this seed to publish these volumes.

