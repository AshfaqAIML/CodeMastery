---
chapter_id: TESTING-AND-QUALITY-ENGINEERING-CH06
chapter_number: 6
title: "Testing the Awkward Parts"
course_id: TESTING-AND-QUALITY-ENGINEERING
status: planned
difficulty: "intermediate"
order: 6
---

# Chapter 6 — Testing the Awkward Parts

## Chapter Overview

Face the code every beginner fears testing: time, randomness, async flows and error paths.

## Why This Chapter Matters

This chapter builds directly on Beyond Units: Integration and End-to-End (Chapter 5). Face the code every beginner fears testing: time, randomness, async flows and error paths. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Enumerate boundaries, empties and extremes without guessing.
- Control nondeterminism with clocks, seeds and doubles.
- Test asynchronous flows deterministically and diagnose flaky waits.
- Test errors, retries and rollback so failure is designed, not discovered.

## Prerequisites

Chapter 5 (Beyond Units: Integration and End-to-End). Each lesson below states its own starting point.

## Chapter Concepts

1. edge cases
2. time and randomness
3. async testing
4. error paths

## Lessons

1. [Hunting Edge Cases Systematically](./lessons/01-hunting-edge-cases-systematically.md) — status: planned
2. [Time and Randomness under Test](./lessons/02-time-and-randomness-under-test.md) — status: planned
3. [Testing Async Code](./lessons/03-testing-async-code.md) — status: planned
4. [Proving the Failure Paths](./lessons/04-proving-the-failure-paths.md) — status: planned

## Practical Activities

Learners write tests for a rate-limiter with a clock double and an async queue with deterministic waits.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, enumerate boundaries, empties and extremes without guessing?
- Can you, in your own words and without notes, control nondeterminism with clocks, seeds and doubles?
- Can you, in your own words and without notes, test asynchronous flows deterministically and diagnose flaky waits?
- Can you, in your own words and without notes, test errors, retries and rollback so failure is designed, not discovered?

## Key Takeaways

- edge cases — taught, practised and checked in this chapter.
- time and randomness — taught, practised and checked in this chapter.
- async testing — taught, practised and checked in this chapter.
- error paths — taught, practised and checked in this chapter.

## Further Reading

- Test Driven Development: By Example, by Kent Beck — the classic on the red-green-refactor loop.
- Unit Testing Principles, Practices and Patterns, by Vladimir Khorikov — for what to test and how.
- xUnit Test Patterns (xunitpatterns.com) — the reference on test doubles and smells.
- The Testing Trophy essays by Kent C. Dodds (kentcdodds.com) — for the integration-heavy strategy debate.
