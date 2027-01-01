# System Design Curriculum Expansion — Implementation and Visual Audit

**Repository:** `AshfaqAIML/CodeMastery`  
**Branch:** `curriculum/system-design-22-chapters`  
**Scope:** System Design only, by explicit user-approved exception.  
**Last updated:** 1 January 2027 — all 88 lesson drafts now exist; Chapter 15/16 editorial remediation and repository quality audit recorded.

## Preservation

The existing live edition contained one published chapter and 18 lesson manuscripts. The original chapter plan and 18 source manuscripts are preserved under `courses/backend-systems/system-design/legacy/`. The deployment seed and course JSON under `content/backend-systems/system-design/` are not modified. This is a curriculum-specification and manuscript-writing update, not a live-site publication.

## Revised curriculum

- Expanded chapters: **22**.
- Planned lesson specifications: **88** (four per chapter).
- Original SVG assets: **88** (one per lesson).
- Original published manuscripts preserved: **18**.
- New learner-facing manuscripts drafted: **88** (Chapters 1–22).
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

## Chapter 20 manuscript production

Four learner-facing drafts have been authored under `chapters/20-designing-foundational-backend-systems/lessons/`:

1. **Design a URL Shortener and Paste Service** — code generation, collisions, redirects, caching, ownership, expiry, abuse controls and asynchronous analytics.
2. **Design File Upload and Object Storage** — metadata separation, multipart/resumable uploads, scoped signed URLs, quarantine, scanning, preview and cleanup.
3. **Design Notifications and Webhook Delivery** — durable intent, channel preferences, transactional outbox, retries, delivery receipts, webhook signing and deduplication.
4. **Design Chat, Polling and Reservation Workflows** — durable messages, ephemeral presence, WebSocket reconnect, message ordering, unique votes and atomic reservation holds.

Four existing dedicated Chapter 20 SVGs are referenced by the matching manuscripts. The chapter overview, lesson statuses, progress ledger and curriculum implementation audit have been updated. Full SVG XML/render validation, subject-matter review, Markdown/link checks, repository tests and preview integration remain outstanding. Manuscripts remain unpublished.

## Chapter 22 manuscript production

Four learner-facing drafts have been authored under `chapters/22-architecture-review-interviews-and-capstone/lessons/`: 

1. **A Repeatable System Design Interview and Discovery Method** — 8,531 words; 45-minute design method, requirements, capacity, APIs/data, architecture, deep-dive selection and synthesis.
2. **Architecture Review, Risks and Decision Documentation** — 9,188 words; six review dimensions, evidence-backed findings, dependency/failure review, risk register, accepted risk, ADRs and validation.
3. **Capstone: Design a Complete Multi-Tenant Product** — 8,291 words; tenant identity/isolation, pooled/schema/silo/hybrid choices, capacity, data/API model, request paths, threat model, SLOs, lifecycle, cost and ADRs.
4. **Final Assessment, Portfolio Presentation and Professional Readiness** — 7,775 words; competency rubric, independent ticketing scenario, panel defence, consistency/payment/failover/cost challenges and truthful portfolio evidence.

Four matching Chapter 22 SVGs are referenced and walkthroughs are embedded in their lessons. All Chapter 22 manuscripts remain unpublished/in-progress; subject-matter review, full XML/render verification, link validation, repository checks and preview integration are outstanding.

## Chapter 21 manuscript production

Four learner-facing drafts have been authored under `chapters/21-designing-high-scale-product-systems/lessons/`: 

1. **Design a Social Feed and Recommendation Path** — follow graph, fan-out-on-write/read/hybrid, celebrity hotspots, feed ranking, freshness, cursor pagination and cache invalidation.
2. **Design Ride Booking and Location-Aware Dispatch** — geospatial indexing, location freshness, candidate matching, batch dispatch, offer expiry, atomic assignment and privacy.
3. **Design Video Streaming and Search Autocomplete** — resumable uploads, validation, transcoding, ABR renditions, HLS/DASH, CDN delivery, indexing and query suggestions.
4. **Design Flash Sales, Ticketing and Inventory Reservation** — admission control, atomic inventory, temporary holds, payment idempotency, unknown outcomes, reconciliation and compensation.

Four matching Chapter 21 SVGs are referenced. Manuscripts remain in-progress and unpublished; subject-matter review and the same repository/visual validation gates remain outstanding.
## Chapter 19 manuscript production

Four learner-facing drafts have been authored under `chapters/19-advanced-system-design-patterns-and-cost-control/lessons/`:

1. **Hotspots, Fan-Out and Traffic Amplification** — skew, hot keys/partitions, read/write fan-out, sharded counters and request amplification.
2. **Rate Limiting, Deduplication and Abuse Controls** — fixed/sliding windows, token/leaky buckets, tenant quotas, idempotency and replay.
3. **Multi-Region Architecture, Locality and Failover** — regional deployment, active-passive/active-active, replication, conflicts, residency, RPO/RTO and fencing.
4. **Cost, Efficiency and Architecture Decision Records** — compute, memory, storage, backup, egress, managed/self-managed TCO, unit cost and ADR revisit triggers.

Four existing dedicated Chapter 19 SVGs are referenced by the matching manuscripts. The chapter overview, lesson statuses, progress ledger and curriculum implementation audit have been updated. Full SVG XML/render validation, subject-matter review, Markdown/link checks, repository tests and preview integration remain outstanding. Manuscripts remain unpublished.

## Chapter 18 manuscript production

Four learner-facing drafts have been authored under `chapters/18-observability-and-production-operations/lessons/`:

1. **Logs, Metrics, Traces and Correlation** — structured logs, metric types and histograms, traces/spans, queue context propagation, cardinality and privacy-aware telemetry.
2. **SLI, SLO, SLA, Dashboards and Alert Design** — user-centred indicators, error budgets, burn rates, golden signals, RED/USE and actionable page/ticket policies.
3. **Load Testing, Profiling and Production Diagnosis** — load/stress/spike/soak profiles, saturation, tail latency, fan-out and hypothesis-driven diagnosis.
4. **Incidents, Runbooks, On-Call and Postmortems** — severity, incident roles, mitigation-first response, operational runbooks and blameless corrective actions.

Four existing dedicated Chapter 18 SVGs are referenced by the matching manuscripts. The chapter overview, lesson statuses, progress ledger and curriculum implementation audit have been updated. Full SVG XML/render validation, subject-matter review, Markdown/link checks, repository tests and preview integration remain outstanding. Manuscripts remain unpublished.

## Chapter 17 manuscript production

Four learner-facing drafts have been authored under `chapters/17-security-privacy-and-threat-modeling/lessons/`:

1. **Security Goals, Assets, Trust Boundaries and Threat Modeling** — CIA goals, assets, threat actors, trust boundaries, STRIDE and risk prioritisation.
2. **Authentication, Authorization, Sessions and Tokens** — authentication factors, session lifecycle, opaque tokens, JWTs, RBAC, ABAC and object-level authorization.
3. **Encryption, Secrets and Privacy by Design** — TLS, encryption at rest, password hashing, key management, secret rotation, minimisation and retention.
4. **API Abuse, Web Threats and Secure Service Communication** — injection, IDOR, XSS, CSRF, SSRF, workload identity and abuse controls.

Four existing dedicated Chapter 17 SVGs are referenced by the matching manuscripts. The chapter overview, lesson statuses, progress ledger and curriculum implementation audit have been updated. Full SVG XML/render validation, subject-matter review, Markdown/link checks, repository tests and preview integration remain outstanding. Manuscripts remain unpublished.

## Chapter 16 manuscript production

Four learner-facing drafts have been authored under `chapters/16-architecture-styles-and-service-boundaries/lessons/`:

1. **Monoliths, Modular Monoliths and Microservices** — deployment/module boundaries, autonomy, failure isolation, team topology and architecture choice.
2. **Bounded Contexts, Domain Boundaries and Data Ownership** — domain language, context maps, aggregates, ownership and cross-context data access.
3. **Inter-Service Communication and Contract Governance** — synchronous/asynchronous interaction, dependency latency, idempotency, event/API compatibility and contract evolution.
4. **Migration Patterns, Strangler Design and Team Topology** — routing seams, backfill, expand-contract, rollback, Conway's Law and incremental cutover.

Their summaries, prerequisites and learning objectives have been made lesson-specific. The four existing dedicated Chapter 16 SVGs remain referenced; technical bodies and visuals were retained. Full XML/render validation and subject-matter review remain outstanding. Manuscripts are in-progress and unpublished.

## Chapter 15 manuscript production

Four learner-facing drafts have been authored under `chapters/15-edge-networking-and-production-infrastructure/lessons/`:

1. **DNS Routing, Anycast and Content Delivery Networks** — DNS TTL and steering, Anycast, CDN edge/origin, cache keys, origin shield and private-content controls.
2. **L4/L7 Load Balancers, Reverse Proxies and API Gateways** — transport/application ingress, upstream pools, gateway policy, TLS termination and trusted forwarding headers.
3. **Private Networks, Firewalls, Subnets and NAT** — VPC/subnet segmentation, routes, security groups, ACLs, least-privilege flows and controlled egress.
4. **Global Routing, WAF, Service Mesh and Network Security** — regional failover, WAF/DDoS limits, east-west mesh, mTLS and data residency.

Each draft includes prerequisites, objectives, concept explanations, worked example, practical activity, misconceptions, answer-guided knowledge checks, assessment, glossary and further reading. Four existing dedicated Chapter 15 SVGs are referenced; full XML/render validation remains outstanding. Drafts remain in-progress and unpublished.

## Quality controls authored

- Chapter plans contain overview, rationale, prerequisites, objectives, lesson index, project, assessment and visual index.
- Lesson specifications contain summary, objectives, topic coverage, teaching sequence, worked example, activity, misconceptions, knowledge checks and outcome.
- Each lesson has a dedicated SVG referenced by its lesson and chapter asset table.
- Chapter 1's four diagrams show system boundary, responsibility ownership, C4 levels of zoom and quality attributes.
- Chapter 2's four diagrams show request journey, DNS and transport, HTTP/TLS message contract, and latency decomposition.
- Chapter 3's four diagrams show stakeholder discovery, workflow state transitions, service objective differences and assumption-to-validation traceability.
- Chapter 4's four diagrams show user-to-traffic conversion, Little's Law and queueing, separate storage and bandwidth paths, and a measured capacity/sensitivity comparison.
- Chapter 5's four diagrams show public API boundary layers, idempotent request replay, cursor pagination with contract evolution, and interaction styles with webhook/rate protection.
- Chapter 6's four diagrams show normalized domain relationships and join tables, storage-family selection by workload, concurrent final-ticket transaction outcomes, and expand-contract migration with derived-data lifecycle.
- Chapter 7's four diagrams show index-versus-scan access paths, concurrent inventory transaction conflict resolution, bounded database connection pools with N+1 reduction, and the evidence-led performance tuning loop.
- Chapter 8's four diagrams show evidence-led bottleneck diagnosis, primary/replica log propagation and freshness-aware routing, partition-versus-shard placement, and staged resharding with separate hot-key mitigation.
- Chapter 9's four diagrams show cache hit/miss with separate TTL and eviction lifecycles, browser/CDN/application/database cache placement with a privacy boundary, read/write cache-pattern flows and durability risks, and invalidation with coalesced refresh and origin protection.
- Chapter 10's four diagrams show a stateless application pool with shared session state, Layer 4/Layer 7 routing and health/affinity policy, reverse-proxy/gateway ingress with internal service discovery, and autoscaling feedback with bounded admission and graceful degradation.
- Chapter 11's four diagrams show asynchronous request handoff, topic and consumer-group fan-out, delivery/acknowledgement/retry/dead-letter states, and transactional outbox relay with saga workflow state.
- Chapter 12's four diagrams show partial network failure, replica consistency, causality/leader coordination and CAP/quorum trade-offs.
- Chapter 13's four diagrams show saga transaction boundaries and compensation, consistency histories and session guarantees, idempotency with lease/fencing protection, and CQRS with event-driven materialised projections.
- Chapter 14's four diagrams show multi-zone fault domains and shared dependencies, circuit-breaker states and bounded dependency calls, backup/PITR recovery timelines and RPO/RTO, and graceful degradation with protected critical paths.
- Chapter 1 manuscripts contain links to the C4 model, ISO/IEC 25010:2023 and Google SRE references.
- Chapter 2 manuscripts contain references to IETF specifications for URI syntax, DNS, TCP, HTTP semantics and versions, TLS and QUIC, plus the IANA port registry.
- Chapter 3 manuscripts contain references to product requirements, Google SRE service objectives, Google Cloud reliability guidance, recovery testing and NIST privacy material.
- Chapter 4 manuscripts contain references to Google SRE capacity planning, MIT OpenCourseWare queueing theory, AWS Well-Architected demand and load testing guidance, and Google Cloud performance optimization.
- All 88 learner-facing manuscripts now use `status: in-progress` and `published: false`; no expanded lesson is marked published.
- README specifies future content and visual standards.
- Legacy crosswalk maps original source lessons to the expanded structure.

## Chapter 4 manuscript production

Four learner-facing drafts have been authored under `chapters/04-capacity-estimation-and-performance-models/lessons/`:

1. **Traffic, Active Users and Requests per Second** — registered/active/concurrent users, behavior-to-request models, read/write mix, average and peak QPS, seasonality, retries and background jobs.
2. **Latency, Throughput, Concurrency and Little's Law** — response time and percentiles, arrival/completion rates, saturation, queueing, unit-consistent Little's Law calculations and in-flight requests.
3. **Storage, Bandwidth and Data-Growth Estimation** — record and object size, retention, daily/monthly/annual growth, metadata, indexes, replicas, backups, ingress, egress and bit/byte conversions.
4. **Capacity Models, Bottlenecks and Sensitivity Analysis** — measured safe capacity, utilisation, headroom, CPU/memory/I/O/connections, N+1, bottleneck analysis, sensitivity and load testing.

Each manuscript includes learning objectives, detailed explanations, worked calculations, practical activities, misconceptions, knowledge checks with answer guidance, expected competency, glossary and further reading. Each embeds its matching dedicated SVG.

## Chapter 5 manuscript production

Four learner-facing drafts have been authored under `chapters/05-api-contracts-and-interface-design/lessons/`:

1. **Resources, Endpoints and API Boundaries** — resource naming, collection/item operations, schemas, validation, authorization and OpenAPI contract-first design.
2. **HTTP Semantics, Idempotency and Error Design** — safe/idempotent semantics, status codes, RFC 9457 errors, idempotency keys, atomic reservation, replay and payment retry behavior.
3. **Pagination, Filtering, Versioning and Contract Evolution** — offset/cursor trade-offs, deterministic ordering, page limits, filters, compatibility and measured deprecation.
4. **API Styles, Webhooks and Traffic Protection** — REST/RPC/GraphQL/gRPC, SSE/WebSockets, signed webhooks, deduplication, quotas and rate limiting.

All four manuscripts contain prerequisites, objectives, worked examples, practical activities, misconceptions, knowledge checks with answer guidance, glossary, further reading and one matching embedded SVG. Word counts: 1699, 1743, 1699, 1783.

## Chapter 6 manuscript production

Four learner-facing drafts have been authored under `chapters/06-data-modeling-and-storage-architecture/lessons/`:

1. **Domain Entities, Relationships and Identifiers** — entities/value objects, stable identifiers, primary/foreign keys, cardinality, many-to-many join tables, normalization and ownership.
2. **Choose the Right Data Store for the Access Pattern** — relational/document, key-value/wide-column, graph/search, object and time-series storage, embedding/referencing and a marketplace storage-selection matrix.
3. **Data Integrity, Transactions and Invariants** — integrity constraints, ACID, transaction boundaries, rollback, lost updates, pessimistic/optimistic concurrency and final-ticket/bank-transfer examples.
4. **Schema Evolution, Ownership and Data Lifecycle** — expand-contract, compatibility, restartable backfill, source of truth, derived copies, retention, archive and deletion.

All four manuscripts include prerequisites, objectives, detailed explanations, worked examples, activities, misconceptions, answer-guided knowledge checks, glossaries, further reading and one matching embedded SVG. Draft word counts: 2039, 2282, 1937, 1902.

## Chapter 7 manuscript production

Four learner-facing drafts have been authored under `chapters/07-database-internals-and-query-performance/lessons/`:

1. **Indexes, Data Access Paths and Query Plans** — B-tree/hash concepts, selectivity, composite-index order, sequential/index/bitmap scans, planner estimates and EXPLAIN analysis.
2. **Transactions, Locks and Isolation Anomalies** — PostgreSQL MVCC, Read Committed, Repeatable Read, Serializable, row/predicate locking, deadlocks and safe transaction retries.
3. **Connection Pools, Query Patterns and Resource Saturation** — pool lifecycle, application and external poolers, N+1 and batch access, bounded pagination, connection budgets and CPU/I/O/connection saturation.
4. **Measure, Tune and Validate Database Performance** — slow-query evidence, pg_stat_statements, p95/p99, tenant skew, representative benchmarks, controlled tuning and regression checks.

All four manuscripts include prerequisites, objectives, detailed explanations, worked examples, activities, misconceptions, answer-guided knowledge checks, glossaries, further reading and one matching embedded SVG. Draft word counts: 2327, 2099, 2128, 1987. References include current PostgreSQL index, EXPLAIN, transaction isolation, locking, monitoring, pg_stat_statements and pgbench documentation plus PgBouncer configuration guidance.

## Chapter 8 manuscript production

Four learner-facing drafts have been authored under `chapters/08-database-scaling-replication-and-partitioning/lessons/`:

1. **A Database Bottleneck and the Scaling Decision Tree** — vertical scaling limits, query/index optimisation, connection and write contention, headroom, bottleneck isolation and an evidence-based choice between query improvement and read replicas.
2. **Primary/Replica Replication and Read Consistency** — primary/standby roles, replication logs, synchronous and asynchronous acknowledgement, lag, read-your-own-writes, freshness-aware routing and failover safety.
3. **Partitioning and Sharding Strategies** — range/hash/list partitioning, shard keys and maps, skew, hot partitions, scatter-gather and cross-shard transaction costs; worked event-time and multi-tenant document examples.
4. **Resharding, Hot Keys and Operational Data Placement** — consistent hashing, virtual nodes, snapshot plus change capture, verification, canary/cutover/rollback, hot-key mitigations and locality/residency considerations.

All four manuscripts include prerequisites, objectives, concept explanations, worked examples, activities, misconceptions, answer-guided knowledge checks, assessment, glossaries, further reading and exactly one matching embedded SVG. Draft word counts: 2,101, 2,098, 1,970 and 2,179 (8,348 total). References include PostgreSQL 18 replication and partitioning documentation, AWS DynamoDB partition-key guidance and Google Cloud Spanner key-design guidance. The four SVGs have accessible titles/descriptions and no scripts; full XML parsing and visual rendering remain outstanding.

## Chapter 9 manuscript production

Four learner-facing drafts have been authored under `chapters/09-caching-and-content-delivery/lessons/`:

1. **Cache Fundamentals, Keys, TTL and Eviction** — hits, misses, hit-rate calculations, complete key dimensions, tenant isolation, TTL/freshness, expiration versus eviction, LRU/LFU and memory pressure; separate catalogue description and inventory policies.
2. **Cache Placement from Browser to Database** — browser/HTTP caching, Cache-Control, ETag/revalidation, CDN cache keys and TTLs, local versus distributed application cache, database buffer and OS page caches, plus a privacy-safe public asset path.
3. **Read/Write Cache Patterns and Data Flow** — cache-aside, read-through, write-through, write-around and write-behind; durability and ordering failure windows; catalogue, session and click-counter pattern choices.
4. **Invalidation, Stampedes and Stale-Data Control** — delete/versioned-key invalidation, the stale-fill race, request coalescing, TTL jitter, bounded stale-while-revalidate/stale-if-error, and cache/origin outage protection.

All four manuscripts include prerequisites, objectives, concept explanations, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessments, glossaries, further reading and exactly one matching embedded SVG. Draft word counts: 2,377, 2,055, 2,219 and 2,319 (8,970 total). References include Redis cache-aside/eviction guidance, RFC 9111 and RFC 5861, and Amazon CloudFront caching documentation. Four SVGs have accessible titles/descriptions, responsive viewBoxes and no scripts; full XML parsing and rendered inspection remain outstanding.

## Chapter 10 manuscript production

Four learner-facing drafts have been authored under `chapters/10-traffic-management-and-load-balancing/lessons/`:

1. **Stateless Application Servers and Horizontal Scaling** — server resource limits, stateless request handling, shared session stores and signed tokens, instance-capacity arithmetic and N+1 headroom.
2. **Load-Balancing Algorithms, Health and Session Affinity** — Layer 4 versus Layer 7, round-robin, least-connections, weighted/hash routing, liveness/readiness/startup checks, workload-specific pools and affinity trade-offs.
3. **Reverse Proxies, Gateways and Service Discovery** — reverse proxy behavior, TLS termination/re-encryption, API gateway responsibilities, service registries and discovery, DNS distinctions, and north-south/east-west traffic.
4. **Autoscaling, Backpressure and Overload Protection** — autoscaling feedback/cooldown, queue depth and queue age, saturation, rate/concurrency limits, backpressure, load shedding and graceful degradation for campaign checkout traffic.

All four manuscripts include prerequisites, objectives, concept explanations, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessments, glossaries, further reading and exactly one matching embedded SVG. Draft word counts: 1,899, 1,871, 1,837 and 2,137 (7,744 total). References include Kubernetes HPA, probes, Services and EndpointSlices documentation, NGINX load-balancing guidance, IETF TLS specification RFC 9846 and Google SRE overload guidance. Four SVGs have accessible titles/descriptions, responsive viewBoxes and no scripts; full XML parsing and rendered inspection remain outstanding.

## Chapter 11 manuscript production

Four learner-facing drafts have been authored under `chapters/11-asynchronous-messaging-and-event-driven-design/lessons/`:

1. **Synchronous Calls, Queues and Asynchronous Work** — blocking versus non-blocking dependencies, durable handoff, acknowledgement boundaries, truthful 202 Accepted responses and visible operation state.
2. **Queues, Topics, Events and Streams** — task distribution versus independent pub/sub subscribers, retained logs and offsets, partition-scoped ordering, schema evolution and retention/privacy.
3. **Delivery Semantics, Retries, Ordering and Dead Letters** — at-most/at-least-once boundaries, idempotent consumers, inbox deduplication, exponential backoff with jitter, poison messages, DLQ operations and entity-key ordering.
4. **Outbox, Sagas and Long-Running Workflows** — dual-write failure windows, transactional outbox and relay, orchestration versus choreography, explicit saga state, compensation, timeout reconciliation and operator intervention.

All four manuscripts include objectives, detailed explanations, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessment criteria, glossaries, further reading and one matching dedicated SVG. Word counts: 1616, 1656, 1723, 1633. Existing SVG assets are referenced; full XML parsing and rendered inspection remain outstanding. References include RFC 9110, Apache Kafka documentation/design, AWS transactional outbox/saga guidance and retry/backoff guidance.

## Chapter 12 manuscript production

Four learner-facing drafts have been authored under `chapters/12-distributed-systems-fundamentals/lessons/`:

1. **Nodes, Networks and Partial Failure** — independent nodes and links, latency/loss/partitions, failure detection, timeout ambiguity, bounded retry and payment reconciliation.
2. **Replication, Availability and Consistency Models** — replicas and lag, linearizability, eventual consistency, read-your-writes, monotonic reads, read routing and degraded behavior.
3. **Time, Ordering, Causality and Leader Coordination** — wall/monotonic clocks, skew/drift, happens-before, Lamport/vector clocks, leaders, epochs, leases, fencing and quorum.
4. **Network Partitions, CAP and Quorum Reasoning** — formal CAP definitions, CP/AP partition behavior, read/write overlap assumptions, majority quorum, PACELC context and recovery.

All four manuscripts include objectives, detailed topic explanations, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessment criteria, glossaries, further reading and one matching dedicated SVG. Word counts: 2462, 2187, 2378, 2172. Existing SVG sources were retained and referenced; XML parsing and rendered inspection remain outstanding. Primary sources include Lamport's original clocks paper, Google SRE guidance, Apache Cassandra documentation and Cambridge distributed-systems teaching material.

## Manual repository validation still required

1. Independently audit the worked arithmetic, units and assumptions.
2. Parse all four Chapter 4 SVGs as XML and render representative files at desktop and mobile widths.
3. Run repository Markdown/frontmatter validators, build/type checks and tests.
4. Exhaustively verify relative Markdown links, image paths, IDs, chapter and lesson counts.
5. Review technical explanations and capacity examples for correctness.
6. Verify importer and course-page behavior in preview before seeding.
7. Publish expanded content only in a separate reviewed integration after complete manuscripts exist.

## Publication boundary

The live seed, course JSON and the original 18-lesson live edition remain unchanged. New manuscripts are drafts only. No automatic deployment or publication is claimed.


## Chapter 13 manuscript production

Four learner-facing manuscripts have been drafted under `chapters/13-consistency-transactions-and-coordination-patterns/lessons/`:

1. **Transactions Across Boundaries: ACID, Sagas and Invariants** — local ACID boundaries, distributed transaction constraints, two-phase commit context, saga orchestration/choreography, reservations, compensation and recovery.
2. **Consistency Guarantees and Session Semantics** — linearizability, sequential consistency, eventual convergence, read-your-writes, monotonic reads and history classification.
3. **Idempotency, Deduplication, Locks and Coordination** — idempotency keys and fingerprints, atomic deduplication, retention, ambiguous payment outcomes, leases and fencing tokens.
4. **CQRS, Event Sourcing and Materialised Views** — commands/queries, aggregates, event stores, projections, replay, snapshots, schema evolution and operational trade-offs.

All four manuscripts include prerequisites, learning objectives, detailed explanations, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessment criteria, glossaries, further reading and one matching existing dedicated SVG. New manuscripts remain `status: in-progress` and `published: false`. Review, link validation, SVG XML/render validation, repository checks and preview integration remain outstanding.


## Chapter 14 manuscript production

Four learner-facing manuscripts have been drafted under `chapters/14-reliability-resilience-and-disaster-recovery/lessons/`:

1. **Failure Models, Redundancy and Fault Domains** — fault/error/failure distinctions, SPOFs, fault domains, correlated failures, series/parallel availability and N+1 capacity.
2. **Timeouts, Retries, Circuit Breakers and Bulkheads** — deadlines, backoff/jitter, retry budgets, breaker states, resource isolation, dependency tiering and safe fallbacks.
3. **Backups, Replication and Disaster Recovery Objectives** — backup/restore verification, PITR, replication limitations, RPO/RTO calculations, regional failover and recovery strategies.
4. **Graceful Degradation, Error Budgets and Resilience Testing** — feature priority, load shedding, SLI/SLO/error budgets, fault injection, chaos experiment guardrails and recovery validation.

Each manuscript includes prerequisites, objectives, detailed concepts, worked examples, practical activities, misconceptions, answer-guided knowledge checks, assessment, glossary, further reading and one matching existing dedicated SVG. New manuscripts remain `status: in-progress` and `published: false`. Subject-matter review, relative-link validation, SVG XML/render validation, repository checks and preview integration remain outstanding.
