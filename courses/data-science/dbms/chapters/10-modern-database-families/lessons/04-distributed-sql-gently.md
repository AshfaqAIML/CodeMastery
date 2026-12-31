---
lesson_id: DBMS-CH10-L04
title: "Distributed SQL, Gently"
chapter_id: DBMS-CH10
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 40
order: 4
---

# Distributed SQL, Gently

## Lesson Overview

Describe how SQL databases spread data across machines, including partition placement, replication, coordination, latency and failure trade-offs.

## Why This Lesson Matters

Describe how SQL databases spread data across machines, including partition placement, replication, coordination, latency and failure trade-offs.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain how a coordinator routes SQL to partitions.
- Distinguish partitioning, sharding and replication.
- Trace a local and a cross-shard transaction.
- Identify latency, coordination and replica-failure trade-offs.

## Prerequisites

Complete the preceding lesson in this chapter. Review relevant earlier concepts before using them; introduce every technical term in plain language.

## Concepts to Be Explained

- A coordinator routes requests to relevant data partitions.
- Replication maintains copies; partitioning distributes data.
- Cross-partition transactions require coordination.
- Distribution adds network and operational costs.

For every concept, explain what it means, why it matters, how it works, where it is used and what the learner should recognise independently. Distinguish general DBMS principles from product-specific behaviour.

## Step-by-Step Teaching Sequence

1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

## Worked Example and Demonstration

A customer transfer touches accounts on two shards. Trace why coordination is needed and why a local transaction is simpler.

Show the starting state, assumptions, intermediate work and expected output. SQL examples must be complete and runnable.

## Topic-Specific Visual Explanation

![ A distributed SQL query is routed to data partitions and replicas ](../assets/svg/04-distributed-sql-placement.svg)

**Figure:** A coordinator identifies the owning partitions, communicates with replicas and coordinates transaction decisions.

Explain the diagram labels and the mechanism represented; the image supports, not replaces, written teaching.

## Practical Exercise

Draw two-node placement, route three queries and document the effects of one unavailable replica and one cross-shard transfer.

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

- A coordinator routes requests to relevant data partitions.
- Replication maintains copies; partitioning distributes data.
- Cross-partition transactions require coordination.
- Distribution adds network and operational costs.

## References

- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Use The Index, Luke: https://use-the-index-luke.com/ (where relevant).
