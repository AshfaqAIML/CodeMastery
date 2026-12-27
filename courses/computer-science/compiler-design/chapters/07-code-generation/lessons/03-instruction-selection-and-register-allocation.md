---
lesson_id: COMPILER-DESIGN-CH07-L03
title: "Instruction Selection and Register Allocation"
chapter_id: COMPILER-DESIGN-CH07
course_id: COMPILER-DESIGN
status: planned
order: 3
---

# Instruction Selection and Register Allocation

## Lesson Overview

Planned lesson 3 of 4 in Chapter 7 (Code Generation) of Compiler Design. Choose target instructions and allocate a limited register set with spilling.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Choose target instructions and allocate a limited register set with spilling.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- register allocation — define it on first use, in plain language, before using it further.
- instruction selection — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Compiling Statements and Control Flow): why today's topic matters.
2. Introduce register allocation step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners emit code for a simple stack machine, then hand-allocate registers for the same program.
 Demonstrations for this lesson focus on: Choose target instructions and allocate a limited register set with spilling.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can choose target instructions and allocate a limited register set with spilling — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Peephole Optimisation).

## Knowledge Check

- Can you, in your own words and without notes, choose target instructions and allocate a limited register set with spilling?
- Restate register allocation in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can choose target instructions and allocate a limited register set with spilling, and is ready for Peephole Optimisation.

## References

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
