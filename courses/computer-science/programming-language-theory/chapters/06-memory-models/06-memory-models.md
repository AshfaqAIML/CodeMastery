---
chapter_id: PROGRAMMING-LANGUAGE-THEORY-CH06
chapter_number: 6
title: "Memory Models"
course_id: PROGRAMMING-LANGUAGE-THEORY
status: planned
difficulty: "intermediate"
order: 6
---

# Chapter 6 — Memory Models

## Chapter Overview

Explain the invisible machine behind every variable: stacks, heaps, and the three cleanup philosophies.

## Why This Chapter Matters

This chapter builds directly on Control and Data Abstraction (Chapter 5). Explain the invisible machine behind every variable: stacks, heaps, and the three cleanup philosophies. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain stack frames and why local variables vanish on return.
- Explain heap allocation and the lifetime decisions it forces.
- Explain reachability and compare tracing versus reference counting.
- Explain the ownership idea that lets a language free memory deterministically.

## Prerequisites

Chapter 5 (Control and Data Abstraction). Each lesson below states its own starting point.

## Chapter Concepts

1. stack
2. heap
3. garbage collection
4. ownership

## Lessons

1. [The Stack: Function Memory](./lessons/01-the-stack-function-memory.md) — status: planned
2. [The Heap: Long-Lived Data](./lessons/02-the-heap-long-lived-data.md) — status: planned
3. [Garbage Collection Strategies](./lessons/03-garbage-collection-strategies.md) — status: planned
4. [Ownership: A Modern Alternative](./lessons/04-ownership-a-modern-alternative.md) — status: planned

## Practical Activities

Learners trace memory for a program with recursion and one growing list, labelling every allocation and free.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain stack frames and why local variables vanish on return?
- Can you, in your own words and without notes, explain heap allocation and the lifetime decisions it forces?
- Can you, in your own words and without notes, explain reachability and compare tracing versus reference counting?
- Can you, in your own words and without notes, explain the ownership idea that lets a language free memory deterministically?

## Key Takeaways

- stack — taught, practised and checked in this chapter.
- heap — taught, practised and checked in this chapter.
- garbage collection — taught, practised and checked in this chapter.
- ownership — taught, practised and checked in this chapter.

## Further Reading

- Concepts, Techniques and Models of Computer Programming (Van Roy and Haridi) — the deep-dive companion.
- Programming Language Pragmatics, by Michael Scott — practical theory in readable form.
- Crafting Interpreters (craftinginterpreters.com) — for the operational-semantics and interpreter material.
- Robert Harper's Practical Foundations for Programming Languages — for reference depth.
