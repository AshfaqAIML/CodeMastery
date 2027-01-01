---
lesson_id: SYSTEM-DESIGN-CH04-L02
title: "Latency, Throughput, Concurrency and Little's Law"
chapter_id: SYSTEM-DESIGN-CH04
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 60
order: 2
tags: "system-design,performance,latency,throughput,queueing,littles-law"
---

# Latency, Throughput, Concurrency and Little's Law

## Introduction: how much work is happening right now?

A checkout service receives 120 requests each second. The average request takes 800 milliseconds from entry to response. How many checkout requests are in progress at a typical moment?

This question connects three performance measurements:
- how quickly work arrives;
- how long each item remains in the system;
- how many items are present at once.

The relationship is known as **Little's Law**. It is a compact way to estimate average in-flight work, reason about queue sizes and understand why latency can rise as a system approaches its capacity.

## Why it matters

A service may have a low request rate but many in-flight operations if each operation takes a long time. Another service may handle a high request rate with fewer in-flight requests because each operation completes quickly.

When capacity becomes constrained, requests wait in queues. Waiting increases response time, which increases the number of in-flight requests. This can consume more memory, connections and worker capacity, making the system even slower.

## Prerequisites

You should understand request-rate estimates from Lesson 4.1 and the latency concepts introduced in Chapters 2 and 3.

## Learning objectives

By the end of this lesson, you should be able to:

1. Distinguish response latency, throughput, arrival rate and concurrency.
2. Interpret p50, p95 and p99 latency without confusing them with averages.
3. Explain saturation and how queues form when demand exceeds service capacity.
4. Apply Little's Law (L = \lambda W) with consistent units.
5. Use the law to estimate in-flight requests and investigate a sudden concurrency increase.

## Latency and response time

**Latency** is the time taken for an operation to complete. For a user request, response time may include time in a queue, application processing, downstream calls and network transfer. Define the start and end points before comparing measurements.

A **service time** is the time a worker spends actively processing an item. **Queueing time** is the time an item waits before service begins. Total time in the system may include both:

~~~text
Response time = Queueing time + Service time
~~~

A system can have fast service time but poor response time if its queue is long.

### Percentiles describe the distribution

The mean or average gives one summary, but it can hide slow requests. Percentiles describe the distribution:

| Measure | Meaning |
|---|---|
| p50 | Median; half of observations are at or below this time |
| p95 | 95% of observations are at or below this time |
| p99 | 99% of observations are at or below this time |

Suppose p50 is 100 ms, p95 is 450 ms and p99 is 2,000 ms. Most requests may be quick, but a small tail waits much longer.

Do not insert p95 into Little's Law as though it were average response time. Little's Law uses a long-run average time in the system for the same boundary as the arrival rate and average population. Percentiles are still valuable for user experience and service objectives, but they describe a different part of the latency distribution.

## Throughput and arrival rate

**Arrival rate** is the number of work items entering a system per unit time. For API traffic, this may be requests per second.

**Throughput** is the number of work items completed per unit time. In a stable system over an appropriate measurement interval, average completion rate and average arrival rate are approximately equal, assuming the system is not continually accumulating unfinished work.

A service's **capacity** is the maximum sustainable workload it can handle while meeting required latency, error-rate and correctness targets. A benchmark that pushes a system until it produces responses is not necessarily a useful capacity number. Capacity should be measured at an agreed service objective.

Example:
- Arrivals: 150 checkout requests per second.
- Sustainable completion capacity: 200 requests per second under the required latency target.

This leaves some capacity margin under the tested conditions. But a new workload mix, larger payloads, slower dependencies or one failed instance may reduce the effective capacity.

## Saturation and queues

**Saturation** occurs when a resource is fully utilised or cannot serve additional demand at the required performance. Common constrained resources include:
- CPU cores;
- memory;
- disk or database I/O;
- network throughput;
- connection pools;
- worker threads;
- external-service quotas.

When arrivals temporarily exceed completions, unfinished work accumulates in a queue. If arrivals remain above sustainable service capacity, queue length grows without bound unless the system rejects, sheds or defers work.

A queue can absorb a short burst when spare capacity becomes available afterward. It cannot make sustained overload disappear. It only moves the waiting work to a later time, while consuming memory, storage and time.

A production system therefore needs policies for bounded queues, admission control, backpressure, timeouts and overload responses. Those patterns are explored in later chapters.

## Little's Law

Little's Law relates the average number of items in a defined system to the average arrival rate and average time spent there:

```text
L = λ × W
```

Where:
- (L) is the average number of items in the system;
- (λ) (lambda) is the average arrival rate, items per unit time;
- (W) is the average time an item spends in the system.

If arrival rate is measured in requests/second and time in seconds/request, the units cancel:

~~~text
(requests / second) × (seconds / request) = requests
~~~

So L is an average count of in-flight work.

The law is general, but measurements must refer to the same system boundary and compatible averages. For a stable system, long-run arrival and departure rates match. If a queue is growing continuously because demand exceeds capacity, the system is not in steady state; a simple steady-state estimate should not be used to claim that the growing queue has a fixed average size.

You can apply the law to the whole request path or to a specific subsystem. If you want the average number waiting in a queue only, use the arrival rate into that queue and the average waiting time in that queue. Do not mix queue-only time with total system population.

![Arrivals pass through a queue and service stage; Little's Law relates average in-flight work to arrival rate and time in the system.](../assets/svg/02-latency-throughput-concurrency-and-little-s-law.svg)

**Figure 4.2:** Little's Law links the average in-flight population to arrival rate and average time in the selected system boundary.

## Worked example: in-flight checkout requests

Assume the checkout API has:
- average arrival rate: 120 requests per second;
- average time from arrival to response: 0.8 seconds;
- stable workload during the measurement period.

Apply Little's Law:

~~~text
L = λ × W
L = 120 requests/second × 0.8 seconds
L = 96 requests
~~~

The estimate is 96 requests in the system on average. This includes requests being processed and requests waiting in queues within the selected measurement boundary.

Now suppose a downstream payment dependency slows the average checkout time to 1.5 seconds while the arrival rate remains 120 requests/second:

~~~text
L = 120 × 1.5 = 180 in-flight requests
~~~

The arrival rate did not change, but the average number of in-flight requests increased from 96 to 180. This can raise memory use, connection usage and pressure on worker pools.

### What if you use p95?

Suppose p95 rises from 1.2 seconds to 3 seconds. That is an important warning for the user experience, but it is not enough to calculate average in-flight requests exactly. You need the mean response time for Little's Law. You can still report the p95 separately as evidence that the latency tail is degrading.

### What if arrivals exceed service capacity?

Assume the service can sustainably complete 140 requests per second, but arrivals remain at 160 requests per second. The queue grows by approximately 20 requests per second while those rates hold, ignoring cancellations and other effects.

After 60 seconds:

~~~text
Queue growth ≈ (160 - 140) × 60
             ≈ 1,200 additional requests
~~~

This is not a stable operating point. More requests wait, response times increase and timeouts may occur. The system needs to add effective capacity, reduce demand, reject work, or defer some operations.

## Worker capacity and concurrency

Concurrency and throughput are related but not identical.

A web server may have many requests in flight while using asynchronous I/O. A worker pool may have a limited number of threads. A database connection pool may be smaller than the number of API requests. A request can wait for a connection without using much CPU, but it still contributes to in-flight work and response time.

For capacity planning, identify the resource that each operation holds:
- Does it occupy a thread while waiting?
- Does it retain a database connection?
- Does it hold memory proportional to the request body?
- Does it use a socket or file descriptor?
- Does it consume a quota at an external provider?

Little's Law estimates average population, not the exact number of workers needed. Worker count depends on service time, blocking behavior, resource costs, variability and the desired latency under peak load.

## Practical activity: apply Little's Law

Solve these cases. Keep units visible and state the measurement boundary.

**Exercise A**
- Arrival rate: 80 requests/second.
- Average time in system: 0.25 seconds.
- Calculate average in-flight requests.

**Exercise B**
- Average in-flight jobs: 600.
- Average time in the queueing system: 12 seconds.
- Calculate the average throughput in jobs per second.

**Exercise C**
- Arrival rate: 200 requests/second.
- Average response time rises from 0.4 to 1.2 seconds.
- Calculate the estimated in-flight population before and after the change.
- Explain what else you would measure before deciding whether to add workers.

**Exercise D**
- Arrivals remain at 300 requests/second.
- Sustainable completions remain at 250 requests/second for two minutes.
- Estimate the increase in queued work, assuming no shedding or cancellation.

**Expected answers**
- A: (80 × 0.25 = 20) in-flight requests.
- B: (600 / 12 = 50) jobs per second.
- C: 80 before and 240 after. Inspect queue time, service time, downstream latency, CPU, memory, connection-pool wait and error rate.
- D: ((300 - 250) × 120 = 6,000) additional queued requests.

## Common misconceptions

**“Latency is throughput.”** Latency is time per operation. Throughput is completed work per unit time. They can move in opposite directions under overload.

**“p95 is the average.”** p95 is a percentile, not a mean. Little's Law uses average time in the defined system.

**“More concurrency always means more capacity.”** Additional in-flight work can increase contention and queueing. Beyond a point, it may reduce throughput.

**“Little's Law tells me how many servers to buy.”** It estimates average population for a measured boundary. Server count needs service-capacity tests, resource measurements and resilience targets.

**“A queue fixes overload.”** A queue can smooth a temporary burst. Sustained arrival rates above completion capacity cause the queue to grow.

**“The formula works with any units.”** The units must be compatible. Requests/second multiplied by milliseconds must first convert milliseconds to seconds.

## Knowledge check with answer guidance

1. **What does throughput measure?**  
   The number of completed work items per unit time, such as requests per second.

2. **What is the difference between queueing time and service time?**  
   Queueing time is time waiting before service. Service time is time actively spent performing the work.

3. **What does Little's Law estimate?**  
   Average number of items in a defined system from the average arrival rate and average time spent in that system.

4. **At 50 requests/second and 0.4 seconds average time, what is L?**  
   (50 × 0.4 = 20) average in-flight requests.

5. **Why is a p95 latency of 3 seconds insufficient to calculate average L exactly?**  
   Little's Law needs the mean time for the same boundary. A percentile does not supply the mean.

6. **What happens if arrivals stay above sustainable service capacity?**  
   The queue grows unless the system sheds, rejects or defers work; latency and resource usage can deteriorate.

## Expected competency

You can distinguish latency, throughput and concurrency, use Little's Law with consistent units and matching boundaries, and interpret how queueing changes under rising demand or degraded service time.

## Glossary

| Term | Meaning |
|---|---|
| Latency | Time taken for an operation to complete |
| Response time | Total time observed between the defined request start and response end |
| Service time | Time spent actively processing a work item |
| Queueing time | Time spent waiting before service |
| Throughput | Completed work per unit time |
| Arrival rate | Work entering a system per unit time |
| Concurrency | Number of operations active at the same time |
| In-flight request | Request that has arrived but not completed |
| Saturation | Resource or system operating at its effective limit |
| Queue | Work waiting for service |
| Little's Law | Relationship (L = λW) for average population, arrival rate and time in system |

## Further reading

- [MIT OpenCourseWare — Little's Law and Queueing Theory](https://ocw.mit.edu/courses/1-225j-transportation-flow-systems-fall-2002/55cc67c8b32d96052f72a4a7ead51393_lec8queues.pdf)
- [Google SRE — Handling Overload](https://sre.google/sre-book/handling-overload/)
- [Google SRE — Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
