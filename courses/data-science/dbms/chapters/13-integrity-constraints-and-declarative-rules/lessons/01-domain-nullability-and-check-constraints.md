---
lesson_id: DBMS-CH13-L01
title: "Domain, Nullability and Check Constraints"
chapter_id: DBMS-CH13
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 1
---

# Domain, Nullability and Check Constraints

## Lesson Overview

Define valid attribute values using types, NOT NULL, DEFAULT, CHECK and generated expressions.

## Why This Lesson Matters

Define valid attribute values using types, NOT NULL, DEFAULT, CHECK and generated expressions.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain domain, nullability and check constraints using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Types constrain the shape of values
- NOT NULL expresses mandatory presence
- CHECK expresses row predicates; DEFAULT applies when a value is omitted

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that domain, nullability and check constraints is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

An order line requires quantity greater than zero; delivery date may be unknown but cannot precede the order date.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Domain rules reject invalid values at the database boundary ](../assets/svg/01-domain-and-check-constraints.svg)

**Figure:** Incoming values pass through type and nullability checks, then CHECK validation before being stored.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Write a table definition with positive quantity, non-negative amount and controlled status; test boundary values.

## Common Mistakes and Misconceptions

- Memorising the name of domain, nullability and check constraints without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of domain, nullability and check constraints without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain domain, nullability and check constraints, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Types constrain the shape of values
- NOT NULL expresses mandatory presence
- CHECK expresses row predicates; DEFAULT applies when a value is omitted

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
