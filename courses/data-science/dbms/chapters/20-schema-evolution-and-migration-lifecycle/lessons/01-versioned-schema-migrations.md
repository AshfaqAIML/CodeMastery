---
lesson_id: DBMS-CH20-L01
title: "Versioned Schema Migrations"
chapter_id: DBMS-CH20
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 1
---

# Versioned Schema Migrations

## Lesson Overview

Explain why schema changes need ordering, review and repeatability, and build a migration history for a small application.

## Why This Lesson Matters

Explain why schema changes need ordering, review and repeatability, and build a migration history for a small application.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain versioned schema migrations using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A migration records a versioned schema or data change
- A migration history table records applied versions
- Schema drift occurs when actual and expected structures diverge

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that versioned schema migrations is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Add preferred_name to Customer using a migration and confirm a new environment reaches the same schema by applying the full history.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Schema migrations create a recorded sequence of database versions ](../assets/svg/01-versioned-migration-history.svg)

**Figure:** Ordered migration files are applied to a database and a history table records every successful version.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Write two ordered migrations, apply them to clean and populated databases and compare the resulting schema.

## Common Mistakes and Misconceptions

- Memorising the name of versioned schema migrations without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of versioned schema migrations without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain versioned schema migrations, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A migration records a versioned schema or data change
- A migration history table records applied versions
- Schema drift occurs when actual and expected structures diverge

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
