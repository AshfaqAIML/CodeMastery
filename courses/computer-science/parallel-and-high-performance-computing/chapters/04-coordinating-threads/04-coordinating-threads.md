---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH04
chapter_number: 4
title: "Coordinating Threads"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Coordinating Threads

## Chapter Overview

Move beyond mutual exclusion: waiting safely for conditions, pooling threads and structuring parallel work.

## Why This Chapter Matters

This chapter builds directly on Threads and Shared Memory (Chapter 3). Move beyond mutual exclusion: waiting safely for conditions, pooling threads and structuring parallel work. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Create and diagnose a deadlock, then apply the lock-ordering discipline.
- Let threads wait for state instead of spinning.
- Reuse threads for many tasks and size the pool sensibly.
- Express work as tasks with dependencies instead of raw threads.

## Prerequisites

Chapter 3 (Threads and Shared Memory). Each lesson below states its own starting point.

## Chapter Concepts

1. deadlock
2. condition variables
3. thread pools
4. task parallelism

## Lessons

1. [Deadlock and How to Avoid It](./lessons/01-deadlock-and-how-to-avoid-it.md) — status: planned
2. [Condition Variables and Signalling](./lessons/02-condition-variables-and-signalling.md) — status: planned
3. [Thread Pools and Work Queues](./lessons/03-thread-pools-and-work-queues.md) — status: planned
4. [Structured Task Parallelism](./lessons/04-structured-task-parallelism.md) — status: planned

## Practical Activities

Learners build a small producer-consumer queue, then deadlock it deliberately and undo the deadlock.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, create and diagnose a deadlock, then apply the lock-ordering discipline?
- Can you, in your own words and without notes, let threads wait for state instead of spinning?
- Can you, in your own words and without notes, reuse threads for many tasks and size the pool sensibly?
- Can you, in your own words and without notes, express work as tasks with dependencies instead of raw threads?

## Key Takeaways

- deadlock — taught, practised and checked in this chapter.
- condition variables — taught, practised and checked in this chapter.
- thread pools — taught, practised and checked in this chapter.
- task parallelism — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
