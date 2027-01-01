---
lesson_id: DBMS-CH21-L01
title: "Model a Real Domain"
chapter_id: DBMS-CH21
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 1
---

# Model a Real Domain

## Lesson Overview

Turn a written brief into a domain model, relationship diagram, candidate keys and an initial normalised schema.

## Why This Lesson Matters

Turn a written brief into a domain model, relationship diagram, candidate keys and an initial normalised schema.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain model a real domain using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Requirements reveal entities, events and business rules
- The grain defines what one row represents
- Keys and cardinality express identity and relationship rules

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that model a real domain is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Model a training centre with learners, instructors, course runs, enrolments, payments and certificates; define each table's row meaning.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ A domain brief is translated into entities, relationships and a relational model ](../assets/svg/01-capstone-requirements-to-data-model.svg)

**Figure:** The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Submit a requirements table, ER diagram, proposed relations, key choices and assumptions for stakeholder confirmation.

## Common Mistakes and Misconceptions

- Memorising the name of model a real domain without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of model a real domain without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain model a real domain, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Requirements reveal entities, events and business rules
- The grain defines what one row represents
- Keys and cardinality express identity and relationship rules

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
