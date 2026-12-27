---
lesson_id: TESTING-AND-QUALITY-ENGINEERING-CH06-L03
title: "Testing Async Code"
chapter_id: TESTING-AND-QUALITY-ENGINEERING-CH06
course_id: TESTING-AND-QUALITY-ENGINEERING
status: planned
order: 3
---

# Testing Async Code

## Lesson Overview

Planned lesson 3 of 4 in Chapter 6 (Testing the Awkward Parts) of Testing & Quality Engineering. Test asynchronous flows deterministically and diagnose flaky waits.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Test asynchronous flows deterministically and diagnose flaky waits.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- time and randomness — define it on first use, in plain language, before using it further.
- edge cases — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Time and Randomness under Test): why today's topic matters.
2. Introduce time and randomness step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners write tests for a rate-limiter with a clock double and an async queue with deterministic waits.
 Demonstrations for this lesson focus on: Test asynchronous flows deterministically and diagnose flaky waits.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can test asynchronous flows deterministically and diagnose flaky waits — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Proving the Failure Paths).

## Knowledge Check

- Can you, in your own words and without notes, test asynchronous flows deterministically and diagnose flaky waits?
- Restate time and randomness in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can test asynchronous flows deterministically and diagnose flaky waits, and is ready for Proving the Failure Paths.

## References

- Test Driven Development: By Example, by Kent Beck — the classic on the red-green-refactor loop.
- Unit Testing Principles, Practices and Patterns, by Vladimir Khorikov — for what to test and how.
- xUnit Test Patterns (xunitpatterns.com) — the reference on test doubles and smells.
- The Testing Trophy essays by Kent C. Dodds (kentcdodds.com) — for the integration-heavy strategy debate.
