---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH04-L02
title: "Condition Variables and Signalling"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH04
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 2
---

# Condition Variables and Signalling

## Lesson Overview

Planned lesson 2 of 4 in Chapter 4 (Coordinating Threads) of Parallel & High-Performance Computing. Let threads wait for state instead of spinning.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Let threads wait for state instead of spinning.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- deadlock — define it on first use, in plain language, before using it further.
- condition variables — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Deadlock and How to Avoid It): why today's topic matters.
2. Introduce deadlock step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners build a small producer-consumer queue, then deadlock it deliberately and undo the deadlock.
 Demonstrations for this lesson focus on: Let threads wait for state instead of spinning.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can let threads wait for state instead of spinning — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Thread Pools and Work Queues).

## Knowledge Check

- Can you, in your own words and without notes, let threads wait for state instead of spinning?
- Restate deadlock in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can let threads wait for state instead of spinning, and is ready for Thread Pools and Work Queues.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
