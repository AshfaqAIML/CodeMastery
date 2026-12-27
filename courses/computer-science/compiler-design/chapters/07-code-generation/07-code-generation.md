---
chapter_id: COMPILER-DESIGN-CH07
chapter_number: 7
title: "Code Generation"
course_id: COMPILER-DESIGN
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Code Generation

## Chapter Overview

Complete the pipeline: choose target instructions, manage a tiny register set, and emit a running program.

## Why This Chapter Matters

This chapter builds directly on Runtime Environments and Memory (Chapter 6). Complete the pipeline: choose target instructions, manage a tiny register set, and emit a running program. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Emit working stack-machine code for expressions and explain the evaluation order.
- Translate branches and loops into labels and jumps.
- Choose target instructions and allocate a limited register set with spilling.
- Improve generated code with local instruction-pattern rewrites.

## Prerequisites

Chapter 6 (Runtime Environments and Memory). Each lesson below states its own starting point.

## Chapter Concepts

1. instruction selection
2. register allocation
3. stack machines
4. peephole optimisation

## Lessons

1. [A Stack Machine Target](./lessons/01-a-stack-machine-target.md) — status: planned
2. [Compiling Statements and Control Flow](./lessons/02-compiling-statements-and-control-flow.md) — status: planned
3. [Instruction Selection and Register Allocation](./lessons/03-instruction-selection-and-register-allocation.md) — status: planned
4. [Peephole Optimisation](./lessons/04-peephole-optimisation.md) — status: planned

## Practical Activities

Learners emit code for a simple stack machine, then hand-allocate registers for the same program.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, emit working stack-machine code for expressions and explain the evaluation order?
- Can you, in your own words and without notes, translate branches and loops into labels and jumps?
- Can you, in your own words and without notes, choose target instructions and allocate a limited register set with spilling?
- Can you, in your own words and without notes, improve generated code with local instruction-pattern rewrites?

## Key Takeaways

- instruction selection — taught, practised and checked in this chapter.
- register allocation — taught, practised and checked in this chapter.
- stack machines — taught, practised and checked in this chapter.
- peephole optimisation — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
