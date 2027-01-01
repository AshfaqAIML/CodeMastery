---
lesson_id: DBMS-CH20-L02
title: "Expand-Migrate-Contract and Backfills"
chapter_id: DBMS-CH20
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Expand-Migrate-Contract and Backfills

## Lesson Overview

Use compatibility-first schema changes so old and new application versions can coexist while data is copied or transformed.

## Why This Lesson Matters

Use compatibility-first schema changes so old and new application versions can coexist while data is copied or transformed.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain expand-migrate-contract and backfills using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Expand adds the new representation without deleting the old one
- Backfills populate new fields in bounded, resumable batches
- Contract removes old fields only after all consumers migrate

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that expand-migrate-contract and backfills is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Replace full_name with given_name and family_name while two application versions are serving traffic.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Expand, migrate and contract separates compatible schema-change stages ](../assets/svg/02-expand-migrate-contract.svg)

**Figure:** The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Write an expand-migrate-contract plan with deployment order, backfill checkpoints, validation queries and drop criteria.

## Common Mistakes and Misconceptions

- Memorising the name of expand-migrate-contract and backfills without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of expand-migrate-contract and backfills without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain expand-migrate-contract and backfills, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Expand adds the new representation without deleting the old one
- Backfills populate new fields in bounded, resumable batches
- Contract removes old fields only after all consumers migrate

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
