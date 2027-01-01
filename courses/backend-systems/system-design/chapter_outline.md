# System Design — Expanded 22-Chapter Curriculum Specification

> Course ID `SYSTEM-DESIGN` · Domain `backend-systems` · 22 chapters · 88 lesson specifications · 88 dedicated SVG assets.
> This expansion does not modify the existing live deployment seed.

## Course Overview

System Design teaches learners to translate an ambiguous product goal into a dependable, scalable, secure and operable software system. It progresses from systems thinking and web requests through requirements, capacity, APIs, data, scaling, distributed correctness, reliability, security, observability, real product case studies and a professional capstone.

Learners repeatedly trace requests and data, estimate workloads, draw architecture, identify failure modes, compare alternatives, justify decisions and state what must be measured after launch.

## Target Audience and Prerequisites

Absolute beginners interested in backend engineering, software architecture or system-design interviews. No formal prerequisites are required. Basic computer familiarity is sufficient; programming experience helps with optional demonstrations but is not required for architecture concepts. Networking, databases and distributed systems are taught in sequence.

## Course-Level Learning Outcomes

By completion, learners should be able to:
- translate a product brief into functional requirements, quality targets, assumptions and scope;
- estimate traffic, concurrency, latency, storage and bandwidth at order-of-magnitude level;
- design APIs, data models and component boundaries that preserve business rules;
- select database, cache, queue, routing and service communication patterns;
- reason about partial failure, replication, consistency, recovery and security;
- design observability and incident-response practices;
- produce and defend architecture for foundational and high-scale products;
- communicate decisions through diagrams, trade-off tables, ADRs and a capstone package.

## Complete Chapter Index

| # | Chapter | Difficulty | Hours | Lessons |
|---:|---|---|---:|---:|
| 1 | Foundations of System Design and Systems Thinking | Beginner | 3.5 | 4 |
| 2 | The Web Request Lifecycle and Network Foundations | Beginner | 3.5 | 4 |
| 3 | Product Discovery, Requirements and Workload Modeling | Beginner | 3.5 | 4 |
| 4 | Capacity Estimation and Performance Models | Beginner–Intermediate | 4 | 4 |
| 5 | API Contracts and Interface Design | Beginner–Intermediate | 4 | 4 |
| 6 | Data Modeling and Storage Architecture | Beginner–Intermediate | 4 | 4 |
| 7 | Database Internals and Query Performance | Intermediate | 4 | 4 |
| 8 | Database Scaling, Replication and Partitioning | Intermediate | 4 | 4 |
| 9 | Caching and Content Delivery | Intermediate | 4 | 4 |
| 10 | Traffic Management and Load Balancing | Intermediate | 4 | 4 |
| 11 | Asynchronous Messaging and Event-Driven Design | Intermediate | 4.5 | 4 |
| 12 | Distributed Systems Fundamentals | Intermediate | 4.5 | 4 |
| 13 | Consistency, Transactions and Coordination Patterns | Advanced | 4.5 | 4 |
| 14 | Reliability, Resilience and Disaster Recovery | Intermediate–Advanced | 4.5 | 4 |
| 15 | Edge Networking and Production Infrastructure | Intermediate | 4.5 | 4 |
| 16 | Architecture Styles and Service Boundaries | Intermediate–Advanced | 4.5 | 4 |
| 17 | Security, Privacy and Threat Modeling | Intermediate | 4.5 | 4 |
| 18 | Observability and Production Operations | Intermediate–Advanced | 4.5 | 4 |
| 19 | Advanced System Design Patterns and Cost Control | Advanced | 4.5 | 4 |
| 20 | Designing Foundational Backend Systems | Intermediate | 5 | 4 |
| 21 | Designing High-Scale Product Systems | Advanced | 5.5 | 4 |
| 22 | Architecture Review, System Design Interviews and Capstone | Advanced | 6 | 4 |

## Detailed Chapter and Lesson Specifications

### Chapter 1 — Foundations of System Design and Systems Thinking

**Production status:** `in-progress` — four full learner-facing drafts written; review and validation remain outstanding.

**Directory:** `chapters/01-foundations-of-system-design/`  
**Difficulty:** Beginner  
**Estimated time:** 3.5 hours  
**Prerequisite:** None  
**Purpose:** Define software systems, boundaries, actors, components, interfaces and quality attributes. Move from a familiar product need to responsibility maps and architecture views.

**Why it matters:** Technology choices have no meaning until the problem, system boundary, responsibilities and operating constraints are understood.

**Chapter outcomes:**
- Define system, subsystem, component, service, interface and architecture.
- Decompose a product into responsibilities and trace a request.
- Distinguish functional requirements from quality attributes.
- Explain architecture as decisions and constraints, not just boxes.

**Practical project:** Create context and container views for a task-management product; annotate responsibilities, interfaces, data owners and failure paths.

#### Lesson 1.1 — What Is a Software System and Why Design It?

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH01-L01`  
**Status:** `in-progress` — full learner manuscript draft written; unpublished.  
**Summary:** Introduce system design through a familiar product problem; define boundaries and the difference between writing a function and designing a dependable product.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **system boundary and context.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **actors, clients, servers and external dependencies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **requirements versus implementation choices.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **reliability, performance, security and maintainability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: system boundary and context; actors, clients, servers and external dependencies.
3. Work through: Compare a local todo script with a multi-user task application and identify new coordination, security and availability needs.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare a local todo script with a multi-user task application and identify new coordination, security and availability needs.

**Practical application:** Write a context statement for a library-booking app, including inclusions and exclusions.

**Common misconceptions:**
- Treat the visible app as the entire system.
- Choose technology before understanding the problem.

**Knowledge checks:**
1. What makes components a system?
2. Which dependencies are outside the boundary?

**Expected competency:** Learner can explain system boundary and context and actors, clients, servers and external dependencies and apply them to the stated scenario.

**SVG asset:** `chapters/01-foundations-of-system-design/assets/svg/01-what-is-a-software-system-and-why-design-it.svg`  
**Visual purpose:** A framing path from user goal through boundary definition and components to dependable outcome.

**Preserved source:** `legacy/published-lessons/01-chapter-1-what-is-system-design.md` (read-only reference; do not overwrite).

#### Lesson 1.2 — Decomposing a Product into Components and Responsibilities

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH01-L02`  
**Status:** `in-progress` — full learner manuscript draft written; unpublished.  
**Summary:** Assign coherent responsibilities to components while exposing dependencies and avoiding accidental coupling.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **component and subsystem.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **separation of concerns.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **cohesion and coupling.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **responsibility and data ownership.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: component and subsystem; separation of concerns.
3. Work through: Decompose a course-registration product into identity, catalogue, enrolment, payment and notification capabilities.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Decompose a course-registration product into identity, catalogue, enrolment, payment and notification capabilities.

**Practical application:** Create a component map for a booking app and state what each component owns.

**Common misconceptions:**
- Create one service per noun without justification.
- Allow multiple components to own the same critical data.

**Knowledge checks:**
1. What evidence supports a boundary?
2. Why can too many components hurt?

**Expected competency:** Learner can explain component and subsystem and separation of concerns and apply them to the stated scenario.

**SVG asset:** `chapters/01-foundations-of-system-design/assets/svg/02-decomposing-a-product-into-components-and-responsibilities.svg`  
**Visual purpose:** A layered decomposition of interface, domain responsibilities, owned data and external dependencies.

**Preserved source:** `legacy/published-lessons/01-chapter-1-what-is-system-design.md` (read-only reference; do not overwrite).

#### Lesson 1.3 — Architecture Views, Interfaces and Communication Paths

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH01-L03`  
**Status:** `in-progress` — full learner manuscript draft written; unpublished.  
**Summary:** Use context, container, component and deployment views to answer specific architecture questions.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **system context and container views.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **component and deployment views.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **interfaces and contracts.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **request versus event flow.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: system context and container views; component and deployment views.
3. Work through: Draw context and container views for an online learning platform and trace lesson-progress updates.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Draw context and container views for an online learning platform and trace lesson-progress updates.

**Practical application:** Produce a stakeholder context view and technical component view of the same system.

**Common misconceptions:**
- Use one diagram for every concern.
- Draw unlabelled arrows.

**Knowledge checks:**
1. What does a context view answer?
2. How does an event flow differ from a request?

**Expected competency:** Learner can explain system context and container views and component and deployment views and apply them to the stated scenario.

**SVG asset:** `chapters/01-foundations-of-system-design/assets/svg/03-architecture-views-interfaces-and-communication-paths.svg`  
**Visual purpose:** A labelled request path across browser, API, domain component, data interface and external service.

**Preserved source:** `legacy/published-lessons/01-chapter-1-what-is-system-design.md` (read-only reference; do not overwrite).

#### Lesson 1.4 — Quality Attributes and Architectural Trade-offs

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH01-L04`  
**Status:** `in-progress` — full learner manuscript draft written; unpublished.  
**Summary:** Balance measurable qualities and justify a conditional choice from explicit workload constraints.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **availability, latency and throughput.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **consistency and durability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **security and operability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **trade-offs and architecture decision records.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: availability, latency and throughput; consistency and durability.
3. Work through: Compare strong read-after-write behavior with geographically local reads for a collaborative document service.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare strong read-after-write behavior with geographically local reads for a collaborative document service.

**Practical application:** Write an ADR choosing a consistency approach for a notes app.

**Common misconceptions:**
- Treat all qualities equally.
- Record decisions without assumptions.

**Knowledge checks:**
1. Can availability be maximised without cost?
2. What makes an architecture decision reviewable?

**Expected competency:** Learner can explain availability, latency and throughput and consistency and durability and apply them to the stated scenario.

**SVG asset:** `chapters/01-foundations-of-system-design/assets/svg/04-quality-attributes-and-architectural-trade-offs.svg`  
**Visual purpose:** A trade-off matrix relating user impact and quality targets to competing options.

**Preserved source:** `legacy/published-lessons/01-chapter-1-what-is-system-design.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| What Is a Software System and Why Design It? | 1 | 01-what-is-a-software-system-and-why-design-it.svg | A framing path from user goal through boundary definition and components to dependable outcome. |
| Decomposing a Product into Components and Responsibilities | 2 | 02-decomposing-a-product-into-components-and-responsibilities.svg | A layered decomposition of interface, domain responsibilities, owned data and external dependencies. |
| Architecture Views, Interfaces and Communication Paths | 3 | 03-architecture-views-interfaces-and-communication-paths.svg | A labelled request path across browser, API, domain component, data interface and external service. |
| Quality Attributes and Architectural Trade-offs | 4 | 04-quality-attributes-and-architectural-trade-offs.svg | A trade-off matrix relating user impact and quality targets to competing options. |

---

### Chapter 2 — The Web Request Lifecycle and Network Foundations

**Directory:** `chapters/02-web-request-lifecycle-and-network-foundations/`  
**Difficulty:** Beginner  
**Estimated time:** 3.5 hours  
**Prerequisite:** Chapter 1  
**Purpose:** Follow requests from browser through DNS, transport, TLS, HTTP, proxies and backend processing. Locate latency and failure boundaries.

**Why it matters:** Network behavior is hidden in many diagrams, yet real latency and partial failure occur between components.

**Chapter outcomes:**
- Trace a request from URL to response.
- Explain DNS, IP, ports, TCP, TLS and HTTP roles.
- Locate connection and request latency contributors.
- Read HTTP exchanges and diagnose network failures.

**Practical project:** Annotate browser request path from DNS to application server and mark failure boundaries.

#### Lesson 2.1 — The End-to-End Request Lifecycle

**Lesson ID:** `SYSTEM-DESIGN-CH02-L01`  
**Status:** `in-progress`  
**Summary:** Trace how a browser reaches a backend and receives a response, including DNS, secure connection, routing and processing.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **URL parsing and DNS lookup.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **connection setup and TLS.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **edge routing and reverse proxy.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **application processing and response.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: URL parsing and DNS lookup; connection setup and TLS.
3. Work through: Trace a product-detail request and mark which stages may use caches.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Trace a product-detail request and mark which stages may use caches.

**Practical application:** Create a login-request sequence diagram with four possible failure points.

**Common misconceptions:**
- Assume DNS points to a permanent machine.
- Forget the response path.

**Knowledge checks:**
1. What happens before HTTP reaches the app?
2. Where can TLS terminate?

**Expected competency:** Learner can explain URL parsing and DNS lookup and connection setup and TLS and apply them to the stated scenario.

**SVG asset:** `chapters/02-web-request-lifecycle-and-network-foundations/assets/svg/01-the-end-to-end-request-lifecycle.svg`  
**Visual purpose:** A sequence from browser and DNS through secure connection and application to response.

**Preserved source:** `legacy/published-lessons/02-chapter-2-how-the-web-and-backend-systems-work.md` (read-only reference; do not overwrite).

#### Lesson 2.2 — DNS, Addressing, Ports and Transport

**Lesson ID:** `SYSTEM-DESIGN-CH02-L02`  
**Status:** `in-progress`  
**Summary:** Explain how names become network destinations and transport connections reach the right service.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **DNS records and recursive resolution.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **IP addressing and routing.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **ports and sockets.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **TCP handshake, retransmission and timeout.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: DNS records and recursive resolution; IP addressing and routing.
3. Work through: Diagnose a service reachable by IP but not hostname, then a reachable host with a closed port.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Diagnose a service reachable by IP but not hostname, then a reachable host with a closed port.

**Practical application:** Draw DNS-to-TCP path for an API endpoint and label each stage.

**Common misconceptions:**
- Confuse DNS with app routing.
- Treat open TCP as application health.

**Knowledge checks:**
1. What does DNS TTL control?
2. What does a TCP timeout prove?

**Expected competency:** Learner can explain DNS records and recursive resolution and IP addressing and routing and apply them to the stated scenario.

**SVG asset:** `chapters/02-web-request-lifecycle-and-network-foundations/assets/svg/02-dns-addressing-ports-and-transport.svg`  
**Visual purpose:** A domain name becomes an IP-and-port endpoint and established TCP connection.

**Preserved source:** `legacy/published-lessons/02-chapter-2-how-the-web-and-backend-systems-work.md` (read-only reference; do not overwrite).

#### Lesson 2.3 — HTTP, HTTPS and the Request/Response Contract

**Lesson ID:** `SYSTEM-DESIGN-CH02-L03`  
**Status:** `in-progress`  
**Summary:** Teach methods, resources, headers, bodies and status codes, then explain TLS protection.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **methods, paths and query strings.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **headers and message bodies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **status-code families and errors.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **TLS certificates and encrypted transport.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: methods, paths and query strings; headers and message bodies.
3. Work through: Compare GET /products/42 with POST /orders and interpret expected responses.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare GET /products/42 with POST /orders and interpret expected responses.

**Practical application:** Write HTTP examples for create, read and invalid-input operations.

**Common misconceptions:**
- Use success codes for every outcome.
- Assume HTTPS authorises a user.

**Knowledge checks:**
1. Difference between 401 and 403?
2. What does a certificate verify?

**Expected competency:** Learner can explain methods, paths and query strings and headers and message bodies and apply them to the stated scenario.

**SVG asset:** `chapters/02-web-request-lifecycle-and-network-foundations/assets/svg/03-http-https-and-the-request-response-contract.svg`  
**Visual purpose:** HTTP message semantics compared with TLS transport protection.

**Preserved source:** `legacy/published-lessons/02-chapter-2-how-the-web-and-backend-systems-work.md` (read-only reference; do not overwrite).

#### Lesson 2.4 — Latency, Connections and Network Failure

**Lesson ID:** `SYSTEM-DESIGN-CH02-L04`  
**Status:** `in-progress`  
**Summary:** Connect network behavior to perceived latency and teach connection reuse and safe timeout/retry policies.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **DNS and connection setup.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **round-trip time and bandwidth.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **keep-alive and pooling.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **timeouts, resets and packet loss.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: DNS and connection setup; round-trip time and bandwidth.
3. Work through: Estimate the cost of three serial downstream calls on a user-facing request.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Estimate the cost of three serial downstream calls on a user-facing request.

**Practical application:** Create a latency budget for a profile page and assign a limit to each hop.

**Common misconceptions:**
- Set unlimited timeouts.
- Retry every error immediately.

**Knowledge checks:**
1. Why can three fast calls create a slow request?
2. When is retry unsafe?

**Expected competency:** Learner can explain DNS and connection setup and round-trip time and bandwidth and apply them to the stated scenario.

**SVG asset:** `chapters/02-web-request-lifecycle-and-network-foundations/assets/svg/04-latency-connections-and-network-failure.svg`  
**Visual purpose:** A request timeline decomposes lookup, connection, transfer and processing time.

**Preserved source:** `legacy/published-lessons/02-chapter-2-how-the-web-and-backend-systems-work.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| The End-to-End Request Lifecycle | 1 | 01-the-end-to-end-request-lifecycle.svg | A sequence from browser and DNS through secure connection and application to response. |
| DNS, Addressing, Ports and Transport | 2 | 02-dns-addressing-ports-and-transport.svg | A domain name becomes an IP-and-port endpoint and established TCP connection. |
| HTTP, HTTPS and the Request/Response Contract | 3 | 03-http-https-and-the-request-response-contract.svg | HTTP message semantics compared with TLS transport protection. |
| Latency, Connections and Network Failure | 4 | 04-latency-connections-and-network-failure.svg | A request timeline decomposes lookup, connection, transfer and processing time. |

---

### Chapter 3 — Product Discovery, Requirements and Workload Modeling

**Directory:** `chapters/03-product-discovery-requirements-and-workload-modeling/`  
**Difficulty:** Beginner  
**Estimated time:** 3.5 hours  
**Prerequisite:** Chapter 2  
**Purpose:** Turn ambiguous product requests into designable problems through actors, workflows, functional behavior, quality constraints, assumptions and scope.

**Why it matters:** Weak designs solve imagined problems. Requirements clarify success and prevent overbuilding or missing critical constraints.

**Chapter outcomes:**
- Elicit requirements from scenarios.
- Write testable functional and measurable non-functional requirements.
- Identify actors, constraints and assumptions.
- Prioritise and validate requirements.

**Practical project:** Create an appointment-booking requirements brief with actors, workflows, SLOs and open questions.

#### Lesson 3.1 — Frame the Problem and Identify Stakeholders

**Lesson ID:** `SYSTEM-DESIGN-CH03-L01`  
**Status:** `in-progress`  
**Summary:** Move from a one-line request to a bounded problem statement grounded in user and business outcomes.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **stakeholders and roles.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **problem statement and success measure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **user journey and use case.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **system boundary and dependencies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: stakeholders and roles; problem statement and success measure.
3. Work through: Turn “build a food delivery app” into a bounded first release for customer, restaurant and courier.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Turn “build a food delivery app” into a bounded first release for customer, restaurant and courier.

**Practical application:** Produce a stakeholder map and primary user journey for appointment booking.

**Common misconceptions:**
- Confuse requested feature with underlying problem.
- Ignore external providers.

**Knowledge checks:**
1. What outcome should be measured?
2. Which actors are external?

**Expected competency:** Learner can explain stakeholders and roles and problem statement and success measure and apply them to the stated scenario.

**SVG asset:** `chapters/03-product-discovery-requirements-and-workload-modeling/assets/svg/01-frame-the-problem-and-identify-stakeholders.svg`  
**Visual purpose:** Discovery funnel from product brief through stakeholder needs and journeys to a bounded problem.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 3.2 — Functional Requirements, Workflows and Business Rules

**Lesson ID:** `SYSTEM-DESIGN-CH03-L02`  
**Status:** `in-progress`  
**Summary:** Specify observable behavior through capabilities, states, valid transitions and business invariants.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **functional requirement and use case.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **workflow and state transition.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **business rule and invariant.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **acceptance criteria.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: functional requirement and use case; workflow and state transition.
3. Work through: Specify booking creation, confirmation, rescheduling and cancellation with payment rules.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Specify booking creation, confirmation, rescheduling and cancellation with payment rules.

**Practical application:** Write ticket-reservation acceptance criteria including final-seat race.

**Common misconceptions:**
- Describe only happy path.
- Leave state transitions vague.

**Knowledge checks:**
1. What proves requirement met?
2. Which transitions must be rejected?

**Expected competency:** Learner can explain functional requirement and use case and workflow and state transition and apply them to the stated scenario.

**SVG asset:** `chapters/03-product-discovery-requirements-and-workload-modeling/assets/svg/02-functional-requirements-workflows-and-business-rules.svg`  
**Visual purpose:** Reservation state machine showing valid transitions and rejected states.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 3.3 — Non-Functional Requirements and Service Objectives

**Lesson ID:** `SYSTEM-DESIGN-CH03-L03`  
**Status:** `in-progress`  
**Summary:** Turn vague quality terms into measurable constraints that influence design.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **latency and availability targets.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **SLI, SLO and SLA concepts.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **data sensitivity and retention.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **recovery requirements.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: latency and availability targets; SLI, SLO and SLA concepts.
3. Work through: Define p95 latency and availability objectives for search, checkout and notification.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Define p95 latency and availability objectives for search, checkout and notification.

**Practical application:** Create NFR table for student-results portal and explain targets.

**Common misconceptions:**
- Use averages alone.
- Defer security/privacy.

**Knowledge checks:**
1. How measure latency?
2. Why do endpoints need different SLOs?

**Expected competency:** Learner can explain latency and availability targets and SLI, SLO and SLA concepts and apply them to the stated scenario.

**SVG asset:** `chapters/03-product-discovery-requirements-and-workload-modeling/assets/svg/03-non-functional-requirements-and-service-objectives.svg`  
**Visual purpose:** Quality-attribute matrix of measurable service targets.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 3.4 — Assumptions, Scope, Priorities and Requirement Validation

**Lesson ID:** `SYSTEM-DESIGN-CH03-L04`  
**Status:** `in-progress`  
**Summary:** Make uncertainty visible, choose an MVP boundary and validate assumptions with stakeholders.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **assumption and risk register.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **MVP and prioritisation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **constraints and dependencies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **traceability and validation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: assumption and risk register; MVP and prioritisation.
3. Work through: Prioritise an MVP for a local marketplace while deferring recommendation features.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Prioritise an MVP for a local marketplace while deferring recommendation features.

**Practical application:** Create assumption register and must/should/could/won't scope.

**Common misconceptions:**
- Treat assumptions as facts.
- Expand scope without revising estimates.

**Knowledge checks:**
1. Which assumption could invalidate design?
2. How choose MVP scope?

**Expected competency:** Learner can explain assumption and risk register and MVP and prioritisation and apply them to the stated scenario.

**SVG asset:** `chapters/03-product-discovery-requirements-and-workload-modeling/assets/svg/04-assumptions-scope-priorities-and-requirement-validation.svg`  
**Visual purpose:** Validation sequence from facts and assumptions to agreed scope.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Frame the Problem and Identify Stakeholders | 1 | 01-frame-the-problem-and-identify-stakeholders.svg | Discovery funnel from product brief through stakeholder needs and journeys to a bounded problem. |
| Functional Requirements, Workflows and Business Rules | 2 | 02-functional-requirements-workflows-and-business-rules.svg | Reservation state machine showing valid transitions and rejected states. |
| Non-Functional Requirements and Service Objectives | 3 | 03-non-functional-requirements-and-service-objectives.svg | Quality-attribute matrix of measurable service targets. |
| Assumptions, Scope, Priorities and Requirement Validation | 4 | 04-assumptions-scope-priorities-and-requirement-validation.svg | Validation sequence from facts and assumptions to agreed scope. |

---

### Chapter 4 — Capacity Estimation and Performance Models

**Directory:** `chapters/04-capacity-estimation-and-performance-models/`  
**Difficulty:** Beginner–Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 3  
**Purpose:** Build quantitative intuition for traffic, concurrency, latency, throughput, storage, bandwidth and peak demand. Practise order-of-magnitude estimates.

**Why it matters:** Responsible sizing and scaling requires a workload model; simple arithmetic reveals impossible or wasteful designs.

**Chapter outcomes:**
- Estimate average and peak request rates.
- Apply Little's Law.
- Estimate storage and bandwidth.
- Use sensitivity analysis to find bottlenecks.

**Practical project:** Build a photo-sharing capacity worksheet for traffic, storage, bandwidth and compute.

#### Lesson 4.1 — Traffic, Active Users and Requests per Second

**Lesson ID:** `SYSTEM-DESIGN-CH04-L01`  
**Status:** `in-progress`  
**Summary:** Convert user counts and behavior into average and peak rates, separating active, concurrent and background demand.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **DAU, MAU and concurrency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **requests per user and read/write mix.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **average QPS and peak factor.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **seasonality, retries and background jobs.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: DAU, MAU and concurrency; requests per user and read/write mix.
3. Work through: Estimate feed reads/posts for 500,000 daily active users.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Estimate feed reads/posts for 500,000 daily active users.

**Practical application:** Create normal-day and launch-day traffic model with explicit assumptions.

**Common misconceptions:**
- Equate registered and concurrent users.
- Forget background traffic.

**Knowledge checks:**
1. How is DAU different from concurrency?
2. Why is peak QPS useful?

**Expected competency:** Learner can explain DAU, MAU and concurrency and requests per user and read/write mix and apply them to the stated scenario.

**SVG asset:** `chapters/04-capacity-estimation-and-performance-models/assets/svg/01-traffic-active-users-and-requests-per-second.svg`  
**Visual purpose:** Traffic funnel from accounts to active/concurrent users and derived request rates.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 4.2 — Latency, Throughput, Concurrency and Little's Law

**Lesson ID:** `SYSTEM-DESIGN-CH04-L02`  
**Status:** `in-progress`  
**Summary:** Relate arrival rate, completion rate and time spent in a system.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **response time and tail percentiles.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **throughput and saturation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **concurrency and queueing.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **Little's Law L = λ × W.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: response time and tail percentiles; throughput and saturation.
3. Work through: Estimate in-flight checkout requests from QPS and response time.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Estimate in-flight checkout requests from QPS and response time.

**Practical application:** Solve Little's Law exercises and interpret a sudden concurrency increase.

**Common misconceptions:**
- Confuse latency and throughput.
- Mix time units.

**Knowledge checks:**
1. What happens to in-flight work if arrival rate doubles?
2. What if arrivals exceed capacity?

**Expected competency:** Learner can explain response time and tail percentiles and throughput and saturation and apply them to the stated scenario.

**SVG asset:** `chapters/04-capacity-estimation-and-performance-models/assets/svg/02-latency-throughput-concurrency-and-little-s-law.svg`  
**Visual purpose:** Queueing relationship linking arrival rate, capacity, wait time and in-flight work.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 4.3 — Storage, Bandwidth and Data-Growth Estimation

**Lesson ID:** `SYSTEM-DESIGN-CH04-L03`  
**Status:** `in-progress`  
**Summary:** Estimate stored and transferred data from event volume, record size, retention and replication.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **record and object size.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **retention and growth.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **replication and backup overhead.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **ingress, egress and transfer.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: record and object size; retention and growth.
3. Work through: Estimate photo storage, thumbnails and monthly delivery bandwidth.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Estimate photo storage, thumbnails and monthly delivery bandwidth.

**Practical application:** Create storage/bandwidth table for one year of chat messages.

**Common misconceptions:**
- Ignore indexes/metadata.
- Mix megabits and megabytes.

**Knowledge checks:**
1. How does retention affect storage?
2. What assumptions dominate?

**Expected competency:** Learner can explain record and object size and retention and growth and apply them to the stated scenario.

**SVG asset:** `chapters/04-capacity-estimation-and-performance-models/assets/svg/03-storage-bandwidth-and-data-growth-estimation.svg`  
**Visual purpose:** Data-volume pipeline from event rate and record size through retention and overhead.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

#### Lesson 4.4 — Capacity Models, Bottlenecks and Sensitivity Analysis

**Lesson ID:** `SYSTEM-DESIGN-CH04-L04`  
**Status:** `in-progress`  
**Summary:** Combine estimates into a testable model and vary assumptions to expose limiting resources.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **resource utilisation and saturation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **CPU, memory, I/O and connections.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **headroom.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **sensitivity analysis.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: resource utilisation and saturation; CPU, memory, I/O and connections.
3. Work through: Find bottleneck in search system as traffic grows 5×.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Find bottleneck in search system as traffic grows 5×.

**Practical application:** Build a bottleneck worksheet with estimate, evidence, headroom and next metric.

**Common misconceptions:**
- Scale most visible component.
- Use arbitrary headroom.

**Knowledge checks:**
1. What indicates CPU vs DB saturation?
2. Which assumption should be tested first?

**Expected competency:** Learner can explain resource utilisation and saturation and CPU, memory, I/O and connections and apply them to the stated scenario.

**SVG asset:** `chapters/04-capacity-estimation-and-performance-models/assets/svg/04-capacity-models-bottlenecks-and-sensitivity-analysis.svg`  
**Visual purpose:** Capacity matrix comparing demand and measured capacity to reveal limiting resource.

**Preserved source:** `legacy/published-lessons/03-chapter-3-requirements-and-capacity-thinking.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Traffic, Active Users and Requests per Second | 1 | 01-traffic-active-users-and-requests-per-second.svg | Traffic funnel from accounts to active/concurrent users and derived request rates. |
| Latency, Throughput, Concurrency and Little's Law | 2 | 02-latency-throughput-concurrency-and-little-s-law.svg | Queueing relationship linking arrival rate, capacity, wait time and in-flight work. |
| Storage, Bandwidth and Data-Growth Estimation | 3 | 03-storage-bandwidth-and-data-growth-estimation.svg | Data-volume pipeline from event rate and record size through retention and overhead. |
| Capacity Models, Bottlenecks and Sensitivity Analysis | 4 | 04-capacity-models-bottlenecks-and-sensitivity-analysis.svg | Capacity matrix comparing demand and measured capacity to reveal limiting resource. |

---

### Chapter 5 — API Contracts and Interface Design

**Production status:** `in-progress` — four full learner-facing drafts written; review and validation remain outstanding.

**Directory:** `chapters/05-api-contracts-and-interface-design/`  
**Difficulty:** Beginner–Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 4  
**Purpose:** Design predictable, secure and evolvable interfaces. Model resources, HTTP semantics, retries, pagination, versioning and API styles.

**Why it matters:** APIs shape client behavior, caching, security, deployment independence and internal freedom to change.

**Chapter outcomes:**
- Design resource-oriented contracts.
- Use HTTP semantics and idempotency.
- Choose pagination, filtering and versioning.
- Select API styles for workload.

**Practical project:** Design versioned task-service contract including validation, pagination, authorization, idempotency and errors.

#### Lesson 5.1 — Resources, Endpoints and API Boundaries

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH05-L01`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Translate business resources into stable interface contracts without exposing implementation details.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **resource nouns and endpoint paths.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **collection versus item operations.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **request/response schema.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **API boundary.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: resource nouns and endpoint paths; collection versus item operations.
3. Work through: Design task, user and project endpoints for team task API.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design task, user and project endpoints for team task API.

**Practical application:** Write API spec for create/list/update/delete task.

**Common misconceptions:**
- Expose internal fields.
- Combine unrelated capabilities.

**Knowledge checks:**
1. What makes endpoint stable?
2. What belongs in contract?

**Expected competency:** Learner can explain resource nouns and endpoint paths and collection versus item operations and apply them to the stated scenario.

**SVG asset:** `chapters/05-api-contracts-and-interface-design/assets/svg/01-resources-endpoints-and-api-boundaries.svg`  
**Visual purpose:** API contract layers from client needs through resources to implementation.

**Preserved source:** `legacy/published-lessons/04-chapter-4-apis-and-system-interfaces.md` (read-only reference; do not overwrite).

#### Lesson 5.2 — HTTP Semantics, Idempotency and Error Design

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH05-L02`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Choose methods/errors that match operation semantics and make retries safe.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **safe and idempotent methods.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **status codes and domain errors.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **validation error schema.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **idempotency key and replay.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: safe and idempotent methods; status codes and domain errors.
3. Work through: Design payment-intent creation so retry cannot create duplicate charge.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design payment-intent creation so retry cannot create duplicate charge.

**Practical application:** Specify checkout error and retry rules.

**Common misconceptions:**
- Assume POST retry-safe.
- Generate new key for each retry.

**Knowledge checks:**
1. Safe vs idempotent?
2. Does timeout prove write failed?

**Expected competency:** Learner can explain safe and idempotent methods and status codes and domain errors and apply them to the stated scenario.

**SVG asset:** `chapters/05-api-contracts-and-interface-design/assets/svg/02-http-semantics-idempotency-and-error-design.svg`  
**Visual purpose:** Idempotent-write flow with key validation and replayed result.

**Preserved source:** `legacy/published-lessons/04-chapter-4-apis-and-system-interfaces.md` (read-only reference; do not overwrite).

#### Lesson 5.3 — Pagination, Filtering, Versioning and Contract Evolution

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH05-L03`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Design bounded collection APIs and evolve contracts without breaking existing clients.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **offset and cursor pagination.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **stable ordering and continuation tokens.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **filters and page-size limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **compatibility and deprecation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: offset and cursor pagination; stable ordering and continuation tokens.
3. Work through: Design a feed API with stable pagination while new posts arrive.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design a feed API with stable pagination while new posts arrive.

**Practical application:** Plan a field addition across older mobile app versions.

**Common misconceptions:**
- Return unbounded collection.
- Remove fields without migration window.

**Knowledge checks:**
1. When can offset pagination be inconsistent?
2. Which change breaks old client?

**Expected competency:** Learner can explain offset and cursor pagination and stable ordering and continuation tokens and apply them to the stated scenario.

**SVG asset:** `chapters/05-api-contracts-and-interface-design/assets/svg/03-pagination-filtering-versioning-and-contract-evolution.svg`  
**Visual purpose:** Contract evolution through additive changes, client migration and safe deprecation.

**Preserved source:** `legacy/published-lessons/04-chapter-4-apis-and-system-interfaces.md` (read-only reference; do not overwrite).

#### Lesson 5.4 — API Styles, Webhooks and Traffic Protection

**Manuscript status:** `in-progress` — full draft written; unpublished.

**Lesson ID:** `SYSTEM-DESIGN-CH05-L04`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Compare interaction styles and specify rate limits and secure callback delivery.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **REST, RPC, GraphQL and gRPC.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **WebSockets, SSE and webhooks.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **rate-limit algorithms and quotas.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **webhook signing and deduplication.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: REST, RPC, GraphQL and gRPC; WebSockets, SSE and webhooks.
3. Work through: Choose polling, WebSockets or webhook for order status.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose polling, WebSockets or webhook for order status.

**Practical application:** Design partner API quotas and signed webhook contract.

**Common misconceptions:**
- Assume webhooks deliver once.
- Rate-limit only by shared IP.

**Knowledge checks:**
1. When is server push appropriate?
2. How handle duplicate webhook?

**Expected competency:** Learner can explain REST, RPC, GraphQL and gRPC and WebSockets, SSE and webhooks and apply them to the stated scenario.

**SVG asset:** `chapters/05-api-contracts-and-interface-design/assets/svg/04-api-styles-webhooks-and-traffic-protection.svg`  
**Visual purpose:** Comparison of API interaction patterns by direction and workload.

**Preserved source:** `legacy/published-lessons/04-chapter-4-apis-and-system-interfaces.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Resources, Endpoints and API Boundaries | 1 | 01-resources-endpoints-and-api-boundaries.svg | API contract layers from client needs through resources to implementation. |
| HTTP Semantics, Idempotency and Error Design | 2 | 02-http-semantics-idempotency-and-error-design.svg | Idempotent-write flow with key validation and replayed result. |
| Pagination, Filtering, Versioning and Contract Evolution | 3 | 03-pagination-filtering-versioning-and-contract-evolution.svg | Contract evolution through additive changes, client migration and safe deprecation. |
| API Styles, Webhooks and Traffic Protection | 4 | 04-api-styles-webhooks-and-traffic-protection.svg | Comparison of API interaction patterns by direction and workload. |

---

### Chapter 6 — Data Modeling and Storage Architecture

**Production status:** `in-progress` — four full learner-facing drafts written; review and validation remain outstanding.

**Directory:** `chapters/06-data-modeling-and-storage-architecture/`  
**Difficulty:** Beginner–Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 5  
**Purpose:** Design data around domain meaning, ownership, access patterns and integrity. Compare major data-store families.

**Why it matters:** Data shape and query patterns determine storage, consistency rules and future scaling options.

**Chapter outcomes:**
- Model entities and relationships.
- Choose storage by access pattern.
- Define integrity/transaction boundaries.
- Plan schema evolution and lifecycle.

**Practical project:** Model multi-tenant booking data and justify stores for transactions, search and documents.

#### Lesson 6.1 — Domain Entities, Relationships and Identifiers

**Lesson ID:** `SYSTEM-DESIGN-CH06-L01`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Translate business concepts into a coherent model with stable identity and explicit relationships.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **entities and value objects.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **primary and foreign keys.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **relationship cardinality.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **normalisation and ownership.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: entities and value objects; primary and foreign keys.
3. Work through: Model users, teams, memberships, tasks and labels.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Model users, teams, memberships, tasks and labels.

**Practical application:** Draw ER diagram for clinic appointments and explain keys.

**Common misconceptions:**
- Use email as permanent ID.
- Store many-to-many in comma-separated text.

**Knowledge checks:**
1. Why not use email as permanent ID?
2. How model many-to-many?

**Expected competency:** Learner can explain entities and value objects and primary and foreign keys and apply them to the stated scenario.

**SVG asset:** `chapters/06-data-modeling-and-storage-architecture/assets/svg/01-domain-entities-relationships-and-identifiers.svg`  
**Visual purpose:** Domain concepts transformed into entities, relationships, keys and constraints.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 6.2 — Choose the Right Data Store for the Access Pattern

**Lesson ID:** `SYSTEM-DESIGN-CH06-L02`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Compare store families against query shape, consistency, relationships, scale and operations.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **relational and document databases.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **key-value and wide-column.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **graph and search index.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **object and time-series storage.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: relational and document databases; key-value and wide-column.
3. Work through: Choose stores for orders, cart sessions, search, images and device metrics.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose stores for orders, cart sessions, search, images and device metrics.

**Practical application:** Build a storage-selection matrix for marketplace data.

**Common misconceptions:**
- Choose NoSQL just for scale.
- Treat search index as truth.

**Knowledge checks:**
1. Which workload fits document storage?
2. Why not use object storage for transactions?

**Expected competency:** Learner can explain relational and document databases and key-value and wide-column and apply them to the stated scenario.

**SVG asset:** `chapters/06-data-modeling-and-storage-architecture/assets/svg/02-choose-the-right-data-store-for-the-access-pattern.svg`  
**Visual purpose:** Storage selection matrix mapping data shape and access patterns to store families.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 6.3 — Data Integrity, Transactions and Invariants

**Lesson ID:** `SYSTEM-DESIGN-CH06-L03`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Explain how constraints/transactions protect facts under failure and concurrency.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **unique, not-null and foreign-key constraints.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **ACID properties.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **transaction boundary and rollback.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **lost update.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: unique, not-null and foreign-key constraints; ACID properties.
3. Work through: Protect final-ticket inventory from two customers buying simultaneously.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Protect final-ticket inventory from two customers buying simultaneously.

**Practical application:** Design a bank transfer transaction and explain rollback.

**Common misconceptions:**
- Enforce invariants only in UI.
- Assume transaction solves distributed failure.

**Knowledge checks:**
1. Where enforce uniqueness?
2. How can valid requests violate one invariant?

**Expected competency:** Learner can explain unique, not-null and foreign-key constraints and ACID properties and apply them to the stated scenario.

**SVG asset:** `chapters/06-data-modeling-and-storage-architecture/assets/svg/03-data-integrity-transactions-and-invariants.svg`  
**Visual purpose:** Transaction path showing validation, atomic commit and conflict rejection.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 6.4 — Schema Evolution, Ownership and Data Lifecycle

**Lesson ID:** `SYSTEM-DESIGN-CH06-L04`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Plan compatible schema changes and define retention, archival and deletion.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **expand-contract migration.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **schema compatibility and backfill.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **source of truth and derived data.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **retention and deletion.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: expand-contract migration; schema compatibility and backfill.
3. Work through: Add required timezone field while old/new application versions run.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Add required timezone field while old/new application versions run.

**Practical application:** Write migration runbook and retention policy for audit events.

**Common misconceptions:**
- Rename field before old code retires.
- Forget derived copies during deletion.

**Knowledge checks:**
1. Why expand-contract?
2. How does retention affect archival?

**Expected competency:** Learner can explain expand-contract migration and schema compatibility and backfill and apply them to the stated scenario.

**SVG asset:** `chapters/06-data-modeling-and-storage-architecture/assets/svg/04-schema-evolution-ownership-and-data-lifecycle.svg`  
**Visual purpose:** Schema migration timeline with compatibility, backfill, cutover and retirement.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Domain Entities, Relationships and Identifiers | 1 | 01-domain-entities-relationships-and-identifiers.svg | Domain concepts transformed into entities, relationships, keys and constraints. |
| Choose the Right Data Store for the Access Pattern | 2 | 02-choose-the-right-data-store-for-the-access-pattern.svg | Storage selection matrix mapping data shape and access patterns to store families. |
| Data Integrity, Transactions and Invariants | 3 | 03-data-integrity-transactions-and-invariants.svg | Transaction path showing validation, atomic commit and conflict rejection. |
| Schema Evolution, Ownership and Data Lifecycle | 4 | 04-schema-evolution-ownership-and-data-lifecycle.svg | Schema migration timeline with compatibility, backfill, cutover and retirement. |

---

### Chapter 7 — Database Internals and Query Performance

**Production status:** `in-progress` — four full learner-facing drafts written; review and validation remain outstanding.

**Directory:** `chapters/07-database-internals-and-query-performance/`  
**Difficulty:** Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 6  
**Purpose:** Understand indexes, plans, transactions, locks, pools, isolation and operational limits. Relate query and concurrency patterns to performance.

**Why it matters:** Designers need to understand access paths and contention before changing topology.

**Chapter outcomes:**
- Explain indexes and query plans.
- Recognise expensive query and connection patterns.
- Describe isolation and locks.
- Use measurement to optimise.

**Practical project:** Profile an order-list workload, improve its access path and compare read/write cost.

#### Lesson 7.1 — Indexes, Data Access Paths and Query Plans

**Lesson ID:** `SYSTEM-DESIGN-CH07-L01`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Explain how indexes reduce search work and plans reveal operations performed.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **B-tree/hash concepts.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **selectivity and composite indexes.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **table/index scan.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **query planner and execution plan.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: B-tree/hash concepts; selectivity and composite indexes.
3. Work through: Optimise tenant-scoped order query filtered by customer and time.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Optimise tenant-scoped order query filtered by customer and time.

**Practical application:** Propose indexes for three queries and explain write/storage overhead.

**Common misconceptions:**
- Index every column.
- Assume index guarantees speed.

**Knowledge checks:**
1. Why can low selectivity hurt?
2. How can indexes slow writes?

**Expected competency:** Learner can explain B-tree/hash concepts and selectivity and composite indexes and apply them to the stated scenario.

**SVG asset:** `chapters/07-database-internals-and-query-performance/assets/svg/01-indexes-data-access-paths-and-query-plans.svg`  
**Visual purpose:** Query path comparing index lookup and scanning rows.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 7.2 — Transactions, Locks and Isolation Anomalies

**Lesson ID:** `SYSTEM-DESIGN-CH07-L02`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Show concurrent transactions and why isolation changes correctness and throughput.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **read committed and repeatable read.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **serializable isolation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **row/predicate locks.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **deadlocks and transaction duration.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: read committed and repeatable read; serializable isolation.
3. Work through: Trace concurrent inventory updates and identify lost-update or oversell.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Trace concurrent inventory updates and identify lost-update or oversell.

**Practical application:** Create transaction schedule showing a race and fix.

**Common misconceptions:**
- Hold locks during external call.
- Retry deadlock without idempotency.

**Knowledge checks:**
1. What is lost update?
2. Why can isolation reduce throughput?

**Expected competency:** Learner can explain read committed and repeatable read and serializable isolation and apply them to the stated scenario.

**SVG asset:** `chapters/07-database-internals-and-query-performance/assets/svg/02-transactions-locks-and-isolation-anomalies.svg`  
**Visual purpose:** Two transaction schedule showing shared-row conflict and resolution.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 7.3 — Connection Pools, Query Patterns and Resource Saturation

**Lesson ID:** `SYSTEM-DESIGN-CH07-L03`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Explain DB connection lifecycle and query amplification from inefficient access patterns.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **connection pool lifecycle.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **N+1 and batch access.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **pagination and bounded queries.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **DB CPU, I/O and connection limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: connection pool lifecycle; N+1 and batch access.
3. Work through: Diagnose page issuing one query for list and one per row.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Diagnose page issuing one query for list and one per row.

**Practical application:** Refactor N+1 into bounded batch access and discuss trade-off.

**Common misconceptions:**
- Create pool per request.
- Fetch all rows into app memory.

**Knowledge checks:**
1. What does pool exhaustion look like?
2. How should pool size relate to DB limits?

**Expected competency:** Learner can explain connection pool lifecycle and N+1 and batch access and apply them to the stated scenario.

**SVG asset:** `chapters/07-database-internals-and-query-performance/assets/svg/03-connection-pools-query-patterns-and-resource-saturation.svg`  
**Visual purpose:** Pool diagram showing bounded connections and DB execution capacity.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

#### Lesson 7.4 — Measure, Tune and Validate Database Performance

**Lesson ID:** `SYSTEM-DESIGN-CH07-L04`  
**Status:** `in-progress` — full learner-facing draft written; unpublished.  
**Summary:** Use repeatable optimisation with representative data, baselines and regression checks.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **slow-query logs/statistics.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **p95/p99 and throughput.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **representative data and skew.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **benchmark/regression design.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: slow-query logs/statistics; p95/p99 and throughput.
3. Work through: Investigate query that slows for a very large tenant.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Investigate query that slows for a very large tenant.

**Practical application:** Write tuning report with baseline, hypothesis, change and result.

**Common misconceptions:**
- Benchmark tiny data.
- Change multiple variables at once.

**Knowledge checks:**
1. What separates plan regression from saturation?
2. Why does tenant skew matter?

**Expected competency:** Learner can explain slow-query logs/statistics and p95/p99 and throughput and apply them to the stated scenario.

**SVG asset:** `chapters/07-database-internals-and-query-performance/assets/svg/04-measure-tune-and-validate-database-performance.svg`  
**Visual purpose:** Optimisation loop from baseline to plan inspection and validated change.

**Preserved source:** `legacy/published-lessons/05-chapter-5-databases-and-data-modeling.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Indexes, Data Access Paths and Query Plans | 1 | 01-indexes-data-access-paths-and-query-plans.svg | Query path comparing index lookup and scanning rows. |
| Transactions, Locks and Isolation Anomalies | 2 | 02-transactions-locks-and-isolation-anomalies.svg | Two transaction schedule showing shared-row conflict and resolution. |
| Connection Pools, Query Patterns and Resource Saturation | 3 | 03-connection-pools-query-patterns-and-resource-saturation.svg | Pool diagram showing bounded connections and DB execution capacity. |
| Measure, Tune and Validate Database Performance | 4 | 04-measure-tune-and-validate-database-performance.svg | Optimisation loop from baseline to plan inspection and validated change. |

---

### Chapter 8 — Database Scaling, Replication and Partitioning

**Directory:** `chapters/08-database-scaling-replication-and-partitioning/`  
**Difficulty:** Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 7  
**Production status:** `in-progress`; four learner-facing drafts are written and remain unpublished.  
**Purpose:** Study vertical capacity, replicas, lag, partitioning, sharding, hot partitions and data placement.

**Why it matters:** Database scale changes consistency and operations, not just performance.

**Chapter outcomes:**
- Choose query optimisation or scaling strategy.
- Explain replication and freshness.
- Design shard keys and identify skew.
- Plan rebalancing.

**Practical project:** Design a tenant-heavy SaaS scale-out plan.

#### Lesson 8.1 — A Database Bottleneck and the Scaling Decision Tree

**Lesson ID:** `SYSTEM-DESIGN-CH08-L01`  
**Status:** `in-progress`  
**Summary:** Use measurements to choose an intervention before adding replicas or shards.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **vertical scaling and limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **query/index optimisation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **connection/write contention.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **headroom and bottleneck isolation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: vertical scaling and limits; query/index optimisation.
3. Work through: Compare index improvement with a read replica for slow read-heavy DB.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare index improvement with a read replica for slow read-heavy DB.

**Practical application:** Create a decision tree for slow order APIs.

**Common misconceptions:**
- Shard first for every performance problem.
- Ignore recovery/operations.

**Knowledge checks:**
1. Which evidence supports replicas?
2. Why index before sharding?

**Expected competency:** Learner can explain vertical scaling and limits and query/index optimisation and apply them to the stated scenario.

**SVG asset:** `chapters/08-database-scaling-replication-and-partitioning/assets/svg/01-a-database-bottleneck-and-the-scaling-decision-tree.svg`  
**Visual purpose:** Decision tree prioritising measurement and local optimisation before topology complexity.

**Preserved source:** `legacy/published-lessons/06-chapter-6-database-scaling.md` (read-only reference; do not overwrite).

#### Lesson 8.2 — Primary/Replica Replication and Read Consistency

**Lesson ID:** `SYSTEM-DESIGN-CH08-L02`  
**Status:** `in-progress`  
**Summary:** Explain change propagation and how lag affects user-visible behavior.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **primary and replica roles.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **replication log.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **sync versus async replication.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **lag and session consistency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: primary and replica roles; replication log.
3. Work through: User updates profile and immediately reads from lagging replica.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** User updates profile and immediately reads from lagging replica.

**Practical application:** Design routing for profile, analytics and checkout confirmation.

**Common misconceptions:**
- Assume replicas current.
- Read critical values from replicas without policy.

**Knowledge checks:**
1. What is replication lag?
2. When should read use primary?

**Expected competency:** Learner can explain primary and replica roles and replication log and apply them to the stated scenario.

**SVG asset:** `chapters/08-database-scaling-replication-and-partitioning/assets/svg/02-primary-replica-replication-and-read-consistency.svg`  
**Visual purpose:** Replication sequence from primary commit to replica apply and freshness-aware read.

**Preserved source:** `legacy/published-lessons/06-chapter-6-database-scaling.md` (read-only reference; do not overwrite).

#### Lesson 8.3 — Partitioning and Sharding Strategies

**Lesson ID:** `SYSTEM-DESIGN-CH08-L03`  
**Status:** `in-progress`  
**Summary:** Distribute records by workload-aligned key while understanding locality, skew and cross-shard work.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **range/hash/list partitioning.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **shard key and shard map.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **hot partition and skew.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **cross-shard query and transaction.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: range/hash/list partitioning; shard key and shard map.
3. Work through: Partition events by time and tenant records by tenant ID.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Partition events by time and tenant records by tenant ID.

**Practical application:** Select key for multi-tenant documents and analyse whale tenant.

**Common misconceptions:**
- Use low-cardinality keys.
- Assume hash eliminates hotspots.

**Knowledge checks:**
1. What makes shard key useful?
2. What becomes harder after sharding?

**Expected competency:** Learner can explain range/hash/list partitioning and shard key and shard map and apply them to the stated scenario.

**SVG asset:** `chapters/08-database-scaling-replication-and-partitioning/assets/svg/03-partitioning-and-sharding-strategies.svg`  
**Visual purpose:** Dataset mapped by partition key into independent shards.

**Preserved source:** `legacy/published-lessons/06-chapter-6-database-scaling.md` (read-only reference; do not overwrite).

#### Lesson 8.4 — Resharding, Hot Keys and Operational Data Placement

**Lesson ID:** `SYSTEM-DESIGN-CH08-L04`  
**Status:** `in-progress`  
**Summary:** Handle an unbalanced partition scheme and geographic expansion.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **consistent hashing and virtual nodes.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **resharding and migration.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **hot-key mitigation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **data locality and residency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: consistent hashing and virtual nodes; resharding and migration.
3. Work through: Viral product key overloads one shard despite balanced users.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Viral product key overloads one shard despite balanced users.

**Practical application:** Write staged resharding plan and hot-tenant mitigation.

**Common misconceptions:**
- Move all records at once.
- Ignore residency.

**Knowledge checks:**
1. What does consistent hashing reduce?
2. How verify migration?

**Expected competency:** Learner can explain consistent hashing and virtual nodes and resharding and migration and apply them to the stated scenario.

**SVG asset:** `chapters/08-database-scaling-replication-and-partitioning/assets/svg/04-resharding-hot-keys-and-operational-data-placement.svg`  
**Visual purpose:** Resharding sequence from detection through verification and cutover.

**Preserved source:** `legacy/published-lessons/06-chapter-6-database-scaling.md` (read-only reference; do not overwrite).

**Production note:** All four learner manuscripts are drafted (8,348 words total), and their matching SVGs are embedded. Technical review, full SVG XML/render checks, repository validation and preview integration remain outstanding. Do not mark this chapter completed or published yet.

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| A Database Bottleneck and the Scaling Decision Tree | 1 | 01-a-database-bottleneck-and-the-scaling-decision-tree.svg | Decision tree prioritising measurement and local optimisation before topology complexity. |
| Primary/Replica Replication and Read Consistency | 2 | 02-primary-replica-replication-and-read-consistency.svg | Replication sequence from primary commit to replica apply and freshness-aware read. |
| Partitioning and Sharding Strategies | 3 | 03-partitioning-and-sharding-strategies.svg | Dataset mapped by partition key into independent shards. |
| Resharding, Hot Keys and Operational Data Placement | 4 | 04-resharding-hot-keys-and-operational-data-placement.svg | Resharding sequence from detection through verification and cutover. |

---

### Chapter 9 — Caching and Content Delivery

**Directory:** `chapters/09-caching-and-content-delivery/`  
**Difficulty:** Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 8  
**Production status:** `in-progress`; four learner-facing drafts are written and remain unpublished.  
**Purpose:** Design caches across browser, edge, app and data layers. Compare patterns and handle invalidation, staleness, stampedes and cache outage.

**Why it matters:** Caching reduces latency/load but poor cache design can return incorrect data or amplify outages.

**Chapter outcomes:**
- Explain cache key, TTL, hit rate and eviction.
- Choose cache pattern.
- Define freshness/invalidation.
- Mitigate stampede and hot keys.

**Practical project:** Design catalogue caching with separate freshness rules for descriptions and inventory.

#### Lesson 9.1 — Cache Fundamentals, Keys, TTL and Eviction

**Lesson ID:** `SYSTEM-DESIGN-CH09-L01`  
**Status:** `in-progress`  
**Summary:** Explain what is cached, how key locates value and when entries expire or are evicted.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **hit/miss/hit rate.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **cache key/value.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **TTL and freshness.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **LRU/LFU and memory pressure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: hit/miss/hit rate; cache key/value.
3. Work through: Cache product descriptions separately from changing inventory.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Cache product descriptions separately from changing inventory.

**Practical application:** Create keys and TTL rules for profiles, descriptions and shipping quotes.

**Common misconceptions:**
- Use incomplete tenant key.
- Assume TTL guarantees freshness.

**Knowledge checks:**
1. What causes miss?
2. How differs TTL and eviction?

**Expected competency:** Learner can explain hit/miss/hit rate and cache key/value and apply them to the stated scenario.

**SVG asset:** `chapters/09-caching-and-content-delivery/assets/svg/01-cache-fundamentals-keys-ttl-and-eviction.svg`  
**Visual purpose:** Lookup path showing hit/miss, source retrieval and eviction.

**Preserved source:** `legacy/published-lessons/07-chapter-7-caching.md` (read-only reference; do not overwrite).

#### Lesson 9.2 — Cache Placement from Browser to Database

**Lesson ID:** `SYSTEM-DESIGN-CH09-L02`  
**Status:** `in-progress`  
**Summary:** Show how cache layer changes latency, reuse, invalidation and visibility.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **browser and HTTP cache.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **CDN edge.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **local/distributed cache.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **database and OS cache.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: browser and HTTP cache; CDN edge.
3. Work through: Trace image from browser through CDN to object storage.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Trace image from browser through CDN to object storage.

**Practical application:** Map layers for news site and identify unsafe public cache data.

**Common misconceptions:**
- Cache private response at shared edge.
- Assume local caches are shared.

**Knowledge checks:**
1. Which headers affect cache?
2. What data cannot be public cached?

**Expected competency:** Learner can explain browser and HTTP cache and CDN edge and apply them to the stated scenario.

**SVG asset:** `chapters/09-caching-and-content-delivery/assets/svg/02-cache-placement-from-browser-to-database.svg`  
**Visual purpose:** Layered path from browser/CDN through application and database to origin.

**Preserved source:** `legacy/published-lessons/07-chapter-7-caching.md` (read-only reference; do not overwrite).

#### Lesson 9.3 — Read/Write Cache Patterns and Data Flow

**Lesson ID:** `SYSTEM-DESIGN-CH09-L03`  
**Status:** `in-progress`  
**Summary:** Compare cache-aside, read-through, write-through, write-around and write-behind.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **cache-aside/read-through.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **write-through/write-around.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **write-behind.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **write ordering and failure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: cache-aside/read-through; write-through/write-around.
3. Work through: Choose patterns for catalogue, session and click counter.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose patterns for catalogue, session and click counter.

**Practical application:** Draw two read/write flows and explain failure windows.

**Common misconceptions:**
- Treat write-behind as durable by default.
- Use one pattern for all data.

**Knowledge checks:**
1. What on cache-aside miss?
2. What if cache write succeeds but DB fails?

**Expected competency:** Learner can explain cache-aside/read-through and write-through/write-around and apply them to the stated scenario.

**SVG asset:** `chapters/09-caching-and-content-delivery/assets/svg/03-read-write-cache-patterns-and-data-flow.svg`  
**Visual purpose:** Four cache access patterns showing read/write paths and durability risks.

**Preserved source:** `legacy/published-lessons/07-chapter-7-caching.md` (read-only reference; do not overwrite).

#### Lesson 9.4 — Invalidation, Stampedes and Stale-Data Control

**Lesson ID:** `SYSTEM-DESIGN-CH09-L04`  
**Status:** `in-progress`  
**Summary:** Handle freshness, simultaneous misses and cache outages that threaten origin.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **write invalidation/versioned keys.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **stampede and request coalescing.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **stale-while-revalidate.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **origin protection.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: write invalidation/versioned keys; stampede and request coalescing.
3. Work through: Prevent a popular homepage key from stampeding DB at expiry.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Prevent a popular homepage key from stampeding DB at expiry.

**Practical application:** Design fail-open/fail-closed behavior for product availability.

**Common misconceptions:**
- Synchronise every TTL.
- Cache errors indefinitely.

**Knowledge checks:**
1. Why does expiry create stampede?
2. How does coalescing help?

**Expected competency:** Learner can explain write invalidation/versioned keys and stampede and request coalescing and apply them to the stated scenario.

**SVG asset:** `chapters/09-caching-and-content-delivery/assets/svg/04-invalidation-stampedes-and-stale-data-control.svg`  
**Visual purpose:** Freshness flow from expiry to controlled refresh and replacement.

**Preserved source:** `legacy/published-lessons/07-chapter-7-caching.md` (read-only reference; do not overwrite).

**Production note:** All four learner manuscripts are drafted (8,970 words total) and their dedicated SVGs are embedded. Subject-matter review, full SVG XML/render checks, repository validation and preview integration remain outstanding. Do not mark this chapter completed or published yet.

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Cache Fundamentals, Keys, TTL and Eviction | 1 | 01-cache-fundamentals-keys-ttl-and-eviction.svg | Lookup path showing hit/miss, source retrieval and eviction. |
| Cache Placement from Browser to Database | 2 | 02-cache-placement-from-browser-to-database.svg | Layered path from browser/CDN through application and database to origin. |
| Read/Write Cache Patterns and Data Flow | 3 | 03-read-write-cache-patterns-and-data-flow.svg | Four cache access patterns showing read/write paths and durability risks. |
| Invalidation, Stampedes and Stale-Data Control | 4 | 04-invalidation-stampedes-and-stale-data-control.svg | Freshness flow from expiry to controlled refresh and replacement. |

---

### Chapter 10 — Traffic Management and Load Balancing

**Directory:** `chapters/10-traffic-management-and-load-balancing/`  
**Difficulty:** Intermediate  
**Estimated time:** 4 hours  
**Prerequisite:** Chapter 9  
**Production status:** `in-progress`; four learner-facing drafts are written and remain unpublished.  
**Purpose:** Scale application work across instances and manage ingress, routing, discovery, autoscaling and overload.

**Why it matters:** More instances help only when traffic distribution, shared state, health and capacity are managed correctly.

**Chapter outcomes:**
- Explain app scaling.
- Choose balancing/health policy.
- Distinguish proxies/gateways/discovery.
- Design overload protection.

**Practical project:** Design multi-zone stateless API pool with health checks and overload controls.

#### Lesson 10.1 — Stateless Application Servers and Horizontal Scaling

**Lesson ID:** `SYSTEM-DESIGN-CH10-L01`  
**Status:** `in-progress`  
**Summary:** Explain app-server limits and why statelessness enables horizontal scale.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **server resource limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **stateless request handling.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **external session state.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **instance capacity.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: server resource limits; stateless request handling.
3. Work through: Scale login API from one host to four without losing sessions.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Scale login API from one host to four without losing sessions.

**Practical application:** Refactor in-memory sessions to explicit shared state.

**Common misconceptions:**
- Keep session in one process.
- Assume scale-out always helps.

**Knowledge checks:**
1. What makes server stateless?
2. What bottleneck appears next?

**Expected competency:** Learner can explain server resource limits and stateless request handling and apply them to the stated scenario.

**SVG asset:** `chapters/10-traffic-management-and-load-balancing/assets/svg/01-stateless-application-servers-and-horizontal-scaling.svg`  
**Visual purpose:** Stateless app pool where any request reaches healthy instance and state is external.

**Preserved source:** `legacy/published-lessons/08-chapter-8-scaling-application-servers-and-load-balancing.md` (read-only reference; do not overwrite).

#### Lesson 10.2 — Load-Balancing Algorithms, Health and Session Affinity

**Lesson ID:** `SYSTEM-DESIGN-CH10-L02`  
**Status:** `in-progress`  
**Summary:** Compare routing strategies and health signals, including session affinity trade-offs.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **Layer 4 and Layer 7.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **round-robin/least connections.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **weighted/hash routing.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **liveness/readiness.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: Layer 4 and Layer 7; round-robin/least connections.
3. Work through: Route long streams and short requests across differently sized instances.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Route long streams and short requests across differently sized instances.

**Practical application:** Choose policy for heterogeneous cluster.

**Common misconceptions:**
- Treat liveness as readiness.
- Use sticky sessions for all state.

**Knowledge checks:**
1. Why round-robin poor for long requests?
2. How differ liveness and readiness?

**Expected competency:** Learner can explain Layer 4 and Layer 7 and round-robin/least connections and apply them to the stated scenario.

**SVG asset:** `chapters/10-traffic-management-and-load-balancing/assets/svg/02-load-balancing-algorithms-health-and-session-affinity.svg`  
**Visual purpose:** Comparison of traffic distribution strategies for varied request durations.

**Preserved source:** `legacy/published-lessons/08-chapter-8-scaling-application-servers-and-load-balancing.md` (read-only reference; do not overwrite).

#### Lesson 10.3 — Reverse Proxies, Gateways and Service Discovery

**Lesson ID:** `SYSTEM-DESIGN-CH10-L03`  
**Status:** `in-progress`  
**Summary:** Clarify ingress roles and how services locate healthy instances.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **reverse proxy and TLS.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **API gateway responsibilities.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **service registry/discovery.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **north-south/east-west traffic.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: reverse proxy and TLS; API gateway responsibilities.
3. Work through: Design ingress from mobile app through gateway to order service.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design ingress from mobile app through gateway to order service.

**Practical application:** Draw external and internal traffic map.

**Common misconceptions:**
- Put business workflow in gateway.
- Confuse DNS and service discovery.

**Knowledge checks:**
1. What belongs in gateway?
2. What is east-west traffic?

**Expected competency:** Learner can explain reverse proxy and TLS and API gateway responsibilities and apply them to the stated scenario.

**SVG asset:** `chapters/10-traffic-management-and-load-balancing/assets/svg/03-reverse-proxies-gateways-and-service-discovery.svg`  
**Visual purpose:** Ingress and discovery architecture separating edge routing and internal resolution.

**Preserved source:** `legacy/published-lessons/08-chapter-8-scaling-application-servers-and-load-balancing.md` (read-only reference; do not overwrite).

#### Lesson 10.4 — Autoscaling, Backpressure and Overload Protection

**Lesson ID:** `SYSTEM-DESIGN-CH10-L04`  
**Status:** `in-progress`  
**Summary:** Control traffic spikes and overload using admission, queueing and graceful degradation.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **autoscaling/cooldown.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **queue depth and saturation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **rate/concurrency limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **backpressure and load shedding.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: autoscaling/cooldown; queue depth and saturation.
3. Work through: Protect checkout during campaign surge while recommendations degrade.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Protect checkout during campaign surge while recommendations degrade.

**Practical application:** Create overload policy for critical, optional and background work.

**Common misconceptions:**
- Allow unbounded queues.
- Retry aggressively under overload.

**Knowledge checks:**
1. Why queue depth useful?
2. Backpressure versus load shedding?

**Expected competency:** Learner can explain autoscaling/cooldown and queue depth and saturation and apply them to the stated scenario.

**SVG asset:** `chapters/10-traffic-management-and-load-balancing/assets/svg/04-autoscaling-backpressure-and-overload-protection.svg`  
**Visual purpose:** Control loop with admission, scale-out and graceful degradation.

**Preserved source:** `legacy/published-lessons/08-chapter-8-scaling-application-servers-and-load-balancing.md` (read-only reference; do not overwrite).

**Production note:** All four learner manuscripts are drafted (7,744 words total) and their dedicated SVGs are embedded. Subject-matter review, full SVG XML/render checks, repository validation and preview integration remain outstanding. Do not mark this chapter completed or published yet.

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Stateless Application Servers and Horizontal Scaling | 1 | 01-stateless-application-servers-and-horizontal-scaling.svg | Stateless app pool where any request reaches healthy instance and state is external. |
| Load-Balancing Algorithms, Health and Session Affinity | 2 | 02-load-balancing-algorithms-health-and-session-affinity.svg | Comparison of traffic distribution strategies for varied request durations. |
| Reverse Proxies, Gateways and Service Discovery | 3 | 03-reverse-proxies-gateways-and-service-discovery.svg | Ingress and discovery architecture separating edge routing and internal resolution. |
| Autoscaling, Backpressure and Overload Protection | 4 | 04-autoscaling-backpressure-and-overload-protection.svg | Control loop with admission, scale-out and graceful degradation. |

---

### Chapter 11 — Asynchronous Messaging and Event-Driven Design

**Directory:** `chapters/11-asynchronous-messaging-and-event-driven-design/`  
**Difficulty:** Intermediate  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 10  
**Purpose:** Design queues, topics and streams with realistic delivery, retries, ordering, deduplication, outbox and saga patterns.

**Why it matters:** Async work improves responsiveness but introduces delayed results, duplicates and operational complexity.

**Chapter outcomes:**
- Choose messaging model.
- Explain delivery guarantees.
- Design resilient consumers.
- Use outbox/saga patterns.

**Practical project:** Design order workflow across DB, payment and notifications with retry and compensation.

#### Lesson 11.1 — Synchronous Calls, Queues and Asynchronous Work

**Lesson ID:** `SYSTEM-DESIGN-CH11-L01`  
**Status:** `in-progress` — learner-facing draft written; unpublished.  
**Summary:** Identify when work should leave request path and how queue changes coupling/failure.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **blocking and non-blocking work.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **producer/consumer queue.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **acknowledgement.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **eventual completion.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: blocking and non-blocking work; producer/consumer queue.
3. Work through: Send receipt after order creation without blocking checkout.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Send receipt after order creation without blocking checkout.

**Practical application:** Model pending completion and user notification.

**Common misconceptions:**
- Treat enqueue as business completion.
- Hide pending state.

**Knowledge checks:**
1. When return 202?
2. What does queue acceptance guarantee?

**Expected competency:** Learner can explain blocking and non-blocking work and producer/consumer queue and apply them to the stated scenario.

**SVG asset:** `chapters/11-asynchronous-messaging-and-event-driven-design/assets/svg/01-synchronous-calls-queues-and-asynchronous-work.svg`  
**Visual purpose:** Request-to-worker sequence separating immediate acceptance from eventual completion.

**Preserved source:** `legacy/published-lessons/09-chapter-9-asynchronous-systems-and-message-queues.md` (read-only reference; do not overwrite).

#### Lesson 11.2 — Queues, Topics, Events and Streams

**Lesson ID:** `SYSTEM-DESIGN-CH11-L02`  
**Status:** `in-progress` — learner-facing draft written; unpublished.  
**Summary:** Compare message delivery models for tasks, fan-out and replay.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **queue versus topic.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **publish/subscribe.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **event log and offsets.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **schema and retention.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: queue versus topic; publish/subscribe.
3. Work through: Choose queue for image resizing, topic for order events, stream for analytics.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose queue for image resizing, topic for order events, stream for analytics.

**Practical application:** Design topics and groups for order, payment and shipment events.

**Common misconceptions:**
- Assume global event order.
- Change event schema incompatibly.

**Knowledge checks:**
1. Queue versus topic?
2. When is replay useful?

**Expected competency:** Learner can explain queue versus topic and publish/subscribe and apply them to the stated scenario.

**SVG asset:** `chapters/11-asynchronous-messaging-and-event-driven-design/assets/svg/02-queues-topics-events-and-streams.svg`  
**Visual purpose:** Producer publishes to topic consumed by independent groups with retained log.

**Preserved source:** `legacy/published-lessons/09-chapter-9-asynchronous-systems-and-message-queues.md` (read-only reference; do not overwrite).

#### Lesson 11.3 — Delivery Semantics, Retries, Ordering and Dead Letters

**Lesson ID:** `SYSTEM-DESIGN-CH11-L03`  
**Status:** `in-progress` — learner-facing draft written; unpublished.  
**Summary:** Handle duplicates, poison messages, retries and ordering constraints realistically.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **at-most/at-least once.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **acknowledgement/redelivery.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **partition ordering.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **backoff and dead-letter.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: at-most/at-least once; acknowledgement/redelivery.
3. Work through: Consumer charges payment but crashes before acknowledgement.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Consumer charges payment but crashes before acknowledgement.

**Practical application:** Specify duplicate, malformed and transient failure behavior.

**Common misconceptions:**
- Claim exactly once without boundary.
- Retry poison forever.

**Knowledge checks:**
1. Why can handler receive same message?
2. When dead-letter?

**Expected competency:** Learner can explain at-most/at-least once and acknowledgement/redelivery and apply them to the stated scenario.

**SVG asset:** `chapters/11-asynchronous-messaging-and-event-driven-design/assets/svg/03-delivery-semantics-retries-ordering-and-dead-letters.svg`  
**Visual purpose:** Message state machine with acknowledgement, bounded retry and dead-letter outcome.

**Preserved source:** `legacy/published-lessons/09-chapter-9-asynchronous-systems-and-message-queues.md` (read-only reference; do not overwrite).

#### Lesson 11.4 — Outbox, Sagas and Long-Running Workflows

**Lesson ID:** `SYSTEM-DESIGN-CH11-L04`  
**Status:** `in-progress` — learner-facing draft written; unpublished.  
**Summary:** Coordinate operations across DB, broker and services without pretending one ACID transaction spans all.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **dual-write problem.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **transactional outbox/relay.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **saga orchestration/choreography.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **compensation and workflow state.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: dual-write problem; transactional outbox/relay.
3. Work through: Place order, reserve stock and charge payment; handle payment decline.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Place order, reserve stock and charge payment; handle payment decline.

**Practical application:** Design saga with explicit states and operator intervention.

**Common misconceptions:**
- Publish before commit.
- Assume compensation is rollback.

**Knowledge checks:**
1. Why is dual-write dangerous?
2. What does outbox provide?

**Expected competency:** Learner can explain dual-write problem and transactional outbox/relay and apply them to the stated scenario.

**SVG asset:** `chapters/11-asynchronous-messaging-and-event-driven-design/assets/svg/04-outbox-sagas-and-long-running-workflows.svg`  
**Visual purpose:** Outbox and saga linking atomic persistence, relay, consumers and business states.

**Preserved source:** `legacy/published-lessons/09-chapter-9-asynchronous-systems-and-message-queues.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Synchronous Calls, Queues and Asynchronous Work | 1 | 01-synchronous-calls-queues-and-asynchronous-work.svg | Request-to-worker sequence separating immediate acceptance from eventual completion. |
| Queues, Topics, Events and Streams | 2 | 02-queues-topics-events-and-streams.svg | Producer publishes to topic consumed by independent groups with retained log. |
| Delivery Semantics, Retries, Ordering and Dead Letters | 3 | 03-delivery-semantics-retries-ordering-and-dead-letters.svg | Message state machine with acknowledgement, bounded retry and dead-letter outcome. |
| Outbox, Sagas and Long-Running Workflows | 4 | 04-outbox-sagas-and-long-running-workflows.svg | Outbox and saga linking atomic persistence, relay, consumers and business states. |

---

### Chapter 12 — Distributed Systems Fundamentals

**Directory:** `chapters/12-distributed-systems-fundamentals/`  
**Difficulty:** Intermediate  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 11  
**Purpose:** Introduce independent node failure, network uncertainty, time, ordering, replication and coordination.

**Why it matters:** Distributed components lack perfect shared memory/clock; designers must reason about uncertainty.

**Chapter outcomes:**
- Explain partial failure.
- Distinguish timeout, delay and partition.
- Describe causality, leader and quorum.
- Explain CAP accurately.

**Practical project:** Annotate replicated service across three nodes during delay, partition, loss and recovery.

#### Lesson 12.1 — Nodes, Networks and Partial Failure

**Lesson ID:** `SYSTEM-DESIGN-CH12-L01`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Explain why multi-node systems can be partly healthy and why remote calls differ from local ones.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **independent nodes and links.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **latency/loss/partition.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **failure detection.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **retry ambiguity.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: independent nodes and links; latency/loss/partition.
3. Work through: Payment request times out after processor accepted the charge.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Payment request times out after processor accepted the charge.

**Practical application:** Draw three-node system and annotate outcomes when one link fails.

**Common misconceptions:**
- Treat timeout as cancellation.
- Assume remote state instantly visible.

**Knowledge checks:**
1. Why is timeout ambiguous?
2. What is partial failure?

**Expected competency:** Learner can explain independent nodes and links and latency/loss/partition and apply them to the stated scenario.

**SVG asset:** `chapters/12-distributed-systems-fundamentals/assets/svg/01-nodes-networks-and-partial-failure.svg`  
**Visual purpose:** A broken network path isolates some running nodes while others remain available.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

#### Lesson 12.2 — Replication, Availability and Consistency Models

**Lesson ID:** `SYSTEM-DESIGN-CH12-L02`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Explain replicated state and guarantees users observe when reads reach different nodes.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **replica and replication lag.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **read-your-writes/monotonic reads.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **strong versus eventual consistency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **availability when degraded.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: replica and replication lag; read-your-writes/monotonic reads.
3. Work through: Compare consistency needs of a social feed and account balance.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare consistency needs of a social feed and account balance.

**Practical application:** Create consistency table for four product features.

**Common misconceptions:**
- Treat eventual as no consistency.
- Ignore session guarantees.

**Knowledge checks:**
1. What does read-your-writes guarantee?
2. Which feature needs stronger freshness?

**Expected competency:** Learner can explain replica and replication lag and read-your-writes/monotonic reads and apply them to the stated scenario.

**SVG asset:** `chapters/12-distributed-systems-fundamentals/assets/svg/02-replication-availability-and-consistency-models.svg`  
**Visual purpose:** Comparison of consistency guarantees and user-visible behavior.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

#### Lesson 12.3 — Time, Ordering, Causality and Leader Coordination

**Lesson ID:** `SYSTEM-DESIGN-CH12-L03`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Explain clock disagreement and how systems reason about order, leadership and agreement.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **clock skew and monotonic time.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **happens-before/logical clocks.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **leader election and leases.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **quorum purpose.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: clock skew and monotonic time; happens-before/logical clocks.
3. Work through: Order events across two data centres without trusting wall clocks.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Order events across two data centres without trusting wall clocks.

**Practical application:** Annotate events as causal, concurrent or unknown.

**Common misconceptions:**
- Sort only by timestamps.
- Treat consensus as replication.

**Knowledge checks:**
1. What is happens-before?
2. What does quorum do?

**Expected competency:** Learner can explain clock skew and monotonic time and happens-before/logical clocks and apply them to the stated scenario.

**SVG asset:** `chapters/12-distributed-systems-fundamentals/assets/svg/03-time-ordering-causality-and-leader-coordination.svg`  
**Visual purpose:** Distributed timeline distinguishing local order, causality and concurrent events.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

#### Lesson 12.4 — Network Partitions, CAP and Quorum Reasoning

**Lesson ID:** `SYSTEM-DESIGN-CH12-L04`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Connect partition trade-offs to decisions for replicated data.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **partition condition.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **consistency and availability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **read/write quorum overlap.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **degraded mode and recovery.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: partition condition; consistency and availability.
3. Work through: Choose partition behavior for shopping cart and account balance.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose partition behavior for shopping cart and account balance.

**Practical application:** Write partition decision record for regional profile service.

**Common misconceptions:**
- Treat CAP as permanent choice of two.
- Assume quorum solves every conflict.

**Knowledge checks:**
1. When is CAP relevant?
2. What is safer for ledger?

**Expected competency:** Learner can explain partition condition and consistency and availability and apply them to the stated scenario.

**SVG asset:** `chapters/12-distributed-systems-fundamentals/assets/svg/04-network-partitions-cap-and-quorum-reasoning.svg`  
**Visual purpose:** Decision matrix showing rejection or potentially stale reads during a network split.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Nodes, Networks and Partial Failure | 1 | 01-nodes-networks-and-partial-failure.svg | A broken network path isolates some running nodes while others remain available. |
| Replication, Availability and Consistency Models | 2 | 02-replication-availability-and-consistency-models.svg | Comparison of consistency guarantees and user-visible behavior. |
| Time, Ordering, Causality and Leader Coordination | 3 | 03-time-ordering-causality-and-leader-coordination.svg | Distributed timeline distinguishing local order, causality and concurrent events. |
| Network Partitions, CAP and Quorum Reasoning | 4 | 04-network-partitions-cap-and-quorum-reasoning.svg | Decision matrix showing rejection or potentially stale reads during a network split. |

---

### Chapter 13 — Consistency, Transactions and Coordination Patterns

**Directory:** `chapters/13-consistency-transactions-and-coordination-patterns/`  
**Difficulty:** Advanced  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 12  
**Purpose:** Deepen correctness using transaction boundaries, consistency, idempotency, locks, sagas, CQRS and event sourcing.

**Why it matters:** Business invariants span concurrent requests and services; correctness requires a precise guarantee and correct mechanism.

**Chapter outcomes:**
- Choose transaction boundaries.
- Compare consistency models.
- Design coordination and deduplication.
- Evaluate CQRS/event sourcing.

**Practical project:** Model inventory/payment using reservations, outbox and idempotent consumers.

#### Lesson 13.1 — Transactions Across Boundaries: ACID, Sagas and Invariants

**Lesson ID:** `SYSTEM-DESIGN-CH13-L01`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Compare local transaction with workflows spanning independent services.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **local ACID boundary.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **distributed transaction constraints.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **saga and compensation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **reservation state.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: local ACID boundary; distributed transaction constraints.
3. Work through: Reserve inventory, authorise payment and confirm shipment across services.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Reserve inventory, authorise payment and confirm shipment across services.

**Practical application:** Draw booking saga with compensation on partial failure.

**Common misconceptions:**
- Assume saga rewinds history.
- Forget compensation is new action.

**Knowledge checks:**
1. Which invariant belongs in one DB transaction?
2. What if compensation fails?

**Expected competency:** Learner can explain local ACID boundary and distributed transaction constraints and apply them to the stated scenario.

**SVG asset:** `chapters/13-consistency-transactions-and-coordination-patterns/assets/svg/01-transactions-across-boundaries-acid-sagas-and-invariants.svg`  
**Visual purpose:** Saga state machine with forward actions and compensation.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

#### Lesson 13.2 — Consistency Guarantees and Session Semantics

**Lesson ID:** `SYSTEM-DESIGN-CH13-L02`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Make consistency concrete by describing observations after writes/concurrent operations.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **linearizability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **sequential consistency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **eventual convergence.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **read-your-writes and monotonic reads.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: linearizability; sequential consistency.
3. Work through: Choose guarantees for balance, likes, comments and settings.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Choose guarantees for balance, likes, comments and settings.

**Practical application:** Classify read/write histories against consistency models.

**Common misconceptions:**
- Treat eventual as latency guarantee.
- Claim linearizability from replication alone.

**Knowledge checks:**
1. What does linearizability add?
2. What does monotonic reads prevent?

**Expected competency:** Learner can explain linearizability and sequential consistency and apply them to the stated scenario.

**SVG asset:** `chapters/13-consistency-transactions-and-coordination-patterns/assets/svg/02-consistency-guarantees-and-session-semantics.svg`  
**Visual purpose:** History timeline comparing writes, concurrent updates, session reads and convergence.

**Preserved source:** `legacy/published-lessons/10-chapter-10-distributed-systems-fundamentals.md` (read-only reference; do not overwrite).

#### Lesson 13.3 — Idempotency, Deduplication, Locks and Coordination

**Lesson ID:** `SYSTEM-DESIGN-CH13-L03`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Teach coordination and why explicit ownership/idempotent operations are often safer.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **idempotency keys/fingerprints.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **dedup state and retention.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **distributed locks and leases.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **fencing tokens.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: idempotency keys/fingerprints; dedup state and retention.
3. Work through: Protect payment capture from duplicate events and stale lock holders.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Protect payment capture from duplicate events and stale lock holders.

**Practical application:** Design scheduled job that must not overlap across workers.

**Common misconceptions:**
- Assume lock cannot expire while process paused.
- Keep dedup forever.

**Knowledge checks:**
1. What if owner resumes after expiry?
2. Why reject same key with different payload?

**Expected competency:** Learner can explain idempotency keys/fingerprints and dedup state and retention and apply them to the stated scenario.

**SVG asset:** `chapters/13-consistency-transactions-and-coordination-patterns/assets/svg/03-idempotency-deduplication-locks-and-coordination.svg`  
**Visual purpose:** Lock sequence shows stale owner risk and fencing protection.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 13.4 — CQRS, Event Sourcing and Materialised Views

**Lesson ID:** `SYSTEM-DESIGN-CH13-L04`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Introduce command/query separation and event history and assess operational complexity.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **command/query model.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **event store and aggregate.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **projection/read model.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **replay and schema evolution.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: command/query model; event store and aggregate.
3. Work through: Build account read model from debit/credit events.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Build account read model from debit/credit events.

**Practical application:** Create command model, event list and projection for order tracking.

**Common misconceptions:**
- Use event sourcing for simple CRUD.
- Forget projection rebuild.

**Knowledge checks:**
1. What does CQRS separate?
2. How rebuild a materialised view?

**Expected competency:** Learner can explain command/query model and event store and aggregate and apply them to the stated scenario.

**SVG asset:** `chapters/13-consistency-transactions-and-coordination-patterns/assets/svg/04-cqrs-event-sourcing-and-materialised-views.svg`  
**Visual purpose:** CQRS separates commands and durable events from asynchronous projections.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Transactions Across Boundaries: ACID, Sagas and Invariants | 1 | 01-transactions-across-boundaries-acid-sagas-and-invariants.svg | Saga state machine with forward actions and compensation. |
| Consistency Guarantees and Session Semantics | 2 | 02-consistency-guarantees-and-session-semantics.svg | History timeline comparing writes, concurrent updates, session reads and convergence. |
| Idempotency, Deduplication, Locks and Coordination | 3 | 03-idempotency-deduplication-locks-and-coordination.svg | Lock sequence shows stale owner risk and fencing protection. |
| CQRS, Event Sourcing and Materialised Views | 4 | 04-cqrs-event-sourcing-and-materialised-views.svg | CQRS separates commands and durable events from asynchronous projections. |

---

### Chapter 14 — Reliability, Resilience and Disaster Recovery

**Directory:** `chapters/14-reliability-resilience-and-disaster-recovery/`  
**Difficulty:** Intermediate–Advanced  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 13  
**Purpose:** Design for component failure, recovery and graceful degradation through fault domains, timeouts, retries, circuit breakers, bulkheads, backups and RPO/RTO.

**Why it matters:** Reliability requires explicit failure handling, bounded dependencies, tested recovery and measurable objectives.

**Chapter outcomes:**
- Identify single points of failure.
- Use resilience patterns safely.
- Distinguish availability/durability/recovery.
- Define recovery and degradation behavior.

**Practical project:** Create failure/recovery plan for orders, DB, payment and broker across zones.

#### Lesson 14.1 — Failure Models, Redundancy and Fault Domains

**Lesson ID:** `SYSTEM-DESIGN-CH14-L01`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Classify failures and show why redundancy must span independent domains.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **fault, error and failure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **single point of failure.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **fault domains and replicas.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **active-active/passive.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: fault, error and failure; single point of failure.
3. Work through: Review three-instance service dependent on one DB and gateway.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Review three-instance service dependent on one DB and gateway.

**Practical application:** Create login-service fault tree and propose redundancy.

**Common misconceptions:**
- Count replicas without domain diversity.
- Confuse balancing and failover.

**Knowledge checks:**
1. Why aren't two same-zone instances enough?
2. What remains a single point?

**Expected competency:** Learner can explain fault, error and failure and single point of failure and apply them to the stated scenario.

**SVG asset:** `chapters/14-reliability-resilience-and-disaster-recovery/assets/svg/01-failure-models-redundancy-and-fault-domains.svg`  
**Visual purpose:** Multi-zone topology highlights independent instances and shared dependencies.

**Preserved source:** `legacy/published-lessons/11-chapter-11-reliability-fault-tolerance-and-disaster-recovery.md` (read-only reference; do not overwrite).

#### Lesson 14.2 — Timeouts, Retries, Circuit Breakers and Bulkheads

**Lesson ID:** `SYSTEM-DESIGN-CH14-L02`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Bound dependency calls so one failed service cannot exhaust the system.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **deadline propagation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **exponential backoff and jitter.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **circuit-breaker states.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **bulkhead and fallback.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: deadline propagation; exponential backoff and jitter.
3. Work through: Recommendation slows while checkout must stay available.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Recommendation slows while checkout must stay available.

**Practical application:** Define dependency policies for payment, search and optional recommendations.

**Common misconceptions:**
- Retry at every layer.
- Retry without deadline/idempotency.

**Knowledge checks:**
1. Why can retries amplify outage?
2. What does half-open test?

**Expected competency:** Learner can explain deadline propagation and exponential backoff and jitter and apply them to the stated scenario.

**SVG asset:** `chapters/14-reliability-resilience-and-disaster-recovery/assets/svg/02-timeouts-retries-circuit-breakers-and-bulkheads.svg`  
**Visual purpose:** Circuit breaker state machine with threshold, open interval and recovery probe.

**Preserved source:** `legacy/published-lessons/11-chapter-11-reliability-fault-tolerance-and-disaster-recovery.md` (read-only reference; do not overwrite).

#### Lesson 14.3 — Backups, Replication and Disaster Recovery Objectives

**Lesson ID:** `SYSTEM-DESIGN-CH14-L03`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Separate availability from recoverability and define business-aligned objectives.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **backup and restore verification.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **point-in-time recovery.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **RPO and RTO.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **regional disaster and failover.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: backup and restore verification; point-in-time recovery.
3. Work through: Recover orders DB after accidental deletion and region failure.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Recover orders DB after accidental deletion and region failure.

**Practical application:** Write runbook with backup frequency, RPO, RTO and validation.

**Common misconceptions:**
- Assume replication prevents deletion.
- Call untested backup a plan.

**Knowledge checks:**
1. How differ RPO/RTO?
2. What proves backup usable?

**Expected competency:** Learner can explain backup and restore verification and point-in-time recovery and apply them to the stated scenario.

**SVG asset:** `chapters/14-reliability-resilience-and-disaster-recovery/assets/svg/03-backups-replication-and-disaster-recovery-objectives.svg`  
**Visual purpose:** Recovery timeline relates backup points, data loss and restore work.

**Preserved source:** `legacy/published-lessons/11-chapter-11-reliability-fault-tolerance-and-disaster-recovery.md` (read-only reference; do not overwrite).

#### Lesson 14.4 — Graceful Degradation, Error Budgets and Resilience Testing

**Lesson ID:** `SYSTEM-DESIGN-CH14-L04`  
**Status:** `in-progress` — learner-facing manuscript drafted; unpublished.  
**Summary:** Connect reliability targets to safe degraded behavior and failure experiments.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **degraded modes and priority.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **SLI/SLO/error budget.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **fault injection and chaos.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **recovery validation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: degraded modes and priority; SLI/SLO/error budget.
3. Work through: Keep checkout safe when recommendations/reviews are down.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Keep checkout safe when recommendations/reviews are down.

**Practical application:** Create guarded broker-outage game-day with hypothesis and rollback.

**Common misconceptions:**
- Degrade payment correctness.
- Run chaos without guardrails.

**Knowledge checks:**
1. Which features may degrade?
2. What proves experiment succeeded?

**Expected competency:** Learner can explain degraded modes and priority and SLI/SLO/error budget and apply them to the stated scenario.

**SVG asset:** `chapters/14-reliability-resilience-and-disaster-recovery/assets/svg/04-graceful-degradation-error-budgets-and-resilience-testing.svg`  
**Visual purpose:** Graceful degradation protects critical path while optional features are disabled.

**Preserved source:** `legacy/published-lessons/11-chapter-11-reliability-fault-tolerance-and-disaster-recovery.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Failure Models, Redundancy and Fault Domains | 1 | 01-failure-models-redundancy-and-fault-domains.svg | Multi-zone topology highlights independent instances and shared dependencies. |
| Timeouts, Retries, Circuit Breakers and Bulkheads | 2 | 02-timeouts-retries-circuit-breakers-and-bulkheads.svg | Circuit breaker state machine with threshold, open interval and recovery probe. |
| Backups, Replication and Disaster Recovery Objectives | 3 | 03-backups-replication-and-disaster-recovery-objectives.svg | Recovery timeline relates backup points, data loss and restore work. |
| Graceful Degradation, Error Budgets and Resilience Testing | 4 | 04-graceful-degradation-error-budgets-and-resilience-testing.svg | Graceful degradation protects critical path while optional features are disabled. |

---

### Chapter 15 — Edge Networking and Production Infrastructure

**Directory:** `chapters/15-edge-networking-and-production-infrastructure/`  
**Difficulty:** Intermediate  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 14  
**Purpose:** Understand DNS routing, CDN, proxies, L4/L7 balancers, gateways, WAF, network segmentation, NAT, TLS termination and service mesh.

**Why it matters:** Production traffic crosses layers affecting performance, security, availability and cost.

**Chapter outcomes:**
- Trace north-south/east-west traffic.
- Distinguish edge responsibilities.
- Explain network isolation and egress.
- Select infrastructure layout.

**Practical project:** Draw secure network for public API with CDN/WAF/gateway/private app and data subnets.

#### Lesson 15.1 — DNS Routing, Anycast and Content Delivery Networks

**Lesson ID:** `SYSTEM-DESIGN-CH15-L01`  
**Status:** `in-progress` — revised learner-facing manuscript drafted; unpublished.  
**Summary:** Trace recursive DNS resolution, TTL caching, DNS traffic steering, Anycast and CDN hit/miss behavior. Design separate cache policies for reusable public assets and authenticated account data, then estimate origin load from a stated hit ratio.

**Learning objectives:**
- trace a lookup through a recursive resolver to an authoritative answer and explain TTL effects on migration and failover;
- distinguish DNS traffic steering from Anycast packet routing;
- trace a CDN request through edge cache, optional origin shield and origin;
- design a cache key and privacy policy for public and identity-specific responses;
- calculate edge hits and origin misses and identify stale-answer, cache-stampede and private-cache failure modes.

**Topic-by-topic concept coverage:**
1. **DNS routing and TTL:** recursive and authoritative resolution; A/AAAA/CNAME records; resolver and client caching; TTL and negative caching; weighted, geographic, latency and health-aware policies; DNS migration sequence and stale-connection limitations.
2. **Anycast and proximity:** shared prefix announcements; BGP route selection; POP reachability versus application health; route convergence; stateful connection caveats; coexistence of DNS steering and Anycast.
3. **CDN edge and origin:** cache hit/miss path; origin fetch; request collapsing; origin shielding; cache-control directives; revalidation, purge and prewarming; origin protection and cold-cache load.
4. **Cache keys and privacy:** URL/path/query/header/cookie dimensions; Vary behavior; public immutable versioned assets; private/no-store policies for sensitive data; cache-key fragmentation and cross-user leakage.

**Teaching sequence:**
1. Trace hostname resolution and explain which components cache DNS answers.
2. Compare DNS steering and Anycast, then explain why neither guarantees nearest application capacity.
3. Walk a cache hit and cache miss through an edge POP, origin shield and origin.
4. Design a privacy-aware cache key/policy and calculate origin requests from an assumed hit ratio.
5. Diagnose stale DNS, cache stampede, cache-key leakage and unhealthy-origin behavior.

**Worked demonstration:** Deliver eight million public product-image requests/day through a CDN while keeping 400,000 daily authenticated account API requests outside shared public caching. Assume a 90% image hit ratio; calculate edge and origin request rates and inspect a ten-times burst.

**Practical application:** Draw the browser→resolver→DNS/routing→edge→shield→origin path. Create a policy matrix for versioned assets and account endpoints, including audience, cache key, TTL, invalidation, privacy and origin access.

**Common misconceptions:**
- Geographic DNS always selects the physically nearest or fastest region.
- Lowering TTL instantly moves all existing clients to the new origin.
- Anycast reachability proves application readiness.
- Every GET response is safe for public caching.
- A CDN removes the need to capacity-plan the origin miss path.

**Knowledge checks:**
1. Why can a DNS change continue to reach an old origin after the record is updated?
2. What is the distinction between DNS steering and Anycast?
3. Why is cache hit ratio not evidence that an authenticated response is safe to share?
4. What does origin shielding or request collapsing protect?

**Expected competency:** Learner can explain DNS/Anycast/CDN responsibilities, produce public/private caching policies, calculate origin impact and diagnose failover or cache correctness risks.

**SVG asset:** `chapters/15-edge-networking-and-production-infrastructure/assets/svg/01-dns-routing-anycast-and-content-delivery-networks.svg`  
**Visual purpose:** User region, DNS/Anycast selection, edge POP, origin shield and origin service.

**Preserved source:** `legacy/published-lessons/12-chapter-12-network-edge-and-infrastructure-components.md` (read-only reference; do not overwrite).

#### Lesson 15.2 — L4/L7 Load Balancers, Reverse Proxies and API Gateways

**Lesson ID:** `SYSTEM-DESIGN-CH15-L02`  
**Status:** `in-progress` — revised learner-facing manuscript drafted; unpublished.  
**Summary:** Compare L4 connection distribution with L7 HTTP routing, trace reverse-proxy upstream selection and API gateway policy, and identify TLS and trusted-header boundaries on a real request path.

**Learning objectives:**
- distinguish transport-layer connection routing from application-layer request routing;
- select L4 or L7 based on protocol, routing metadata and TLS requirements;
- explain reverse-proxy responsibilities, upstream pools, readiness and connection draining;
- assign authentication/quota policy to the gateway and business invariants to the owning service;
- design separate TLS legs, trusted proxy metadata and safe retry behavior.

**Topic-by-topic concept coverage:**
1. **Layer 4 vs Layer 7:** source/destination/protocol/port versus host/path/header/cookie; TCP/UDP connection distribution; HTTP-aware routing; pass-through versus TLS termination; parsing and failure trade-offs.
2. **Reverse proxy and upstream:** forward versus reverse proxy; backend pools and selection; connection reuse; health/readiness/startup checks; slow draining; request-size limits; timeout and backpressure behavior.
3. **API gateway policy:** token/API-key validation; quotas and rate limits; request validation and protocol mediation; cross-cutting ingress policy versus business rules owned by the domain service; gateway bottleneck and failure-domain risks.
4. **TLS termination and trusted headers:** client-to-edge and edge-to-service TLS legs; backend TLS/mTLS; Forwarded/X-Forwarded-For trust; stripping/overwriting client-supplied values; idempotency and bounded retries for writes.

**Teaching sequence:**
1. Compare L4 and L7 using a public API that routes catalogue, orders and payments.
2. Trace reverse-proxy upstream selection and distinguish liveness from readiness.
3. Place gateway authentication and quotas at ingress while keeping order/payment rules in owning services.
4. Draw each TLS leg and define how the trusted proxy establishes client metadata.
5. Analyse a backend timeout, unhealthy upstream and retry of a non-idempotent POST.

**Worked demonstration:** Route a single API hostname to catalogue, orders and payment services. Show a request from client DNS/TLS through gateway policy and upstream service, including a safe unhealthy-service response.

**Practical application:** Submit an ingress diagram, route table, TLS trust-boundary map, forwarding-header policy and a failure/retry table.

**Common misconceptions:**
- L4 and L7 differ only in speed rather than in the information used for routing.
- The gateway should own every business rule.
- Public HTTPS proves that internal hops are encrypted.
- Forwarding headers supplied by clients are trustworthy.
- Every proxy timeout or 5xx is safe to retry.

**Knowledge checks:**
1. When is L4 routing sufficient and when does L7 add value?
2. Why is order eligibility owned by an application domain service rather than gateway config?
3. What trust boundary is created by TLS termination?
4. Why must a proxy retry policy account for idempotency?

**Expected competency:** Learner can design a proportionate ingress stack and explain routing, proxy, gateway, TLS, identity and retry boundaries.

**SVG asset:** `chapters/15-edge-networking-and-production-infrastructure/assets/svg/02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg`  
**Visual purpose:** L4 balancer, L7 proxy, API gateway and application-service responsibilities.

**Preserved source:** `legacy/published-lessons/12-chapter-12-network-edge-and-infrastructure-components.md` (read-only reference; do not overwrite).

#### Lesson 15.3 — Private Networks, Firewalls, Subnets and NAT

**Lesson ID:** `SYSTEM-DESIGN-CH15-L03`  
**Status:** `in-progress` — revised learner-facing manuscript drafted; unpublished.  
**Summary:** Place public ingress, private application and worker workloads, and isolated data services into network tiers. Write least-privilege route and firewall rules, design NAT/private-endpoint egress and troubleshoot failed dependency connections.

**Learning objectives:**
- explain VPC, subnet, CIDR, route table and next-hop responsibilities;
- distinguish public, private and isolated subnet behavior from names and labels;
- create a least-privilege access matrix for gateway, application, worker and data tiers;
- compare stateful workload firewall and stateless subnet ACL behavior;
- design controlled IPv4 NAT/egress and understand provider-specific IPv6/private-endpoint differences.

**Topic-by-topic concept coverage:**
1. **VPC/subnet:** virtual network address space; subnet CIDRs; availability-zone placement; public/private/isolated routing; address assignment; connected networks and the danger of relying on names alone.
2. **Route tables and security groups:** destination prefix→next hop; longest-prefix matching; route versus permission; AWS stateful security groups as a provider-specific example; least-privilege workload rules.
3. **Firewalls and ACLs:** source/destination/protocol/port/direction; stateful versus stateless behavior; return-flow requirements; default-deny rollout; flow logs and rule ownership.
4. **NAT and outbound access:** source translation for private IPv4 egress; return traffic; no unsolicited inbound path; NAT availability and cost; outbound proxies, egress filtering, private service endpoints and separate IPv6 controls.

**Teaching sequence:**
1. Design public ingress, private API/worker and private data subnets.
2. Trace route selection separately from firewall authorization.
3. Create a flow matrix for load balancer→API, API/worker→database and worker→external payment provider.
4. Add narrow NAT/egress paths and distinguish public internet from private service endpoints.
5. Diagnose a failed payment API connection by checking DNS, route, firewall, NAT/proxy, allowlist and TLS.

**Worked demonstration:** Isolate an online-store gateway, API pool, worker and PostgreSQL database. Only the public load balancer accepts internet ingress; the worker has controlled HTTPS egress to the payment provider; the database has no general internet route.

**Practical application:** Submit a segmented network diagram and an allow/deny access matrix. Include source, destination, protocol, port, direction, purpose, encryption, logging and owner for every flow.

**Common misconceptions:**
- A subnet becomes private because it is named private.
- A route table grants permission.
- All east-west traffic should be open inside a VPC.
- NAT is a complete firewall or makes outbound destinations trusted.
- IPv4 NAT policy automatically governs IPv6.

**Knowledge checks:**
1. Which route and address properties make a workload publicly reachable?
2. Why are routing and firewall controls separate?
3. How do AWS security groups and network ACLs differ?
4. Why might workers need outbound HTTPS while the database does not?

**Expected competency:** Learner can design segmented network paths and a controlled egress policy, and can distinguish network failures from application authorization errors.

**SVG asset:** `chapters/15-edge-networking-and-production-infrastructure/assets/svg/03-private-networks-firewalls-subnets-and-nat.svg`  
**Visual purpose:** Public edge, private application subnet, private data subnet, firewall rules and controlled NAT egress.

**Preserved source:** `legacy/published-lessons/12-chapter-12-network-edge-and-infrastructure-components.md` (read-only reference; do not overwrite).

#### Lesson 15.4 — Global Routing, WAF, Service Mesh and Network Security

**Lesson ID:** `SYSTEM-DESIGN-CH15-L04`  
**Status:** `in-progress` — revised learner-facing manuscript drafted; unpublished.  
**Summary:** Compare global routing and regional deployment choices, define safe regional promotion using data freshness and writer authority, and evaluate WAF/DDoS, service-mesh, mTLS and residency controls without confusing transport identity with business authorization.

**Learning objectives:**
- compare DNS/global load-balancer steering with Anycast and edge routing;
- distinguish active-active and active-passive regional data ownership and capacity trade-offs;
- define health, RPO/RTO and writer-fencing conditions for safe failover;
- explain WAF/DDoS protection scope and false-positive/false-negative trade-offs;
- describe service-mesh data-plane/control-plane roles and decide when its complexity is justified;
- map residency and encryption across primary data, replicas, backups, logs, keys, exports and support access.

**Topic-by-topic concept coverage:**
1. **Regional routing and failover:** DNS/global load balancers/Anycast; active-active versus active-passive; application readiness; dependency and replica freshness; surviving capacity; RPO/RTO; promotion authority, fencing and reconciliation.
2. **WAF/DDoS protection:** HTTP request filtering; managed and custom rules; false positives/negatives; volumetric, protocol and application-layer exhaustion; scrubbing, Anycast, rate limits, caching and admission controls.
3. **East-west mesh:** data plane and control plane; service identity and certificate lifecycle; mTLS; traffic policy, timeout and retry controls; telemetry; avoiding retry multiplication; alternatives for smaller deployments.
4. **Data residency and TLS:** location of primary records, replicas, backups, logs, analytics, exports, keys and support access; TLS termination as a new trust boundary; edge-to-origin/service-to-service TLS; mTLS versus business authorization.

**Teaching sequence:**
1. Compare global routing mechanisms and state which decisions belong to DNS, network routing and the application.
2. Choose active-active or active-passive based on workload consistency, latency, residency and recovery requirements.
3. Define health and promotion gates, including freshness, capacity, old-writer fencing and reconciliation.
4. Add public-edge WAF/DDoS controls and state what they cannot protect.
5. Decide whether service mesh and mTLS are justified; map all data copies and trust boundaries.

**Worked demonstration:** Serve public documentation globally while restricting a regulated account service to approved data regions. Use CDN/WAF at the edge, regional routing for dynamic APIs, private service communication and a single-writer recovery model. Explain when a stale standby must remain read-only.

**Practical application:** Submit a regional topology, trust-boundary/data-residency map, failover sequence with RPO/RTO and fencing, WAF/DDoS scope, and service-mesh adoption decision.

**Common misconceptions:**
- The nearest region is automatically the correct write region.
- A reachable host is sufficient evidence for failover.
- A WAF prevents all application vulnerabilities.
- mTLS authorizes every business action.
- A service mesh is free of performance and operational overhead.
- Data residency applies only to the primary database.

**Knowledge checks:**
1. Why is global routing not the same as safe regional failover?
2. What must be true before a standby accepts authoritative writes?
3. What can a WAF inspect and what remains an application responsibility?
4. What does mTLS prove?
5. Which data copies and operational paths belong in a residency map?

**Expected competency:** Learner can defend global placement, regional recovery, edge protection, internal service identity, TLS boundaries and data-locality decisions.

**SVG asset:** `chapters/15-edge-networking-and-production-infrastructure/assets/svg/04-global-routing-waf-service-mesh-and-network-security.svg`  
**Visual purpose:** Global client, edge protection, regional router, private service mesh, coordination/ownership and data locality.

**Preserved source:** `legacy/published-lessons/12-chapter-12-network-edge-and-infrastructure-components.md` (read-only reference; do not overwrite).
**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| DNS Routing, Anycast and Content Delivery Networks | 1 | 01-dns-routing-anycast-and-content-delivery-networks.svg | Global edge path from user through routing and CDN to origin. |
| L4/L7 Load Balancers, Reverse Proxies and API Gateways | 2 | 02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg | Ingress comparison across transport and HTTP/API layers. |
| Private Networks, Firewalls, Subnets and NAT | 3 | 03-private-networks-firewalls-subnets-and-nat.svg | Segmented network showing public ingress, private app/data and egress. |
| Global Routing, WAF, Service Mesh and Network Security | 4 | 04-global-routing-waf-service-mesh-and-network-security.svg | Global topology showing edge protection, routing, internal traffic and locality. |

---

### Chapter 16 — Architecture Styles and Service Boundaries

**Directory:** `chapters/16-architecture-styles-and-service-boundaries/`  
**Difficulty:** Intermediate–Advanced  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 15  
**Purpose:** Compare monoliths, modular monoliths, service-oriented and microservice architectures. Identify bounded contexts, ownership, contracts and migration paths.

**Why it matters:** Architecture affects deployment, teams, data ownership, failure boundaries and operations.

**Chapter outcomes:**
- Compare architecture styles.
- Identify domain boundaries and data owners.
- Design service communication/contracts.
- Plan incremental migration.

**Practical project:** Review a growing commerce backend and recommend modularisation or extraction only when justified.

#### Lesson 16.1 — Monoliths, Modular Monoliths and Microservices

**Lesson ID:** `SYSTEM-DESIGN-CH16-L01`  
**Status:** `in-progress`  
**Summary:** Compare deployment, modularity and operational costs rather than follow fashion.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **monolith deployable.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **modular monolith and contracts.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **microservice autonomy.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **operational and communication overhead.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: monolith deployable; modular monolith and contracts.
3. Work through: Evaluate startup backend against large marketplace with separate teams.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Evaluate startup backend against large marketplace with separate teams.

**Practical application:** Recommend architecture for three-engineer team and modest traffic.

**Common misconceptions:**
- Call monolith bad.
- Split by table/screen.

**Knowledge checks:**
1. How can monolith be modular?
2. Which costs arrive with services?

**Expected competency:** Learner can explain monolith deployable and modular monolith and contracts and apply them to the stated scenario.

**SVG asset:** `chapters/16-architecture-styles-and-service-boundaries/assets/svg/01-monoliths-modular-monoliths-and-microservices.svg`  
**Visual purpose:** Comparison across deployment, modularity, autonomy and overhead.

**Preserved source:** `legacy/published-lessons/13-chapter-13-monoliths-microservices-and-service-boundaries.md` (read-only reference; do not overwrite).

#### Lesson 16.2 — Bounded Contexts, Domain Boundaries and Data Ownership

**Lesson ID:** `SYSTEM-DESIGN-CH16-L02`  
**Status:** `in-progress`  
**Summary:** Use business language and lifecycle differences to find boundaries and avoid shared DB coupling.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **bounded context and language.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **aggregate/ownership boundary.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **database-per-service.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **cross-context read needs.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: bounded context and language; aggregate/ownership boundary.
3. Work through: Separate identity, billing account and delivery recipient concepts.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Separate identity, billing account and delivery recipient concepts.

**Practical application:** Map university contexts and ownership for enrolment/payment.

**Common misconceptions:**
- Treat noun as universal entity.
- Share tables to avoid APIs.

**Knowledge checks:**
1. Why can customer mean different things?
2. How obtain data without private DB?

**Expected competency:** Learner can explain bounded context and language and aggregate/ownership boundary and apply them to the stated scenario.

**SVG asset:** `chapters/16-architecture-styles-and-service-boundaries/assets/svg/02-bounded-contexts-domain-boundaries-and-data-ownership.svg`  
**Visual purpose:** Context map separates overloaded domain concepts into independently owned areas.

**Preserved source:** `legacy/published-lessons/13-chapter-13-monoliths-microservices-and-service-boundaries.md` (read-only reference; do not overwrite).

#### Lesson 16.3 — Inter-Service Communication and Contract Governance

**Lesson ID:** `SYSTEM-DESIGN-CH16-L03`  
**Status:** `in-progress`  
**Summary:** Design service collaboration around latency, coupling, retry and compatibility.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **request/response and RPC.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **events and async collaboration.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **timeouts/dependency graph.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **consumer compatibility.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: request/response and RPC; events and async collaboration.
3. Work through: Coordinate order, payment and shipping during checkout.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Coordinate order, payment and shipping during checkout.

**Practical application:** Create contract plan for inventory events consumed by search/analytics.

**Common misconceptions:**
- Build long sync chains.
- Publish raw DB rows.

**Knowledge checks:**
1. When publish event?
2. Why call chains amplify latency?

**Expected competency:** Learner can explain request/response and RPC and events and async collaboration and apply them to the stated scenario.

**SVG asset:** `chapters/16-architecture-styles-and-service-boundaries/assets/svg/03-inter-service-communication-and-contract-governance.svg`  
**Visual purpose:** Hybrid sequence with synchronous decisions and async event propagation.

**Preserved source:** `legacy/published-lessons/13-chapter-13-monoliths-microservices-and-service-boundaries.md` (read-only reference; do not overwrite).

#### Lesson 16.4 — Migration Patterns, Strangler Design and Team Topology

**Lesson ID:** `SYSTEM-DESIGN-CH16-L04`  
**Status:** `in-progress`  
**Summary:** Show how architecture evolves and why boundaries must support software and team ownership.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **strangler and routing seam.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **data migration/backfill.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **expand-contract.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **Conway's Law.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: strangler and routing seam; data migration/backfill.
3. Work through: Extract notifications from legacy monolith without delivery interruption.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Extract notifications from legacy monolith without delivery interruption.

**Practical application:** Create staged reporting migration plan.

**Common misconceptions:**
- Rewrite everything first.
- Dual-write indefinitely.

**Knowledge checks:**
1. What makes strangler incremental?
2. Why data cutover is hard?

**Expected competency:** Learner can explain strangler and routing seam and data migration/backfill and apply them to the stated scenario.

**SVG asset:** `chapters/16-architecture-styles-and-service-boundaries/assets/svg/04-migration-patterns-strangler-design-and-team-topology.svg`  
**Visual purpose:** Incremental migration from legacy component through verified new path.

**Preserved source:** `legacy/published-lessons/13-chapter-13-monoliths-microservices-and-service-boundaries.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Monoliths, Modular Monoliths and Microservices | 1 | 01-monoliths-modular-monoliths-and-microservices.svg | Comparison across deployment, modularity, autonomy and overhead. |
| Bounded Contexts, Domain Boundaries and Data Ownership | 2 | 02-bounded-contexts-domain-boundaries-and-data-ownership.svg | Context map separates overloaded domain concepts into independently owned areas. |
| Inter-Service Communication and Contract Governance | 3 | 03-inter-service-communication-and-contract-governance.svg | Hybrid sequence with synchronous decisions and async event propagation. |
| Migration Patterns, Strangler Design and Team Topology | 4 | 04-migration-patterns-strangler-design-and-team-topology.svg | Incremental migration from legacy component through verified new path. |

---

### Chapter 17 — Security, Privacy and Threat Modeling

**Directory:** `chapters/17-security-privacy-and-threat-modeling/`  
**Difficulty:** Intermediate  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 16  
**Purpose:** Make security architectural through assets, trust boundaries, threats, identity, authorization, secrets, encryption, privacy and abuse controls.

**Why it matters:** Security failures often arise from missing boundaries or unsafe assumptions rather than code defects alone.

**Chapter outcomes:**
- Perform lightweight threat modelling.
- Distinguish authentication and authorization.
- Design data/secret/privacy controls.
- Identify attack surfaces.

**Practical project:** Threat-model a multi-tenant file service including access, encryption, audit and abuse.

#### Lesson 17.1 — Security Goals, Assets, Trust Boundaries and Threat Modeling

**Lesson ID:** `SYSTEM-DESIGN-CH17-L01`  
**Status:** `in-progress`  
**Summary:** Identify valuable assets, possible attackers and trust changes before selecting controls.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **confidentiality/integrity/availability.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **assets and threat actors.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **trust boundary and attack surface.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **threat prioritisation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: confidentiality/integrity/availability; assets and threat actors.
3. Work through: Threat-model public file upload with private documents and share links.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Threat-model public file upload with private documents and share links.

**Practical application:** Create threat register for multi-tenant project app.

**Common misconceptions:**
- Start from tools not assets.
- Trust internal network automatically.

**Knowledge checks:**
1. Which asset has highest impact?
2. Where does untrusted input cross boundary?

**Expected competency:** Learner can explain confidentiality/integrity/availability and assets and threat actors and apply them to the stated scenario.

**SVG asset:** `chapters/17-security-privacy-and-threat-modeling/assets/svg/01-security-goals-assets-trust-boundaries-and-threat-modeling.svg`  
**Visual purpose:** Threat-modelling flow from assets to actors, boundaries, threats and mitigations.

**Preserved source:** `legacy/published-lessons/14-chapter-14-security-fundamentals-for-backend-systems.md` (read-only reference; do not overwrite).

#### Lesson 17.2 — Authentication, Authorization, Sessions and Tokens

**Lesson ID:** `SYSTEM-DESIGN-CH17-L02`  
**Status:** `in-progress`  
**Summary:** Explain how identity is established and permissions enforced per operation.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **identity and authentication factors.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **session lifecycle/cookies.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **opaque token and JWT.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **RBAC, ABAC and ownership.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: identity and authentication factors; session lifecycle/cookies.
3. Work through: Authorize document only for owner or approved collaborator.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Authorize document only for owner or approved collaborator.

**Practical application:** Build authorization matrix for tenant roles and API clients.

**Common misconceptions:**
- Treat valid token as resource permission.
- Check only in UI.

**Knowledge checks:**
1. What does authentication prove?
2. Why object-level authorization?

**Expected competency:** Learner can explain identity and authentication factors and session lifecycle/cookies and apply them to the stated scenario.

**SVG asset:** `chapters/17-security-privacy-and-threat-modeling/assets/svg/02-authentication-authorization-sessions-and-tokens.svg`  
**Visual purpose:** Identity verification is separated from resource authorization.

**Preserved source:** `legacy/published-lessons/14-chapter-14-security-fundamentals-for-backend-systems.md` (read-only reference; do not overwrite).

#### Lesson 17.3 — Encryption, Secrets and Privacy by Design

**Lesson ID:** `SYSTEM-DESIGN-CH17-L03`  
**Status:** `in-progress`  
**Summary:** Protect data with suitable cryptography and explicit lifecycle decisions.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **encryption at transit/rest.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **password hashing and key management.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **secret manager and rotation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **classification, minimisation, retention.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: encryption at transit/rest; password hashing and key management.
3. Work through: Protect password, document and payment token using distinct methods.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Protect password, document and payment token using distinct methods.

**Practical application:** Create data-classification and secret-rotation plan.

**Common misconceptions:**
- Encrypt passwords reversibly.
- Commit secrets in code.

**Knowledge checks:**
1. Why is hashing different from encryption?
2. Where should secrets live?

**Expected competency:** Learner can explain encryption at transit/rest and password hashing and key management and apply them to the stated scenario.

**SVG asset:** `chapters/17-security-privacy-and-threat-modeling/assets/svg/03-encryption-secrets-and-privacy-by-design.svg`  
**Visual purpose:** Protection layers from classification through identity/key management to lifecycle.

**Preserved source:** `legacy/published-lessons/14-chapter-14-security-fundamentals-for-backend-systems.md` (read-only reference; do not overwrite).

#### Lesson 17.4 — API Abuse, Web Threats and Secure Service Communication

**Lesson ID:** `SYSTEM-DESIGN-CH17-L04`  
**Status:** `in-progress`  
**Summary:** Recognise common web/API attack paths and layered mitigations.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **injection and untrusted input.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **IDOR, XSS and CSRF.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **SSRF and outbound restrictions.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **service identity and abuse limits.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: injection and untrusted input; IDOR, XSS and CSRF.
3. Work through: Review document preview that fetches arbitrary URLs and returns data.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Review document preview that fetches arbitrary URLs and returns data.

**Practical application:** Create security checklist for file-sharing API.

**Common misconceptions:**
- Rely on WAF alone.
- Allow arbitrary server-side fetch.

**Knowledge checks:**
1. What causes IDOR?
2. Why can SSRF reach private services?

**Expected competency:** Learner can explain injection and untrusted input and IDOR, XSS and CSRF and apply them to the stated scenario.

**SVG asset:** `chapters/17-security-privacy-and-threat-modeling/assets/svg/04-api-abuse-web-threats-and-secure-service-communication.svg`  
**Visual purpose:** Security topology from untrusted ingress through policy to protected data.

**Preserved source:** `legacy/published-lessons/14-chapter-14-security-fundamentals-for-backend-systems.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Security Goals, Assets, Trust Boundaries and Threat Modeling | 1 | 01-security-goals-assets-trust-boundaries-and-threat-modeling.svg | Threat-modelling flow from assets to actors, boundaries, threats and mitigations. |
| Authentication, Authorization, Sessions and Tokens | 2 | 02-authentication-authorization-sessions-and-tokens.svg | Identity verification is separated from resource authorization. |
| Encryption, Secrets and Privacy by Design | 3 | 03-encryption-secrets-and-privacy-by-design.svg | Protection layers from classification through identity/key management to lifecycle. |
| API Abuse, Web Threats and Secure Service Communication | 4 | 04-api-abuse-web-threats-and-secure-service-communication.svg | Security topology from untrusted ingress through policy to protected data. |

---

### Chapter 18 — Observability and Production Operations

**Directory:** `chapters/18-observability-and-production-operations/`  
**Difficulty:** Intermediate–Advanced  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 17  
**Purpose:** Design for understanding production through logs, metrics, traces, SLOs, alerts, tests, runbooks and incident response.

**Why it matters:** Distributed failures appear as symptoms across components; observability shortens diagnosis and improves reliability.

**Chapter outcomes:**
- Use telemetry signals appropriately.
- Design dashboards and SLO alerts.
- Trace requests across sync/async boundaries.
- Plan incident response and postmortems.

**Practical project:** Create checkout observability with trace propagation, metrics, alerts and runbooks.

#### Lesson 18.1 — Logs, Metrics, Traces and Correlation

**Lesson ID:** `SYSTEM-DESIGN-CH18-L01`  
**Status:** `in-progress`  
**Summary:** Explain the three telemetry signals and their diagnostic roles.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **structured logs and context.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **metrics and histograms.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **trace and spans.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **context across queues.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: structured logs and context; metrics and histograms.
3. Work through: Diagnose checkout spanning API, inventory, payment and broker.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Diagnose checkout spanning API, inventory, payment and broker.

**Practical application:** Design privacy-aware telemetry fields for one customer request.

**Common misconceptions:**
- Use IDs as metric labels.
- Log secrets.

**Knowledge checks:**
1. Which signal traces request path?
2. Why are user IDs high cardinality?

**Expected competency:** Learner can explain structured logs and context and metrics and histograms and apply them to the stated scenario.

**SVG asset:** `chapters/18-observability-and-production-operations/assets/svg/01-logs-metrics-traces-and-correlation.svg`  
**Visual purpose:** One request ID connects metrics, structured events and trace.

**Preserved source:** `legacy/published-lessons/15-chapter-15-observability-operations-and-incident-management.md` (read-only reference; do not overwrite).

#### Lesson 18.2 — SLI, SLO, SLA, Dashboards and Alert Design

**Lesson ID:** `SYSTEM-DESIGN-CH18-L02`  
**Status:** `in-progress`  
**Summary:** Connect user outcomes to service objectives and actionable alerting.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **availability/latency indicators.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **error budget and burn rate.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **golden signals/RED/USE.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **page versus ticket.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: availability/latency indicators; error budget and burn rate.
3. Work through: Define objectives for checkout and product search.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Define objectives for checkout and product search.

**Practical application:** Build SLO sheet and alert policy for latency/errors.

**Common misconceptions:**
- Use CPU only as user health.
- Page on every transient spike.

**Knowledge checks:**
1. How does SLI differ from SLO?
2. When ticket instead of page?

**Expected competency:** Learner can explain availability/latency indicators and error budget and burn rate and apply them to the stated scenario.

**SVG asset:** `chapters/18-observability-and-production-operations/assets/svg/02-sli-slo-sla-dashboards-and-alert-design.svg`  
**Visual purpose:** SLO loop connecting user journey, measure, target and action.

**Preserved source:** `legacy/published-lessons/15-chapter-15-observability-operations-and-incident-management.md` (read-only reference; do not overwrite).

#### Lesson 18.3 — Load Testing, Profiling and Production Diagnosis

**Lesson ID:** `SYSTEM-DESIGN-CH18-L03`  
**Status:** `in-progress`  
**Summary:** Teach controlled tests and evidence-based diagnosis of bottlenecks.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **load/stress/spike/soak tests.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **profiling and saturation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **tail latency and fan-out.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **hypothesis loop.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: load/stress/spike/soak tests; profiling and saturation.
3. Work through: Investigate p99 after recommendation fan-out increased.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Investigate p99 after recommendation fan-out increased.

**Practical application:** Write upload API test plan with concurrency/payload/storage constraints.

**Common misconceptions:**
- Test only average load.
- Optimise without measurement.

**Knowledge checks:**
1. What does soak test reveal?
2. Why test data reflect skew?

**Expected competency:** Learner can explain load/stress/spike/soak tests and profiling and saturation and apply them to the stated scenario.

**SVG asset:** `chapters/18-observability-and-production-operations/assets/svg/03-load-testing-profiling-and-production-diagnosis.svg`  
**Visual purpose:** Performance test sequence from workload model through diagnosis to fix.

**Preserved source:** `legacy/published-lessons/15-chapter-15-observability-operations-and-incident-management.md` (read-only reference; do not overwrite).

#### Lesson 18.4 — Incidents, Runbooks, On-Call and Postmortems

**Lesson ID:** `SYSTEM-DESIGN-CH18-L04`  
**Status:** `in-progress`  
**Summary:** Show how teams detect, mitigate, communicate and learn from production failures.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **incident severity and roles.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **mitigation before root cause.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **runbook/escalation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **blameless postmortem.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: incident severity and roles; mitigation before root cause.
3. Work through: Respond to payment outage while preserving order integrity.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Respond to payment outage while preserving order integrity.

**Practical application:** Create queue-backlog runbook and postmortem.

**Common misconceptions:**
- Debug before mitigating.
- Blame individual.

**Knowledge checks:**
1. What does incident commander do?
2. What makes postmortem actionable?

**Expected competency:** Learner can explain incident severity and roles and mitigation before root cause and apply them to the stated scenario.

**SVG asset:** `chapters/18-observability-and-production-operations/assets/svg/04-incidents-runbooks-on-call-and-postmortems.svg`  
**Visual purpose:** Incident lifecycle through detection, coordination, mitigation, recovery and learning.

**Preserved source:** `legacy/published-lessons/15-chapter-15-observability-operations-and-incident-management.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Logs, Metrics, Traces and Correlation | 1 | 01-logs-metrics-traces-and-correlation.svg | One request ID connects metrics, structured events and trace. |
| SLI, SLO, SLA, Dashboards and Alert Design | 2 | 02-sli-slo-sla-dashboards-and-alert-design.svg | SLO loop connecting user journey, measure, target and action. |
| Load Testing, Profiling and Production Diagnosis | 3 | 03-load-testing-profiling-and-production-diagnosis.svg | Performance test sequence from workload model through diagnosis to fix. |
| Incidents, Runbooks, On-Call and Postmortems | 4 | 04-incidents-runbooks-on-call-and-postmortems.svg | Incident lifecycle through detection, coordination, mitigation, recovery and learning. |

---

### Chapter 19 — Advanced System Design Patterns and Cost Control

**Directory:** `chapters/19-advanced-system-design-patterns-and-cost-control/`  
**Difficulty:** Advanced  
**Estimated time:** 4.5 hours  
**Prerequisite:** Chapter 18  
**Purpose:** Study hotspots, fan-out, rate limiting, deduplication, multi-region routing and cost as an architecture constraint.

**Why it matters:** At scale, skew, amplification, coordination and cost can dominate average behavior.

**Chapter outcomes:**
- Identify hotspots and amplification.
- Choose rate-limit/deduplication patterns.
- Compare multi-region models.
- Include cost and operational burden.

**Practical project:** Design multi-region feed with hot-key mitigation, fan-out, quotas and cost model.

#### Lesson 19.1 — Hotspots, Fan-Out and Traffic Amplification

**Lesson ID:** `SYSTEM-DESIGN-CH19-L01`  
**Status:** `in-progress`  
**Summary:** Explain how few keys or requests create disproportionate work and change capacity.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **hot key and hot partition.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **fan-out on write/read.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **sharded counters.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **request amplification and tail latency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: hot key and hot partition; fan-out on write/read.
3. Work through: Handle celebrity account with millions of followers.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Handle celebrity account with millions of followers.

**Practical application:** Estimate event work and design hybrid fan-out.

**Common misconceptions:**
- Assume even traffic distribution.
- Fan out all work synchronously.

**Knowledge checks:**
1. Why can one key saturate cluster?
2. How does fan-out trade work?

**Expected competency:** Learner can explain hot key and hot partition and fan-out on write/read and apply them to the stated scenario.

**SVG asset:** `chapters/19-advanced-system-design-patterns-and-cost-control/assets/svg/01-hotspots-fan-out-and-traffic-amplification.svg`  
**Visual purpose:** One popular key creates downstream fan-out and uneven load.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 19.2 — Rate Limiting, Deduplication and Abuse Controls

**Lesson ID:** `SYSTEM-DESIGN-CH19-L02`  
**Status:** `in-progress`  
**Summary:** Compare rate algorithms and deduplication as protection for APIs and side effects.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **fixed/sliding windows.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **token/leaky bucket.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **per-user/tenant quotas.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **dedup and replay.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: fixed/sliding windows; token/leaky bucket.
3. Work through: Protect search from scraping while allowing legitimate bursts.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Protect search from scraping while allowing legitimate bursts.

**Practical application:** Specify tiered quotas and payment idempotency.

**Common misconceptions:**
- Limit only by IP.
- Treat rate limit as authorization.

**Knowledge checks:**
1. How token bucket allows bursts?
2. How does dedup differ from rate limiting?

**Expected competency:** Learner can explain fixed/sliding windows and token/leaky bucket and apply them to the stated scenario.

**SVG asset:** `chapters/19-advanced-system-design-patterns-and-cost-control/assets/svg/02-rate-limiting-deduplication-and-abuse-controls.svg`  
**Visual purpose:** Rate-limit algorithms compared by burst handling and replenishment.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 19.3 — Multi-Region Architecture, Locality and Failover

**Lesson ID:** `SYSTEM-DESIGN-CH19-L03`  
**Status:** `in-progress`  
**Summary:** Evaluate regional data patterns including latency, consistency, residency and DR.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **regional latency/deployment.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **active-passive/active-active.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **replication and conflicts.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **residency and failover.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: regional latency/deployment; active-passive/active-active.
3. Work through: Design global document service with regional reads and write ownership.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design global document service with regional reads and write ownership.

**Practical application:** Create region-loss scenario with user behavior and recovery risk.

**Common misconceptions:**
- Assume replication instantaneous.
- Ignore data residency.

**Knowledge checks:**
1. What does active-active introduce?
2. Why does write ownership matter?

**Expected competency:** Learner can explain regional latency/deployment and active-passive/active-active and apply them to the stated scenario.

**SVG asset:** `chapters/19-advanced-system-design-patterns-and-cost-control/assets/svg/03-multi-region-architecture-locality-and-failover.svg`  
**Visual purpose:** Two-region topology with routing, ownership, replication and failover.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 19.4 — Cost, Efficiency and Architecture Decision Records

**Lesson ID:** `SYSTEM-DESIGN-CH19-L04`  
**Status:** `in-progress`  
**Summary:** Treat cost as measurable quality and record assumptions, alternatives and revisit conditions.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **compute/memory utilisation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **storage/backup/egress.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **managed/self-managed total cost.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **ADR and revisit trigger.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: compute/memory utilisation; storage/backup/egress.
3. Work through: Compare managed queue with self-hosted broker for small team.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare managed queue with self-hosted broker for small team.

**Practical application:** Write ADR for cache/replica with savings and operational risks.

**Common misconceptions:**
- Ignore engineering cost.
- Ignore egress.

**Knowledge checks:**
1. Which cost grows with requests?
2. What makes ADR useful later?

**Expected competency:** Learner can explain compute/memory utilisation and storage/backup/egress and apply them to the stated scenario.

**SVG asset:** `chapters/19-advanced-system-design-patterns-and-cost-control/assets/svg/04-cost-efficiency-and-architecture-decision-records.svg`  
**Visual purpose:** Cost matrix covers compute, storage, network and human operations.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Hotspots, Fan-Out and Traffic Amplification | 1 | 01-hotspots-fan-out-and-traffic-amplification.svg | One popular key creates downstream fan-out and uneven load. |
| Rate Limiting, Deduplication and Abuse Controls | 2 | 02-rate-limiting-deduplication-and-abuse-controls.svg | Rate-limit algorithms compared by burst handling and replenishment. |
| Multi-Region Architecture, Locality and Failover | 3 | 03-multi-region-architecture-locality-and-failover.svg | Two-region topology with routing, ownership, replication and failover. |
| Cost, Efficiency and Architecture Decision Records | 4 | 04-cost-efficiency-and-architecture-decision-records.svg | Cost matrix covers compute, storage, network and human operations. |

---

### Chapter 20 — Designing Foundational Backend Systems

**Directory:** `chapters/20-designing-foundational-backend-systems/`  
**Difficulty:** Intermediate  
**Estimated time:** 5 hours  
**Prerequisite:** Chapter 19  
**Purpose:** Apply the full design method to URL shortener, file storage, notification and interactive workflows.

**Why it matters:** Architecture becomes useful when applied end-to-end; smaller systems build confidence before high-scale cases.

**Chapter outcomes:**
- Use repeatable design sequence.
- Design foundational services.
- Identify bottlenecks and failure modes.
- Communicate architecture and trade-offs.

**Practical project:** Design paste/file share with API, data, object storage, cache, abuse controls and telemetry.

#### Lesson 20.1 — Design a URL Shortener and Paste Service

**Lesson ID:** `SYSTEM-DESIGN-CH20-L01`  
**Status:** `in-progress`  
**Summary:** Work through identifier generation, redirects, read-heavy traffic, expiry and abuse controls.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **short code and collision.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **redirect read path/cache.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **expiry and ownership.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **abuse and analytics.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: short code and collision; redirect read path/cache.
3. Work through: Compare random identifiers with counter-derived encodings.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Compare random identifiers with counter-derived encodings.

**Practical application:** Produce URL-shortener architecture, API, data model and bottleneck analysis.

**Common misconceptions:**
- Ignore collisions.
- Block redirect on analytics.

**Knowledge checks:**
1. Which path is read-heavy?
2. What is open redirect?

**Expected competency:** Learner can explain short code and collision and redirect read path/cache and apply them to the stated scenario.

**SVG asset:** `chapters/20-designing-foundational-backend-systems/assets/svg/01-design-a-url-shortener-and-paste-service.svg`  
**Visual purpose:** Write-time mapping creation separate from cached redirect path.

**Preserved source:** `legacy/published-lessons/16-chapter-16-designing-real-systems-beginner-level.md` (read-only reference; do not overwrite).

#### Lesson 20.2 — Design File Upload and Object Storage

**Lesson ID:** `SYSTEM-DESIGN-CH20-L02`  
**Status:** `in-progress`  
**Summary:** Design large-file ingestion/retrieval with metadata, object storage and asynchronous processing.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **object storage and metadata.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **multipart/resumable upload.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **signed URL and access.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **scan/thumbnail processing.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: object storage and metadata; multipart/resumable upload.
3. Work through: Design document upload with virus scanning and preview generation.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design document upload with virus scanning and preview generation.

**Practical application:** Draw upload/download sequences with failed upload and revoked access.

**Common misconceptions:**
- Trust client MIME type.
- Issue permanent public links.

**Knowledge checks:**
1. Why separate metadata/content?
2. What does signed URL grant?

**Expected competency:** Learner can explain object storage and metadata and multipart/resumable upload and apply them to the stated scenario.

**SVG asset:** `chapters/20-designing-foundational-backend-systems/assets/svg/02-design-file-upload-and-object-storage.svg`  
**Visual purpose:** File lifecycle separates authorization, upload, processing and retrieval.

**Preserved source:** `legacy/published-lessons/16-chapter-16-designing-real-systems-beginner-level.md` (read-only reference; do not overwrite).

#### Lesson 20.3 — Design Notifications and Webhook Delivery

**Lesson ID:** `SYSTEM-DESIGN-CH20-L03`  
**Status:** `in-progress`  
**Summary:** Design reliable messages with preferences, channel fan-out, retries and delivery status.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **notification intent/template.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **channel fan-out and preference.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **queue worker/provider.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **retry/dedup/receipt.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: notification intent/template; channel fan-out and preference.
3. Work through: Send order updates via email, push and SMS.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Send order updates via email, push and SMS.

**Practical application:** Design webhook delivery with signing, retry and history.

**Common misconceptions:**
- Send inside critical transaction.
- Assume provider exactly once.

**Knowledge checks:**
1. Why persist intent?
2. How distinguish transient errors?

**Expected competency:** Learner can explain notification intent/template and channel fan-out and preference and apply them to the stated scenario.

**SVG asset:** `chapters/20-designing-foundational-backend-systems/assets/svg/03-design-notifications-and-webhook-delivery.svg`  
**Visual purpose:** Notification pipeline from event through preferences to delivery receipt.

**Preserved source:** `legacy/published-lessons/16-chapter-16-designing-real-systems-beginner-level.md` (read-only reference; do not overwrite).

#### Lesson 20.4 — Design Chat, Polling and Reservation Workflows

**Lesson ID:** `SYSTEM-DESIGN-CH20-L04`  
**Status:** `in-progress`  
**Summary:** Apply data consistency and real-time delivery to interactive products.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **message/reservation state.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **real-time delivery and presence.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **concurrency/uniqueness.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **reconnect/order/persistence.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: message/reservation state; real-time delivery and presence.
3. Work through: Design persistent group chat with reconnect.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design persistent group chat with reconnect.

**Practical application:** Design poll or limited-seat reservation with safeguards.

**Common misconceptions:**
- Assume WebSocket guarantees persistence.
- Allow oversell.

**Knowledge checks:**
1. Which chat data is durable?
2. How prevent duplicate vote?

**Expected competency:** Learner can explain message/reservation state and real-time delivery and presence and apply them to the stated scenario.

**SVG asset:** `chapters/20-designing-foundational-backend-systems/assets/svg/04-design-chat-polling-and-reservation-workflows.svg`  
**Visual purpose:** Interaction state from user action to durable state and delivery.

**Preserved source:** `legacy/published-lessons/16-chapter-16-designing-real-systems-beginner-level.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Design a URL Shortener and Paste Service | 1 | 01-design-a-url-shortener-and-paste-service.svg | Write-time mapping creation separate from cached redirect path. |
| Design File Upload and Object Storage | 2 | 02-design-file-upload-and-object-storage.svg | File lifecycle separates authorization, upload, processing and retrieval. |
| Design Notifications and Webhook Delivery | 3 | 03-design-notifications-and-webhook-delivery.svg | Notification pipeline from event through preferences to delivery receipt. |
| Design Chat, Polling and Reservation Workflows | 4 | 04-design-chat-polling-and-reservation-workflows.svg | Interaction state from user action to durable state and delivery. |

---

### Chapter 21 — Designing High-Scale Product Systems

**Directory:** `chapters/21-designing-high-scale-product-systems/`  
**Difficulty:** Advanced  
**Estimated time:** 5.5 hours  
**Prerequisite:** Chapter 20  
**Purpose:** Apply architecture to social feeds, location dispatch, media, search and high-contention inventory. Quantify hotspots and protect correctness.

**Why it matters:** Large products combine fan-out, freshness, real-time coordination and global delivery constraints.

**Chapter outcomes:**
- Design high-scale products.
- Identify geospatial/ranking/inventory bottlenecks.
- Choose consistency and async patterns.
- Evaluate 10×/100× workload.

**Practical project:** Design a high-scale social or marketplace product with hotspot, multi-region, cost and failure analysis.

#### Lesson 21.1 — Design a Social Feed and Recommendation Path

**Lesson ID:** `SYSTEM-DESIGN-CH21-L01`  
**Status:** `planned`  
**Summary:** Model feed generation, ranking, fan-out and freshness in a read-heavy product.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **follow graph and candidates.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **fan-out and celebrity hotspot.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **ranking and freshness.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **cursor pagination/cache.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: follow graph and candidates; fan-out and celebrity hotspot.
3. Work through: Handle celebrity post with ten million followers.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Handle celebrity post with ten million followers.

**Practical application:** Draw feed write/read path and identify hotspot mitigation.

**Common misconceptions:**
- Use one strategy for all followers.
- Rank all candidates synchronously.

**Knowledge checks:**
1. When is fan-out-on-write costly?
2. How treat celebrity accounts?

**Expected competency:** Learner can explain follow graph and candidates and fan-out and celebrity hotspot and apply them to the stated scenario.

**SVG asset:** `chapters/21-designing-high-scale-product-systems/assets/svg/01-design-a-social-feed-and-recommendation-path.svg`  
**Visual purpose:** Hybrid feed from publication through candidate generation and ranking.

**Preserved source:** `legacy/published-lessons/17-chapter-17-designing-real-systems-intermediate-level.md` (read-only reference; do not overwrite).

#### Lesson 21.2 — Design Ride Booking and Location-Aware Dispatch

**Lesson ID:** `SYSTEM-DESIGN-CH21-L02`  
**Status:** `in-progress` — full learner-facing manuscript draft written; unpublished.  
**Summary:** Design location-driven workflow with geospatial search and safe assignment.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **geospatial cells and nearby search.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **location update frequency.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **candidate ranking and assignment.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **ride state/races.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: geospatial cells and nearby search; location update frequency.
3. Work through: Design nearby driver matching with grid index.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design nearby driver matching with grid index.

**Practical application:** Draw race where two drivers accept simultaneously.

**Common misconceptions:**
- Search all global drivers.
- Allow duplicate assignment.

**Knowledge checks:**
1. Why partition geography?
2. How prevent double assignment?

**Expected competency:** Learner can explain geospatial cells and nearby search and location update frequency and apply them to the stated scenario.

**SVG asset:** `chapters/21-designing-high-scale-product-systems/assets/svg/02-design-ride-booking-and-location-aware-dispatch.svg`  
**Visual purpose:** Dispatch from nearby-cell lookup to atomic assignment and tracking.

**Preserved source:** `legacy/published-lessons/17-chapter-17-designing-real-systems-intermediate-level.md` (read-only reference; do not overwrite).

#### Lesson 21.3 — Design Video Streaming and Search/Autocomplete

**Lesson ID:** `SYSTEM-DESIGN-CH21-L03`  
**Status:** `in-progress` — full learner-facing manuscript draft written; unpublished.  
**Summary:** Compare large media delivery with low-latency search and their specialised data paths.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **transcoding/adaptive bitrate.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **object storage/CDN.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **search index ingestion.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **prefix lookup/ranking.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: transcoding/adaptive bitrate; object storage/CDN.
3. Work through: Design video upload and adaptive playback.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Design video upload and adaptive playback.

**Practical application:** Design autocomplete with prefix index and update propagation.

**Common misconceptions:**
- Serve original without processing.
- Assume search index instantly current.

**Knowledge checks:**
1. Why create video renditions?
2. What does CDN reduce?

**Expected competency:** Learner can explain transcoding/adaptive bitrate and object storage/CDN and apply them to the stated scenario.

**SVG asset:** `chapters/21-designing-high-scale-product-systems/assets/svg/03-design-video-streaming-and-search-autocomplete.svg`  
**Visual purpose:** Media and search pipelines before fast delivery/retrieval.

**Preserved source:** `legacy/published-lessons/17-chapter-17-designing-real-systems-intermediate-level.md` (read-only reference; do not overwrite).

#### Lesson 21.4 — Design Flash Sales, Ticketing and Inventory Reservation

**Lesson ID:** `SYSTEM-DESIGN-CH21-L04`  
**Status:** `in-progress` — complete learner-facing manuscript drafted; unpublished.  
**Summary:** Design correctness under intense contention for limited inventory, from queue admission and atomic claims to temporary holds, payment state transitions and late-success reconciliation.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **atomic inventory update.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **reservation hold/expiry.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **queue/admission.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **payment timeout/reconciliation.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: atomic inventory update; reservation hold/expiry.
3. Work through: Sell final ticket during thousands of concurrent purchases.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Sell final ticket during thousands of concurrent purchases.

**Practical application:** Design admission, reservation tokens and payment reconciliation.

**Common misconceptions:**
- Read then decrement without atomicity.
- Retry payment without idempotency.

**Knowledge checks:**
1. Why is inventory invariant critical?
2. How handle payment timeout?

**Expected competency:** Learner can explain atomic inventory update and reservation hold/expiry and apply them to the stated scenario.

**SVG asset:** `chapters/21-designing-high-scale-product-systems/assets/svg/04-design-flash-sales-ticketing-and-inventory-reservation.svg`  
**Visual purpose:** Inventory workflow from admission and temporary hold to confirmation or release.

**Preserved source:** `legacy/published-lessons/17-chapter-17-designing-real-systems-intermediate-level.md` (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Design a Social Feed and Recommendation Path | 1 | 01-design-a-social-feed-and-recommendation-path.svg | Hybrid feed from publication through candidate generation and ranking. |
| Design Ride Booking and Location-Aware Dispatch | 2 | 02-design-ride-booking-and-location-aware-dispatch.svg | Dispatch from nearby-cell lookup to atomic assignment and tracking. |
| Design Video Streaming and Search/Autocomplete | 3 | 03-design-video-streaming-and-search-autocomplete.svg | Media and search pipelines before fast delivery/retrieval. |
| Design Flash Sales, Ticketing and Inventory Reservation | 4 | 04-design-flash-sales-ticketing-and-inventory-reservation.svg | Inventory workflow from admission and temporary hold to confirmation or release. |

---

### Chapter 22 — Architecture Review, System Design Interviews and Capstone

**Directory:** `chapters/22-architecture-review-interviews-and-capstone/`  
**Difficulty:** Advanced  
**Estimated time:** 6 hours  
**Prerequisite:** Chapter 21  
**Purpose:** Consolidate professional method: clarify, estimate, model APIs/data, draw architecture, investigate bottlenecks, handle failure/security/operations and communicate trade-offs.

**Why it matters:** Professional readiness requires sound architecture and ability to explain, review and evolve decisions under constraints.

**Chapter outcomes:**
- Run time-boxed design discussions.
- Review architecture across quality dimensions.
- Deliver complete capstone package.
- Identify post-launch validation needs.

**Practical project:** Design a multi-tenant marketplace/collaboration platform with requirements, capacity, API/data, architecture, SLO, security, cost and ADR.

#### Lesson 22.1 — A Repeatable System Design Interview and Discovery Method

**Lesson ID:** `SYSTEM-DESIGN-CH22-L01`  
**Status:** `in-progress` — complete learner-facing manuscript drafted; unpublished.  
**Summary:** Teach a repeatable 45-minute collaborative design method covering problem clarification, measurable requirements, workload estimates, APIs/data, high-level architecture, risk-led deep dives, trade-off communication and concise synthesis.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **time-boxed stages.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **requirements and workload.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **high-level design and deep dive.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **trade-off communication.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: time-boxed stages; requirements and workload.
3. Work through: Run 45-minute URL shortener design with changed traffic/durability assumptions.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Run 45-minute URL shortener design with changed traffic/durability assumptions.

**Practical application:** Complete timed practice and self-score with a rubric.

**Common misconceptions:**
- Jump to tools before requirements.
- Draw boxes without request paths.

**Knowledge checks:**
1. What ask before DB choice?
2. How select deep dive?

**Expected competency:** Learner can explain time-boxed stages and requirements and workload and apply them to the stated scenario.

**SVG asset:** `chapters/22-architecture-review-interviews-and-capstone/assets/svg/01-a-repeatable-system-design-interview-and-discovery-method.svg`  
**Visual purpose:** A timed sequence from clarification through deep dive and review.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 22.2 — Architecture Review, Risks and Decision Documentation

**Lesson ID:** `SYSTEM-DESIGN-CH22-L02`  
**Status:** `in-progress` — complete learner-facing manuscript drafted; unpublished.  
**Summary:** Review architecture across correctness, scale, reliability, security, operations, observability and cost; trace dependencies and failure propagation; compare design alternatives; document evidence-backed findings, owned risks, ADRs and validation plans.

**Learning objectives:**
- explain each listed concept and its trade-off;
- trace the relevant request, data or control path;
- apply the technique in the worked scenario and practical task;
- diagnose at least one failure mode.

**Topic-by-topic concept coverage:**
1. **quality review dimensions.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
2. **dependency and failure analysis.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
3. **decision alternatives.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.
4. **risk and validation plan.** Define the concept in this scenario; explain the problem it solves; trace its mechanism and the request/data path it changes; identify its trade-offs and failure boundary; show where it is used; and state a practical selection or diagnostic rule.

**Teaching sequence:**
1. Establish problem, assumptions and terms.
2. Explain concepts in dependency order: quality review dimensions; dependency and failure analysis.
3. Work through: Review marketplace proposal with shared DB, sync fan-out and poor observability.
4. Compare an alternative and expose a failure path.
5. Apply the decision rule to a new case.

**Worked demonstration:** Review marketplace proposal with shared DB, sync fan-out and poor observability.

**Practical application:** Produce review with severity and accepted risks.

**Common misconceptions:**
- Review aesthetics not behavior.
- Raise concern without evidence.

**Knowledge checks:**
1. Which risk threatens invariant?
2. What makes ADR useful?

**Expected competency:** Learner can explain quality review dimensions and dependency and failure analysis and apply them to the stated scenario.

**SVG asset:** `chapters/22-architecture-review-interviews-and-capstone/assets/svg/02-architecture-review-risks-and-decision-documentation.svg`  
**Visual purpose:** Architecture review across correctness, scale, reliability, security, operations and cost.

**Preserved source:** `legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md` (read-only reference; do not overwrite).

#### Lesson 22.3 — Capstone: Design a Complete Multi-Tenant Product

**Lesson ID:** SYSTEM-DESIGN-CH22-L03  
**Status:** in-progress — complete learner-facing manuscript drafted; unpublished.  
**Summary:** Turn a multi-tenant collaboration workspace brief into a complete architecture pack with explicit tenant boundaries, workload assumptions, data/API contracts, service paths, failure/security controls, SLOs, cost and ADRs.

**Learning objectives:**
- distinguish authentication, authorisation, membership and tenant isolation;
- compare pooled, schema-per-tenant, database-per-tenant and hybrid isolation;
- propagate trusted tenant context through database, cache, object storage, search, queues and operations;
- model tenant-owned relationships and enforce same-tenant integrity;
- calculate request rates, concurrency and data growth while accounting for workload skew;
- define APIs, domain ownership, synchronous and asynchronous paths;
- produce a threat model, SLOs, ADRs, lifecycle and recovery plan.

**Topic-by-topic concept coverage:**
1. **tenant isolation and requirements.** Separate user identity, tenant and membership; establish verified context; compare pool/schema/silo/bridge options; apply layered controls across every data path; define tenant lifecycle and invariants.
2. **capacity and API/data.** Use stated tenant and active-user assumptions; estimate average/peak request rate, read/write mix, concurrency and storage; design composite tenant-aware keys, constraints, RLS, pagination, idempotency and optimistic concurrency.
3. **service architecture and paths.** Start with explicit domain modules; assign data ownership; trace task reads, task creation with transactional outbox, invitations, file access and exports; use asynchronous workers where independent retries and resource controls are needed.
4. **failure/security/observability/cost.** Examine cross-tenant access, noisy neighbours, cache/queue/search/file leakage, lifecycle and restore risks; define SLOs and signals; build a cost-driver model; document decision triggers and validation evidence.

**Teaching sequence:**
1. Establish the product boundary, user journeys, quality targets, invariants and assumptions.
2. Explain identity/membership and tenant isolation before selecting a storage model.
3. Estimate workload and model tenant-scoped APIs/data.
4. Trace synchronous and asynchronous flows, then analyse failures and threat paths.
5. Compare alternatives, write ADRs and assemble a testable capstone pack.

**Worked demonstration:** Design a pooled-first collaboration workspace for 2,000 assumed tenants, 80,000 provisioned members and 20,000 daily active members; evaluate a large tenant, a cross-tenant identifier defect and a tenant-specific recovery requirement.

**Practical application:** Deliver requirements, diagrams, data model, API contract, sequences, capacity calculations, threat model, SLOs, cost model, ADRs, risk register and validation checklist.

**Common misconceptions:**
- Treating a tenant identifier as proof of membership.
- Assuming unique IDs, frontend filtering or one database policy secures every access path.
- Ignoring caches, files, search indexes, queues, backups and support tools.
- Sizing from an average tenant and ignoring noisy neighbours.
- Splitting into microservices before a real scaling, ownership or isolation need exists.

**Knowledge checks:**
1. Why are authentication, authorisation and tenant isolation separate?
2. Why use tenant-aware composite relationships and what are the limits of RLS?

**Expected competency:** Learner can defend an isolation model, trace tenant context end to end, produce capacity/API/data design and explain failure, security, operational and cost trade-offs.

**SVG asset:** chapters/22-architecture-review-interviews-and-capstone/assets/svg/03-capstone-design-a-complete-multi-tenant-product.svg  
**Visual purpose:** A tenant-aware request path from identity and membership through scoped application modules, storage, asynchronous processing and operational controls.

**Preserved source:** legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md (read-only reference; do not overwrite).
#### Lesson 22.4 — Final Assessment, Portfolio Presentation and Professional Readiness

**Lesson ID:** SYSTEM-DESIGN-CH22-L04  
**Status:** in-progress — complete learner-facing assessment manuscript drafted; unpublished.  
**Summary:** Assess independent competence through a weighted rubric, timed design scenario, panel defence, changed-constraint exercise, revision and a truthful engineering portfolio.

**Learning objectives:**
- assess system-design ability through observable evidence;
- complete and defend an independent scenario design;
- adapt to changes in consistency, failover, security and cost constraints;
- distinguish designed, prototyped, simulated, tested, deployed and operated evidence;
- produce portfolio documentation with assumptions, diagrams, ADRs, risks, validation and honest limitations;
- turn review feedback into a prioritised learning plan.

**Topic-by-topic concept coverage:**
1. **design rubric and competencies.** Define observable competency evidence; use four performance levels; assess requirements, capacity, correctness, APIs, architecture, reliability, security, operations, cost and communication; use gating failures for unsafe designs.
2. **scenario assessment.** Complete a time-boxed ticketing/flash-sale design; calculate visitor, purchase and polling load; protect inventory and payment invariants; respond to concurrency, payment ambiguity, regional recovery and budget changes.
3. **portfolio documentation.** Publish a reviewable design pack with README, context/container/sequence diagrams, assumptions, calculations, data/API contracts, threat model, SLOs, ADRs, risk register, evidence level and limitations; protect confidential information.
4. **revision and learning plan.** Record evidence-based feedback, prioritise critical gaps, revise ADRs and diagrams, define validation and repeat assessment under a changed scenario.

**Teaching sequence:**
1. Explain assessment fairness, observable evidence and performance levels.
2. Complete the initial scenario and workload calculations.
3. Defend consistency, payment, failover and cost decisions under new constraints.
4. Score the design with weighted criteria and non-compensable quality gates.
5. Produce a portfolio, revision log and measurable development plan.

**Worked demonstration:** Present a reserved-seat ticketing design for 12,000 tickets and 250,000 visitors in ten minutes; defend inventory correctness and payment reconciliation; respond to RPO/RTO and cost changes.

**Practical application:** Deliver a complete independent design pack, panel presentation, revision log and portfolio README that accurately labels proposed, simulated, tested, deployed and operated work.

**Common misconceptions:**
- Claiming readiness from a diagram or assessment score alone.
- Treating planned validation as completed evidence.
- Hiding unresolved risks or inventing provider guarantees.
- Optimising for a preferred technology rather than stated requirements.
- Publishing confidential information or overstating personal contribution.

**Knowledge checks:**
1. What makes a competency assessable?
2. Why are critical correctness failures treated as gates?
3. What can a candidate claim when a design has a load-test plan but no measured run?

**Expected competency:** Learner can independently design, defend and revise a system; explain the evidence and limitations of the work; and present it as a reviewable professional portfolio.

**SVG asset:** chapters/22-architecture-review-interviews-and-capstone/assets/svg/04-final-assessment-portfolio-presentation-and-professional-readiness.svg  
**Visual purpose:** Six-stage readiness pathway from clarification and independent design through evidence presentation, panel challenge, revision and portfolio publication, with correctness, security, recovery and honesty as quality gates.

**Preserved source:** legacy/published-lessons/18-chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment.md (read-only reference; do not overwrite).

**Visual asset index:**

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| A Repeatable System Design Interview and Discovery Method | 1 | 01-a-repeatable-system-design-interview-and-discovery-method.svg | A timed sequence from clarification through deep dive and review. |
| Architecture Review, Risks and Decision Documentation | 2 | 02-architecture-review-risks-and-decision-documentation.svg | Architecture review across correctness, scale, reliability, security, operations and cost. |
| Capstone: Design a Complete Multi-Tenant Product | 3 | 03-capstone-design-a-complete-multi-tenant-product.svg | Capstone flow linking requirements and workload to architecture and controls. |
| Final Assessment, Portfolio Presentation and Professional Readiness | 4 | 04-final-assessment-portfolio-presentation-and-professional-readiness.svg | Readiness loop from concept mastery through independent design, review and revision. |

---

## Assessment Framework

Lesson checks require reasoning, not recall alone. Practical artefacts include architecture diagrams, capacity calculations, API contracts, data models, runbooks and decision records. Chapter assessments evaluate the outcomes listed for that chapter. Chapters 20–21 require end-to-end application; Chapter 22 requires an independent capstone and review.

## Projects and Case Studies

| Stage | Project | Evidence |
|---|---|---|
| Foundations | Task-management context/container maps | Boundaries, responsibilities and quality attributes |
| Requirements | Appointment-booking brief | Actors, workflows, NFRs and assumptions |
| Capacity | Photo-sharing worksheet | QPS, peaks, storage, bandwidth and headroom |
| Data/API | Multi-tenant task or booking design | API contract, ER model and constraints |
| Scaling/async | Catalogue/order workflow | Cache, replicas, queue, idempotency and outbox |
| Reliability/security | Production-readiness review | Fault domains, RPO/RTO, threat model and SLO |
| Foundational cases | Paste/file share or notification service | Complete small-system architecture |
| High-scale cases | Social, ride, media or ticketing | Workload and correctness trade-offs |
| Capstone | Multi-tenant marketplace/collaboration | Full design package, ADRs and risk register |

## Course Progression Map

```text
01 Foundations → 02 Request lifecycle → 03 Requirements → 04 Capacity
→ 05 API contracts → 06 Data modelling → 07 DB internals → 08 DB scaling
→ 09 Caching → 10 Traffic management → 11 Messaging → 12 Distributed systems
→ 13 Consistency/coordination → 14 Reliability → 15 Edge infrastructure
→ 16 Architecture styles → 17 Security → 18 Observability
→ 19 Advanced patterns/cost → 20 Foundational cases → 21 High-scale cases
→ 22 Architecture review and capstone
```

## Authoritative Learning Resources

- HTTP Semantics (RFC 9110): https://www.rfc-editor.org/rfc/rfc9110
- HTTP/3 (RFC 9114): https://www.rfc-editor.org/rfc/rfc9114
- DNS concepts (RFC 1034/1035): https://www.rfc-editor.org/rfc/rfc1034 and https://www.rfc-editor.org/rfc/rfc1035
- PostgreSQL: https://www.postgresql.org/docs/
- Redis: https://redis.io/docs/latest/
- Apache Kafka: https://kafka.apache.org/documentation/
- Google SRE book: https://sre.google/sre-book/table-of-contents/
- Google SRE workbook: https://sre.google/workbook/table-of-contents/
- AWS Well-Architected Framework: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- Azure Architecture Center: https://learn.microsoft.com/azure/architecture/
- Kubernetes concepts: https://kubernetes.io/docs/concepts/
- OWASP Top 10: https://owasp.org/www-project-top-ten/

Manuscript authors must verify references and that each source supports the claim. Never invent citations or vendor capabilities.

## Scope Boundaries

This course teaches system-design decisions; it does not replace Backend Development implementation, Distributed Systems theory, Software Architecture governance, packet-level Networking, DBMS administration or provider-specific Cloud/DevOps labs. Introduce these subjects only as needed and cross-link their dedicated CodeMastery courses.

## Existing Published Content Preservation

The original 18 published manuscripts and one-chapter plan are preserved under `legacy/`. Their educational content is unchanged. The deployment seed remains unchanged and continues to represent the live 18-lesson edition. Expanded chapters and lesson specifications are `planned`, not published.

## SVG Standards and Completion Requirements

Each planned lesson has one dedicated original SVG. Add more when independent mechanisms need separate explanation. Every SVG must have a responsive `viewBox`, accessible `title` and `desc`, readable labels, no external dependencies, a meaningful caption and a correct relative reference. Validate XML, legibility and reference resolution.

A chapter becomes complete only when four learner-facing manuscripts are reviewed, all examples/exercises/answer guidance are present, visuals are accurate and linked, references verified, IDs/links validated and the chapter assessment passed. Use `planned` → `in-progress` → `review` → `completed` → `published`; publication requires integration and live verification.
