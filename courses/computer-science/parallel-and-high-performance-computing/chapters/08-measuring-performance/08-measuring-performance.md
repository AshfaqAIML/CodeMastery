---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH08
chapter_number: 8
title: "Measuring Performance"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Measuring Performance

## Chapter Overview

Replace guesses with measurements: honest timing, profiling and the scaling laws that interpret the numbers.

## Why This Chapter Matters

This chapter builds directly on SIMD and Vectorisation (Chapter 7). Replace guesses with measurements: honest timing, profiling and the scaling laws that interpret the numbers. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Benchmark with warmups, repeats and variance in mind.
- Find where time actually goes instead of where it seems to go.
- Compute the maximum speed-up a program's serial part permits.
- Interpret scaling curves the way HPC practitioners report them.

## Prerequisites

Chapter 7 (SIMD and Vectorisation). Each lesson below states its own starting point.

## Chapter Concepts

1. honest timing
2. profiling
3. Amdahl's law
4. scaling

## Lessons

1. [Timing without Fooling Yourself](./lessons/01-timing-without-fooling-yourself.md) — status: planned
2. [Profilers and Hot Spots](./lessons/02-profilers-and-hot-spots.md) — status: planned
3. [Amdahl's Law and Speed-Up Limits](./lessons/03-amdahls-law-and-speed-up-limits.md) — status: planned
4. [Strong versus Weak Scaling](./lessons/04-strong-versus-weak-scaling.md) — status: planned

## Practical Activities

Learners profile a slow program, fix the real hot spot, and plot speed-up against thread count.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, benchmark with warmups, repeats and variance in mind?
- Can you, in your own words and without notes, find where time actually goes instead of where it seems to go?
- Can you, in your own words and without notes, compute the maximum speed-up a program's serial part permits?
- Can you, in your own words and without notes, interpret scaling curves the way HPC practitioners report them?

## Key Takeaways

- honest timing — taught, practised and checked in this chapter.
- profiling — taught, practised and checked in this chapter.
- Amdahl's law — taught, practised and checked in this chapter.
- scaling — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
