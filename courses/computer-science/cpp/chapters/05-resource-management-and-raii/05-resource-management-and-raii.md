---
chapter_id: CPP-CH05
chapter_number: 5
title: "Resource Management and RAII"
course_id: CPP
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Resource Management and RAII

## Chapter Overview

Learn the idea that makes modern C++ safe: tie every resource to an object's lifetime, then automate the cleanup.

## Why This Chapter Matters

This chapter builds directly on Classes and Objects (Chapter 4). Learn the idea that makes modern C++ safe: tie every resource to an object's lifetime, then automate the cleanup. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Demonstrate the classic leak and double-free bugs raw pointers invite.
- Explain the RAII pattern and why it makes cleanup unconditional.
- Own heap memory with smart pointers and choose between unique and shared ownership.
- Define correct copy and move behaviour and explain the Rule of Five.

## Prerequisites

Chapter 4 (Classes and Objects). Each lesson below states its own starting point.

## Chapter Concepts

1. manual new/delete dangers
2. RAII
3. smart pointers
4. copy and move semantics

## Lessons

1. [The Problem new and delete Create](./lessons/01-the-problem-new-and-delete-create.md) — status: planned
2. [RAII: Resource Acquisition Is Initialization](./lessons/02-raii-resource-acquisition-is-initialization.md) — status: planned
3. [Smart Pointers: unique_ptr and shared_ptr](./lessons/03-smart-pointers-unique-ptr-and-shared-ptr.md) — status: planned
4. [Copy, Move and the Rule of Five](./lessons/04-copy-move-and-the-rule-of-five.md) — status: planned

## Practical Activities

Learners leak memory in a deliberately bad version, prove it, then fix it with unique_ptr and run the before/after comparison.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, demonstrate the classic leak and double-free bugs raw pointers invite?
- Can you, in your own words and without notes, explain the RAII pattern and why it makes cleanup unconditional?
- Can you, in your own words and without notes, own heap memory with smart pointers and choose between unique and shared ownership?
- Can you, in your own words and without notes, define correct copy and move behaviour and explain the Rule of Five?

## Key Takeaways

- manual new/delete dangers — taught, practised and checked in this chapter.
- RAII — taught, practised and checked in this chapter.
- smart pointers — taught, practised and checked in this chapter.
- copy and move semantics — taught, practised and checked in this chapter.

## Further Reading

- cppreference.com — the authoritative C++ reference for all standard-library material.
- A Tour of C++, 3rd edition, by Bjarne Stroustrup — a compact overview from the language's creator.
- learncpp.com — a well-maintained, beginner-friendly step-by-step tutorial.
- The C++ Core Guidelines (isocpp.github.io/CppCoreGuidelines) for modern best practice.
