---
chapter_id: COMPILER-DESIGN-CH08
chapter_number: 8
title: "Optimisation"
course_id: COMPILER-DESIGN
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Optimisation

## Chapter Overview

Teach what compilers actually optimise, why they are conservative, and how data-flow reasoning justifies each change.

## Why This Chapter Matters

This chapter builds directly on Code Generation (Chapter 7). Teach what compilers actually optimise, why they are conservative, and how data-flow reasoning justifies each change. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the goals, costs and safety rules of compiler optimisation.
- Apply local optimisations by hand and count the instructions saved.
- Explain invariant code motion and unrolling with their benefits and risks.
- Explain how a compiler proves a value's properties flow through a CFG.

## Prerequisites

Chapter 7 (Code Generation). Each lesson below states its own starting point.

## Chapter Concepts

1. constant folding and propagation
2. dead code
3. loop transformations
4. data-flow analysis

## Lessons

1. [What Compilers Optimise and Why](./lessons/01-what-compilers-optimise-and-why.md) — status: planned
2. [Constant Folding, Propagation and Dead Code](./lessons/02-constant-folding-propagation-and-dead-code.md) — status: planned
3. [Loop Transformations](./lessons/03-loop-transformations.md) — status: planned
4. [Data-Flow Analysis in Plain Language](./lessons/04-data-flow-analysis-in-plain-language.md) — status: planned

## Practical Activities

Learners apply each optimisation to a sample program by hand and prove behaviour is preserved.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the goals, costs and safety rules of compiler optimisation?
- Can you, in your own words and without notes, apply local optimisations by hand and count the instructions saved?
- Can you, in your own words and without notes, explain invariant code motion and unrolling with their benefits and risks?
- Can you, in your own words and without notes, explain how a compiler proves a value's properties flow through a CFG?

## Key Takeaways

- constant folding and propagation — taught, practised and checked in this chapter.
- dead code — taught, practised and checked in this chapter.
- loop transformations — taught, practised and checked in this chapter.
- data-flow analysis — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
