# Curriculum Quality Audit — Canonical Course Library

> Programme Prompt 06 deliverable · audited 2026-12-27 · 79 courses across 10 domains.
> Machine-readable companion: `docs/COURSE_STRUCTURE_VALIDATION.json` · audit tool: `bun tools/courses/audit-library.ts`.

## Summary

| Metric | Value |
|---|---|
| Total courses | 79 |
| Extracted (published source) courses | 37 |
| Designed coming-soon stub courses | 42 |
| Domains | 10 |
| Total chapters | 668 |
| Total lessons | 3524 |
| Published lessons (live content preserved verbatim) | 1168 |
| Courses passing all checks | **79/79** |
| Courses with failures | 0 |
| Duplicate IDs | 0 |
| Catalog mismatches | 0 |

## Checks Performed

Per course: inventory (README, chapter_outline, chapters/) · chapter sequence and ≤25 limit · lesson sequence, unique titles, no small files · frontmatter and ID patterns (`COURSE-CHnn`, `COURSE-CHnn-Lnn`, unique library-wide) · chapter→lesson relative-link resolution · status conventions (`planned`/`in-progress`/`review`/`completed`/`published`) · H1/frontmatter title agreement · chapter_outline agreement with disk · extracted-course counts vs `content/manifest.json` · stub published lessons vs `prisma/seed-subjects-*.ts` (count + verbatim content head).

Library-wide: every course's canonical path matches the master catalog; course/chapter/lesson IDs unique across the whole library.

## Verdict

All 79 courses passed every check: chapter counts within the 25-chapter limit, sequential numbering everywhere, all frontmatter and IDs consistent, all internal links resolving, statuses following the programme conventions, extracted content counts matching the deployment manifest, and all 1168 published lessons preserved verbatim.

## Per-Course Results

| Domain | Course | Kind | Chapters | Lessons (published) | Result |
|---|---|---|---|---|---|
| artificial-intelligence | agentic-ai | extracted | 1 | 30 (30) | PASS |
| artificial-intelligence | ai-agents | stub-designed | 12 | 45 (1) | PASS |
| artificial-intelligence | ai-from-scratch | extracted | 2 | 17 (17) | PASS |
| artificial-intelligence | ai-from-scratch-vol1-foundations | extracted | 5 | 52 (0) | PASS |
| artificial-intelligence | ai-from-scratch-vol2-deep-learning | extracted | 5 | 58 (0) | PASS |
| artificial-intelligence | ai-from-scratch-vol3-language | extracted | 4 | 45 (0) | PASS |
| artificial-intelligence | ai-from-scratch-vol4-llms | extracted | 6 | 68 (0) | PASS |
| artificial-intelligence | ai-from-scratch-vol5-agents | extracted | 12 | 137 (0) | PASS |
| artificial-intelligence | ai-from-scratch-vol6-production | extracted | 12 | 143 (0) | PASS |
| artificial-intelligence | ai-ml-handbook-volume-1 | extracted | 7 | 73 (73) | PASS |
| artificial-intelligence | ai-ml-handbook-volume-2 | extracted | 5 | 52 (52) | PASS |
| artificial-intelligence | aiml-engineer | extracted | 9 | 102 (102) | PASS |
| artificial-intelligence | computer-vision | stub-designed | 12 | 46 (1) | PASS |
| artificial-intelligence | deep-learning | stub-designed | 12 | 46 (2) | PASS |
| artificial-intelligence | from-neurons-to-gpt | extracted | 3 | 31 (31) | PASS |
| artificial-intelligence | generative-ai | stub-designed | 11 | 42 (1) | PASS |
| artificial-intelligence | llms | stub-designed | 12 | 48 (3) | PASS |
| artificial-intelligence | machine-learning | stub-designed | 12 | 48 (4) | PASS |
| artificial-intelligence | machine-learning-foundations | extracted | 1 | 7 (0) | PASS |
| artificial-intelligence | natural-language-processing | stub-designed | 11 | 42 (1) | PASS |
| backend-systems | advanced-backend-and-system-design | extracted | 2 | 16 (16) | PASS |
| backend-systems | backend-development | stub-designed | 13 | 50 (1) | PASS |
| backend-systems | backend-development-and-databases | extracted | 2 | 15 (15) | PASS |
| backend-systems | backend-engineering-to-ai-systems | extracted | 7 | 75 (75) | PASS |
| backend-systems | distributed-systems | stub-designed | 12 | 46 (1) | PASS |
| backend-systems | software-architecture | stub-designed | 11 | 43 (1) | PASS |
| backend-systems | system-design | extracted | 1 | 18 (18) | PASS |
| cloud-devops | cloud-computing | stub-designed | 12 | 46 (1) | PASS |
| cloud-devops | devops | stub-designed | 11 | 43 (1) | PASS |
| computer-science | advanced-python | extracted | 7 | 48 (48) | PASS |
| computer-science | algorithms | stub-designed | 16 | 68 (4) | PASS |
| computer-science | c-programming | stub-designed | 12 | 50 (4) | PASS |
| computer-science | compiler-design | stub-designed | 12 | 45 (1) | PASS |
| computer-science | complete-javascript-for-absolute-beginners | extracted | 9 | 62 (62) | PASS |
| computer-science | computer-architecture | stub-designed | 12 | 46 (1) | PASS |
| computer-science | computer-networking | extracted | 1 | 18 (18) | PASS |
| computer-science | computer-science-foundations | extracted | 9 | 36 (36) | PASS |
| computer-science | cpp | stub-designed | 12 | 47 (2) | PASS |
| computer-science | cpp-for-dsa | extracted | 1 | 20 (20) | PASS |
| computer-science | data-structures | stub-designed | 14 | 59 (4) | PASS |
| computer-science | embedded-systems-and-iot | stub-designed | 12 | 46 (1) | PASS |
| computer-science | java | stub-designed | 12 | 46 (2) | PASS |
| computer-science | logic-building-cpp | extracted | 25 | 25 (25) | PASS |
| computer-science | mathematics-for-computing-and-ai | stub-designed | 13 | 50 (1) | PASS |
| computer-science | object-oriented-programming | stub-designed | 10 | 39 (1) | PASS |
| computer-science | operating-systems | extracted | 1 | 16 (16) | PASS |
| computer-science | parallel-and-high-performance-computing | stub-designed | 12 | 46 (1) | PASS |
| computer-science | programming | stub-designed | 10 | 40 (1) | PASS |
| computer-science | programming-language-theory | stub-designed | 10 | 38 (1) | PASS |
| computer-science | python-dsa | extracted | 3 | 30 (30) | PASS |
| computer-science | typescript | stub-designed | 12 | 44 (2) | PASS |
| cybersecurity | cybersecurity | stub-designed | 14 | 54 (1) | PASS |
| cybersecurity | devsecops | stub-designed | 11 | 43 (1) | PASS |
| data-engineering | big-data | stub-designed | 12 | 46 (1) | PASS |
| data-engineering | data-engineering | stub-designed | 12 | 46 (1) | PASS |
| data-engineering | mlops | stub-designed | 11 | 42 (1) | PASS |
| data-science | data-science | stub-designed | 12 | 46 (1) | PASS |
| data-science | dbms | stub-designed | 12 | 47 (3) | PASS |
| data-science | sql | stub-designed | 12 | 47 (3) | PASS |
| interview-preparation | backend-developer-interview-mastery | extracted | 4 | 43 (43) | PASS |
| interview-preparation | fresher-to-job-ready-data-analyst | extracted | 4 | 47 (47) | PASS |
| interview-preparation | interview-prep | stub-designed | 10 | 39 (2) | PASS |
| interview-preparation | master-english-easily | extracted | 4 | 40 (40) | PASS |
| software-engineering | blockchain-and-web3 | stub-designed | 10 | 38 (1) | PASS |
| software-engineering | english | extracted | 1 | 5 (0) | PASS |
| software-engineering | git-github-and-developer-tools | stub-designed | 10 | 39 (1) | PASS |
| software-engineering | mobile-development | stub-designed | 10 | 38 (1) | PASS |
| software-engineering | projects-and-practical-engineering | stub-designed | 10 | 39 (1) | PASS |
| software-engineering | python-backend-development | extracted | 3 | 30 (30) | PASS |
| software-engineering | python-backend-foundation | extracted | 1 | 10 (0) | PASS |
| software-engineering | python-engineering | extracted | 6 | 69 (69) | PASS |
| software-engineering | software-engineering | extracted | 1 | 13 (13) | PASS |
| software-engineering | testing-and-quality-engineering | stub-designed | 9 | 35 (1) | PASS |
| software-engineering | ui-ux-and-product-engineering | stub-designed | 10 | 39 (1) | PASS |
| web-development | css-design-systems | extracted | 5 | 51 (51) | PASS |
| web-development | frontend-development | stub-designed | 12 | 49 (1) | PASS |
| web-development | html-foundations | extracted | 4 | 37 (37) | PASS |
| web-development | javascript-mastery | extracted | 5 | 54 (54) | PASS |
| web-development | javascript-web-development-master-book | extracted | 3 | 35 (35) | PASS |

## Known Limitations (documented, not audit failures)

- The 42 designed stub courses carry `planned` lesson specifications by design; full manuscript writing is future chapter-generation work governed by each course's README and `chapter_outline.md` (statuses must never be marked completed merely because files exist).
- `logic-building-cpp` quiz answer keys remain unrecovered (documented in `content/catalog.md`, known limitation 1).
- Production database retains two legacy artifacts (an empty `fundamentals` module under Software Engineering and an unused `completed` domain) that a fresh seed does not recreate (documented in `content/catalog.md`, known limitation 2).
- Lesson manuscripts for extracted courses are verbatim imports; editorial polish of documented artifacts (glued numbered lists in two system-design lessons, the CONTENTS divider in `backend-engineering-to-ai-systems`) is recorded in `docs/COURSE_MIGRATION_MAP.md` for future cleanup.
