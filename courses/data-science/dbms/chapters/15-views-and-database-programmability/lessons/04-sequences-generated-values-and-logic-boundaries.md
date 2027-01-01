---
lesson_id: DBMS-CH15-L04
title: "Sequences, Generated Values and Logic Boundaries"
chapter_id: DBMS-CH15
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 4
---

# Sequences, Generated Values and Logic Boundaries

## Lesson Overview

Use sequences and generated columns appropriately and decide which rules belong in database logic versus application services.

## Why This Lesson Matters

Use sequences and generated columns appropriately and decide which rules belong in database logic versus application services.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain sequences, generated values and logic boundaries using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Sequences generate concurrent identifiers but are not normally gapless
- Generated columns compute values from other row fields under DBMS rules
- Data invariants belong near the data; external orchestration belongs at a service boundary

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that sequences, generated values and logic boundaries is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

An order_id uses an identity generator, a line_total is derived from quantity and price, and sending an email remains an application workflow.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Database and application layers own different responsibilities ](../assets/svg/04-database-vs-application-logic.svg)

**Figure:** The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Classify ten application rules and implement an identity column plus one generated expression.

## Common Mistakes and Misconceptions

- Memorising the name of sequences, generated values and logic boundaries without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of sequences, generated values and logic boundaries without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain sequences, generated values and logic boundaries, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Sequences generate concurrent identifiers but are not normally gapless
- Generated columns compute values from other row fields under DBMS rules
- Data invariants belong near the data; external orchestration belongs at a service boundary

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
