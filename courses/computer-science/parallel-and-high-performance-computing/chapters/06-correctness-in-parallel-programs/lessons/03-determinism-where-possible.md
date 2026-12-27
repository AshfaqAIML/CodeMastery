---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH06-L03
title: "Determinism Where Possible"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH06
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
order: 3
---

# Determinism Where Possible

## Lesson Overview

Planned lesson 3 of 4 in Chapter 6 (Correctness in Parallel Programs) of Parallel & High-Performance Computing. Design for reproducible results even when execution interleaves.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Design for reproducible results even when execution interleaves.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- testing strategies — define it on first use, in plain language, before using it further.
- race reproduction — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Testing Parallel Programs): why today's topic matters.
2. Introduce testing strategies step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners stress-test their own earlier code, use a race detector, and make one nondeterministic section deterministic.
 Demonstrations for this lesson focus on: Design for reproducible results even when execution interleaves.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can design for reproducible results even when execution interleaves — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (A Correctness Checklist).

## Knowledge Check

- Can you, in your own words and without notes, design for reproducible results even when execution interleaves?
- Restate testing strategies in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can design for reproducible results even when execution interleaves, and is ready for A Correctness Checklist.

## References

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
