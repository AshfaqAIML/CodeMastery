---
chapter_id: COMPILER-DESIGN-CH02
chapter_number: 2
title: "Lexical Analysis"
course_id: COMPILER-DESIGN
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Lexical Analysis

## Chapter Overview

Turn raw characters into meaningful words: tokens, and build a real lexer for the course's example language.

## Why This Chapter Matters

This chapter builds directly on What Compilers Do (Chapter 1). Turn raw characters into meaningful words: tokens, and build a real lexer for the course's example language. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Classify characters into token types and hand-tokenise a real program.
- Express token shapes with regular expressions and translate them into scanning logic.
- Write a complete lexer for a small language, including numbers, strings and comments.
- Generate a lexer with Flex and compare its behaviour with the hand-written one.

## Prerequisites

Chapter 1 (What Compilers Do). Each lesson below states its own starting point.

## Chapter Concepts

1. tokens
2. regular expressions
3. scanning loop
4. keywords vs identifiers

## Lessons

1. [Tokens: The Words of a Language](./lessons/01-tokens-the-words-of-a-language.md) — status: planned
2. [Regular Expressions for Lexers](./lessons/02-regular-expressions-for-lexers.md) — status: planned
3. [Building a Lexer by Hand](./lessons/03-building-a-lexer-by-hand.md) — status: planned
4. [Automatic Lexers with Flex](./lessons/04-automatic-lexers-with-flex.md) — status: planned

## Practical Activities

Learners hand-tokenise ten sample programs, then write a lexer that produces identical token streams.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, classify characters into token types and hand-tokenise a real program?
- Can you, in your own words and without notes, express token shapes with regular expressions and translate them into scanning logic?
- Can you, in your own words and without notes, write a complete lexer for a small language, including numbers, strings and comments?
- Can you, in your own words and without notes, generate a lexer with Flex and compare its behaviour with the hand-written one?

## Key Takeaways

- tokens — taught, practised and checked in this chapter.
- regular expressions — taught, practised and checked in this chapter.
- scanning loop — taught, practised and checked in this chapter.
- keywords vs identifiers — taught, practised and checked in this chapter.

## Further Reading

- Crafting Interpreters, by Robert Nystrom (craftinginterpreters.com) — free online, hands-on and beginner-friendly.
- Compilers: Principles, Techniques and Tools (Aho, Ullman et al.) — the classic 'Dragon Book' reference.
- Engineering a Compiler (Cooper and Torczon) — practical intermediate coverage.
- LLVM documentation (llvm.org/docs) for the modern toolchain chapters.
