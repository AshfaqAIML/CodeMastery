# DBMS Curriculum Expansion and Visual Audit

**Audit date:** 31 December 2026  
**Repository:** [AshfaqAIML/CodeMastery](https://github.com/AshfaqAIML/CodeMastery)  
**Branch:** `curriculum/dbms-22-chapters-visual-expansion`  
**Pull request:** [#75 — Expand DBMS curriculum to 22 chapters with lesson-level SVGs](https://github.com/AshfaqAIML/CodeMastery/pull/75)

## Scope

This phase starts the curriculum-expansion programme with DBMS. The source curriculum, shared types, generator, course README, chapter outline, course chapter and lesson files, SVG diagrams and catalogue references were inspected. The work was limited to DBMS and its directly related generator/index documentation.

## Verified course structure

| Metric | Original | Revised |
|---|---:|---:|
| Chapters | 12 | 22 |
| Lessons | 47 | 90 |
| Existing SVG assets | 31 | 31 preserved |
| New SVG assets | — | 56 |
| Total SVG assets | 31 | 87 |

### Lesson status

| Status | Before | Revised |
|---|---:|---:|
| Published introductory lessons | 3 | 3 preserved |
| Completed manuscripts | 31 | 40 (31 preserved + Lessons 9.2–9.4, 10.1–10.4 and 11.1–11.2) |
| Planned lesson specifications | 13 | 47 |
| **Total** | **47** | **90** |

Chapter 9 Lessons 1–4, **Users, Roles and Grants**, **Least Privilege in Practice**, **Connection Handling** and **Auditing: Who Did What**, and Chapter 10 Lessons 1–4 plus Chapter 11 Lesson 1, **OLTP versus OLAP**, **Column Stores, Gently**, **NoSQL Families and When They Fit** and **Distributed SQL, Gently**, and **Relations, Attributes and Tuples** are completed learner-facing manuscripts and were excluded from planned-file regeneration. Lessons 9.2–9.4 and 10.1–10.4 were completed after the initial expansion audit. The original Chapter 1–8 course content was retained. The earlier planned capstone and final-assessment chapter locations were moved to Chapters 21 and 22.

## Expanded curriculum

Chapters 11–20 add the following areas:

1. Relational Model and Algebra
2. Database Architecture and Data Independence
3. Integrity Constraints and Declarative Rules
4. Functional Dependencies and Advanced Normal Forms
5. Views and Database Programmability
6. Concurrency Control and Serializability
7. Database Security, Privacy and Governance
8. Database Administration and Observability
9. Distributed Databases and Scaling
10. Schema Evolution and Migration Lifecycle

Chapter 21 is the five-lesson Capstone Project. Chapter 22 is the four-lesson Final Assessment and Next Steps.

The 47 remaining planned lesson files contain structured specifications: objectives, concept coverage, a teaching sequence, a worked example, a practical exercise, common mistakes, assessment criteria and an expected outcome. They are planning specifications, not completed learner-facing manuscripts.

## SVG and Markdown audit

- 31 existing SVG files are retained.
- 56 new original lesson-specific SVG files are generated under chapter-local `assets/svg/` folders.
- The verified branch tree contains 87 SVG assets.
- New visuals use responsive `viewBox` dimensions, accessible `title` and `desc` elements, `role="img"`, `aria-labelledby` and readable labels.
- Each of the 56 added lesson visuals is linked from its corresponding lesson file; completed manuscripts now include Chapter 9 Lessons 9.2–9.4 and Chapter 10 Lessons 10.1–10.4.
- Two older Chapter 1 SVG files now have accessible title and description metadata.
- Three incorrect Chapter 8 relative image paths were corrected so the Markdown links point to the SVGs beside the lesson files.

## Generator and curriculum source

The canonical DBMS source in `tools/courses/curricula/data-science.ts` now contains the 22-chapter sequence and detailed specifications for Chapters 9–22.

The curriculum generator in `tools/courses/plan-stub-courses.ts` now:
- renders planned lessons from their structured objectives, concepts, teaching steps, examples, exercises and assessment criteria;
- generates topic-specific SVGs from visual metadata;
- uses additive generation and protects existing completed and published manuscripts;
- supports explicit refresh flags for planned lesson files and course documentation;
- enforces the DBMS 18–25 chapter range and 4–8 lesson requirement;
- verifies SVG file existence and accessibility metadata.

The chapter-file and outline generator functions have also been updated to retain the rich lesson specifications and SVG asset indexes.

## Website publication status

The website catalogue remains a one-module / three-introduction-lesson DBMS stub. The expanded Markdown package has not been published to the live website. A deployment seed and the site-side SVG asset import/resolution path still need to be generated, applied and checked.

**Do not mark the full course as published** until the seed is applied and the 22 chapters, 90 lessons and their diagrams are verified in the live interface.

## QA result and remaining work

**Repository structure and file counts:** verified on the working branch — 22 chapter folders, 22 chapter documents, 90 lesson Markdown files and 87 SVG files.

**Reference fixes:** the three Chapter 8 image paths and two Chapter 1 SVG accessibility labels have been corrected in this branch.

**Not yet verified:** a full local TypeScript build/test run, execution of the generator against a local checkout, live-site rendering and deployment-seed application. Those checks require the repository workspace and site/database integration; this report does not claim they have passed.

Remaining work:
1. Run the DBMS generator and validation in a local repository checkout.
2. Resolve any TypeScript, file-import or frontend asset-path errors found by that run.
3. Generate and review the DBMS deployment seed.
4. Apply the seed and verify all 22 chapters, 90 lessons and 87 diagrams in the live site.
5. Write and review the remaining 46 planned lessons as complete learner-facing manuscripts.


## Publication adapter staged

A DBMS publication adapter maps 22 chapter modules and 90 lesson slots. It loads 41 completed Markdown manuscripts, preserves three legacy tutorial records by their existing slugs, and uses honest previews for 47 planned lessons. The subject remains `COMING_SOON`. The seed is excluded from automatic pending-course publishing and has not been run against a database. The read-only audit is available as `bun run content:audit:dbms`; deliberate application is documented in `content/data-science/dbms/README.md`.
