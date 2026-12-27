---
chapter_id: OBJECT-ORIENTED-PROGRAMMING-CH05
chapter_number: 5
title: "Polymorphism"
course_id: OBJECT-ORIENTED-PROGRAMMING
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Polymorphism

## Chapter Overview

Unlock the payoff of a good hierarchy: one call site, many behaviours, with substitution that never lies.

## Why This Chapter Matters

This chapter builds directly on Inheritance (Chapter 4). Unlock the payoff of a good hierarchy: one call site, many behaviours, with substitution that never lies. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain dispatch: how the right method is chosen at run time.
- State when a subclass may honestly stand in for its parent.
- Route multiple payment types through one interface without type checks.
- Spot downcasts as a design smell and remove them with better abstraction.

## Prerequisites

Chapter 4 (Inheritance). Each lesson below states its own starting point.

## Chapter Concepts

1. dynamic dispatch
2. substitution
3. abstract classes
4. downcasting

## Lessons

1. [One Method Call, Many Behaviours](./lessons/01-one-method-call-many-behaviours.md) — status: planned
2. [Substitutability: The Liskov Idea in Plain Language](./lessons/02-substitutability-the-liskov-idea-in-plain-language.md) — status: planned
3. [Polymorphism in Practice: A Payments Example](./lessons/03-polymorphism-in-practice-a-payments-example.md) — status: planned
4. [Downcasting and Why to Avoid It](./lessons/04-downcasting-and-why-to-avoid-it.md) — status: planned

## Practical Activities

Learners process one list of mixed objects through a single loop, then remove a failing instanceof chain.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain dispatch: how the right method is chosen at run time?
- Can you, in your own words and without notes, state when a subclass may honestly stand in for its parent?
- Can you, in your own words and without notes, route multiple payment types through one interface without type checks?
- Can you, in your own words and without notes, spot downcasts as a design smell and remove them with better abstraction?

## Key Takeaways

- dynamic dispatch — taught, practised and checked in this chapter.
- substitution — taught, practised and checked in this chapter.
- abstract classes — taught, practised and checked in this chapter.
- downcasting — taught, practised and checked in this chapter.

## Further Reading

- Head First Object-Oriented Analysis and Design — beginner-friendly design thinking.
- Refactoring, 2nd edition, by Martin Fowler — for the refactoring chapters.
- Clean Code, by Robert C. Martin — practical design hygiene.
- The language courses in this repository (Java, C++, TypeScript) — where these concepts are applied in specific syntax.
