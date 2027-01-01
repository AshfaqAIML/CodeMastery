---
lesson_id: DBMS-CH15-L03
title: "Functions, Procedures and Triggers"
chapter_id: DBMS-CH15
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 3
---

# Functions, Procedures and Triggers

## Lesson Overview

Compare database functions, procedures and triggers and trace when each runs relative to a statement or transaction.

## Why This Lesson Matters

Compare database functions, procedures and triggers and trace when each runs relative to a statement or transaction.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain functions, procedures and triggers using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Functions return values or rows when called
- Procedures execute a sequence of operations
- Triggers run automatically on configured table events as part of statement processing

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that functions, procedures and triggers is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A trigger records a status-change audit event, while a function returns a calculated order total to its caller.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Explicit routine calls differ from event-driven trigger execution ](../assets/svg/03-functions-procedures-triggers.svg)

**Figure:** A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Create one function and one small trigger in a practice schema; test success, failure, rollback and repeat invocation.

## Common Mistakes and Misconceptions

- Memorising the name of functions, procedures and triggers without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of functions, procedures and triggers without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain functions, procedures and triggers, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Functions return values or rows when called
- Procedures execute a sequence of operations
- Triggers run automatically on configured table events as part of statement processing

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
