---
lesson_id: DISTRIBUTED-SYSTEMS-CH09-L04
title: "When Not to Distribute"
chapter_id: DISTRIBUTED-SYSTEMS-CH09
course_id: DISTRIBUTED-SYSTEMS
status: planned
order: 4
---

# When Not to Distribute

## Lesson Overview

Planned lesson 4 of 4 in Chapter 9 (Distributed Transactions) of Distributed Systems. Apply the strongest pattern: keep it in one transactional place.

## Learning Objectives

By the end of this lesson, learners should be able to:
- Apply the strongest pattern: keep it in one transactional place.
- Connect this lesson's topic to what came before, in simple, everyday language.

## Concepts to Be Explained

- eventual transactions — define it on first use, in plain language, before using it further.
- two-phase commit — define it on first use, in plain language, before using it further.
- sagas and compensation — define it on first use, in plain language, before using it further.
- Every technical term introduced in this lesson must be explained with an everyday analogy before it is used.

## Teaching Sequence

1. Open by connecting to the previous lesson (Eventual, Application-Level Transactions): why today's topic matters.
2. Introduce eventual transactions step by step with a concrete, everyday analogy.
3. Work through a complete worked example, one small step at a time.
4. Show a second example that varies the conditions so the learner sees the idea, not just the instance.
5. Practise: the learner completes the exercise below before reading any answer guidance.
6. Close with the knowledge check and the expected outcome.

## Examples and Demonstrations

Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.
 Demonstrations for this lesson focus on: Apply the strongest pattern: keep it in one transactional place.
 Where a diagram would materially help (flow, structure or process), create an original SVG next to this file and embed it with descriptive alt text.

## Practical Exercise

Work through a small, realistic example until you can apply the strongest pattern: keep it in one transactional place — then repeat it once from scratch, without help.

## Knowledge Check

- Can you, in your own words and without notes, apply the strongest pattern: keep it in one transactional place?
- Restate eventual transactions in one sentence a total beginner would understand.

## Expected Learning Outcome

After this lesson the learner can apply the strongest pattern: keep it in one transactional place, and is ready for the chapter's knowledge check and the next chapter.

## References

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
