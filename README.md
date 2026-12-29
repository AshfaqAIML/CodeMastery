# CodeMastery

A production-grade **Computer Science & AI Engineering learning platform** — structured courses with chapter-by-chapter curricula, quizzes, gamified progress (XP, levels, streaks, achievements), leaderboards, learning paths, and analytics. **32 complete courses (1,296 lessons) are live today** across 10 domains, with 47 more professionally designed and on the way. Built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Prisma, and NextAuth.

![status](https://img.shields.io/badge/status-active-success) ![stack](https://img.shields.io/badge/stack-Next.js%2016%20%7C%20TypeScript%20%7C%20Prisma%20%7C%20Tailwind-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![deployment](https://img.shields.io/badge/deployment-Vercel-black)

**Live platform:** <https://code-mastery-inky.vercel.app> · **Source:** <https://github.com/AshfaqAIML/CodeMastery>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Course Library](#course-library)
3. [Features](#features)
4. [Architecture](#architecture)
5. [Technology Stack](#technology-stack)
6. [Repository Structure](#repository-structure)
7. [Local Development](#local-development)
8. [Environment Variables](#environment-variables)
9. [Database Setup](#database-setup)
10. [Authentication Setup](#authentication-setup)
11. [Storage Setup](#storage-setup)
12. [Content Pipeline](#content-pipeline)
13. [Running Tests](#running-tests)
14. [Building for Production](#building-for-production)
15. [Docker Setup](#docker-setup)
16. [Deployment](#deployment)
17. [Backup, Restore and Migration](#backup-restore-and-migration)
18. [API Documentation](#api-documentation)
19. [Troubleshooting](#troubleshooting)
20. [License](#license)

---

## Project Overview

CodeMastery is a single, structured learning destination for Computer Science — from C and Python fundamentals through Data Structures & Algorithms, Operating Systems, Networks, and DBMS, to Machine Learning, Deep Learning, LLMs, System Design, and interview preparation.

The platform combines:

- **A canonical course library** — every course is designed domain → course → chapters → lessons, with learning objectives, prerequisites, practical activities, and assessments defined before manuscripts are written.
- **Deep, technically accurate tutorials** written in Markdown and rendered with syntax-highlighted code, callouts, and a comfortable reading experience.
- **A learning model** with progress tracking, reading progress, bookmarks, and notes.
- **Gamification** (XP, levels, streaks, achievements, leaderboards) designed to reward *meaningful* learning, not farming.
- **Learning paths** that sequence tutorials into coherent journeys.
- **Quizzes** tied to tutorials with server-side verified scoring.

### Design Principles

- **Platform-independent** — no hard dependency on any specific cloud, AI provider, database, storage, or auth vendor. Every external service sits behind an abstraction configured via environment variables.
- **API-first** — a clean REST API under `/api/*` backs every feature, so the same backend can serve the web UI, a future mobile app, or third-party integrations.
- **Content-portable** — tutorials are stored as Markdown and exportable to JSON at any time.
- **Secure by default** — server-side validation for all business logic, scrypt password hashing, rate limiting on auth, role-based admin checks.
- **Educationally rigorous** — every course follows an absolute-beginner-to-competency progression with a maximum of 25 chapters per course and verified, referenced content.

---

## Course Library

The repository is organized so that every course exists in exactly one canonical place and flows to the website through a deterministic pipeline.

| Domain | Courses | Chapters | Lessons |
|---|---:|---:|---:|
| Artificial Intelligence | 20 | 154 | 1,132 |
| Backend Systems | 7 | 48 | 263 |
| Cloud & DevOps | 2 | 23 | 89 |
| Computer Science | 22 | 225 | 919 |
| Cybersecurity | 2 | 25 | 97 |
| Data Engineering | 3 | 35 | 134 |
| Data Science | 3 | 36 | 140 |
| Interview Preparation | 4 | 22 | 169 |
| Software Engineering | 11 | 71 | 355 |
| Web Development | 5 | 29 | 226 |
| **Total** | **79** | **668** | **3,524** |

### Course statuses

| Status | Meaning |
|---|---|
| **Complete** | All chapters and lessons are fully written and published — 32 courses (1,296 lessons) live today. |
| **Coming Soon** | The curriculum is professionally designed (chapter titles, lesson titles, and objectives are visible on the website as a live preview); full manuscripts are being written. |
| **In Progress** | Partial content is published and more is actively being added. |

Coming-soon courses show their complete chapter structure on the live site — chapter titles, lesson titles, and what each lesson will cover — with an honest *coming soon* note on every planned lesson. Published lessons are always fully written; nothing is ever marked complete before it is.

### Newly published flagship courses

| Course | Chapters | Lessons | Start reading |
|---|---:|---:|---|
| Data Structures — arrays, lists, stacks, queues, trees, heaps, graphs | 14 | 59 | [`/?s=data-structures`](https://code-mastery-inky.vercel.app/?s=data-structures) |
| SQL — querying, joins, aggregation, design, indexes, analytics | 12 | 47 | [`/?s=sql`](https://code-mastery-inky.vercel.app/?s=sql) |
| Git, GitHub & Developer Tools — version control to professional workflow | 10 | 39 | [`/?s=git-github-and-developer-tools`](https://code-mastery-inky.vercel.app/?s=git-github-and-developer-tools) |
| Machine Learning — data, regression, classification, neural networks | 12 | 48 | [`/?s=machine-learning`](https://code-mastery-inky.vercel.app/?s=machine-learning) |

Every lesson is a complete beginner-to-competent manuscript with worked examples, original SVG diagrams, exercises with answer guidance, a knowledge check and verified references. The **DBMS** course is actively being written in the library (31 of 47 lessons complete) and goes live through the same pipeline when it finishes.

### Where the content lives

- `courses/<domain>/<course>/` — the **canonical library**: course `README.md` (identity + generation contract), `chapter_outline.md` (the definitive syllabus), and `chapters/NN-…/` with one planning or manuscript file per chapter and lesson.
- `content/<domain>/<course>/` — **deployment seeds** generated from the library; they publish courses to the website's database. Never hand-edit them.
- Master inventory: [`content/catalog.md`](content/catalog.md) · canonical map: [`docs/COURSE_CATALOG.md`](docs/COURSE_CATALOG.md) · curriculum design record: [`docs/CURRICULUM_DESIGN_REPORT.md`](docs/CURRICULUM_DESIGN_REPORT.md).

---

## Features

### Learning
- Structured domain → course → chapter → lesson hierarchy
- Rich lesson reader with table of contents, reading progress, prev/next navigation
- Bookmarks and per-lesson notes (anchored to headings)
- Search across all lessons
- Learning paths (curated journeys across domains)
- Quizzes with explanations and passing thresholds

### Gamification
- XP and levels (server-verified, quadratic curve)
- Daily streaks (timezone-aware, server-tracked)
- Achievements (learning, streak, skill, milestone categories)
- Leaderboards (weekly / all-time)
- Daily XP cap to prevent farming
- Activity log of all XP-earning actions

### Account
- Email/password authentication (NextAuth, credentials provider)
- Profile with bio, avatar, experience level, learning goal
- Onboarding flow
- Dark / light theme
- Personal dashboard with stats, continue-learning, recent activity

### Admin
- Content management (domains, courses, chapters, lessons, quizzes)
- User role management
- Content export/import (JSON) for portability

---

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                        Browser (SPA)                      │
│  React + Tailwind + shadcn/ui — client-side view routing  │
└─────────────────────────────┬────────────────────────────┘
                              │  fetch /api/*
┌─────────────────────────────┴────────────────────────────┐
│              Next.js 16 App Router (Server)               │
│   Route Handlers under /api/* — REST + JSON               │
│   NextAuth (credentials, JWT sessions, role-augmented)    │
└───────┬───────────┬───────────────┬──────────────┬───────┘
        │           │               │              │
   ┌────▼───┐ ┌─────▼─────┐ ┌──────▼──────┐ ┌────▼─────┐
   │ Storage│ │  AI (opt) │ │   Search    │ │  Email   │
   │ Service│ │  Service  │ │   Service   │ │ Service  │
   │ local/ │ │ zai/openai│ │ db (LIKE)   │ │ console/ │
   │  s3    │ │ (pluggable)│ │ meili/es   │ │  smtp    │
   └────────┘ └───────────┘ └──────┬──────┘ └──────────┘
                                    │
                           ┌────────▼─────────┐
                           │  Prisma ORM       │
                           │  SQLite (dev) /   │
                           │  PostgreSQL (prod)│
                           └────────────────────┘
```

Every external service is behind an interface:

- `StorageService` — `local` | `s3`-compatible
- `AIService` — `zai` | `openai` (optional; core works without it)
- `SearchService` — `db` | `meilisearch` | `elasticsearch`
- `EmailService` — `console` | `smtp`

Swapping a provider is a single environment-variable change — no code changes required.

Full breakdown: [`docs/architecture.md`](docs/architecture.md).

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI | Tailwind CSS 4 + shadcn/ui (New York) + Lucide icons |
| State | Zustand (client view routing) + TanStack Query (server) |
| Auth | NextAuth v4 (credentials, JWT, role-augmented) |
| DB | Prisma ORM → SQLite (dev) / PostgreSQL (prod) |
| Markdown | react-markdown + react-syntax-highlighter |
| Charts | Recharts |
| Animations | Framer Motion |
| Storage | Local FS / S3-compatible (lazy SDK) |
| AI (optional) | z-ai-web-dev-sdk / OpenAI-compatible (lazy SDK) |
| Email (optional) | nodemailer (lazy import) |

---

## Repository Structure

```
CodeMastery/
├── src/                     # Next.js 16 application (SPA views, API routes, lib)
├── public/                  # static assets (logo, certificate seals, manifest)
├── prisma/                  # DB schema (PostgreSQL + SQLite) and the base catalog seed
│   ├── schema.prisma
│   ├── schema.sqlite.prisma
│   ├── seed.ts              # domains + 46 catalog subjects (intro lessons) + paths + achievements
│   └── seed-subjects-*.ts   # base-catalog subject data (typed, reviewable units)
├── courses/                 # ★ CANONICAL COURSE LIBRARY — 79 courses across 10 domains
│   ├── README.md            # library index
│   └── <domain>/<course>/
│       ├── README.md        # course identity + chapter-generation contract
│       ├── chapter_outline.md
│       └── chapters/NN-…/   # chapter documents + lessons/
├── content/                 # ★ DEPLOYMENT SEEDS — one directory per published course
│   ├── catalog.md           # full inventory, cross-checked with the live site
│   ├── manifest.json        # machine-readable index (bun run content:manifest)
│   └── <domain>/<course>/    # seed.ts + course.json + source/
├── tools/
│   ├── courses/             # curriculum generator + auditors (curricula source of truth)
│   └── import-course/       # content import pipelines (DOCX/Word, CodeVerse)
├── scripts/                 # app/DB maintenance + content seeding tooling
├── modules/                 # standalone modules (certificate-generator)
├── tests/                   # vitest unit tests + Playwright e2e tests
├── docs/                    # documentation, audits, work log
├── archive/                 # dev artifacts kept for reference
└── examples/, mini-services/ # self-hosting examples / reserved namespace
```

---

## Local Development

**Prerequisites:** Node.js ≥ 20 (or Bun ≥ 1.1, recommended), PostgreSQL ≥ 14 for production (SQLite works for development), Git.

```bash
# 1. Clone
git clone https://github.com/AshfaqAIML/CodeMastery.git codemastery
cd codemastery

# 2. Install dependencies (Bun recommended; npm works)
bun install

# 3. Configure environment
cp .env.example .env
#   Defaults work for SQLite development with no external services.

# 4. Apply the database schema
bun run db:push

# 5. Seed content — three idempotent steps, in this order:
bun run db:seed            # 1) base catalog: domains, 46 subjects, intro lessons, paths
bun run db:seed:courses    # 2) every complete course from content/<domain>/<course>/seed.ts
bun run db:seed:outlines   # 3) chapter-title previews for the 42 designed coming-soon courses

# 6. Start the dev server
bun run dev                # http://localhost:3000
```

Each seed is an idempotent upsert — safe to re-run. If you re-run the base catalog seed, re-run the outline seed afterwards to restore the chapter previews (it is self-healing).

---

## Environment Variables

All configuration is environment-driven. See [`.env.example`](.env.example) for the complete annotated list.

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Public app URL | `http://localhost:3000` |
| `DATABASE_URL` | DB connection (SQLite path or PostgreSQL URL) | `file:./db/custom.db` |
| `DATABASE_PROVIDER` | `sqlite` / `postgresql` | `sqlite` |
| `AUTH_SECRET` | NextAuth JWT secret | dev default (override in production) |
| `STORAGE_PROVIDER` | `local` / `s3` | `local` |
| `AI_ENABLED` | Enable optional AI features | `false` |
| `AI_PROVIDER` | `zai` / `openai` / `none` | `none` |
| `SEARCH_PROVIDER` | `db` / `meilisearch` / `elasticsearch` | `db` |
| `EMAIL_PROVIDER` | `console` / `smtp` | `console` |
| `RATE_LIMIT_ENABLED` | Toggle in-memory rate limiting | `true` |

**Never commit real secrets.** `.gitignore` excludes `.env*` files.

---

## Database Setup

### SQLite (default, development)

No extra setup — Prisma creates the file automatically:

```bash
bun run db:push
```

### PostgreSQL (production)

1. Provision a PostgreSQL database (any provider — Neon, Supabase, Railway, self-hosted).
2. Set in `.env`:
   ```env
   DATABASE_PROVIDER=postgresql
   DATABASE_URL=postgresql://user:pass@host:5432/codemastery
   ```
3. Apply the schema:
   ```bash
   bun run db:push        # or: npx prisma migrate deploy
   ```

The Prisma schema is written to be portable between SQLite and PostgreSQL. Full workflow: [`docs/database.md`](docs/database.md).

---

## Authentication Setup

CodeMastery uses **NextAuth v4** with a credentials (email + password) provider. Passwords are hashed with Node's `scrypt` (no external dependency, constant-time comparison).

To add OAuth providers (Google, GitHub, etc.), edit `src/lib/auth.ts` and add providers to the `providers` array:

```ts
import GoogleProvider from "next-auth/providers/google"

GoogleProvider({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
})
```

Then set `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` in your environment. Details: [`docs/authentication.md`](docs/authentication.md).

---

## Storage Setup

File uploads (avatars, etc.) go through the `StorageService` abstraction.

- **Local** (default): writes to `./uploads/`, served at `/uploads/*` — good for development and single-server deployments.
- **S3-compatible**: AWS S3, Cloudflare R2, MinIO, Backblaze B2, Wasabi. Install `@aws-sdk/client-s3` and set `STORAGE_PROVIDER=s3` plus the S3 variables.

Details: [`docs/storage.md`](docs/storage.md).

---

## Content Pipeline

Content flows in one direction — library → deployment seed → database — so there is a single source of truth and no duplicates:

1. **Design** — curricula are designed in `tools/courses/curricula/*.ts` (one file per domain; this is the design source of truth).
2. **Library** — `bun tools/courses/plan-stub-courses.ts --generate` renders the canonical `courses/` library: course READMEs, chapter outlines, chapter planning documents, and lesson generation specs.
3. **Publish** — two complementary paths, both idempotent:
   - **At deploy time (automatic)** — the `vercel-build` script runs `bun run content:publish:pending` before `next build`, so every production build applies the prepared complete-course seeds to the database and removes the outline previews they supersede. Nothing is ever published before it is complete; the step verifies lesson counts per course and is non-fatal to the site build.
   - **By hand (development)** — `bun run db:seed:courses` applies the same seeds locally; `bun run db:seed:outlines` publishes chapter-title previews for the 41 designed coming-soon courses.
4. **Verify** — `bun tools/courses/extract-content.ts --verify` proves the library matches the deployment seeds; `bun tools/courses/audit-library.ts` audits the whole library; `bun scripts/seed-course-outlines.ts --verify` audits the live outline previews; `scripts/publish-pending-courses.ts --list` shows what the next deploy will publish.

Writing a new chapter or lesson? Work in `courses/`, then publish through the pipeline — never edit `content/` seeds by hand. Full workflows: [`docs/content-management.md`](docs/content-management.md) and [`content/README.md`](content/README.md).

---

## Running Tests

```bash
bun run test          # vitest unit tests
bun run test:e2e      # Playwright end-to-end tests (needs a running dev server)
bunx tsc --noEmit     # full TypeScript typecheck
```

The platform is also verified end-to-end with browser automation during development.

---

## Building for Production

```bash
# 1. Configure production .env (secrets, DB URL, storage, etc.)
# 2. Build standalone output:
bun run build
# 3. Run:
NODE_ENV=production bun .next/standalone/server.js
```

Next.js is configured with `output: "standalone"`, so the build produces a self-contained server.

---

## Docker Setup

```bash
# Quick start (PostgreSQL via docker-compose — recommended)
docker compose up

# Or build a standalone image and run it against any external PostgreSQL:
docker build -t codemastery .
docker run -p 3000:3000 --env-file .env codemastery
```

The `Dockerfile` is a multi-stage build producing a small Alpine image with `output: "standalone"`. `docker-compose.yml` includes a PostgreSQL 16 service with a persistent volume — the easiest production-like local setup. Details: [`docs/docker.md`](docs/docker.md).

---

## Deployment

CodeMastery deploys anywhere Next.js runs. The **recommended free stack is GitHub + Vercel + Neon (PostgreSQL) + Cloudflare R2 (storage)** — $0 for a hobby project.

### Quick deploy (free tier)

| Step | Where | Guide |
|---|---|---|
| 1. Push code | GitHub | `git push origin main` |
| 2. Create free PostgreSQL | [Neon](https://neon.tech) / [Supabase](https://supabase.com) | [`docs/deployment-vercel.md`](docs/deployment-vercel.md) |
| 3. Import repo + set env vars | [Vercel](https://vercel.com) | [`docs/deployment-vercel.md`](docs/deployment-vercel.md) |
| 4. Seed the base catalog (one-time: domains, coming-soon previews, paths, achievements) | local terminal → production DB | `bun run db:seed && bun run db:seed:outlines` |

The `vercel-build` script (`prisma generate` → `content:publish:pending` → `next build` → standalone packaging) runs automatically on every Vercel deploy. Complete-course content publishes itself during the build — after the one-time base-catalog seed above, no manual database step is ever needed again: push the finished course, and the next deploy publishes it.

### All deployment options

- **Vercel + Neon/Supabase** (recommended free) — [`docs/deployment-vercel.md`](docs/deployment-vercel.md)
- **Docker / docker-compose** (self-hosted) — [`docs/docker.md`](docs/docker.md), [`docs/deployment.md`](docs/deployment.md)
- **Railway / Render / Fly.io** — Dockerfile or buildpack — [`docs/deployment.md`](docs/deployment.md)
- **VPS (PM2 / Docker)** — `docker compose up -d` or `pm2 start` — [`docs/deployment.md`](docs/deployment.md)

Vercel's serverless filesystem is **ephemeral** — SQLite does not work in production there; use PostgreSQL.

---

## Backup, Restore and Migration

```bash
# SQLite backup
cp db/custom.db db/custom.db.bak

# PostgreSQL backup / restore
pg_dump $DATABASE_URL > backup.sql
psql $DATABASE_URL < backup.sql

# Content export via the API (requires an admin session)
curl -H "Cookie: ..." $APP_URL/api/admin/export -o content.json
```

Moving the platform anywhere (including off its development environment):

1. `git clone` the repository onto the target machine or server.
2. `cp .env.example .env` and set production values.
3. Apply the DB schema (`bun run db:push` or `prisma migrate deploy`), then run the three seed steps.
4. `bun run build && bun .next/standalone/server.js` (or `docker compose up`).
5. Verify: register an account, read a lesson, complete a quiz.

Details: [`docs/backup-restore.md`](docs/backup-restore.md), [`docs/migration.md`](docs/migration.md).

---

## API Documentation

All features are exposed as REST endpoints under `/api/*`. Key routes:

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new account |
| GET | `/api/subjects` | List courses (with filters) |
| GET | `/api/subjects/[slug]` | Get a course with its chapters and lessons |
| GET | `/api/tutorials/[subjectSlug]/[tutorialSlug]` | Get a lesson |
| POST | `/api/progress` | Upsert reading progress |
| POST | `/api/bookmarks` | Toggle bookmark |
| GET | `/api/bookmarks` | List user bookmarks |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | List user notes |
| GET | `/api/search` | Search lessons |
| POST | `/api/quizzes/[id]/attempt` | Submit a quiz attempt |
| GET | `/api/leaderboard` | Get leaderboard |
| GET | `/api/achievements` | List achievements + user unlocks |
| GET | `/api/me` | Get current user + stats |
| GET | `/api/admin/export` | Export all content (JSON) |
| POST | `/api/admin/import` | Import content (JSON) |

All endpoints return `{ ok: true, data }` or `{ ok: false, error }`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `prisma` not found | `bun add prisma @prisma/client` then `bun run db:push` |
| Auth fails | Ensure `AUTH_SECRET` is set and ≥ 32 characters in production |
| `next-auth` session missing | Check `NEXTAUTH_URL` matches your deployed domain |
| Database locked (SQLite) | Stop duplicate dev servers; one process only |
| Prisma client out of sync | `bun run db:generate` |
| Port 3000 in use | Set `PORT=3001` |
| Chapter previews missing after a re-seed | Re-run `bun run db:seed:outlines` (the outline seed is self-healing) |
| A complete course shows *Coming soon* in production | Check the deploy build log for the `pending course publication` step output; run `bun scripts/publish-pending-courses.ts --list` locally to see what the next build will publish |

More: [`docs/troubleshooting.md`](docs/troubleshooting.md).

---

## License

MIT — this project belongs to the project owner and is free to use, modify, and deploy anywhere.

## Maintainer

**Ishfaq Dar** — Data Analyst & Developer
Email: [dar1.ishfaq36@gmail.com](mailto:dar1.ishfaq36@gmail.com) · LinkedIn: [ishfaq-dar](https://www.linkedin.com/in/ishfaq-dar-aaa277240/) · GitHub: [AshfaqAIML](https://github.com/AshfaqAIML) · Portfolio: [AI & ML](https://ai-and-ml-portfolio.vercel.app/) · [Personal site](https://dar-ishfaq-1.github.io/My_Portfolio_Website/)
