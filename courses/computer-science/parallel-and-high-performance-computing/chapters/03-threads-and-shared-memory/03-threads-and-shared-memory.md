---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH03
chapter_number: 3
title: "Threads and Shared Memory"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Threads and Shared Memory

## Chapter Overview

Take the first real steps in parallel code: create threads, share data, and meet the data race head-on before learning the cures.

## Why This Chapter Matters

This chapter builds directly on Hardware Foundations (Chapter 2). Take the first real steps in parallel code: create threads, share data, and meet the data race head-on before learning the cures. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Start several threads, pass them work, and wait for them to finish.
- Reproduce a lost-update race and explain the interleaving that caused it.
- Protect shared data with a mutex and state the cost of doing so.
- Use atomic operations for simple shared state without locks.

## Prerequisites

Chapter 2 (Hardware Foundations). Each lesson below states its own starting point.

## Chapter Concepts

1. threads
2. data races
3. mutexes
4. atomics

## Lessons

1. [Your First Threads](./lessons/01-your-first-threads.md) — status: planned
2. [Data Races, Demonstrated](./lessons/02-data-races-demonstrated.md) — status: planned
3. [Mutual Exclusion with Locks](./lessons/03-mutual-exclusion-with-locks.md) — status: planned
4. [Beyond Locks: Atomic Operations](./lessons/04-beyond-locks-atomic-operations.md) — status: planned

## Practical Activities

Learners create a race deliberately, watch it corrupt a counter, then fix it with a lock and with an atomic.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, start several threads, pass them work, and wait for them to finish?
- Can you, in your own words and without notes, reproduce a lost-update race and explain the interleaving that caused it?
- Can you, in your own words and without notes, protect shared data with a mutex and state the cost of doing so?
- Can you, in your own words and without notes, use atomic operations for simple shared state without locks?

## Key Takeaways

- threads — taught, practised and checked in this chapter.
- data races — taught, practised and checked in this chapter.
- mutexes — taught, practised and checked in this chapter.
- atomics — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
