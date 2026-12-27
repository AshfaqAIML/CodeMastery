---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH05
chapter_number: 5
title: "Parallel Patterns"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Parallel Patterns

## Chapter Overview

Teach the reusable shapes of parallel programs, so problems map to known solutions rather than ad-hoc threading.

## Why This Chapter Matters

This chapter builds directly on Coordinating Threads (Chapter 4). Teach the reusable shapes of parallel programs, so problems map to known solutions rather than ad-hoc threading. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Classify problems by whether the data or the work splits naturally.
- Apply one function to many items and to neighbourhoods of a grid.
- Combine many values into results in parallel, step by step.
- Overlap stages of work to keep every part of the system busy.

## Prerequisites

Chapter 4 (Coordinating Threads). Each lesson below states its own starting point.

## Chapter Concepts

1. data versus task parallelism
2. map and stencil
3. reduce and scan
4. pipelines

## Lessons

1. [Data versus Task Parallelism](./lessons/01-data-versus-task-parallelism.md) — status: planned
2. [Map and Stencil Patterns](./lessons/02-map-and-stencil-patterns.md) — status: planned
3. [Reduce and Scan](./lessons/03-reduce-and-scan.md) — status: planned
4. [Pipelines and Producer-Consumer](./lessons/04-pipelines-and-producer-consumer.md) — status: planned

## Practical Activities

Learners implement map, reduce and a two-stage pipeline from scratch and identify which pattern three real workloads need.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, classify problems by whether the data or the work splits naturally?
- Can you, in your own words and without notes, apply one function to many items and to neighbourhoods of a grid?
- Can you, in your own words and without notes, combine many values into results in parallel, step by step?
- Can you, in your own words and without notes, overlap stages of work to keep every part of the system busy?

## Key Takeaways

- data versus task parallelism — taught, practised and checked in this chapter.
- map and stencil — taught, practised and checked in this chapter.
- reduce and scan — taught, practised and checked in this chapter.
- pipelines — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
