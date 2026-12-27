---
lesson_id: COMPILER-DESIGN-CH06-L03
title: "Garbage Collection Basics"
chapter_id: COMPILER-DESIGN-CH06
course_id: COMPILER-DESIGN
status: planned
order: 3
---

# Garbage Collection Basics

## Lesson Overview

Planned lesson 3 of 4 in Chapter 6 (Runtime Environments and Memory) of Compiler Design. Explain reachability and describe mark-sweep at a conceptual level.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Explain reachability and describe mark-sweep at a conceptual level.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- calling conventions — define it on first use, in plain language, before using it further.
- stack frames — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Heap Allocation): why today's topic matters.
2. Introduce calling conventions step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners draw the call stack for a recursive program at three points in time and label every frame's contents.
 Demonstrations for this lesson focus on: Explain reachability and describe mark-sweep at a conceptual level.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can explain reachability and describe mark-sweep at a conceptual level — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (How Names Bind at Runtime).

## Knowledge Check

- Can you, in your own words and without notes, explain reachability and describe mark-sweep at a conceptual level?
- Restate calling conventions in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can explain reachability and describe mark-sweep at a conceptual level, and is ready for How Names Bind at Runtime.

## References

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
