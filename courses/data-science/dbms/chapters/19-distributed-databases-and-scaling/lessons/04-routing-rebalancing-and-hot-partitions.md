---
lesson_id: DBMS-CH19-L04
title: "Routing, Rebalancing and Hot Partitions"
chapter_id: DBMS-CH19
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 40
order: 4
---

# Routing, Rebalancing and Hot Partitions

## Lesson Overview

Design shard keys and routing rules, detect hot partitions, and explain the operational steps needed to rebalance data safely.

## Why This Lesson Matters

Design shard keys and routing rules, detect hot partitions, and explain the operational steps needed to rebalance data safely.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain routing, rebalancing and hot partitions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A shard key maps records and requests to nodes
- Hot keys concentrate traffic even when row counts appear balanced
- Rebalancing copies data, catches up writes, verifies placement and changes routing

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Begin with the practical problem that routing, rebalancing and hot partitions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

## Worked Example and Demonstration

A celebrity customer generates many writes; learners evaluate why hashing only by customer_id may still concentrate load.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ Shard routing locates data and rebalancing changes placement safely ](../assets/svg/04-shard-routing-rebalance.svg)

**Figure:** Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Create a shard-key decision record with locality, hot-key risk and a safe rebalance plan.

## Common Mistakes and Misconceptions

- Memorising the name of routing, rebalancing and hot partitions without understanding the condition under which it applies.
- Applying the technique without checking its integrity, concurrency or operational trade-offs.
- Treating a product-specific implementation detail as a rule that every DBMS must follow.

## Knowledge Check and Assessment

- Explain the central rule of routing, rebalancing and hot partitions without looking at the lesson.
- Apply the rule to a changed scenario and show the intermediate reasoning.
- Identify one failure mode and describe how you would test for it.

At least one question must require application to a new scenario and one must test reasoning rather than recall.

## Expected Learning Outcome

The learner can explain routing, rebalancing and hot partitions, apply it to a realistic example, and recognise the main trade-off or failure mode.

## Key Terminology

- A shard key maps records and requests to nodes
- Hot keys concentrate traffic even when row counts appear balanced
- Rebalancing copies data, catches up writes, verifies placement and changes routing

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
