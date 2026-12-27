---
lesson_id: TESTING-AND-QUALITY-ENGINEERING-CH06-L02
title: "Time and Randomness under Test"
chapter_id: TESTING-AND-QUALITY-ENGINEERING-CH06
course_id: TESTING-AND-QUALITY-ENGINEERING
status: planned
order: 2
---

# Time and Randomness under Test

## Lesson Overview

Planned lesson 2 of 4 in Chapter 6 (Testing the Awkward Parts) of Testing & Quality Engineering. Control nondeterminism with clocks, seeds and doubles.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Control nondeterminism with clocks, seeds and doubles.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- edge cases — define it on first use, in plain language, before using it further.
- time and randomness — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Hunting Edge Cases Systematically): why today's topic matters.
2. Introduce edge cases step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners write tests for a rate-limiter with a clock double and an async queue with deterministic waits.
 Demonstrations for this lesson focus on: Control nondeterminism with clocks, seeds and doubles.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can control nondeterminism with clocks, seeds and doubles — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Testing Async Code).

## Knowledge Check

- Can you, in your own words and without notes, control nondeterminism with clocks, seeds and doubles?
- Restate edge cases in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can control nondeterminism with clocks, seeds and doubles, and is ready for Testing Async Code.

## References

- Test Driven Development: By Example, by Kent Beck — the classic on the red-green-refactor loop.
- Unit Testing Principles, Practices and Patterns, by Vladimir Khorikov — for what to test and how.
- xUnit Test Patterns (xunitpatterns.com) — the reference on test doubles and smells.
- The Testing Trophy essays by Kent C. Dodds (kentcdodds.com) — for the integration-heavy strategy debate.
