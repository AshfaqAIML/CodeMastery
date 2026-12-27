---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH03-L03
title: "Mutual Exclusion with Locks"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH03
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# Mutual Exclusion with Locks

## Lesson Overview

Planned lesson 3 of 4 in Chapter 3 (Threads and Shared Memory) of Parallel & High-Performance Computing. Protect shared data with a mutex and state the cost of doing so.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Protect shared data with a mutex and state the cost of doing so.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- data races — define it on first use, in plain language, before using it further.
- threads — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Data Races, Demonstrated): why today's topic matters.
2. Introduce data races step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners create a race deliberately, watch it corrupt a counter, then fix it with a lock and with an atomic.
 Demonstrations for this lesson focus on: Protect shared data with a mutex and state the cost of doing so.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can protect shared data with a mutex and state the cost of doing so — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Beyond Locks: Atomic Operations).

## Knowledge Check

- Can you, in your own words and without notes, protect shared data with a mutex and state the cost of doing so?
- Restate data races in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can protect shared data with a mutex and state the cost of doing so, and is ready for Beyond Locks: Atomic Operations.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
