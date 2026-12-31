---
chapter_id: DBMS-CH19
chapter_number: 19
title: "Distributed Databases and Scaling"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 300
order: 19
---

# Chapter 19 — Distributed Databases and Scaling

## Chapter Overview

Build a practical mental model of distributed storage and coordination, separating partitioning, replication, consistency and distributed transactions.

## Why This Chapter Matters

Build a practical mental model of distributed storage and coordination, separating partitioning, replication, consistency and distributed transactions. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

300 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Distinguish table partitioning, sharding and replication.
- Explain consistency, availability and partition tolerance in failure scenarios.
- Describe quorum and consensus as coordination tools.
- Trace a distributed transaction and identify cross-shard coordination cost.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. partitioning, sharding and replication
2. consistency and quorum
3. distributed transactions and two-phase commit
4. routing, rebalancing and hot partitions

## Lesson Architecture

### Lesson 19.1 — Partitioning, Sharding and Replication

**Summary:** Compare how data is divided, placed and copied, and select the mechanism that addresses a scaling or availability problem.

**Objectives:**
- Explain partitioning, sharding and replication using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Partitioning divides a logical dataset into pieces
- Sharding places partitions on separate nodes
- Replication maintains additional copies of data

**Teaching sequence:**
1. Begin with the practical problem that partitioning, sharding and replication is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A retailer partitions orders by month for maintenance and distributes customer ranges across nodes to spread writes.

**Practical exercise:** Draw a placement plan for a large order table and state which problem partitioning, sharding and replication each address.

**Common mistakes:** Memorising the name of partitioning, sharding and replication without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of partitioning, sharding and replication without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain partitioning, sharding and replication, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-partition-shard-replica.svg` — The comparison shows one table split into partitions, partitions distributed across nodes and a shard copied to a replica.

### Lesson 19.2 — Consistency Models, Quorums and Failure

**Summary:** Explain strong and eventual consistency and use a quorum example to reason about read and write acknowledgement during node failure.

**Objectives:**
- Explain consistency models, quorums and failure using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Consistency models define when changes become visible
- A quorum requires a subset of replicas to acknowledge an operation
- A network partition separates nodes that cannot coordinate normally

**Teaching sequence:**
1. Begin with the practical problem that consistency models, quorums and failure is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A profile update reaches two of three replicas while one node is unreachable; compare quorum and stale reads.

**Practical exercise:** Calculate majority quorums for three and five nodes and explain behaviour under two network partitions.

**Common mistakes:** Memorising the name of consistency models, quorums and failure without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of consistency models, quorums and failure without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain consistency models, quorums and failure, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-replica-quorum-consistency.svg` — Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition.

### Lesson 19.3 — Distributed Transactions and Two-Phase Commit

**Summary:** Trace a transaction that touches multiple participants and explain prepare, commit, coordinator failure and operational cost.

**Objectives:**
- Explain distributed transactions and two-phase commit using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Participants vote during prepare
- The coordinator persists one commit or abort decision
- Prepared transactions can retain locks while waiting for a final decision

**Teaching sequence:**
1. Begin with the practical problem that distributed transactions and two-phase commit is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A transfer debits an account on shard A and credits an account on shard B; trace what happens if one shard votes no or the coordinator fails.

**Practical exercise:** Draw the two-phase commit message sequence for three participants and label failure and recovery points.

**Common mistakes:** Memorising the name of distributed transactions and two-phase commit without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of distributed transactions and two-phase commit without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain distributed transactions and two-phase commit, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-two-phase-commit-sequence.svg` — The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort.

### Lesson 19.4 — Routing, Rebalancing and Hot Partitions

**Summary:** Design shard keys and routing rules, detect hot partitions, and explain the operational steps needed to rebalance data safely.

**Objectives:**
- Explain routing, rebalancing and hot partitions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A shard key maps records and requests to nodes
- Hot keys concentrate traffic even when row counts appear balanced
- Rebalancing copies data, catches up writes, verifies placement and changes routing

**Teaching sequence:**
1. Begin with the practical problem that routing, rebalancing and hot partitions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A celebrity customer generates many writes; learners evaluate why hashing only by customer_id may still concentrate load.

**Practical exercise:** Create a shard-key decision record with locality, hot-key risk and a safe rebalance plan.

**Common mistakes:** Memorising the name of routing, rebalancing and hot partitions without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of routing, rebalancing and hot partitions without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain routing, rebalancing and hot partitions, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-shard-routing-rebalance.svg` — Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover.

## Practical Activities

Design a two-shard order dataset, choose a replication policy and trace a node failure and a cross-shard transfer.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Partitioning, Sharding and Replication | 01-partition-shard-replica.svg | The comparison shows one table split into partitions, partitions distributed across nodes and a shard copied to a replica. |
| Consistency Models, Quorums and Failure | 02-replica-quorum-consistency.svg | Three replicas receive a write; the diagram distinguishes majority acknowledgements, an isolated stale replica and a network partition. |
| Distributed Transactions and Two-Phase Commit | 03-two-phase-commit-sequence.svg | The coordinator collects participant prepare votes, persists a global decision and notifies each participant to commit or abort. |
| Routing, Rebalancing and Hot Partitions | 04-shard-routing-rebalance.svg | Requests route by shard key; unhealthy placement is corrected through copying, catch-up, verification and a controlled routing cutover. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
