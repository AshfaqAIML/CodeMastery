---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH04-L03
title: "Thread Pools and Work Queues"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH04
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# Thread Pools and Work Queues

## Lesson Overview

Planned lesson 3 of 4 in Chapter 4 (Coordinating Threads) of Parallel & High-Performance Computing. Reuse threads for many tasks and size the pool sensibly.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Reuse threads for many tasks and size the pool sensibly.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- condition variables — define it on first use, in plain language, before using it further.
- deadlock — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Condition Variables and Signalling): why today's topic matters.
2. Introduce condition variables step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners build a small producer-consumer queue, then deadlock it deliberately and undo the deadlock.
 Demonstrations for this lesson focus on: Reuse threads for many tasks and size the pool sensibly.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can reuse threads for many tasks and size the pool sensibly — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Structured Task Parallelism).

## Knowledge Check

- Can you, in your own words and without notes, reuse threads for many tasks and size the pool sensibly?
- Restate condition variables in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can reuse threads for many tasks and size the pool sensibly, and is ready for Structured Task Parallelism.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
