---
lesson_id: SYSTEM-DESIGN-CH14-L02
title: "Timeouts, Retries, Circuit Breakers and Bulkheads"
chapter_id: SYSTEM-DESIGN-CH14
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability"
---

# Timeouts, Retries, Circuit Breakers and Bulkheads

## Lesson Summary
A slow dependency can exhaust threads, connections and queues even when it has not crashed. Deadlines, bounded retries, circuit breakers and bulkheads contain that failure so an optional dependency cannot take down a critical user journey.

## Prerequisites
Review HTTP timeouts and idempotency from Chapter 5, connection pools and queueing from Chapters 4 and 7, overload controls from Chapter 10, and retry ambiguity from Chapters 11–12.

## Learning Objectives
- Propagate one request deadline across dependent calls.
- Choose bounded retry policies using backoff, jitter and idempotency.
- Explain closed, open and half-open circuit-breaker states.
- Isolate dependencies with bulkheads and bounded concurrency.
- Design distinct policies for payment, search and optional recommendations.
- Estimate concurrency using arrival rate multiplied by latency.

## Why This Lesson Matters
A dependency that fails immediately can be handled. A dependency that takes eight seconds may hold a worker, thread or database connection for the full eight seconds. As waiting requests accumulate, healthy parts of the application can become unavailable. Reliability requires limits on how long a request waits and how much shared capacity one dependency can consume.

## Deadlines and Timeouts
A **timeout** limits how long one operation waits. A **deadline** is the latest time by which the entire logical request should finish. A request with a 1.5-second deadline might spend 200 ms authenticating, 400 ms querying the database and 300 ms calling another service; the remaining time is not a fresh 1.5 seconds for every downstream call.

**Deadline propagation** carries the remaining budget to downstream services. If a gateway gives every hop an independent 2-second timeout, a chain of five hops can exceed the user's total wait by many seconds. Each hop should receive the remaining budget and stop work when the deadline is exhausted.

Set timeouts from measured latency distributions and user objectives, not arbitrary round numbers. A p99 latency of 180 ms does not mean every call should time out at 180 ms; choose a budget that balances false timeouts against resource occupancy and end-to-end deadlines. Include connection establishment, queue wait and response processing where relevant.

A timeout does not reliably cancel remote side effects. A caller may stop waiting while the remote service continues and commits. For writes, use idempotency keys and reconcile ambiguous outcomes as covered in Chapter 13.

## Retries, Backoff and Jitter
A retry is another attempt after a failure that may be transient. Retry only when the error is plausibly transient, the operation is safe to repeat or protected by idempotency, the remaining deadline allows another attempt, and the retry budget has not been exhausted.

Do not blindly retry validation errors, authorization failures or permanent business rejections. A timeout is ambiguous, not proof that a write failed.

**Exponential backoff** increases the delay between attempts. A policy might wait roughly 100 ms, then 200 ms, then 400 ms, subject to a cap. **Jitter** adds randomness so many clients do not retry at the same instant after a shared outage. Without jitter, a fleet can synchronize and create a retry wave.

A retry budget limits extra traffic, for example no more than two retries per original request or a bounded percentage of recent requests. Avoid retries at every layer. If a browser, gateway and three services each retry three times, worst-case attempts can multiply. Three attempts at each of three layers can produce up to 27 downstream attempts for one user action.

Retries are load, not free reliability. When a whole cluster is overloaded, retrying may make recovery slower. Retry at one carefully chosen layer, honor Retry-After where appropriate, and fail clearly when the budget is gone.

## Circuit Breakers
A **circuit breaker** tracks failures or slow calls to a dependency and temporarily stops sending ordinary requests when it is unhealthy.

- **Closed:** calls flow normally; the breaker records outcomes.
- **Open:** calls fail fast or use a fallback without contacting the dependency.
- **Half-open:** after a cool-down, a small number of probe calls test whether recovery has occurred.

If probes succeed, the breaker closes. If they fail, it opens again. Scope a breaker to a dependency and often an operation class; one global breaker can disable unrelated capabilities.

Tune the rolling window, minimum request volume, failure/slow-call threshold, open duration and probe count. Too sensitive and the breaker flaps during normal noise. Too slow and the service wastes resources on a failing dependency. A breaker does not repair the dependency or guarantee that a fallback is safe. It only controls calls.

## Bulkheads and Resource Isolation
A **bulkhead** limits how much shared resource a dependency or workload can consume. Software bulkheads include separate thread or connection pools, semaphores limiting concurrent calls, bounded queues with explicit rejection, separate worker pools, and CPU/memory quotas.

Suppose recommendation traffic is 100 requests/second. Normal latency is 50 ms. Approximate in-flight concurrency is:

100 requests/s × 0.05 s = 5 concurrent calls.

If latency rises to 5 seconds:

100 × 5 = 500 concurrent calls.

If the recommendation pool allows only 30 concurrent calls, excess requests fail fast or are shed instead of consuming all application workers. This is a protective limit, not a universal sizing rule. Size it from measured traffic, latency, resource cost and critical-path budget.

## Fallbacks and Dependency Tiering
A fallback is alternate behavior when a dependency cannot serve. It must preserve the meaning and safety of the product.

- **Critical:** payment authorization, inventory reservation, identity and order commitment. Do not invent success or bypass correctness.
- **Important but degradable:** search, order-history reads or product details may use clearly labelled cached results when freshness is acceptable.
- **Optional:** recommendations, reviews and personalization can be omitted or replaced with a safe static result.

A cached product description may be acceptable; cached stock quantity should not authorize a sale. A payment-provider outage should produce a pending/failed state and reconciliation path, not fabricated confirmation.

## Worked Example: Recommendations Slow While Checkout Must Stay Available
At 100 requests/second and 5-second recommendation latency, approximately 500 concurrent calls are needed. If all application threads are shared, product-page traffic can consume the pool and block checkout.

A safer policy:
1. Give recommendations a 250 ms timeout within the overall page deadline.
2. Use a dedicated pool capped at 30 concurrent calls.
3. Open a per-recommendation breaker after a measured failure/slow-call threshold.
4. Use cached popular items only if freshness and personalization rules allow; otherwise omit the section.
5. Do not retry on every page request while the breaker is open.
6. Keep checkout's database, payment and inventory resources separate.
7. Alert on breaker state, fallback rate, dependency latency and user-visible success.

The product page remains useful without recommendations. Checkout does not depend on the optional service.

## Practical Activity
Create a dependency policy table for payment, search and recommendations. For each, specify criticality, user promise, end-to-end deadline, per-hop timeout, retryable errors, maximum attempts, backoff/jitter, idempotency, breaker scope, bulkhead resource, fallback and alert condition. Explain why payment differs from recommendations.

## Common Mistakes and Misconceptions
- **Retry at every layer.** Attempts multiply and amplify load. Select one retry owner and enforce a total budget.
- **Retry without idempotency.** A timed-out write may already have committed. Reuse the same logical operation key and reconcile ambiguous outcomes.
- **Use a timeout but no bulkhead.** A high arrival rate can fill all workers before calls expire.
- **Treat an open breaker as recovery.** It only stops calls. Monitor the dependency and use controlled probes.
- **Fallback by pretending success.** A graceful response must not violate payment, inventory or security invariants.

## Knowledge Check With Answer Guidance
1. **Why can retries amplify an outage?** Failed requests create extra traffic when the dependency has least spare capacity; synchronized retries form waves.
2. **What does half-open do?** It permits a small number of probes to test recovery without immediately restoring full traffic.
3. **How many concurrent recommendation calls at 80 rps and 2 seconds?** Approximately 160, using arrival rate × latency.
4. **Why propagate deadlines?** Each downstream call consumes the remaining end-to-end budget rather than restarting a full timeout.

## Assessment and Expected Learning Outcome
Submit a dependency policy table and request-flow diagram for checkout with optional recommendations. Calculate concurrency at normal and degraded latency, justify timeouts and retries, and show how optional work cannot consume critical-path resources.

## Glossary
- **Timeout:** maximum wait for one operation.
- **Deadline:** latest completion time for a logical request.
- **Backoff:** increasing delay between retry attempts.
- **Jitter:** randomized delay that spreads retries.
- **Retry budget:** cap on additional attempts or retry traffic.
- **Circuit breaker:** state machine that stops calls to an unhealthy dependency.
- **Bulkhead:** resource isolation limiting one workload's blast radius.
- **Fallback:** alternate behavior when the preferred dependency is unavailable.

## Further Reading
- Google SRE Book, Handling Overload: https://sre.google/sre-book/handling-overload/
- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
- AWS Builders' Library, Timeouts, retries and backoff with jitter: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
- AWS Well-Architected, Reliability Pillar: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html

## Topic-Specific Visual
![Circuit breaker state machine with threshold, open interval and recovery probe.](../assets/svg/02-timeouts-retries-circuit-breakers-and-bulkheads.svg)

## Status
- Manuscript: in-progress; unpublished.
- Dedicated SVG: existing asset referenced; full XML/render validation outstanding.
- Technical review, relative-link validation, repository checks and preview integration remain outstanding.
