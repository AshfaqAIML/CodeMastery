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
- New learner-facing manuscripts drafted: **8** (Chapters 1 and 2).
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
- Chapter 1's four diagrams were refreshed to show system boundary, responsibility ownership, C4 levels of zoom and quality attributes.
- Chapter 2's four diagrams were refreshed to show the complete request journey, DNS resolution and transport, HTTP/TLS message contract, and latency decomposition.
- Chapter 1 manuscripts contain links to the C4 model, ISO/IEC 25010:2023 and Google SRE references.
- Chapter 2 manuscripts contain references to IETF RFCs for URI syntax, DNS, TCP, HTTP semantics and versions, TLS, QUIC and the IANA port registry.
- Eight learner-facing manuscripts now use `status: in-progress` and `published: false`; the other 80 lessons remain specifications.
- README specifies future content and visual standards.
- Legacy crosswalk maps original source lessons to the expanded structure.

## Chapter 2 manuscript production

Four complete learner-facing drafts have been authored under `chapters/02-web-request-lifecycle-and-network-foundations/lessons/`:

1. **The End-to-End Request Lifecycle** — URL parsing, DNS, transport/TLS, edge routing, reverse proxies, application processing, response path and cache layers.
2. **DNS, Addressing, Ports and Transport** — resolver hierarchy, record types and TTL, IP addressing, routing, ports, sockets, TCP handshake and retransmission, UDP and QUIC.
3. **HTTP, HTTPS and the Request/Response Contract** — methods, paths, query strings, headers, bodies, status codes, TLS certificates, trust boundaries and HTTP/1.1, HTTP/2 and HTTP/3.
4. **Latency, Connections and Network Failure** — latency decomposition, RTT, bandwidth, throughput, TTFB, percentiles, connection reuse, serial/parallel calls, deadlines, timeouts and safe retries.

Each manuscript contains learning objectives, detailed beginner explanations, worked examples, a practical activity, common misconceptions, knowledge checks with answer guidance, expected competency, a glossary and further reading. Each embeds its matching dedicated SVG.

## Manual repository validation still required

1. Parse all four Chapter 2 SVGs as XML and render representative files at desktop and mobile widths.
2. Run repository Markdown/frontmatter validators, build/type checks and tests.
3. Verify relative Markdown links, image paths, IDs, chapter and lesson counts.
4. Review technical diagrams, protocols and examples for correctness and legibility.
5. Verify importer and course-page behavior in preview before seeding.
6. Publish expanded content only in a separate reviewed integration after complete manuscripts exist.

## Publication boundary

The live seed, course JSON and the original 18-lesson live edition remain unchanged. New manuscripts are drafts only. No automatic deployment or publication is claimed.
