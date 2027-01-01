---
lesson_id: SYSTEM-DESIGN-CH07-L03
title: "Connection Pools, Query Patterns and Resource Saturation"
chapter_id: SYSTEM-DESIGN-CH07
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,database,connection-pooling,query-patterns"
---

# Connection Pools, Query Patterns and Resource Saturation

## Lesson Summary

Database connections are limited resources. A connection pool reuses a bounded set of connections, while query design determines how much work each request asks the database to perform. This lesson traces the connection lifecycle, diagnoses N+1 query amplification, designs bounded access and relates pool size to database saturation.

## Why This Lesson Matters

A service may have enough CPU and memory at the application tier yet become slow because requests wait for database connections or execute too many queries. Creating more connections does not automatically create more database capacity. The design must balance application concurrency, pool limits, database execution capacity and the cost of each query.

## Prerequisites

- Chapter 4: request rates, concurrency and capacity estimation.
- Chapter 6: data stores and access patterns.
- Chapter 7, Lesson 1: query plans and indexes.
- Chapter 5: pagination and bounded API responses.

## Learning Objectives

By the end, you should be able to:
- explain the lifecycle and purpose of a connection pool;
- identify N+1 query patterns and replace them with bounded batch access;
- design pagination and query limits that control rows and payload size;
- calculate an application's potential database connection demand;
- recognize CPU, I/O, connection and queue saturation.

## Database Connections Are Not Free

A database connection is a client session with resources attached to it. The server may maintain backend process or session state, memory, transaction context, locks and protocol buffers for each connection. The exact cost varies by engine and deployment model. A connection should be used efficiently and released promptly.

Opening a new connection for every web request can create repeated connection setup, authentication and resource allocation. It can also produce huge bursts when traffic rises. A **connection pool** keeps a bounded set of database connections available for reuse.

## Connection Pool Lifecycle

A typical application pool works as follows:

1. Application starts and creates a pool with a configured maximum.
2. A request needs database work and asks the pool for a connection.
3. If a healthy idle connection exists, the pool lends it to the request.
4. If all connections are in use and the maximum is reached, the request waits or times out according to pool policy.
5. The request performs its database operations and finishes or rolls back its transaction.
6. The application returns the connection to the pool.
7. The pool resets required session state and makes the connection available again, or discards it if it is unhealthy.

The connection is generally reused across many requests, but a transaction must remain on the correct connection from BEGIN to COMMIT or ROLLBACK. Returning a connection while a transaction remains open can leak locks, snapshots and session settings to a later request.

Configure acquisition timeout, idle timeout, maximum lifetime and health checks according to the pool implementation. A pool should not grow without limit. When no connection is available, queueing is often safer than overwhelming the database with more sessions.

## Application Pools and External Poolers

Application frameworks commonly provide an in-process pool. A separate pooler such as PgBouncer can sit between application clients and PostgreSQL and manage server connections across many clients.

Pooling modes matter. PgBouncer session pooling keeps a server connection attached to a client session. Transaction pooling releases the server connection after each transaction, allowing more client sessions to share a smaller server connection set. Statement pooling releases it after a statement and disallows multi-statement transactions. Transaction pooling can affect features that rely on session-level state, temporary objects or session settings, so verify application compatibility before enabling it.

A pooler is not magic capacity. It can reduce connection overhead and bound server sessions, but it does not make expensive SQL cheap or increase disk throughput. It can also create a queue at the pooler when server connections are busy.

## N+1 Query Amplification

An **N+1 query problem** occurs when code runs one query to fetch a list of N records, then runs one additional query for each record to load related data. A page displaying 50 orders may execute:
- 1 query to fetch the 50 orders;
- 50 queries to fetch each order's customer.

Total: 1 + 50 = 51 database round trips.

The database work may be small for each query, but network and query-planning overhead accumulate. Under concurrency, the extra requests increase connection occupancy and database load.

A simple solution is a batch query:

```sql
SELECT *
FROM customers
WHERE customer_id IN (
  'cus_1', 'cus_2', 'cus_3'
  -- remaining IDs for this page
);
```

The application maps the returned customers by ID and attaches them to the order objects. This changes 51 round trips into 2: one for orders and one for the relevant customers. Another option is a JOIN that returns the required columns in one result set:

```sql
SELECT o.order_id, o.created_at, o.total_amount,
       c.customer_id, c.display_name
FROM orders AS o
JOIN customers AS c ON c.customer_id = o.customer_id
WHERE o.tenant_id = 'tenant_4'
ORDER BY o.created_at DESC
LIMIT 50;
```

A JOIN is not always best. One-to-many relationships can multiply result rows, large joined projections can duplicate data, and a batch query may be easier to control. Choose the query shape based on cardinality, response needs and measured plan cost.

## Pagination and Bounded Queries

Fetching every row into application memory is a scalability risk. A request should specify a bounded result size, with a server-enforced maximum. For example, an endpoint might default to 25 rows and cap requests at 100. The limits should be based on payload, query and user-experience measurements rather than copied blindly.

Use keyset/cursor pagination where large offsets become expensive or where inserts can shift page positions. A stable ordering must include a unique tie-breaker, such as `created_at DESC, order_id DESC`. The cursor should represent the last item seen. Offset pagination may still be useful for small, relatively static lists or page-number interfaces.

Batch access is also bounded. If a page contains 100 parent rows, batch related records for those 100 IDs rather than loading every related record for the entire database. For extremely large ID sets, split the batch into controlled chunks or use a staging/temporary relation as appropriate.

## Worked Example: A Page Issuing One Query Per Row

A seller dashboard loads the latest 50 orders, then calls `loadCustomer(order.customerId)` inside a loop. The result is 51 queries.

The improved workflow:
1. Fetch the 50 orders with a bounded query and suitable index.
2. Collect the distinct customer IDs from that page.
3. Fetch those customers in one batch query.
4. Build a map from customer ID to customer representation.
5. Assemble the response in application memory.

If every order belongs to a different customer, the batch query returns at most 50 customers. If several orders belong to the same customer, the distinct ID set is smaller. The application must still enforce tenant authorization in both queries and avoid returning customer fields that the caller is not allowed to see.

Do not create one giant join that returns unnecessary customer data or duplicate rows for every related collection. The target is not "exactly one SQL statement"; it is the smallest safe and bounded amount of work for the user-visible result.

## Pool Sizing Across Application Instances

Pool settings are multiplied by the number of running processes. A pool maximum of 20 does not mean the whole system uses 20 connections if 10 application instances each have their own pool.

Illustrative capacity budget:
- 8 application instances × 10 connections = 80 potential connections.
- Background workers = 12 connections.
- Monitoring, migrations and administrative reserve = 10 connections.
- Total planned upper bound = 102 connections.

If the database connection budget is 130, the arithmetic leaves 28 slots. That is a planning check, not proof that 102 concurrent queries will perform well. A database may become CPU- or I/O-saturated with far fewer active queries. The chosen pool size must be validated under representative load.

Count all replicas, autoscaling limits, worker pools, scheduled jobs and operational users. During a deployment, old and new application instances may overlap, temporarily doubling pool demand. A connection budget should include that scenario.

## CPU, I/O and Connection Saturation

Database performance can be limited by different resources:
- **CPU saturation:** queries compete for CPU time, especially with expensive joins, sorting, aggregation or expression work.
- **I/O saturation:** storage latency or bandwidth slows reads, writes, checkpoints or index maintenance.
- **Connection saturation:** too many sessions consume memory or exceed configured limits; requests wait for an available connection.
- **Lock contention:** sessions wait for rows or tables held by other transactions.
- **Queue saturation:** incoming work arrives faster than the database and pool can complete it.

Observe queue time separately from query execution time. If a request takes 800 ms but waits 600 ms to acquire a connection and executes SQL for 200 ms, adding an index may not fix the largest delay. Conversely, if connections are available but queries consume CPU for too long, increasing pool size may worsen contention.

## Practical Activity: Refactor an N+1 Query

Start with a page that fetches 40 projects and then loads a separate owner for each project. Record the number of database queries and the total response time under a representative dataset. Refactor using a batch query or JOIN. Compare:
- query count and database round trips;
- number of rows and bytes returned;
- database execution time and pool wait;
- application memory and mapping complexity;
- correctness when owners are missing or not visible.

**Expected artefact:** a before/after query flow, pseudo-code or SQL, and a brief trade-off report. Include a connection budget for three app instances and two worker processes.

## Common Mistakes and Misconceptions

- **Creating a pool per request:** this defeats reuse and can create connection storms. Create a bounded pool per process and account for all processes.
- **Increasing pool size whenever requests wait:** the database may already be saturated. Diagnose pool wait, query time, CPU, I/O and locks before changing the limit.
- **Fetching all rows into application memory:** this moves the bottleneck and risks memory exhaustion. Bound every collection query.
- **Replacing N+1 with an unbounded JOIN:** query count may fall while result duplication and payload size explode. Inspect cardinality and bytes.
- **Ignoring deployment overlap:** autoscaling and rolling deployments can multiply connection demand. Budget the maximum instance count.
- **Returning a connection with an open transaction:** this can leak locks and session state. Commit or roll back before release.

## Knowledge Check

1. What problem does a connection pool solve?
2. Why does 8 instances × 20 connections create a potential 160 connections?
3. How many queries does a basic N+1 page with 50 rows execute?
4. Why might a batch query be preferable to a JOIN?
5. What measurements distinguish pool wait from slow SQL?

**Answer guidance:** A pool reuses and bounds connections. Each process has its own pool maximum, so maxima multiply. The N+1 case makes 1 + 50 = 51 queries. Batch access can avoid row multiplication when one-to-many relationships are involved. Measure acquisition wait separately from execution time and inspect CPU, I/O, locks and active sessions.

## Assessment and Expected Learning Outcome

You should be able to explain a connection's lifecycle, calculate a realistic connection budget, detect N+1 amplification and refactor to bounded queries. Your recommendation must acknowledge the database's CPU/I/O limit and the application-side cost of batching.

## Glossary

- **Connection pool:** A bounded set of reusable database connections.
- **Pool wait:** Time spent waiting to acquire an available connection.
- **N+1 query:** One collection query followed by one additional query for each returned row.
- **Batch query:** One query that retrieves related data for a group of identifiers.
- **Connection saturation:** A condition where session or connection limits constrain new work.
- **Keyset pagination:** Pagination based on the last-seen sort key rather than a row offset.
- **Queueing:** Work waiting for a resource or execution opportunity.
- **Resource saturation:** A system component operating near its usable capacity.

## Further Reading

- PostgreSQL — Connection Settings: https://www.postgresql.org/docs/current/runtime-config-connection.html
- PgBouncer — Configuration and Pool Modes: https://www.pgbouncer.org/config
- PostgreSQL — Monitoring Statistics: https://www.postgresql.org/docs/current/monitoring-stats.html
- PostgreSQL — LIMIT and OFFSET: https://www.postgresql.org/docs/current/queries-limit.html

## Topic-Specific Visual

![Connection Pools, Query Patterns and Resource Saturation: application requests queue for a bounded pool, reuse database sessions, and issue batched queries to avoid N+1 amplification.](../assets/svg/03-connection-pools-query-patterns-and-resource-saturation.svg)

**Figure 7.3:** Pool capacity bounds concurrency, while efficient query shape reduces the work each request places on the database.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
