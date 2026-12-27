---
chapter_id: COMPILER-DESIGN-CH09
chapter_number: 9
title: "Project: A Tiny Interpreter"
course_id: COMPILER-DESIGN
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Project: A Tiny Interpreter

## Chapter Overview

Put phases 1-4 to work: build a complete tree-walking interpreter for the course's small language, end to end.

## Why This Chapter Matters

This chapter builds directly on Optimisation (Chapter 8). Put phases 1-4 to work: build a complete tree-walking interpreter for the course's small language, end to end. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Write the grammar and a reference page for the language the project will run.
- Assemble the front end and validate token streams and ASTs with a test suite.
- Implement evaluation for expressions, statements and function calls.
- Add a new construct end to end, from grammar to evaluation, without breaking old programs.

## Prerequisites

Chapter 8 (Optimisation). Each lesson below states its own starting point.

## Chapter Concepts

1. language design
2. lexer + parser reuse
3. AST evaluation
4. extension planning

## Lessons

1. [Designing a Small Language](./lessons/01-designing-a-small-language.md) — status: planned
2. [Wiring Lexer to Parser](./lessons/02-wiring-lexer-to-parser.md) — status: planned
3. [Walking the AST](./lessons/03-walking-the-ast.md) — status: planned
4. [Extending the Language](./lessons/04-extending-the-language.md) — status: planned

## Practical Activities

Learners build an interpreter that runs real test programs, then extend the language with one new feature.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, write the grammar and a reference page for the language the project will run?
- Can you, in your own words and without notes, assemble the front end and validate token streams and ASTs with a test suite?
- Can you, in your own words and without notes, implement evaluation for expressions, statements and function calls?
- Can you, in your own words and without notes, add a new construct end to end, from grammar to evaluation, without breaking old programs?

## Key Takeaways

- language design — taught, practised and checked in this chapter.
- lexer + parser reuse — taught, practised and checked in this chapter.
- AST evaluation — taught, practised and checked in this chapter.
- extension planning — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
