---
chapter_id: DBMS-CH10
chapter_number: 10
title: "Modern Database Families"
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 240
order: 10
---

# Chapter 10 — Modern Database Families

## Chapter Overview

Choose database technologies by workload and data relationships rather than by trend. Compare operational, analytical, relational, non-relational and distributed systems with explicit trade-offs.

## Why This Chapter Matters

Choose database technologies by workload and data relationships rather than by trend. Compare operational, analytical, relational, non-relational and distributed systems with explicit trade-offs. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Distinguish transaction-processing workloads from analytical workloads using measurable characteristics.
- Explain why columnar layouts and compression help analytical scans.
- Compare document, key-value, graph and relational models by access pattern and integrity needs.
- Describe benefits and constraints of distributed SQL without treating distribution as free scale.

## Prerequisites

Chapters 1–9.

## Chapter Concepts

1. OLTP and OLAP workload patterns
2. row and column storage
3. document, key-value and graph models
4. distributed SQL and consistency

## Lesson Architecture

### Lesson 10.1 — OLTP versus OLAP

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/01-oltp-versus-olap.md`.

**Summary:** Classify a workload by transaction size, concurrency, latency, scan volume and analytical purpose.

**Objectives:**
- Describe common OLTP and OLAP access patterns.
- Compare latency, concurrency and scan volume.
- Explain data freshness in an analytical copy.
- Justify a platform choice using workload evidence.

**Concepts:**
- OLTP handles short concurrent business transactions.
- OLAP scans and aggregates large historical datasets.
- Operational data may be copied or transformed for analytical use.
- Analytical copies may be stale relative to the operational system.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** An online shop needs low-latency order placement and stock updates, while analysts need multi-year revenue summaries by region and product.

**Practical exercise:** Classify four workload briefs. Recommend a primary platform and explain whether a separate analytical copy is justified.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/01-oltp-vs-olap-workloads.svg` — The diagram contrasts short concurrent transactions in an operational database with batch/CDC movement and large analytical scans in a separate analytical store, including the data-freshness gap.

### Lesson 10.2 — Column Stores, Gently

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/02-column-stores-gently.md`.

**Summary:** Explain row-oriented and column-oriented layouts, compression, projection and vectorised processing, including write and maintenance trade-offs.

**Objectives:**
- Compare row-oriented and column-oriented physical layouts.
- Explain projection and column compression.
- Describe vectorised processing at a high level.
- Identify workloads where row stores remain useful.

**Concepts:**
- A row store groups values from one record.
- A column store groups values from the same attribute.
- Projection reads only the columns requested by a query.
- Vectorised execution processes batches of values.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A dashboard reads only date, region and sales amount from a wide event table. Compare the data a row store and a column store need to read.

**Practical exercise:** Use a wide sample table to calculate projection for three queries and explain why point-update workloads may prefer row storage.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/02-row-store-vs-column-store.svg` — The visual compares the same sales records stored by row and by column, highlights the four columns needed for a dashboard, and shows row-group metadata used for data skipping.

### Lesson 10.3 — NoSQL Families and When They Fit

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-nosql-families-and-when-they-fit.md`.

**Summary:** Compare key-value, document and graph databases by data shape, query needs, consistency expectations and operational cost.

**Objectives:**
- Describe key-value, document and graph models.
- Map a query pattern to a suitable data model.
- Explain denormalisation and relationship-traversal trade-offs.
- Identify when relational integrity and transactions remain preferable.

**Concepts:**
- Key-value retrieves a value using a key.
- Document models store structured nested records.
- Graph models represent entities and relationships as nodes and edges.
- NoSQL is a family of data models, not one replacement for relational databases.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A shopping platform uses relational orders, a document product catalogue and a key-value session store; justify each using its access pattern.

**Practical exercise:** For four scenarios, choose relational, key-value, document or graph storage and explain one rejected alternative.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/03-nosql-data-model-families.svg` — Three panels compare key-to-value retrieval, nested document records and graph traversal, with representative access patterns and trade-offs.

### Lesson 10.4 — Distributed SQL, Gently

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/04-distributed-sql-gently.md`.

**Summary:** Describe how SQL databases spread data across machines, including partition placement, replication, coordination, latency and failure trade-offs.

**Objectives:**
- Explain how a coordinator routes SQL to partitions.
- Distinguish partitioning, sharding and replication.
- Trace a local and a cross-shard transaction.
- Identify latency, coordination and replica-failure trade-offs.

**Concepts:**
- A coordinator routes requests to relevant data partitions.
- Replication maintains copies; partitioning distributes data.
- Cross-partition transactions require coordination.
- Distribution adds network and operational costs.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A customer transfer touches accounts on two shards. Trace why coordination is needed and why a local transaction is simpler.

**Practical exercise:** Draw two-node placement, route three queries and document the effects of one unavailable replica and one cross-shard transfer.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/04-distributed-sql-placement.svg` — A client sends SQL to a coordinator, which routes a key-based lookup to Shard A or cross-shard work to Shards A and B; each shard has a leader and follower, and distributed transactions require coordination.

## Practical Activities

Classify contrasting workload briefs, compare row-store and column-store behaviour, and write a database selection decision that explains the rejected alternative.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| OLTP versus OLAP | 01-oltp-vs-olap-workloads.svg | The diagram contrasts short concurrent transactions in an operational database with batch/CDC movement and large analytical scans in a separate analytical store, including the data-freshness gap. |
| Column Stores, Gently | 02-row-store-vs-column-store.svg | The visual compares row and column layouts, highlights the four fields needed for a dashboard, and shows row-group metadata used for data skipping. |
| NoSQL Families and When They Fit | 03-nosql-data-model-families.svg | Three panels compare key-to-value retrieval, nested document records and graph traversal, with representative access patterns and trade-offs. |
| Distributed SQL, Gently | 04-distributed-sql-placement.svg | A coordinator identifies the owning partitions, communicates with replicas and coordinates transaction decisions. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
