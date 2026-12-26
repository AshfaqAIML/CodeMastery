# Computer Science Foundations

> The complete foundations course - from bits to the cloud.

| | |
|---|---|
| **Slug** | `computer-science-foundations` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/computer-science-foundations` (in-app: Home → Browse → Computer Science Foundations) |
| **Domain** | computer-science |
| **Category** | Foundations |
| **Order** | 2 |
| **Size** | 9 modules, 36 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Config** | [`course.json`](./course.json) — import-pipeline configuration |
| **Source** | DOCX (not committed; see `tools/import-course/README.md`) |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Unit A - Orientation | 2 |
| 2 | Unit B - How Computers Represent Information | 5 |
| 3 | Unit C - Computer Hardware | 6 |
| 4 | Unit D - Software and Programming | 3 |
| 5 | Unit E - Problem Solving and Computation | 4 |
| 6 | Unit F - Systems and Networks | 4 |
| 7 | Unit G - Data, Security, and Software Engineering | 5 |
| 8 | Unit H - Modern Computing | 4 |
| 9 | Unit I - Artificial Intelligence and Integration | 3 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/computer-science-foundations/seed.ts   # type-check
bun content/computer-science/computer-science-foundations/seed.ts                              # upsert into DATABASE_URL
```

