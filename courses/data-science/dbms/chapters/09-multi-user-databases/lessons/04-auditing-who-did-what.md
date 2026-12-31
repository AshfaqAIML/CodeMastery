---
lesson_id: DBMS-CH09-L04
title: "Auditing: Who Did What"
chapter_id: DBMS-CH09
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 4
---

# Auditing: Who Did What

## Lesson Overview

Choose database and application audit events, protect logs from tampering, and retain only the information needed for accountability.

## Why This Lesson Matters

Choose database and application audit events, protect logs from tampering, and retain only the information needed for accountability.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Distinguish diagnostic logging from an audit record.
- Select fields that establish actor, action, object, time and result.
- Compare application events with database logging and audit extensions.
- Define redaction, access and retention controls.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- An audit event records actor, object, action, time and result.
- Diagnostic logs and audit records have different purposes.
- Correlation identifiers link database activity to application requests.
- Redaction, access control and retention protect audit evidence.

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

## Worked Example and Demonstration

A finance application records who exported a report, when it happened and whether it succeeded without copying report contents into the log.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Audit events move from capture to protected review ](../assets/svg/04-audit-event-lifecycle.svg)

**Figure:** A meaningful action creates a structured event that is redacted, correlated, protected, reviewed and disposed of under a retention policy.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Design an audit-event schema for an order system. Provide five example events, a redaction policy and retention and access rules.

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

- An audit event records actor, object, action, time and result.
- Diagnostic logs and audit records have different purposes.
- Correlation identifiers link database activity to application requests.
- Redaction, access control and retention protect audit evidence.

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
