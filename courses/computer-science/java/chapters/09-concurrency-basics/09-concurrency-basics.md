---
chapter_id: JAVA-CH09
chapter_number: 9
title: "Concurrency Basics"
course_id: JAVA
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Concurrency Basics

## Chapter Overview

Introduce running work in parallel safely: threads, the problems they create, and the tools that tame them.

## Why This Chapter Matters

This chapter builds directly on Functional Java (Chapter 8). Introduce running work in parallel safely: threads, the problems they create, and the tools that tame them. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Start threads and explain what runs concurrently and what does not.
- Reproduce a lost-update race and explain exactly why it happens.
- Protect shared state with synchronized blocks and state the cost.
- Manage threads with executor services instead of raw threads.

## Prerequisites

Chapter 8 (Functional Java). Each lesson below states its own starting point.

## Chapter Concepts

1. threads
2. race conditions
3. synchronization
4. executors

## Lessons

1. [Threads: Running Work in Parallel](./lessons/01-threads-running-work-in-parallel.md) — status: planned
2. [Race Conditions, Demonstrated](./lessons/02-race-conditions-demonstrated.md) — status: planned
3. [Synchronization and Safety](./lessons/03-synchronization-and-safety.md) — status: planned
4. [Executors and Task Submission](./lessons/04-executors-and-task-submission.md) — status: planned

## Practical Activities

Learners create a race condition deliberately, prove it with repeated runs, then fix it correctly.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, start threads and explain what runs concurrently and what does not?
- Can you, in your own words and without notes, reproduce a lost-update race and explain exactly why it happens?
- Can you, in your own words and without notes, protect shared state with synchronized blocks and state the cost?
- Can you, in your own words and without notes, manage threads with executor services instead of raw threads?

## Key Takeaways

- threads — taught, practised and checked in this chapter.
- race conditions — taught, practised and checked in this chapter.
- synchronization — taught, practised and checked in this chapter.
- executors — taught, practised and checked in this chapter.

## Further Reading

- The Java Tutorials (docs.oracle.com/javase/tutorial) — Oracle's official beginner material.
- Head First Java — a friendly, visual introduction to the language and its object model.
- Effective Java, 3rd edition, by Joshua Bloch — best practices, read after the basics.
- JUnit 5 official documentation (junit.org) for the testing chapter.
