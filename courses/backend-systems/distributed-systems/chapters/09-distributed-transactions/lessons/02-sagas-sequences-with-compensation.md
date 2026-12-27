---
lesson_id: DISTRIBUTED-SYSTEMS-CH09-L02
title: "Sagas: Sequences with Compensation"
chapter_id: DISTRIBUTED-SYSTEMS-CH09
course_id: DISTRIBUTED-SYSTEMS
status: planned
order: 2
---

# Sagas: Sequences with Compensation

## Lesson Overview

Planned lesson 2 of 4 in Chapter 9 (Distributed Transactions) of Distributed Systems. Design multi-step business flows that recover by undoing.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Design multi-step business flows that recover by undoing.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- two-phase commit — define it on first use, in plain language, before using it further.
- sagas and compensation — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Two-Phase Commit and Its Costs): why today's topic matters.
2. Introduce two-phase commit step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.
 Demonstrations for this lesson focus on: Design multi-step business flows that recover by undoing.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can design multi-step business flows that recover by undoing — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Eventual, Application-Level Transactions).

## Knowledge Check

- Can you, in your own words and without notes, design multi-step business flows that recover by undoing?
- Restate two-phase commit in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can design multi-step business flows that recover by undoing, and is ready for Eventual, Application-Level Transactions.

## References

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
