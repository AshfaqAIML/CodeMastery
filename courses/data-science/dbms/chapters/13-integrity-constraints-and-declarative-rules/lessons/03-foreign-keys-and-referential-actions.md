---
lesson_id: DBMS-CH13-L03
title: "Foreign Keys and Referential Actions"
chapter_id: DBMS-CH13
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 3
---

# Foreign Keys and Referential Actions

## Lesson Overview

Define parent-child relationships and select RESTRICT, CASCADE, SET NULL or SET DEFAULT deliberately.

## Why This Lesson Matters

Define parent-child relationships and select RESTRICT, CASCADE, SET NULL or SET DEFAULT deliberately.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain foreign keys and referential actions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Foreign keys protect relationships between rows
- Referential actions define the response to a parent-key change
- Deferrable constraints can be checked at transaction end

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that foreign keys and referential actions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

Deleting a draft order may cascade to draft lines, while historical invoices should normally restrict or follow an explicit lifecycle policy.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Foreign-key actions control what happens to dependent rows ](../assets/svg/03-foreign-key-referential-actions.svg)

**Figure:** One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Create a parent-child schema and test each referential action in a disposable database.

## Common Mistakes and Misconceptions

- Memorising the name of foreign keys and referential actions without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of foreign keys and referential actions without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain foreign keys and referential actions, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Foreign keys protect relationships between rows
- Referential actions define the response to a parent-key change
- Deferrable constraints can be checked at transaction end

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
