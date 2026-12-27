---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH10
chapter_number: 10
title: "GPU Computing"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "intermediate"
order: 10
---

# Chapter 10 — GPU Computing

## Chapter Overview

Explain the many-cores-per-chip model: why GPUs are different, how their hierarchy of threads works and when moving pays.

## Why This Chapter Matters

This chapter builds directly on Distributed Memory and MPI (Chapter 9). Explain the many-cores-per-chip model: why GPUs are different, how their hierarchy of threads works and when moving pays. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the GPU's many-simple-cores design and the workloads it rewards.
- Explain the GPU's execution hierarchy conceptually.
- Reason about fast shared memory versus slow device memory.
- Decide with a cost model whether a workload justifies the transfer overhead.

## Prerequisites

Chapter 9 (Distributed Memory and MPI). Each lesson below states its own starting point.

## Chapter Concepts

1. GPU architecture
2. threads, blocks and grids
3. GPU memory hierarchy
4. data transfer costs

## Lessons

1. [Why GPUs Are Different](./lessons/01-why-gpus-are-different.md) — status: planned
2. [Threads, Blocks and Grids](./lessons/02-threads-blocks-and-grids.md) — status: planned
3. [The GPU Memory Hierarchy](./lessons/03-the-gpu-memory-hierarchy.md) — status: planned
4. [When to Move Work to a GPU](./lessons/04-when-to-move-work-to-a-gpu.md) — status: planned

## Practical Activities

Learners hand-schedule a small grid of made-up 'threads' onto blocks and reason about memory traffic per computation.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the GPU's many-simple-cores design and the workloads it rewards?
- Can you, in your own words and without notes, explain the GPU's execution hierarchy conceptually?
- Can you, in your own words and without notes, reason about fast shared memory versus slow device memory?
- Can you, in your own words and without notes, decide with a cost model whether a workload justifies the transfer overhead?

## Key Takeaways

- GPU architecture — taught, practised and checked in this chapter.
- threads, blocks and grids — taught, practised and checked in this chapter.
- GPU memory hierarchy — taught, practised and checked in this chapter.
- data transfer costs — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
