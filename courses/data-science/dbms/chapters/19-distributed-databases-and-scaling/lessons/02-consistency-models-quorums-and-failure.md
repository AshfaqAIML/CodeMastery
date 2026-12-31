---
lesson_id: DBMS-CH19-L02
title: "Consistency Models, Quorums and Failure"
chapter_id: DBMS-CH19
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Consistency Models, Quorums and Failure

## Lesson Overview

Explain strong and eventual consistency and use a quorum example to reason about read and write acknowledgement during node failure.

## Why This Lesson Matters

Explain strong and eventual consistency and use a quorum example to reason about read and write acknowledgement during node failure.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain consistency models, quorums and failure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Consistency models define when changes become visible
- A quorum requires a subset of replicas to acknowledge an operation
- A network partition separates nodes that cannot coordinate normally

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that consistency models, quorums and failure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A profile update reaches two of three replicas while one node is unreachable; compare quorum and stale reads.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Quorum rules determine which replica acknowledgements are sufficient ](../assets/svg/02-replica-quorum-consistency.svg)

**Figure:** Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Calculate majority quorums for three and five nodes and explain behaviour under two network partitions.

## Common Mistakes and Misconceptions

- Memorising the name of consistency models, quorums and failure without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of consistency models, quorums and failure without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain consistency models, quorums and failure, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Consistency models define when changes become visible
- A quorum requires a subset of replicas to acknowledge an operation
- A network partition separates nodes that cannot coordinate normally

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
