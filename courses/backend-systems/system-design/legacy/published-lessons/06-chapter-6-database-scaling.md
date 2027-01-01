---
lesson_id: SYSTEM-DESIGN-CH01-L06
title: "Chapter 6 — Database Scaling"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 65
order: 6
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-6-database-scaling"
---

**Summary.** In many real systems, the application server is not the first thing that breaks.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what a database bottleneck is,
- how to identify whether the database is the problem,
- why scaling a database is harder than scaling an application server,
- what vertical scaling means,
- what horizontal scaling means,
- how indexes reduce database load,
- how query optimization helps before adding infrastructure,
- what connection pooling is,
- what database replication is,
- what primary and replica databases are,
- how read replicas reduce read load,

---

# Chapter 6 — Database Scaling

In Chapter 5, you learned how backend systems store data using databases and how to model entities, relationships, indexes, transactions, and different storage types.

That gave you the foundation:

```text
API operations
   ↓
Business logic
   ↓
Data model
   ↓
Database

```

But a data model that works for 100 users may not work for 1,000,000 users.

A database that answers queries quickly when the table has 10,000 rows may become painfully slow when the table has 10 billion rows.

A single database server that handles 10 requests per second may fail when the system receives 10,000 requests per second.

This chapter teaches you how databases become bottlenecks and how backend systems scale them.

Database scaling is one of the hardest parts of system design because databases are stateful.

A web server can often be duplicated easily.

A database cannot simply be duplicated without thinking about:

- which copy accepts writes,

- how copies stay synchronized,

- what happens when copies disagree,

- how to split data,

- how to route requests,

- how to preserve consistency,

- how to recover from failure.

This chapter builds those ideas from first principles.

## Why This Matters

In many real systems, the application server is not the first thing that breaks.

The database often is.

Why?

Because application servers can often be made stateless.

If one application server dies, another can take its place.

If traffic doubles, you can add more application servers.

But a database stores the shared truth.

Many application servers often depend on the same database.

If the database becomes slow:

- API responses become slow,

- timeouts increase,

- user requests fail,

- background jobs pile up,

- caches may miss and overload the database further,

- the whole system can degrade.

A common beginner mistake is:

“The system is slow. Add more servers.”

But if the bottleneck is the database, adding more application servers may make things worse.

More application servers can create more database connections and more queries.

The database may collapse under even higher load.

So before scaling, you must understand:

Where is the bottleneck?

Is it reads?

Is it writes?

Is it a missing index?

Is it a bad query?

Is it connection exhaustion?

Is it lock contention?

Is it disk I/O?

Is it CPU?

Is it network?

Is it data size?

Is it one hot piece of data?

Database scaling is not one technique.

It is a sequence of decisions.

## Prerequisites

Before this chapter, you should understand:

- what a database is,

- what tables, rows, columns, primary keys, and foreign keys are,

- what indexes are,

- what transactions are,

- what read and write operations are,

- basic API request flow,

- basic capacity estimation,

- the difference between latency and throughput.

If you read Chapter 5, you are ready.

# Start With a Real-World Problem

Imagine TaskTracker again.

At first, it has:

- 1 application server

- 1 database server

Architecture:

- [Browser]

- |

- v

- [Task Server]

- |

- v

- [Database]

For 1,000 users, this works fine.

Then the product grows.

Now there are:

`100,000 daily active users`

Each user makes around 20 requests per day.

From Chapter 3:

- 100,000 × 20 = 2,000,000 requests/day

- Average RPS ≈ 23

- Peak RPS ≈ 115

That does not sound enormous.

But each API request may cause multiple database queries.

For example:

`GET /tasks`

may cause:

- 1 query for user

- 1 query for tasks

- 1 query for project names

- 1 query for unread comment counts

So one API request may become four database queries.

At peak:

`115 API requests/sec × 4 queries/request ≈ 460 database queries/sec`

Now the database is doing much more work than the API server.

Users begin to complain:

- “The task list takes 5 seconds to load.”

- “Saving a task sometimes fails.”

- “The app spins forever in the morning.”

You check the database and discover:

- the tasks table has 50 million rows,

- there is no index for the common query,

- many queries scan large ranges,

- the database CPU is at 95%,

- disk I/O is saturated,

- connection pool is exhausted,

- some queries hold locks for seconds.

The database is the bottleneck.

Now what?

You have several possible responses:

- Fix the queries.

- Add indexes.

- Reduce unnecessary database calls.

- Add caching.

- Use a bigger database server.

- Add read replicas.

- Split data across multiple databases.

- Redesign the data model.

- Move some work off the critical request path.

The correct answer depends on the problem.

This chapter teaches you how to choose.

# Intuition

Scaling a database means making it handle more data, more reads, more writes, or more concurrency without violating its reliability and correctness requirements.

A useful analogy is a library.

A small library has:

- one librarian,

- one shelf,

- one catalog.

If only a few visitors come, this works.

But when thousands of visitors arrive, problems appear:

- too many people asking the librarian at once,

- the catalog becomes slow,

- popular books are requested constantly,

- some shelves become crowded,

- returning books may block borrowing,

- the librarian may become overwhelmed.

Possible solutions:

- Make the librarian faster.

This is like vertical scaling.

- Organize books better.

This is like indexing.

- Add more librarians.

This is like adding application servers, but only helps if the catalog and shelves can handle it.

- Add copies of popular books.

This is like caching or read replicas.

- Split the library into branches.

This is like sharding.

- Let visitors self-serve using better catalogs.

This is like query optimization and precomputed views.

The important lesson:

Database scaling is not just “add more computers.”

It is often about reducing unnecessary work, organizing data better, separating reads and writes, and distributing load carefully.

# Core Concept

We will build database scaling in a practical order.

```text
Measure
   ↓
Optimize queries and indexes
   ↓
Reduce unnecessary database work
   ↓
Scale vertically
   ↓
Scale reads with replicas
   ↓
Scale writes/storage with partitioning/sharding
   ↓
Handle hotspots and failure
   ↓
Evaluate trade-offs

```

Do not skip to sharding before understanding indexing and replication.

Sharding is powerful, but it adds major complexity.

## 1. What Is a Bottleneck?

### Simple explanation

A bottleneck is the part of the system that limits overall performance.

### Formal term

Bottleneck.

### Example

If the application server can handle 10,000 requests per second but the database can only handle 1,000 queries per second, the database is the bottleneck.

### Practical use

Before scaling, you must identify the bottleneck.

Common database bottleneck symptoms:

| Symptom | Possible Cause |
| --- | --- |
| Queries take longer as data grows | Missing index, full table scan |
| CPU high | Expensive queries, sorting, joins, compression |
| Disk I/O high | Large scans, poor indexes, insufficient cache |
| Many waiting connections | Connection pool exhaustion |
| Lock timeouts | Contended rows, long transactions |
| Replication lag grows | Write volume exceeds replica capacity |
| One shard overloaded | Hot key or bad shard key |
| Memory high | Large result sets, cached pages, bad queries |

A good system designer does not say:

“The database is slow.”

They ask:

“Slow because of what resource?”

Is it:

- CPU?

- memory?

- disk I/O?

- network?

- locks?

- connections?

- query plan?

- data distribution?

This distinction matters because different causes require different solutions.

## 2. Why Databases Become Bottlenecks

Databases become bottlenecks for several reasons.

### Reason 1: Many requests share the same data store

Application servers can be duplicated.

But if all servers use one database, the database receives the combined load of all servers.

Example:

`10 app servers × 100 queries/sec each = 1,000 queries/sec to one database`

### Reason 2: Reads can be expensive

A read may seem harmless, but reads can be very expensive if they:

- scan large tables,

- join many tables,

- sort huge result sets,

- return too many columns,

- lack indexes,

- request unbounded pages,

- repeat the same query many times.

### Reason 3: Writes can create contention

Writes may need to:

- lock rows,

- update indexes,

- maintain constraints,

- write logs,

- coordinate transactions,

- replicate to other nodes.

If many writes target the same row or table, they can wait on each other.

### Reason 4: Data grows over time

A table with 1,000 rows is easy to scan.

A table with 10 billion rows is not.

As data grows:

- indexes grow,

- queries may touch more pages,

- backups become heavier,

- maintenance becomes slower,

- cache efficiency may drop.

### Reason 5: Access patterns are uneven

Some data is accessed far more than other data.

Examples:

- a celebrity profile,

- a viral post,

- a popular product,

- one large tenant,

- one hot database row,

- one frequently updated counter.

Average load may look fine, but one small part of the database may be overloaded.

### Reason 6: Connection overhead

Database connections are not free.

Each connection may consume:

- memory,

- CPU,

- file descriptors,

- session state,

- transaction resources.

If hundreds of application servers each open hundreds of connections, the database may run out of capacity before it even processes queries.

## 3. Measure Before Scaling

A beginner must learn this rule:

Do not scale blindly. Measure first.

Useful database measurements:

| Metric | What It Tells You |
| --- | --- |
| Query latency | How long queries take |
| p95/p99 query latency | Tail behavior |
| Queries per second | Database throughput |
| Rows scanned | Whether queries are too broad |
| Index usage | Whether indexes are effective |
| CPU utilization | Compute saturation |
| Memory utilization | Cache and connection pressure |
| Disk IOPS | Storage read/write pressure |
| Connection count | Pool saturation |
| Lock wait time | Contention |
| Replication lag | Replica freshness |
| Cache hit rate | How much load is avoided |

Example:

If a query scans 10 million rows to return 20 results, the problem is probably indexing or query design.

If the database CPU is low but disk I/O is high, the problem may be too many page reads.

If connections are exhausted, adding more application servers without fixing connection behavior will hurt.

Measurement turns guessing into engineering.

# Vertical Scaling

## 4. What Is Vertical Scaling?

### Simple explanation

Vertical scaling means making one machine bigger.

### Formal term

Vertical scaling, scale up.

### Example

Change the database server from:

`2 CPU cores, 8 GB RAM, 100 GB disk`

to:

`32 CPU cores, 128 GB RAM, 2 TB SSD`

### Architecture

Before:

- [App Server]

- |

- v

- [Small Database Server]

After:

- [App Server]

- |

- v

- [Bigger Database Server]

### Advantages

- simple,

- no application changes,

- no data redistribution,

- often fastest initial fix,

- preserves strong consistency easily.

### Disadvantages

- limited by hardware maximum,

- single point of failure remains,

- can become expensive,

- does not solve all bottleneck types,

- may require downtime depending on environment.

### When useful

Vertical scaling is useful when:

- the system is still relatively small,

- the database is underpowered,

- you need a quick emergency fix,

- the workload benefits from more CPU/RAM/SSD,

- you are not ready for distributed complexity.

### When not enough

Vertical scaling may not be enough when:

- data exceeds one machine’s practical storage,

- write throughput exceeds one machine’s capacity,

- availability requirements demand redundancy,

- one hot key overloads one partition,

- network or I/O limits are reached.

Important beginner lesson:

Vertical scaling buys time, but it does not remove architectural limits.

# Query Optimization and Indexing

Before adding replicas or shards, often the best scaling move is to make the database do less unnecessary work.

## 5. Indexes as a Scaling Tool

From Chapter 5, you learned that indexes speed up reads.

In scaling, indexes are often the first major lever.

### Example

Suppose the common query is:

```text
SELECT task_id, title, status, due_at
FROM tasks
WHERE owner_user_id = 42
  AND status = 'open'
  AND deleted_at IS NULL
ORDER BY created_at DESC
LIMIT 20;

```

Without a useful index, the database may scan many rows.

With an index like:

`(owner_user_id, status, deleted_at, created_at)`

the database can jump directly to relevant rows.

### Why this scales the database

A good index can reduce:

- rows scanned,

- CPU usage,

- disk I/O,

- query latency,

- lock duration,

- connection occupancy time.

If each query becomes 100x faster, the same database can often handle much more traffic.

### Index trade-off

Indexes cost writes.

Every insert, update, or delete may need to update indexes.

So do not add indexes blindly.

Add indexes for frequent, important access patterns.

## 6. Avoiding Expensive Query Patterns

Many database bottlenecks are caused by poor query patterns.

Common expensive patterns:

### Pattern 1: SELECT *

Bad:

```text
SELECT *
FROM tasks
WHERE owner_user_id = 42;

```

Why bad?

- returns unnecessary columns,

- increases network traffic,

- increases memory usage,

- may prevent covering indexes,

- makes schema changes riskier.

Better:

```text
SELECT task_id, title, status, due_at, updated_at
FROM tasks
WHERE owner_user_id = 42;

```

### Pattern 2: Unbounded lists

Bad:

```text
SELECT *
FROM tasks
WHERE owner_user_id = 42;

```

If the user has 100,000 tasks, this returns too much data.

Better:

```text
SELECT ...
FROM tasks
WHERE owner_user_id = 42
ORDER BY created_at DESC
LIMIT 20;

```

API pagination and database LIMIT must work together.

### Pattern 3: N+1 queries

Example:

Application fetches 20 tasks:

`SELECT * FROM tasks WHERE owner_user_id = 42 LIMIT 20;`

Then for each task, it fetches the owner separately:

- SELECT * FROM users WHERE user_id = 1;

- SELECT * FROM users WHERE user_id = 2;

- ...

This creates many small queries.

Better:

- join when appropriate,

- batch fetch with IN,

- cache reference data,

- denormalize if read patterns justify it.

Example batch:

```text
SELECT *
FROM users
WHERE user_id IN (1,2,3,4,5);

```

### Pattern 4: Sorting huge result sets

Bad:

```text
SELECT *
FROM tasks
WHERE owner_user_id = 42
ORDER BY title;

```

If there are millions of matching rows and no supporting index, sorting can be expensive.

Better:

- paginate,

- use indexed sort order,

- restrict sort fields,

- precompute common views if necessary.

### Pattern 5: Long transactions

Bad:

- BEGIN

- read user

- call external API

- update task

- send email

- update analytics

- COMMIT

Why bad?

- locks held longer,

- connection held longer,

- failure recovery more complex,

- concurrency reduced.

Better:

- keep transactions short,

- move slow side effects outside the transaction,

- use queues for non-critical work.

## 7. Connection Pooling

### Simple explanation

A connection pool is a reusable set of database connections maintained by the application or a proxy.

### Formal term

Connection pooling.

### Why needed

Opening a database connection can be expensive.

It may involve:

- TCP connection,

- authentication,

- memory allocation,

- session setup,

- transaction state.

If every request opens a new connection, the database may waste time managing connections.

### Example

Without pooling:

```text
Request 1 → open DB connection → query → close
Request 2 → open DB connection → query → close
Request 3 → open DB connection → query → close

```

With pooling:

- Request 1 → borrow connection from pool → query → return connection

- Request 2 → borrow connection from pool → query → return connection

### Architecture

- [App Server]

- |

- | connection pool

- v

- [Database]

Or with a pooler:

- [App Server 1] --\

- [App Server 2] ---+--> [Connection Pooler] --> [Database]

- [App Server 3] --/

### Benefits

- reduces connection setup overhead,

- limits concurrent database connections,

- improves latency,

- protects database from connection storms.

### Risks

- pool too small: requests wait,

- pool too large: database overloaded,

- leaked connections: pool exhaustion,

- long transactions: connections held too long.

### Beginner rule

Application servers should have bounded database connection pools.

More application servers do not automatically mean more database capacity.

# Replication

Now we move from making one database faster to copying data across multiple databases.

## 8. What Is Replication?

### Simple explanation

Replication means copying data from one database to another so multiple database servers have the same or nearly the same data.

### Formal term

Database replication.

### Why replication exists

Replication helps with:

- read scaling,

- availability,

- disaster recovery,

- backup offloading,

- geographic distribution.

### Basic roles

- Primary database: accepts writes

- Replica database: receives copied data from primary

Sometimes primary is called:

- leader,

- master,

- writer.

Sometimes replica is called:

- follower,

- standby,

- reader.

For neutral language, use:

`primary / replica`

## 9. Primary and Replica Architecture

### Before replication

- [App Server]

- |

- v

- [One Database]

All reads and writes hit one database.

### After replication

- [App Server]

- |

- +--> writes --> [Primary DB]

- |                   |

- |                   | replication

- |                   v

- +--> reads  --> [Replica DB]

More explicit:

- Clients

- |

- v

- App Servers

- |

- +--> Write requests --> Primary Database

- |                           |

- |                           | replicate changes

- |                           v

- +--> Read requests  --> Replica Database 1

- Replica Database 2

## 10. How Replication Works Conceptually

The primary database records changes.

These changes are sent to replicas.

Replicas apply the changes.

Conceptual flow:

```text
Client writes task
   ↓
Primary inserts row
   ↓
Primary writes change log
   ↓
Replica reads change log
   ↓
Replica applies insert
   ↓
Replica now contains task

```

The exact mechanism depends on the database.

But the important idea is:

Writes happen on the primary. Changes are copied to replicas.

## 11. Synchronous vs Asynchronous Replication

Replication can be synchronous or asynchronous.

### Asynchronous replication

The primary does not wait for replicas to confirm before responding to the client.

Flow:

```text
Client → Primary
Primary commits locally
Primary responds to client
Replicas apply changes later

```

Advantages:

- lower write latency,

- better throughput,

- simpler failover behavior in some systems.

Disadvantages:

- replicas may lag,

- if primary crashes immediately after commit, a replica may not have the latest data,

- possible data loss during failure.

Use when:

- read scaling is important,

- some replication lag is acceptable,

- write latency matters.

### Synchronous replication

The primary waits for at least one replica to confirm receipt or commit before responding.

Flow:

```text
Client → Primary
Primary writes
Replica confirms
Primary responds

```

Advantages:

- stronger durability,

- less chance of losing committed writes,

- better consistency guarantees.

Disadvantages:

- higher write latency,

- replica failure can block writes unless configured carefully,

- more complex operations.

Use when:

- data loss is unacceptable,

- financial or critical records require strong durability.

### Semi-synchronous, conceptually

Some systems wait for confirmation from at least one replica but may relax behavior under failure.

You do not need deep details now.

The important trade-off:

Stronger durability often costs write latency and availability.

## 12. Read Replicas

### Simple explanation

A read replica is a copy of the database used to serve read queries.

### Purpose

Read replicas reduce load on the primary by moving reads elsewhere.

### Example

Before:

- Primary handles:

- - 100 writes/sec

- - 1,000 reads/sec

After:

- Primary handles:

- - 100 writes/sec

- - some critical reads

- Replica 1 handles:

- - 400 reads/sec

- Replica 2 handles:

- - 400 reads/sec

### Architecture

- App Servers

- |

- | writes

- v

- Primary DB

- |

- | replication

- +--> Replica DB 1

- +--> Replica DB 2

- +--> Replica DB 3

### Benefits

- scales read-heavy workloads,

- improves availability,

- allows backups from replicas,

- can place replicas closer to users,

- reduces primary load.

### Limitations

- does not scale writes,

- replicas may be stale,

- application must decide which reads go to replicas,

- failover may promote a replica,

- consistency becomes more complex.

## 13. Replication Lag

### Simple explanation

Replication lag is the delay between a write on the primary and that write appearing on a replica.

### Example

- 10:00:00.000 User updates profile on primary

- 10:00:00.050 Primary responds success

- 10:00:00.200 Replica receives update

Between 0.050 and 0.200, a read from the replica may show old data.

### Why lag happens

Causes:

- network delay,

- replica busy,

- large write bursts,

- expensive replica apply operations,

- replica hardware slower than primary,

- replication backlog.

### User-visible problem

User updates their display name:

- Primary: name = "Alice"

- Replica: name = "Old Alice"

User immediately reloads profile.

The app reads from replica and sees old name.

User thinks:

“Did my save fail?”

This is a classic scaling bug.

## 14. Read-Your-Own-Writes Consistency

### Simple explanation

Read-your-own-writes consistency means:

After a user makes a change, that user should see their own change when they read again.

### Problem with replicas

If writes go to primary but reads go to lagging replica, the user may not see their own write.

### Mitigations

#### Option 1: Read from primary after recent writes

For a short period after a user writes, route their reads to primary.

Example:

- User updates task

- Next 2 seconds: user's task reads go to primary

Advantages:

- simple.

Disadvantages:

- increases primary load,

- requires tracking recent writes.

#### Option 2: Use version tokens

The write response includes a version:

```text
{
  "task_id": 123,
  "version": 17
}

```

The client sends that version on subsequent reads:

`GET /tasks/123?min_version=17`

The system ensures the replica has at least version 17.

If not, it reads from primary or waits.

Advantages:

- precise.

Disadvantages:

- more complex.

#### Option 3: Session consistency

Within a user session, route reads to a replica that is known to be caught up enough.

Advantages:

- good user experience.

Disadvantages:

- requires session-aware routing or replica tracking.

#### Option 4: Accept eventual consistency

For some data, temporary staleness is acceptable.

Examples:

- like counts,

- view counts,

- non-critical profile fields,

- analytics.

Not acceptable for:

- payment confirmation,

- password change,

- critical order status,

- legal records.

Lesson:

Replication helps scale reads, but it forces you to think about freshness.

# Partitioning and Sharding

Replication copies the same data to multiple databases.

Partitioning and sharding split data into pieces.

This is necessary when one database cannot store or handle all writes.

## 15. What Is Partitioning?

### Simple explanation

Partitioning means dividing a large dataset into smaller pieces.

### Formal term

Partitioning.

### Example

Instead of one huge `tasks` table, split tasks by:

- user,

- date,

- region,

- tenant,

- status,

- hash range.

### Logical partitioning

A single database server may still store partitions, but the table is internally divided.

Example:

- tasks_2026_01

- tasks_2026_02

- tasks_2026_03

Benefits:

- easier maintenance,

- faster queries if partition pruning works,

- easier archival,

- smaller indexes per partition.

But logical partitioning on one server does not solve single-machine capacity limits.

## 16. What Is Sharding?

### Simple explanation

Sharding means distributing partitions of data across multiple database servers.

### Formal term

Shard.

### Example

- Shard 1: users 0–33

- Shard 2: users 34–66

- Shard 3: users 67–99

Each shard is a separate database server or cluster.

### Architecture

- App Server

- |

- v

- Shard Router

- |

- +--> Shard 1 Database

- +--> Shard 2 Database

- +--> Shard 3 Database

### Why shard?

Sharding can scale:

- storage capacity,

- write throughput,

- read throughput,

- connection capacity,

- operational isolation.

### Why sharding is hard

Sharding introduces complexity:

- where does each row live?

- how do queries find the right shard?

- how do joins across shards work?

- how do transactions spanning shards work?

- how do you rebalance data?

- what if one shard becomes hot?

- how do you back up and restore?

- how do you migrate schema?

Sharding is powerful, but it should not be your first reflex.

## 17. Shard Keys

### Simple explanation

A shard key determines which shard a piece of data belongs to.

### Formal term

Shard key.

### Example

For tasks, possible shard keys:

- task_id

- owner_user_id

- project_id

- tenant_id

- region

### Good shard key properties

A good shard key should:

- distribute load evenly,

- match common access patterns,

- avoid hotspots,

- allow most queries to target one shard,

- be stable over time,

- support growth.

## 18. Hash Sharding

### Simple explanation

Hash the shard key and map the result to a shard.

Example:

`shard = hash(user_id) % number_of_shards`

If there are 3 shards:

- hash(alice) % 3 = 0 → Shard 0

- hash(bob) % 3 = 2 → Shard 2

### Advantages

- even distribution,

- simple to implement,

- avoids range skew.

### Disadvantages

- range queries become difficult,

- resharding changes mapping and may require moving lots of data,

- queries without shard key may need to hit all shards.

### Good for

- user-based partitioning,

- tenant-based partitioning,

- key-value access patterns.

## 19. Range Sharding

### Simple explanation

Assign shards based on ranges.

Example:

- Shard 1: user_id 0–999,999

- Shard 2: user_id 1,000,000–1,999,999

- Shard 3: user_id 2,000,000–2,999,999

Or time ranges:

- Shard 2026-08

- Shard 2026-09

- Shard 2026-10

### Advantages

- range queries easier,

- time-based archival easier,

- predictable placement.

### Disadvantages

- hot ranges possible,

- monotonic keys can concentrate writes on one shard,

- rebalancing may be complex.

### Example problem

If user IDs are auto-incrementing and new users always get higher IDs, the last shard may receive all new writes.

That creates a hot shard.

## 20. Directory-Based Sharding

### Simple explanation

A lookup service or directory says where each entity lives.

Example:

- user_id 42 → shard 3

- user_id 99 → shard 1

### Advantages

- flexible placement,

- easier targeted resharding,

- can optimize for hotspots.

### Disadvantages

- directory becomes critical dependency,

- extra lookup,

- more operational complexity.

## 21. Choosing a Shard Key: Examples

### TaskTracker

Possible shard key:

`owner_user_id`

Why?

Most queries are:

- Give me my tasks.

- Update my task.

- List my projects.

If tasks are stored by owner, common queries hit one shard.

Risk:

A user with millions of tasks may create a hot shard.

Mitigation:

- sub-shard large users,

- separate archives,

- cache hot user data,

- use tenant/user grouping carefully.

### Chat system

Possible shard key:

`conversation_id`

Why?

Messages are usually read by conversation.

If shard by sender, a conversation’s messages may scatter across shards.

If shard by conversation, all messages for that conversation live together.

Risk:

A huge group chat may become hot.

Mitigation:

- sub-shard by time,

- cache recent messages,

- split archive,

- rate limit giant conversations.

### IoT sensor data

Possible shard key:

`device_id + time bucket`

Why?

Writes arrive continuously from many devices.

Time bucketing helps archival and range queries.

Risk:

One device may become very noisy.

Mitigation:

- hash device_id,

- separate hot devices,

- batch writes,

- use time-series store.

### Global e-commerce orders

Possible shard key:

`tenant_id or region or user_id`

Why?

Depends on access patterns.

If merchants mostly query their own orders, tenant_id may be good.

If users query their own orders, user_id may be good.

If legal/data residency matters, region may be required.

## 22. Cross-Shard Queries

Sharding makes single-shard queries efficient.

But global queries become harder.

Example:

```text
SELECT COUNT(*)
FROM tasks
WHERE status = 'overdue';

```

If tasks are sharded by user, this query may need to run on every shard and combine results.

This can be slow and expensive.

### Mitigations

- maintain aggregate tables,

- use search/analytics index,

- precompute counts,

- restrict global queries,

- route to read-only replicas or data warehouse,

- design API to avoid unbounded global scans.

Important lesson:

Sharding optimizes for known access patterns. It makes unknown or global access patterns harder.

## 23. Cross-Shard Transactions

Transactions spanning multiple shards are difficult.

Example:

`Transfer money from user A to user B`

If user A and user B live on different shards, the transaction touches two databases.

Coordinating atomic commit across databases is complex.

### Approaches

#### 1. Avoid cross-shard transactions

Design shard key so related data lives together.

Example:

- shard by account_group,

- shard by tenant,

- shard by conversation.

#### 2. Use saga pattern

Break transaction into steps with compensating actions.

Example:

Debit A

If success, credit B

If credit fails, compensate debit A

#### 3. Use distributed transaction protocols

Two-phase commit, three-phase commit, consensus-based systems.

These are powerful but complex.

Beginner takeaway:

Prefer data models and shard keys that keep related transactions on one shard.

## 24. Hot Partitions and Hot Keys

### Simple explanation

A hot partition is a shard or partition receiving disproportionate traffic.

A hot key is a specific key receiving disproportionate traffic.

### Examples

- one celebrity user,

- one viral post,

- one popular product,

- one large tenant,

- one global counter row,

- one frequently updated configuration row.

### Why dangerous

Even if total system load is fine, one shard may be overwhelmed while others are idle.

Example:

- Shard 1: 10 requests/sec

- Shard 2: 10 requests/sec

- Shard 3: 10,000 requests/sec

Shard 3 becomes the bottleneck.

### Mitigations

#### 1. Better shard key

Choose a key that distributes load.

#### 2. Sub-sharding

Split a hot entity into smaller pieces.

Example:

Instead of one row:

`post_likes:post_123 = 1000000`

Use buckets:

post_likes:post_123:bucket_0

post_likes:post_123:bucket_1

...

post_likes:post_123:bucket_9

Updates randomly choose a bucket.

Reads sum buckets.

#### 3. Caching

Serve frequent reads from cache.

#### 4. Replication

Add replicas for hot read shards.

#### 5. Rate limiting

Protect the hot shard from abusive traffic.

#### 6. Precomputation

Compute aggregates asynchronously.

#### 7. Isolate hot entities

Put known large tenants or viral content in dedicated shards.

## 25. Resharding

### Simple explanation

Resharding means moving data from one shard arrangement to another.

### Why needed

- shard grows too large,

- shard becomes hot,

- number of shards changes,

- business requirements change,

- hash modulo changes when shard count changes.

### Example

Current:

`hash(user_id) % 3`

Moving to:

`hash(user_id) % 6`

Many users may map to different shards.

Data must move.

### General migration strategy

- Add new shards.

- Double-write or stream changes.

- Backfill old data to new shards.

- Verify consistency.

- Switch reads gradually.

- Stop old writes.

- Clean up.

This is operationally difficult.

Beginner lesson:

Choose shard keys and growth plans carefully because moving data later is expensive.

# Scaling Reads and Writes Separately

A crucial system design skill is asking:

Is the bottleneck reads or writes?

Different answers lead to different solutions.

## 26. Scaling Reads

Read scaling techniques:

- indexing,

- query optimization,

- caching,

- read replicas,

- CDN for static assets,

- precomputed views,

- denormalization,

- search indexes,

- pagination,

- reducing payload size.

Read-heavy systems often benefit first from replicas and caching.

## 27. Scaling Writes

Write scaling techniques:

- vertical scaling,

- better write batching,

- reducing index count,

- shorter transactions,

- asynchronous side effects,

- partitioning/sharding,

- queue buffering,

- idempotent writes,

- eventual consistency where acceptable,

- separate hot writers,

- time-based partitioning.

Write scaling is harder because writes change shared state.

You cannot simply copy writes to many primaries without coordination unless the system is designed for multi-primary conflict resolution.

## 28. Write-Heavy Systems

Examples:

- logs,

- metrics,

- IoT events,

- clickstream,

- chat messages,

- trading events.

Common patterns:

- append-only writes,

- partition by time,

- batch inserts,

- compress data,

- move old data to cheaper storage,

- use queues to absorb bursts,

- avoid unnecessary indexes,

- use stores optimized for writes.

Example architecture:

- Producers

- |

- v

- Message Queue

- |

- v

- Batch Writers

- |

- v

- Time-Partitioned Storage

## 29. Read-Heavy Systems

Examples:

- news sites,

- product catalogs,

- social feeds,

- documentation,

- video metadata.

Common patterns:

- caching,

- replicas,

- precomputation,

- CDN,

- denormalization,

- search indexes.

Example architecture:

- Clients

- |

- v

- Load Balancer

- |

- v

- App Servers

- |

- +--> Cache

- |

- +--> Read Replicas

- ^

- |

- Primary DB

# Database Caching Strategies

You will study caching deeply in the next major topic, but database-related caching belongs here too.

## 30. Query Result Caching

Store the result of an expensive query.

Example:

- Key: tasks:user_42:status_open:page_1

- Value: serialized task list

- TTL: 30 seconds

Advantages:

- avoids repeated expensive queries.

Disadvantages:

- stale data,

- many variants,

- cache invalidation complexity,

- memory usage.

Use carefully.

## 31. Object Caching

Cache individual objects.

Example:

- task:123 → task JSON

- user:42 → user profile

Often better than query result caching because objects are reusable across endpoints.

## 32. Read-Through Cache

The application asks the cache for data.

If cache misses, the cache loads from database.

Conceptual:

- App → Cache

- Cache miss → Cache reads DB → Cache stores → Cache returns

Advantages:

- simpler application code.

Disadvantages:

- cache becomes more intelligent and complex.

## 33. Cache-Aside

Application checks cache first.

If miss, application reads database and writes cache.

- App → Cache

- Miss → App reads DB → App writes Cache → App returns

This is common and easier to reason about initially.

## 34. Write Patterns and Cache Invalidation

When data changes, cache may become stale.

Common strategies:

### Delete cache after write

- Update DB

- Delete cache key

Next read repopulates cache.

Often safer than updating cache directly.

### Update cache after write

- Update DB

- Update cache

Can be faster but riskier due to race conditions.

### TTL expiry

`Cache expires after N seconds`

Simple but allows stale reads.

### Event-based invalidation

`DB change → event → invalidate cache`

More complex but scalable.

Beginner rule:

Caching reduces database read load, but invalidation is one of the hardest problems in computer science.

# Request Flows

Let us trace important flows in scaled database architectures.

## Flow 1: Write with Primary and Async Replica

Architecture:

- App Server

- |

- v

- Primary DB

- |

- v

- Replica DB

Steps:

- 1. Client sends POST /tasks

- 2. App server validates request

- 3. App server opens transaction

- 4. Primary inserts task

- 5. Primary commits

- 6. Primary responds to app server

- 7. App server returns 201 Created to client

- 8. Replica receives change asynchronously

- 9. Replica applies change

Failure cases:

- primary commit fails → client gets error,

- primary responds but replica lags → future replica reads may be stale,

- primary crashes after commit but before replication → possible data loss if async,

- network partition between primary and replica → replication pauses.

## Flow 2: Read from Replica

- 1. Client sends GET /tasks

- 2. App server authenticates user

- 3. App server decides to read from replica

- 4. Replica executes query

- 5. Replica returns rows

- 6. App server returns JSON

Failure cases:

- replica down → route to another replica or primary,

- replica stale → user may see old data,

- replica overloaded → latency increases,

- replication lag high → freshness problem.

## Flow 3: Read-Your-Own-Write with Replica

- 1. User updates task

- 2. App writes to primary

- 3. Primary returns version 17

- 4. App stores version 17 in session or returns to client

- 5. User immediately loads task list

- 6. App checks if replica has version ≥ 17

- 7. If yes, read replica

- 8. If no, read primary or wait briefly

This avoids the “my save disappeared” problem.

## Flow 4: Sharded Write

- 1. Client creates task for user 42

- 2. App server computes shard = hash(42) % N

- 3. App server routes write to Shard 2

- 4. Shard 2 inserts task

- 5. Shard 2 responds

- 6. App server returns success

Failure cases:

- shard router down,

- shard unavailable,

- shard hot,

- mapping stale during resharding,

- cross-shard constraint violation.

## Flow 5: Sharded Read

- 1. Client requests tasks for user 42

- 2. App server computes shard from user_id

- 3. App server queries Shard 2

- 4. Shard 2 returns tasks

- 5. App server responds

If query lacks shard key:

`GET /tasks?status=open`

and shards are by user, the app may need to query all shards and merge results.

That is expensive.

# Simple Example: From One DB to Replicas

Start with:

- [App]

- |

- v

- [DB]

Problem:

`Reads are overwhelming DB.`

Add one replica:

- [App]

- |

- +--> writes --> [Primary DB]

- |                   |

- |                   v

- +--> reads ---> [Replica DB]

Now reads can use replica.

But if writes are the bottleneck, replicas do not help much.

# Simple Example: From One DB to Shards

Start with:

- [App]

- |

- v

- [DB]

Problem:

`One DB cannot store all data or handle all writes.`

Shard by user:

- [App]

- |

- v

- [Shard Router]

- |

- +--> [DB Shard 1: users 0-33]

- +--> [DB Shard 2: users 34-66]

- +--> [DB Shard 3: users 67-99]

Now writes and storage are distributed.

But global queries become harder.

# Practical Example: TaskTracker Scaling Path

Let us walk through realistic growth.

## Stage 1: Small System

- 1,000 users

- 1 app server

- 1 database

Likely enough.

Focus on:

- correct schema,

- basic indexes,

- backups,

- monitoring.

## Stage 2: Growing System

- 100,000 users

- multiple app servers

- 1 database

Possible issues:

- database connections,

- slow queries,

- repeated reads.

Solutions:

- add indexes,

- use connection pooling,

- add cache for hot reads,

- optimize N+1 queries,

- monitor database.

Architecture:

- Clients

- |

- v

- Load Balancer

- |

- +--> App Server 1

- +--> App Server 2

- |

- v

- Cache

- |

- v

- Database

## Stage 3: Read-Heavy System

- 1,000,000 users

- mostly reads

- some writes

Solutions:

- read replicas,

- caching,

- precomputed feeds/views,

- CDN for static assets.

Architecture:

- Clients

- |

- v

- Load Balancer

- |

- +--> App Servers

- |

- +--> Cache

- |

- +--> Read Replicas

- ^

- |

- Primary DB

## Stage 4: Write-Heavy or Storage-Heavy System

- 10,000,000 users

- large task history

- high write volume

Solutions:

- sharding,

- time-based partitioning,

- archival storage,

- queues for non-critical writes,

- separate analytics store.

Architecture:

- Clients

- |

- v

- API Layer

- |

- v

- Shard Router

- |

- +--> Shard 1 (Primary + Replicas)

- +--> Shard 2 (Primary + Replicas)

- +--> Shard 3 (Primary + Replicas)

- |

- +--> Search/Index Store

- +--> Analytics Warehouse

- +--> Object Storage for attachments

# Failure Scenario

Database scaling introduces new failure modes.

Let us examine them carefully.

## Failure 1: Primary Database Crashes

Architecture:

```text
App → Primary DB
        |
        v
     Replica DB

```

Effect:

- writes fail,

- reads from primary fail,

- reads from replica may continue if application routes there.

Mitigation:

- automatic failover,

- promote replica to primary,

- update routing,

- health checks,

- monitoring/alerting.

Risk:

If replication was asynchronous, the promoted replica may be missing recent writes.

This is a durability/availability trade-off.

## Failure 2: Replica Crashes

Effect:

- reads routed to that replica fail or become slow,

- primary may continue accepting writes.

Mitigation:

- route reads to other replicas,

- remove crashed replica from pool,

- provision replacement replica,

- monitor replication lag.

Replica failure is usually less severe than primary failure, but it reduces read capacity and redundancy.

## Failure 3: Replication Lag Grows

Effect:

- users may see stale data,

- analytics may be delayed,

- read-your-own-writes may fail,

- failover may lose more data if primary crashes.

Causes:

- write burst,

- slow replica hardware,

- network congestion,

- expensive replica operations,

- large transactions.

Mitigation:

- throttle writes,

- add replicas,

- improve replica hardware,

- batch replication,

- route critical reads to primary,

- alert on lag threshold.

## Failure 4: Network Partition Between Primary and Replica

Example:

- Primary can talk to App

- Replica can talk to App

- Primary cannot talk to Replica

Effect:

- replication stops,

- replica becomes stale,

- system must decide whether to continue writes.

Possible policies:

- continue writing to primary and accept lag,

- block writes to preserve consistency,

- degrade non-critical reads.

This is a distributed systems trade-off.

You will study it more deeply later.

## Failure 5: Connection Pool Exhaustion

Symptoms:

- requests wait for DB connection,

- API latency spikes,

- timeouts increase,

- database may show many idle or active connections.

Causes:

- too many app servers,

- pool size too large,

- slow queries holding connections,

- connection leaks,

- long transactions.

Mitigation:

- reduce query time,

- tune pool size,

- use pooler/proxy,

- enforce statement timeouts,

- fix leaks,

- limit concurrent work per request.

## Failure 6: Hot Shard Overload

Symptoms:

- one shard CPU/I/O high,

- other shards idle,

- requests for one user/product/post slow.

Causes:

- bad shard key,

- viral content,

- large tenant,

- skewed access pattern.

Mitigation:

- sub-shard,

- cache hot key,

- isolate hot tenant,

- rate limit,

- replicate reads,

- redesign shard key.

## Failure 7: Bad Migration Locks Table

Scenario:

You add a column or index to a huge table.

The database locks writes or consumes heavy I/O.

Effect:

- production slows or stops.

Mitigation:

- online schema migration tools,

- phased migrations,

- backfills in batches,

- maintain backward compatibility,

- test on staging,

- schedule low-traffic windows if needed.

## Failure 8: Disk Full

Effect:

- writes fail,

- database may become read-only,

- replication may stop,

- recovery can be urgent.

Mitigation:

- storage monitoring,

- alerts before full,

- retention policies,

- archival,

- compression,

- capacity planning,

- automatic expansion where safe.

## Failure 9: Cross-Shard Query Storm

A dashboard runs:

- SELECT COUNT(*)

- FROM tasks

- WHERE status = 'open'

across 100 shards.

Effect:

- all shards overloaded,

- latency spikes,

- operational dashboard harms production traffic.

Mitigation:

- precompute aggregates,

- use analytics warehouse,

- rate limit admin queries,

- route global queries to replicas,

- cache dashboard results.

# Trade-Offs

Database scaling is a sequence of trade-offs.

## Trade-Off 1: Optimize First vs Add Infrastructure

### Optimize first

Advantages:

- cheaper,

- faster to implement,

- reduces unnecessary load,

- often solves problem.

Disadvantages:

- may not be enough at extreme scale,

- requires engineering time and measurement.

### Add infrastructure

Advantages:

- can handle larger load,

- improves availability,

- enables growth.

Disadvantages:

- more cost,

- more complexity,

- more failure modes.

Rule:

Fix inefficient queries before buying expensive hardware.

But do not delay necessary infrastructure when measurements show real limits.

## Trade-Off 2: Vertical Scaling vs Horizontal Scaling

### Vertical

Advantages:

- simple,

- no data redistribution,

- preserves single-node consistency.

Disadvantages:

- limited,

- single point of failure,

- expensive at high end.

### Horizontal

Advantages:

- more scalable,

- better fault tolerance potential,

- can distribute load.

Disadvantages:

- complex,

- consistency challenges,

- operational overhead.

When to use:

- small/medium systems: vertical often okay.

- large systems: horizontal often necessary.

## Trade-Off 3: Replication vs Sharding

### Replication

Copies same data.

Advantages:

- easier read scaling,

- improves availability,

- simpler than sharding.

Disadvantages:

- does not solve write scaling,

- does not solve single-shard storage limit,

- lag/consistency issues.

### Sharding

Splits data.

Advantages:

- scales writes and storage,

- isolates load.

Disadvantages:

- complex routing,

- cross-shard queries hard,

- rebalancing hard,

- hotspots possible.

Rule:

Use replication for read scaling and availability. Use sharding when one database cannot handle writes/storage or when isolation is required.

## Trade-Off 4: Synchronous vs Asynchronous Replication

### Synchronous

Advantages:

- stronger durability,

- less data loss risk.

Disadvantages:

- higher write latency,

- replica failures can affect writes.

### Asynchronous

Advantages:

- lower write latency,

- better throughput.

Disadvantages:

- replication lag,

- possible data loss on primary failure.

Decision depends on data criticality.

Payments may prefer stronger durability.

Analytics events may tolerate async.

## Trade-Off 5: Strong Consistency vs Availability/Performance

Strong consistency:

Reads see the latest committed writes.

Benefits:

- simpler user expectations,

- safer for critical data.

Costs:

- may reduce availability during partitions,

- may increase latency,

- may limit scaling.

Eventual consistency:

Reads may see older data temporarily, but converge later.

Benefits:

- better availability,

- better scale,

- lower latency.

Costs:

- stale reads,

- more complex UX,

- not suitable for all data.

Examples:

| Data | Better Default |
| --- | --- |
| Bank balance | Strong consistency |
| Order payment status | Strong or carefully reconciled |
| Social like count | Eventual consistency |
| Product catalog browse | Eventual consistency often okay |
| User password change | Strong consistency |
| Analytics dashboard | Eventual consistency |

## Trade-Off 6: More Indexes vs Write Performance

More indexes:

- faster reads,

- slower writes,

- more storage.

Fewer indexes:

- faster writes,

- less storage,

- slower reads.

Choose based on access pattern.

## Trade-Off 7: Cache vs Database Authority

Cache:

- fast,

- reduces DB load,

- can be stale,

- adds invalidation complexity.

Database:

- authoritative,

- slower,

- durable,

- simpler consistency if no cache.

Use cache for reads that tolerate slight staleness and benefit from speed.

## Trade-Off 8: Single Source of Truth vs Multiple Stores

Single database:

- simpler consistency,

- easier transactions,

- operational bottleneck.

Multiple stores:

- optimized access patterns,

- better scale,

- more complexity,

- reconciliation needed.

Example:

- Primary DB = source of truth

- Search index = derived copy

- Cache = derived copy

- Analytics warehouse = derived copy

Every derived copy needs freshness rules.

# Common Beginner Mistakes

## Mistake 1: Adding Application Servers When Database Is Bottleneck

More app servers can increase database load.

If the database is already saturated, this makes things worse.

## Mistake 2: Sharding Too Early

Sharding adds major complexity.

Before sharding, try:

- indexing,

- query optimization,

- caching,

- replicas,

- vertical scaling,

- data archival.

## Mistake 3: Using Replicas to Scale Writes

Replicas usually help reads.

Writes still go to primary unless using complex multi-primary setups.

## Mistake 4: Ignoring Replication Lag

A user writes, then reads from replica, and sees old data.

This can make the product feel broken.

## Mistake 5: Choosing a Bad Shard Key

Examples of bad shard keys:

- monotonically increasing ID for range sharding,

- status field with few values,

- country field with huge skew,

- tenant field where one tenant dominates.

A bad shard key creates hotspots.

## Mistake 6: No Monitoring

You cannot scale what you cannot measure.

At minimum monitor:

- query latency,

- error rate,

- connections,

- CPU,

- disk I/O,

- replication lag,

- lock waits,

- cache hit rate.

## Mistake 7: Long Transactions

Long transactions hold locks and connections.

They reduce concurrency and can cascade into timeouts.

## Mistake 8: Selecting All Columns and All Rows

Unbounded queries destroy scalability.

Always paginate and select needed fields.

## Mistake 9: Treating Cache as Source of Truth

If cache is lost, data should not be lost.

The database remains authoritative unless explicitly designed otherwise.

## Mistake 10: Forgetting Backups and Restore Testing

A scaled database is useless if you cannot recover it.

Test restores regularly.

## Mistake 11: Ignoring Schema Migrations

Large tables make migrations dangerous.

Plan for online migration and backward compatibility.

## Mistake 12: Copying Big Tech Sharding Strategies

A company with 1 billion users may shard by many dimensions.

Your system with 100,000 users may not need that.

Understand the problem before copying the solution.

# Deep Dive

Now we go deeper into important scaling patterns.

## Deep Dive 1: The Database Scaling Ladder

A practical ladder:

- 1. Measure

- 2. Fix slow queries

- 3. Add/adjust indexes

- 4. Paginate and limit payloads

- 5. Reduce N+1 queries

- 6. Use connection pooling

- 7. Add caching

- 8. Scale vertically

- 9. Add read replicas

- 10. Partition large tables

- 11. Archive old data

- 12. Shard by access pattern

- 13. Separate stores for separate workloads

- 14. Use queues for write bursts

- 15. Consider multi-region or distributed database

Do not jump to step 12 if step 3 would solve the problem.

## Deep Dive 2: Read-Heavy vs Write-Heavy Decision Tree

- Is database slow?

- |

- +-- Yes

- |

- +-- Are reads dominating?

- |      |

- |      +-- Yes

- |      |     +-- Add indexes

- |      |     +-- Cache hot reads

- |      |     +-- Add read replicas

- |      |     +-- Precompute views

- |      |

- |      +-- No

- |            +-- Are writes dominating?

- |                   |

- |                   +-- Yes

- |                   |     +-- Shorten transactions

- |                   |     +-- Reduce indexes

- |                   |     +-- Batch writes

- |                   |     +-- Use queues

- |                   |     +-- Shard by write key

- |                   |

- |                   +-- No

- |                         +-- Check connections/locks/hardware

This tree is not exhaustive, but it trains the right instinct.

## Deep Dive 3: Partitioning by Time

Time-based partitioning is extremely useful for append-heavy data.

Example:

- messages_2026_08

- messages_2026_09

- messages_2026_10

Advantages:

- old partitions can be archived,

- queries often target recent time ranges,

- easier retention policies,

- smaller indexes per partition.

Disadvantages:

- cross-time queries may touch many partitions,

- hot current partition possible,

- requires routing logic.

Good for:

- logs,

- metrics,

- events,

- chat history,

- audit trails.

## Deep Dive 4: Partitioning by Tenant

Multi-tenant systems may partition by tenant.

Example:

```text
tenant A → Shard 1
tenant B → Shard 2
tenant C → Shard 1

```

Advantages:

- tenant isolation,

- easier billing/operational controls,

- data residency possibilities.

Disadvantages:

- large tenants can create hot shards,

- cross-tenant analytics harder,

- rebalancing tenants may be complex.

Mitigation:

- dedicated shards for giant tenants,

- sub-sharding,

- per-tenant rate limits.

## Deep Dive 5: Denormalization for Scale

Sometimes normalized schemas cause expensive reads.

Example:

A task list needs:

- task title,

- project name,

- owner name.

Normalized query:

```text
SELECT tasks.title, projects.name, users.display_name
FROM tasks
JOIN projects ON tasks.project_id = projects.project_id
JOIN users ON tasks.owner_user_id = users.user_id
WHERE tasks.owner_user_id = 42;

```

At scale, joins may be costly.

Denormalized task row may store:

- project_name

- owner_display_name

Then list query avoids joins.

But if project name changes, many task rows may need updating.

Use denormalization when:

- reads dominate,

- joined fields change rarely,

- consistency delay is acceptable,

- update path can handle propagation.

## Deep Dive 6: Materialized Views

A materialized view stores a precomputed query result.

Example:

- user_open_task_counts

- ---------------------

- user_id

- open_count

- updated_at

Instead of counting tasks on every request, read the precomputed count.

Advantages:

- fast reads,

- reduced database load.

Disadvantages:

- freshness management,

- extra storage,

- update complexity.

Refresh strategies:

- scheduled refresh,

- event-driven refresh,

- incremental refresh,

- full rebuild occasionally.

## Deep Dive 7: Database Proxy Layer

In complex systems, applications may not connect directly to databases.

A database proxy can provide:

- connection pooling,

- query routing,

- read/write splitting,

- failover,

- sharding,

- rate limiting,

- observability.

Conceptual:

- App Servers

- |

- v

- Database Proxy

- |

- +--> Primary

- +--> Replicas

- +--> Shards

Examples conceptually:

- PgBouncer for pooling,

- ProxySQL for MySQL routing,

- Vitess for MySQL sharding,

- cloud database proxies.

Do not memorize tools.

Understand the function:

A proxy can centralize database routing and protection logic.

## Deep Dive 8: Distributed SQL Databases

Some modern databases attempt to provide SQL-like semantics across multiple nodes.

They may offer:

- automatic replication,

- automatic sharding,

- distributed transactions,

- strong consistency,

- horizontal scale.

Conceptual examples:

- CockroachDB,

- Spanner-like systems,

- TiDB,

- YugabyteDB.

Advantages:

- less application-level sharding complexity.

Disadvantages:

- operational complexity,

- cost,

- latency trade-offs,

- consistency model details matter.

Beginner lesson:

A distributed database can hide some sharding complexity, but it does not remove trade-offs.

## Deep Dive 9: Idempotent Writes at Database Level

Retries can cause duplicate writes.

Database mechanisms can help:

- unique constraints,

- primary key conflicts,

- upserts,

- idempotency tables.

Example:

```text
INSERT INTO payments (payment_id, order_id, amount)
VALUES ('pay_123', 'ord_999', 1000)
ON CONFLICT (payment_id) DO NOTHING;

```

Exact syntax depends on database.

The idea:

Make repeated writes safe.

## Deep Dive 10: Backpressure and Load Shedding

If the database is overloaded, accepting more work can cause collapse.

Backpressure means signaling upstream components to slow down.

Examples:

- return 503,

- queue with limits,

- reject low-priority requests,

- reduce background jobs,

- rate limit expensive endpoints.

Load shedding means intentionally dropping some work to protect critical functionality.

Example:

- During database overload:

- - allow task reads from cache

- - block non-urgent analytics writes

- - queue notification updates

- - preserve login and payment paths

This is part of reliability engineering.

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

A system has 20 application servers and one database. Traffic doubles. The team adds 20 more application servers. The database becomes slower. Why?

Answer direction:

More application servers can create more concurrent database connections and more queries. If the database was already the bottleneck, adding app servers increases pressure instead of relieving it.

## Predict

Question:

A write goes to primary. A replica has 500 ms replication lag. User writes, then immediately reads from replica. What might happen?

Answer direction:

The user may see old data because the replica has not applied the write yet.

## Find the Bottleneck

Question:

Dashboard shows:

- Database CPU: 20%

- Disk I/O: 95%

- Query latency: high

- Rows scanned per query: millions

What is likely the bottleneck?

Answer direction:

Disk I/O due to inefficient queries scanning too much data. Indexes or query redesign may help more than adding CPU.

## Find the Failure

Question:

Primary database fails. There is one asynchronous replica with 10 seconds of lag. What is the risk?

Answer direction:

If the replica is promoted, writes from the last 10 seconds may be lost.

## Compare

Question:

Which is better for a read-heavy blog?

Option A:

`One primary database`

Option B:

`One primary + three read replicas`

Answer direction:

Option B is often better for read scaling, assuming replication lag is acceptable and reads can be routed safely.

## Design This

Question:

You have an event logging system receiving 50,000 events/sec. Reads are rare and mostly analytical. What database approach might be reasonable?

Answer direction:

- write-optimized store,

- time-based partitioning,

- batching,

- queue in front of writers,

- columnar or log storage,

- analytics warehouse for reads,

- avoid many indexes.

# Architecture Exercise

## Weak Design

A startup has:

- [App Server]

- |

- v

- [One Database]

Problems:

- tasks table has 200 million rows,

- no index on owner_user_id,

- API returns all tasks,

- each task list request also queries comments for every task,

- database connections are opened per request,

- no monitoring,

- no backups,

- one database crash stops everything.

## Your Task

Improve the design step by step.

Ask:

- What is the bottleneck?

- What can be fixed without adding servers?

- What infrastructure is justified?

- What failure risks remain?

- What trade-offs are introduced?

## Hint 1 — Measurement Hint

Check:

- query latency,

- rows scanned,

- connection count,

- CPU/disk I/O,

- lock waits.

Likely issues:

- full table scans,

- N+1 queries,

- unbounded responses,

- connection overhead.

## Hint 2 — Optimization Hint

Add:

- index on (owner_user_id, status, created_at),

- pagination,

- select only needed columns,

- batch comment counts,

- connection pooling,

- statement timeouts.

This may dramatically reduce load.

## Hint 3 — Availability Hint

Add:

- replica for backup/failover,

- monitoring,

- alerts,

- backups,

- tested restore.

## Hint 4 — Scaling Hint

If reads still dominate:

- add read replicas,

- add cache for hot task lists,

- precompute common views.

If writes/storage dominate:

- partition by user or time,

- archive old tasks,

- shard if necessary.

## Improved Architecture Direction

Initial improved design:

- Clients

- |

- v

- Load Balancer

- |

- +--> App Server 1

- +--> App Server 2

- |

- v

- Connection Pool

- |

- v

- Primary DB

- |

- v

- Replica DB

Add:

`[Cache]`

for hot reads.

Add:

- [Monitoring]

- [Backups]

- [Alerts]

Later, if needed:

- [Shard Router]

- |

- +--> Shard 1

- +--> Shard 2

- +--> Shard 3

The exact path depends on measurements.

# Design Exercise: Scaling TaskTracker

Now you practice a fuller scaling design.

## Problem

TaskTracker has:

- 1 million registered users

- 100,000 daily active users

- 20 requests/user/day

- 90% reads

- 10% writes

- Peak factor 5x

- Tasks table: 50 million rows

- Average task size: 1 KB

- Users frequently list open tasks sorted by created date

- Some users have many tasks

Design a database scaling strategy.

## Step 1: Clarify Requirements

Questions:

- Is read-your-own-writes important?

- Can users see stale task lists for a few seconds?

- Are there shared tasks?

- Do we need global search?

- Do we need analytics?

- What availability target?

- What durability target?

Assume:

- users should see their own updates quickly,

- slight staleness for other users is acceptable,

- no global admin scans in hot path,

- availability target 99.9%,

- committed tasks must not be lost.

## Step 2: Estimate Load

From earlier:

- Daily requests = 100,000 × 20 = 2,000,000

- Average RPS ≈ 23

- Peak RPS ≈ 115

Reads:

`90% → peak reads ≈ 104/sec`

Writes:

`10% → peak writes ≈ 12/sec`

But each request may cause multiple queries.

Assume average 3 database queries per API request:

`Peak DB queries ≈ 115 × 3 = 345 queries/sec`

This is not enormous, but with 50 million rows and bad indexes it can be painful.

## Step 3: Identify Bottleneck Type

Likely:

- read-heavy,

- repeated task list queries,

- large table,

- possible missing composite indexes,

- possible N+1 queries,

- possible connection pressure from multiple app servers.

## Step 4: First Fixes Before Infrastructure

Do these first:

### Indexes

Add:

`tasks(owner_user_id, status, deleted_at, created_at)`

Also:

- tasks(project_id, created_at)

- comments(task_id, created_at)

### Query changes

- paginate task lists,

- select only needed columns,

- batch fetch related data,

- avoid loading comments for every task in list view.

### Connection pooling

Use bounded pools per app server.

### Timeouts

Set database statement timeouts.

### Monitoring

Track:

- p95/p99 query latency,

- rows scanned,

- connection count,

- lock waits,

- replication lag if replicas added.

## Step 5: Add Caching

Cache hot task lists or individual tasks.

Example keys:

- task:123

- tasks:user_42:status_open:cursor_xyz

TTL:

`short, e.g. 10–60 seconds`

Invalidation:

`On task update, delete affected task cache and user list caches`

For read-your-own-writes, after a user write, avoid serving stale cache for that user briefly.

## Step 6: Add Read Replicas

Because reads dominate, add replicas.

Architecture:

- App Servers

- |

- +--> writes --> Primary DB

- |

- +--> reads --> Replica DB 1

- --> Replica DB 2

Handle replication lag:

- for recent user writes, read from primary or use version token,

- for non-critical reads, replica is fine.

## Step 7: Consider Partitioning/Archival

50 million rows may be okay with indexes, but growth continues.

Options:

- archive completed/archived tasks to colder storage,

- partition tasks by time or status,

- keep active tasks in hot table,

- move historical tasks to archive table.

Example:

- active_tasks

- archived_tasks

## Step 8: Consider Sharding Only If Needed

Shard by:

`owner_user_id`

if one primary cannot handle writes/storage or if tenant isolation is needed.

But at 12 peak writes/sec, sharding may be premature.

If future growth reaches millions of writes/sec or tens of billions of rows, sharding becomes more attractive.

## Step 9: Failure Handling

Add:

- replica promotion/failover,

- backups,

- point-in-time recovery,

- monitoring alerts,

- connection pool limits,

- circuit breakers for database calls,

- graceful degradation:

- serve cached task lists if DB slow,

- disable non-urgent writes,

- show error for critical writes rather than fake success.

## Final Scaling Design Direction

For current scale:

- Clients

- |

- v

- Load Balancer

- |

- +--> App Servers

- |

- +--> Cache

- |

- +--> Primary DB

- |

- v

- Replica DB 1

- Replica DB 2

With:

- proper indexes,

- pagination,

- connection pooling,

- monitoring,

- backups,

- read-your-own-write handling,

- archival plan.

Sharding is held in reserve unless measurements show primary limits.

This is a mature scaling path: solve inefficiency first, then add distributed complexity where required.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is a database bottleneck?

- Why are databases harder to scale than stateless app servers?

- What is vertical scaling?

- What is horizontal scaling?

- What is an index and how does it help scaling?

- What is connection pooling?

- What is replication?

- What is a primary database?

- What is a replica database?

- What is replication lag?

- What is read-your-own-writes consistency?

- What is synchronous replication?

- What is asynchronous replication?

- What is partitioning?

- What is sharding?

- What is a shard key?

- What is hash sharding?

- What is range sharding?

- What is a hot partition?

- What is resharding?

- Why are cross-shard queries difficult?

- Why are cross-shard transactions difficult?

- What is a materialized view?

- What is denormalization?

- What is load shedding?

## Scenario Questions

### Question 1

A database has high disk I/O and queries scan millions of rows.

What should you investigate first?

Answer direction:

Missing or ineffective indexes, expensive queries, unbounded result sets.

### Question 2

A system has 10 app servers and one database. Adding more app servers makes latency worse.

Why?

Answer direction:

Database is bottleneck; more app servers increase concurrent queries/connections.

### Question 3

Users complain that after updating their profile, they sometimes see old data.

What is a likely cause?

Answer direction:

Reads from lagging replicas.

### Question 4

One shard has 90% of traffic.

What is this problem called?

Answer direction:

Hot partition or hotspot.

### Question 5

Writes are the bottleneck.

Will adding read replicas help?

Answer direction:

Usually not much, because replicas mainly serve reads.

## Design Questions

### Question 1

Design a scaling strategy for a product catalog with 100 million reads/day and 10,000 writes/day.

Answer direction:

Read-heavy. Use indexes, caching, read replicas, CDN/static caching, possibly search index. Sharding likely unnecessary unless storage/write primary limits appear.

### Question 2

Design a scaling strategy for an IoT platform ingesting 1 million events/sec.

Answer direction:

Write-heavy. Use queues, batching, time partitioning, write-optimized store, minimal indexes, archival, possibly columnar/time-series database.

### Question 3

Design a multi-tenant SaaS database strategy.

Answer direction:

Consider tenant-based sharding, isolated schemas, dedicated shards for large tenants, rate limits, cross-tenant analytics in separate warehouse.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: How do you know if a database is the bottleneck?

Good answer direction:

I look at query latency, throughput, CPU, memory, disk I/O, connection counts, lock waits, rows scanned, and error rates. If application servers have capacity but database metrics are saturated or queries scan too much data, the database is likely the bottleneck.

## Question 2

Interviewer: What is the first thing you would do before adding replicas or shards?

Good answer direction:

I would measure and optimize. Often missing indexes, unbounded queries, N+1 patterns, long transactions, or poor connection management cause the problem. Infrastructure scaling should follow evidence.

## Question 3

Interviewer: What is the difference between replication and sharding?

Good answer direction:

Replication copies the same data to multiple databases, helping read scaling, availability, and recovery. Sharding splits different data onto different databases, helping scale storage and writes but adding routing and consistency complexity.

## Question 4

Interviewer: When would you use read replicas?

Good answer direction:

When reads dominate and users can tolerate small replication lag, or when critical reads can be routed carefully. Read replicas reduce primary load and improve availability.

## Question 5

Interviewer: What is replication lag and why does it matter?

Good answer direction:

Replication lag is the delay before a replica reflects writes from the primary. It matters because reads from replicas may return stale data, causing user confusion or incorrect application behavior unless handled with consistency strategies.

## Question 6

Interviewer: How would you handle read-your-own-writes in a replicated database?

Good answer direction:

I could route recent user reads to primary, use version tokens, enforce session consistency, or wait for replica freshness. The choice depends on traffic and consistency requirements.

## Question 7

Interviewer: What makes a good shard key?

Good answer direction:

A good shard key distributes load evenly, matches common access patterns, keeps related data together, avoids hotspots, and remains stable over time.

## Question 8

Interviewer: Why is sharding difficult?

Good answer direction:

It introduces routing complexity, cross-shard queries, distributed transactions, rebalancing, hotspots, operational overhead, and consistency challenges.

## Question 9

Interviewer: When would you choose synchronous replication?

Good answer direction:

When losing committed writes is unacceptable, such as payments or critical financial records. The cost is higher write latency and more complex failure handling.

## Question 10

Interviewer: What is a hot partition?

Good answer direction:

A shard or partition receiving disproportionate traffic, often due to a bad shard key or skewed access pattern. It can bottleneck the system even if other shards are idle.

## Question 11

Interviewer: How can caching help database scaling?

Good answer direction:

Caching reduces repeated expensive reads and lowers database load. But it introduces staleness, invalidation complexity, memory cost, and possible hot-key issues.

## Question 12

Interviewer: Would you shard a system with 100,000 daily users?

Good answer direction:

Probably not as a first step. I would measure, index, optimize queries, add caching, use connection pooling, and maybe add replicas. Sharding is justified when primary write/storage limits or isolation requirements appear.

# Self-Check

Ask yourself honestly:

- Can I explain why databases become bottlenecks?

- Can I distinguish read bottlenecks from write bottlenecks?

- Can I explain vertical vs horizontal scaling?

- Can I explain how indexes help scaling and what their cost is?

- Can I explain connection pooling?

- Can I explain primary/replica replication?

- Can I explain replication lag and read-your-own-writes?

- Can I compare synchronous and asynchronous replication?

- Can I explain partitioning and sharding?

- Can I choose a shard key for a simple system?

- Can I explain hot partitions and mitigations?

- Can I explain why cross-shard transactions are hard?

- Can I describe how caching reduces database load?

- Can I identify failure scenarios in a replicated or sharded database?

- Can I explain the trade-off between consistency, availability, latency, and cost?

If you can answer most of these, you are ready to move deeper.

If not, review:

- replication,

- shard keys,

- read-your-own-writes,

- connection pooling,

- and the database scaling ladder.

# DSA/Backend/Coding Connection

Database scaling connects strongly to data structures and algorithms.

| Programming Concept | Database Scaling Connection |
| --- | --- |
| Hash map | Hash sharding, key-value lookup |
| B-tree | Database indexes |
| Sorted array | Range partitioning, ordered scans |
| Linked list/log | Append-only event stores |
| Queue | Buffering write bursts |
| Cache/LRU | Query/object caching |
| Lock/mutex | Row locks, transaction contention |
| Divide and conquer | Partitioning/sharding |
| Consistent hashing | Distributed shard mapping |
| Bloom filter | Deduplication, probabilistic checks |
| Big-O complexity | Query cost and scan behavior |
| Serialization | Row/storage encoding, payload size |

For example:

- A hash map distributes keys across buckets.

Hash sharding distributes rows across shards.

- A B-tree speeds search.

A database index speeds row lookup.

- A queue buffers producers and consumers.

A message queue buffers write bursts to a database.

- A lock protects shared state.

Database transactions and locks protect concurrent writes.

System design is often large-scale data structures.

The same algorithmic thinking applies, but now across machines, networks, replicas, and failure modes.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what a database bottleneck is,
- how to identify whether the database is the problem,
- why scaling a database is harder than scaling an application server,
- what vertical scaling means,
- what horizontal scaling means,
- how indexes reduce database load,
- how query optimization helps before adding infrastructure,
- what connection pooling is,
- what database replication is,
- what primary and replica databases are,
- how read replicas reduce read load,

## Key Takeaways (recorded)

- This chapter taught you how databases become bottlenecks and how to scale them responsibly.
- The main idea is:
- Database scaling begins with measurement and optimization, not with sharding.
- You learned:
- a bottleneck is the limiting component,
- databases often bottleneck because they hold shared state,
- vertical scaling makes one machine bigger,
- horizontal scaling distributes work across machines,
- indexes and query optimization can dramatically reduce database load,
- connection pooling protects the database and improves latency,

## Self-Assessment (recorded)

- Avoid cross-shard transactions
- Use saga pattern
- Use distributed transaction protocols
- Better shard key
- Sub-sharding
- Caching
- Replication
- Rate limiting
- Precomputation
- Isolate hot entities

