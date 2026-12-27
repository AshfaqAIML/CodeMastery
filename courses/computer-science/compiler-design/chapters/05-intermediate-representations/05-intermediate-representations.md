---
chapter_id: COMPILER-DESIGN-CH05
chapter_number: 5
title: "Intermediate Representations"
course_id: COMPILER-DESIGN
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Intermediate Representations

## Chapter Overview

Learn why compilers translate to a middle language first, and meet the two IRs that dominate textbooks and real tools.

## Why This Chapter Matters

This chapter builds directly on ASTs and Semantic Analysis (Chapter 4). Learn why compilers translate to a middle language first, and meet the two IRs that dominate textbooks and real tools. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how one IR lets a compiler support many languages and many targets.
- Lower real expressions and control flow into three-address instructions.
- Represent a program as basic blocks and edges, and explain what optimisations see.

## Prerequisites

Chapter 4 (ASTs and Semantic Analysis). Each lesson below states its own starting point.

## Chapter Concepts

1. why an IR
2. three-address code
3. control-flow graphs

## Lessons

1. [Why an Intermediate Language?](./lessons/01-why-an-intermediate-language.md) — status: planned
2. [Three-Address Code](./lessons/02-three-address-code.md) — status: planned
3. [Control-Flow Graphs](./lessons/03-control-flow-graphs.md) — status: planned

## Practical Activities

Learners translate a handful of statements into three-address code and draw their control-flow graphs.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how one IR lets a compiler support many languages and many targets?
- Can you, in your own words and without notes, lower real expressions and control flow into three-address instructions?
- Can you, in your own words and without notes, represent a program as basic blocks and edges, and explain what optimisations see?

## Key Takeaways

- why an IR — taught, practised and checked in this chapter.
- three-address code — taught, practised and checked in this chapter.
- control-flow graphs — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
