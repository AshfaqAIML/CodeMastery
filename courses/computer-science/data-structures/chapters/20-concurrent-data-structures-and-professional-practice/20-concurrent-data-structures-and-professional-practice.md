---
course_id: DATA-STRUCTURES
chapter_id: DATA-STRUCTURES-CH20
title: "Concurrent Data Structures and Professional Practice"
status: completed
order: 20
---

# Chapter 20 — Concurrent Data Structures and Professional Practice

## Chapter purpose

This final chapter explains how data structures behave when several tasks share state. It moves from safe critical sections to concurrent queues and maps, then introduces atomics, compare-and-swap, ABA and professional verification. The emphasis is not on inventing complex algorithms for their own sake. It is on choosing a structure whose correctness and performance contract matches the workload.

## Learning outcomes

After completing the chapter, learners should be able to:

- identify race conditions and protect shared invariants;
- design producer-consumer workflows with bounded capacity and backpressure;
- compare global locking, lock striping and sharding for maps;
- explain CAS, lock-free and wait-free progress, ABA and memory reclamation;
- test concurrent structures with invariants and reference models;
- benchmark throughput and latency and defend a practical design.

## Prerequisites

Learners should understand arrays, linked lists, queues, hash maps, trees, complexity, storage and basic programming functions. The earlier lessons on persistence and storage engines provide useful context for immutable data and workload trade-offs.

## Lesson sequence

1. [Concurrency and Shared-State Safety](./lessons/01-concurrency-and-shared-state-safety.md) — Race conditions, critical sections, mutexes and invariants. Visuals: race interleaving; critical-section lock.
2. [Concurrent Queues and Producer-Consumer Workflows](./lessons/02-concurrent-queues-and-producer-consumer-workflows.md) — Thread-safe queues, bounded capacity, backpressure and shutdown. Visuals: producer-consumer flow; bounded queue.
3. [Concurrent Maps and Sharded Structures](./lessons/03-concurrent-maps-and-sharded-structures.md) — Global locks, lock striping, sharding, resize and contention. Visuals: global lock; sharded map.
4. [Lock-Free Ideas, Atomics and the ABA Problem](./lessons/04-lock-free-ideas-atomics-and-the-aba-problem.md) — Atomics, CAS, progress guarantees, ABA and reclamation. Visuals: CAS retry; ABA transition.
5. [Correctness, Benchmarking and Professional Design](./lessons/05-correctness-benchmarking-and-professional-design.md) — Linearizability, stress testing, benchmarks and design review. Visuals: operation history; benchmark review.

## Practical project

Build a bounded producer-consumer workflow with a documented thread-safe queue. Include configurable producers and consumers, task identifiers, explicit shutdown and metrics. Stress-test accepted and processed item accounting. Benchmark balanced, producer-heavy and consumer-heavy profiles, then write a design memo explaining invariants, overload policy, ordering, failure handling and the evidence behind the selected structure.

## Assessment

- Trace a lost update and propose a correct synchronisation boundary.
- Design a bounded queue and specify its shutdown contract.
- Compare global locking and sharding for a skewed key distribution.
- Explain a CAS retry and an ABA failure.
- Interpret a concurrent operation history and a p50/p95/p99 benchmark report.

## Key terminology

Race condition; data race; critical section; mutex; invariant; producer; consumer; bounded queue; backpressure; lock striping; shard; atomic operation; compare-and-swap; lock-free; wait-free; ABA; memory reclamation; linearizability; linearisation point; throughput; tail latency.

## Chapter completion criteria

A learner completes this chapter by explaining each correctness guarantee, implementing the practical workflow using a maintained thread-safe queue, passing the invariant-based stress tests, and presenting a reproducible benchmark with limitations. The learner should justify simplicity where a mutex or library collection is sufficient and avoid unsupported claims about lock-free performance.
