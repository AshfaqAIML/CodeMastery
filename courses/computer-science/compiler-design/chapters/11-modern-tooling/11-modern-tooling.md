---
chapter_id: COMPILER-DESIGN-CH11
chapter_number: 11
title: "Modern Tooling"
course_id: COMPILER-DESIGN
status: planned
difficulty: "intermediate"
order: 11
---

# Chapter 11 — Modern Tooling

## Chapter Overview

Place the hand-built knowledge inside the real ecosystem: parser generators, LLVM-style pipelines and JIT compilation.

## Why This Chapter Matters

This chapter builds directly on Project: A Tiny Compiler (Chapter 10). Place the hand-built knowledge inside the real ecosystem: parser generators, LLVM-style pipelines and JIT compilation. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Use a parser generator on the course grammar and read its conflict reports.
- Explain LLVM's pass pipeline and where the course's phases appear in it.
- Explain JIT compilation and when it beats ahead-of-time compilation.

## Prerequisites

Chapter 10 (Project: A Tiny Compiler). Each lesson below states its own starting point.

## Chapter Concepts

1. parser generators
2. LLVM ecosystem
3. just-in-time compilation

## Lessons

1. [Parser Generators in Practice](./lessons/01-parser-generators-in-practice.md) — status: planned
2. [The LLVM Toolchain](./lessons/02-the-llvm-toolchain.md) — status: planned
3. [Just-In-Time Compilation](./lessons/03-just-in-time-compilation.md) — status: planned

## Practical Activities

Learners regenerate their parser with a parser generator and compare it with their recursive-descent version.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, use a parser generator on the course grammar and read its conflict reports?
- Can you, in your own words and without notes, explain LLVM's pass pipeline and where the course's phases appear in it?
- Can you, in your own words and without notes, explain JIT compilation and when it beats ahead-of-time compilation?

## Key Takeaways

- parser generators — taught, practised and checked in this chapter.
- LLVM ecosystem — taught, practised and checked in this chapter.
- just-in-time compilation — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
