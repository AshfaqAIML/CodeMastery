---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH10-L04
title: "When to Move Work to a GPU"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH10
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 4
---

# When to Move Work to a GPU

## Lesson Overview

Planned lesson 4 of 4 in Chapter 10 (GPU Computing) of Parallel & High-Performance Computing. Decide with a cost model whether a workload justifies the transfer overhead.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Decide with a cost model whether a workload justifies the transfer overhead.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- GPU memory hierarchy — define it on first use, in plain language, before using it further.
- GPU architecture — define it on first use, in plain language, before using it further.
- threads, blocks and grids — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (The GPU Memory Hierarchy): why today's topic matters.
2. Introduce GPU memory hierarchy step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners hand-schedule a small grid of made-up 'threads' onto blocks and reason about memory traffic per computation.
 Demonstrations for this lesson focus on: Decide with a cost model whether a workload justifies the transfer overhead.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can decide with a cost model whether a workload justifies the transfer overhead — then repeat it once from scratch, without help.

## Knowledge Check

- Can you, in your own words and without notes, decide with a cost model whether a workload justifies the transfer overhead?
- Restate GPU memory hierarchy in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can decide with a cost model whether a workload justifies the transfer overhead, and is ready for the chapter's knowledge check and the next chapter.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
