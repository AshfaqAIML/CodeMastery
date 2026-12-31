---
lesson_id: DBMS-CH10-L02
title: "Column Stores, Gently"
chapter_id: DBMS-CH10
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 2
---

# Column Stores, Gently

## Lesson Overview

Explain row-oriented and column-oriented layouts, compression, projection and vectorised processing, including write and maintenance trade-offs.

## Why This Lesson Matters

Explain row-oriented and column-oriented layouts, compression, projection and vectorised processing, including write and maintenance trade-offs.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Compare row-oriented and column-oriented physical layouts.
- Explain projection and column compression.
- Describe vectorised processing at a high level.
- Identify workloads where row stores remain useful.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A row store groups values from one record.
- A column store groups values from the same attribute.
- Projection reads only the columns requested by a query.
- Vectorised execution processes batches of values.

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

## Worked Example and Demonstration

A dashboard reads only date, region and sales amount from a wide event table. Compare the data a row store and a column store need to read.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ The same records can be laid out by row or by column ](../assets/svg/02-row-store-vs-column-store.svg)

**Figure:** One panel groups fields record by record; another groups values column by column to illustrate projection and avoided reads.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Use a wide sample table to calculate projection for three queries and explain why point-update workloads may prefer row storage.

## Common Mistakes and Misconceptions

- Memorising a term without understanding its operating conditions.
- Ignoring integrity, concurrency or operational trade-offs.
- Treating one DBMS product's behaviour as a universal rule.

## Knowledge Check and Assessment

- Explain the central rule without looking at the lesson.
- Apply it to a changed scenario and show the reasoning.
- Identify one failure mode and describe how to test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

## Key Terminology

- A row store groups values from one record.
- A column store groups values from the same attribute.
- Projection reads only the columns requested by a query.
- Vectorised execution processes batches of values.

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
