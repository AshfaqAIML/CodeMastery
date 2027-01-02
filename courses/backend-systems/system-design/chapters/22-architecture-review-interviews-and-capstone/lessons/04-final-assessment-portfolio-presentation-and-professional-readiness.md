---
lesson_id: SYSTEM-DESIGN-CH22-L04
title: "Final Assessment, Portfolio Presentation and Professional Readiness"
chapter_id: SYSTEM-DESIGN-CH22
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 160
order: 4
tags: "system-design,assessment,portfolio,interview,professional-readiness"
---

# Final Assessment, Portfolio Presentation and Professional Readiness

## Lesson Summary

This final lesson evaluates whether a learner can design, explain, challenge and improve a software system independently. It defines a practical competency rubric, a timed scenario assessment, a panel-style architecture defence, a revision exercise and a portfolio format that makes the work reviewable by another engineer.

The worked assessment uses a ticketing and flash-sale platform. It tests inventory correctness, admission control, payment uncertainty, regional recovery and cost. The candidate receives an initial brief, makes assumptions explicit, designs a system, and then responds to changed constraints. The goal is not to guess one approved architecture. It is to show sound reasoning, protect critical invariants, compare alternatives, identify evidence gaps and change a design without hiding the consequences.

The lesson also shows how to turn a course capstone into a useful portfolio artefact. A portfolio should make the problem, role, assumptions, decisions, evidence, limitations and next steps clear. It must distinguish what was designed, simulated, tested and operated. It is not a claim of production experience when no production system was built.

## Why This Lesson Matters

A diagram can be attractive while the system it represents is incorrect. A candidate may draw a queue, cache, database and several services but fail to explain what happens when two customers claim the final ticket at the same time. Another candidate may calculate average request rate correctly but never model peak traffic, retries or the payment provider's ambiguous response. A third may propose multi-region failover without stating what data can be lost or how split-brain writes are prevented.

Professional readiness requires more than remembering patterns. An engineer must be able to:

- understand the business objective and establish the design boundary;
- identify which requirements are mandatory and which are negotiable;
- calculate workload using visible assumptions;
- preserve data invariants under concurrency and partial failure;
- select architecture components for a reason;
- explain security and operational controls;
- communicate uncertainty without disguising it;
- revise a decision when requirements change;
- leave useful documentation for the next engineer.

This assessment evaluates those behaviors through observable evidence. It does not promise that a learner will pass every hiring interview, receive a job offer or be ready to own every production system. Roles differ, and professional readiness grows through implementation, review, incidents, mentoring and continued practice.

## Learning Objectives

By the end of this lesson, learners should be able to:

- assess system-design competence using observable criteria rather than diagram appearance or technology vocabulary;
- complete a time-boxed independent design exercise with explicit scope and assumptions;
- defend requirements, workload, data ownership, API behavior, architecture and trade-offs;
- respond to new information about consistency, failover, security and cost;
- distinguish a proposed design from a validated implementation;
- present an architecture portfolio with reproducible calculations, diagrams, ADRs, risks and test plans;
- explain limitations and unresolved risks honestly;
- convert assessment feedback into a prioritised learning and revision plan.

## Prerequisites and Assessment Philosophy

Complete Lessons 22.1–22.3 and the preceding course chapters. The assessment expects learners to bring together requirements discovery, capacity estimation, API and data modelling, databases, caching, asynchronous processing, distributed correctness, reliability, security, observability, cost and architecture communication.

The assessment is **open reference**: learners may consult official documentation and their own notes. The objective is not to reward memorisation of vendor settings. During a timed panel, the assessor may ask the learner to explain a cited behavior or state what must be verified for a specific technology version.

A fair assessment gives each candidate the same starting facts, time boundaries, evaluation criteria and opportunity to clarify the problem. New constraints are introduced deliberately and consistently. They are not secret facts that the candidate was expected to know. The assessor evaluates how the candidate reasons when the situation changes.

A good design can choose a different architecture from the worked answer. It must satisfy the stated invariants or clearly explain which requirement cannot be met, why, and what decision is needed from the product owner.

## What the Assessment Measures

### Competence is demonstrated through evidence

A **competency** is an ability to perform a relevant task to an expected standard. In system design, competencies should be observable. “Understands scalability” is too vague to score consistently. “Calculates average and peak request rates, identifies the dominant bottleneck and proposes a measurable load test” is observable.

A candidate may demonstrate a competency through:

- a calculation with assumptions and units;
- a diagram whose components and arrows describe real responsibilities and request paths;
- a schema or API contract that preserves stated invariants;
- a failure analysis that predicts system behavior;
- a decision record comparing alternatives;
- a test plan with measurable pass conditions;
- a clear explanation during a review.

No single artefact proves the whole competency. A diagram can show intended flow, but only a test or implementation can demonstrate that the flow actually works.

### Four performance levels

Use a four-level scale for each scored dimension:

| Level | Description | Typical evidence |
|---|---|---|
| 0 — Missing or unsafe | The response is absent, internally inconsistent or breaks a critical invariant. | Inventory can oversell; payment retries can charge twice; a major trust boundary is ignored. |
| 1 — Developing | The candidate identifies part of the issue but omits important mechanisms, assumptions or failure behavior. | Names a queue but does not explain admission, retry, ordering or backpressure. |
| 2 — Competent | The design is correct for the stated scope and the candidate explains the main trade-offs and failure paths. | Gives a workable path, states assumptions and identifies what must be measured. |
| 3 — Strong and defensible | The candidate reasons independently, compares alternatives, exposes uncertainty and proposes concrete validation. | Explains why a simpler design is sufficient, identifies limits and adapts coherently to changed requirements. |

The score is a guide for structured feedback, not a scientific measurement of a person's engineering potential. Assessors should record evidence supporting the level and avoid scoring confidence, accent, speed of speech or familiarity with a preferred vendor as substitutes for reasoning.

### Competency matrix

| Competency | What the candidate must demonstrate | Evidence to look for |
|---|---|---|
| Problem framing | Clarify users, critical journeys, scope, exclusions and assumptions. | Requirements table, questions, constraints and invariants. |
| Workload modelling | Estimate rates, concurrency, storage and burst behavior. | Calculations, units, peak factors, sensitivity and headroom. |
| Data correctness | Identify authoritative state, transactions, constraints and concurrency races. | Data model, invariant, transaction or coordination strategy. |
| API and interaction design | Define contracts, errors, pagination, retries and idempotency. | Example endpoints, request/response behavior and sequence. |
| Architecture and boundaries | Select components and ownership boundaries proportionate to the product. | Context/container view and explained request paths. |
| Scalability and performance | Identify bottlenecks, hot keys, queues, caching and admission controls. | Read/write paths, limits, backpressure and load-test plan. |
| Reliability and recovery | Explain partial failure, redundancy, RPO/RTO and safe recovery. | Failure table, recovery design and test conditions. |
| Security and privacy | Identify assets, trust boundaries, abuse cases and least-privilege controls. | Threat model, authorisation and audit plan. |
| Operability and observability | Define useful signals, SLOs, alerts and runbooks. | SLI/SLO definitions, dashboards, alert and incident actions. |
| Cost and trade-offs | Identify cost drivers and compare options without weakening critical guarantees unknowingly. | Cost model, sensitivity and ADRs. |
| Communication and evidence | Explain choices, limitations and validation status clearly. | Structured presentation, review responses and accurate portfolio claims. |

## Final Assessment Structure

The complete assessment is designed to take about 2 hours 40 minutes (160 minutes), split into independent work and a review. A course instructor may spread it over two sessions.

| Stage | Suggested time | Candidate activity | Assessed output |
|---|---:|---|---|
| Read and clarify | 15 min | Read the brief, ask priority questions and state assumptions. | Scope and requirements |
| Independent design | 75 min | Estimate workload, model data, draw architecture and trace critical paths. | Design pack |
| Failure and change analysis | 25 min | Respond to consistency, failover and cost changes. | Updated decisions and risk notes |
| Panel defence | 25 min | Explain the design and answer challenge questions. | Oral reasoning and evidence |
| Revision note | 20 min | Record changes, unresolved issues and next validation steps. | Decision log and learning plan |
| **Total** | **160 min** | **Complete the assessment and review.** | **Full assessment evidence pack** |

The time boundaries create a comparable exercise. They do not require a learner to produce a production specification in 75 minutes. A good candidate prioritises the highest-risk questions rather than pretending every detail can be completed equally.

A candidate may state that a number is unknown and propose how to obtain it. That is better than inventing precise measurements. The candidate must still explain how the unknown affects the decision.

## Worked Assessment — A Ticketing and Flash-Sale Platform

### Initial brief

A product company is launching an online ticketing service for concerts and other reserved-seat events. Customers discover an event, view availability, enter a controlled purchase flow, reserve seats temporarily, pay through an external provider and receive a confirmed ticket. Event organisers manage inventory and reporting.

For this assessment, assume:

- One headline event has 12,000 saleable tickets.
- Approximately 250,000 visitors are expected during a ten-minute sale window.
- Purchase intent may reach 50,000 attempts during that window.
- Traffic is bursty; a short peak may reach five times the ten-minute average.
- A checkout session lasts about 90 seconds on average after admission.
- A temporary reservation expires after five minutes unless its payment state requires reconciliation.
- The payment provider can return success, failure or an unknown outcome such as a timeout after it has processed the request.
- Event pages and public metadata are mostly read-only during the sale.
- The business wants to avoid overselling and duplicate charging.
- The service must provide an understandable customer status even when downstream notifications are delayed.

The brief intentionally does not prescribe a cloud provider, database engine, queue, programming language or number of microservices. Candidates should select only the details needed to explain the design.

### Clarifying questions and assumptions

A strong candidate first separates business rules from implementation options. Relevant questions include:

- Are tickets assigned to numbered seats or quantities in a general-admission section?
- Can one order contain multiple seats?
- Does payment capture occur immediately, or is payment authorised and captured after confirmation?
- What is the exact rule for a payment timeout?
- Can a customer hold more than one reservation?
- Are organisers allowed to manually adjust inventory during a sale?
- What level of regional recovery is required?
- Which event and order data must be retained for legal, financial or customer-support reasons?
- Is the sale limited to one region or available globally?

For the worked answer, assume reserved seats, a maximum of four tickets per order, one active hold per customer for this event, and a single inventory authority for the event. A successful ticket sale must correspond to one confirmed seat assignment and one reconciled payment outcome. The system must never confirm a seat to two orders.

Write the invariants before selecting components:

1. Confirmed plus active-held seats must never exceed 12,000 saleable seats.
2. One seat can have at most one active owner or confirmed order.
3. A customer-visible success response means the order and ticket state have durably reached the defined confirmed state.
4. A retry of the same purchase or payment operation must not create a second order or charge.
5. An unknown payment outcome must be reconciled before the system makes a contradictory decision.
6. Expired or failed reservations release inventory only when the payment state is safe to release.
7. A delayed email or push notification must not undo a committed ticket sale.

These are testable business rules. “Use a fast database” is not an invariant.

### Workload calculations

The ten-minute window contains 600 seconds.

Average visitor arrival rate:

    250,000 / 600 ≈ 416.7 visitors/second (about 417)

At a five-times short peak, using the unrounded average:

    416.7 × 5 ≈ 2,083 visitor arrivals/second

Average purchase-intent rate:

    50,000 / 600 ≈ 83.3 purchase attempts/second (about 83)

At a five-times short peak, using the unrounded average:

    83.3 × 5 ≈ 416.7 purchase attempts/second (about 417)

These are approximate arrival rates, not guaranteed throughput requirements. The candidate should ask whether purchase intent is evenly distributed, whether automated clients are present, and how much traffic is generated by status refreshes.

For example, if 250,000 visitors remain in a waiting room and each polls every 15 seconds, the status endpoint may receive approximately:

    250,000 / 15 ≈ 16,667 poll requests/second

A five-second polling interval would raise that to 50,000 requests/second before retries and burst synchronization. A design should use jittered polling, adaptive intervals, cached status or a push mechanism where appropriate. Server-sent events and WebSockets reduce repeated polling but introduce connection, fan-out and reconnect capacity requirements; they are not free.

Suppose the admission system allows at most 80 new checkout sessions each second because that is the provisional safe rate established by dependency and load testing. If a checkout session remains active for 90 seconds on average, Little's Law estimates:

    L = arrival rate × average time
    L = 80 sessions/second × 90 seconds
    L ≈ 7,200 concurrent checkout sessions

This estimate is useful for planning application and dependency concurrency. It is not the inventory reservation count. Admission tokens do not reserve tickets. A ticket hold is created only after the authoritative inventory operation succeeds.

A critical assessment point is whether the candidate distinguishes visitors, admitted checkout sessions, active holds, payment attempts and confirmed sales. Treating all of these as the same quantity is a design error.

### A defensible high-level design

One reasonable design has the following logical components:

- An edge layer serves cacheable event metadata and applies bot, connection and request controls.
- A waiting-room or admission service issues scoped, expiring admission tokens and controls checkout-start rate.
- An application API authenticates customers, validates token scope and applies order limits.
- An inventory authority performs atomic seat claims or conditional quantity updates.
- A reservation/order service records holds, order state and expiry.
- A payment adapter calls the external provider using stable idempotency keys.
- A reconciliation worker handles unknown payment outcomes, webhooks and delayed provider events.
- A transactional outbox publishes ticket, order and notification events after durable state changes.
- Notification workers deliver email or push messages independently of the synchronous purchase path.
- Observability and operational controls measure inventory, payment ambiguity, queue age, latency, errors and admission pressure.

This is a logical design, not an instruction to create a separate network service for each component. A modular application can own order and reservation logic while a dedicated admission control and worker process scale independently.

### The critical reservation path

A safe purchase path is:

1. The customer receives a valid admission token scoped to the event and a bounded checkout window.
2. The API authenticates the customer, checks the token and verifies purchase limits.
3. The inventory authority atomically claims the requested seat or quantity only if it is available.
4. The system creates a reservation with a unique identifier and an expiry time.
5. The payment adapter requests payment using a stable provider idempotency key tied to the order/payment attempt.
6. A definitive success transitions the order and reservation to confirmed according to the chosen payment protocol.
7. A definitive failure releases the reservation after the system has established that no successful payment remains in flight.
8. An unknown outcome moves the payment attempt to a pending-reconciliation state. The system queries the provider or waits for a verified webhook before deciding whether to confirm, retry safely or compensate.
9. The committed business transition creates outbox events for ticket delivery and customer notification.
10. Workers deliver side effects idempotently and expose delayed or failed work to operations.

The most important point is that the inventory claim is atomic and payment uncertainty is explicit. A timeout is not equivalent to payment failure. A late success after a hold has expired requires a defined compensation path; it must not silently create a second owner for a seat.

### Panel challenge: consistency

The assessor says:

> Two customers submit requests for the final seat within a few milliseconds. Both API servers read that the seat appears available. What prevents both orders from succeeding?

A competent answer identifies a single authoritative write decision. Examples include a conditional database update, a unique constraint on active seat ownership, or a transaction using appropriate locking/isolation. The chosen approach must make the state transition atomic. A prior read followed by an unconditional write is unsafe.

For a reserved-seat event, a relational design can represent seat ownership with a constrained row. The write claims the seat only when its state is available, and the transaction records the reservation. A unique constraint can provide an additional invariant. The candidate should explain contention on popular seats and how the design avoids a second, stale inventory authority.

A weak answer says “the database handles concurrency” without describing the transaction or constraint. Another weak answer introduces a distributed lock without explaining lease expiry, fencing, ownership and what happens when the lock holder pauses. A distributed lock is not automatically stronger than an atomic database operation for a database-owned inventory invariant.

### Panel challenge: payment uncertainty

The assessor says:

> The payment provider times out. The customer refreshes the page and retries. Later, the provider sends a success webhook. What should happen?

A strong answer distinguishes the API response from provider state. The first timeout is an unknown outcome. The service keeps the payment attempt identifiable, uses a stable idempotency key, queries the provider or reconciles verified webhook events, and prevents a fresh attempt from accidentally creating a second charge. The user sees a pending state rather than a false failure or premature confirmation.

The system must define the interaction between payment success and reservation expiry. It may extend or protect the hold during bounded reconciliation, or use a compensation/refund path if the seat can no longer be confirmed. The design must be explicit and tested. “Retry the payment request” without idempotency can duplicate charges.

### Panel challenge: regional failover

The assessor adds:

> The business now requires a recovery point objective (RPO) of at most one minute and a recovery time objective (RTO) of at most 30 minutes after loss of the primary region.

RPO describes the maximum acceptable data loss measured in time. RTO describes the target time to restore service. The candidate must state which data is included: seat ownership, orders, payment attempts, provider reconciliation state, outbox events and audit evidence may have different recovery implications.

A defensible answer identifies the authoritative write region and the replication strategy. It compares asynchronous replication with a bounded-lag and monitored recovery process against stronger cross-region acknowledgement or consensus approaches that may add latency and reduce availability during a partition. It explains how the standby region is promoted, how old writers are fenced, how idempotency and provider reconciliation continue, and how duplicate or delayed events are handled.

The candidate should not promise the RPO merely because a replica exists. If replication lag is not bounded, monitored and included in the failover procedure, the target has not been demonstrated. If two regions can both accept seat claims during a partition, the design risks split-brain inventory. A recovery exercise must prove both the data-loss bound and the time-to-service objective for the selected failure scenario.

### Panel challenge: cost

The assessor then says:

> Finance requires a 20% reduction in the expected monthly platform cost. The correctness and recovery requirements do not change. What would you examine first?

A strong answer begins with measured cost drivers rather than randomly removing redundancy. Candidates might inspect idle capacity outside event windows, duplicated event metadata, polling volume, over-retained logs, unbounded object versions, inefficient queries, over-provisioned worker pools and unnecessary always-on compute.

Possible changes include CDN caching for public event data, event-aware autoscaling with safe warm capacity, separate interactive and bulk worker pools, more efficient status updates, controlled telemetry retention and workload-based storage tiers. Each proposed saving must be checked against latency, security, failure and recovery requirements.

A weak answer removes the inventory constraint, disables reconciliation, eliminates necessary recovery copies or cuts security controls without quantifying the consequence. Cost optimisation changes the design; it does not make the original guarantees disappear.


## Topic-Specific Visual

![Final Assessment, Portfolio Presentation and Professional Readiness: Six-stage path from clarification and independent design through evidence presentation, panel challenge, revision and portfolio publication, with critical quality gates.](../assets/svg/04-final-assessment-portfolio-presentation-and-professional-readiness.svg)

**Figure 22.4:** The assessment moves from problem clarification to independent design, evidence presentation, challenge, revision and portfolio publication. The bottom row is not another stage; it identifies quality gates that apply throughout the process. A design cannot compensate for unsafe correctness or security behavior by scoring highly on presentation, and a portfolio must distinguish proposed work from tested or operated work.

Read the stages from left to right. The first two stages establish the problem and produce a design. The candidate then presents artefacts and defends them against changed constraints. Review feedback drives a revision and a measurable validation plan. The final portfolio communicates the result and the remaining learning work. The dashed return path emphasizes that review is iterative rather than a one-way graduation ceremony.

## Scoring the Final Assessment

### Weighted rubric

The following rubric uses 100 points. Each assessor should record a short evidence note for every dimension.

| Dimension | Weight | Full-credit evidence |
|---|---:|---|
| Requirements and assumptions | 10 | Clear user journeys, scope, constraints and invariants |
| Capacity and workload | 10 | Reproducible calculations, units, peak and uncertainty |
| Data correctness and concurrency | 15 | Atomic inventory ownership, state model and safe races |
| API and interaction behavior | 10 | Idempotency, errors, retry and customer-visible states |
| Architecture and boundaries | 10 | Proportionate components and coherent request paths |
| Reliability and regional recovery | 15 | Explicit RPO/RTO, fencing, replication trade-offs and test plan |
| Security and privacy | 10 | Authentication, authorisation, abuse controls and audit |
| Observability and operations | 5 | Actionable signals, SLOs, dashboards and runbooks |
| Cost and trade-offs | 5 | Cost drivers and savings that preserve critical guarantees |
| Communication and evidence quality | 10 | Clear defence, accurate claims, alternatives and limitations |
| **Total** | **100** | |

A suggested interpretation is:

| Score | Interpretation | Next action |
|---|---|---|
| 85–100 | Strong and defensible | Extend with implementation and production-style validation. |
| 70–84 | Competent with gaps | Fix the two weakest dimensions and repeat the changed-constraint exercise. |
| 50–69 | Developing | Revisit the relevant course chapters and complete a smaller guided design. |
| Below 50 | Not yet demonstrated | Rebuild the fundamentals and repeat the assessment with feedback. |

The total score is not the only result. Some failures are **gating failures**:

- the design can oversell inventory under the stated race;
- a payment retry can create duplicate charges without a defined control;
- an unknown payment result is treated as definitive failure;
- regional failover permits two active writers to allocate the same inventory;
- a critical security boundary is knowingly absent;
- the candidate claims tests or production operation that did not happen.

A gating failure means the design has not yet demonstrated safe handling of that critical requirement, even if the total score is high. The learner should correct the design and repeat the relevant section.

### How assessors should give feedback

Feedback should be specific and tied to evidence. Prefer:

- **Observation:** The reservation flow reads availability and later writes a hold without an atomic condition.
- **Impact:** Two requests can claim the same final seat.
- **Evidence:** The sequence diagram has no conditional update, lock or uniqueness constraint.
- **Improvement:** Add an atomic claim operation and a concurrent test with two simultaneous requests.
- **Recheck:** Verify that exactly one request succeeds and that the losing request receives a safe response.

Avoid feedback such as “think more about scalability” or “use microservices”. It does not identify what was wrong or how to improve it.

## Portfolio Presentation — Make the Design Reviewable

### A portfolio is evidence, not decoration

A system-design portfolio should allow another engineer to understand the problem, follow the reasoning and challenge the result without needing the author present. It can contain a course capstone, a personal project, an implementation exercise or a carefully labelled simulation.

A portfolio can demonstrate design ability without claiming that the system served real customers. Be precise about the work:

- **Designed:** An architecture or model was proposed and documented.
- **Prototyped:** A limited implementation was built to explore a mechanism.
- **Simulated:** A controlled experiment or model was run with stated assumptions.
- **Tested:** A specific implementation or prototype passed a named test.
- **Deployed:** A version was placed in a real environment.
- **Operated:** The author observed and supported the running system over time.

These labels are not interchangeable. A load calculation is not a load test. A diagram is not a deployment. A local container run is not evidence of multi-region failover.

### Recommended portfolio structure

A repository or project page can use this structure:

    system-design-capstone/
      README.md
      docs/
        01-problem-and-scope.md
        02-requirements-and-assumptions.md
        03-architecture/
          context.svg
          containers.svg
          critical-request-path.svg
        04-data-and-api.md
        05-capacity-estimates.md
        06-security-and-threat-model.md
        07-reliability-and-observability.md
        08-cost-and-trade-offs.md
        09-risk-register.md
        10-validation-plan.md
        11-review-and-revisions.md
      decisions/
        ADR-001-inventory-authority.md
        ADR-002-regional-recovery.md
      evidence/
        test-results/
        load-models/
      CHANGELOG.md

The exact file count is not important. The goal is to keep requirements, decisions, diagrams and evidence easy to locate. Use filenames that describe their contents and version diagrams alongside the text that explains them.

### README template

A portfolio README should answer these questions near the beginning:

**Project title and one-sentence summary:** What system is being designed, and for whom?

**Status and evidence level:** Is it a design study, prototype, simulation, tested implementation, deployment or operated system?

**Problem and scope:** What user problem is addressed? Which workflows are included and excluded?

**My contribution:** Which parts did the author design, implement, test, review or document? Was the work individual or collaborative?

**Requirements and assumptions:** What are the functional requirements, quality targets, workload inputs and invariants?

**Architecture:** Where are the context and container diagrams? Which critical request/data paths are explained?

**Data and APIs:** What owns authoritative state? Which constraints, contracts, retries and idempotency rules matter?

**Capacity:** Which calculations are included? Which figures are assumptions rather than measured traffic?

**Reliability and security:** What are the failure modes, threat boundaries, recovery objectives and operational controls?

**Decisions:** Where are the ADRs and alternatives?

**Validation:** Which tests or simulations were actually run? What passed, failed or remains untested?

**Limitations and next work:** Which requirements are not yet demonstrated, and what would be done next?

A reviewer should be able to find the most important limitation without searching through several pages of promotional language.

### Present diagrams at the right level

Use a system context diagram to show users, the system and its external dependencies. Use a container or deployment view to show applications, databases, queues and other runtime units. Use a component diagram only when internal responsibilities need more detail. A sequence diagram should explain a time-ordered interaction such as reservation and payment reconciliation.

The C4 model provides a useful set of progressively detailed diagram types. Do not force every diagram into a notation that obscures the design. Label relationships with the purpose or protocol where useful, distinguish synchronous and asynchronous paths, identify authoritative data ownership and mark trust boundaries.

A diagram should answer a question. If a line does not change the reader's understanding of a request, data or control path, it may not be needed.

### Show calculations so another person can reproduce them

A capacity page should include:

- the input assumptions and their source or rationale;
- the equation and units;
- average and peak values;
- the peak factor and uncertainty;
- the bottleneck or component being estimated;
- what the calculation does not include;
- the measurement or load test that would validate it.

For example, a statement such as “the system supports 10,000 requests per second” is weak without workload, payload, latency, dependency and test conditions. A better statement is: “The initial model estimates 2,000 requests per second at the edge under the stated burst profile; this is an estimate, not a measured capacity result. A representative load test is still required.”

### Document decisions and revisions

An ADR should capture context, decision drivers, alternatives, decision, consequences and validation. A good portfolio also shows when the decision changed and why. Do not rewrite history to make the final architecture look inevitable.

A revision note can say:

- Original decision: admit checkout sessions at a fixed global rate.
- Review finding: one event with a concentrated traffic burst can consume all admission capacity.
- Revision: scope admission tokens by event and apply per-event and global ceilings.
- Consequence: routing and capacity controls become more complex.
- Validation still required: burst test with two simultaneous high-demand events.

This makes the learning visible and shows that architecture is an evolving set of decisions.

### Keep public artefacts safe and professional

Before publishing a repository:

- remove credentials, tokens, private endpoints and customer data;
- use synthetic identifiers and sample records;
- remove employer or client details that are not authorised for disclosure;
- avoid publishing security-sensitive internal diagrams or incident details;
- attribute external diagrams, text, datasets and code correctly;
- ensure links and images are accessible;
- use a licence only when the author has the rights to grant it;
- describe collaboration and ownership accurately.

A public portfolio is not a reason to publish confidential information. A redacted diagram may be more appropriate than a complete internal architecture.

## Portfolio Presentation — A Short Technical Defence

A clear presentation can follow this sequence:

1. **Problem and users:** State the product objective and primary users.
2. **Requirements and invariants:** Identify what must be true and which targets matter most.
3. **Workload:** Show the few calculations that drive the design.
4. **Architecture:** Explain the major components and ownership boundaries.
5. **Critical path:** Trace one successful request and one failure path.
6. **Trade-offs:** Compare the selected design with at least one credible alternative.
7. **Validation:** State what has been tested, what has not and what evidence is next.

Keep the presentation focused on decisions. Do not spend most of the time reading every box in a diagram.

During questions, answer the specific challenge first. Then state the design mechanism, consequence and evidence needed. When uncertain, say what assumption you are making and how you would test it. A professional answer can be “I do not know the provider's exact behavior; I would verify its documented idempotency and webhook semantics before finalising this path.” Guessing a provider guarantee is not stronger than identifying the knowledge gap.

## Worked Portfolio Review — Presenting the Ticketing Design

### A concise opening

A strong opening might be:

> “I designed a ticketing flow for a reserved-seat event with 12,000 tickets and a ten-minute sale window. The primary correctness requirement is that one seat can never be confirmed to two orders. The initial workload model estimates about 417 visitor arrivals per second on average and about 2,083 per second at a five-times short peak. I separate waiting-room admission from inventory reservation. The inventory authority performs the atomic seat claim, and payment uncertainty is reconciled using stable payment identity and verified provider events. The regional recovery and cost changes are documented as trade-offs rather than assumed to be solved by adding replicas.”

This opening gives the reviewer the problem, a key calculation, the main correctness mechanism and the unresolved design areas. It is more useful than listing technologies.

### Answer the consistency challenge

The reviewer asks how the final seat is protected. The candidate should point to the authoritative inventory write, describe the atomic condition or unique ownership constraint, and show the concurrent test. If the implementation does not exist, the candidate must label the test as planned rather than passed.

### Answer the failover challenge

The reviewer asks whether the standby region can safely become the writer. The candidate should point to the recovery decision record, identify replication lag and fencing assumptions, distinguish RPO from RTO, and explain the failover test. The candidate should state whether the target is designed, simulated or verified.

### Answer the cost challenge

The reviewer asks which 20% reduction is most plausible. The candidate should present measured or estimated cost drivers, propose changes that do not weaken inventory correctness or recovery requirements, and name the performance/reliability tests needed to detect regressions.

### Revise the portfolio after review

A useful revision record might contain:

| Review finding | Change made | Remaining evidence |
|---|---|---|
| Waiting-room polling may create a large synchronized burst. | Added jitter, adaptive polling and cached status design. | Test reconnect and burst behavior. |
| Payment timeout was incorrectly modelled as failure. | Added unknown/pending state and reconciliation path. | Test delayed webhook and repeated provider response. |
| Regional promotion did not identify old-writer fencing. | Added explicit single-writer promotion and fencing decision. | Run regional failover exercise. |
| Cost model omitted telemetry ingestion. | Added log volume, retention and sampling as cost drivers. | Measure representative event volume. |

A revision does not erase the original weakness. It records how the design improved and which claims remain unproven.

## Revision and Learning Plan

### Prioritise gaps by risk and dependency

After assessment, group feedback into:

- **Critical correctness or safety gaps:** Could violate data integrity, expose private data, double-charge a customer or create an unrecoverable state.
- **Core design gaps:** Prevent the system from meeting important performance, availability or operating requirements.
- **Communication gaps:** Make decisions difficult to review even if the underlying reasoning is sound.
- **Polish and extension:** Improve diagrams, naming, alternative analysis or future evolution without blocking the first design.

Fix critical gaps first. Do not spend time polishing diagram colours while a payment timeout can create duplicate charges.

### Convert feedback into a measurable plan

Use this format:

| Gap | Current evidence | Target behavior | Practice or validation | Completion evidence |
|---|---|---|---|---|
| Concurrency | Design has no atomic seat claim. | Exactly one of two competing claims succeeds. | Implement or model conditional claim; run concurrent test. | Test output and explanation. |
| Regional recovery | RPO is stated but not demonstrated. | Recovery exercise stays within agreed RPO/RTO. | Simulate replica lag and regional promotion. | Timed recovery record. |
| Cost | Estimate omits telemetry and egress. | Major cost drivers and sensitivities are visible. | Build a workload-based cost worksheet. | Reproducible assumptions and totals. |
| Communication | Presentation lists tools before requirements. | Explain the decision path from user need to evidence. | Repeat an eight-minute presentation and peer review. | Recorded rubric and revised outline. |

Set a review date that suits the learner's schedule. A learning plan should create an achievable next action, not an unbounded list of technologies to study.

### Reassessment

Reassess the weakest dimensions with a new constraint, not by asking the candidate to repeat the memorised answer. Examples include:

- the payment provider now delivers duplicate and out-of-order webhooks;
- one event becomes ten times larger than the normal event;
- a new regulation changes data retention or regional location;
- the cost budget is cut while availability targets remain fixed;
- a dependency becomes unavailable during a high-traffic period.

The candidate should explain what changes, what does not change, which invariant is threatened, what new evidence is needed and whether an ADR must be superseded.

## Common Mistakes and Misconceptions

### Claiming readiness from a diagram alone

A diagram shows an intended architecture. It does not prove that code, configuration, permissions, failure handling or capacity behave as intended. Pair diagrams with contracts, calculations, tests and explicit limitations.

### Treating an assessment score as a hiring guarantee

A score is evidence from one assessment under one set of conditions. Different roles require different depth, coding ability, production experience and collaboration. Use the score to identify development priorities, not to promise employment outcomes.

### Hiding unresolved risks

A design that names an unresolved risk is more reviewable than one that pretends the risk does not exist. State the impact, owner or decision needed, mitigation options and validation date.

### Confusing planned validation with completed validation

A load-test plan is not a load-test result. A recovery procedure in a document is not a successful recovery exercise. Label proposed, simulated and tested evidence separately.

### Optimising for the assessor's preferred technology

The assessment rewards reasoning against requirements. A well-justified relational database can be better than a fashionable distributed store. A modular monolith can be better than many microservices. The candidate should explain conditions that would change the choice.

### Giving a confident answer to an unknown provider behavior

A candidate should identify which contract or version-specific behavior needs verification. Inventing an API guarantee, database default or cloud feature can make an otherwise good design unsafe.

### Publishing confidential or misleading portfolio material

Do not reveal secrets, customer information or internal architecture without permission. Do not imply that a prototype served real users or that a simulated failover proves production recovery.

### Treating every feedback item as equally important

A typo and an inventory race do not have equal impact. Prioritise by consequence, likelihood, dependency and the cost of delaying correction.

## Knowledge Check

### What makes a competency assessable?

**Answer guidance:** It must describe observable behavior and evidence. “Understands reliability” is vague. “Identifies failure domains, states RPO/RTO and proposes a recovery test” can be assessed consistently.

### Why are correctness failures treated as gates rather than ordinary rubric points?

**Answer guidance:** A design that can oversell seats or double-charge customers does not meet the product's critical business invariant. Strong communication or diagrams cannot compensate for a failure that makes the product unsafe.

### A candidate has a complete architecture diagram but no load test. What can they claim?

**Answer guidance:** They can claim to have designed a capacity model and documented a load-test plan. They cannot claim measured throughput or validated capacity. The evidence level should be explicit.

### Why introduce a changed constraint during the panel?

**Answer guidance:** It tests whether the candidate understands the reasoning behind the design or has memorised a diagram. The change should be provided consistently and should not depend on secret facts.

### What should a portfolio say about collaborative work?

**Answer guidance:** It should identify the author's contribution, the team's contribution and which decisions or artefacts the author personally produced. It should not claim sole ownership of shared work.

### The candidate's score is 88, but the design can allocate the same seat twice. Is the assessment passed?

**Answer guidance:** No. The invariant failure is a gate. The learner must correct the atomic allocation design and demonstrate the relevant concurrency behavior before claiming readiness on this scenario.

### What is the difference between a design decision and evidence that it works?

**Answer guidance:** A decision states what the team intends to build and why. Evidence comes from implementation, analysis, testing, simulation or operation appropriate to the claim. The portfolio must say which type of evidence exists.

### Additional reasoning questions

1. Which assessment dimensions are most important for a system that handles money or scarce inventory?
2. How would you make the panel fair for candidates who use different technologies?
3. Which public artefacts should be removed or redacted before publishing a portfolio?
4. How should a candidate respond when a new constraint invalidates an earlier decision?
5. What evidence would justify changing a design status from proposed to validated?

## Practical Activity — Complete the Final Assessment and Portfolio

### Candidate task

Submit a design for the ticketing scenario using the initial brief and the changes introduced in the worked assessment. You may use diagrams and references, but every assumption and validation status must be visible.

### Required deliverables

1. One-page problem statement, actors, scope and exclusions.
2. Functional requirements, quality targets and six or more critical invariants.
3. Workload calculations for visitor arrival, purchase attempts, peak traffic, polling and concurrency.
4. Context and container architecture views plus one detailed reservation/payment sequence.
5. Data model and authoritative inventory transition.
6. API contracts covering admission, reservation, payment and order status.
7. Failure analysis for concurrent seat claims, unknown payment, duplicate webhook and regional loss.
8. Recovery decision with RPO/RTO, replication trade-offs, writer fencing and a validation plan.
9. Threat model and abuse controls for bots, account takeover, replay and payment callback forgery.
10. SLO and observability plan with actionable alerts and operational runbooks.
11. Cost driver model and a reasoned 20% cost-reduction proposal.
12. At least three ADRs covering inventory authority, payment/reconciliation and regional recovery.
13. A short technical presentation and a revision log responding to assessor feedback.
14. Portfolio README that states accurately what was designed, implemented, tested, simulated, deployed or operated.

### Practical evaluation rubric

| Deliverable group | Weight |
|---|---:|
| Problem, scope and invariants | 10% |
| Capacity and workload | 10% |
| Data correctness and APIs | 20% |
| Architecture and paths | 10% |
| Reliability and failover | 15% |
| Security and operations | 10% |
| Cost and alternatives | 10% |
| Presentation, evidence and revision | 15% |
| **Total** | **100%** |

Use the same gating failures described in the lesson. The candidate should be able to explain every diagram and calculation without relying on unexplained labels.

### Peer-review protocol

A peer reviewer should:

1. read the requirements and identify any hidden assumptions;
2. choose one critical invariant and trace it through the architecture;
3. introduce one failure or workload change;
4. ask for one credible alternative and its downside;
5. identify one claim that needs stronger evidence;
6. record specific observations and a suggested validation.

The reviewer should challenge the design, not the person. A useful review ends with a short set of prioritised actions rather than an unbounded list of preferences.

## Professional Readiness Checklist

Before presenting a system-design portfolio, confirm:

- [ ] The problem, users, scope and exclusions are stated.
- [ ] Functional requirements and quality targets are testable.
- [ ] Assumptions include units, source or rationale and uncertainty.
- [ ] Critical invariants are explicit and tied to mechanisms.
- [ ] Diagrams show responsibilities, ownership and important paths.
- [ ] Capacity calculations can be reproduced.
- [ ] API and data contracts explain errors, retries and concurrency.
- [ ] Security boundaries and abuse cases are addressed.
- [ ] Failure modes, SLOs and recovery objectives are defined.
- [ ] Cost drivers and significant trade-offs are documented.
- [ ] ADRs explain context, alternatives, consequences and validation.
- [ ] Tests and simulations are accurately labelled.
- [ ] Unresolved risks and next actions are visible.
- [ ] No secrets or unauthorised customer information are included.
- [ ] Contributions and external sources are attributed honestly.

## Self-Assessment

Rate each statement from 1 (not yet confident) to 5 (can explain and defend independently).

| Statement | Rating |
|---|---:|
| I can define the problem, scope, assumptions and invariants before choosing components. | |
| I can estimate average and peak workload and explain uncertainty. | |
| I can model concurrency and protect critical data transitions. | |
| I can trace synchronous and asynchronous request paths. | |
| I can explain failure, retry, recovery and security behavior. | |
| I can compare alternatives using explicit decision criteria. | |
| I can present cost drivers and measurable validation steps. | |
| I can defend a design and revise it when requirements change. | |
| I can distinguish design, prototype, simulation, test, deployment and operation. | |
| I can publish a clear and honest engineering portfolio. | |

A low score identifies a practice area. Revisit the relevant course lesson, complete the corresponding practical task and repeat the assessment with a changed scenario.

## Glossary

- **ADR:** Architecture Decision Record; a concise record of context, options, decision, consequences and validation.
- **Competency:** An ability to perform a relevant task to an expected standard.
- **Evidence level:** A label describing whether work is designed, prototyped, simulated, tested, deployed or operated.
- **Gate:** A critical requirement that must pass regardless of the weighted score.
- **Invariant:** A condition that must always remain true for correctness.
- **Portfolio:** A curated, reviewable collection of work and evidence.
- **RPO:** Recovery Point Objective; maximum acceptable data loss measured in time.
- **RTO:** Recovery Time Objective; target time to restore service.
- **Rubric:** A scoring guide that describes performance levels and evidence.
- **SLO:** Service-Level Objective; a target for an SLI over a defined measurement window.
- **Validation:** Evidence that a stated design or implementation behavior has been checked using an appropriate method.

## Further Study and References

- C4 model, *Introduction*: https://c4model.com/introduction — architecture views at different levels of detail and their communication purpose.
- Google SRE Book, *Service Level Objectives*: https://sre.google/sre-book/service-level-objectives/ — defining objectives from user needs and making measurement conditions explicit.
- Google Cloud Architecture Center, *Architecture Decision Records*: https://docs.cloud.google.com/architecture/architecture-decision-records — documenting context, options and design decisions close to the code.
- AWS Well-Architected Framework, *Operational Excellence*: https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html — preparing, operating and evolving workloads.
- AWS Well-Architected Framework, *What is the Framework?*: https://docs.aws.amazon.com/wellarchitected/latest/userguide/waf.html — evaluating architecture across quality pillars and making trade-offs.

These references provide methods and examples, not a universal scoring standard. Adapt them to the system's users, business risk and technology context.

## Status

- Specification: complete; learner-facing final assessment and professional-readiness manuscript remains in-progress.
- First-pass technical/editorial and assessment review completed on 2027-01-02.
- Assessment timing corrected and made consistent: 160 minutes total (2 hours 40 minutes), including a 160-minute frontmatter estimate and an explicit total row in the stage table.
- Workload calculations cross-checked: visitor arrivals ≈416.7/s average and ≈2,083/s at 5×; purchase attempts ≈83.3/s average and ≈416.7/s at 5×; waiting-room polling ≈16,667/s at 15-second intervals and 50,000/s at 5-second intervals; 80 admissions/s × 90 seconds ≈7,200 concurrent checkout sessions.
- Weighted rubric totals 100 points; practical evaluation rubric totals 100%; critical correctness/security/recovery/evidence gates are explicit.
- Five unique Further Study URLs checked: C4 model, Google SRE SLOs, Google Cloud ADR guidance and two AWS Well-Architected references.
- Dedicated SVG revised to a vertical, mobile-friendly six-stage assessment flow with four quality gates. XML parsing and desktop/mobile render inspections passed; no scripts or duplicate IDs.
- Publication: not published.
- Remaining: independent subject-matter review, exhaustive course-wide relative-link checks, repository tests/build and preview integration.
- No website integration, deployment seed or live-site publication is claimed.
