---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH10-L03
title: "The GPU Memory Hierarchy"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH10
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# The GPU Memory Hierarchy

## Lesson Overview

Planned lesson 3 of 4 in Chapter 10 (GPU Computing) of Parallel & High-Performance Computing. Reason about fast shared memory versus slow device memory.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Reason about fast shared memory versus slow device memory.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- threads, blocks and grids — define it on first use, in plain language, before using it further.
- GPU architecture — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Threads, Blocks and Grids): why today's topic matters.
2. Introduce threads, blocks and grids step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners hand-schedule a small grid of made-up 'threads' onto blocks and reason about memory traffic per computation.
 Demonstrations for this lesson focus on: Reason about fast shared memory versus slow device memory.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can reason about fast shared memory versus slow device memory — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (When to Move Work to a GPU).

## Knowledge Check

- Can you, in your own words and without notes, reason about fast shared memory versus slow device memory?
- Restate threads, blocks and grids in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can reason about fast shared memory versus slow device memory, and is ready for When to Move Work to a GPU.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
