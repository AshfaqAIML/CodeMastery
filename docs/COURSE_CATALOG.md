# CodeMastery Master Course Catalog

> Master inventory of every course on the CodeMastery platform and in this
> repository, as required by the Master Repository Transformation Programme
> (Prompt 01). Machine-readable version: [`docs/course_catalog.json`](./course_catalog.json).
> Generated from `content/manifest.json` (2026-12-28) with
> `bun scripts/build-course-catalog.ts`. Live-site state last verified 2026-12-27; Data Structures, SQL and Git course publication remain pending.

**Live site:** 73 subjects (31 published course subjects + 42 catalog stubs); Data Structures, SQL and Git, GitHub & Developer Tools remain Coming Soon until their database seeds are applied.
**Repository:** 40 course directories (28 already complete on site + 3 ready for publication + 3 coming-soon courses with real content + 6 unpublished volumes)
+ 46 base-catalog entries (7 overlaps with complete-course seeds; 39 pure stubs),
**Totals:** 79 catalog rows · 10 domains · 1848 lessons in course and base-catalog seeds.

## Identification conventions

- **Course ID** — stable, derived from the permanent subject slug (e.g. `cpp-for-dsa` → `CPP-FOR-DSA`).
  Chapter IDs append `-CHnn` (e.g. `CPP-FOR-DSA-CH01`); lesson IDs append `-Lnn`.
- **Slug** — the subject slug exactly as used by the live API (`/api/subjects/<slug>`); never re-spelled.
- **Website URL** — relative to the site base `https://code-mastery-inky.vercel.app`:
  the site is a single-page app; deep links use `/?s=<slug>` (+ `&t=<tutorial-slug>` for a lesson)
- **Status** — `Completed` (seeded and published on the live site), `Ready for publication` (full seed prepared, database seed pending), `Coming Soon` (catalog stub), or `Coming Soon (unpublished volume)` (full manuscript intentionally not seeded).
- **Chapters/Lessons** — today the platform models content as subject → modules → tutorials.
  In the canonical `courses/` architecture a module maps to a chapter and a tutorial to a lesson.

## Course inventory

| Course ID | Course | Domain | Slug | Status | Chapters | Lessons | Content | Website | Repo path (source) | Proposed path |
|---|---|---|---|---|---|---|---|---|---|---|
| `AGENTIC-AI` | Agentic AI | artificial-intelligence | `agentic-ai` | Completed | 1 | 30 | Complete (seed only; DOCX source not committed) | `/?s=agentic-ai` · `/api/subjects/agentic-ai` | `content/artificial-intelligence/agentic-ai` | `courses/artificial-intelligence/agentic-ai` |
| `AI-AGENTS` | AI Agents | artificial-intelligence | `ai-agents` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=ai-agents` · `/api/subjects/ai-agents` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/ai-agents` |
| `AI-FROM-SCRATCH` | AI From Scratch | artificial-intelligence | `ai-from-scratch` | Completed | 2 | 17 | Complete (codverse-book; seed + source) | `/?s=ai-from-scratch` · `/api/subjects/ai-from-scratch` | `content/artificial-intelligence/ai-from-scratch` | `courses/artificial-intelligence/ai-from-scratch` |
| `AI-FROM-SCRATCH-VOL1-FOUNDATIONS` | AI From Scratch: Volume 1 - Foundations | artificial-intelligence | `ai-from-scratch-vol1-foundations` | Coming Soon (unpublished volume; complete manuscript in repo) | 5 | 52 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol1-foundations` · `/api/subjects/ai-from-scratch-vol1-foundations` | `content/artificial-intelligence/ai-from-scratch-vol1-foundations` | `courses/artificial-intelligence/ai-from-scratch-vol1-foundations` |
| `AI-FROM-SCRATCH-VOL2-DEEP-LEARNING` | AI From Scratch: Volume 2 - Deep Learning | artificial-intelligence | `ai-from-scratch-vol2-deep-learning` | Coming Soon (unpublished volume; complete manuscript in repo) | 5 | 58 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol2-deep-learning` · `/api/subjects/ai-from-scratch-vol2-deep-learning` | `content/artificial-intelligence/ai-from-scratch-vol2-deep-learning` | `courses/artificial-intelligence/ai-from-scratch-vol2-deep-learning` |
| `AI-FROM-SCRATCH-VOL3-LANGUAGE` | AI From Scratch: Volume 3 - Language | artificial-intelligence | `ai-from-scratch-vol3-language` | Coming Soon (unpublished volume; complete manuscript in repo) | 4 | 45 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol3-language` · `/api/subjects/ai-from-scratch-vol3-language` | `content/artificial-intelligence/ai-from-scratch-vol3-language` | `courses/artificial-intelligence/ai-from-scratch-vol3-language` |
| `AI-FROM-SCRATCH-VOL4-LLMS` | AI From Scratch: Volume 4 - Large Language Models | artificial-intelligence | `ai-from-scratch-vol4-llms` | Coming Soon (unpublished volume; complete manuscript in repo) | 6 | 68 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol4-llms` · `/api/subjects/ai-from-scratch-vol4-llms` | `content/artificial-intelligence/ai-from-scratch-vol4-llms` | `courses/artificial-intelligence/ai-from-scratch-vol4-llms` |
| `AI-FROM-SCRATCH-VOL5-AGENTS` | AI From Scratch: Volume 5 - Agents | artificial-intelligence | `ai-from-scratch-vol5-agents` | Coming Soon (unpublished volume; complete manuscript in repo) | 12 | 137 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol5-agents` · `/api/subjects/ai-from-scratch-vol5-agents` | `content/artificial-intelligence/ai-from-scratch-vol5-agents` | `courses/artificial-intelligence/ai-from-scratch-vol5-agents` |
| `AI-FROM-SCRATCH-VOL6-PRODUCTION` | AI From Scratch: Volume 6 - Production | artificial-intelligence | `ai-from-scratch-vol6-production` | Coming Soon (unpublished volume; complete manuscript in repo) | 12 | 143 | Complete (seed only; DOCX source not committed) | `/?s=ai-from-scratch-vol6-production` · `/api/subjects/ai-from-scratch-vol6-production` | `content/artificial-intelligence/ai-from-scratch-vol6-production` | `courses/artificial-intelligence/ai-from-scratch-vol6-production` |
| `AI-ML-HANDBOOK-VOLUME-1` | AI/ML Handbook Volume 1 | artificial-intelligence | `ai-ml-handbook-volume-1` | Completed | 7 | 73 | Complete (codverse-book; seed + source) | `/?s=ai-ml-handbook-volume-1` · `/api/subjects/ai-ml-handbook-volume-1` | `content/artificial-intelligence/ai-ml-handbook-volume-1` | `courses/artificial-intelligence/ai-ml-handbook-volume-1` |
| `AI-ML-HANDBOOK-VOLUME-2` | AI/ML Handbook Volume 2 | artificial-intelligence | `ai-ml-handbook-volume-2` | Completed | 5 | 52 | Complete (codverse-book; seed + source) | `/?s=ai-ml-handbook-volume-2` · `/api/subjects/ai-ml-handbook-volume-2` | `content/artificial-intelligence/ai-ml-handbook-volume-2` | `courses/artificial-intelligence/ai-ml-handbook-volume-2` |
| `AIML-ENGINEER` | AI/ML Engineering Mastery Handbook | artificial-intelligence | `aiml-engineer` | Completed | 9 | 102 | Complete (codverse-book; seed + source) | `/?s=aiml-engineer` · `/api/subjects/aiml-engineer` | `content/artificial-intelligence/aiml-engineer` | `courses/artificial-intelligence/aiml-engineer` |
| `COMPUTER-VISION` | Computer Vision | artificial-intelligence | `computer-vision` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=computer-vision` · `/api/subjects/computer-vision` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/computer-vision` |
| `DEEP-LEARNING` | Deep Learning | artificial-intelligence | `deep-learning` | Coming Soon | 1 | 2 | Intro stub only (2 intro lessons); full curriculum pending | `/?s=deep-learning` · `/api/subjects/deep-learning` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/deep-learning` |
| `FROM-NEURONS-TO-GPT` | From Neurons to GPT | artificial-intelligence | `from-neurons-to-gpt` | Completed | 3 | 31 | Complete (codverse-book; seed + source) | `/?s=from-neurons-to-gpt` · `/api/subjects/from-neurons-to-gpt` | `content/artificial-intelligence/from-neurons-to-gpt` | `courses/artificial-intelligence/from-neurons-to-gpt` |
| `GENERATIVE-AI` | Generative AI | artificial-intelligence | `generative-ai` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=generative-ai` · `/api/subjects/generative-ai` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/generative-ai` |
| `LLMS` | LLMs & Prompt Engineering | artificial-intelligence | `llms` | Coming Soon | 1 | 3 | Intro stub only (3 intro lessons); full curriculum pending | `/?s=llms` · `/api/subjects/llms` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/llms` |
| `MACHINE-LEARNING` | Machine Learning | artificial-intelligence | `machine-learning` | Coming Soon | 1 | 4 | Intro stub only (4 intro lessons); full curriculum pending | `/?s=machine-learning` · `/api/subjects/machine-learning` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/machine-learning` |
| `MACHINE-LEARNING-FOUNDATIONS` | Machine Learning Foundations | artificial-intelligence | `machine-learning-foundations` | In Progress | 1 | 7 | Complete (codverse-book; seed + source) | `/?s=machine-learning-foundations` · `/api/subjects/machine-learning-foundations` | `content/artificial-intelligence/machine-learning-foundations` | `courses/artificial-intelligence/machine-learning-foundations` |
| `NATURAL-LANGUAGE-PROCESSING` | Natural Language Processing | artificial-intelligence | `natural-language-processing` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=natural-language-processing` · `/api/subjects/natural-language-processing` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/artificial-intelligence/natural-language-processing` |
| `ADVANCED-BACKEND-AND-SYSTEM-DESIGN` | Advanced Backend and System Design | backend-systems | `advanced-backend-and-system-design` | Completed | 2 | 16 | Complete (codverse-book; seed + source) | `/?s=advanced-backend-and-system-design` · `/api/subjects/advanced-backend-and-system-design` | `content/backend-systems/advanced-backend-and-system-design` | `courses/backend-systems/advanced-backend-and-system-design` |
| `BACKEND-DEVELOPMENT` | Backend Development | backend-systems | `backend-development` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=backend-development` · `/api/subjects/backend-development` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/backend-systems/backend-development` |
| `BACKEND-DEVELOPMENT-AND-DATABASES` | Backend Development and Databases | backend-systems | `backend-development-and-databases` | Completed | 2 | 15 | Complete (codverse-book; seed + source) | `/?s=backend-development-and-databases` · `/api/subjects/backend-development-and-databases` | `content/backend-systems/backend-development-and-databases` | `courses/backend-systems/backend-development-and-databases` |
| `BACKEND-ENGINEERING-TO-AI-SYSTEMS` | Backend Engineering to AI Systems | backend-systems | `backend-engineering-to-ai-systems` | Completed | 7 | 75 | Complete (codverse-book; seed + source) | `/?s=backend-engineering-to-ai-systems` · `/api/subjects/backend-engineering-to-ai-systems` | `content/backend-systems/backend-engineering-to-ai-systems` | `courses/backend-systems/backend-engineering-to-ai-systems` |
| `DISTRIBUTED-SYSTEMS` | Distributed Systems | backend-systems | `distributed-systems` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=distributed-systems` · `/api/subjects/distributed-systems` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/backend-systems/distributed-systems` |
| `SOFTWARE-ARCHITECTURE` | Software Architecture | backend-systems | `software-architecture` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=software-architecture` · `/api/subjects/software-architecture` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/backend-systems/software-architecture` |
| `SYSTEM-DESIGN` | System Design | backend-systems | `system-design` | Completed | 1 | 18 | Complete (seed only; DOCX source not committed) | `/?s=system-design` · `/api/subjects/system-design` | `content/backend-systems/system-design` | `courses/backend-systems/system-design` |
| `CLOUD-COMPUTING` | Cloud Computing | cloud-devops | `cloud-computing` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=cloud-computing` · `/api/subjects/cloud-computing` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/cloud-devops/cloud-computing` |
| `DEVOPS` | DevOps | cloud-devops | `devops` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=devops` · `/api/subjects/devops` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/cloud-devops/devops` |
| `ADVANCED-PYTHON` | Advanced Python | computer-science | `advanced-python` | Completed | 7 | 48 | Complete (seed only; DOCX source not committed) | `/?s=advanced-python` · `/api/subjects/advanced-python` | `content/computer-science/advanced-python` | `courses/computer-science/advanced-python` |
| `ALGORITHMS` | Algorithms | computer-science | `algorithms` | Coming Soon | 1 | 4 | Intro stub only (4 intro lessons); full curriculum pending | `/?s=algorithms` · `/api/subjects/algorithms` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/algorithms` |
| `C-PROGRAMMING` | C Programming | computer-science | `c-programming` | Coming Soon | 2 | 4 | Intro stub only (4 intro lessons); full curriculum pending | `/?s=c-programming` · `/api/subjects/c-programming` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/c-programming` |
| `COMPILER-DESIGN` | Compiler Design | computer-science | `compiler-design` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=compiler-design` · `/api/subjects/compiler-design` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/compiler-design` |
| `COMPLETE-JAVASCRIPT-FOR-ABSOLUTE-BEGINNERS` | Complete JavaScript for Absolute Beginners | computer-science | `complete-javascript-for-absolute-beginners` | Completed | 9 | 62 | Complete (seed only; DOCX source not committed) | `/?s=complete-javascript-for-absolute-beginners` · `/api/subjects/complete-javascript-for-absolute-beginners` | `content/computer-science/complete-javascript-for-absolute-beginners` | `courses/computer-science/complete-javascript-for-absolute-beginners` |
| `COMPUTER-ARCHITECTURE` | Computer Architecture | computer-science | `computer-architecture` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=computer-architecture` · `/api/subjects/computer-architecture` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/computer-architecture` |
| `COMPUTER-NETWORKING` | Computer Networking | computer-science | `computer-networking` | Completed | 1 | 18 | Complete (live-site-export; seed + source) | `/?s=computer-networking` · `/api/subjects/computer-networking` | `content/computer-science/computer-networking` | `courses/computer-science/computer-networking` |
| `COMPUTER-SCIENCE-FOUNDATIONS` | Computer Science Foundations | computer-science | `computer-science-foundations` | Completed | 9 | 36 | Complete (seed only; DOCX source not committed) | `/?s=computer-science-foundations` · `/api/subjects/computer-science-foundations` | `content/computer-science/computer-science-foundations` | `courses/computer-science/computer-science-foundations` |
| `CPP` | C++ | computer-science | `cpp` | Coming Soon | 1 | 2 | Intro stub only (2 intro lessons); full curriculum pending | `/?s=cpp` · `/api/subjects/cpp` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/cpp` |
| `CPP-FOR-DSA` | CPP For DSA | computer-science | `cpp-for-dsa` | Completed | 1 | 20 | Complete (seed only; DOCX source not committed) | `/?s=cpp-for-dsa` · `/api/subjects/cpp-for-dsa` | `content/computer-science/cpp-for-dsa` | `courses/computer-science/cpp-for-dsa` |
| `DATA-STRUCTURES` | Data Structures | computer-science | `data-structures` | Ready for publication (database seed pending) | 14 | 59 | Complete canonical Markdown + idempotent database seed; 4 existing live introductions preserved | `/?s=data-structures` · `/api/subjects/data-structures` | `content/computer-science/data-structures` | `courses/computer-science/data-structures` |
| `EMBEDDED-SYSTEMS-AND-IOT` | Embedded Systems & IoT | computer-science | `embedded-systems-and-iot` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=embedded-systems-and-iot` · `/api/subjects/embedded-systems-and-iot` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/embedded-systems-and-iot` |
| `JAVA` | Java | computer-science | `java` | Coming Soon | 1 | 2 | Intro stub only (2 intro lessons); full curriculum pending | `/?s=java` · `/api/subjects/java` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/java` |
| `LOGIC-BUILDING-CPP` | Logic Building with C++ | computer-science | `logic-building-cpp` | Completed | 25 | 25 | Complete (live-site-export; seed + source) | `/?s=logic-building-cpp` · `/api/subjects/logic-building-cpp` | `content/computer-science/logic-building-cpp` | `courses/computer-science/logic-building-cpp` |
| `MATHEMATICS-FOR-COMPUTING-AND-AI` | Mathematics for Computing & AI | computer-science | `mathematics-for-computing-and-ai` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=mathematics-for-computing-and-ai` · `/api/subjects/mathematics-for-computing-and-ai` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/mathematics-for-computing-and-ai` |
| `OBJECT-ORIENTED-PROGRAMMING` | Object-Oriented Programming | computer-science | `object-oriented-programming` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=object-oriented-programming` · `/api/subjects/object-oriented-programming` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/object-oriented-programming` |
| `OPERATING-SYSTEMS` | Operating Systems | computer-science | `operating-systems` | Completed | 1 | 16 | Complete (live-site-export; seed + source) | `/?s=operating-systems` · `/api/subjects/operating-systems` | `content/computer-science/operating-systems` | `courses/computer-science/operating-systems` |
| `PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING` | Parallel & High-Performance Computing | computer-science | `parallel-and-high-performance-computing` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=parallel-and-high-performance-computing` · `/api/subjects/parallel-and-high-performance-computing` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/parallel-and-high-performance-computing` |
| `PROGRAMMING` | Programming | computer-science | `programming` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=programming` · `/api/subjects/programming` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/programming` |
| `PROGRAMMING-LANGUAGE-THEORY` | Programming Language Theory | computer-science | `programming-language-theory` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=programming-language-theory` · `/api/subjects/programming-language-theory` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/programming-language-theory` |
| `PYTHON-DSA` | Python DSA | computer-science | `python-dsa` | Completed | 3 | 30 | Complete (codverse-book; seed + source) | `/?s=python-dsa` · `/api/subjects/python-dsa` | `content/computer-science/python-dsa` | `courses/computer-science/python-dsa` |
| `TYPESCRIPT` | TypeScript | computer-science | `typescript` | Coming Soon | 1 | 2 | Intro stub only (2 intro lessons); full curriculum pending | `/?s=typescript` · `/api/subjects/typescript` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/computer-science/typescript` |
| `CYBERSECURITY` | Cybersecurity | cybersecurity | `cybersecurity` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=cybersecurity` · `/api/subjects/cybersecurity` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/cybersecurity/cybersecurity` |
| `DEVSECOPS` | DevSecOps | cybersecurity | `devsecops` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=devsecops` · `/api/subjects/devsecops` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/cybersecurity/devsecops` |
| `BIG-DATA` | Big Data | data-engineering | `big-data` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=big-data` · `/api/subjects/big-data` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/data-engineering/big-data` |
| `DATA-ENGINEERING` | Data Engineering | data-engineering | `data-engineering` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=data-engineering` · `/api/subjects/data-engineering` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/data-engineering/data-engineering` |
| `MLOPS` | MLOps | data-engineering | `mlops` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=mlops` · `/api/subjects/mlops` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/data-engineering/mlops` |
| `DATA-SCIENCE` | Data Science | data-science | `data-science` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=data-science` · `/api/subjects/data-science` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/data-science/data-science` |
| `DBMS` | DBMS | data-science | `dbms` | Coming Soon | 1 | 3 | Intro stub only (3 intro lessons); full curriculum pending | `/?s=dbms` · `/api/subjects/dbms` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/data-science/dbms` |
| `SQL` | SQL | data-science | `sql` | Ready for publication (complete seed prepared; database seed pending) | 12 | 47 | Complete canonical Markdown course (12 chapters, 47 lessons); seed prepared but not yet run against the intended database | `/?s=sql` · `/api/subjects/sql` | `content/data-science/sql` | `courses/data-science/sql` |
| `BACKEND-DEVELOPER-INTERVIEW-MASTERY` | Backend Developer Interview Mastery | interview-preparation | `backend-developer-interview-mastery` | Completed | 4 | 43 | Complete (codverse-book; seed + source) | `/?s=backend-developer-interview-mastery` · `/api/subjects/backend-developer-interview-mastery` | `content/interview-preparation/backend-developer-interview-mastery` | `courses/interview-preparation/backend-developer-interview-mastery` |
| `FRESHER-TO-JOB-READY-DATA-ANALYST` | Fresher to Job-Ready Data Analyst | interview-preparation | `fresher-to-job-ready-data-analyst` | Completed | 4 | 47 | Complete (codverse-book; seed + source) | `/?s=fresher-to-job-ready-data-analyst` · `/api/subjects/fresher-to-job-ready-data-analyst` | `content/interview-preparation/fresher-to-job-ready-data-analyst` | `courses/interview-preparation/fresher-to-job-ready-data-analyst` |
| `INTERVIEW-PREP` | Technical Interview Prep | interview-preparation | `interview-prep` | Coming Soon | 1 | 2 | Intro stub only (2 intro lessons); full curriculum pending | `/?s=interview-prep` · `/api/subjects/interview-prep` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/interview-preparation/interview-prep` |
| `MASTER-ENGLISH-EASILY` | Master English Easily | interview-preparation | `master-english-easily` | Completed | 4 | 40 | Complete (codverse-book; seed + source) | `/?s=master-english-easily` · `/api/subjects/master-english-easily` | `content/interview-preparation/master-english-easily` | `courses/interview-preparation/master-english-easily` |
| `BLOCKCHAIN-AND-WEB3` | Blockchain & Web3 | software-engineering | `blockchain-and-web3` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=blockchain-and-web3` · `/api/subjects/blockchain-and-web3` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/software-engineering/blockchain-and-web3` |
| `ENGLISH` | English | software-engineering | `english` | In Progress | 1 | 5 | Complete (codverse-book; seed + source) | `/?s=english` · `/api/subjects/english` | `content/software-engineering/english` | `courses/software-engineering/english` |
| `GIT-GITHUB-AND-DEVELOPER-TOOLS` | Git, GitHub & Developer Tools | software-engineering | `git-github-and-developer-tools` | Ready for publication (complete seed prepared; database seed pending) | 10 | 39 | Complete canonical Markdown course (10 chapters, 39 lessons); original live introduction preserved | `/?s=git-github-and-developer-tools` · `/api/subjects/git-github-and-developer-tools` | `content/software-engineering/git-github-and-developer-tools` | `courses/software-engineering/git-github-and-developer-tools` |
| `MOBILE-DEVELOPMENT` | Mobile Development | software-engineering | `mobile-development` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=mobile-development` · `/api/subjects/mobile-development` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/software-engineering/mobile-development` |
| `PROJECTS-AND-PRACTICAL-ENGINEERING` | Projects & Practical Engineering | software-engineering | `projects-and-practical-engineering` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=projects-and-practical-engineering` · `/api/subjects/projects-and-practical-engineering` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/software-engineering/projects-and-practical-engineering` |
| `PYTHON-BACKEND-DEVELOPMENT` | Python Backend Development | software-engineering | `python-backend-development` | Completed | 3 | 30 | Complete (codverse-book; seed + source) | `/?s=python-backend-development` · `/api/subjects/python-backend-development` | `content/software-engineering/python-backend-development` | `courses/software-engineering/python-backend-development` |
| `PYTHON-BACKEND-FOUNDATION` | Python Backend Foundation | software-engineering | `python-backend-foundation` | In Progress | 1 | 10 | Complete (codverse-book; seed + source) | `/?s=python-backend-foundation` · `/api/subjects/python-backend-foundation` | `content/software-engineering/python-backend-foundation` | `courses/software-engineering/python-backend-foundation` |
| `PYTHON-ENGINEERING` | Complete Python | software-engineering | `python-engineering` | Completed | 6 | 69 | Complete (codverse-book; seed + source) | `/?s=python-engineering` · `/api/subjects/python-engineering` | `content/software-engineering/python-engineering` | `courses/software-engineering/python-engineering` |
| `SOFTWARE-ENGINEERING` | Software Engineering | software-engineering | `software-engineering` | Completed | 1 | 13 | Complete (seed only; DOCX source not committed) | `/?s=software-engineering` · `/api/subjects/software-engineering` | `content/software-engineering/software-engineering` | `courses/software-engineering/software-engineering` |
| `TESTING-AND-QUALITY-ENGINEERING` | Testing & Quality Engineering | software-engineering | `testing-and-quality-engineering` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=testing-and-quality-engineering` · `/api/subjects/testing-and-quality-engineering` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/software-engineering/testing-and-quality-engineering` |
| `UI-UX-AND-PRODUCT-ENGINEERING` | UI/UX & Product Engineering | software-engineering | `ui-ux-and-product-engineering` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=ui-ux-and-product-engineering` · `/api/subjects/ui-ux-and-product-engineering` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/software-engineering/ui-ux-and-product-engineering` |
| `CSS-DESIGN-SYSTEMS` | CSS | web-development | `css-design-systems` | Completed | 5 | 51 | Complete (codverse-book; seed + source) | `/?s=css-design-systems` · `/api/subjects/css-design-systems` | `content/web-development/css-design-systems` | `courses/web-development/css-design-systems` |
| `FRONTEND-DEVELOPMENT` | Frontend Development | web-development | `frontend-development` | Coming Soon | 1 | 1 | Intro stub only (1 intro lesson); full curriculum pending | `/?s=frontend-development` · `/api/subjects/frontend-development` | `prisma/seed-subjects-*.ts (base catalog)` | `courses/web-development/frontend-development` |
| `HTML-FOUNDATIONS` | HTML | web-development | `html-foundations` | Completed | 4 | 37 | Complete (codverse-book; seed + source) | `/?s=html-foundations` · `/api/subjects/html-foundations` | `content/web-development/html-foundations` | `courses/web-development/html-foundations` |
| `JAVASCRIPT-MASTERY` | JavaScript | web-development | `javascript-mastery` | Completed | 5 | 54 | Complete (codverse-book; seed + source) | `/?s=javascript-mastery` · `/api/subjects/javascript-mastery` | `content/web-development/javascript-mastery` | `courses/web-development/javascript-mastery` |
| `JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK` | JavaScript for Web Development Master Book | web-development | `javascript-web-development-master-book` | Completed | 3 | 35 | Complete (codverse-book; seed + source) | `/?s=javascript-web-development-master-book` · `/api/subjects/javascript-web-development-master-book` | `content/web-development/javascript-web-development-master-book` | `courses/web-development/javascript-web-development-master-book` |

Website paths resolve against the site base `https://code-mastery-inky.vercel.app`.

## Complete courses (28, published on the live site)

- **Agentic AI** (artificial-intelligence, 1 chapter / 30 lessons) — `agentic-ai`
- **AI From Scratch** (artificial-intelligence, 2 chapters / 17 lessons) — `ai-from-scratch`
- **AI/ML Handbook Volume 1** (artificial-intelligence, 7 chapters / 73 lessons) — `ai-ml-handbook-volume-1`
- **AI/ML Handbook Volume 2** (artificial-intelligence, 5 chapters / 52 lessons) — `ai-ml-handbook-volume-2`
- **AI/ML Engineering Mastery Handbook** (artificial-intelligence, 9 chapters / 102 lessons) — `aiml-engineer`
- **From Neurons to GPT** (artificial-intelligence, 3 chapters / 31 lessons) — `from-neurons-to-gpt`
- **Advanced Backend and System Design** (backend-systems, 2 chapters / 16 lessons) — `advanced-backend-and-system-design`
- **Backend Development and Databases** (backend-systems, 2 chapters / 15 lessons) — `backend-development-and-databases`
- **Backend Engineering to AI Systems** (backend-systems, 7 chapters / 75 lessons) — `backend-engineering-to-ai-systems`
- **System Design** (backend-systems, 1 chapter / 18 lessons) — `system-design`
- **Advanced Python** (computer-science, 7 chapters / 48 lessons) — `advanced-python`
- **Complete JavaScript for Absolute Beginners** (computer-science, 9 chapters / 62 lessons) — `complete-javascript-for-absolute-beginners`
- **Computer Networking** (computer-science, 1 chapter / 18 lessons) — `computer-networking`
- **Computer Science Foundations** (computer-science, 9 chapters / 36 lessons) — `computer-science-foundations`
- **CPP For DSA** (computer-science, 1 chapter / 20 lessons) — `cpp-for-dsa`
- **Logic Building with C++** (computer-science, 25 chapters / 25 lessons) — `logic-building-cpp`
- **Operating Systems** (computer-science, 1 chapter / 16 lessons) — `operating-systems`
- **Python DSA** (computer-science, 3 chapters / 30 lessons) — `python-dsa`
- **Backend Developer Interview Mastery** (interview-preparation, 4 chapters / 43 lessons) — `backend-developer-interview-mastery`
- **Fresher to Job-Ready Data Analyst** (interview-preparation, 4 chapters / 47 lessons) — `fresher-to-job-ready-data-analyst`
- **Master English Easily** (interview-preparation, 4 chapters / 40 lessons) — `master-english-easily`
- **Python Backend Development** (software-engineering, 3 chapters / 30 lessons) — `python-backend-development`
- **Complete Python** (software-engineering, 6 chapters / 69 lessons) — `python-engineering`
- **Software Engineering** (software-engineering, 1 chapter / 13 lessons) — `software-engineering`
- **CSS** (web-development, 5 chapters / 51 lessons) — `css-design-systems`
- **HTML** (web-development, 4 chapters / 37 lessons) — `html-foundations`
- **JavaScript** (web-development, 5 chapters / 54 lessons) — `javascript-mastery`
- **JavaScript for Web Development Master Book** (web-development, 3 chapters / 35 lessons) — `javascript-web-development-master-book`

## Ready for publication (3, prepared but not yet applied to the live database)

- **Data Structures** (computer-science, 14 chapters / 59 lessons) — `data-structures`.
  The 55 new canonical manuscripts are prepared for seeding. Its four original live
  introductions (Arrays, Linked Lists, Stacks and Queues, Trees and Binary Search Trees)
  are preserved by the seed without replacing their tutorial content, quizzes or learner
  progress. Until the seed is run against the production database and the website is verified,
  the public site should continue to be described as Coming Soon for this course.

- **SQL** (data-science, 12 chapters / 47 lessons) — `sql`.
  The 44 new canonical manuscripts are loaded from `courses/data-science/sql/`; the three
  original live introductions (SELECT and WHERE, JOINs, and GROUP BY and Aggregations) are
  preserved by their existing tutorial IDs. Its dedicated seed and read-only audit are prepared.
  The public subject remains Coming Soon until the seed is deliberately run and the live routes
  are verified.

- **Git, GitHub & Developer Tools** (software-engineering, 10 chapters / 39 lessons) — `git-github-and-developer-tools`.
  The 38 completed Markdown manuscripts are loaded by an idempotent publication seed. Its
  original live introduction (`introduction-to-git-github-and-developer-tools`) is preserved
  by tutorial slug and ID; the seed moves only its chapter placement and order. The live
  subject remains Coming Soon until the seed is deliberately applied and all 10 chapter
  listings, lesson routes and SVG assets are verified.

## Unpublished volumes (6, complete manuscripts kept in the repository)

- **AI From Scratch: Volume 1 - Foundations** (artificial-intelligence, 5 chapters / 52 lessons) — `ai-from-scratch-vol1-foundations`
- **AI From Scratch: Volume 2 - Deep Learning** (artificial-intelligence, 5 chapters / 58 lessons) — `ai-from-scratch-vol2-deep-learning`
- **AI From Scratch: Volume 3 - Language** (artificial-intelligence, 4 chapters / 45 lessons) — `ai-from-scratch-vol3-language`
- **AI From Scratch: Volume 4 - Large Language Models** (artificial-intelligence, 6 chapters / 68 lessons) — `ai-from-scratch-vol4-llms`
- **AI From Scratch: Volume 5 - Agents** (artificial-intelligence, 12 chapters / 137 lessons) — `ai-from-scratch-vol5-agents`
- **AI From Scratch: Volume 6 - Production** (artificial-intelligence, 12 chapters / 143 lessons) — `ai-from-scratch-vol6-production`

The live site instead shows the condensed single `ai-from-scratch` course (17 lessons).
The volume seeds are preserved so the content is not lost. See `content/catalog.md`.

## Coming-soon catalog stubs (39 pure stubs)

Each stub shows on the live site as a coming-soon card with 1–5 introductory lessons;
full curricula are designed per Prompt 03 of the transformation programme.

| Course ID | Course | Domain | Slug | Intro lessons | Proposed path |
|---|---|---|---|---|---|
| `AI-AGENTS` | AI Agents | artificial-intelligence | `ai-agents` | 1 | `courses/artificial-intelligence/ai-agents` |
| `COMPUTER-VISION` | Computer Vision | artificial-intelligence | `computer-vision` | 1 | `courses/artificial-intelligence/computer-vision` |
| `DEEP-LEARNING` | Deep Learning | artificial-intelligence | `deep-learning` | 2 | `courses/artificial-intelligence/deep-learning` |
| `GENERATIVE-AI` | Generative AI | artificial-intelligence | `generative-ai` | 1 | `courses/artificial-intelligence/generative-ai` |
| `LLMS` | LLMs & Prompt Engineering | artificial-intelligence | `llms` | 3 | `courses/artificial-intelligence/llms` |
| `MACHINE-LEARNING` | Machine Learning | artificial-intelligence | `machine-learning` | 4 | `courses/artificial-intelligence/machine-learning` |
| `NATURAL-LANGUAGE-PROCESSING` | Natural Language Processing | artificial-intelligence | `natural-language-processing` | 1 | `courses/artificial-intelligence/natural-language-processing` |
| `BACKEND-DEVELOPMENT` | Backend Development | backend-systems | `backend-development` | 1 | `courses/backend-systems/backend-development` |
| `DISTRIBUTED-SYSTEMS` | Distributed Systems | backend-systems | `distributed-systems` | 1 | `courses/backend-systems/distributed-systems` |
| `SOFTWARE-ARCHITECTURE` | Software Architecture | backend-systems | `software-architecture` | 1 | `courses/backend-systems/software-architecture` |
| `CLOUD-COMPUTING` | Cloud Computing | cloud-devops | `cloud-computing` | 1 | `courses/cloud-devops/cloud-computing` |
| `DEVOPS` | DevOps | cloud-devops | `devops` | 1 | `courses/cloud-devops/devops` |
| `ALGORITHMS` | Algorithms | computer-science | `algorithms` | 4 | `courses/computer-science/algorithms` |
| `C-PROGRAMMING` | C Programming | computer-science | `c-programming` | 4 | `courses/computer-science/c-programming` |
| `COMPILER-DESIGN` | Compiler Design | computer-science | `compiler-design` | 1 | `courses/computer-science/compiler-design` |
| `COMPUTER-ARCHITECTURE` | Computer Architecture | computer-science | `computer-architecture` | 1 | `courses/computer-science/computer-architecture` |
| `CPP` | C++ | computer-science | `cpp` | 2 | `courses/computer-science/cpp` |
| `DATA-STRUCTURES` | Data Structures | computer-science | `data-structures` | 4 | `courses/computer-science/data-structures` |
| `EMBEDDED-SYSTEMS-AND-IOT` | Embedded Systems & IoT | computer-science | `embedded-systems-and-iot` | 1 | `courses/computer-science/embedded-systems-and-iot` |
| `JAVA` | Java | computer-science | `java` | 2 | `courses/computer-science/java` |
| `MATHEMATICS-FOR-COMPUTING-AND-AI` | Mathematics for Computing & AI | computer-science | `mathematics-for-computing-and-ai` | 1 | `courses/computer-science/mathematics-for-computing-and-ai` |
| `OBJECT-ORIENTED-PROGRAMMING` | Object-Oriented Programming | computer-science | `object-oriented-programming` | 1 | `courses/computer-science/object-oriented-programming` |
| `PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING` | Parallel & High-Performance Computing | computer-science | `parallel-and-high-performance-computing` | 1 | `courses/computer-science/parallel-and-high-performance-computing` |
| `PROGRAMMING` | Programming | computer-science | `programming` | 1 | `courses/computer-science/programming` |
| `PROGRAMMING-LANGUAGE-THEORY` | Programming Language Theory | computer-science | `programming-language-theory` | 1 | `courses/computer-science/programming-language-theory` |
| `TYPESCRIPT` | TypeScript | computer-science | `typescript` | 2 | `courses/computer-science/typescript` |
| `CYBERSECURITY` | Cybersecurity | cybersecurity | `cybersecurity` | 1 | `courses/cybersecurity/cybersecurity` |
| `DEVSECOPS` | DevSecOps | cybersecurity | `devsecops` | 1 | `courses/cybersecurity/devsecops` |
| `BIG-DATA` | Big Data | data-engineering | `big-data` | 1 | `courses/data-engineering/big-data` |
| `DATA-ENGINEERING` | Data Engineering | data-engineering | `data-engineering` | 1 | `courses/data-engineering/data-engineering` |
| `MLOPS` | MLOps | data-engineering | `mlops` | 1 | `courses/data-engineering/mlops` |
| `DATA-SCIENCE` | Data Science | data-science | `data-science` | 1 | `courses/data-science/data-science` |
| `DBMS` | DBMS | data-science | `dbms` | 3 | `courses/data-science/dbms` |
| `SQL` | SQL | data-science | `sql` | 3 | `courses/data-science/sql` |
| `INTERVIEW-PREP` | Technical Interview Prep | interview-preparation | `interview-prep` | 2 | `courses/interview-preparation/interview-prep` |
| `BLOCKCHAIN-AND-WEB3` | Blockchain & Web3 | software-engineering | `blockchain-and-web3` | 1 | `courses/software-engineering/blockchain-and-web3` |
| `GIT-GITHUB-AND-DEVELOPER-TOOLS` | Git, GitHub & Developer Tools | software-engineering | `git-github-and-developer-tools` | 1 | `courses/software-engineering/git-github-and-developer-tools` |
| `MOBILE-DEVELOPMENT` | Mobile Development | software-engineering | `mobile-development` | 1 | `courses/software-engineering/mobile-development` |
| `PROJECTS-AND-PRACTICAL-ENGINEERING` | Projects & Practical Engineering | software-engineering | `projects-and-practical-engineering` | 1 | `courses/software-engineering/projects-and-practical-engineering` |
| `TESTING-AND-QUALITY-ENGINEERING` | Testing & Quality Engineering | software-engineering | `testing-and-quality-engineering` | 1 | `courses/software-engineering/testing-and-quality-engineering` |
| `UI-UX-AND-PRODUCT-ENGINEERING` | UI/UX & Product Engineering | software-engineering | `ui-ux-and-product-engineering` | 1 | `courses/software-engineering/ui-ux-and-product-engineering` |
| `FRONTEND-DEVELOPMENT` | Frontend Development | web-development | `frontend-development` | 1 | `courses/web-development/frontend-development` |

## Reconciliation report (website vs repository, 2026-12-27)

1. **No website-only courses.** All 73 live subjects have a repo-side source:
   31 published course seeds under `content/<domain>/<slug>/` and 42 stub subjects in
   `prisma/seed-subjects-1..4.ts`. Verified via the public API (cache-busted) and
   `content/manifest.json`.
2. **Repository-only courses.** The six `ai-from-scratch-vol1..6` volumes (403 lessons
   combined) exist as ready-to-run seeds but are not seeded into production.
3. **Slug overlap (by design).** Six subjects overlap between the base catalog and complete-course seed packages:
   `operating-systems`, `system-design`, `software-engineering`, `agentic-ai`, `data-structures` and `sql`. The course
   seed supersedes the stub's modules on seeding so the site shows the full course only.
   `agentic-ai` additionally keeps the stub's base-catalog intro lesson (30+1). Data Structures and SQL
   have prepared seeds but remain Coming Soon until their database seeds are applied.
4. **Retired stub subjects (2026-12-27).** Five stubs were removed from site and repo,
   identified by lesson counts (near-duplicate names exist): `computer-fundamentals` (1),
   `python` (5), `javascript` (3), `computer-networks` (3) — computer-science domain — and
   the software-engineering `web-development` stub (1, "HTML & CSS Basics"; real HTML/CSS
   courses live in web-development). Commits: PR #1 (`58f5d26`), `3a8c39c` (PR #2), `746ed8a`.
5. **Status consistency.** COMPLETE requires >10 published tutorials and is declared in
   every seed. Three seeded courses carry COMING_SOON although they hold real content:
   `machine-learning-foundations` (7 lessons), `english` (5) and `python-backend-foundation` (10).
   Statuses follow the seed declarations — completion claims are not changed here.
6. **Chapter-count risk.** `logic-building-cpp` has exactly 25 modules — at the programme's
   hard 25-chapter ceiling. `aiml-engineer` has 9 modules of ~11 lessons and
   `backend-engineering-to-ai-systems` 7 modules of ~12 lessons; the preferred chapter size is
   3–8 lessons — recorded in each course's `chapter_outline.md` consolidation plan.
7. **Content-quality artifacts (book imports).** `backend-engineering-to-ai-systems` includes
   a `CONTENTS` divider tutorial and one placeholder (`chapter-41`, "Tell me when to continue
   to Chapter 3."). They are preserved losslessly and flagged for future editorial cleanup.
8. **Production-data quirks.** The production DB still contains an empty `fundamentals` module
   ("Engineering Practices", 0 lessons) under Software Engineering and an unused `completed`
   domain; a fresh seed does not recreate them (documented in `content/catalog.md`.
9. **Quiz answer keys.** Answer keys live only in the database (the API never exposes them);
   `logic-building-cpp` recovery therefore lacks answer keys — documented limitation.

## Domain directory

| Domain | Courses | Pure stubs | Repo domain dir |
|---|---|---|---|
| artificial-intelligence | 13 | 7 | `content/artificial-intelligence/` |
| backend-systems | 4 | 3 | `content/backend-systems/` |
| cloud-devops | 0 | 2 | *(seed only — no content dir)* |
| computer-science | 8 | 14 | `content/computer-science/` |
| cybersecurity | 0 | 2 | *(seed only — no content dir)* |
| data-engineering | 0 | 3 | *(seed only — no content dir)* |
| data-science | 0 | 3 | *(seed only — no content dir)* |
| interview-preparation | 3 | 1 | `content/interview-preparation/` |
| software-engineering | 5 | 6 | `content/software-engineering/` |
| web-development | 4 | 1 | `content/web-development/` |

Stub-only domains (`data-science`, `data-engineering`, `cloud-devops`, `cybersecurity`)
have no `content/` directory yet; the `courses/` architecture creates them per Prompt 02.
The `mobile-development` and `completed` domains currently hold no subjects at all — the
Mobile Development stub is assigned to `software-engineering` — and stay unused by the
new architecture unless content is added there.

