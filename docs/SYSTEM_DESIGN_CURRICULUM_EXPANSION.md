# System Design Curriculum Expansion — Implementation and Visual Audit

**Repository:** `AshfaqAIML/CodeMastery`  
**Branch:** `curriculum/system-design-22-chapters`  
**Scope:** System Design only, by explicit user-approved exception.

## Preservation

The existing live edition contained one published chapter and 18 lesson manuscripts. The original chapter plan and 18 source manuscripts are preserved under `courses/backend-systems/system-design/legacy/`. Their content bodies are unchanged. The deployment seed and course JSON under `content/backend-systems/system-design/` are not modified. This is a curriculum-specification update, not a live-site publication.

## Revised curriculum

- Expanded chapters: **22** (within 18–25).
- Planned lesson specifications: **88** (four per chapter).
- Original SVG assets created: **88** (one per lesson).
- Original published manuscripts preserved: **18**.
- New learner-facing manuscripts marked published: **0**.
- New course content automatically published: **No**.

## Chapter inventory

1. **Foundations of System Design and Systems Thinking** — 4 lessons; Beginner; 3.5 estimated hours.
2. **The Web Request Lifecycle and Network Foundations** — 4 lessons; Beginner; 3.5 estimated hours.
3. **Product Discovery, Requirements and Workload Modeling** — 4 lessons; Beginner; 3.5 estimated hours.
4. **Capacity Estimation and Performance Models** — 4 lessons; Beginner–Intermediate; 4 estimated hours.
5. **API Contracts and Interface Design** — 4 lessons; Beginner–Intermediate; 4 estimated hours.
6. **Data Modeling and Storage Architecture** — 4 lessons; Beginner–Intermediate; 4 estimated hours.
7. **Database Internals and Query Performance** — 4 lessons; Intermediate; 4 estimated hours.
8. **Database Scaling, Replication and Partitioning** — 4 lessons; Intermediate; 4 estimated hours.
9. **Caching and Content Delivery** — 4 lessons; Intermediate; 4 estimated hours.
10. **Traffic Management and Load Balancing** — 4 lessons; Intermediate; 4 estimated hours.
11. **Asynchronous Messaging and Event-Driven Design** — 4 lessons; Intermediate; 4.5 estimated hours.
12. **Distributed Systems Fundamentals** — 4 lessons; Intermediate; 4.5 estimated hours.
13. **Consistency, Transactions and Coordination Patterns** — 4 lessons; Advanced; 4.5 estimated hours.
14. **Reliability, Resilience and Disaster Recovery** — 4 lessons; Intermediate–Advanced; 4.5 estimated hours.
15. **Edge Networking and Production Infrastructure** — 4 lessons; Intermediate; 4.5 estimated hours.
16. **Architecture Styles and Service Boundaries** — 4 lessons; Intermediate–Advanced; 4.5 estimated hours.
17. **Security, Privacy and Threat Modeling** — 4 lessons; Intermediate; 4.5 estimated hours.
18. **Observability and Production Operations** — 4 lessons; Intermediate–Advanced; 4.5 estimated hours.
19. **Advanced System Design Patterns and Cost Control** — 4 lessons; Advanced; 4.5 estimated hours.
20. **Designing Foundational Backend Systems** — 4 lessons; Intermediate; 5 estimated hours.
21. **Designing High-Scale Product Systems** — 4 lessons; Advanced; 5.5 estimated hours.
22. **Architecture Review, System Design Interviews and Capstone** — 4 lessons; Advanced; 6 estimated hours.

## Quality controls authored

- Chapter plans contain overview, rationale, prerequisites, objectives, lesson index, project, assessment and visual index.
- Lesson specifications contain summary, objectives, topic coverage, teaching sequence, worked example, activity, misconceptions, knowledge checks and outcome.
- Each lesson has a dedicated SVG referenced by the lesson and chapter index.
- Chapter 1's four diagrams were refreshed to show its actual teaching concepts: system boundary, responsibility ownership, C4 levels of zoom and quality attributes.
- Four Chapter 1 lesson manuscripts now include verified further-reading links to primary architecture, software-quality and reliability references.
- 84 remaining lesson specifications use `status: planned`; four Chapter 1 manuscripts use `status: in-progress` and `published: false`.
- README specifies future content and visual standards.
- Legacy crosswalk maps original source lessons to the expanded structure.

## Validation summary generated

- Chapters: 22.
- Lesson specifications: 88.
- SVG assets: 88.
- IDs: sequential `SYSTEM-DESIGN-CHnn-Lnn`.
- New assets are referenced from matching lesson files and chapter asset tables.
- Existing seed, JSON, live website payload and unrelated courses remain unchanged.

## Manual repository validation still required

1. Run repository Markdown/frontmatter validators and build/type checks.
2. Parse all SVGs with an XML parser and render representative files at desktop/mobile widths.
3. Verify relative Markdown links, image paths, IDs and chapter/lesson counts.
4. Review technical diagrams/specifications for correctness and legibility.
5. Verify importer and course-page behavior in preview before seeding.
6. Publish expanded content only in a separate reviewed integration after complete manuscripts exist.

## Remaining work

This branch now contains four Chapter 1 learner-facing manuscripts in progress; the other 84 lesson files remain specifications. It does not publish the expanded edition or modify the live deployment seed. The latest Chapter 1 commit had no GitHub Actions workflow runs or status checks returned.


## Chapter 1 manuscript production update

- Four full learner-facing manuscripts have now been authored under `chapters/01-foundations-of-system-design/lessons/`.
- The four lesson frontmatter statuses are `in-progress`; all remain unpublished.
- Each learner-facing manuscript embeds its dedicated SVG with descriptive alt text and a figure caption.
- The chapter overview status is `in-progress`.
- Existing SVG assets are linked from the corresponding manuscript.
- `docs/SYSTEM_DESIGN_PROGRESS.md` records the chapter frontier and outstanding QA.

The drafts include detailed definitions, beginner-focused explanations, worked examples, practical activities, answer guidance, misconceptions and terminology. They still require subject-matter review, XML/render validation, repository checks and preview integration. No deployment seed was changed.


## Chapter 1 source and visual checks

- The four lesson manuscripts contain 13,146 words in total (3,703; 3,123; 2,858; and 3,462 words respectively) and each includes objectives, detailed explanations, examples, practical work, knowledge checks, answer guidance and terminology.
- Official further-reading links were added: the C4 model documentation, ISO/IEC 25010:2023 and the Google SRE introduction.
- All four Chapter 1 SVGs were refreshed with lesson-specific labels and descriptions. Source inspection confirms a responsive `viewBox`, accessible `title` and `desc`, a closing SVG element and no script element.
- The four lesson files remain `in-progress` and `published: false`. The chapter overview and progress tracker also remain `in-progress`.
- Full XML parsing, browser rendering, subject-matter review, repository-native checks and preview integration remain outstanding.
