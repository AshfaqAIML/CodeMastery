---
lesson_id: DBMS-CH18-L02
title: "Monitoring Sessions, Locks and Workload"
chapter_id: DBMS-CH18
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 2
---

# Monitoring Sessions, Locks and Workload

## Lesson Overview

Use activity, wait-event and statistics views to identify busy queries, blocked sessions and connection pressure.

## Why This Lesson Matters

Use activity, wait-event and statistics views to identify busy queries, blocked sessions and connection pressure.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain monitoring sessions, locks and workload using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- Activity views show current backend and statement state
- Wait events identify resources a session is waiting for
- Aggregated statistics provide evidence about workload behaviour

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that monitoring sessions, locks and workload is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A report waits behind an update left in an open transaction; learners identify the blocking session rather than tuning the waiting query.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Monitoring connects sessions, waits, query statistics and storage health ](../assets/svg/02-database-observability-map.svg)

**Figure:** The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Capture a monitoring snapshot during a test workload and diagnose one active query, one wait and one lock dependency.

## Common Mistakes and Misconceptions

- Memorising the name of monitoring sessions, locks and workload without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of monitoring sessions, locks and workload without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain monitoring sessions, locks and workload, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- Activity views show current backend and statement state
- Wait events identify resources a session is waiting for
- Aggregated statistics provide evidence about workload behaviour

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
