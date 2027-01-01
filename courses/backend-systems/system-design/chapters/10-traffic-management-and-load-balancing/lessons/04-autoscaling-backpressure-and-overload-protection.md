---
lesson_id: SYSTEM-DESIGN-CH10-L04
title: "Autoscaling, Backpressure and Overload Protection"
chapter_id: SYSTEM-DESIGN-CH10
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# Autoscaling, Backpressure and Overload Protection

## Lesson Summary

Autoscaling adds or removes capacity in response to observed demand. It does not protect a service from every sudden overload, because new instances take time to start and shared dependencies may already be saturated. Learn cooldown and stabilization, queue depth and saturation, rate/concurrency limits, backpressure and load shedding.

## Why This Lesson Matters

During a sales campaign, checkout traffic can rise faster than new application instances become ready. If every request waits in an unbounded queue or retries aggressively, the system accumulates work it cannot complete. A resilient design decides which work must continue, which can be delayed, which can be degraded and which should be rejected early.

## Prerequisites

Complete Chapters 4 and 9 and the previous lessons in Chapter 10. Know throughput, latency, concurrency and cache behavior. A **queue** holds work until a worker can process it. **Saturation** occurs when a resource or service operates near or beyond the level where additional demand causes growing waits and failures.

## Learning Objectives

By the end of this lesson, you should be able to:

- explain autoscaling as a feedback control loop and identify cooldown/stabilization needs;
- use queue depth, queue age and resource saturation as capacity signals;
- compare rate limits with concurrency limits;
- apply backpressure and load shedding without losing critical business work;
- design a campaign-surge policy that protects checkout while optional recommendations degrade.

## Autoscaling Is a Feedback Loop, Not an Instant Switch

An autoscaler observes metrics, compares them with a target and changes the desired number of instances. The new instances must still be scheduled, start, load configuration, pass readiness checks, warm dependencies and become reachable through routing.

The loop has delay. If demand rises sharply at 10:00 and a new instance takes 90 seconds to become ready, autoscaling cannot handle all of that initial surge. A baseline capacity sized for predictable peaks, pre-scaling for known events and an admission policy are still needed.

Common signals include:
- CPU or memory utilisation;
- active requests or concurrent connections per instance;
- request queue depth and oldest queue age;
- request rate and p95/p99 latency;
- worker backlog and processing rate;
- downstream saturation or throttling.

CPU alone can be a poor signal for I/O-heavy services. Scaling application instances when the database is already saturated may make the incident worse. A good scaling policy checks the bottleneck and has a cap based on downstream capacity.

## Cooldown and Stabilization

A **cooldown** or **stabilization window** limits how quickly the system changes its capacity after a previous scaling action or fluctuating metric. Without it, the service may repeatedly add and remove instances as measurements oscillate. This is called flapping.

Scale-up and scale-down should usually have different safety rules. Scale-up may need to react quickly, subject to a maximum growth rate. Scale-down should be more conservative so the system does not remove newly needed capacity during a short quiet interval. Kubernetes HorizontalPodAutoscaler exposes configurable scaling behavior and stabilization windows; exact behavior is a product/configuration detail, so inspect the version and settings used.

Autoscaling is not free. It can create cold-start delays, connection storms, cache warm-up traffic, noisy-neighbor effects and cost spikes. New instances may all open maximum-size database pools, multiplying connections. Set minimum and maximum instance counts, startup/readiness behavior, graceful termination and dependency budgets.

## Queue Depth and Saturation

Queue depth tells how much work is waiting. Queue age tells how long the oldest work has waited. The two metrics should be interpreted together. A queue with 100 short jobs that drain in one second differs from a queue with 100 jobs already delayed for ten minutes.

A simple queueing estimate:

    backlog change per second = arrival rate - completion rate

Suppose checkout-related background work arrives at 600 jobs/second while workers complete 500 jobs/second.

    backlog growth = 600 - 500 = 100 jobs/second

After 60 seconds, backlog grows by about 6,000 jobs if rates stay constant. Adding a larger queue does not increase processing capacity; it only delays the point where work is rejected and can make users wait longer.

**Little's Law** relates average work in a stable system to arrival/completion rate and time in the system:

    average items in system = throughput × average time in system

If a worker pool completes 400 jobs per second and the average time from admission to completion is 0.5 seconds, the average number of jobs in the system is 200. Use consistent units and stable-window assumptions. A growing backlog is evidence that the system is not in a steady state.

Saturation may occur in CPU, memory, threads, file descriptors, database connections, queue consumers or a downstream service. Monitor the queue and the constrained resource. A queue can hide overload until its capacity is reached.

## Rate Limits and Concurrency Limits

A **rate limit** constrains how many operations may begin over a time interval, such as 100 requests per second per account. It protects against sustained high arrival rates and unfair consumers. Token-bucket and leaky-bucket algorithms are common ways to allow controlled bursts while limiting long-run traffic.

A **concurrency limit** caps the number of operations in flight at one time, such as 40 concurrent report-generation jobs. It protects resources from long-running work that occupies workers or connections.

They solve different problems. A request rate of 100 per second may be manageable when calls complete in 10 milliseconds but disastrous when each one blocks for 30 seconds. Concurrency reflects occupied capacity; rate reflects how quickly new work arrives.

Limits should be applied at the right scope: user, tenant, route, service, region or global system. A per-instance limit alone can multiply unexpectedly as instances scale. For example, 40 requests per second per Pod becomes 400 requests per second with 10 Pods. A global or partitioned budget may be needed for fairness and a hard dependency cap.

Return clear retry guidance for rejected requests. A retry-after signal can help clients pace themselves, but clients must use bounded exponential backoff with jitter and a maximum retry budget. Do not let retries amplify an overloaded service.

## Backpressure and Load Shedding

**Backpressure** communicates that a downstream component cannot accept more work at the current rate. A producer may slow down, pause, reduce batch size or stop sending until capacity becomes available. It is useful when work can be slowed safely and the producer can respond.

**Load shedding** deliberately rejects or drops selected work to protect the system's ability to serve the remaining work. It is appropriate when accepting every request would cause a broader failure. Shed optional work first and preserve operations with the highest business value and correctness requirements.

Other protective controls include:
- bounded queues and explicit queue-full behavior;
- timeouts that stop work which can no longer produce a useful response;
- circuit breakers for failing dependencies;
- bulkheads that reserve capacity for separate workloads;
- admission control before expensive processing;
- priority queues with fairness controls;
- graceful degradation, such as disabling recommendations while checkout remains available.

A queue is not a magic shock absorber. If arrivals permanently exceed completions, the backlog grows until memory, disk, retention or the deadline is exhausted. Every queue needs capacity, age limits, retry/dead-letter policy and an owner.

## Worked Example: Protect Checkout During a Campaign Surge

A campaign increases demand from 500 to 2,000 checkout requests per second. The service has 20 ready instances and each can handle 70 checkout requests per second while meeting the latency objective.

    measured pool capacity = 20 × 70 = 1,400 requests/second

The arrival rate exceeds the measured safe capacity by 600 requests/second. New instances take 90 seconds to become ready, so autoscaling alone cannot close the first 90-second gap. Also assume the database has a safe capacity of 1,500 checkout transactions per second; scaling application instances beyond that point will not increase end-to-end throughput.

A safer plan:
1. Maintain a baseline sized for expected campaign demand and pre-scale before the event when it is predictable.
2. Admit checkout requests only within the tested application and database budgets.
3. Use a bounded queue only for operations where delayed completion is acceptable and where the queue has a clear expiry and idempotency model.
4. Disable or degrade recommendations, personalised ranking and optional analytics first.
5. Limit concurrent database-heavy work and return controlled overload responses for excess requests.
6. Autoscale using request/concurrency and resource signals, but cap desired capacity based on database safety.
7. Watch latency, queue age, rejected requests, payment outcomes and database saturation.
8. Scale down gradually after demand remains low for the configured stabilization window.

The design preserves correct payment and inventory handling rather than accepting every request and failing later. Clients must not blindly retry a checkout POST unless the API has an idempotency contract.

## Autoscaling and Overload Control Loop

![Autoscaling, Backpressure and Overload Protection: Metrics drive a bounded autoscaling loop while admission limits, queues and graceful degradation protect the service during the delay before new capacity becomes ready.](../assets/svg/04-autoscaling-backpressure-and-overload-protection.svg)

**Figure 10.4:** Scaling changes capacity after a delay; overload controls act immediately on incoming work and preserve the most important operations.

## Practical Activity: Create an Overload Policy

Design policy for three workload classes:

- **Critical:** checkout, payment confirmation and stock reservation.
- **Optional:** recommendations, personalised sorting and non-essential page enrichment.
- **Background:** analytics aggregation, email notifications and report generation.

For each class, specify priority, rate/concurrency limit, queue or no-queue decision, maximum queue age, timeout, retry policy, degradation behavior and what happens when the dependency is unavailable. Include an application capacity estimate and a downstream database cap.

**Expected artefact:** An overload decision matrix, a request flow diagram and an incident runbook with trigger thresholds and recovery conditions.

## Common Mistakes and Misconceptions

- **Allow unbounded queues.** This delays failure while consuming resources and creating stale work. Bound capacity and age; define what happens when full.
- **Retry aggressively under overload.** Retries add load exactly when the service has the least spare capacity. Use budgets, jitter, backoff and idempotency.
- **Expect autoscaling to solve an instant spike.** Provisioning and readiness take time. Maintain baseline capacity and immediate admission controls.
- **Scale app servers without checking dependencies.** New instances can open more database connections and increase pressure on the actual bottleneck.
- **Shed work randomly.** Protect business-critical invariants and choose optional traffic for degradation.
- **Scale down immediately after a short dip.** Rapid removal can cause flapping and repeated cold starts. Use conservative stabilization.

## Knowledge Check With Answer Guidance

1. **Why is queue depth useful?** It shows waiting work and can reveal overload before request failures appear. Pair it with queue age and completion rate so a short transient queue is not confused with a growing backlog.
2. **What is the difference between backpressure and load shedding?** Backpressure slows or pauses upstream production to match downstream capacity. Load shedding rejects or drops selected work so critical traffic can continue.
3. **Why can autoscaling fail to protect the first minute of a surge?** New instances need time to provision, start, become ready and enter routing. Admission and baseline capacity handle this delay.
4. **When use a concurrency limit rather than only a rate limit?** When long-running work occupies a scarce resource, because arrival rate alone does not show how many operations remain active.
5. **Why must app scaling consider database capacity?** More app instances can increase concurrent queries and connections, causing the shared database to saturate before app capacity is exhausted.

## Assessment and Expected Learning Outcome

Submit the overload matrix and incident runbook. Your design must identify the safe application and database capacities, explain how it behaves during autoscaling delay, set bounded queues and retries, and preserve checkout correctness while optional features degrade.

## Glossary

- **Autoscaling:** Automatically changing instance count or resources based on observed demand or policy.
- **Cooldown/stabilization:** A period or policy that limits rapid repeated scaling changes.
- **Queue depth:** Number of work items waiting in a queue.
- **Queue age:** Time the oldest queued item has waited.
- **Saturation:** A resource operating at a level where additional demand creates growing waits or failures.
- **Rate limit:** Maximum number of operations admitted over a time interval.
- **Concurrency limit:** Maximum number of operations allowed in flight simultaneously.
- **Backpressure:** A signal or mechanism that slows upstream work to match downstream capacity.
- **Load shedding:** Deliberately rejecting selected work to protect service health.
- **Graceful degradation:** Reducing optional capability while preserving essential service behavior.

## Further Reading

- [Kubernetes: Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) — observed metrics, scaling policies and stabilization windows.
- [Google SRE Book: Handling Overload](https://sre.google/sre-book/handling-overload/) — load balancing, degraded responses and overload behavior.
- [Google SRE Workbook: Addressing Cascading Failures](https://sre.google/workbook/addressing-cascading-failures/) — overload and retry amplification.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
