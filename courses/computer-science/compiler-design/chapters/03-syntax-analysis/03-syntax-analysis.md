---
chapter_id: COMPILER-DESIGN-CH03
chapter_number: 3
title: "Syntax Analysis"
course_id: COMPILER-DESIGN
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Syntax Analysis

## Chapter Overview

Check that tokens form a legal program and build the parse tree that captures its structure.

## Why This Chapter Matters

This chapter builds directly on Lexical Analysis (Chapter 2). Check that tokens form a legal program and build the parse tree that captures its structure. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Write a context-free grammar and derive a valid sentence from it step by step.
- Draw parse trees for sentences and detect structurally invalid programs.
- Implement a recursive-descent parser one grammar rule at a time.
- Explain shift-reduce parsing and why parser generators favour it.

## Prerequisites

Chapter 2 (Lexical Analysis). Each lesson below states its own starting point.

## Chapter Concepts

1. grammars
2. parse trees
3. recursive descent
4. bottom-up parsing

## Lessons

1. [Grammars: The Rules of a Language](./lessons/01-grammars-the-rules-of-a-language.md) — status: planned
2. [Derivations and Parse Trees](./lessons/02-derivations-and-parse-trees.md) — status: planned
3. [Top-Down Parsing: Recursive Descent](./lessons/03-top-down-parsing-recursive-descent.md) — status: planned
4. [Bottom-Up Parsing, Conceptually](./lessons/04-bottom-up-parsing-conceptually.md) — status: planned

## Practical Activities

Learners write a ten-rule grammar for a mini language, derive parse trees by hand, then implement the parser.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, write a context-free grammar and derive a valid sentence from it step by step?
- Can you, in your own words and without notes, draw parse trees for sentences and detect structurally invalid programs?
- Can you, in your own words and without notes, implement a recursive-descent parser one grammar rule at a time?
- Can you, in your own words and without notes, explain shift-reduce parsing and why parser generators favour it?

## Key Takeaways

- grammars — taught, practised and checked in this chapter.
- parse trees — taught, practised and checked in this chapter.
- recursive descent — taught, practised and checked in this chapter.
- bottom-up parsing — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
