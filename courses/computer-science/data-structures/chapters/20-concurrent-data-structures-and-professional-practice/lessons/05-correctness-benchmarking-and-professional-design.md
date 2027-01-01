---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
lesson_id: DATA-STRUCTURES-CH20-L05
order: 5
title: "Correctness, Benchmarking and Professional Design"
status: completed
---

# Correctness, Benchmarking and Professional Design

## Learning objectives

Define linearizability, reason about concurrent operation histories, design invariant-based stress tests, benchmark throughput and tail latency, and present a defensible data-structure design.

## Correctness is more than a plausible final value

A concurrent data structure is used by operations whose execution intervals can overlap. A test may finish with the expected number of elements while still returning the same item twice or temporarily losing an item. To reason precisely, record each operation's invocation, response and result.

*Linearizability* is a correctness condition: each operation must appear to take effect at one instant between its invocation and response, and the resulting sequential order must respect real-time order for non-overlapping operations. That instant is called the linearisation point. It is a useful way to explain what an operation means even when its implementation uses several machine steps.

![An overlapping operation history is mapped to a legal sequential order.](./09-linearizability-history.svg)

For a concurrent queue, enqueue and dequeue operations should be explainable as if they occurred one at a time in some legal order. If enqueue(A) returns before enqueue(B) begins, the abstract history cannot place B before A if FIFO order requires the earlier completed enqueue to come first. Overlapping calls may be ordered either way if the implementation permits it.

Linearizability is not the only useful consistency model. Some systems promise weaker guarantees, such as eventual consistency or weakly consistent iteration. The key professional requirement is to document the actual contract and test against that contract rather than assuming every collection offers a global snapshot.

## Define invariants and a reference model

Before stress testing, state invariants in language that can be checked. A queue may require: no item is returned more than once; every returned item was previously accepted; capacity is never exceeded; and after all workers finish, accepted items equal completed plus explicitly rejected or abandoned items. A map may require that each key has the expected final value and no update disappears.

A *reference model* is a simple sequential implementation used as a correctness oracle. Feed the same logical operations to the model and the concurrent implementation, then compare outcomes where the consistency contract allows comparison. The model should be simple enough to inspect. It is not necessarily fast; it exists to provide a trusted expected behaviour.

Randomised tests explore many schedules and key patterns. Use a fixed seed when reproducing a failure. Run tests with different thread counts, short and long tasks, empty and full queues, duplicate keys and shutdown occurring while workers are active. A stress test that passes once is evidence, not a proof. Repeat it and combine it with code review, documented guarantees and, where appropriate, specialised concurrency testing tools.

## Stress-test design

A useful test records each operation with a unique identifier. Producers enqueue unique IDs; consumers record every returned ID in a thread-safe result set. At the end, compare accepted IDs with processed IDs. Duplicate results, missing accepted items or impossible IDs reveal correctness failures. For a bounded queue, separately record rejected submissions so they are not incorrectly counted as lost work.

Test shutdown explicitly. Start consumers while the queue is empty, then close the queue. They should wake and exit according to the documented contract. Also test close while producers are blocked on a full queue. A robust close operation should wake them and cause a defined failure or cancellation result rather than leaving them stuck forever.

## Benchmarking without fooling yourself

A benchmark measures a defined workload on a defined environment. It is not a universal ranking. Report the runtime and version, hardware, operating system, data size, thread count, warm-up period, measurement period and operation mix. Compare equivalent work. One implementation should not perform extra validation or logging while another skips it.

Throughput is completed operations per second. Latency is time per operation. Report percentiles: p50 is the median; p95 means 95 percent of measured operations completed at or below that latency; p99 exposes slower outliers. Average latency can hide pauses caused by lock contention, resizing, garbage collection or background work.

![A benchmark report compares throughput, latency percentiles and contention.](./10-benchmark-review.svg)

Vary the thread count from one upward. If throughput stops increasing while p99 latency rises, the design may be saturated. Record queue depth, lock wait, allocation rate and CPU use when possible. Separate warm-up from measurement so just-in-time compilation and cache population do not distort the result. Avoid benchmarking on a noisy shared machine when small differences matter.

## A professional design review

A design proposal should connect workload to data structure. State whether the workload is read-heavy or write-heavy, whether it needs ordered range queries, whether keys are skewed, whether data must survive a process crash, and what latency and memory limits apply. Then compare alternatives and explain rejected choices.

For example, a service that processes short-lived in-memory tasks might use a bounded library queue with a fixed consumer pool. It needs explicit overload and shutdown behaviour, but may not need lock-free algorithms. A high-throughput telemetry pipeline might use partitioned queues to reduce contention and batch writes downstream. A durable payment workflow needs persistent storage, idempotency and recovery semantics; an in-memory queue alone is not sufficient.

Document the invariant, synchronisation strategy, capacity, failure policy, ordering guarantee, metrics, test plan and operational limits. State what happens when a worker crashes, when a consumer is slower than producers, and when a shutdown deadline expires. A design is not complete until its failure behaviour is clear.

## Portfolio deliverable

Build a small producer-consumer program using a documented thread-safe queue. Include configurable producer and consumer counts, bounded capacity, task IDs, controlled processing delays, a shutdown command and summary metrics. Run at least three workload profiles: balanced, producer-heavy and consumer-heavy. Report accepted, rejected, completed, throughput, p50/p95/p99 latency and maximum queue depth.

Add a short design note that describes the invariant and why the chosen queue fits the workload. Include the test method, environment, results and limitations. Do not claim a performance improvement without a repeatable baseline. If the queue is a library implementation, cite its documented guarantees rather than claiming you implemented a lock-free algorithm.

## Common mistakes

- Checking only the final count and ignoring duplicate or missing items.
- Treating one successful stress run as proof.
- Comparing benchmarks with different workloads or warm-up conditions.
- Reporting only average latency.
- Ignoring shutdown and overload behaviour.
- Selecting a sophisticated algorithm without a measured need.

## Exercises

1. Define a linearisation point for a mutex-protected enqueue.
2. Write three queue invariants for a bounded capacity of 100.
3. Design a test that detects duplicate task processing.
4. Explain why p99 latency may matter more than average latency for an interactive service.

### Answer guidance

For a mutex queue, the insertion while holding the mutex is a natural linearisation point. Include capacity, exactly-once return and accepted/processed accounting. Give every task a unique ID and compare the accepted and processed sets. p99 captures the slowest one percent and can expose severe user-facing stalls hidden by the mean.

## Knowledge check

1. What does linearizability require?
2. What is a linearisation point?
3. Why should a stress test use unique task identifiers?
4. What information makes a benchmark reproducible?

## Summary

Professional concurrent data-structure work begins with a documented contract and invariants. Linearizability connects overlapping operations to a legal sequential history. Stress tests explore schedules, while benchmarks quantify performance under reproducible workloads. Choose the simplest structure that meets correctness, capacity, durability and latency requirements.

## Key terminology

- **Linearizability:** each operation appears to take effect at one point within its call interval while respecting real-time order.
- **Linearisation point:** instant at which an operation logically takes effect.
- **Reference model:** simple sequential implementation used to check expected behaviour.
- **Stress test:** repeated test designed to explore difficult schedules and states.
- **Throughput:** completed operations per unit time.
- **Percentile latency:** latency threshold below which a stated fraction of operations complete.
- **Baseline:** reference measurement used for comparison.

## Further reading

- Herlihy and Shavit, *The Art of Multiprocessor Programming*.
- Official concurrency testing and benchmarking documentation for your runtime.
- Documentation for the selected queue's thread-safety and shutdown contract.
