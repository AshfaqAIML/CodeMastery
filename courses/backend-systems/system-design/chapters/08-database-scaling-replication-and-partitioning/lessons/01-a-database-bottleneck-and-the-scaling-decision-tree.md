---
lesson_id: SYSTEM-DESIGN-CH08-L01
title: "A Database Bottleneck and the Scaling Decision Tree"
chapter_id: SYSTEM-DESIGN-CH08
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# A Database Bottleneck and the Scaling Decision Tree

## Lesson Summary

A slow database is a symptom, not a diagnosis. Learn to isolate the limiting resource, remove avoidable work, and choose between vertical growth, read replicas and data distribution using evidence rather than instinct.

## Why This Lesson Matters

Database changes are expensive because databases hold shared state. A poorly chosen replica may add lag without fixing a write bottleneck; a shard may turn one simple query into a distributed operation. A disciplined diagnosis protects correctness and avoids adding infrastructure that makes the system harder to operate.

## Prerequisites

Review Chapter 4's capacity estimates and latency/throughput distinctions, Chapter 5's API request path, Chapter 6's data model and transaction concepts, and Chapter 7's query plans, indexes, locks and connection pools. A database index is an additional data structure that helps locate rows; it can speed reads but consumes storage and adds write work.

## Learning Objectives

By the end of this lesson, you should be able to:

- distinguish a database bottleneck from an application or network bottleneck;
- explain vertical scaling, query/index optimisation and connection or write contention;
- estimate whether extra capacity creates useful headroom;
- decide when a read replica is relevant and when sharding is premature;
- create a testable decision tree for a slow order API.

## Start With the User-Visible Symptom

Suppose a multi-tenant ordering service reports that opening the order list takes 2.4 seconds at peak. Do not immediately conclude that the database needs a larger machine. The delay may come from a slow query, an N+1 query pattern, lock waits, a saturated connection pool, network round trips or application code.

A useful request path is:

1. The client calls the order API.
2. The application authenticates the user and resolves the tenant.
3. The service obtains a database connection.
4. It executes one or more SQL statements.
5. The database finds, locks or aggregates rows and returns results.
6. The application serialises the response and sends it to the client.

Measure the stages separately. Record throughput, p50/p95/p99 latency, database CPU, memory pressure, disk I/O, network traffic, active and waiting connections, lock waits, query duration and error/timeout rates. A p95 of 2.4 seconds means 5% of measured requests are at least that slow; an average can hide this tail.

Compare the metrics over the same time window and for the same workload. A metric that rises at the same time as the user-visible delay is a clue, not proof of causation. Use traces and query-level evidence to connect them.

## Vertical Scaling: Give One Database More Capacity

Vertical scaling increases the resources of one database server: more CPU, memory, faster storage or better network capacity. It is often the simplest first infrastructure change because the application can continue talking to one logical database endpoint.

It helps when the measured bottleneck is a resource that the larger instance can improve. More memory may keep frequently read pages in cache. Faster storage can reduce I/O wait. More CPU can execute independent work faster, provided the database engine and workload can use it.

It does not guarantee linear improvement. A query waiting for a lock will not become correct because the server has twice as many CPU cores. A hot row still serialises conflicting updates. A connection storm may become worse when application pools are oversized. Larger machines also cost more, have a capacity ceiling and can leave one large failure domain.

Choose vertical scaling when evidence points to a resource limit and the upgrade has enough headroom to justify its price. Re-measure after the change; do not assume that a doubled instance size doubles throughput.

## Query and Index Optimisation: Remove Work Before Buying More Machines

Query optimisation changes the amount of work needed to answer a request. Typical actions include selecting only required columns, using bounded result sets, eliminating N+1 queries, correcting joins, shortening transactions and adding an index that matches a measured access pattern.

Consider this order-list query:

    SELECT id, status, total, created_at
    FROM orders
    WHERE tenant_id = 42 AND status = 'open'
    ORDER BY created_at DESC
    LIMIT 50;

Assume the table contains 40 million rows and the query is repeatedly scanning a large part of the table. An index beginning with tenant_id and status, followed by created_at in the required order, may allow the engine to locate the relevant tenant/status range and stop after the first 50 rows. The exact index must be validated against the real plan and data distribution; an index is not automatically useful for every query.

Before and after measurements should include the same parameters, concurrency and representative data volume. Suppose the baseline is 1.7 seconds p95 and the new plan reduces it to 140 milliseconds p95 while database CPU falls. That is evidence that query work was a major contributor. It is not proof that every tenant or query has improved. Check large tenants, small tenants, writes and index maintenance cost.

An index adds storage and write amplification: inserts, updates and deletes must maintain it. A low-selectivity index may not help. A query that returns most of a table may be faster with a sequential scan. Read Chapter 7's EXPLAIN material before prescribing indexes.

## Connection and Write Contention: The Database May Be Waiting, Not Calculating

A connection pool limits the number of application connections that can actively use the database. If the pool is too small, application requests wait for a connection. If every service creates a huge pool, the database may spend resources managing sessions instead of doing useful work.

Write contention happens when many transactions need the same row, index range or other protected resource. More CPU does not remove the rule that conflicting changes must be coordinated. Diagnose with active/waiting connection counts, transaction age, lock waits, deadlocks, queue depth and per-query timing.

Useful interventions include shortening transactions, removing external network calls from transaction scope, batching writes, using conditional updates, and setting bounded pool and timeout limits. Never solve a pool queue by increasing every pool without calculating the global connection budget.

## Headroom and Bottleneck Isolation

Headroom is spare capacity available before a system reaches its safe operating limit. A service operating at 95% of its sustainable database throughput has little room for bursts, failover or maintenance. Do not define headroom only by average CPU: inspect the constrained resource and tail latency under load.

For example, a controlled load test shows that the database handles 900 queries per second while meeting its p95 objective, but at 1,000 queries per second the queue grows and p95 doubles. The practical safe capacity is around 900 QPS for this mix, not the machine's theoretical maximum. If production peak is 600 QPS, there is roughly 33% headroom relative to the measured safe capacity: (900 - 600) / 900.

Change one important variable at a time. Capture a baseline, state the hypothesis, change the query/index/pool/instance or routing policy, then repeat the same test. If several things change at once, you may not know which one helped or harmed.

## Worked Example: Index Improvement or Read Replica?

A read-heavy order API is slow. Measurements show that 85% of database statements are reads, but the slowest endpoint repeatedly runs a query plan that scans millions of rows. Writes are healthy and the primary has spare CPU between bursts.

**Option A — improve the query.** Add or adjust an index based on the filter and ordering, select only needed columns, and verify the plan. This reduces the work on the primary and every future replica. Measure write overhead and storage cost.

**Option B — add a read replica.** A replica can serve eligible reads and reduce read traffic on the primary. But it does not make the query itself cheaper, it receives the primary's changes, it consumes network and storage resources, and asynchronous replication can return stale data. A bad query may simply become a bad query on another machine.

**Decision:** fix the inefficient query first because the evidence points to avoidable work. After the query is efficient, if measured read throughput still saturates the primary and the product can tolerate a clearly defined freshness policy, test a replica. If writes or lock contention dominate, a read replica is not the first answer.

## Scaling Decision Tree

![A Database Bottleneck and the Scaling Decision Tree: Measure the request path, isolate the constrained resource, optimise local work, then add topology only when evidence supports it.](../assets/svg/01-a-database-bottleneck-and-the-scaling-decision-tree.svg)

**Figure 8.1:** Follow the evidence from user-visible latency to a targeted intervention. The decision tree intentionally delays replicas and shards until measurements justify them.

Start with the slow endpoint. If database time is low, investigate application, network or dependency time. If database time is high, separate query execution from lock waits and connection acquisition. Optimise avoidable work first. Consider a larger instance for a measured resource ceiling; consider replicas for eligible read pressure; consider sharding only when data volume or write capacity cannot be handled adequately by the existing architecture and the team can operate the added complexity.

## Practical Activity: Slow Order API Decision Tree

Build a one-page decision tree for an API that lists tenant orders. Include at least six possible observations: slow query plan, connection queue, lock waits, CPU saturation, disk I/O saturation and network/application time. For each observation, write one measurement to collect, one first intervention, one risk and one success metric.

Then state the conditions under which you would add a read replica. Your answer must include a freshness requirement and explain why adding a shard is or is not justified.

**Expected artefact:** A decision tree plus a short decision record with baseline, hypothesis, intervention, rollback condition and post-change evidence.

## Common Mistakes and Misconceptions

- **Shard first for every performance problem.** This is tempting because sharding sounds like horizontal scaling. It can instead add routing, cross-shard joins, migration and failure complexity while leaving a missing index untouched. Look for query and resource evidence first.
- **Ignore recovery and operations.** Replicas and shards introduce new failure modes, monitoring needs and recovery procedures. A diagram that only shows normal reads and writes is incomplete. Add failover, backup, lag and operator actions to the design.
- **Treat CPU as the whole diagnosis.** A database can be slow while CPU is low because requests wait on locks, I/O, network or pool capacity. Correlate several signals.
- **Assume one benchmark represents every tenant.** Skewed tenants and different query parameters can produce different plans and load. Test representative and worst-case tenants.

## Knowledge Check With Answer Guidance

1. **Which evidence supports adding a read replica?** Read-heavy load is saturating the primary after query optimisation, the read workload can be served from replicas under an explicit freshness policy, and replica apply capacity has been tested. A high read percentage alone is not enough.
2. **Why optimise indexes before sharding?** A targeted index may remove unnecessary scans without changing the data topology. Sharding does not automatically improve an inefficient query and makes routing and cross-shard operations harder.
3. **A database has low CPU but high request latency. What do you inspect?** Connection acquisition, lock waits, disk latency, network round trips, query duration and application-side waits. CPU is only one possible constraint.
4. **When is vertical scaling reasonable?** When a measured single-node resource limit is the bottleneck, the upgrade materially increases safe capacity and there is no simpler query or contention issue to fix first.

## Assessment and Expected Learning Outcome

Submit your decision tree and explain one alternative you rejected. A strong answer ties the user symptom to a measured resource, identifies the mechanism changed by the intervention, states its cost or failure boundary, and defines how success will be measured. You should be able to defend why a replica or shard is not automatically the answer.

## Glossary

- **Bottleneck:** The component or resource limiting end-to-end performance.
- **Vertical scaling:** Increasing the resources of one server or database node.
- **Headroom:** Capacity remaining before the safe operating limit is reached.
- **Connection contention:** Requests waiting because usable database connections are unavailable.
- **Write contention:** Concurrent writes competing for the same data or coordination resource.
- **Tail latency:** Slow response times near the high end of a latency distribution, commonly measured with p95 or p99.

## Further Reading

- [PostgreSQL: EXPLAIN](https://www.postgresql.org/docs/18/sql-explain.html) — inspect execution plans rather than guessing.
- [PostgreSQL: Indexes](https://www.postgresql.org/docs/18/indexes.html) — understand the benefits and costs of indexes.
- [Google SRE Book: Handling Overload](https://sre.google/sre-book/handling-overload/) — relate capacity limits to overload control.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
