---
lesson_id: DISTRIBUTED-SYSTEMS-CH05-L03
title: "Multi-Leader and Leaderless"
chapter_id: DISTRIBUTED-SYSTEMS-CH05
course_id: DISTRIBUTED-SYSTEMS
status: planned
order: 3
---

# Multi-Leader and Leaderless

## Lesson Overview

Planned lesson 3 of 4 in Chapter 5 (Replication) of Distributed Systems. Compare the alternatives and their write-conflict costs.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Compare the alternatives and their write-conflict costs.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- leader-based replication — define it on first use, in plain language, before using it further.
- why replicate — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Leader-Based Replication): why today's topic matters.
2. Introduce leader-based replication step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners simulate replication lag between a primary and two replicas and observe stale reads, then fix the policy.
 Demonstrations for this lesson focus on: Compare the alternatives and their write-conflict costs.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can compare the alternatives and their write-conflict costs — then repeat it once from scratch, without help. Completing it prepares the learner for the next lesson (Reading from Replicas Consistently).

## Knowledge Check

- Can you, in your own words and without notes, compare the alternatives and their write-conflict costs?
- Restate leader-based replication in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can compare the alternatives and their write-conflict costs, and is ready for Reading from Replicas Consistently.

## References

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
