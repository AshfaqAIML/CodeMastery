---
lesson_id: DISTRIBUTED-SYSTEMS-CH09-L03
title: "Eventual, Application-Level Transactions"
chapter_id: DISTRIBUTED-SYSTEMS-CH09
course_id: DISTRIBUTED-SYSTEMS
status: planned
order: 3
---

# Eventual, Application-Level Transactions

## Lesson Overview

Planned lesson 3 of 4 in Chapter 9 (Distributed Transactions) of Distributed Systems. Build correct-enough flows from messages and idempotence.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Build correct-enough flows from messages and idempotence.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- sagas and compensation — define it on first use, in plain language, before using it further.
- two-phase commit — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Sagas: Sequences with Compensation): why today's topic matters.
2. Introduce sagas and compensation step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.
 Demonstrations for this lesson focus on: Build correct-enough flows from messages and idempotence.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can build correct-enough flows from messages and idempotence — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (When Not to Distribute).

## Knowledge Check

- Can you, in your own words and without notes, build correct-enough flows from messages and idempotence?
- Restate sagas and compensation in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can build correct-enough flows from messages and idempotence, and is ready for When Not to Distribute.

## References

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
