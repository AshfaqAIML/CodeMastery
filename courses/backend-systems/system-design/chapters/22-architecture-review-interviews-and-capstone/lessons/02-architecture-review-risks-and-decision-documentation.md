---
lesson_id: SYSTEM-DESIGN-CH22-L02
title: "Architecture Review, Risks and Decision Documentation"
chapter_id: SYSTEM-DESIGN-CH22
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 60
order: 2
tags: "system-design,architecture,review,risk,adr,reliability,observability"
---

# Architecture Review, Risks and Decision Documentation

## Lesson Summary

An architecture review is a structured examination of whether a system can meet its business and engineering requirements under realistic workloads, failures and operating conditions. It looks beyond diagram aesthetics. It asks whether the design protects important invariants, isolates faults, secures data, provides measurable service behavior, remains supportable and justifies its cost.

This lesson teaches a repeatable review method. It covers quality dimensions, dependency and failure analysis, decision alternatives, risk prioritisation, Architecture Decision Records (ADRs), validation plans and the handling of accepted risks.

The worked example reviews a marketplace proposal with a shared database, synchronous fan-out and poor observability. The review distinguishes a genuine architectural weakness from an assumption that still needs evidence, then proposes a staged improvement path.

## Why This Lesson Matters

A system can look clean in a diagram and still fail in production. A checkout request may call six downstream services and succeed only when all six are healthy. Several teams may write to the same database tables without clear ownership. A database may have backups but no tested restore procedure. An application may emit logs but lack the correlation information needed to reconstruct a failed order.

Architecture review makes these weaknesses visible before they become expensive incidents.

A review is not a competition in which one reviewer tries to prove that the design is wrong. It is a collaborative way to ask:

- What must the product guarantee?
- What evidence shows that the proposed architecture can provide those guarantees?
- Which dependencies or shared resources can create a large failure blast radius?
- What happens when a component is slow, unavailable, incorrect or compromised?
- Which design alternatives are reasonable under the stated constraints?
- What risks remain after mitigation, who owns them and when will they be revisited?
- What tests, metrics or operational exercises would prove the design is ready?

The output should be a small, prioritised set of decisions and actions—not a long list of vague comments.

## Learning Objectives

By the end of this lesson, learners should be able to:

- explain the purpose and scope of an architecture review;
- assess correctness, scale, reliability, security, operability, observability and cost;
- trace critical user journeys through services, data stores and external dependencies;
- distinguish a confirmed defect from an unverified concern or missing evidence;
- identify failure propagation, shared-resource contention and excessive coupling;
- compare alternative designs using explicit decision criteria;
- write a useful ADR that records context, options, decision and consequences;
- create a risk register with evidence, severity, likelihood, ownership and validation;
- document accepted risks without treating them as resolved;
- turn review findings into measurable tests, mitigations and follow-up work.

## Prerequisites and Vocabulary

A **quality attribute** is a property that describes how well a system performs its job. Examples include correctness, availability, latency, security, durability, operability and cost. A **critical user journey** is an end-to-end activity whose failure matters to the user or business, such as completing a marketplace purchase.

A **dependency** is a component or external system that another component needs in order to complete work. A **failure domain** is a part of the system that can fail together, such as one availability zone, database cluster, deployment or shared credential. The **blast radius** is the amount of functionality, data or users affected when a failure occurs.

A **risk** is an uncertain event or condition that could affect an objective. An **issue** is a problem that already exists. A **finding** is a review observation supported by evidence or a clearly stated evidence gap. A **mitigation** reduces the likelihood or impact of a risk. A **control** is a mechanism, policy or process intended to prevent, detect or limit an unwanted outcome. **Residual risk** is the risk that remains after controls and mitigations are applied.

An **Architecture Decision Record (ADR)** captures why an important design decision was made, which alternatives were considered and what consequences are expected. A **risk register** is a maintained list of risks, their evidence, owners, mitigations and review dates. A **validation plan** says how a claim about the system will be tested or measured.

## What an Architecture Review Is—and Is Not

An architecture review evaluates a workload against its purpose and constraints. It should be consistent and evidence-led, but it need not be an audit or a lengthy ceremony. AWS describes its Well-Architected review as a conversation that should be consistent, blame-free and focused on finding critical issues and improvements. Its review guidance frames the work in three phases: prepare, review and improve. These are useful principles for vendor-neutral review as well, even though the AWS framework itself is designed around AWS workloads.

A review is not:

- a visual-design critique that rewards attractive boxes and arrows;
- a technology popularity contest;
- an attempt to force every system into microservices;
- a promise that no outage or defect will ever happen;
- a substitute for testing, threat modelling, capacity measurement or operational readiness;
- a blame exercise directed at the people who proposed or implemented the system.

The reviewer should examine the architecture and the evidence available at the time. A missing test is not proof that the system fails; it is evidence that the claim has not yet been demonstrated. Record that distinction.

### Review the workload, not just the component list

A component list might include a web application, API, database, cache and queue. That list says little about whether a user can complete a purchase when the payment provider is slow.

Start from a user journey:

1. A buyer views a listing.
2. The buyer places an item in a cart.
3. The buyer checks out.
4. The system verifies price and inventory.
5. The system creates an order and begins payment.
6. The buyer receives a truthful order status.
7. Search, recommendations, seller notifications and analytics are updated.

Now ask which steps are synchronous, which data changes must be atomic, which services are authoritative, and which failures can be handled later. Review the complete journey before judging individual technologies.

### Review early and revisit important changes

An early review can identify a one-way-door decision before it becomes expensive to reverse. Examples include allowing every service to write the same business tables, choosing a multi-region consistency model, or promising a strict durability objective without a replication design.

Review again at meaningful milestones: after a major design change, before launch, after a significant incident and when workload or business requirements change. The architecture is a living description of the system, not a one-time diagram.

## A Repeatable Review Workflow

Use three broad phases: prepare, review and improve.

### Prepare — establish context and collect evidence

Do not start with a meeting invite and an empty whiteboard. Ask the team for a concise review pack:

- product purpose, users and critical journeys;
- functional requirements and quality targets;
- workload assumptions, capacity estimates and growth expectations;
- current context, container, deployment and data-flow diagrams;
- API contracts and key data models;
- dependency list and ownership boundaries;
- security and privacy assumptions;
- SLOs, SLIs, alerts and dashboards;
- backup, restore, failover and incident runbooks;
- known incidents, outages, operational pain and open risks;
- cost estimates and the expected cost drivers;
- ADRs for consequential decisions already made.

The pack does not need to be perfect. Its purpose is to expose where evidence exists and where it is missing. Label diagrams with their date, owner and whether they describe the current system, a proposed target or an intermediate migration state.

### Agree on scope and participants

The review should include people who understand the system and the people who will operate or support it. Depending on the workload, participants may include:

- the design owner or technical lead;
- a product representative who can clarify business impact;
- engineers responsible for the critical request paths;
- database, platform or infrastructure specialists;
- security and privacy representatives;
- SRE or operations staff;
- finance or commercial stakeholders when cost or contractual risk is material.

Avoid inviting a large audience without a clear role. The goal is to bring the necessary knowledge into the conversation, not to make the review intimidating.

Agree on what is in scope, which user journeys are critical, which failure scenarios will be examined and what decisions the review is expected to produce.

### Review — test the design against evidence

Walk through the architecture from the user's point of view. For each critical journey:

1. identify the entry point and expected result;
2. trace the request through each component;
3. identify the data owner and transaction boundary;
4. mark synchronous dependencies and asynchronous events;
5. ask what happens when a dependency is slow, unavailable or returns an ambiguous result;
6. check the security boundary and identity context;
7. identify the metrics and alerts that would expose a failure;
8. compare the design with its stated requirements and workload assumptions.

Ask the team to show evidence where a claim is important. “The database is highly available” is not enough. Ask which failures are covered, how failover is initiated, how much data can be lost, how long recovery takes and when the last restore exercise occurred.

### Improve — turn findings into owned actions

Group the findings by priority. For each meaningful finding, record:

- the observed condition;
- why it matters to a user, business objective or invariant;
- evidence and remaining uncertainty;
- severity and likelihood;
- proposed mitigation or alternative;
- owner and target date;
- validation method;
- any residual or accepted risk.

A review without follow-up is a discussion, not a completed improvement cycle. The team should revisit actions, update ADRs and diagrams, and re-evaluate the risk when new evidence becomes available.

## Review Dimensions

No single checklist can replace judgement, but a consistent set of dimensions prevents reviewers from focusing only on performance or technology choice.

AWS Well-Architected groups cloud workload guidance into six pillars: operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability. This lesson adds explicit correctness and data-integrity questions because business invariants deserve direct attention in a marketplace review. These dimensions overlap: a security weakness can become a reliability incident, and a performance bottleneck can become a cost and availability problem.

### Correctness and data integrity

Correctness asks whether the system produces valid business outcomes under concurrency, retries and partial failure.

Review questions:

- What are the business invariants?
- Which component owns each important record?
- Can two requests create conflicting outcomes?
- Are price, inventory and order transitions protected by database constraints or transactions?
- Are retries idempotent?
- Can duplicate or out-of-order events change a business state incorrectly?
- Can a customer see a success response when the order is not actually committed?
- Can an administrator change an important record without an audit trail?

For a marketplace, examples include:

- a confirmed order must not exceed the available inventory;
- the charged amount must match the order's accepted price and currency;
- one payment result must not fulfil an order twice;
- one tenant must not read another tenant's private order;
- a cancelled order must not be resurrected by a delayed event.

A review should trace the exact transaction or conditional update that preserves each invariant. A box labelled “Inventory Service” does not prove that stock is allocated safely.

### Scalability and performance

Scalability asks whether the system can handle the expected workload and plausible growth without unacceptable latency, contention or expense.

Review:

- average and peak request rate;
- concurrent sessions and request distribution;
- hot keys, hot tenants and uneven traffic;
- database query patterns, indexes, lock contention and connection pools;
- cache hit ratio, invalidation and stampede behavior;
- queue throughput, consumer lag and backpressure;
- large payloads, synchronous fan-out and N+1 request patterns;
- capacity headroom and the process for scaling.

Look for workload assumptions rather than unsupported words such as “millions of users.” Ten million registered users do not tell you how many requests arrive per second. Ask for active users, request frequency, burst patterns, payload size, read/write mix and geographic distribution.

Performance should be measured at the user journey, not only at a single service. A fast catalogue API does not compensate for a checkout path that waits on multiple downstream systems.

### Reliability and resilience

Reliability asks whether the system continues to provide its intended function and recovers safely when components fail.

Review:

- single points of failure and shared failure domains;
- timeouts, bounded retries, exponential backoff and jitter;
- circuit breakers and load shedding where appropriate;
- graceful degradation and fallback behavior;
- replica lag and data-loss assumptions;
- backup retention and tested restore procedures;
- failover automation and manual runbooks;
- queue durability, dead-letter handling and replay safety;
- recovery time objective (RTO) and recovery point objective (RPO);
- dependency failure and cascading failure paths.

Do not mistake a retry for resilience. An unbounded retry loop can amplify an outage. A fallback that returns stale inventory may be worse than temporarily refusing checkout. A multi-zone deployment is not automatically a tested disaster-recovery plan.

### Security and privacy

Security review should follow identities, data and trust boundaries.

Review:

- authentication and authorisation on every sensitive operation;
- tenant isolation at API, database and cache layers;
- least-privilege service identities and credentials;
- secret storage, rotation and access audit;
- encryption in transit and at rest where required;
- sensitive data in logs, traces, metrics and support exports;
- input validation and protection against injection or abuse;
- administrative access and break-glass procedures;
- dependency and supply-chain risk;
- data retention, deletion and regulatory requirements.

A common failure is to check the tenant ID in the browser but not in the server-side data-access layer. Another is to key a cache only by resource ID when the result depends on tenant permissions. Ask the reviewer to trace a request using a different tenant identity and prove that access is denied.

Security is not a final box to tick. It changes service boundaries, event payloads, retention, operational procedures and the way support staff investigate incidents.

### Operability and observability

Operability asks whether a team can deploy, monitor, troubleshoot, recover and evolve the workload without relying on undocumented knowledge.

Observability is the ability to infer internal system behavior from emitted telemetry. It commonly uses:

- **metrics** for numerical behavior over time;
- **logs** for individual events and diagnostic context;
- **traces** for the path of one request across components.

Review:

- Does a critical request have a correlation or trace ID across services?
- Can operators follow an order from API request to database commit, queue event and consumer?
- Are metrics tagged with useful low-cardinality dimensions such as service, route, result and region?
- Are latency percentiles, error rates, saturation, queue age and dependency failures visible?
- Are alerts tied to user impact or SLO burn rather than every transient warning?
- Can operators tell whether an order is pending, failed, delayed or complete?
- Are runbooks current and tested?
- Can deployments be rolled back or disabled safely?
- Are dashboards useful during an actual incident?

Avoid adding unbounded identifiers such as user IDs or order IDs as metric labels; that can create high-cardinality metrics and privacy exposure. Use trace IDs in logs and traces, and use carefully selected aggregate dimensions in metrics.

A system that emits millions of log lines but cannot connect them to a failed checkout is not observable merely because it has logs.

### Cost and sustainability

Cost review asks whether the system delivers business value at a justifiable operational cost.

Review:

- database and cache sizing;
- cross-region replication and data transfer;
- synchronous calls and duplicated processing;
- storage growth, retention and backup costs;
- queue throughput and consumer over-provisioning;
- idle infrastructure and over-sized clusters;
- third-party API, email, payment and search costs;
- engineering and on-call burden;
- the cost of an outage or customer-impacting data error.

Do not optimise infrastructure cost in isolation. A cheaper design may increase support effort, recovery time or loss risk. A more expensive design may be justified for a payment or inventory invariant. Record the business reason and the metric that will tell the team whether the cost remains justified.

### Maintainability and evolution

A design must be understandable and changeable by the people who own it.

Review:

- domain boundaries and code ownership;
- schema and API compatibility;
- migration and rollback plans;
- the number of independently deployed services;
- upgrade and dependency management;
- documentation and ADR freshness;
- reversible versus difficult-to-reverse decisions;
- whether the design requires expertise the organisation cannot support.

A distributed architecture may provide independent scaling and fault isolation, but it also adds network failures, deployment coordination and operational cost. A modular monolith may be the better option for a small team if its boundaries are clear and its workload is within capacity.

## Dependency and Failure Analysis

A dependency graph shows which components depend on which other components to complete an operation. It helps reviewers identify synchronous chains, shared infrastructure and failure propagation.

### Trace the request path

For checkout, draw the path and label the dependency type:

~~~text
Buyer
  |
  v
API Gateway
  |
  v
Checkout API
  |
  +----> Identity / tenant authorisation
  |
  +----> Pricing and promotion validation
  |
  +----> Inventory reservation
  |
  +----> Order database transaction
  |
  +----> Payment provider / payment coordinator
  |
  +----> Search indexing (synchronous today)
  |
  +----> Recommendation update (synchronous today)
  |
  +----> Seller notification (synchronous today)
  |
  +----> Email notification (synchronous today)
  |
  v
HTTP response
~~~

The review now asks which dependencies are truly required before the customer can receive a truthful checkout response. Identity, accepted price, inventory reservation, order persistence and a defined payment state are part of the critical business path. Search indexing, recommendations, seller notifications and email are usually derived or follow-up work. They can often be processed asynchronously after the core transaction is committed.

Do not apply the rule “make everything asynchronous.” A payment authorisation or inventory reservation may need a synchronous result or an explicit pending state. The review must distinguish essential business correctness from convenient downstream updates.

### Identify shared resources and hidden coupling

A shared resource can couple components even when the diagram shows separate services. Examples include:

- multiple services writing the same database tables;
- one database connection pool shared by unrelated workloads;
- a common queue or cache used by every tenant;
- shared credentials with broad permissions;
- one deployment pipeline that blocks unrelated releases;
- a single observability collector whose failure hides every service.

Shared infrastructure is not automatically wrong. A small product may intentionally use one relational database for several modules. The review question is whether ownership, transactions, capacity, permissions and failure boundaries are explicit.

### Walk through failure scenarios

Use concrete “what if?” questions:

| Failure scenario | Review question | Evidence to request |
|---|---|---|
| Inventory service is slow | Does checkout wait forever, time out or return a pending state? | Timeout policy, latency metric and retry design |
| Payment provider times out | Can the system distinguish unknown from failed? | Payment state machine and reconciliation runbook |
| Search index is unavailable | Can a valid order still complete? | Request path and async retry behavior |
| Notification worker is down | Is the order durable and will notification recover? | Outbox record, queue retention and lag alert |
| Shared database is saturated | Which product journeys are affected? | Connection pools, workload isolation and capacity tests |
| Event is delivered twice | Can the consumer create duplicate side effects? | Idempotency key and deduplication constraint |
| One tenant generates a burst | Can it degrade other tenants? | Quotas, rate limits and noisy-neighbor tests |
| Observability pipeline fails | Can service health still be assessed? | Local metrics, health checks and fallback alerting |

A failure review should identify the propagation path, not merely list component outages. If checkout waits for recommendation, then recommendation can become a purchase dependency even though recommendation is not part of the purchase invariant.

### Look for cascading failure

A cascade occurs when one failing component causes other components to become overloaded or fail. For example:

1. Search becomes slow.
2. Checkout threads wait for synchronous search calls.
3. The checkout connection pool fills.
4. Requests time out and clients retry.
5. Retries increase load on the gateway and checkout service.
6. Database connections and memory are exhausted.
7. A search problem becomes a marketplace-wide checkout outage.

Mitigations may include removing non-critical synchronous dependencies, setting bounded timeouts, using bulkheads or separate pools, limiting retries, shedding excess load and providing a controlled degraded mode.

A review should ask whether the mitigation protects the user's core journey. Returning a cached recommendation is useful if it is optional; returning stale inventory as if it were current can cause overselling.

## Findings, Severity and Risk Prioritisation

A useful finding has four parts:

1. **Observation:** what the reviewer saw.
2. **Evidence:** diagram, code path, metric, test result or explicit absence of proof.
3. **Consequence:** how a user, business objective or system invariant could be affected.
4. **Action:** what should be changed or validated.

Weak finding:

> “The architecture is too complicated.”

Useful finding:

> “Checkout synchronously waits for search indexing and seller email. The design shows both on the response path, but neither is required to commit the order. If either dependency times out, the customer may receive an error after the order has already committed. Move these side effects behind a durable event boundary and make their consumers idempotent; validate with dependency-failure tests.”

The second statement can be tested and assigned.

### Distinguish severity, likelihood and priority

Severity describes the consequence if the event occurs. Likelihood describes how plausible the event is under current conditions. Priority is the order in which the team should act, considering severity, likelihood, exposure, mitigation cost, deadline and business context.

A simple 1–5 impact scale might be:

| Rating | Meaning |
|---:|---|
| 1 | Negligible internal inconvenience |
| 2 | Limited customer impact with a simple workaround |
| 3 | Material degradation or a bounded group of customers affected |
| 4 | Major customer, financial, privacy or operational impact |
| 5 | Critical loss, broad outage, security breach or violation of a key business invariant |

A simple likelihood scale might be:

| Rating | Meaning |
|---:|---|
| 1 | Unlikely under the known operating conditions |
| 2 | Possible but requires unusual conditions |
| 3 | Plausible under expected workload or common failure |
| 4 | Likely without mitigation |
| 5 | Already recurring or almost certain under current conditions |

Teams may use a multiplication of impact and likelihood as a sorting aid, but the resulting number is not a scientifically calibrated probability. It must not hide a high-impact invariant violation behind a low estimated likelihood. Define explicit escalation rules for critical data loss, cross-tenant access and payment/inventory correctness even when the likelihood is uncertain.

### Example severity categories

The following categories are a suggested local convention, not a universal industry standard:

- **Critical:** a credible path to violating a core invariant, exposing highly sensitive data, or causing broad unrecoverable customer impact. Resolve or explicitly block launch unless an authorised exception is recorded.
- **High:** substantial customer impact or a significant reliability/security exposure. Assign a near-term mitigation and a named owner.
- **Medium:** bounded impact or a meaningful maintainability/operational weakness. Schedule work with a due date and validation.
- **Low:** limited improvement or documentation gap with no immediate critical consequence. Track and revisit at an appropriate milestone.

Severity must follow the evidence and business impact, not the number of lines in the design document.

### Risk register

A risk register can contain:

| Field | Purpose |
|---|---|
| Risk ID | Stable identifier for discussion and tracking |
| Statement | Condition, uncertain event and potential consequence |
| Evidence | What was observed or what evidence is missing |
| Affected journey / invariant | Customer or business outcome at risk |
| Impact and likelihood | Consistent rating with definitions |
| Severity / priority | Review team's decision and rationale |
| Mitigation | Preventive, detective or recovery control |
| Owner | Person accountable for follow-up |
| Due date / trigger | When the work or revisit must occur |
| Validation | Test, metric, review or exercise that proves the action |
| Residual risk | What remains after mitigation |
| Status | Open, mitigating, accepted, blocked, resolved or retired |

The risk statement should be specific. For example:

> “Because checkout waits synchronously for seller notifications, a notification-provider slowdown can exhaust checkout workers and cause purchase timeouts, leading to abandoned or ambiguous orders.”

This is more useful than “notifications might fail.”

### Accepted risks are still risks

A team may decide not to fix a risk immediately. That can be reasonable when the impact is bounded, the workaround is known, the remediation cost is high or a launch deadline is fixed.

An accepted risk should still have:
- a named owner;
- a clear business reason;
- affected users and failure conditions;
- temporary controls or a runbook;
- a review or expiry date;
- a trigger that requires reconsideration;
- approval from the person authorised to accept that risk.

“Accepted” does not mean “forgotten.” It does not transfer accountability to a vague group or make the risk disappear.

## Review Decision Alternatives

The reviewer should compare viable options against the same criteria. Avoid comparing one option's benefits with another option's disadvantages.

### Use decision criteria

Typical criteria include:

- correctness and consistency;
- user latency and availability;
- throughput and scaling behavior;
- security and tenant isolation;
- operational complexity;
- migration risk and reversibility;
- team skill and ownership;
- cost and delivery time.

State which criteria are hard constraints and which can be traded off. For example, no-over-sell may be a hard requirement; a recommendation feed updating within five seconds may be acceptable.

### Compare options in context

A decision table might look like this:

| Decision | Option A | Option B | Key consequence |
|---|---|---|---|
| Data ownership | Shared tables writable by several services | A clear owner per domain/schema with controlled interfaces | Shared writes are initially convenient but increase coupling and migration risk |
| Application shape | Modular monolith with internal module boundaries | Independently deployed domain services | Monolith simplifies transactions and operations; services can scale and evolve independently but add network failure modes |
| Downstream fan-out | Synchronous calls from checkout | Durable event/outbox and asynchronous consumers | Sync gives immediate response but couples availability; async adds lag and retry handling |
| Observability | Logs only | Structured logs, metrics and distributed traces | Logs alone may not reconstruct a cross-service journey |
| Recovery | Backups only | Tested backup restore and explicit failover plan | A backup is useful only if restore objectives and recovery steps are understood |

A review should not automatically choose the right-hand column. The decision depends on requirements and evidence.

## Worked Example — Review a Marketplace Proposal

### The proposed design

A marketplace allows buyers to purchase items from sellers. The proposal shows separate components for catalogue, checkout, inventory, payment, search, recommendations, seller notifications and email.

The components share one relational database. The diagram shows multiple services reading and writing common tables. When a buyer checks out, the checkout API calls inventory and payment, then synchronously calls search indexing, recommendation updates, seller notification and email before returning a success response.

The current observability proposal consists of application logs with timestamps. There is no shared trace identifier, no end-to-end order dashboard and no documented SLO or recovery exercise.

These are the facts provided for the review scenario. They do not prove every possible failure. The reviewer must distinguish the visible design from questions that require code, configuration or test evidence.

### Establish critical journeys and invariants

The review begins with two primary journeys:

**Buyer checkout**
1. buyer selects a listing and quantity;
2. system verifies buyer identity and tenant or account permissions;
3. system checks price and promotions;
4. inventory is reserved;
5. order is created;
6. payment enters a known state;
7. buyer receives an accurate response.

**Seller order processing**
1. seller is authorised to see the order;
2. seller receives the committed order details;
3. fulfilment status is updated;
4. the buyer can see the current order state.

The reviewer records invariants:

- a confirmed order must not exceed available inventory;
- one logical payment operation must not create duplicate charges;
- the accepted price and currency must be preserved with the order;
- only authorised users and sellers can access the relevant order data;
- a failed search or email update must not silently erase an already committed order;
- retries and duplicate events must not create duplicate order side effects.

These invariants guide the review more effectively than asking whether the database is relational or whether the services are deployed in containers.

### Finding A — Shared database with unclear write ownership

**Observation:** multiple service boxes appear to read and write shared business tables.

**Evidence needed:** table ownership, schema privileges, foreign-key relationships, migration process, transaction boundaries, connection-pool configuration and query load by service.

**Risk:** one service may change a field another service assumes is stable. Schema migrations can coordinate unrelated releases. A slow recommendation or search query may consume the same connections or locks required by checkout. A broad database credential may weaken the security boundary.

However, a shared database is not automatically a defect. A modular monolith or an early-stage product may deliberately use one relational database. The risk becomes stronger when multiple independently deployed services write one another's tables without ownership or compatibility rules.

**Recommendation:** define a clear owner for each business entity and restrict direct writes. If the team is small and transactions are central, a modular monolith with clear module boundaries and one database may be the safer short-term design. If services are already independently deployed, consider schema ownership and service contracts as a staged transition. Keep the checkout transaction narrow and test its locking and isolation behavior.

**Validation:** inspect database grants and query ownership, run migration compatibility tests, measure connection-pool saturation and verify that a non-critical query cannot starve checkout.

### Finding B — Synchronous fan-out extends checkout's failure chain

**Observation:** checkout waits for search, recommendations, seller notification and email before returning.

**Evidence:** the proposed request path includes all four downstream operations on the synchronous response path.

**Risk:** a slow or unavailable non-critical service can make checkout appear failed even after the order has committed. Retrying may create duplicate work or an ambiguous customer experience. Downstream latency accumulates: if the four calls are awaited sequentially and each takes 200 ms, the additional waiting time can approach 800 ms before network overhead and tail behavior. A parallel fan-out has a different wall-clock profile, but checkout still depends on every awaited service completing unless the design defines a timeout, fallback or pending state. If one service is unavailable, checkout may fail entirely unless there is a fallback.

**Recommendation:** keep only operations required to establish a truthful order and payment state in the critical path. After the core transaction commits, write an outbox event in the same database transaction. An asynchronous publisher sends it to a durable message broker. Search, recommendation, seller notification, email and analytics consumers process events independently and idempotently.

The outbox closes an important dual-write gap. Without it, the application may commit an order and crash before publishing the event, or publish an event and fail to commit the order. Writing the order and outbox record in one transaction ensures that a committed order has a durable event record to publish. The publisher may deliver more than once, so consumers still need idempotency.

**Validation:** inject slow and failed search/email/recommendation dependencies; confirm that the order reaches its valid state, that the customer response remains truthful, and that downstream work is retried and eventually processed without duplicates.

### Finding C — Poor observability prevents end-to-end diagnosis

**Observation:** the proposal relies on timestamps in application logs and lacks a shared trace identifier, business metrics and end-to-end order visibility.

**Risk:** operators may not know whether a customer timed out before the order committed, whether a payment is still processing, whether an outbox event was published, or which consumer is delayed. During an incident, teams may spend time correlating log fragments manually.

**Recommendation:** add structured logging with a correlation or trace context, distributed tracing across gateway, checkout, inventory, payment and consumers, and low-cardinality metrics for service behavior. Add business metrics such as checkout attempts, successful orders, inventory conflicts, pending payments and order fulfilment lag. Use dashboards and alerts based on user-facing SLOs and error-budget or burn-rate policies where appropriate.

Do not put raw customer identifiers, full payment details or unbounded order IDs into metric labels. Sensitive identifiers should be access-controlled and handled in logs or traces only where justified.

**Validation:** perform a test checkout and trace the same operation across services and queue consumers; simulate a payment timeout and prove that operators can identify the order's current state without exposing sensitive data.

### Finding D — Missing evidence for retry and idempotency behavior

**Observation:** the proposal does not document client retry behavior, idempotency keys or duplicate event handling.

**Risk:** a customer who loses the response may submit the same order again. A broker may redeliver a message. Payment callbacks may arrive twice. Without idempotency and state-transition guards, duplicate orders, charges or notifications may occur.

**Recommendation:** require a stable idempotency key for order creation and payment operations; store the request hash and outcome; enforce unique business constraints; make event consumers idempotent; and use legal, conditional state transitions. Keep the key scope and retention period explicit.

**Validation:** send the same create request multiple times, reuse a key with a different request body, redeliver an event, and replay a payment callback. The system should return the original outcome or reject conflicting reuse without duplicating side effects.

### Finding E — Failure and recovery behavior is not demonstrated

**Observation:** the review pack contains no recovery objectives, tested restore result or incident runbook.

**Risk:** a database or queue failure could leave the team uncertain about whether data is durable, whether checkout can continue, and how to restore service. Backups may exist but could be incomplete, inaccessible or too old for the business requirement.

**Recommendation:** define RPO and RTO for the marketplace's critical data and user journeys. Document backup retention, encryption, restore ownership, failover steps and dependencies. Test restore and recovery in a controlled environment. Decide what checkout does when inventory or payment state is uncertain: it may return a pending state or pause purchases rather than invent a success.

**Validation:** conduct a restore exercise, queue recovery test and dependency-failure game day. Record actual recovery time and data-loss result, then compare them with the objectives.

### Finding F — Tenant isolation and access evidence is incomplete

**Observation:** the marketplace is multi-seller, but the proposal does not show how seller and buyer access is enforced at every data boundary.

**Risk:** a seller could access another seller's order, or one tenant could infer another tenant's listings or private data through an API, cache or background consumer.

**Recommendation:** define tenant identity from a trusted authentication context; enforce authorisation server-side; ensure database queries and cache keys include the correct tenant boundary where needed; scope service credentials and event subscriptions; and audit privileged access.

**Validation:** run cross-tenant access tests through APIs, direct data-access methods, cache lookups and asynchronous consumer paths. A negative test should prove that changing a client-supplied tenant ID cannot expose another tenant's data.

### Summarise the review outcome

The review does not demand a complete rewrite. It identifies three high-priority changes for the purchase path:

1. define authoritative data ownership and protect the checkout transaction;
2. remove non-critical synchronous fan-out using a durable outbox and idempotent consumers;
3. add end-to-end observability and explicit payment/order state visibility.

It also requires evidence for idempotency, tenant isolation and recovery before declaring the workload ready for a high-risk launch.

## Decision Documentation with ADRs

### Why record decisions?

A diagram describes what the system looks like at a point in time. An ADR explains why a consequential choice was made, which alternatives were considered and what trade-offs were accepted.

A useful ADR is short enough to maintain and detailed enough to prevent future teams from repeating the same debate without context. Google Cloud's ADR guidance describes recording the key options, the requirements driving the decision and the selected design; it also notes that ADRs can live near the relevant code or architecture documentation.

### A practical ADR structure

Use a stable template:

~~~markdown
# ADR-004: Move non-critical checkout fan-out to an outbox

- Status: Accepted
- Date: 2027-01-01
- Owners: Marketplace Checkout Team

## Context
Describe the user journey, requirements, workload and current problem.

## Decision drivers
List correctness, reliability, latency, security and operational constraints.

## Options considered
1. Keep all downstream work synchronous.
2. Publish events directly after committing the order.
3. Write an outbox record in the order transaction and publish asynchronously.

## Decision
State the selected option and the boundary of the decision.

## Consequences
List benefits, costs, new failure modes and operational responsibilities.

## Validation
List the tests, metrics, rollout checks and review date.
~~~

The template is an example, not a mandatory standard. Teams may add an owner, superseded-by field, related risks, links to diagrams and deployment milestones.

### Worked ADR — Asynchronous downstream updates

**Context:** Checkout currently waits for search indexing, recommendations, seller notifications and email. These updates do not determine whether inventory is reserved or an order is committed. Their latency and availability therefore extend the critical purchase path.

**Decision drivers:** preserve order correctness; keep checkout latency predictable; tolerate downstream outages; avoid losing events after order commit; support safe retries and observability.

**Options considered:**

| Option | Advantages | Disadvantages |
|---|---|---|
| Keep synchronous fan-out | Simple response flow; immediate downstream completion | Couples checkout availability and latency to every dependency |
| Commit order then publish directly | Removes downstream calls from response path | Process crash between commit and publish can lose the event |
| Transactional outbox and async consumers | Order and event record commit atomically; consumers can retry | Adds publisher, queue, consumer lag and idempotency responsibilities |

**Decision:** write the order and a durable outbox event in the same database transaction. Publish the event asynchronously. Consumers for search, recommendations, seller notification and email update their own projections or side effects. Each consumer stores a deduplication key or uses an idempotent state update.

**Consequences:**
- checkout no longer waits for non-critical downstream systems;
- search and recommendation freshness becomes eventual rather than immediate;
- messages may be delivered more than once;
- consumers must be idempotent;
- the team must monitor outbox age, publish failures and consumer lag;
- support staff need a way to inspect pending event processing.

**Validation:** inject consumer outages, restart the publisher, deliver duplicate events and verify that the order stays correct while downstream views recover. Measure checkout p95/p99 and time from order commit to each derived update.

### ADR status and change

Common states include proposed, accepted, rejected, superseded and deprecated. Do not silently edit a historical decision as though the old reasoning never existed. If new evidence changes the choice, create a new ADR that supersedes the previous one and explain why.

An ADR is not a substitute for a risk register. An ADR records the decision and its consequences; the risk register tracks uncertain outcomes, owners, mitigation and follow-up. One ADR may be linked to multiple risks, and one risk may require several engineering actions.

## Validation Plans: Prove the Design

A review recommendation should end with a way to test it. Use the weakest evidence that is sufficient for the claim, then increase confidence for higher-impact risks.

| Claim | Evidence or test |
|---|---|
| Checkout no longer depends on search availability | Disable or delay search during a checkout test; order should still reach a truthful state |
| Order events are not lost after commit | Crash after database commit and before publish; verify outbox replay |
| Consumers are safe under duplicate delivery | Replay the same event and confirm no duplicate side effect |
| Inventory invariant is protected | Run concurrent purchase tests against the same inventory |
| Tenant data is isolated | Cross-tenant API, cache and consumer access tests |
| Database restore meets RPO/RTO | Restore from backup and record actual recovery time and data point |
| The system can handle peak traffic | Load test expected peak plus agreed headroom; examine p95/p99 and saturation |
| Operators can diagnose an order | Trace a test order across services and async consumers |
| Cost estimate is realistic | Compare projected requests, storage and third-party usage with measured pilot data |

### Use layered validation

A strong validation plan combines:

- **static review:** code, schema, permissions, diagrams and configuration;
- **automated tests:** unit, integration, contract and concurrency tests;
- **load tests:** realistic traffic distribution, bursts and hot tenants;
- **failure tests:** provider timeout, queue delay, database failover and partial network outage;
- **security tests:** authentication, authorisation, tenant isolation, secret exposure and abuse;
- **operational exercises:** backup restoration, incident response and rollback;
- **production measurement:** SLOs, user impact, error rates, queue lag and actual cost.

A successful unit test does not prove a multi-zone failover plan. A load test at average traffic does not prove hot-tenant isolation. Match the test to the claim.

### Make the action measurable

Weak action:

> “Improve monitoring.”

Strong action:

> “Add an end-to-end trace from checkout API through inventory and payment, expose checkout p95/p99 and order-state counts, alert on pending payment age above the agreed threshold, and demonstrate an operator can find the trace for a failed test order.”

A good action has an owner, due date, acceptance criteria and evidence location.

## Review Meeting and Communication

### Start with the product, not the technology

The design owner should explain the system purpose, main user journeys and most important quality targets. The reviewer repeats the scope and asks whether any assumptions are wrong.

### Review one critical journey at a time

Trace the request across components and data stores. Do not jump between unrelated concerns. Mark synchronous calls, transaction boundaries, event publication and external dependencies.

### Ask evidence-seeking questions

Examples:

- “Show me the constraint that prevents two orders from reserving the same final item.”
- “What does the buyer see if payment times out after the provider accepted the request?”
- “Can checkout complete if the recommendation service is unavailable?”
- “How do we know a seller cannot access another seller's order?”
- “Which metric shows that the order event is delayed?”
- “When was the last database restore tested, and what recovery time did it achieve?”

These questions are direct without being accusatory.

### Separate observations from judgements

Use phrases such as:
- “The diagram shows…”
- “The test evidence currently covers…”
- “I could not find a documented owner for…”
- “The consequence under this failure would be…”
- “A lower-risk alternative may be…”
- “What evidence would change our view?”

Avoid statements about the competence or intention of the people who designed the system. AWS's review guidance recommends a blame-free conversation rather than an audit. Google SRE's postmortem guidance similarly focuses on understanding contributing system conditions and taking preventive action rather than blaming individuals. These principles apply to different moments: architecture review is preventive, while a postmortem learns from an event that has already occurred.

### Close with an action review

Before the meeting ends, confirm:

- the findings and their evidence;
- the priority and business reason;
- who owns each action;
- due dates and validation;
- the risks that are accepted or require leadership approval;
- when the review will be revisited.

Send a concise review report. Keep the raw conversation notes separate from the agreed findings and decisions.

## Topic-Specific Visual

![Architecture Review, Risks and Decision Documentation: Six review dimensions feed evidence-based findings, prioritised risks, ADRs, actions and validation.](../assets/svg/02-architecture-review-risks-and-decision-documentation.svg)

**Figure 22.2 — From review dimensions to owned improvements.** Begin at scope and critical user journeys. Examine the six dimensions—correctness and data; scale and performance; reliability and recovery; security and privacy; operations and visibility; cost and evolution. Convert observations into evidence-backed findings, prioritise the risks, record significant choices in ADRs, assign owners in the risk register and close the loop with measurable actions and validation. The dimensions guide the conversation; they are not independent silos.

## Common Mistakes and Misconceptions

### Reviewing aesthetics instead of behavior

A tidy diagram may hide unbounded synchronous chains, unclear data ownership or missing failure handling. Trace a critical user journey and identify its invariants before judging diagram quality.

### Declaring a shared database automatically wrong

A shared database may be appropriate for a modular monolith or early workload. The meaningful questions are ownership, coupling, access control, transaction boundaries, scaling and operational blast radius. Review evidence before recommending a migration.

### Raising a concern without evidence

“Could scale badly” is too vague. Identify the workload, resource, bottleneck or failure path. If evidence is missing, record the gap and request a targeted test rather than inventing a failure.

### Treating every finding as equally urgent

A missing colour legend and a cross-tenant data exposure are not equal. Use impact, likelihood, exposure and the business invariant to prioritise. A scoring number must not hide catastrophic consequence.

### Recommending a rewrite before considering a staged path

A rewrite can create migration risk and delay improvements. Prefer a sequence that protects the most important user journey first: restrict unsafe writes, remove non-critical fan-out, add observability, test recovery and then split services only if evidence justifies it.

### Treating an ADR as a meeting transcript

An ADR should explain the decision, alternatives and consequences. It is not a record of every comment or every person who spoke.

### Treating an accepted risk as closed

Accepted risks need an owner, a reason, a review date and a trigger. New evidence or changed business conditions may make acceptance invalid.

### Confusing logs with observability

Logs alone may not show a request across services. Combine structured logs, metrics and traces. Avoid high-cardinality or sensitive dimensions in metrics.

### Confusing a backup with tested recovery

A backup that cannot be restored within the required time does not meet the recovery objective. Schedule and record restore exercises.

### Treating a passing review as a permanent guarantee

The system, workload, team and business requirements will change. Revisit the architecture at meaningful milestones and after significant incidents.

## Knowledge Check

### 1. Which risk threatens an invariant?

**Answer guidance:** A risk threatens an invariant when a plausible failure path can make a business rule false. For example, two concurrent checkout requests might both reserve the last item if inventory allocation is a read-then-write operation without an atomic constraint. A good review traces the exact transaction or database rule that protects the invariant and asks for concurrency-test evidence.

### 2. What makes an ADR useful?

**Answer guidance:** It captures context, the requirements that drove the decision, alternatives considered, the chosen option, consequences and validation. It explains why the design exists so future engineers can understand, challenge or supersede it with new evidence.

### Additional reasoning questions

3. Why is a shared database not automatically an architecture defect?

4. Which marketplace operations should remain in the checkout-critical path, and which are candidates for asynchronous processing?

5. How can synchronous fan-out turn a failure in search into a checkout outage?

6. What is the difference between a finding, a risk, an issue and an accepted risk?

7. Why should a risk score not be interpreted as a precise probability?

8. What evidence is needed to claim that backups satisfy a recovery objective?

9. Why should a consumer be idempotent even when the message broker supports deduplication?

10. What is the difference between an ADR and a risk register?

## Practical Activity — Review a Marketplace Proposal

### Scenario

A marketplace has buyers, sellers, listings, orders, inventory, payments, search and recommendations. The current proposal shows independently deployed services that share a relational database. Checkout calls inventory and payment, then synchronously updates search, recommendations, seller notifications and email before returning a response. Observability consists of application logs with timestamps and no end-to-end trace.

Assume the team expects 2,000 checkout attempts/second at peak, a 99.9% monthly checkout-success SLO proposal, and a requirement that confirmed orders never exceed reserved inventory. These are exercise assumptions, not production benchmarks. Treat the exact meaning of “success” and the SLO measurement population as questions to clarify.

### Required deliverables

**Review context**
- define the system boundary and critical user journeys;
- list the assumptions that require confirmation;
- state at least three business invariants;
- identify participants who should be part of the review.

**Quality assessment**
- evaluate correctness, scalability/performance, reliability, security/privacy, operability/observability and cost;
- identify at least five concrete review findings;
- label each finding as confirmed, suspected or evidence missing;
- explain its consequence for a user, business objective or invariant.

**Dependency and failure analysis**
- draw the checkout request path;
- mark synchronous and asynchronous work;
- identify shared resources and failure domains;
- explain three failure scenarios and the resulting blast radius.

**Decision alternatives**
- compare a shared database with explicit domain ownership, modular-monolith consolidation and service-owned schemas;
- compare synchronous fan-out with a transactional outbox and asynchronous consumers;
- recommend a staged change and explain the downside.

**Risk register**
- record at least five risks;
- assign impact, likelihood, severity, owner, mitigation, due date and validation;
- identify one risk that may be accepted temporarily and explain the approval conditions.

**ADR**
- write an ADR for moving non-critical checkout fan-out to an outbox;
- include context, decision drivers, alternatives, decision, consequences and validation.

**Validation plan**
- propose a concurrency test, dependency-failure test, duplicate-event test, tenant-isolation test, observability exercise and recovery test;
- define evidence that would allow the reviewer to close each high-priority finding.

### Suggested review conclusion

A reasonable first recommendation is not “replace the whole system with microservices.” First prove the checkout invariants, identify authoritative data ownership, move non-critical fan-out behind a durable event boundary, make consumers idempotent and add end-to-end observability. Then decide whether service/data separation is justified by measured contention, team ownership and release needs.

The learner may recommend a different path, but the evidence and consequences must be explicit.

### Evaluation rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Scope and invariants | 15% | Critical journeys and business rules are explicit |
| Quality review | 20% | Findings cover multiple dimensions and are evidence-led |
| Dependency/failure analysis | 20% | Request paths, synchronous dependencies and blast radius are clear |
| Alternatives and ADR | 15% | Options are compared fairly and decision rationale is recorded |
| Risk register | 15% | Owners, severity, mitigation and validation are actionable |
| Validation plan and communication | 15% | Tests prove the claims and review outcome is prioritised |

A review that says only “use microservices, Kafka and distributed tracing” without evidence, trade-offs or validation does not meet the assessment.

## Self-Assessment

You should be able to answer these questions without relying on a vendor checklist:

- Can you explain what user journey and business invariant the review is protecting?
- Can you distinguish evidence from assumption?
- Can you trace a critical request across dependencies and data stores?
- Can you identify a shared-resource failure domain?
- Can you explain how one slow dependency could cascade into a wider outage?
- Can you compare alternatives using the same criteria?
- Can you write a concise ADR that explains why a decision was made?
- Can you record a risk that is accepted without pretending it is resolved?
- Can you specify a test or metric that proves a mitigation works?

If you cannot explain a finding in terms of evidence, consequence and action, rewrite it before submitting the review.

## Glossary

| Term | Meaning |
|---|---|
| Architecture review | A structured examination of a workload's ability to meet its requirements |
| Critical user journey | An end-to-end activity whose failure matters to the user or business |
| Dependency | A component or system required by another component |
| Failure domain | A set of resources that can fail together |
| Blast radius | The amount of users, features or data affected by a failure |
| Finding | A review observation supported by evidence or a clearly stated evidence gap |
| Risk | An uncertain condition that could affect an objective |
| Issue | A problem that already exists |
| Mitigation | An action that reduces risk likelihood or impact |
| Residual risk | Risk remaining after controls and mitigations |
| Risk register | A maintained record of risks, owners, mitigations and review dates |
| ADR | Architecture Decision Record; context, options, decision and consequences |
| Transactional outbox | A durable event record written in the same database transaction as the business change |
| Idempotent consumer | A message consumer that can process the same logical event more than once without duplicating its effect |
| Cascading failure | A failure that propagates through dependencies and causes additional components to fail |
| SLI | Service-level indicator; a measurement of user-relevant behavior |
| SLO | Service-level objective; a target for an SLI over a defined window |
| RPO | Recovery point objective; the maximum acceptable data loss for a stated failure scenario |
| RTO | Recovery time objective; the target time to restore service after a disruption |

## Further Study and References

1. AWS, [Well-Architected Framework Review](https://docs.aws.amazon.com/wellarchitected/latest/userguide/wa-framework-review.html) — review phases of preparation, assessment and improvement.
2. AWS, [The review process](https://docs.aws.amazon.com/wellarchitected/2025-02-25/framework/the-review-process.html) — consistent, blame-free architecture review as a conversation, with prioritised follow-up actions.
3. AWS, [Well-Architected Framework definitions and six pillars](https://docs.aws.amazon.com/wellarchitected/2025-02-25/framework/definitions.html) — operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability.
4. Google Cloud, [Architecture Decision Records overview](https://docs.cloud.google.com/architecture/architecture-decision-records) — recording context, requirements, options and decisions.
5. Google SRE, [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/) — blameless analysis and preventive actions after significant incidents.
6. Google SRE Workbook, [Postmortem Practices for Incident Management](https://sre.google/workbook/postmortem-culture/) — practical postmortem process and action follow-up.

## Status

- Specification: complete.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Existing dedicated SVG: revised and referenced once in the lesson.
- Publication: not published.
- Website integration, deployment seed and live-site update: not performed.
- Completion still requires technical review, full SVG XML parsing and rendered inspection, link validation, repository checks, preview integration and live-site verification.
