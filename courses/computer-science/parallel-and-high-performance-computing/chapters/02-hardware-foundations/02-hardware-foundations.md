---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH02
chapter_number: 2
title: "Hardware Foundations"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Hardware Foundations

## Chapter Overview

Ground the software in reality: cores, caches, memory walls and the visibility surprises that cause parallel bugs.

## Why This Chapter Matters

This chapter builds directly on Why Parallelism (Chapter 1). Ground the software in reality: cores, caches, memory walls and the visibility surprises that cause parallel bugs. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how cache misses dominate performance and what software can do about it.
- Explain hyperthreading-style tricks and what they realistically deliver.
- Explain when one thread is guaranteed to see another's writes — and when it is not.
- Separate the two performance axes and reason about which one a workload hits.

## Prerequisites

Chapter 1 (Why Parallelism). Each lesson below states its own starting point.

## Chapter Concepts

1. cores and caches
2. memory hierarchy effects
3. memory models
4. latency versus bandwidth

## Lessons

1. [Cores, Caches and the Memory Wall](./lessons/01-cores-caches-and-the-memory-wall.md) — status: planned
2. [Simultaneous Multithreading](./lessons/02-simultaneous-multithreading.md) — status: planned
3. [Memory Models in Plain Language](./lessons/03-memory-models-in-plain-language.md) — status: planned
4. [Latency versus Bandwidth](./lessons/04-latency-versus-bandwidth.md) — status: planned

## Practical Activities

Learners run two cache-friendly and cache-hostile versions of a loop and explain the measured difference.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how cache misses dominate performance and what software can do about it?
- Can you, in your own words and without notes, explain hyperthreading-style tricks and what they realistically deliver?
- Can you, in your own words and without notes, explain when one thread is guaranteed to see another's writes — and when it is not?
- Can you, in your own words and without notes, separate the two performance axes and reason about which one a workload hits?

## Key Takeaways

- cores and caches — taught, practised and checked in this chapter.
- memory hierarchy effects — taught, practised and checked in this chapter.
- memory models — taught, practised and checked in this chapter.
- latency versus bandwidth — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
