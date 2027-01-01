---
lesson_id: DBMS-CH09-L03
title: "Connection Handling"
chapter_id: DBMS-CH09
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 60
order: 3
---

# Connection Handling

A database connection is more than a network socket. It is an authenticated client session that consumes server resources and may carry session settings, transaction state and locks. If an application opens a new connection for every incoming request without limiting concurrency, a traffic spike can exhaust the database before the application itself runs out of workers.

Connection handling is the practice of creating, reusing, limiting and releasing database connections deliberately. The goal is not to maximise the number of connections. It is to keep enough database work moving while preserving predictable latency, resource use and transaction behaviour.

This lesson uses PostgreSQL terminology and examples. Pooling concepts apply across relational databases, but exact limits, defaults and pooler behaviour vary by product and configuration.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the resource cost and lifecycle of a database connection.
- Compare opening a connection per request with reusing a bounded pool.
- Calculate a first-pass pool budget across multiple application processes.
- Distinguish session, transaction and statement pooling.
- Recognise connection exhaustion, queueing and idle-in-transaction sessions.
- Apply connection, acquisition, query and idle-transaction timeouts appropriately.
- Explain why a pool does not fix slow queries or long transactions.

## Prerequisites

You should understand SQL transactions and the basic idea of concurrent application requests. Review the previous lesson on least privilege: an application should connect with a restricted application role, not with the database owner or a superuser.

Use a disposable PostgreSQL database for demonstrations. Do not test connection exhaustion against a shared or production database.

## What a Connection Represents

When a client connects to PostgreSQL, the server creates a backend process for that client session. The session has memory and operating-system resource costs, and it may retain session-level state. A connection can be authenticated and idle, executing a statement, waiting on a lock, or sitting inside an open transaction.

The connection lifecycle is:

1. The client establishes a network connection and authenticates.
2. The client sends one or more SQL statements.
3. Statements run in autocommit mode or inside an explicit transaction.
4. The client commits or rolls back its transaction.
5. The client returns the connection to a pool or closes it.

A connection that is idle between transactions is not necessarily harmful. A connection that is idle inside a transaction is more concerning: it may retain locks and prevent cleanup of old row versions.

| State | Meaning | Operational concern |
|---|---|---|
| Active | A statement is currently executing | May be useful work or unexpectedly slow |
| Idle | Waiting for the client, outside a transaction | Consumes a connection slot and some resources |
| Idle in transaction | Transaction remains open, no statement currently running | Can retain locks and delay vacuum cleanup |
| Waiting | Statement cannot proceed until a lock or resource is available | Can create a queue and increase latency |

## Why Unbounded Connections Become a Problem

Imagine an API deployment with six worker processes. Each process handles ten requests concurrently. If every request independently opens a database connection, the application can attempt to create:

\[
6 \times 10 = 60 \text{ simultaneous connections}
\]

Now add a background job worker, a reporting service, a migration process and an administrator's session. The database sees more clients than the API request count alone suggests.

Each PostgreSQL backend consumes memory and scheduling resources. A high connection count can increase context switching, memory pressure and contention. More connections do not necessarily mean more throughput: the database may spend more time coordinating competing work.

The server also has a configured connection limit. When the limit is reached, new clients may receive a connection error. Reserved slots may exist for privileged administration, depending on PostgreSQL version and configuration.

The application then experiences a failure chain:

- Requests wait for a connection.
- Acquisition latency increases.
- Requests time out or fail.
- Clients retry, adding more demand.
- The retry storm makes the original saturation worse.

The right response is to bound concurrency, apply sensible timeouts, investigate slow work and prevent retry amplification.

## Direct Connections and Connection Pools

A direct-connection design opens a database connection for each unit of application work and closes it when finished. This can be reasonable for a small script that connects briefly, performs a task and exits. It becomes inefficient when a busy web application repeatedly creates connections.

A connection pool maintains a limited number of reusable connections. When a request needs the database, it borrows an available connection. If all connections are busy, the request waits in a queue or receives a timeout when its wait budget expires. When the request completes, the connection is returned to the pool.

![Application requests wait in a bounded queue, borrow one of a small number of database connections, complete a short transaction and return the connection to the pool.](../assets/svg/03-connection-pool-request-flow.svg)

**Figure:** A bounded pool limits database concurrency. Waiting requests do not each create a new database backend.

### Pool lifecycle

A safe request lifecycle looks like this:

1. A request asks the pool for a connection.
2. The pool grants an available connection or queues the request.
3. The application begins a short transaction when multiple statements must succeed or fail together.
4. It runs the required statements.
5. It commits on success or rolls back on failure.
6. It returns the connection in a clean state.
7. The next request can borrow it.

Never return a connection while a transaction is still open. Pool libraries normally attempt cleanup, but application code must still handle errors and release connections in a finally-style path.

The pool protects the database from an unlimited number of application sessions, but it does not create extra database capacity. If queries are slow, a small pool can remain fully occupied. The queue will then grow unless the application applies back-pressure or rejects work.

## Pooling Modes: Session, Transaction and Statement

A pooler can reuse server connections at different boundaries. The boundary determines which session features are safe.

### Session pooling

In session pooling, one client remains attached to one server connection for the lifetime of its client session. Session settings, temporary tables and prepared statements can generally behave as expected because the same backend remains associated with the client.

The trade-off is that an idle client can keep a server connection occupied. Session pooling improves reuse when client sessions are long-lived, but it does not multiplex many client sessions onto a smaller number of server connections as aggressively as transaction pooling.

### Transaction pooling

In transaction pooling, the client borrows a server connection for a transaction. At commit or rollback, the server connection returns to the pool and may serve another client.

This can support many client connections with fewer server backends, but session state cannot be assumed to persist between transactions. Features that rely on one backend staying assigned to the client—such as session-scoped settings, temporary tables or certain prepared-statement behaviours—may be incompatible or require pooler-specific support and configuration.

Transaction pooling is often a good fit for stateless web requests that do their work in short transactions.

### Statement pooling

In statement pooling, the pooler can release or reassign a server connection after each statement. This is the most restrictive mode. Multi-statement transactions are generally not supported as a single client unit, so it is unsuitable for application operations that require explicit transaction boundaries.

| Mode | Server connection assignment | Session state | Multi-statement transaction |
|---|---|---|---|
| Session | Client session | Generally preserved | Supported |
| Transaction | One transaction | Not guaranteed between transactions | Supported within a transaction |
| Statement | One statement | Not preserved | Generally not supported |

Do not select a mode based only on its maximum connection reduction. First check whether the application depends on session state, prepared statements, temporary objects, advisory locks or explicit transactions.

## Worked Example: Budgeting a Pool

The API has six worker processes, each with ten request threads. A naive design could try to open sixty database connections.

Instead, suppose each process has a pool maximum of four connections:

\[
6 \times 4 = 24 \text{ possible application connections}
\]

The database has a configured limit of 100 connections. Reserve a budget for other clients:

| Consumer | Budget |
|---|---:|
| Six API process pools | 24 |
| Background workers | 8 |
| Reporting and scheduled jobs | 8 |
| Monitoring and administration | 10 |
| Other services and operational headroom | 20 |
| Remaining unallocated capacity | 30 |
| **Configured database limit** | **100** |

This is an illustrative budget, not a universal recommendation. The database may have additional reserved slots, and memory, CPU, workload shape and server configuration may justify a much lower application budget.

If all 60 API threads simultaneously need a connection but the combined API pool has only 24, up to 24 can hold connections while the rest wait or time out. That is intentional back-pressure. It is safer than allowing every request to open another backend until the database is overwhelmed.

### Why pool size is not simply the thread count

A request may spend much of its lifetime doing work that does not need the database: validating input, calling another service or rendering a response. It should not hold a database connection during that time.

A connection should be acquired as late as practical and released as soon as the database work is complete. Long-running external calls inside an open transaction waste scarce pool capacity.

The correct pool size is discovered through measurement. Start with a conservative budget, observe wait time and database utilisation, then tune it using realistic load tests.

## PostgreSQL: Observe Connections

PostgreSQL exposes current session information through pg_stat_activity. Run this query with an account that has permission to see the relevant activity:

~~~sql
SELECT
    pid,
    usename,
    application_name,
    client_addr,
    state,
    wait_event_type,
    wait_event,
    now() - xact_start AS transaction_age,
    now() - query_start AS query_age
FROM pg_stat_activity
WHERE backend_type = 'client backend'
ORDER BY xact_start NULLS LAST, query_start NULLS LAST;
~~~

Important columns:

- pid identifies the backend process.
- usename shows the database role.
- application_name helps identify the client service when clients set it.
- state distinguishes active, idle and idle-in-transaction sessions.
- wait_event_type and wait_event help show what an active backend is waiting for.
- transaction_age and query_age help identify long-running work.

Count sessions by state:

~~~sql
SELECT
    state,
    count(*) AS sessions
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY state
ORDER BY sessions DESC;
~~~

These queries are observations, not automatic diagnoses. A high idle count may indicate a pool configured too generously; an active count may reflect legitimate workload; and a waiting query requires inspection of its wait event and blockers.

## Recognise Idle-in-Transaction Sessions

An idle-in-transaction session has started a transaction but is not currently executing a statement. The application may have fetched a row and then waited for a user, called an external API or forgotten to commit or roll back.

This is dangerous because an open transaction can retain locks and hold an old visibility horizon. PostgreSQL's vacuum process may be unable to remove row versions that could still be visible to that transaction.

A simplified example of the mistake:

~~~sql
BEGIN;

SELECT *
FROM sales.orders
WHERE order_id = 1;

-- Application waits for a user or remote service here.
-- The transaction is still open.

COMMIT;
~~~

The application should not hold a transaction open while waiting for a human response or a slow remote service. Read what is needed, finish the database transaction, and perform external work after releasing the connection whenever the workflow permits.

Inspect long idle-in-transaction sessions:

~~~sql
SELECT
    pid,
    usename,
    application_name,
    now() - xact_start AS transaction_age,
    state_change
FROM pg_stat_activity
WHERE state = 'idle in transaction'
ORDER BY xact_start;
~~~

Investigate the application path before terminating a session. Cancelling or terminating sessions may roll back work and disrupt a legitimate operation.

## Timeouts and Back-Pressure

Timeouts limit how long work may wait or run. They should be selected according to the application's service-level objectives and workload, not copied blindly from an example.

| Timeout | What it limits | Typical purpose |
|---|---|---|
| Pool acquisition timeout | Waiting to borrow a pooled connection | Prevent a request waiting indefinitely for a pool slot |
| connect_timeout | Establishing a new PostgreSQL connection | Bound connection establishment when a new connection is needed |
| statement_timeout | Execution time of a statement | Stop statements that exceed the application's query budget |
| lock_timeout | Waiting to acquire a lock | Fail quickly when a conflicting lock blocks progress |
| idle_in_transaction_session_timeout | Idle time inside an open transaction | Disconnect sessions that remain idle in a transaction too long |
| idle_session_timeout | Idle time outside a transaction | Optionally clean up abandoned idle sessions; use carefully with poolers |

For a controlled practice session, inspect current PostgreSQL settings:

~~~sql
SHOW max_connections;
SHOW statement_timeout;
SHOW lock_timeout;
SHOW idle_in_transaction_session_timeout;
SHOW idle_session_timeout;
~~~

A session can set a local timeout for one transaction:

~~~sql
BEGIN;
SET LOCAL statement_timeout = '5s';

SELECT count(*)
FROM sales.orders;

COMMIT;
~~~

SET LOCAL applies only within the current transaction. It does not configure a global application timeout. A five-second example is only for demonstration; choose a real value based on measured query behaviour and application requirements.

Pool acquisition timeouts are normally configured in the application pool library, not by the PostgreSQL statement_timeout setting. A query timeout does not limit how long a request waits before it has acquired a connection.

## Connection Handling Failure Patterns

| Symptom | Possible cause | First investigation |
|---|---|---|
| “Too many connections” errors | Total client demand exceeds available slots | Count sessions and compare every service's pool budget with server capacity |
| Long pool wait time | All pooled connections are busy | Inspect transaction duration, query latency and pool utilisation |
| Many idle sessions | Pool maximum too high or clients not releasing connections | Review pool configuration and connection lifecycle |
| Many idle-in-transaction sessions | Missing commit/rollback or external work inside a transaction | Inspect application traces and transaction age |
| High active sessions with slow response | Slow queries, lock waits or overloaded database | Inspect pg_stat_activity, wait events, query plans and blockers |
| Sudden saturation after deployment | Pool multiplication across new replicas or worker processes | Recalculate total maximum connections across all instances |

A frequent mistake is to set a pool maximum of 20 in each of 10 application replicas and assume the service uses only 20 connections. The total maximum is potentially 200. Pool budgets must be calculated across the entire deployment.

## Practical Exercise

Use a disposable PostgreSQL database and a small application or script with a configurable pool.

1. Configure a pool maximum of two connections.
2. Launch at least six concurrent tasks that each perform a short query and hold the connection briefly for a controlled test.
3. Record how many tasks run concurrently and how long the others wait.
4. Repeat with a pool maximum of four.
5. Record pool acquisition wait time, query duration, errors and peak database sessions.
6. Deliberately create an idle-in-transaction session in the practice database and find it in pg_stat_activity.
7. End the practice transaction with COMMIT or ROLLBACK, then verify that the session is no longer idle in transaction.
8. Write a short recommendation explaining the pool budget and timeout choices.

Do not use an unbounded load generator. Keep the test small and stop it if the database becomes unstable.

### Expected observation

With a pool maximum of two, no more than two tasks should hold pooled database connections simultaneously in this controlled test. Additional tasks wait or time out according to the pool configuration. Increasing the pool to four may reduce queueing, but it also allows more concurrent database work. It does not guarantee faster queries or higher total throughput.

## Common Mistakes

- **Opening a new connection for every request.** Repeated connection setup wastes resources and can overwhelm the server during traffic spikes.
- **Setting the pool size equal to the number of request threads.** Many threads do not need the database at the same moment. Size from observed database demand and a global connection budget.
- **Forgetting that pools multiply across replicas.** Calculate the maximum across all processes, containers, services and environments that share the database.
- **Holding a connection while calling an external service.** Acquire it only for the database work and release it before unrelated waiting.
- **Leaving transactions open.** Every successful transaction must commit; failed transactions must roll back before the connection is reused.
- **Assuming transaction pooling preserves session state.** Session-scoped settings and other backend-local features may not survive reassignment.
- **Treating a larger pool as a performance fix.** It can increase contention and memory pressure. Find the slow query, lock or resource bottleneck.
- **Setting only a statement timeout.** A request can still wait too long for a pool connection before a statement starts.
- **Ignoring retries.** Unbounded immediate retries can amplify a connection outage. Use bounded retries, backoff and a clear request deadline.

## Knowledge Check

**Question 1.** Six application processes each have a pool maximum of five. What is the maximum number of application connections they may open in total, and why must other services be included in the budget?

**Question 2.** A client uses transaction pooling and sets a session variable in one transaction. Can it assume that the setting will still be present in its next transaction? Explain.

**Question 3.** A dashboard shows many idle-in-transaction sessions. Give two possible application behaviours that could cause this state and explain one risk to PostgreSQL maintenance.

**Question 4.** A request spends 15 seconds waiting to acquire a pool connection, then runs a query in 20 milliseconds. Would reducing statement_timeout solve the main delay? Why or why not?

**Question 5.** A team increases each of its 12 application replicas from a pool maximum of 4 to 12. By how many potential connections has the application's combined pool maximum increased? What should be checked before making this change?

### Worked Answers

1. The six processes can open up to 6 × 5 = 30 connections. Background workers, reporting services, administration, monitoring and other replicas share the database capacity and must be included.
2. No. Transaction pooling may assign a different server backend to the next transaction. Session state is not guaranteed to persist. Use transaction-safe patterns or a pooling mode that supports the required state.
3. The application may forget to commit or roll back, or it may wait for a user or remote service while a transaction is open. Such a transaction can retain locks and prevent vacuum from removing row versions that might still be visible.
4. No. statement_timeout applies after the statement starts on the server. The 15-second delay is pool acquisition wait and needs an application-side pool timeout and investigation of connection occupancy.
5. The old combined maximum is 12 × 4 = 48; the new maximum is 12 × 12 = 144. The increase is 96 potential connections. Check server capacity, memory, workload concurrency, other clients and whether slow queries or long transactions—not pool size—are the real bottleneck.

## Lesson Summary

- A database connection is a resource-consuming client session, not just a lightweight socket.
- A bounded pool reuses a controlled number of server connections and queues excess demand.
- Pool size must be calculated across all application processes and services.
- Session, transaction and statement pooling provide different guarantees about session state and transaction support.
- pg_stat_activity helps reveal active, idle, waiting and idle-in-transaction sessions.
- Keep transactions short and release connections before unrelated application work.
- Use pool acquisition timeouts, connection timeouts, statement timeouts and lock timeouts for different stages of work.
- A pool controls concurrency; it does not repair slow SQL, lock contention or inefficient application logic.

## Key Terminology

| Term | Meaning |
|---|---|
| Connection | An authenticated client session with a database server. |
| Backend process | PostgreSQL server process that handles a client connection. |
| Connection pool | A bounded set of reusable database connections. |
| Pool acquisition | Borrowing an available connection from the pool. |
| Pool saturation | A state in which all pool connections are busy and new work must wait or fail. |
| Back-pressure | Deliberately limiting or delaying incoming work to protect a constrained resource. |
| Session pooling | Keeping a server connection assigned to a client session. |
| Transaction pooling | Assigning a server connection for the duration of a transaction. |
| Statement pooling | Assigning a server connection for a single statement. |
| Idle in transaction | A session with an open transaction but no statement currently executing. |
| pg_stat_activity | PostgreSQL system view describing server processes and session activity. |
| Acquisition timeout | Maximum time an application waits to borrow a pooled connection. |

## Further Reading

- PostgreSQL: [Connection Settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)
- PostgreSQL: [Client Connection Defaults](https://www.postgresql.org/docs/current/runtime-config-client.html)
- PostgreSQL: [The Statistics Collector and pg_stat_activity](https://www.postgresql.org/docs/current/monitoring-stats.html)
- PostgreSQL: [Routine Vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)
- PgBouncer: [Feature Map and Pooling Modes](https://www.pgbouncer.org/features.html)
- PgBouncer: [Configuration](https://www.pgbouncer.org/config.html)
