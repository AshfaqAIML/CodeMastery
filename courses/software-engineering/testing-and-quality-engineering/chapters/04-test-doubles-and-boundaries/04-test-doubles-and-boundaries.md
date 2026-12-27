---
chapter_id: TESTING-AND-QUALITY-ENGINEERING-CH04
chapter_number: 4
title: "Test Doubles and Boundaries"
course_id: TESTING-AND-QUALITY-ENGINEERING
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Test Doubles and Boundaries

## Chapter Overview

Replace slow or unreliable dependencies deliberately: the double family and the design boundaries that make code testable.

## Why This Chapter Matters

This chapter builds directly on Test-Driven Development, Honestly (Chapter 3). Replace slow or unreliable dependencies deliberately: the double family and the design boundaries that make code testable. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain isolating the system under test and the costs of doing it.
- Choose the right double and know when you are testing nothing but the mock.
- Inject dependencies so logic can be tested without the world.
- Recognise brittle mock suites and rebalance toward real collaborators.

## Prerequisites

Chapter 3 (Test-Driven Development, Honestly). Each lesson below states its own starting point.

## Chapter Concepts

1. fakes vs stubs vs mocks
2. dependency injection
3. over-mocking dangers

## Lessons

1. [What Test Doubles Are For](./lessons/01-what-test-doubles-are-for.md) — status: planned
2. [Stubs, Fakes and Mocks, Sorted](./lessons/02-stubs-fakes-and-mocks-sorted.md) — status: planned
3. [Boundaries That Make Testing Possible](./lessons/03-boundaries-that-make-testing-possible.md) — status: planned
4. [The Over-Mocking Smell](./lessons/04-the-over-mocking-smell.md) — status: planned

## Practical Activities

Learners break a test suite with an over-mocked refactor, then rebuild it with fakes at an honest boundary.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain isolating the system under test and the costs of doing it?
- Can you, in your own words and without notes, choose the right double and know when you are testing nothing but the mock?
- Can you, in your own words and without notes, inject dependencies so logic can be tested without the world?
- Can you, in your own words and without notes, recognise brittle mock suites and rebalance toward real collaborators?

## Key Takeaways

- fakes vs stubs vs mocks — taught, practised and checked in this chapter.
- dependency injection — taught, practised and checked in this chapter.
- over-mocking dangers — taught, practised and checked in this chapter.

## Further Reading

- Test Driven Development: By Example, by Kent Beck — the classic on the red-green-refactor loop.
- Unit Testing Principles, Practices and Patterns, by Vladimir Khorikov — for what to test and how.
- xUnit Test Patterns (xunitpatterns.com) — the reference on test doubles and smells.
- The Testing Trophy essays by Kent C. Dodds (kentcdodds.com) — for the integration-heavy strategy debate.
