---
lesson_id: SYSTEM-DESIGN-CH18-L03
title: "Load Testing, Profiling and Production Diagnosis"
chapter_id: SYSTEM-DESIGN-CH18
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 3
tags: "system-design,performance,load-testing,profiling"
---

# Load Testing, Profiling and Production Diagnosis

## Lesson Summary
Performance work should replace intuition with controlled evidence. Workload models and repeatable tests reveal system limits; profiling identifies where resources are spent; tail-latency analysis explains why a small slow population can dominate the user experience. A disciplined hypothesis loop prevents teams from optimising the wrong component.

## Prerequisites
Understand capacity estimation, queues, caching, service dependencies and latency percentiles. Saturation occurs when a resource cannot serve additional demand without growing queues, latency or failures.

## Learning Objectives
- distinguish load, stress, spike and soak tests;
- design representative and safe workloads;
- use profiling and saturation signals to locate bottlenecks;
- explain tail latency and fan-out effects;
- investigate production regressions through a falsifiable hypothesis loop.

## Concept Coverage and Teaching Notes

### Load, stress, spike and soak tests
A load test checks behaviour under a defined workload. The profile should reflect the question being asked:
- A baseline or average-load test measures normal expected traffic.
- A load test verifies that the system meets objectives at expected peak or forecast demand.
- A stress test pushes beyond expected capacity to discover degradation and failure boundaries.
- A spike test creates a sudden jump in demand and measures response and recovery.
- A soak test sustains traffic over a longer period to reveal leaks, cache drift, resource accumulation or gradual degradation.
- A breakpoint test increases demand progressively to locate a practical limit.

These categories are not interchangeable. A five-minute stress run cannot reveal a memory leak that appears only after several hours. A soak test at trivial load cannot establish peak capacity. Test purpose, workload, duration and success criteria must be written before running.

Model arrival rate, concurrency, request mix, payload size, data distribution, think time, cache state, geographic path and dependency behaviour. Virtual users simulate concurrent workflows; requests per second specifies throughput. They are not equivalent without considering response times and user think time. Include realistic hot keys and tenant skew: uniformly random test data can hide contention seen in production.

### Profiling and saturation
Profiling measures where execution time, CPU, memory allocations, locks or I/O are spent. A CPU profile samples active execution; an allocation profile identifies memory churn; a heap profile shows retained objects; a lock profile may reveal contention; database query plans and wait statistics explain database work. Select a profiler that matches the suspected resource.

Saturation signals indicate a resource approaching its useful limit. Examples include CPU run queue, memory pressure, garbage collection pauses, connection-pool wait, disk latency, queue age, thread-pool exhaustion and network retransmissions. A resource can show high utilisation without user harm, and a low average can hide short saturation periods. Interpret resource metrics alongside service latency, queueing and errors.

Profiling production can introduce overhead and may capture sensitive values. Use sampling, access restrictions and time-bounded collection. Reproduce in staging when possible, but do not assume staging mirrors production data shape, network or contention. For databases, compare query plans and wait events rather than changing indexes based only on a slow query log.

### Tail latency and fan-out
Tail latency describes the slow end of a latency distribution, often p95 or p99. It matters because users notice outliers and synchronous fan-out compounds the chance of a slow dependency. If an endpoint waits for every one of 20 independent parallel child calls, and each child has a 1% chance of being slower than its p99 threshold, the chance that at least one child is slow is 1 − 0.99^20, approximately 18.2%. This simplified example assumes independent child behaviour; real dependencies may be correlated, which can make shared failures worse.

Serial fan-out can add durations; parallel fan-out waits for the slowest required branch. Optional enrichment can sometimes be timed out or omitted, while correctness-critical inventory or payment checks may require completion. Mitigations include reducing fan-out, batching, caching, deadlines, bounded concurrency, graceful degradation and improving the slow dependency. Do not discard required work merely to make a latency graph look better.

### The hypothesis loop
A useful diagnosis process is:
1. Scope the symptom: affected user journey, endpoint, region, tenant cohort, version and time.
2. Identify the change window: deploys, configuration, traffic mix, dependency changes and incidents.
3. Localise the layer using service metrics, resource metrics, queue age and dependency health.
4. Form a falsifiable hypothesis that predicts evidence.
5. Test the prediction with traces, profiles, query plans or a controlled experiment.
6. Make one controlled change where possible.
7. Compare against a baseline and verify user outcomes and side effects.
8. Record the finding, uncertainty and follow-up work.

Avoid changing several variables at once. If a hypothesis predicts that recommendation fan-out causes excess latency, temporarily cap optional fan-out or compare requests with and without recommendations. If p99 does not respond, the hypothesis is weakened. Do not claim causation merely because two graphs changed together.

## Worked Example
**Scenario:** Investigate p99 after recommendation fan-out increased.

Assume a product page previously called three services and now calls twelve recommendation candidates in parallel. Median latency rises only slightly, but p99 increases from 500 ms to 1.8 seconds. Most children respond quickly; one downstream recommendation call occasionally takes more than a second.

First, confirm that the change is isolated to the new version and endpoint. Check traffic, request mix and region. Use traces to see the longest child and whether fan-out is parallel or serial. Check dependency p99, timeouts, queue wait and connection-pool saturation. The mean of child latencies is not enough; the request waits for the slowest required branch.

A safe experiment caps optional recommendations at four and sets a deadline for the enrichment path. Keep core product data available when recommendations time out. Compare p50, p95, p99, error rate, conversion and downstream load. If the product page improves without harming core correctness or conversion, retain the bounded design and continue investigating the slow dependency.

| Test or evidence | Question |
|---|---|
| Baseline load | Does normal traffic meet the target? |
| Stress test | At what demand does the queue or error rate become unacceptable? |
| Spike test | Does the system recover after sudden demand? |
| Soak test | Does memory, connection use or queue age drift over time? |
| Trace/profile | Which dependency or code path accounts for the slow tail? |
| Controlled experiment | Does the suspected change cause the observed regression? |

## Practical Activity
Write an upload API test plan with concurrency, payload and storage constraints. Include smoke, expected-load, stress, spike and soak profiles; realistic file sizes and tenant skew; rate and error thresholds; cleanup and data-isolation rules; load-generator capacity; stop conditions; and post-test analysis. State whether the environment is production, staging or isolated and obtain the necessary operational approval before any live test.

## Common Mistakes and Misconceptions
- **Test only average load:** peaks, sudden bursts and long-lived degradation need different profiles.
- **Optimise without measurement:** a plausible bottleneck is only a hypothesis until evidence supports it.
- **Use unrealistic data:** uniform data can hide hot-key, tenant and index skew.
- **Increase connection pools blindly:** more concurrency can overload the database and worsen queueing.
- **Compare percentiles by averaging them:** merge compatible histogram distributions before calculating fleet-level quantiles.
- **Run uncontrolled tests against production:** load tests can create real user impact; define approval, abort conditions and rollback.
- **Confuse correlation with causation:** a deploy near a regression is a clue, not proof.

## Knowledge Check With Answer Guidance
1. **What does a soak test reveal?** Slow degradation such as leaks, resource accumulation, cache growth or long-duration contention.
2. **Why should test data reflect skew?** Hot keys, large tenants and uneven payloads create contention that uniform test data can hide.
3. **Why can fan-out worsen p99?** A request that waits for all branches is exposed to the slowest one; more branches increase the chance of an outlier.
4. **What makes a hypothesis useful?** It predicts observable evidence and can be weakened or rejected by a controlled test.

## Assessment and Expected Learning Outcome
Submit the upload API test plan and a short p99 diagnosis. A successful submission ties workload to a test objective, identifies resource saturation with evidence, explains tail and fan-out behaviour, proposes a safe controlled experiment and defines how user impact will be measured.

## Glossary
- **Load test:** Test under a specified demand profile.
- **Stress test:** Test beyond expected capacity to understand degradation and limits.
- **Spike test:** Test response to sudden demand increase.
- **Soak test:** Long-duration test for gradual degradation.
- **Profiling:** Measurement of execution resource use.
- **Saturation:** A resource's inability to meet additional demand without queuing or degradation.
- **Tail latency:** Slow-end portion of a latency distribution.
- **Fan-out:** One operation triggers work across multiple downstream operations.
- **Hypothesis:** Testable explanation that predicts evidence.

## Further Reading
- Grafana k6 API Load Testing: https://grafana.com/docs/k6/latest/testing-guides/api-load-testing/
- Grafana k6 Automated Performance Testing: https://grafana.com/docs/k6/latest/testing-guides/automated-performance-testing/
- Google SRE Book, Effective Troubleshooting: https://sre.google/sre-book/effective-troubleshooting/
- Google SRE Book, Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/

## Topic-Specific Visual
![Load Testing, Profiling and Production Diagnosis: Performance test sequence from workload model through diagnosis to fix.](../assets/svg/03-load-testing-profiling-and-production-diagnosis.svg)

**Figure 18.3:** Follow the sequence from workload definition to controlled test, measurements and profiling, then to a verified improvement. The loop should return to baseline comparison rather than stop at a code change.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
