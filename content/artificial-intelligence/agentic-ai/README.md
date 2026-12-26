# Agentic AI

> Build autonomous AI agents - from foundations and planning to tool use, memory, and real-world agent systems.

| | |
|---|---|
| **Slug** | `agentic-ai` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/agentic-ai` (in-app: Home → Browse → Agentic AI) |
| **Domain** | artificial-intelligence |
| **Category** | AI/ML |
| **Order** | 61 |
| **Size** | 1 module, 30 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Agentic AI Fundamentals | 1 |
| 2 | Part 1 - Agentic AI | 30 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/artificial-intelligence/agentic-ai/seed.ts   # type-check
bun content/artificial-intelligence/agentic-ai/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Combined content.** On the live site this course shows 31 lessons: the 30 chapters from this seed plus the 1-lesson `Agentic AI Fundamentals` intro module from the base catalog (`prisma/seed.ts`). Both are required for full parity.

