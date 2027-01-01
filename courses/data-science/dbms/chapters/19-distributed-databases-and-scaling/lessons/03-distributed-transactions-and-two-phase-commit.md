---
lesson_id: DBMS-CH19-L03
title: "Distributed Transactions and Two-Phase Commit"
chapter_id: DBMS-CH19
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 3
---

# Distributed Transactions and Two-Phase Commit

## Lesson Overview

Trace a transaction that touches multiple participants and explain prepare, commit, coordinator failure and operational cost.

## Why This Lesson Matters

Trace a transaction that touches multiple participants and explain prepare, commit, coordinator failure and operational cost.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain distributed transactions and two-phase commit using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Participants vote during prepare
- The coordinator persists one commit or abort decision
- Prepared transactions can retain locks while waiting for a final decision

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that distributed transactions and two-phase commit is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A transfer debits an account on shard A and credits an account on shard B; trace what happens if one shard votes no or the coordinator fails.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Two-phase commit coordinates a prepare vote followed by a final decision ](../assets/svg/03-two-phase-commit-sequence.svg)

**Figure:** The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Draw the two-phase commit message sequence for three participants and label failure and recovery points.

## Common Mistakes and Misconceptions

- Memorising the name of distributed transactions and two-phase commit without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of distributed transactions and two-phase commit without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain distributed transactions and two-phase commit, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Participants vote during prepare
- The coordinator persists one commit or abort decision
- Prepared transactions can retain locks while waiting for a final decision

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
