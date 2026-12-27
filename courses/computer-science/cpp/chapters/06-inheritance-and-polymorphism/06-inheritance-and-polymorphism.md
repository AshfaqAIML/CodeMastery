---
chapter_id: CPP-CH06
chapter_number: 6
title: "Inheritance and Polymorphism"
course_id: CPP
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Inheritance and Polymorphism

## Chapter Overview

Build the object-oriented machinery C++ classes can share: base classes, virtual dispatch and clean hierarchies.

## Why This Chapter Matters

This chapter builds directly on Resource Management and RAII (Chapter 5). Build the object-oriented machinery C++ classes can share: base classes, virtual dispatch and clean hierarchies. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Derive a class from a base and explain what is inherited and what is not.
- Explain virtual dispatch and write overrides with the override keyword.
- Define pure virtual functions and program against an abstract interface.
- Store heterogeneous objects in one container and operate on them via the base interface.
- Diagnose object slicing and name shadowing and state the habits that prevent both.

## Prerequisites

Chapter 5 (Resource Management and RAII). Each lesson below states its own starting point.

## Chapter Concepts

1. inheritance
2. virtual functions
3. abstract classes
4. dynamic dispatch
5. pitfalls

## Lessons

1. [Inheritance Basics](./lessons/01-inheritance-basics.md) — status: planned
2. [Virtual Functions and Overriding](./lessons/02-virtual-functions-and-overriding.md) — status: planned
3. [Abstract Classes and Interfaces](./lessons/03-abstract-classes-and-interfaces.md) — status: planned
4. [Polymorphism in Practice](./lessons/04-polymorphism-in-practice.md) — status: planned
5. [Polymorphism Pitfalls: Slicing and Shadowing](./lessons/05-polymorphism-pitfalls-slicing-and-shadowing.md) — status: planned

## Practical Activities

Learners build a two-level Shape hierarchy, call through base pointers, then break it with slicing and repair it.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, derive a class from a base and explain what is inherited and what is not?
- Can you, in your own words and without notes, explain virtual dispatch and write overrides with the override keyword?
- Can you, in your own words and without notes, define pure virtual functions and program against an abstract interface?
- Can you, in your own words and without notes, store heterogeneous objects in one container and operate on them via the base interface?

## Key Takeaways

- inheritance — taught, practised and checked in this chapter.
- virtual functions — taught, practised and checked in this chapter.
- abstract classes — taught, practised and checked in this chapter.
- dynamic dispatch — taught, practised and checked in this chapter.

## Further Reading

- cppreference.com — the authoritative C++ reference for all standard-library material.
- A Tour of C++, 3rd edition, by Bjarne Stroustrup — a compact overview from the language's creator.
- learncpp.com — a well-maintained, beginner-friendly step-by-step tutorial.
- The C++ Core Guidelines (isocpp.github.io/CppCoreGuidelines) for modern best practice.
