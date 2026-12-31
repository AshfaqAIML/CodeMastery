---
lesson_id: DBMS-CH09-L02
title: "Least Privilege in Practice"
chapter_id: DBMS-CH09
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 2
---

# Least Privilege in Practice

## Lesson Overview

Restrict table, column and operation access to the minimum needed, then prove the policy with explicit allow-and-deny tests.

## Why This Lesson Matters

Restrict table, column and operation access to the minimum needed, then prove the policy with explicit allow-and-deny tests.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Distinguish schema USAGE from table privileges.
- Grant only the table, column and operation privileges needed for a job.
- Verify effective access using both successful and failing statements.
- Explain how membership, REVOKE and default privileges affect access.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- USAGE allows a role to resolve objects in a schema but does not grant SELECT on a table.
- Column privileges can limit which fields a role can read or update.
- Default privileges apply to future objects created by a specified owner.
- Permission tests should prove both what succeeds and what must fail.

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

## Worked Example and Demonstration

A support role may read order number, status and customer display name and update a support note, but must not read payment tokens or change invoice totals.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Least-privilege permission matrix ](../assets/svg/02-least-privilege-permission-matrix.svg)

**Figure:** A role-to-action matrix distinguishes permitted support and reporting operations from prohibited access to payment data and schema changes.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Implement support and reporting roles in PostgreSQL. Submit the grants, a permission matrix and successful and failing test statements.

## Common Mistakes and Misconceptions

- Memorising a term without understanding its operating conditions.
- Ignoring integrity, concurrency or operational trade-offs.
- Treating one DBMS product's behaviour as a universal rule.

## Knowledge Check and Assessment

- Which separate privileges are needed to read a table inside a schema?
- Show one operation that succeeds for support and one that must fail.
- How do default privileges affect a table created later?

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

## Key Terminology

- USAGE allows a role to resolve objects in a schema but does not grant SELECT on a table.
- Column privileges can limit which fields a role can read or update.
- Default privileges apply to future objects created by a specified owner.
- Permission tests should prove both what succeeds and what must fail.

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
