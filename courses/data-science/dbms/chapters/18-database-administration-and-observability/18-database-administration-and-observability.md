---
chapter_id: DBMS-CH18
chapter_number: 18
title: "Database Administration and Observability"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 300
order: 18
---

# Chapter 18 — Database Administration and Observability

## Chapter Overview

Introduce repeatable database operations: configuration, workload observation, maintenance, capacity planning and incident response.

## Why This Chapter Matters

Introduce repeatable database operations: configuration, workload observation, maintenance, capacity planning and incident response. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

300 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Describe a safe baseline for creating and configuring a database instance.
- Use system views and statistics to investigate sessions, locks and workload behaviour.
- Explain VACUUM, ANALYZE, autovacuum and index maintenance.
- Write incident runbooks for common availability and performance symptoms.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. database instance and configuration
2. monitoring and system statistics
3. vacuum, analyze and maintenance
4. capacity and incident runbooks

## Lesson Architecture

### Lesson 18.1 — Database Instance, Cluster and Configuration

**Summary:** Distinguish a server process, cluster, database and schema, and identify configuration choices that should be documented.

**Objectives:**
- Explain database instance, cluster and configuration using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A cluster contains managed database storage and configuration
- A database and schema are distinct logical boundaries
- Some parameters reload while others require restart

**Teaching sequence:**
1. Begin with the practical problem that database instance, cluster and configuration is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A PostgreSQL cluster contains separate databases for development and reporting, with schemas inside each database.

**Practical exercise:** Create an instance inventory and safe baseline for connections, memory, logging and backups.

**Common mistakes:** Memorising the name of database instance, cluster and configuration without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of database instance, cluster and configuration without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain database instance, cluster and configuration, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-database-cluster-hierarchy.svg` — The hierarchy runs from server instance to cluster, database, schema, tables and indexes.

### Lesson 18.2 — Monitoring Sessions, Locks and Workload

**Summary:** Use activity, wait-event and statistics views to identify busy queries, blocked sessions and connection pressure.

**Objectives:**
- Explain monitoring sessions, locks and workload using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Activity views show current backend and statement state
- Wait events identify resources a session is waiting for
- Aggregated statistics provide evidence about workload behaviour

**Teaching sequence:**
1. Begin with the practical problem that monitoring sessions, locks and workload is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A report waits behind an update left in an open transaction; learners identify the blocking session rather than tuning the waiting query.

**Practical exercise:** Capture a monitoring snapshot during a test workload and diagnose one active query, one wait and one lock dependency.

**Common mistakes:** Memorising the name of monitoring sessions, locks and workload without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of monitoring sessions, locks and workload without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain monitoring sessions, locks and workload, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-database-observability-map.svg` — The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence.

### Lesson 18.3 — VACUUM, ANALYZE and Routine Maintenance

**Summary:** Explain MVCC dead tuples, vacuum cleanup, planner statistics and the purpose of routine maintenance.

**Objectives:**
- Explain vacuum, analyze and routine maintenance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Updates and deletes can leave obsolete row versions
- VACUUM cleans versions that are no longer needed and maintains visibility information
- ANALYZE refreshes statistics used by the planner

**Teaching sequence:**
1. Begin with the practical problem that vacuum, analyze and routine maintenance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A frequently updated order-status table accumulates obsolete versions; the lesson explains reusable space and why it may not immediately return to the operating system.

**Practical exercise:** Run controlled update/delete operations, inspect statistics before and after ANALYZE and explain autovacuum thresholds.

**Common mistakes:** Memorising the name of vacuum, analyze and routine maintenance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of vacuum, analyze and routine maintenance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain vacuum, analyze and routine maintenance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-vacuum-analyze-maintenance.svg` — Data changes create obsolete versions, VACUUM performs safe cleanup and ANALYZE updates statistics for planning.

### Lesson 18.4 — Capacity, Incidents and Operational Runbooks

**Summary:** Build a runbook for connection exhaustion, disk pressure, blocking, slow queries and recovery verification.

**Objectives:**
- Explain capacity, incidents and operational runbooks using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Capacity signals include connections, disk, memory and replication lag
- Runbooks move from symptoms to evidence and controlled action
- Every recovery procedure ends with verification and documentation

**Teaching sequence:**
1. Begin with the practical problem that capacity, incidents and operational runbooks is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A database volume approaches capacity while a report query generates temporary files; the runbook distinguishes emergency containment from the permanent fix.

**Practical exercise:** Write runbooks for connection exhaustion and a blocked transaction, including evidence, action, rollback and verification.

**Common mistakes:** Memorising the name of capacity, incidents and operational runbooks without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of capacity, incidents and operational runbooks without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain capacity, incidents and operational runbooks, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-database-incident-runbook.svg` — The path identifies a symptom, gathers logs and metrics, chooses a safe action, verifies the result and records prevention work.

## Practical Activities

Operate a practice database through a daily health review, a slow-query investigation, routine maintenance and a simulated connection incident.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Database Instance, Cluster and Configuration | 01-database-cluster-hierarchy.svg | The hierarchy runs from server instance to cluster, database, schema, tables and indexes. |
| Monitoring Sessions, Locks and Workload | 02-database-observability-map.svg | The map groups live sessions, lock waits, query statistics, buffer activity and storage indicators as related evidence. |
| VACUUM, ANALYZE and Routine Maintenance | 03-vacuum-analyze-maintenance.svg | Data changes create obsolete versions, VACUUM performs safe cleanup and ANALYZE updates statistics for planning. |
| Capacity, Incidents and Operational Runbooks | 04-database-incident-runbook.svg | The path identifies a symptom, gathers logs and metrics, chooses a safe action, verifies the result and records prevention work. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
