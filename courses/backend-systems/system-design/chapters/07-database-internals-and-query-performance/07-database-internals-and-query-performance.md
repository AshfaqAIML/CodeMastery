---
chapter_id: SYSTEM-DESIGN-CH07
chapter_number: 7
title: "Database Internals and Query Performance"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 240
order: 7
---

# Chapter 7 — Database Internals and Query Performance

## Chapter Overview

Understand indexes, plans, transactions, locks, pools, isolation and operational limits. Relate query and concurrency patterns to performance.

## Why This Chapter Matters

Designers need to understand access paths and contention before changing topology.

## Course Connection and Prerequisites

Builds on Chapter 6. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Explain indexes and query plans.
- Recognise expensive query and connection patterns.
- Describe isolation and locks.
- Use measurement to optimise.

## Lesson Index and Concept Coverage

### Lesson 1 — Indexes, Data Access Paths and Query Plans

Explain how indexes reduce search work and plans reveal operations performed.

**Concepts:** B-tree/hash concepts; selectivity and composite indexes; table/index scan; query planner and execution plan.

**Worked example:** Optimise tenant-scoped order query filtered by customer and time.

**Practical activity:** Propose indexes for three queries and explain write/storage overhead.

**Misconceptions to address:** Index every column.; Assume index guarantees speed.

### Lesson 2 — Transactions, Locks and Isolation Anomalies

Show concurrent transactions and why isolation changes correctness and throughput.

**Concepts:** read committed and repeatable read; serializable isolation; row/predicate locks; deadlocks and transaction duration.

**Worked example:** Trace concurrent inventory updates and identify lost-update or oversell.

**Practical activity:** Create transaction schedule showing a race and fix.

**Misconceptions to address:** Hold locks during external call.; Retry deadlock without idempotency.

### Lesson 3 — Connection Pools, Query Patterns and Resource Saturation

Explain DB connection lifecycle and query amplification from inefficient access patterns.

**Concepts:** connection pool lifecycle; N+1 and batch access; pagination and bounded queries; DB CPU, I/O and connection limits.

**Worked example:** Diagnose page issuing one query for list and one per row.

**Practical activity:** Refactor N+1 into bounded batch access and discuss trade-off.

**Misconceptions to address:** Create pool per request.; Fetch all rows into app memory.

### Lesson 4 — Measure, Tune and Validate Database Performance

Use repeatable optimisation with representative data, baselines and regression checks.

**Concepts:** slow-query logs/statistics; p95/p99 and throughput; representative data and skew; benchmark/regression design.

**Worked example:** Investigate query that slows for a very large tenant.

**Practical activity:** Write tuning report with baseline, hypothesis, change and result.

**Misconceptions to address:** Benchmark tiny data.; Change multiple variables at once.

## Practical Project

Profile an order-list workload, improve its access path and compare read/write cost.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Indexes, Data Access Paths and Query Plans | 1 | [01-indexes-data-access-paths-and-query-plans.svg](./assets/svg/01-indexes-data-access-paths-and-query-plans.svg) | Query path comparing index lookup and scanning rows. |
| Transactions, Locks and Isolation Anomalies | 2 | [02-transactions-locks-and-isolation-anomalies.svg](./assets/svg/02-transactions-locks-and-isolation-anomalies.svg) | Two transaction schedule showing shared-row conflict and resolution. |
| Connection Pools, Query Patterns and Resource Saturation | 3 | [03-connection-pools-query-patterns-and-resource-saturation.svg](./assets/svg/03-connection-pools-query-patterns-and-resource-saturation.svg) | Pool diagram showing bounded connections and DB execution capacity. |
| Measure, Tune and Validate Database Performance | 4 | [04-measure-tune-and-validate-database-performance.svg](./assets/svg/04-measure-tune-and-validate-database-performance.svg) | Optimisation loop from baseline to plan inspection and validated change. |

## Manuscript Production Status

- Four full learner-facing manuscripts authored and marked `in-progress` (`published: false`).
- Four dedicated topic-specific SVGs refreshed and embedded in the matching lessons.
- Draft word counts: Lesson 1 2,327; Lesson 2 2,099; Lesson 3 2,128; Lesson 4 1,987.
- Technical review, XML parsing/rendering, repository validation and website integration remain outstanding.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
