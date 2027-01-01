---
chapter_id: SYSTEM-DESIGN-CH08
chapter_number: 8
title: "Database Scaling, Replication and Partitioning"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 240
order: 8
---

# Chapter 8 — Database Scaling, Replication and Partitioning

## Chapter Overview

Study vertical capacity, replicas, lag, partitioning, sharding, hot partitions and data placement.

## Why This Chapter Matters

Database scale changes consistency and operations, not just performance.

## Course Connection and Prerequisites

Builds on Chapter 7. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Choose query optimisation or scaling strategy.
- Explain replication and freshness.
- Design shard keys and identify skew.
- Plan rebalancing.

## Lesson Index and Concept Coverage

### Lesson 1 — A Database Bottleneck and the Scaling Decision Tree

Use measurements to choose an intervention before adding replicas or shards.

**Concepts:** vertical scaling and limits; query/index optimisation; connection/write contention; headroom and bottleneck isolation.

**Worked example:** Compare index improvement with a read replica for slow read-heavy DB.

**Practical activity:** Create a decision tree for slow order APIs.

**Misconceptions to address:** Shard first for every performance problem.; Ignore recovery/operations.

### Lesson 2 — Primary/Replica Replication and Read Consistency

Explain change propagation and how lag affects user-visible behavior.

**Concepts:** primary and replica roles; replication log; sync versus async replication; lag and session consistency.

**Worked example:** User updates profile and immediately reads from lagging replica.

**Practical activity:** Design routing for profile, analytics and checkout confirmation.

**Misconceptions to address:** Assume replicas current.; Read critical values from replicas without policy.

### Lesson 3 — Partitioning and Sharding Strategies

Distribute records by workload-aligned key while understanding locality, skew and cross-shard work.

**Concepts:** range/hash/list partitioning; shard key and shard map; hot partition and skew; cross-shard query and transaction.

**Worked example:** Partition events by time and tenant records by tenant ID.

**Practical activity:** Select key for multi-tenant documents and analyse whale tenant.

**Misconceptions to address:** Use low-cardinality keys.; Assume hash eliminates hotspots.

### Lesson 4 — Resharding, Hot Keys and Operational Data Placement

Handle an unbalanced partition scheme and geographic expansion.

**Concepts:** consistent hashing and virtual nodes; resharding and migration; hot-key mitigation; data locality and residency.

**Worked example:** Viral product key overloads one shard despite balanced users.

**Practical activity:** Write staged resharding plan and hot-tenant mitigation.

**Misconceptions to address:** Move all records at once.; Ignore residency.

## Practical Project

Design a tenant-heavy SaaS scale-out plan.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| A Database Bottleneck and the Scaling Decision Tree | 1 | [01-a-database-bottleneck-and-the-scaling-decision-tree.svg](./assets/svg/01-a-database-bottleneck-and-the-scaling-decision-tree.svg) | Decision tree prioritising measurement and local optimisation before topology complexity. |
| Primary/Replica Replication and Read Consistency | 2 | [02-primary-replica-replication-and-read-consistency.svg](./assets/svg/02-primary-replica-replication-and-read-consistency.svg) | Replication sequence from primary commit to replica apply and freshness-aware read. |
| Partitioning and Sharding Strategies | 3 | [03-partitioning-and-sharding-strategies.svg](./assets/svg/03-partitioning-and-sharding-strategies.svg) | Dataset mapped by partition key into independent shards. |
| Resharding, Hot Keys and Operational Data Placement | 4 | [04-resharding-hot-keys-and-operational-data-placement.svg](./assets/svg/04-resharding-hot-keys-and-operational-data-placement.svg) | Resharding sequence from detection through verification and cutover. |

## Production Status

All four learner-facing manuscripts have been drafted and each embeds its matching dedicated SVG. Draft word counts are 2,101, 2,098, 1,970 and 2,179 respectively (8,348 words total). The lessons and chapter remain `in-progress`, with `published: false`. Subject-matter review, full XML parsing and rendered visual inspection, repository validation and website preview integration remain outstanding.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `in-progress` while review and validation remain; move to `review` only when the full chapter is ready for independent technical review, and use `published` only after website verification.
