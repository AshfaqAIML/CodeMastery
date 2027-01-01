---
lesson_id: DBMS-CH16-L03
title: "Predicate Conflicts and Serializable Snapshot Isolation"
chapter_id: DBMS-CH16
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 3
---

# Predicate Conflicts and Serializable Snapshot Isolation

## Lesson Overview

Explain why row-level locks may not protect range-based business rules and how serializable systems detect dangerous dependency patterns.

## Why This Lesson Matters

Explain why row-level locks may not protect range-based business rules and how serializable systems detect dangerous dependency patterns.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain predicate conflicts and serializable snapshot isolation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A predicate describes a set of rows, including rows not yet present
- A phantom enters a previously evaluated predicate result
- Serializable Snapshot Isolation tracks dangerous dependencies and may abort a transaction

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that predicate conflicts and serializable snapshot isolation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Two doctors each see no appointment in a time slot and then both insert one; explain why locking only returned rows is insufficient.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Predicate conflicts can occur even when two transactions find no matching row ](../assets/svg/03-predicate-conflict-and-ssi.svg)

**Figure:** Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Reproduce a write-skew or overlapping-booking scenario under a practice DBMS and document a serializable retry.

## Common Mistakes and Misconceptions

- Memorising the name of predicate conflicts and serializable snapshot isolation without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of predicate conflicts and serializable snapshot isolation without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain predicate conflicts and serializable snapshot isolation, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A predicate describes a set of rows, including rows not yet present
- A phantom enters a previously evaluated predicate result
- Serializable Snapshot Isolation tracks dangerous dependencies and may abort a transaction

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
