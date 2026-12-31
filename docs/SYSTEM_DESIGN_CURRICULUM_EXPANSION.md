# System Design Curriculum Expansion — Implementation and Visual Audit

**Repository:** `AshfaqAIML/CodeMastery`  
**Branch:** `curriculum/system-design-22-chapters`  
**Scope:** System Design only, by explicit user-approved exception.

## Preservation

The existing live edition contained one published chapter and 18 lesson manuscripts. The original chapter plan and 18 source manuscripts are preserved under `courses/backend-systems/system-design/legacy/`. The deployment seed and course JSON under `content/backend-systems/system-design/` are not modified. This is a curriculum-specification and manuscript-writing update, not a live-site publication.

## Revised curriculum

- Expanded chapters: **22**.
- Planned lesson specifications: **88** (four per chapter).
- Original SVG assets: **88** (one per lesson).
- Original published manuscripts preserved: **18**.
- New learner-facing manuscripts drafted: **12** (Chapters 1–3).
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
- Each lesson has a dedicated SVG referenced by its lesson and chapter asset table.
- Chapter 1's four diagrams show system boundary, responsibility ownership, C4 levels of zoom and quality attributes.
- Chapter 2's four diagrams show request journey, DNS and transport, HTTP/TLS message contract, and latency decomposition.
- Chapter 3's four diagrams show stakeholder discovery, workflow state transitions, service objective differences and assumption-to-validation traceability.
- Chapter 1 manuscripts contain links to the C4 model, ISO/IEC 25010:2023 and Google SRE references.
- Chapter 2 manuscripts contain references to IETF specifications for URI syntax, DNS, TCP, HTTP semantics and versions, TLS and QUIC, plus the IANA port registry.
- Chapter 3 manuscripts contain references to product requirements, Google SRE service objectives, current Google Cloud workload reliability guidance, recovery testing guidance and the NIST Privacy Framework.
- Twelve learner-facing manuscripts use `status: in-progress` and `published: false`; the other 76 lessons remain specifications.
- README specifies future content and visual standards.
- Legacy crosswalk maps original source lessons to the expanded structure.

## Chapter 3 manuscript production

Four learner-facing drafts have been authored under `chapters/03-product-discovery-requirements-and-workload-modeling/lessons/`:

1. **Frame the Problem and Identify Stakeholders** — stakeholder/actor distinction, evidence-based problem statements, outcome and guardrail measures, journeys, use cases, system boundaries and dependencies.
2. **Functional Requirements, Workflows and Business Rules** — observable requirements, use cases, workflow, states and transitions, business invariants, Given/When/Then acceptance criteria and final-seat concurrency.
3. **Non-Functional Requirements and Service Objectives** — measurable NFRs, latency and availability, SLI/SLO/SLA, workload profiles, privacy and retention, RTO and RPO.
4. **Assumptions, Scope, Priorities and Requirement Validation** — facts versus assumptions, risk register, MVP, MoSCoW prioritisation, constraints, dependencies, validation and traceability.

Each manuscript includes learning objectives, detailed explanations, worked examples, practical work, misconceptions, knowledge checks with answer guidance, expected competency, a glossary and further reading. Each embeds its matching dedicated SVG.

## Manual repository validation still required

1. Parse all four Chapter 3 SVGs as XML and render representative files at desktop and mobile widths.
2. Run repository Markdown/frontmatter validators, build/type checks and tests.
3. Verify relative Markdown links, image paths, IDs, chapter and lesson counts.
4. Review technical diagrams, requirements examples and targets for correctness and legibility.
5. Verify importer and course-page behavior in preview before seeding.
6. Publish expanded content only in a separate reviewed integration after complete manuscripts exist.

## Publication boundary

The live seed, course JSON and the original 18-lesson live edition remain unchanged. New manuscripts are drafts only. No automatic deployment or publication is claimed.
