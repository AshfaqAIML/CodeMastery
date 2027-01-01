> **DBMS source-library note:** the canonical curriculum contains 22 chapters and 90 lessons. The deployed catalogue remains at its existing three introductory lessons until the content seed and SVG path are integrated and verified.

# CodeMastery Course Catalog

> The complete inventory of every course in this repository, cross-checked against
> the live platform on **2026-12-27** (`https://code-mastery-inky.vercel.app`).
> Machine-readable version: [`manifest.json`](./manifest.json) — regenerate with `bun run content:manifest`.

**Live site totals:** 73 subjects · 1,191 tutorials · 32 learning paths · 12 domains
(after the 2026-12-27 stub removal below; previously 78 subjects · 1,204 tutorials).
**Repository totals:** 40 course seeds (28 already complete on site, 3 ready for publication, 3 coming-soon with content, 6 unpublished volumes) + 46 base-catalog subjects · 1,773 course-seed lessons + 75 base-catalog lessons.

## Complete courses (published on the live site)

Each course lives at `content/<domain>/<slug>/` with its seed, config, source and README.

| # | Course | Domain | Modules | Lessons | Repo directory | Source |
|---|--------|--------|---------|---------|-----------------|--------|
| 1 | Agentic AI | artificial-intelligence | 1 | 30 (+1 base-catalog intro) | `content/artificial-intelligence/agentic-ai/` | DOCX import pipeline |
| 2 | AI From Scratch | artificial-intelligence | 2 | 17 | `content/artificial-intelligence/ai-from-scratch/` | CodeVerse book JSON |
| 3 | AI/ML Handbook Volume 1 | artificial-intelligence | 7 | 73 | `content/artificial-intelligence/ai-ml-handbook-volume-1/` | CodeVerse book JSON |
| 4 | AI/ML Handbook Volume 2 | artificial-intelligence | 5 | 52 | `content/artificial-intelligence/ai-ml-handbook-volume-2/` | CodeVerse book JSON |
| 5 | AI/ML Engineering Mastery Handbook | artificial-intelligence | 9 | 102 | `content/artificial-intelligence/aiml-engineer/` | CodeVerse book JSON |
| 6 | From Neurons to GPT | artificial-intelligence | 3 | 31 | `content/artificial-intelligence/from-neurons-to-gpt/` | CodeVerse book JSON |
| 7 | Machine Learning Foundations | artificial-intelligence | 1 | 7 | `content/artificial-intelligence/machine-learning-foundations/` | CodeVerse book JSON |
| 8 | Advanced Backend and System Design | backend-systems | 2 | 16 | `content/backend-systems/advanced-backend-and-system-design/` | CodeVerse book JSON |
| 9 | Backend Development and Databases | backend-systems | 2 | 15 | `content/backend-systems/backend-development-and-databases/` | CodeVerse book JSON |
| 10 | Backend Engineering to AI Systems | backend-systems | 7 | 75 | `content/backend-systems/backend-engineering-to-ai-systems/` | CodeVerse book JSON |
| 11 | System Design | backend-systems | 1 | 18 | `content/backend-systems/system-design/` | DOCX import pipeline |
| 12 | Advanced Python | computer-science | 7 | 48 | `content/computer-science/advanced-python/` | DOCX import pipeline |
| 13 | Complete JavaScript for Absolute Beginners | computer-science | 9 | 62 | `content/computer-science/complete-javascript-for-absolute-beginners/` | DOCX import pipeline |
| 14 | Computer Networking | computer-science | 1 | 18 | `content/computer-science/computer-networking/` | live-site export (recovered) |
| 15 | Computer Science Foundations | computer-science | 9 | 36 | `content/computer-science/computer-science-foundations/` | DOCX import pipeline |
| 16 | CPP For DSA | computer-science | 1 | 20 | `content/computer-science/cpp-for-dsa/` | DOCX import pipeline |
| 17 | Logic Building with C++ | computer-science | 25 | 25 | `content/computer-science/logic-building-cpp/` | live-site export (recovered) |
| 18 | Operating Systems | computer-science | 1 | 16 | `content/computer-science/operating-systems/` | live-site export (recovered) |
| 19 | Python DSA | computer-science | 3 | 30 | `content/computer-science/python-dsa/` | CodeVerse book JSON |
| 20 | Backend Developer Interview Mastery | interview-preparation | 4 | 43 | `content/interview-preparation/backend-developer-interview-mastery/` | CodeVerse book JSON |
| 21 | Fresher to Job-Ready Data Analyst | interview-preparation | 4 | 47 | `content/interview-preparation/fresher-to-job-ready-data-analyst/` | CodeVerse book JSON |
| 22 | Master English Easily | interview-preparation | 4 | 40 | `content/interview-preparation/master-english-easily/` | CodeVerse book JSON |
| 23 | English | software-engineering | 1 | 5 | `content/software-engineering/english/` | CodeVerse book JSON |
| 24 | Python Backend Development | software-engineering | 3 | 30 | `content/software-engineering/python-backend-development/` | CodeVerse book JSON |
| 25 | Python Backend Foundation | software-engineering | 1 | 10 | `content/software-engineering/python-backend-foundation/` | CodeVerse book JSON |
| 26 | Complete Python | software-engineering | 6 | 69 | `content/software-engineering/python-engineering/` | CodeVerse book JSON |
| 27 | Software Engineering | software-engineering | 1 | 13 | `content/software-engineering/software-engineering/` | DOCX import pipeline |
| 28 | CSS | web-development | 5 | 51 | `content/web-development/css-design-systems/` | CodeVerse book JSON |
| 29 | HTML | web-development | 4 | 37 | `content/web-development/html-foundations/` | CodeVerse book JSON |
| 30 | JavaScript | web-development | 5 | 54 | `content/web-development/javascript-mastery/` | CodeVerse book JSON |
| 31 | JavaScript for Web Development Master Book | web-development | 3 | 35 | `content/web-development/javascript-web-development-master-book/` | CodeVerse book JSON |

Notes:
- `agentic-ai` = 30 seed lessons + 1 base-catalog intro lesson (kept on the live site).
- `operating-systems`, `system-design`, `software-engineering` course seeds remove the
  superseded base-catalog stub modules when seeding, so a fresh database matches the live
  site (see each course README).
- `logic-building-cpp` was recovered from the live site — its seed was never committed here.
- `data-structures` has a complete 14-chapter / 59-lesson publication package, and `sql` has a
  complete 12-chapter / 47-lesson package. Neither is counted as live until its idempotent seed
  has been applied and the website is verified.

## Ready for publication (not yet seeded on the live site)

| Course | Domain | Chapters | Lessons | Canonical manuscripts | Publication seed |
|---|---|---:|---:|---|---|
| Data Structures | computer-science | 14 | 59 | `courses/computer-science/data-structures/` | `content/computer-science/data-structures/seed.ts` |
| SQL | data-science | 12 | 47 | `courses/data-science/sql/` | `content/data-science/sql/seed.ts` |
| Git, GitHub & Developer Tools | software-engineering | 10 | 39 | `courses/software-engineering/git-github-and-developer-tools/` | `content/software-engineering/git-github-and-developer-tools/seed.ts` |

The four original live Data Structures introductions and the three original live SQL
introductions are preserved. The Git course's original live introduction is also preserved by its
existing tutorial slug and ID. The database seeds move these existing records into Chapter 1
without replacing their content, quizzes or learner-progress references. The other 55 Data Structures
lessons, 44 SQL lessons and 38 Git manuscripts are loaded from canonical Markdown. The site continues
to show the existing introductory tutorials until each seed is deliberately run against its database.

## Catalog subjects (stubs, seeded by `prisma/seed.ts`)

These 46 subjects make up the visible course catalog. Most are `COMING_SOON` placeholders
with 1–5 introductory lessons; four are already superseded by live complete courses. Data Structures
and SQL are the fifth and sixth overlaps; Git, GitHub & Developer Tools is the seventh. All three
full publication packages are prepared but remain pending database seed and live-site verification.

| Subject | Category | Lessons (base seed) | On live site |
|---------|----------|---------------------|---------------|
| C Programming | Programming | 4 | yes |
| Data Structures | Data | 4 (full 59-lesson seed pending) | yes — current live intro |
| Algorithms | Data | 4 | yes |
| Operating Systems | Systems | 4 (live shows 16 — complete course replaces the stub) | yes |
| SQL | Data | 3 (complete 12-chapter / 47-lesson seed pending) | yes — current live intro |
| Machine Learning | AI/ML | 4 | yes |
| DBMS | Data | 3 | yes |
| System Design | Career | 3 (live shows 18 — complete course replaces the stub) | yes |
| Deep Learning | AI/ML | 2 | yes |
| LLMs & Prompt Engineering | AI/ML | 3 | yes |
| C++ | Programming | 2 | yes |
| Java | Programming | 2 | yes |
| TypeScript | Programming | 2 | yes |
| Technical Interview Prep | Career | 2 | yes |
| Computer Architecture | Systems | 1 | yes |
| Software Engineering | Systems | 2 (live shows 13 — complete course replaces the stub) | yes |
| Programming | Programming | 1 | yes |
| Object-Oriented Programming | Programming | 1 | yes |
| Backend Development | Web | 1 | yes |
| Frontend Development | Web | 1 | yes |
| Mobile Development | Web | 1 | yes |
| Data Science | Data | 1 | yes |
| Mathematics for Computing & AI | Programming | 1 | yes |
| Computer Vision | AI/ML | 1 | yes |
| Natural Language Processing | AI/ML | 1 | yes |
| Generative AI | AI/ML | 1 | yes |
| AI Agents | AI/ML | 1 | yes |
| Agentic AI | AI/ML | 1 (live shows 31 — complete course replaces the stub) | yes |
| MLOps | AI/ML | 1 | yes |
| Data Engineering | Data | 1 | yes |
| Big Data | Data | 1 | yes |
| Cloud Computing | Cloud | 1 | yes |
| DevOps | Cloud | 1 | yes |
| Cybersecurity | Security | 1 | yes |
| Distributed Systems | Systems | 1 | yes |
| Software Architecture | Systems | 1 | yes |
| DevSecOps | Security | 1 | yes |
| Testing & Quality Engineering | Career | 1 | yes |
| Git, GitHub & Developer Tools | Career | 1 (full 10-chapter / 39-lesson seed pending) | yes — current live introduction |
| Programming Language Theory | Programming | 1 | yes |
| Compiler Design | Systems | 1 | yes |
| Parallel & High-Performance Computing | Systems | 1 | yes |
| Embedded Systems & IoT | Systems | 1 | yes |
| Blockchain & Web3 | Systems | 1 | yes |
| UI/UX & Product Engineering | Career | 1 | yes |
| Projects & Practical Engineering | Career | 1 | yes |

## Retired stub subjects (removed 2026-12-27)

Five COMING_SOON stub subjects were retired from the catalog on **2026-12-27**
(identified by their lesson counts — several near-duplicate names exist):

| Retired stub | Domain | Lessons | Replaced / kept instead |
|---|---|---|---|
| Computer Fundamentals | computer-science | 1 | Kept: *Computer Science Foundations* (36 lessons, complete course) |
| Python | computer-science | 5 | Kept: *Complete Python* (69), *Advanced Python* (48), *Python DSA* (30), *Python Backend Development/Foundation* |
| JavaScript | computer-science | 3 | Kept: *Complete JavaScript for Absolute Beginners* (62), *JavaScript* (web-development, 54), *JavaScript Master Book* (35) |
| Computer Networks | computer-science | 3 | Kept: *Computer Networking* (18 lessons, complete course, `computer-networking`) |
| Web Development | software-engineering | 1 | Its single lesson was "HTML & CSS Basics"; the real *HTML* (37) and *CSS* (51) courses live in the web-development domain |

Changes shipped with the removal:

- `prisma/seed.ts` no longer creates these subjects (fresh databases never contain them).
- Learning-path steps that linked the retired stubs were rewired to the real
  courses: `python` → `python-engineering` (Complete Python), `javascript` →
  `javascript-mastery`, `computer-networks` → `computer-networking`,
  `web-development` → `html-foundations` (HTML).
- `scripts/catalog-cleanup.ts` + `src/lib/catalog-cleanup.ts` bring an existing
  database in line (rewires path steps, deletes the stubs' quizzes, deletes the
  subjects). On production it runs automatically once via `src/instrumentation.ts`,
  guarded by the PlatformSetting key `catalog.cleanup.retiredStubs.v1`.

## Courses in the repository but not published on the live site

| Course | Domain | Lessons | Note |
|--------|--------|---------|------|
| AI From Scratch: Volume 1 - Foundations | artificial-intelligence | 52 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol1-foundations/seed.ts` to publish. |
| AI From Scratch: Volume 2 - Deep Learning | artificial-intelligence | 58 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol2-deep-learning/seed.ts` to publish. |
| AI From Scratch: Volume 3 - Language | artificial-intelligence | 45 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol3-language/seed.ts` to publish. |
| AI From Scratch: Volume 4 - Large Language Models | artificial-intelligence | 68 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol4-llms/seed.ts` to publish. |
| AI From Scratch: Volume 5 - Agents | artificial-intelligence | 137 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol5-agents/seed.ts` to publish. |
| AI From Scratch: Volume 6 - Production | artificial-intelligence | 143 | Ready-to-run seed; not seeded into production. Run `bun content/artificial-intelligence/ai-from-scratch-vol6-production/seed.ts` to publish. |

These six volumes cover the full “AI From Scratch” curriculum. The live site instead shows
the condensed single `ai-from-scratch` course (17 lessons). The volume seeds are preserved
here so the content is not lost.

## Learning paths (32 on the live site)

Base paths (5) are created by `prisma/seed.ts`; 27 course roadmaps are created by the
individual course seeds. Full list lives in the site API: `/api/paths`.

## Known limitations

1. **Quiz answer keys (logic-building-cpp).** The live site has 24 quizzes for this course,
   but the public API deliberately hides correct answers and explanations, and the original
   source was never committed. The recovered seed imports the 25 lessons; quiz metadata is
   preserved in `content/computer-science/logic-building-cpp/source/live-export.json`.
   Restore answer keys from the original course material to complete the recovery.
2. **Live-site data quirk.** The production database still contains an *empty*
   `fundamentals` module ("Engineering Practices", 0 lessons) under Software Engineering
   and an unused `completed` domain. A fresh seed from this repository does not recreate
   them (they are prod artifacts). Safe to clean up in production if desired.
3. **No per-course URLs.** The web app is a single-page app with in-memory navigation;
   subjects have no deep-link URLs. The deep-linkable reference for each course is the
   public API endpoint `/api/subjects/<slug>`.


> **DBMS publication adapter staged:** 22 chapter modules / 90 lesson slots are described in `content/data-science/dbms/`. The subject remains `COMING_SOON`: 40 completed manuscripts are imported from canonical Markdown, three original introductions are preserved and 47 lesson pages remain planned. Do not run the seed until the read-only audit passes and the intended database is confirmed.
