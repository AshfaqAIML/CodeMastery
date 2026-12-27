---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH07
chapter_number: 7
title: "SIMD and Vectorisation"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — SIMD and Vectorisation

## Chapter Overview

Explain the quietest form of parallelism — one instruction acting on many values — and how to let the compiler use it.

## Why This Chapter Matters

This chapter builds directly on Correctness in Parallel Programs (Chapter 6). Explain the quietest form of parallelism — one instruction acting on many values — and how to let the compiler use it. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain SIMD with the conveyor-belt analogy and where it appears.
- Read a vectorisation report and spot what blocks the compiler.
- Understand hand-written vector code and the maintenance price it charges.

## Prerequisites

Chapter 6 (Correctness in Parallel Programs). Each lesson below states its own starting point.

## Chapter Concepts

1. SIMD
2. vectorisation
3. intrinsics
4. data layout

## Lessons

1. [One Instruction, Many Values](./lessons/01-one-instruction-many-values.md) — status: planned
2. [How Compilers Vectorise](./lessons/02-how-compilers-vectorise.md) — status: planned
3. [Intrinsics and When to Use Them](./lessons/03-intrinsics-and-when-to-use-them.md) — status: planned

## Practical Activities

Learners inspect compiler vectorisation reports and restructure one loop so it vectorises.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain SIMD with the conveyor-belt analogy and where it appears?
- Can you, in your own words and without notes, read a vectorisation report and spot what blocks the compiler?
- Can you, in your own words and without notes, understand hand-written vector code and the maintenance price it charges?

## Key Takeaways

- SIMD — taught, practised and checked in this chapter.
- vectorisation — taught, practised and checked in this chapter.
- intrinsics — taught, practised and checked in this chapter.
- data layout — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
