---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH02-L03
title: "Memory Models in Plain Language"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH02
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# Memory Models in Plain Language

## Lesson Overview

Planned lesson 3 of 4 in Chapter 2 (Hardware Foundations) of Parallel & High-Performance Computing. Explain when one thread is guaranteed to see another's writes — and when it is not.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Explain when one thread is guaranteed to see another's writes — and when it is not.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- memory hierarchy effects — define it on first use, in plain language, before using it further.
- cores and caches — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Simultaneous Multithreading): why today's topic matters.
2. Introduce memory hierarchy effects step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners run two cache-friendly and cache-hostile versions of a loop and explain the measured difference.
 Demonstrations for this lesson focus on: Explain when one thread is guaranteed to see another's writes — and when it is not.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can explain when one thread is guaranteed to see another's writes — and when it is not — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Latency versus Bandwidth).

## Knowledge Check

- Can you, in your own words and without notes, explain when one thread is guaranteed to see another's writes — and when it is not?
- Restate memory hierarchy effects in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can explain when one thread is guaranteed to see another's writes — and when it is not, and is ready for Latency versus Bandwidth.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
