---
chapter_id: COMPILER-DESIGN-CH06
chapter_number: 6
title: "Runtime Environments and Memory"
course_id: COMPILER-DESIGN
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Runtime Environments and Memory

## Chapter Overview

Explain the invisible machinery a compiler assumes: stack frames, the heap, and how names bind to storage at run time.

## Why This Chapter Matters

This chapter builds directly on Intermediate Representations (Chapter 5). Explain the invisible machinery a compiler assumes: stack frames, the heap, and how names bind to storage at run time. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain what a function call pushes onto the stack and what return does.
- Compare stack and heap lifetimes and explain the compiler's role in each.
- Explain reachability and describe mark-sweep at a conceptual level.
- Connect source-level variables to runtime storage across scopes and calls.

## Prerequisites

Chapter 5 (Intermediate Representations). Each lesson below states its own starting point.

## Chapter Concepts

1. stack frames
2. calling conventions
3. heap allocation
4. garbage collection

## Lessons

1. [Stack Frames and Function Calls](./lessons/01-stack-frames-and-function-calls.md) — status: planned
2. [Heap Allocation](./lessons/02-heap-allocation.md) — status: planned
3. [Garbage Collection Basics](./lessons/03-garbage-collection-basics.md) — status: planned
4. [How Names Bind at Runtime](./lessons/04-how-names-bind-at-runtime.md) — status: planned

## Practical Activities

Learners draw the call stack for a recursive program at three points in time and label every frame's contents.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain what a function call pushes onto the stack and what return does?
- Can you, in your own words and without notes, compare stack and heap lifetimes and explain the compiler's role in each?
- Can you, in your own words and without notes, explain reachability and describe mark-sweep at a conceptual level?
- Can you, in your own words and without notes, connect source-level variables to runtime storage across scopes and calls?

## Key Takeaways

- stack frames — taught, practised and checked in this chapter.
- calling conventions — taught, practised and checked in this chapter.
- heap allocation — taught, practised and checked in this chapter.
- garbage collection — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
