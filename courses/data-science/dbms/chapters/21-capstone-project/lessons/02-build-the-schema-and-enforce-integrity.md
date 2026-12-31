---
lesson_id: DBMS-CH21-L02
title: "Build the Schema and Enforce Integrity"
chapter_id: DBMS-CH21
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Build the Schema and Enforce Integrity

## Lesson Overview

Implement the approved schema using versioned DDL, keys, constraints and an initial migration.

## Why This Lesson Matters

Implement the approved schema using versioned DDL, keys, constraints and an initial migration.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain build the schema and enforce integrity using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- DDL creates database objects and rules
- Constraints encode business invariants at the data boundary
- Migration ordering respects dependencies

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that build the schema and enforce integrity is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Implement Learner, Course, CourseRun and Enrolment with keys, fee and status constraints, creating objects in dependency order.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ The implementation turns a logical model into enforced database rules ](../assets/svg/02-capstone-schema-integrity.svg)

**Figure:** The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Commit schema and migration files; provide one successful insert and one rejected insert for every important invariant.

## Common Mistakes and Misconceptions

- Memorising the name of build the schema and enforce integrity without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of build the schema and enforce integrity without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain build the schema and enforce integrity, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- DDL creates database objects and rules
- Constraints encode business invariants at the data boundary
- Migration ordering respects dependencies

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
