---
chapter_id: COMPILER-DESIGN-CH10
chapter_number: 10
title: "Project: A Tiny Compiler"
course_id: COMPILER-DESIGN
status: planned
difficulty: "intermediate"
order: 10
---

# Chapter 10 — Project: A Tiny Compiler

## Chapter Overview

Go one step further than interpretation: compile the small language to stack-machine code and run it on a written VM.

## Why This Chapter Matters

This chapter builds directly on Project: A Tiny Interpreter (Chapter 9). Go one step further than interpretation: compile the small language to stack-machine code and run it on a written VM. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Emit stack-machine code for the whole small language.
- Write the bytecode interpreter that executes the emitted programs.
- Add two safe optimisations and measure the instruction-count reduction.
- Build a differential test harness that compares interpreter and compiler outputs.

## Prerequisites

Chapter 9 (Project: A Tiny Interpreter). Each lesson below states its own starting point.

## Chapter Concepts

1. back-end assembly
2. code emission
3. testing a compiler
4. small virtual machines

## Lessons

1. [Compiling to a Stack Machine](./lessons/01-compiling-to-a-stack-machine.md) — status: planned
2. [A Small Virtual Machine](./lessons/02-a-small-virtual-machine.md) — status: planned
3. [A Little Optimiser](./lessons/03-a-little-optimiser.md) — status: planned
4. [Testing a Compiler](./lessons/04-testing-a-compiler.md) — status: planned

## Practical Activities

Learners compile every test program from the interpreter chapter and diff the outputs — they must agree exactly.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, emit stack-machine code for the whole small language?
- Can you, in your own words and without notes, write the bytecode interpreter that executes the emitted programs?
- Can you, in your own words and without notes, add two safe optimisations and measure the instruction-count reduction?
- Can you, in your own words and without notes, build a differential test harness that compares interpreter and compiler outputs?

## Key Takeaways

- back-end assembly — taught, practised and checked in this chapter.
- code emission — taught, practised and checked in this chapter.
- testing a compiler — taught, practised and checked in this chapter.
- small virtual machines — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
