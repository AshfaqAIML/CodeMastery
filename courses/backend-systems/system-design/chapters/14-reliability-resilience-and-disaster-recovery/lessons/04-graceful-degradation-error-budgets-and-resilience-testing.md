---
lesson_id: SYSTEM-DESIGN-CH14-L04
title: "Graceful Degradation, Error Budgets and Resilience Testing"
chapter_id: SYSTEM-DESIGN-CH14
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# Graceful Degradation, Error Budgets and Resilience Testing

## Lesson Summary
A reliable service does not always preserve every feature during an incident. It preserves the most important user promises, communicates limitations honestly, and uses service objectives and controlled experiments to improve recovery.

## Prerequisites
Review service requirements and metrics from Chapters 3–4, overload and load shedding from Chapter 10, asynchronous messaging from Chapter 11, and containment/recovery patterns from Lessons 14.1–14.3.

## Learning Objectives
- Design degraded modes according to business and safety priority.
- Define service-level indicators (SLIs), objectives (SLOs) and error budgets.
- Calculate a simple availability error budget.
- Distinguish fault injection, chaos engineering and disaster-recovery testing.
- Create a bounded game-day experiment with hypothesis, steady-state metrics and abort conditions.
- Validate that recovery restores correctness, not only process health.

## Why This Lesson Matters
When recommendations and reviews fail, an online store can still show product details and accept safe checkout. When the payment provider or inventory authority is unavailable, pretending checkout succeeded would be dangerous. Graceful degradation means choosing what can safely stop, what can use stale data and what must fail closed.

## Degraded Modes and Priority
A **degraded mode** is an intentionally reduced service behavior used when normal dependencies or capacity are unavailable. Design it before the incident and document it per feature.

Classify capabilities by their user and business promise:
- **Critical correctness path:** payment authorization, inventory reservation, order commitment, authentication and security policy. Do not fabricate success or bypass invariants.
- **Important but degradable:** catalogue browsing, search and order-history display may use cached or partial results when data age and meaning are clearly communicated.
- **Optional:** recommendations, reviews, personalization, analytics widgets and nonessential animations can be disabled.

A degraded response should be honest. Label stale data, hide unavailable features or return a clear retryable error. Do not silently display stale stock as confirmed inventory. Do not queue a payment for later unless the product explicitly defines pending authorization and reconciliation semantics.

**Load shedding** rejects or drops lower-priority work to preserve capacity for critical requests. **Admission control** decides whether new work can be accepted based on current capacity. A bounded queue is often safer than accepting unlimited work that will time out later.

Define which requests are protected, delayed, degraded or rejected. Ensure optional traffic cannot consume database connections, worker threads or queue capacity reserved for checkout.

## SLI, SLO and Error Budget
A **service-level indicator (SLI)** is a measured signal of user-visible behavior: successful valid requests, latency below a threshold, freshness of a read model or successful completion of a business workflow.

A **service-level objective (SLO)** is a target for an SLI over a defined measurement window. Example: 99.9% of eligible checkout requests complete successfully within 2 seconds over a rolling 30-day window. Define eligibility, numerator, denominator, exclusions and measurement source carefully.

A **service-level agreement (SLA)** is an external commitment, often with contractual consequences. An SLO is an internal engineering target; an SLA may use a different threshold and legal terms. Do not treat them as interchangeable.

The **error budget** is the permitted unreliability implied by the SLO. For a 99.9% time-based availability objective over 30 days:
- Total time = 30 × 24 × 60 = 43,200 minutes.
- Allowed unavailability at 0.1% = 43.2 minutes.

This time-based illustration applies to a time-based availability SLI. For request-based SLOs, calculate allowed failed eligible requests as a fraction of total eligible requests. Error budgets make trade-offs visible. If the budget is being consumed rapidly, teams may pause risky releases, prioritize reliability work or reduce optional experiments. They are not a target to spend deliberately and not a substitute for user-impact analysis. A service can meet an aggregate SLO while failing a critical subset of users.

## Observability and Recovery Signals
Measure user-visible outcomes, not just CPU and process uptime. Useful signals include:
- request success rate and latency percentiles by endpoint and priority;
- queue age, depth and rejected work;
- dependency timeout, breaker-open and fallback rates;
- database replication lag and backup age;
- restore-test duration and achieved RPO/RTO;
- business outcomes such as paid orders reconciled and duplicate side effects prevented.

A green health endpoint does not prove checkout works. A successful database promotion does not prove the application can write, read and reconcile orders. Define a recovery validation checklist that exercises representative business transactions safely.

## Fault Injection and Chaos Engineering
**Fault injection** deliberately introduces a controlled failure, such as killing one instance, delaying a dependency, denying a network route or making a broker unavailable.

**Chaos engineering** is a disciplined practice of forming hypotheses about steady-state behavior, running controlled experiments, observing the system and learning from unexpected outcomes. It is not random destruction. Design experiments so blast radius, duration and rollback are controlled.

Start in a test environment or narrowly scoped production target. Use synthetic traffic and non-destructive data where possible. Obtain approval, notify responders, verify dashboards and ensure a kill switch exists. Do not begin with a region-wide failure on a system whose recovery path is unproven.

A useful experiment contains:
1. **Hypothesis:** what should remain true during the fault?
2. **Steady-state metric:** how will normal behavior be measured?
3. **Injection:** what exact component or condition changes?
4. **Blast radius:** which users, cells, instances or test tenants can be affected?
5. **Abort threshold:** what signal stops the experiment?
6. **Recovery:** how is the fault removed and normal operation verified?
7. **Learning:** what control, runbook or design change follows?

## Worked Example: Checkout During Recommendation and Review Outage
Assume product pages call catalogue, inventory, recommendations and reviews. Checkout additionally requires authoritative inventory, payment and order persistence.

During recommendation failure, keep catalogue and product details available; omit recommendations or show clearly marked cached results; isolate recommendation resources; measure fallback rate and page success.

During review failure, hide reviews or show cached reviews with a visible freshness label. Do not block product detail or checkout.

During payment-provider failure, do not mark an order paid. Persist an explicit pending/unknown payment state when the outcome is ambiguous; reconcile using the stable provider reference and idempotency key; pause or reject new attempts according to the safe product policy.

During inventory-authority failure, do not promise stock based on stale cache. Disable final reservation/checkout or use a formally defined backorder process. Preserve cart contents and explain the limitation.

This policy keeps the site useful without making promises the system cannot prove.

## Practical Activity: Guarded Broker-Outage Game Day
Create an experiment for a non-production or isolated test cell where a broker becomes unavailable for five minutes.

- **Hypothesis:** checkout remains within its success and latency SLO; optional notifications queue or degrade without losing committed orders.
- **Steady-state signals:** checkout success, p95 latency, queue age, outbox backlog, worker saturation and duplicate side-effect count.
- **Injection:** block broker access for one test cell only.
- **Guardrails:** synthetic orders, capped request rate, on-call observer, pre-tested rollback and stop switch.
- **Abort:** checkout success falls below the agreed threshold, order state becomes inconsistent or the experiment affects users outside the cell.
- **Recovery:** restore connectivity, drain backlog at a controlled rate, verify idempotent consumers and reconcile outbox/inbox state.
- **Learning:** record failures, update alerting/runbooks and repeat after fixes.

The experiment succeeds when the system meets the hypothesis and recovery completes within bounds—not merely when the broker comes back.

## Common Mistakes and Misconceptions
- **Degrading payment correctness.** Critical business invariants must survive degradation. Hide optional features; do not fake financial outcomes.
- **Treating SLO as a dashboard colour.** Define the user event, measurement window, denominator and exclusions precisely.
- **Running chaos without guardrails.** An experiment without a bounded target, abort threshold and recovery plan is an uncontrolled incident.
- **Measuring only infrastructure health.** CPU may be low while users cannot complete checkout. Measure end-to-end business outcomes.
- **Assuming recovery means normal operation has resumed.** Verify data integrity, queue drain, reconciliation and customer-visible behavior.

## Knowledge Check With Answer Guidance
1. **Which features can be degraded first?** Optional recommendations/reviews and nonessential analytics; critical payment, inventory and identity correctness must not be bypassed.
2. **What is the error budget for a 99.95% time-based SLO over 30 days?** 0.05% × 43,200 minutes = 21.6 minutes.
3. **What proves a resilience experiment succeeded?** Stated behavior remained within bounds, the fault was removed, recovery was verified and no unaccounted side effects remained.
4. **Why is a broker outage not necessarily a checkout outage?** If committed order state and outbox are durable and notification work is asynchronous, optional broker-dependent work can lag while checkout remains correct—provided the broker is not required for synchronous order commitment.

## Assessment and Expected Learning Outcome
Submit a feature degradation matrix, one measurable SLO with error-budget calculation, and a game-day plan. Include hypothesis, target, fault injection, blast radius, steady-state metrics, abort criteria, recovery validation and post-experiment actions. Explain which business invariants are never relaxed.

## Glossary
- **Degraded mode:** intentionally reduced behavior during a failure.
- **Load shedding:** rejecting lower-priority work to protect capacity.
- **Admission control:** deciding whether new work can be accepted.
- **SLI:** measured indicator of user-visible service behavior.
- **SLO:** target for an SLI over a defined window.
- **SLA:** external service commitment.
- **Error budget:** permitted unreliability implied by an SLO.
- **Fault injection:** deliberate introduction of a controlled failure.
- **Chaos engineering:** hypothesis-driven experiments testing system behavior under failure.

## Further Reading
- Google SRE Book, Service Level Objectives: https://sre.google/sre-book/service-level-objectives/
- Google SRE Book, Handling Overload: https://sre.google/sre-book/handling-overload/
- AWS Well-Architected, Integrate resilience testing: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp03.html
- NIST SP 800-53 Rev. 5, Contingency Planning controls: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

## Topic-Specific Visual
![Graceful degradation protects critical path while optional features are disabled.](../assets/svg/04-graceful-degradation-error-budgets-and-resilience-testing.svg)

## Status
- Manuscript: in-progress; unpublished.
- Dedicated SVG: existing asset referenced; full XML/render validation outstanding.
- Technical review, relative-link validation, repository checks and preview integration remain outstanding.
