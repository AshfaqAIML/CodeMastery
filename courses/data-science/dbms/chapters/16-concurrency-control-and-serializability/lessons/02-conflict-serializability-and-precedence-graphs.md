---
lesson_id: DBMS-CH16-L02
title: "Conflict Serializability and Precedence Graphs"
chapter_id: DBMS-CH16
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Conflict Serializability and Precedence Graphs

## Lesson Overview

Build a precedence graph from conflicting operations and use cycles to decide whether a schedule is conflict-serializable.

## Why This Lesson Matters

Build a precedence graph from conflicting operations and use cycles to decide whether a schedule is conflict-serializable.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain conflict serializability and precedence graphs using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A directed edge Ti → Tj requires Ti to precede Tj
- Acyclic precedence graphs admit a serial order
- A directed cycle proves the schedule is not conflict-serializable

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that conflict serializability and precedence graphs is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A schedule creates T1→T2 on one item and T2→T1 on another; the cycle proves it is not conflict-serializable.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ A precedence graph captures required transaction order ](../assets/svg/02-precedence-graph-cycle.svg)

**Figure:** Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Complete precedence graphs for four schedules and write a serial order for every acyclic graph.

## Common Mistakes and Misconceptions

- Memorising the name of conflict serializability and precedence graphs without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of conflict serializability and precedence graphs without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain conflict serializability and precedence graphs, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A directed edge Ti → Tj requires Ti to precede Tj
- Acyclic precedence graphs admit a serial order
- A directed cycle proves the schedule is not conflict-serializable

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
