---
lesson_id: DISTRIBUTED-SYSTEMS-CH02-L03
title: "Timeouts and Retries"
chapter_id: DISTRIBUTED-SYSTEMS-CH02
course_id: DISTRIBUTED-SYSTEMS
status: planned
order: 3
---

# Timeouts and Retries

## Lesson Overview

Planned lesson 3 of 4 in Chapter 2 (Communication between Machines) of Distributed Systems. Decide how long to wait and what to do when the answer never comes.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Decide how long to wait and what to do when the answer never comes.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- request-reply patterns — define it on first use, in plain language, before using it further.
- messages — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Request-Reply and Its Variants): why today's topic matters.
2. Introduce request-reply patterns step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners build a two-process message exchange, then kill the responder mid-flight and handle it correctly.
 Demonstrations for this lesson focus on: Decide how long to wait and what to do when the answer never comes.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can decide how long to wait and what to do when the answer never comes — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Idempotence: Surviving Duplicates).

## Knowledge Check

- Can you, in your own words and without notes, decide how long to wait and what to do when the answer never comes?
- Restate request-reply patterns in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can decide how long to wait and what to do when the answer never comes, and is ready for Idempotence: Surviving Duplicates.

## References

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
