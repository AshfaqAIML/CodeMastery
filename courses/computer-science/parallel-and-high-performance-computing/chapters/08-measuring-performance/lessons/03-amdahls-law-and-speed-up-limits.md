---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH08-L03
title: "Amdahl's Law and Speed-Up Limits"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH08
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# Amdahl's Law and Speed-Up Limits

## Lesson Overview

Planned lesson 3 of 4 in Chapter 8 (Measuring Performance) of Parallel & High-Performance Computing. Compute the maximum speed-up a program's serial part permits.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Compute the maximum speed-up a program's serial part permits.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- profiling — define it on first use, in plain language, before using it further.
- honest timing — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Profilers and Hot Spots): why today's topic matters.
2. Introduce profiling step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners profile a slow program, fix the real hot spot, and plot speed-up against thread count.
 Demonstrations for this lesson focus on: Compute the maximum speed-up a program's serial part permits.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can compute the maximum speed-up a program's serial part permits — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Strong versus Weak Scaling).

## Knowledge Check

- Can you, in your own words and without notes, compute the maximum speed-up a program's serial part permits?
- Restate profiling in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can compute the maximum speed-up a program's serial part permits, and is ready for Strong versus Weak Scaling.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
