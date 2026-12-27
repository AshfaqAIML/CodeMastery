---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH06
chapter_number: 6
title: "Correctness in Parallel Programs"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Correctness in Parallel Programs

## Chapter Overview

Face the hardest truth of the field: parallel bugs hide. Learn to reproduce, test and design them away.

## Why This Chapter Matters

This chapter builds directly on Parallel Patterns (Chapter 5). Face the hardest truth of the field: parallel bugs hide. Learn to reproduce, test and design them away. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Make intermittent failures repeatable with stress, seeding and instrumentation.
- Combine race detectors, stress tests and invariants into a practical test strategy.
- Design for reproducible results even when execution interleaves.
- Apply a written checklist that catches the classic parallel bugs before review.

## Prerequisites

Chapter 5 (Parallel Patterns). Each lesson below states its own starting point.

## Chapter Concepts

1. race reproduction
2. testing strategies
3. determinism
4. stress testing

## Lessons

1. [Reproducing Races](./lessons/01-reproducing-races.md) — status: planned
2. [Testing Parallel Programs](./lessons/02-testing-parallel-programs.md) — status: planned
3. [Determinism Where Possible](./lessons/03-determinism-where-possible.md) — status: planned
4. [A Correctness Checklist](./lessons/04-a-correctness-checklist.md) — status: planned

## Practical Activities

Learners stress-test their own earlier code, use a race detector, and make one nondeterministic section deterministic.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, make intermittent failures repeatable with stress, seeding and instrumentation?
- Can you, in your own words and without notes, combine race detectors, stress tests and invariants into a practical test strategy?
- Can you, in your own words and without notes, design for reproducible results even when execution interleaves?
- Can you, in your own words and without notes, apply a written checklist that catches the classic parallel bugs before review?

## Key Takeaways

- race reproduction — taught, practised and checked in this chapter.
- testing strategies — taught, practised and checked in this chapter.
- determinism — taught, practised and checked in this chapter.
- stress testing — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
