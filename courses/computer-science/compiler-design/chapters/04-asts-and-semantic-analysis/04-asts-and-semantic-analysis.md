---
chapter_id: COMPILER-DESIGN-CH04
chapter_number: 4
title: "ASTs and Semantic Analysis"
course_id: COMPILER-DESIGN
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — ASTs and Semantic Analysis

## Chapter Overview

Move from 'is it grammatical?' to 'does it make sense?': build an abstract syntax tree, then type-check it.

## Why This Chapter Matters

This chapter builds directly on Syntax Analysis (Chapter 3). Move from 'is it grammatical?' to 'does it make sense?': build an abstract syntax tree, then type-check it. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the difference between a parse tree and an AST and produce the latter.
- Track what every name refers to across nested scopes without getting confused.
- Walk the AST and accept or reject programs with precise type rules.
- Design compiler error messages that locate the mistake and suggest the fix.

## Prerequisites

Chapter 3 (Syntax Analysis). Each lesson below states its own starting point.

## Chapter Concepts

1. AST
2. symbol tables
3. scope
4. type checking
5. error messages

## Lessons

1. [From Parse Tree to AST](./lessons/01-from-parse-tree-to-ast.md) — status: planned
2. [Symbol Tables and Scope](./lessons/02-symbol-tables-and-scope.md) — status: planned
3. [Type Checking](./lessons/03-type-checking.md) — status: planned
4. [Reporting Errors Humans Can Use](./lessons/04-reporting-errors-humans-can-use.md) — status: planned

## Practical Activities

Learners print their ASTs as trees and implement type errors that point to the right source line.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the difference between a parse tree and an AST and produce the latter?
- Can you, in your own words and without notes, track what every name refers to across nested scopes without getting confused?
- Can you, in your own words and without notes, walk the AST and accept or reject programs with precise type rules?
- Can you, in your own words and without notes, design compiler error messages that locate the mistake and suggest the fix?

## Key Takeaways

- AST — taught, practised and checked in this chapter.
- symbol tables — taught, practised and checked in this chapter.
- scope — taught, practised and checked in this chapter.
- type checking — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
