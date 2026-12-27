---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH03-L02
title: "Data Races, Demonstrated"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH03
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 2
---

# Data Races, Demonstrated

## Lesson Overview

Planned lesson 2 of 4 in Chapter 3 (Threads and Shared Memory) of Parallel & High-Performance Computing. Reproduce a lost-update race and explain the interleaving that caused it.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Reproduce a lost-update race and explain the interleaving that caused it.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- threads — define it on first use, in plain language, before using it further.
- data races — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Your First Threads): why today's topic matters.
2. Introduce threads step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners create a race deliberately, watch it corrupt a counter, then fix it with a lock and with an atomic.
 Demonstrations for this lesson focus on: Reproduce a lost-update race and explain the interleaving that caused it.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can reproduce a lost-update race and explain the interleaving that caused it — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Mutual Exclusion with Locks).

## Knowledge Check

- Can you, in your own words and without notes, reproduce a lost-update race and explain the interleaving that caused it?
- Restate threads in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can reproduce a lost-update race and explain the interleaving that caused it, and is ready for Mutual Exclusion with Locks.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
