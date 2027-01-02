# System Design — Chapter Production Progress

> Working branch: `review/system-design-ch22-lesson-04` (based on `main`)  
> Curriculum baseline: 22 chapters · 88 lesson specifications · 88 SVG assets  
> Publication state: no expanded chapters have been published.  
> Manuscript count: **88 of 88 drafted** (Chapters 1–21 complete in draft; Chapter 22, Lessons 22.1–22.4); **0 lesson specifications remain**.  
> SVG inventory: 88 planned; four dedicated Chapter 20 SVGs and the matching Chapter 21.1, 21.2, 21.3, 21.4 and Chapter 22.1–22.4 SVGs are referenced by the current drafts.

## Current frontier

**Chapter 22 — Architecture Review, System Design Interviews and Capstone**

- Status: in-progress
- [x] Lesson 1 — A Repeatable System Design Interview and Discovery Method — learner-facing manuscript drafted
- [x] Lesson 2 — Architecture Review, Risks and Decision Documentation — learner-facing manuscript drafted
- [x] Lesson 3 — Capstone: Design a Complete Multi-Tenant Product — learner-facing manuscript drafted
- [x] Lesson 4 — Final Assessment, Portfolio Presentation and Professional Readiness — learner-facing manuscript drafted
- [x] Existing dedicated Chapter 22.1, 22.2, 22.3 and 22.4 SVGs revised and referenced by the lesson manuscripts
- [x] First-pass technical/editorial review and numerical cross-check of Lesson 22.1; official references checked and AWS review-process URL refreshed (2027-01-02).
- [ ] Independent subject-matter review of Lessons 22.1–22.4, exhaustive course-wide link validation, repository build/tests and preview integration remain outstanding.
- [x] Chapter 22.1 SVG XML parsing and rendered desktop/mobile inspection completed; revised mobile layout no longer clips labels.
- [x] Chapter 22.2 SVG XML parsing and rendered desktop/mobile inspection completed; two-column flow fits at 375px without clipped labels.
- [x] Chapter 22.3 SVG XML parsing and rendered desktop/mobile inspection completed; 2-column layout is legible at 375px without clipping.
- [x] Chapter 22.4 SVG XML parsing and rendered desktop/mobile inspection completed; six-stage vertical flow and quality-gate cards fit at 375px without clipping.
- [x] Chapter 22.3 frontmatter, lesson structure, balanced code fences and single matching local SVG reference checked; all seven unique further-reading URLs opened.
- [x] Chapter 22.4 frontmatter, timing, lesson structure, weighted totals and single matching local SVG reference checked; all five further-reading URLs opened.
- [ ] Exhaustive course-wide Markdown/frontmatter/link validation and repository checks
- [ ] Preview integration and chapter review
- [ ] Mark Chapter 22 completed only after all four lessons and validation; publish only after live-site verification


**Chapter 22.1 first-pass review — 2027-01-02**

- Re-read the complete 8,531-word learner manuscript and checked the 45-minute stage allocation, worked example, changed-constraint exercise, assessment and references.
- Cross-checked the workload arithmetic: 10 million creates/month ≈ 3.86 creates/second; 100 million redirects/day ≈ 1,157 redirects/second; a 10× peak ≈ 11,574 redirects/second; 300 bytes × 10 million records ≈ 3 GB of raw payload/month before indexes, row overhead, replicas and backups.
- Confirmed the zero-RPO discussion is conditional on synchronous durable commitment across the failure domains required by the stated disaster scenario; it also identifies the availability cost when the required quorum cannot be reached.
- Checked the C4, AWS Well-Architected, Google Cloud ADR, Google SRE SLO and RFC 9110 reference pages. Replaced the AWS review-process `latest` URL with the official versioned documentation page.
- This is a first-pass review only. Independent SME review, complete SVG XML parsing/rendering, exhaustive Markdown-link checks, repository build/tests and preview integration are not claimed.





**Chapter 22.4 first-pass technical/editorial and assessment review — 2027-01-02**

- Re-read the 7,775-word learner manuscript; confirmed lesson ID SYSTEM-DESIGN-CH22-L04, course/chapter metadata, order 4 and unpublished/in-progress status.
- Fixed assessment timing inconsistency: stage durations sum to 160 minutes (15 + 75 + 25 + 25 + 20). Frontmatter now states 160 minutes; prose says 2 hours 40 minutes and the schedule includes a total row.
- Cross-checked ticketing calculations: 250,000 visitors / 600 s ≈416.7/s; 5× peak ≈2,083/s. 50,000 purchase attempts / 600 s ≈83.3/s; 5× peak ≈416.7/s. Waiting-room polling is ≈16,667 requests/s at 15-second intervals and 50,000/s at 5-second intervals. Little's Law gives 7,200 concurrent sessions at 80 admissions/s and 90 seconds average duration. The worked portfolio opening was updated to use the same rounded peak calculation.
- Verified the weighted rubric sums to 100 points and the practical evaluation rubric sums to 100%; critical invariant, payment ambiguity, split-brain/failover, security and truthful-evidence gates are explicitly non-compensable.
- Reviewed the assessment's ticket reservation atomicity, unknown payment state, stable idempotency identity, webhook reconciliation, hold-expiry safety, RPO/RTO, writer fencing, cost-reduction constraints, and truthful portfolio evidence levels.
- Verified five unique Further Study URLs: C4 model introduction, Google SRE SLO chapter, Google Cloud ADR overview, AWS Operational Excellence and AWS Well-Architected Framework overview. Official pages opened successfully.
- Markdown structure: frontmatter present; no fenced code blocks to balance; exactly one relative SVG reference resolves to the matching Chapter 22.4 asset.
- Chapter 22.4 SVG blob 480c518d4ac356e8763cf3a0333d466d5b41558f parsed successfully (78 elements; correct SVG namespace/viewBox; title and description present; no scripts or duplicate IDs). Desktop 760px and mobile 375px renders inspected; a long revision caption was shortened and centered after initial overflow, and final renders pass.
- Independent subject-matter review, exhaustive course-wide Markdown/link checks, repository build/tests and preview integration remain outstanding. No website integration or live deployment was performed.

**Chapter 22.3 first-pass technical/editorial review — 2027-01-02**

- Re-read the 8,291-word learner manuscript; front matter remains SYSTEM-DESIGN-CH22-L03, in-progress and unpublished.
- Checked the user/tenant/membership distinction, server-derived tenant context, pooled/schema/silo/hybrid isolation trade-offs, same-tenant composite foreign keys, API and resource ownership, file/cache/search/queue boundaries, lifecycle, noisy-neighbour fairness, tenant restore, SLO scope and ADR trade-offs.
- Cross-checked capacity arithmetic: 20,000 DAU × 100 requests/day = 2,000,000 requests/day ≈23.1 average requests/second; 8× peak ≈185 requests/second. At 85/15 read/write, the peak split is ≈157 reads/s and 28 writes/s. Little's Law gives ≈46 concurrent requests at 185/s and 250 ms. For 300,000 writes/day × 2,000 decimal bytes, payload is ≈0.6 GB/day or 219 GB/year before indexes/overhead/replicas/backups. The manuscript now labels 2 KB as decimal to make units explicit.
- RLS correction: added an explicit parameterised set_config('app.tenant_id', $1, true) example within a transaction; guarded both USING and WITH CHECK with NULLIF(current_setting('app.tenant_id', true), '')::uuid so missing and empty custom context do not cause a UUID cast error; clarified least privilege, bound SQL parameters, the RLS bypass roles and that a custom GUC is not an unforgeable identity credential or a substitute for SQL-injection prevention/authentication/authorisation.
- Observability correction: distinguished OpenTelemetry trace/baggage from security-authoritative tenant context; diagnostic context cannot grant access, and credentials/PII/raw tenant identifiers should not be propagated in baggage by default.
- Verified seven unique Further Reading URLs: AWS SaaS tenant isolation, AWS SaaS Lens tenant isolation, AWS data partitioning, PostgreSQL row security, OWASP Multi-Tenant Security, OpenTelemetry context propagation and Google SRE SLO guidance.
- Markdown structure: frontmatter present, one relative SVG reference to the matching Chapter 22.3 asset, code fences balanced.
- Chapter 22.3 SVG blob 8469e6c8d93d1af9fac7ddd20cc613e5a44b9cae parsed with XML; correct SVG namespace/viewBox; title and description present; 90 elements; no scripts or duplicate IDs. Revised desktop (760×1390) and mobile (375×686) renders were visually inspected; labels and arrows remain inside the layout and readable.
- Independent SME review, Chapter 22.4 SVG validation, exhaustive course-wide link checks, repository build/tests and preview integration remain outstanding. No site integration or live deployment was performed.

**Chapter 22.2 first-pass technical/editorial review — 2027-01-02**

- Re-read the 9,188-word manuscript; confirmed its front matter remains SYSTEM-DESIGN-CH22-L02, in-progress and unpublished.
- Reviewed the three-phase architecture-review workflow, six AWS Well-Architected dimensions plus explicit correctness and maintainability concerns, critical-journey dependency analysis, failure propagation, evidence-led findings, impact/likelihood scoring caveats, risk-register fields, ADR structure and validation planning.
- Technical review found the principal recommendations consistent: a shared database is not treated as inherently wrong; non-critical synchronous fan-out is separated from the order/payment correctness path; transactional outbox delivery is treated as at-least-once with idempotent consumers; tenant isolation is tested across API, data, cache and async paths.
- Clarified the fan-out latency example: the approximate 800 ms sum applies when four 200 ms calls are awaited sequentially; parallel fan-out has a different wall-clock profile but still couples checkout to awaited dependencies.
- The six unique Further Reading URLs (AWS review guide, AWS review process, AWS six-pillar definitions, Google Cloud ADRs, Google SRE postmortem guidance and SRE Workbook postmortem guidance) opened successfully.
- Markdown structure: front matter present; four tilde fence markers are balanced; exactly one relative image reference resolves to the dedicated Chapter 22.2 SVG.
- Chapter 22.2 SVG blob 891d63242eab044d48f26b0ed072b7236d14a20c parsed with an XML parser; correct namespace and viewBox; title and description present; no scripts or duplicate IDs. Revised desktop (760×1240) and mobile (375×612) renders were visually inspected; text fits within all cards.
- Independent SME review, complete checks of Chapter 22.3–22.4 SVGs, exhaustive course-wide Markdown/link validation, repository build/tests and preview integration remain outstanding. No website integration or live-site publication was performed.

**Chapter 22.1 follow-up validation — 2027-01-02**

- Read back the current lesson after the rounding clarification; metadata remains in-progress / published: false.
- Markdown structure: front matter present; 16 tilde fence markers are balanced; exactly one embedded image reference exists and resolves to the dedicated Chapter 22.1 SVG in the same chapter directory.
- Local diagram validation: SVG blob 20a622d909dbbca39bc5b4f9e723b0702724ba9e parsed successfully with an XML parser; 62 elements; correct SVG namespace and viewBox; title and description present; no script elements or duplicate IDs.
- Initial render inspection identified small/clipped labels at 375px. Remediation: replaced the single-row timeline with a two-column serpentine flow and wrapped long labels. The revised SVG passes XML parsing and desktop (760×970) and mobile (375×478) render inspections; all stage labels and supporting text remain inside their cards without clipping.
- Reference validation: the seven unique Further Reading URLs (Google SRE SLO book, SRE Workbook, RFC 9110, C4 model, AWS Well-Architected review process, AWS Well-Architected overview and Google Cloud ADR guidance) all opened successfully. The example.com and s.example URLs in request/response examples are illustrative payload values, not Further Reading links.
- Workload arithmetic: average redirect rate ≈1,157.4/s; rounded baseline peak ≈11,570/s; exact peak using unrounded average ≈11,574/s; tenfold changed peak ≈115,700–115,740/s depending on rounding. The manuscript now explains this rounding. Creation rate ≈3.86/s, redirect/create ratio ≈300:1, and raw payload ≈3 GB/month / 36 GB/year under the stated assumptions.
- CI/repository checks: no workflow runs or commit status checks were returned for the PR head; the repository tree exposes only an unrelated release-audit workflow. A full local build/test run and preview integration were not possible in this validation pass.
- Independent SME review, mobile diagram remediation, exhaustive course-wide link checks, repository build/tests and preview integration remain open. No deployment seed or live-site publication was changed.

**Chapter 21 — Designing High-Scale Product Systems**

- Status: in-progress — four learner-facing lesson drafts written; review and validation remain outstanding.
- [x] Lessons 21.1–21.4 drafted with matching dedicated SVG references.

**Chapter 15 editorial remediation details**

- Rewrote all four learner-facing lessons while preserving lesson IDs, filenames and the four existing SVG asset paths.
- Chapter 15.1 — DNS Routing, Anycast and Content Delivery Networks: expanded to approximately 3,057 words. Adds resolver/authoritative behavior, TTL and failover limits, DNS steering, BGP/Anycast caveats, CDN hit/miss, cache-key privacy, origin shield, a 90% hit-ratio calculation and multi-identity testing.
- Chapter 15.2 — L4/L7 Load Balancers, Reverse Proxies and API Gateways: expanded to approximately 2,737 words. Adds transport/application routing comparison, upstream health/readiness/draining, gateway ownership, TLS legs, trusted forwarding headers, idempotency/retry boundaries and an ingress design exercise.
- Chapter 15.3 — Private Networks, Firewalls, Subnets and NAT: expanded to approximately 2,735 words. Adds VPC/subnet/route concepts, public/private/isolated tiers, stateful versus stateless policy (with AWS-specific caveat), least-privilege access matrix, NAT/private endpoint egress, IPv6 caveat and a connection troubleshooting sequence.
- Chapter 15.4 — Global Routing, WAF, Service Mesh and Network Security: expanded to approximately 2,996 words. Adds active-active/active-passive trade-offs, safe regional failover and fencing, WAF/DDoS limits, service-mesh data/control planes, mTLS versus authorization, residency mapping and failure analysis.
- Replaced generic figure labels with walkthroughs of the actual matching SVG roles/connectors. Existing SVG assets are retained; no SVG source was changed in this remediation.

**Chapter 16 editorial remediation details**

- Replaced generic summaries, generic prerequisites and generic learning objectives across lessons 16.1–16.4 with lesson-specific framing, dependency knowledge and observable outcomes. Technical bodies and existing SVG assets were retained.
**Chapter 22.4 production details**

- One complete learner-facing final assessment and professional-readiness manuscript drafted. It covers observable competencies, a four-level rubric, consistent assessment conditions, an approximately three-hour independent exercise/panel/revision sequence, weighted scoring, non-compensable quality gates and evidence-based assessor feedback.
- Worked scenario: reserved-seat ticketing and flash sale with 12,000 saleable tickets, 250,000 visitors and up to 50,000 purchase attempts in ten minutes. Calculations show approximately 417 visitor arrivals/second on average, 2,085/second at a five-times burst, 83 purchase attempts/second average and approximately 415/second at the burst assumption. It separately estimates queue polling and checkout-session concurrency, and cautions that admission is not inventory reservation.
- Panel changes challenge atomic inventory correctness, payment timeout/unknown outcomes, regional RPO ≤1 minute / RTO ≤30 minutes and a 20% cost reduction without weakening critical guarantees.
- Portfolio guidance includes a repository structure, README content, evidence labels (designed/prototyped/simulated/tested/deployed/operated), diagram levels, reproducible calculations, ADR revisions, privacy/confidentiality and honest contribution claims.
- Adds revision and learning plans, assessment rubric and gates, peer-review protocol, knowledge checks with answer guidance, professional-readiness checklist and primary reference links.
- Existing Chapter 22.4 SVG redesigned as a six-stage path from clarify/design/present/defend/revise/publish, with correctness, security, recovery evidence and honest claims as quality gates; embedded once in the lesson.
- Validation performed: lesson read-back, frontmatter/ID/status, expected sections, one matching SVG reference, no placeholder markers, calculation cross-checks, overview/outline/ledger consistency, SVG source checks, XML parsing and rendered desktop preview inspection of the Chapter 22.4 asset.
- Technical/assessment review, full XML parsing and rendered inspection of the other Chapter 22 SVGs, complete relative-link validation, repository tests, preview integration and live-site verification remain outstanding. No deployment seed, website integration or live deployment was performed.
**Chapter 22.3 production details**

- One complete learner-facing capstone manuscript drafted. It covers product scope, measurable requirements and invariants; user identity, tenant and membership separation; trusted tenant context; pooled, schema-per-tenant, database-per-tenant and hybrid isolation; layered controls across application, relational data, cache, object storage, search, queues and support operations.
- Worked scenario: multi-tenant collaboration workspace with 2,000 assumed tenants, 80,000 provisioned members and 20,000 daily active members. Capacity reasoning estimates 2 million API requests/day, approximately 23.1 average requests/second and approximately 185 requests/second at an illustrative 8× peak factor; includes read/write split, storage estimate, concurrency and noisy-neighbour caveats.
- Data model uses tenant-aware composite primary/foreign keys, same-tenant relationship constraints and a PostgreSQL RLS example with explicit caveats about table ownership, bypass roles, transaction-local context and runtime-role testing.
- Covers API contracts, membership and resource authorisation, idempotency, optimistic concurrency, modular-monolith boundaries, read/write flows, transactional outbox, notifications, invitation, file access and tenant export.
- Includes failure table and threat model for IDOR, role escalation, cache/file/search/queue leakage, support access, tenant lifecycle, suspension, export, deletion, recovery, SLOs, observability and cost drivers.
- Two worked ADRs: pooled tenant-scoped relational storage for the first release, and modular application boundaries with separately operated workers where justified.
- Existing Chapter 22.3 SVG redesigned to show verified identity/membership and tenant context, scoped application/domain modules, relational data and policies, private object storage, tenant-aware cache/search, outbox/broker/workers and cross-cutting controls; embedded once in the manuscript.
- Validation performed: manuscript read-back and structural checks, frontmatter and required section checks, one matching SVG reference, balanced Markdown fences, no placeholder markers, outline/overview/ledger consistency and SVG source structure/labels.
- Technical review, full SVG XML parsing and rendered desktop/mobile inspection, complete relative-link checks, repository build/tests, preview integration and live-site verification remain outstanding. No website integration, seed generation or deployment was performed.
**Chapter 22.2 production details**

- One 9,188-word learner-facing manuscript drafted. It covers review scope and preparation; critical user journeys and invariants; correctness, scale/performance, reliability/recovery, security/privacy, operations/observability, cost and evolution; dependency graphs and cascading failures; shared-resource coupling; evidence-backed findings; severity, likelihood and prioritisation; risk registers and accepted-risk ownership; alternatives; ADR structure; validation plans; review communication; practical assessment and answer guidance.
- Worked marketplace scenario analyses shared database write ownership, synchronous checkout fan-out to search/recommendations/notifications/email, weak observability, retry/idempotency evidence, recovery readiness and tenant isolation. It explicitly distinguishes confirmed findings from questions that require code/configuration/test evidence and avoids declaring a shared database inherently wrong.
- Existing dedicated Chapter 22.2 SVG redesigned to show six review dimensions feeding evidence-based findings, prioritised risks, ADRs, risk ownership, actions and validation; embedded once in the lesson: `chapters/22-architecture-review-interviews-and-capstone/assets/svg/02-architecture-review-risks-and-decision-documentation.svg`.
- Primary references include the AWS Well-Architected review phases and review-process guidance, its six pillars, Google Cloud ADR guidance and Google SRE postmortem practices. These are used as guidance, not treated as a mandatory vendor-neutral checklist.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

**Chapter 22.1 production details**

- One 8,531-word learner-facing manuscript drafted, including the matching seven-stage SVG reference and walkthrough. It covers the 45-minute time-boxed method; discovery questions and scope control; functional and quality requirements; workload and storage estimates; API contracts and data invariants; C4-style context/container views and request paths; risk-led deep-dive selection; cache hot-key analysis; clear recommendation/alternative/downside/mitigation/validation communication; final synthesis; common failure patterns; timed practical exercise; self-scoring rubric; answer guidance; glossary and references.
- Worked baseline assumes 10 million new links/month, 100 million redirects/day and a 10× peak factor: about 3.86 creates/second average, 1,157 redirects/second average and 11,570 redirects/second at the assumed peak. The changed traffic scenario raises redirects to 1 billion/day, about 11,574/second average and approximately 115,740/second at 10× peak.
- A second change raises durability from surviving a node/zone failure to RPO 0 after primary-region loss. The lesson compares asynchronous replication, synchronous zone replication, cross-region quorum/consensus and partitioned regional ownership, including latency and availability consequences.
- Existing dedicated SVG revised to show all seven timed stages from clarification through summary and referenced once: `chapters/22-architecture-review-interviews-and-capstone/assets/svg/01-a-repeatable-system-design-interview-and-discovery-method.svg`.
- Primary references include the C4 model, AWS Well-Architected review/trade-off guidance, Google Cloud ADR guidance, Google SRE SLO guidance and RFC 9110 redirect semantics.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

**Chapter 21.4 production details**

- One 10,412-word learner-facing manuscript drafted, including the corrected workflow SVG reference and outcome explanation. It covers the inventory invariant; queue/admission policies and scoped tokens; quantity-based conditional updates; seat-level claims; constraints and hot-row trade-offs; reservation states and bounded expiry; idempotency for purchase and provider operations; transactional outbox; payment authorisation/capture options; webhook verification and deduplication; unknown payment outcomes; reconciliation; late-success compensation; security; observability; runbooks; worked concurrency scenario; practical assignment and answer guidance.
- Worked workload assumptions: 4,000 tickets, 200,000 visitors, 50:1 visitor-to-ticket competition, a provisional 75 admission sessions/second and a six-minute hold. At 75 sessions/second, the theoretical admission ceiling is 4,500 sessions/minute and 4,000 successful single-ticket holds would take about 53.3 seconds if every admitted session secured one ticket. These are illustrative calculations; production thresholds require end-to-end load testing.
- Existing dedicated SVG asset referenced once: `chapters/21-designing-high-scale-product-systems/assets/svg/04-design-flash-sales-ticketing-and-inventory-reservation.svg`.
- References include PostgreSQL 19 UPDATE and SELECT locking documentation, Cloudflare Waiting Room, Stripe idempotency and post-payment event guidance, and Amazon SQS FIFO documentation.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

**Chapter 21.3 production details**

- One learner-facing manuscript drafted. It covers direct-to-object-storage upload, multipart/resumable transfers, validation and quarantine, transactional outbox, idempotent transcode jobs, rendition ladders, codecs, keyframe alignment, HLS/DASH packaging, ABR playback, object storage/CDN caching and private-media authorization.
- Search coverage includes canonical catalogue ownership, outbox/queue ingestion, source-version protection, near-real-time refresh, tombstones, index aliases, prefix matching, edge n-grams, search-as-you-type, completion suggesters, relevance ranking, UI debounce and privacy-safe filtering.
- Worked capacity example assumes 50,000 four-minute uploads/day and 10.6 Mb/s summed rendition bitrate, estimating about 318 MB per video and 15.9 TB/day of video renditions. A separate delivery estimate assumes 500,000 concurrent viewers at 2 Mb/s and a 95% byte hit ratio, producing about 1 Tb/s viewer egress and 50 Gb/s origin egress. These are illustrative assumptions, not benchmarks or capacity guarantees.
- Search workload example assumes 8 million catalogue records and 30,000 autocomplete requests/second, returning up to eight suggestions; query capacity and ranking still require representative load tests.
- Existing dedicated SVG asset referenced: `chapters/21-designing-high-scale-product-systems/assets/svg/03-design-video-streaming-and-search-autocomplete.svg`.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

**Chapter 21.2 production details**

- One learner-facing manuscript drafted. It covers geospatial cells and neighboring-cell search; H3/geohash/S2/PostGIS/Redis index choices; adaptive location updates and freshness; out-of-order event protection; route ETA and candidate ranking; batch matching; time-limited offers; atomic ride and driver assignment; two distinct concurrency races; privacy; failure recovery; operational metrics; practical activity; answer-guided knowledge checks; assessment; glossary and references.
- The workload exercise assumes 30,000 active drivers and a four-second average update interval, yielding 7,500 location updates/second; a 2.5× peak multiplier gives 18,750/second. These are illustrative design assumptions, not measured traffic or a performance guarantee.
- Existing dedicated SVG asset referenced: `chapters/21-designing-high-scale-product-systems/assets/svg/02-design-ride-booking-and-location-aware-dispatch.svg`.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

**Chapter 21.1 production details**

- One learner-facing manuscript drafted. It covers follow graph and candidate generation; fan-out-on-write, fan-out-on-read and hybrid strategies; celebrity hotspots; ranking and freshness; cursor pagination; cache invalidation; end-to-end APIs/data ownership; operational failure handling; privacy; worked capacity estimate; practical activity; answer-guided knowledge checks; assessment; glossary and references.
- The ten-million-follower example assumes four posts/day and an illustrative ten-minute distribution window: up to 40 million derived feed-entry attempts/day, or about 66.7k attempts/second during that window. This is a workload illustration, not a benchmark or sizing guarantee.
- Existing dedicated SVG asset referenced: `chapters/21-designing-high-scale-product-systems/assets/svg/01-design-a-social-feed-and-recommendation-path.svg`.
- Technical review, full SVG XML/render validation, relative-link validation, repository checks and preview integration remain outstanding.
- No website integration, database seed or deployment was performed.

## Previous chapters

**Chapter 20 — Designing Foundational Backend Systems**
- Status: in-progress; four learner-facing manuscripts drafted and four dedicated SVGs referenced. Subject-matter review, SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 19 — Advanced System Design Patterns and Cost Control**
- Status: in-progress; four learner-facing manuscripts drafted and four dedicated SVGs referenced. Review and integration remain outstanding.

**Chapter 18 — Observability and Production Operations**
- Status: in-progress; four learner-facing manuscripts drafted and four dedicated SVGs referenced. Review and integration remain outstanding.

**Chapter 17 — Security, Privacy and Threat Modeling**
- Status: in-progress; four learner-facing manuscripts drafted and four dedicated SVGs referenced. Review and integration remain outstanding.

**Chapter 1 — Foundations of System Design and Systems Thinking**
- Status: in-progress; four learner-facing drafts (13,146 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 2 — The Web Request Lifecycle and Network Foundations**
- Status: in-progress; four learner-facing drafts (12,379 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 3 — Product Discovery, Requirements and Workload Modeling**
- Status: in-progress; four learner-facing drafts (10,988 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 4 — Capacity Estimation and Performance Models**
- Status: in-progress; four learner-facing drafts (9,795 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 5 — API Contracts and Interface Design**
- Status: in-progress; four learner-facing drafts (6,924 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 6 — Data Modeling and Storage Architecture**
- Status: in-progress; four learner-facing drafts (8,160 words total). Four dedicated SVGs revised and embedded. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 7 — Database Internals and Query Performance**
- Status: in-progress; four learner-facing drafts (8,541 words total). Four dedicated SVGs embedded in matching lessons. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 8 — Database Scaling, Replication and Partitioning**
- Status: in-progress; four learner-facing drafts (8,348 words total). Four dedicated SVGs embedded in matching lessons. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 9 — Caching and Content Delivery**
- Status: in-progress; four learner-facing drafts (8,970 words total). Four dedicated SVGs embedded in matching lessons. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 10 — Traffic Management and Load Balancing**
- Status: in-progress; four learner-facing drafts (7,744 words total). Four dedicated SVGs embedded in matching lessons. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 11 — Asynchronous Messaging and Event-Driven Design**
- Status: in-progress; four learner-facing drafts (6,628 words total). Four dedicated topic-specific SVGs referenced in matching lessons. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

**Chapter 12 — Distributed Systems Fundamentals**
- Status: in-progress; four learner-facing drafts (9,199 words total). Four dedicated topic-specific SVGs referenced in matching lesson manuscripts. Subject-matter review, full SVG XML/render validation, repository checks and preview integration remain outstanding.

## Remaining chapters

All 88 lesson manuscripts across Chapters 1–22 have been drafted. Chapter 21 has four learner-facing drafts and Chapter 22 has four learner-facing drafts awaiting review and validation. Produce one complete chapter per generation cycle unless the user requests a narrower lesson continuation. Do not skip, merge or silently renumber lesson specifications.

## Status rules

- `planned`: specification exists; learner manuscript has not been authored.
- `in-progress`: manuscript authoring is underway or the authored content is awaiting review.
- `review`: a complete manuscript and assets are ready for subject/technical review.
- `completed`: content, links, examples and assets pass the agreed review and validation.
- `published`: content has been integrated and verified on the live website.

A written file is not automatically a completed or published lesson. Preserve the original live 18-lesson edition under `legacy/` and do not edit the generated deployment seed during manuscript production.

## Repository Quality Audit — 1 January 2027

- [x] Confirmed the 22 chapter directories, 88 lesson Markdown files and 88 dedicated SVG assets exist on the working branch.
- [x] Checked lesson frontmatter/ID patterns, course ID, in-progress status, published: false, one SVG image reference per lesson, knowledge-check/assessment section and further-reading/references section across all 88 lesson files.
- [x] Ran static SVG source checks across all 88 assets: SVG root/namespace, viewBox, title, desc, closing root element, no script elements, no external HTTP(S) references and no duplicate source IDs.
- [x] Documented the full findings in docs/SYSTEM_DESIGN_QUALITY_AUDIT.md.
- [x] Rewrite Chapter 15.1–15.4 to remove generic summary/prerequisite/objective/figure-walkthrough template residue and deepen the learner-facing teaching.
- [x] Replace generic lesson summaries, prerequisites and learning objectives in Chapter 16.1–16.4 with lesson-specific framing.
- [ ] Perform exhaustive relative-link and external-reference validation.
- [ ] XML-parse all 88 SVGs and complete rendered desktop/mobile inspection; only Chapter 22.4 has previously passed XML parsing and a rendered desktop preview.
- [ ] Run repository lint, test, build and appropriate E2E checks in a provisioned local checkout or CI environment.
- [ ] Refresh the branch against main, resolve/inspect any conflicts, then complete course-preview and live-site verification.

**Audit findings and remediation:** Chapter 15.1–15.4 have been rewritten to approximately 2,735–3,057 words each, with topic-specific summaries, prerequisites, objectives, decision paths, worked examples/calculations, failure analysis, acceptance criteria and figure walkthroughs. Chapter 16.1–16.4 summaries, prerequisites and learning objectives have been made lesson-specific. Read-back checks confirmed the eight revised lessons retain their IDs/status, each references its matching SVG once, and the four Chapter 15 template phrases are absent. Subject-matter review remains outstanding.

**Inventory note:** 88/88 means manuscripts have been drafted, not that the course is reviewed, technically validated or published. The Chapter 15/16 editorial remediation does not promote any lesson status. All expanded lessons remain unpublished and in-progress until the outstanding review and validation gates pass.

**Initial audit snapshot:** PR #96 was open, draft and reported mergeable; the branch was 13 commits ahead and 16 behind main. **Latest recheck after Chapter 15/16 remediation and report updates:** PR #96 remains open, draft and reported mergeable; the branch is 33 commits ahead and 16 behind main. Refresh against main and recheck conflicts before merge.
