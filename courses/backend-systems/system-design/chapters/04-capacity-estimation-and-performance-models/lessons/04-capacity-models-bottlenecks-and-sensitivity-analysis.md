---
lesson_id: SYSTEM-DESIGN-CH04-L04
title: "Capacity Models, Bottlenecks and Sensitivity Analysis"
chapter_id: SYSTEM-DESIGN-CH04
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 65
order: 4
tags: "system-design,capacity,bottlenecks,utilization,load-testing"
---

# Capacity Models, Bottlenecks and Sensitivity Analysis

## Introduction: combine the estimates into a model

A traffic estimate tells us how much work may arrive. A latency model explains how long work remains in the system. A storage and bandwidth estimate tells us how many bytes must be retained and transferred.

The final step is to compare demand with measured capacity across the components that make up the request path. This is a **capacity model**. It helps answer:
- Which resource is likely to reach its limit first?
- How much margin remains during peak demand?
- What happens if one instance fails?
- Which assumptions change the result most?
- What evidence is needed before approving the design?

A capacity model is not a spreadsheet of arbitrary server counts. It is a set of assumptions and measurements that can be tested.

## Why it matters

Scaling the most visible component is not always the right decision. Adding application servers will not solve a database connection limit. Increasing a database machine size will not solve a network egress cap or a hot cache key. The bottleneck is the resource that constrains the end-to-end workload under the relevant conditions.

Google SRE's capacity-planning guidance recommends validating demand forecasts against reality and using load tests to establish the relationship between resources and service capacity. AWS Well-Architected guidance similarly recommends representative workload tests, including peak and beyond-peak demand, in environments that resemble production. See the further reading.

## Prerequisites

You should understand request rates from Lesson 4.1, Little's Law from Lesson 4.2 and storage/bandwidth estimates from Lesson 4.3. Chapter 3 provides the quality targets against which safe capacity is measured.

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain utilisation, saturation and headroom.
2. Identify CPU, memory, I/O, connection and network constraints.
3. Combine workload estimates into a component capacity table.
4. Apply N+1 or other failure assumptions without hiding their cost.
5. Perform sensitivity analysis by changing uncertain inputs.
6. Design a repeatable load-test plan to validate the model.

## Demand, capacity and utilisation

**Demand** is the work a system is asked to perform. **Capacity** is the workload a component can serve while meeting defined latency, error-rate and correctness objectives.

A simple utilisation estimate is:

~~~text
Utilisation = Demand / Measured capacity × 100%
~~~

Suppose a database can sustain 500 relevant queries per second while meeting the required p95 latency. If the workload sends 300 of those queries per second:

~~~text
Utilisation = 300 / 500 × 100% = 60%
~~~

That suggests 40% capacity remains under the measured test conditions. It does not mean the database is universally 60% utilised: capacity depends on query mix, data size, cache state, concurrency, indexing, storage and hardware.

**Headroom** is the remaining capacity above expected demand. A simple capacity difference is measured capacity minus demand. A percentage headroom can be expressed relative to capacity:

~~~text
Headroom = (Capacity - Demand) / Capacity × 100%
~~~

At 60% utilisation, headroom is 40% by this definition. Some organisations instead report spare capacity relative to demand; state the convention to avoid ambiguity.

## CPU, memory, I/O, connections and network

A service can be constrained by different resources:

| Resource | What to measure | Possible symptom |
|---|---|---|
| CPU | Utilisation, throttling, run queue, time per operation | Longer processing time and reduced throughput |
| Memory | Resident memory, allocation rate, garbage collection, swapping | Pauses, out-of-memory failures or reduced cache |
| Disk / storage I/O | IOPS, throughput, latency, queue depth | Slow queries or delayed writes |
| Database connections | Active, idle, waiting and maximum connections | Requests wait for a connection or fail to acquire one |
| Network | Bytes/s, packets/s, retransmits, connection errors | Transfer delays or drops |
| Thread / worker pool | Active workers, queue depth and wait time | Requests wait despite CPU not being saturated |
| External quota | Requests per second, concurrent calls or daily quota | Throttling or rejected requests |

A metric is useful when tied to a workload and limit. “CPU is 80%” without context does not automatically prove that CPU is the bottleneck. A CPU-bound operation may saturate one core while total machine CPU appears moderate. A system can also suffer a queueing delay before a downstream resource even when that resource's average utilisation looks low.

## Capacity depends on the service objective

A component does not have one capacity number for every workload. A database may serve 2,000 simple key lookups per second but only 100 complex aggregations per second while meeting the same latency target.

Capacity testing therefore needs:
- representative request and data mix;
- realistic dataset size and distribution;
- cache hit/miss patterns;
- authentication and logging work;
- background traffic;
- dependency behavior;
- peak and burst patterns;
- latency, error-rate and correctness thresholds.

A benchmark that measures maximum throughput after latency becomes unacceptable is not the usable capacity for a latency-sensitive product.

## Failure headroom: N+1 thinking

A design may meet peak demand while all instances are healthy but fail when one instance is lost.

**N+1** is a simple resilience model: enough instances are provisioned so that the workload can continue after one instance becomes unavailable. More complex designs may plan for multiple failures, such as N+2, or for zonal and regional disruptions.

Suppose the system needs 1,500 requests per second at peak and each application instance has a measured safe capacity of 300 requests per second.

Minimum instances for normal demand:

~~~text
1,500 / 300 = 5 instances
~~~

Five instances have no remaining capacity if one is lost. To satisfy N+1, at least six instances are needed: after one fails, five remain and can just meet 1,500 RPS. This is still 100% of the remaining measured capacity, so there is no additional performance margin.

If the design wants to remain at or below 75% utilisation after one instance fails:

~~~text
Required remaining capacity = 1,500 / 0.75
                            = 2,000 RPS

Instances remaining = 2,000 / 300
                    = 6.67 → 7 instances

Total instances for N+1 = 7 remaining + 1 failure allowance
                       = 8 instances
~~~

With eight provisioned instances:
- normal capacity = 8 × 300 = 2,400 RPS;
- normal utilisation = 1,500 / 2,400 = 62.5%;
- capacity after one failure = 7 × 300 = 2,100 RPS;
- post-failure utilisation = 1,500 / 2,100 ≈ 71.4%.

The 75% target is met in this simplified model. Real systems must also consider uneven load balancing, deployment failures, instance warm-up time, autoscaling delay and whether the measured capacity per instance is reproducible.

![A component capacity model compares demand with measured safe capacity and shows how a lower cache-hit rate can move the bottleneck to the database.](../assets/svg/04-capacity-models-bottlenecks-and-sensitivity-analysis.svg)

**Figure 4.4:** Compare component demand with measured capacity, then vary uncertain assumptions to expose a new bottleneck.

## Worked example: search system grows five times

Assume a search API currently sees 300 RPS at its busy period. Product planning expects demand to grow five times.

~~~text
Projected peak demand = 300 × 5 = 1,500 RPS
~~~

We test the new workload and establish these provisional safe capacities under the required latency objective:

| Component | Projected demand | Measured safe capacity | Utilisation |
|---|---:|---:|---:|
| Application fleet (8 instances) | 1,500 RPS | 2,400 RPS | 62.5% |
| Cache tier | 1,500 lookups/s | 2,000 lookups/s | 75% |
| Search database | 300 miss queries/s | 500 queries/s | 60% |
| Network egress | 480 Mb/s | 1,200 Mb/s | 40% |

Assumptions:
- Each application instance safely handles 300 RPS for this request mix.
- Cache hit rate is 80%, so 20% of 1,500 requests reach the search database.
- Each response averages 40 KB.
- Network egress capacity is measured as 1,200 Mb/s.
- These are test results for the example, not universal per-instance capacities.

### Step 1: check database demand

~~~text
Database query rate = 1,500 × (1 - 0.80)
                    = 300 queries/second
~~~

At 500 queries per second of tested capacity:

~~~text
Utilisation = 300 / 500 × 100% = 60%
~~~

The database appears to have margin under this assumed cache-hit rate.

### Step 2: check network demand

~~~text
Egress = 1,500 responses/s × 40 KB/response
       = 60,000 KB/s
       ≈ 60 MB/s
       ≈ 480 Mb/s
~~~

Relative to 1,200 Mb/s measured capacity:

~~~text
Utilisation = 480 / 1,200 × 100% = 40%
~~~

This estimate excludes protocol overhead and any traffic not included in the 40 KB response average. It is a first-pass check.

### Step 3: identify the highest utilisation

The cache tier is at 75%, which is the highest utilisation among the listed components. It deserves close monitoring and load testing under burst conditions. It is not automatically the bottleneck: the table does not yet account for cache hot keys, eviction, concurrency, failover or uneven partitioning.

The application fleet also needs a failure-capacity check. Eight instances can meet the example's N+1 requirement at roughly 71.4% post-failure utilisation, assuming traffic spreads evenly and per-instance capacity remains stable.

### Step 4: perform sensitivity analysis

**Sensitivity analysis** changes one assumption at a time to see how much the result changes. It helps identify the values that most deserve better measurement.

Suppose cache hit rate falls from 80% to 60%:

~~~text
Database demand = 1,500 × (1 - 0.60)
                = 600 queries/second
~~~

The database's measured safe capacity is 500 QPS. Demand now exceeds it by 100 QPS, so the system is no longer within the validated operating point.

The response should not automatically be “buy a bigger database”. Investigate why the cache hit rate fell:
- cache size or eviction behavior;
- key design or data popularity;
- TTL and invalidation policy;
- cold-cache behavior after restart;
- request distribution and hot keys.

Then test alternatives and remeasure. A database upgrade may be justified, but the model should identify the actual constraint and the cost of each option.

## Sensitivity analysis: make uncertain values explicit

A useful table records base, low and high assumptions:

| Input | Base case | Sensitivity case | Why it matters |
|---|---:|---:|---|
| Peak RPS | 1,500 | 2,000 | Directly affects app, cache and network demand |
| Cache hit rate | 80% | 60% | Changes database miss traffic |
| Average response | 40 KB | 80 KB | Doubles estimated egress |
| Per-instance safe capacity | 300 RPS | 240 RPS | Changes required instance count |
| Daily growth | 3% | 6% | Changes when capacity must be added |

Do not vary every assumption at once unless you are intentionally modelling a worst-case scenario. Changing one variable at a time helps identify sensitivity. A combined stress scenario is useful later, but it should be labelled as such.

A simple three-scenario model can show:
- **Low case:** slower adoption and favorable cache behavior;
- **Base case:** best current estimate;
- **High case:** faster growth, more bursty demand and weaker cache hit rate.

The range is more honest than a single exact answer when the inputs are uncertain.

## Load testing: estimates need evidence

A **load test** applies representative traffic to the system and observes behavior. It helps validate the relationship between resources and service capacity.

Useful test types:
- **Baseline test:** establish performance under ordinary demand.
- **Load test:** exercise expected peak workload.
- **Stress test:** increase demand beyond expected limits to find failure behavior.
- **Spike test:** apply a sudden increase and observe scaling and queues.
- **Soak test:** sustain load to reveal leaks, gradual resource growth and time-dependent degradation.
- **Failover test:** remove an instance or dependency and check the remaining system.

A meaningful test uses realistic data sizes, request mix, cache behavior and dependencies. Test the whole workload, not only a single isolated database query. The test environment should approximate production in configuration and scale, while using synthetic or appropriately sanitized data.

Record:
- throughput achieved;
- p50, p95 and p99 latency;
- errors and timeouts;
- CPU, memory and I/O;
- active and waiting connections;
- queue depth;
- cache hit rate;
- scaling delay;
- behavior after an instance or dependency is removed.

Repeat tests as code, data, configuration and demand change. Capacity estimates decay when workload or implementation changes.

## Practical activity: build a bottleneck worksheet

Use a search service or choose another system. Create a table containing:
- resource/component;
- current demand;
- forecast peak demand;
- tested safe capacity;
- utilisation and headroom;
- failure case;
- next metric to measure;
- action if the threshold is approached.

Perform at least three sensitivity changes: double response size, reduce cache hit rate and reduce per-instance capacity. Explain which assumption changes the bottleneck first. Include one N+1 check.

**Expected artefact:** A capacity worksheet and a short load-test plan with explicit pass/fail criteria.

## Common misconceptions

**“Scale the component with the highest CPU.”** CPU is only one possible constraint. The bottleneck may be I/O, a connection pool, a cache, a network link or a dependency quota.

**“Maximum benchmark throughput is safe capacity.”** The service may have unacceptable latency or errors at that rate. Use the capacity that meets the agreed service objective.

**“N+1 means one extra instance is always enough.”** The required spare capacity depends on traffic, per-instance capacity, failure size and desired utilisation after failure.

**“Headroom can be an arbitrary percentage.”** Headroom should reflect burst size, forecast error, scale-up delay and failure requirements. Validate it through load and failover tests.

**“Autoscaling instantly supplies capacity.”** Provisioning, startup, data warm-up and health checks take time. Existing capacity must handle demand during this delay.

**“A model proves production behavior.”** A model is a structured estimate. Representative load tests and production telemetry validate it.

## Knowledge check with answer guidance

1. **If demand is 300 QPS and tested capacity is 500 QPS, what is utilisation?**  
   (300 / 500 × 100 = 60%).

2. **What is headroom when capacity is 500 QPS and demand is 300 QPS, using capacity as the denominator?**  
   ((500 - 300) / 500 × 100 = 40%).

3. **Why is capacity tied to a latency objective?**  
   A component may continue producing responses at a higher rate while latency and errors have already become unacceptable.

4. **Why are five 300-RPS instances insufficient for a 1,500-RPS peak with N+1?**  
   Losing one leaves only 1,200 RPS of capacity. Six are the arithmetic minimum to survive one failure, but that leaves zero margin after failure.

5. **How does a cache-hit-rate drop from 80% to 60% change database load at 1,500 RPS?**  
   Miss traffic rises from 300 to 600 QPS, exceeding the assumed 500-QPS safe database capacity.

6. **What should a load test include beyond average request rate?**  
   Realistic request and data mix, latency percentiles, errors, resource metrics, queues, dependency behavior, peak and spike traffic, and failure scenarios.

## Expected competency

You can combine demand and measured capacity, calculate utilisation and headroom, identify likely bottlenecks, evaluate a failure allowance and explain which assumptions should be validated by load testing.

## Glossary

| Term | Meaning |
|---|---|
| Capacity model | Comparison of workload demand with measured resource or service capacity |
| Utilisation | Demand divided by measured capacity under stated assumptions |
| Saturation | Resource or service has reached its effective operating limit |
| Headroom | Spare capacity above forecast demand |
| Bottleneck | Component or resource that limits end-to-end system performance |
| N+1 | Capacity arrangement that can meet a defined workload after losing one unit |
| Sensitivity analysis | Changing assumptions to see how strongly results respond |
| Load test | Representative workload applied to measure system behavior |
| Stress test | Test that pushes demand beyond expected levels |
| Spike test | Test that applies a sudden increase in demand |
| Soak test | Sustained test used to expose gradual or time-dependent problems |
| Safe capacity | Measured demand level that still meets defined performance and correctness objectives |

## Further reading

- [Google SRE — Demand Forecasting and Capacity Planning](https://sre.google/sre-book/introduction/)
- [Google SRE — Production Services Best Practices](https://sre.google/sre-book/service-best-practices/)
- [AWS Well-Architected — Load test your workload](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel07-bp04.html)
- [AWS Well-Architected — Test scalability and performance requirements](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp03.html)
- [Google Cloud Well-Architected — Performance optimization](https://docs.cloud.google.com/architecture/framework/performance-optimization)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
