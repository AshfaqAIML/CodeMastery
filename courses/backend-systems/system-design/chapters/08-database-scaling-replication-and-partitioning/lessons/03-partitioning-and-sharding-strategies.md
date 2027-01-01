---
lesson_id: SYSTEM-DESIGN-CH08-L03
title: "Partitioning and Sharding Strategies"
chapter_id: SYSTEM-DESIGN-CH08
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Partitioning and Sharding Strategies

## Lesson Summary

Partitioning divides a logical dataset into smaller pieces. Sharding distributes those pieces across independent database nodes. The key question is not simply how to split rows; it is how to place related data so common requests remain efficient while load stays balanced.

## Why This Lesson Matters

A shard key affects every request that reads or writes data. A poor choice can create a hot shard, force expensive scatter-gather queries or make transactions cross database boundaries. This lesson turns access patterns into a practical data-placement decision.

## Prerequisites

Review primary keys, foreign keys, indexes and access patterns from Chapter 6, and query plans and load measurements from Chapter 7. A partition is a subset of a table. A shard is a data partition assigned to an independently operated database node or group. Some products use the words differently, so always define what the architecture means.

## Learning Objectives

By the end of this lesson, you should be able to:

- compare range, hash and list partitioning;
- select a shard key and explain how a shard map routes requests;
- identify data skew and hot partitions;
- predict when a query or transaction will cross shard boundaries;
- choose a data-placement strategy for events and multi-tenant documents.

## Partitioning Inside a Database

Partitioning splits one logical table into smaller physical tables or segments. The application may still query the parent table while the database routes rows to the appropriate partition. Partition pruning can allow the planner to skip partitions that cannot contain matching rows.

Three common strategies are:

| Strategy | How it places rows | Useful when | Main risk |
|---|---|---|---|
| Range | Values fall within an ordered interval | Time ranges, dates, sequential ranges | Newest range can receive most writes |
| Hash | A hash of the key maps to a bucket | Even distribution across key values | Range queries may touch many buckets; skew in activity can remain |
| List | Explicit values or groups map to a partition | Region, category or a small known set | Uneven group sizes and operational changes |

Range partitioning is useful for event records with a timestamp. A table might have one partition per month so retention and archival can target old months. But if all new writes go to the current month, that partition can be the hottest one. Partitioning the table does not distribute that active write stream across machines by itself.

Hash partitioning computes a deterministic bucket from a key. It can spread a large set of distinct keys across partitions, but it cannot magically spread one frequently used key. If every event belongs to a single tenant and the tenant ID is the hash key, that tenant still maps to one bucket.

List partitioning is appropriate when values carry operational meaning, such as a known region or data class. Avoid creating hundreds of tiny partitions for values that change frequently unless the database and operational model are designed for it.

In PostgreSQL, declarative partitioning supports range, list and hash strategies. The parent table routes rows to child partitions; partition pruning can avoid scanning irrelevant partitions. This is a database-level feature and should not be confused with a distributed sharding layer.

## Sharding: Distribute Data Across Nodes

Sharding is horizontal data distribution: different records live on different database nodes or shard groups. Each shard stores only part of the logical dataset. Unlike replication, which copies the same data to multiple nodes, sharding assigns different data to different nodes.

The application or a routing layer needs a rule that maps each record to a shard. This rule is the shard key plus the shard map:

- The **shard key** is the field or combination of fields used to decide where a record belongs.
- The **shard map** records the mapping from key ranges, hash buckets or virtual partitions to physical shards.
- The **router** reads the map and sends the query to the correct shard.

A request that includes the shard key can often go directly to one shard. A request that does not include it may need to query many shards and combine the results. This is called scatter-gather.

A good shard key should have enough distinct values, distribute active reads and writes reasonably evenly, remain stable, and align with common query and transaction boundaries. There is no universally best key; the answer depends on the real workload.

## Hot Partitions and Data Skew

Skew means that records or requests are distributed unevenly. A hot partition is a partition or shard receiving a disproportionate share of activity. A design can have balanced data size but unbalanced traffic: a celebrity account, a viral product or one large enterprise tenant can receive far more requests than ordinary keys.

Example: four shards each contain about 25% of the records. However, 60% of all reads are for one tenant whose records are assigned to shard 2. Shard 2 may saturate while the other three have spare capacity. Equal row counts did not create equal work.

Measure at least three distributions separately:

1. **Data volume:** bytes and row counts per shard.
2. **Request volume:** reads and writes per key and per shard.
3. **Resource pressure:** CPU, I/O, connections, lock waits, queue depth and tail latency per shard.

A hash function can distribute many distinct values, but it cannot split an indivisible hot key unless the application changes the key or request pattern.

## Cross-Shard Queries and Transactions

If the application searches globally without a shard key, it may send the query to every shard, wait for all or a selected subset, then merge and sort the results. Latency can be dominated by the slowest shard. Partial failures require a policy: should the request fail, return partial data, or retry?

Transactions that update records on one shard can often preserve local transaction guarantees. When a transaction spans shards, the system needs coordination, such as a distributed transaction protocol or a business workflow with compensating actions. Both add complexity. Avoid cross-shard transactions in high-volume request paths when you can design ownership and aggregate boundaries to keep related writes together.

An order and its line items are often easier to manage when they share an order key. A global report can be built asynchronously from events or replicated analytical data rather than running a synchronous fan-out query across all shards on every dashboard request.

## Worked Example: Time-Partitioned Events and Tenant Documents

**Events:** Suppose an analytics service writes 20 million events each day and most queries filter by event date. A range partition by event time allows queries for a recent week to prune older partitions and makes retention easier. The active current-day partition still needs enough write capacity; if a single database node is the limit, partitioning alone will not increase its CPU or network capacity.

**Documents:** Suppose a SaaS product stores documents for many tenants and most reads include a tenant ID. Hashing tenant_id to a set of shards gives a direct route for tenant-scoped queries and tends to spread many tenants across shards. It also keeps a tenant's document operations together.

Now introduce a whale tenant that generates 35% of all requests. A tenant-only shard key concentrates that traffic on one shard. Possible responses include isolating the whale tenant on a dedicated shard, subdividing its data by a second stable dimension, or changing selected high-volume access paths. Each approach must preserve the product's access and transaction requirements.

The choice is deliberate: use event time for event retention and time-window scans; use tenant identity for tenant-local document access; then explicitly plan for exceptional tenants.

## Partition and Shard Design Walkthrough

![Partitioning and Sharding Strategies: A workload key maps records to logical partitions, which may remain inside one database or be routed to separate shards.](../assets/svg/03-partitioning-and-sharding-strategies.svg)

**Figure 8.3:** The left side illustrates partitioning within a logical table; the right side shows the additional routing step required when partitions are assigned to separate database shards.

Before selecting a key, list the top read and write patterns and mark which fields are always present. Estimate distinct key count and distribution. Identify the largest tenant and hottest key. Estimate the proportion of queries that need cross-shard work. If many common requests lack the key, revisit the data model or access pattern before committing to a shard layout.

## Practical Activity: Choose a Key for Multi-Tenant Documents

Design a document store for 10,000 tenants. Most tenants have fewer than 10,000 documents, but the largest tenant has 8 million documents and generates 30% of reads. Users typically list documents within one tenant, filter by status and sort by updated time. Administrators sometimes need a global document count.

Prepare a table with candidate keys: tenant_id, document_id hash, region and a composite tenant_id plus document bucket. For each option, assess routing, locality, skew, cross-shard queries, transaction scope and migration cost. Recommend a default key and a separate plan for the whale tenant.

**Expected artefact:** A shard-key decision record and a data-flow diagram showing a tenant-scoped query, a whale-tenant query and a global aggregate.

## Common Mistakes and Misconceptions

- **Use a low-cardinality key.** A key with only a few values may map most traffic to a small number of partitions. Count distinct values and measure activity, not just row counts.
- **Assume hashing eliminates hotspots.** Hashing spreads distinct keys, not repeated operations on one key. Design a special strategy for hot keys.
- **Confuse partitioning with sharding.** A database may partition a table on one node. That improves manageability or pruning but does not automatically distribute compute across machines.
- **Ignore cross-shard requests.** Fan-out multiplies network calls and creates tail-latency and partial-failure problems. Design around the key whenever possible.
- **Choose the key based only on today's data size.** Tenant growth and workload concentration can change the balance. Include rebalancing and exception handling in the plan.

## Knowledge Check With Answer Guidance

1. **What makes a shard key useful?** It routes frequent requests to a small number of shards, distributes active load acceptably, has sufficient cardinality and keeps related operations local.
2. **What becomes harder after sharding?** Global queries, joins, uniqueness constraints, transactions, backups, monitoring, schema changes and rebalancing can require distributed coordination.
3. **Why can a hash-partitioned tenant table still have a hot shard?** One high-volume tenant still hashes to one destination; hashing does not split the tenant's activity across destinations.
4. **When is a time range partition useful?** When queries and retention commonly operate on bounded time windows. It must still be evaluated for the risk that the newest partition receives concentrated writes.

## Assessment and Expected Learning Outcome

Submit the candidate-key comparison and explain how the chosen key supports the top three access patterns. Identify one skew scenario and one cross-shard failure path. A strong answer distinguishes physical partitions from independent shards and makes the operational costs visible.

## Glossary

- **Partition:** A subset of a logical dataset stored as a separate physical segment or table.
- **Sharding:** Distribution of different data subsets across independent database nodes.
- **Shard key:** The field or fields used to determine data placement.
- **Shard map:** The routing metadata linking keys or logical partitions to physical shards.
- **Skew:** Uneven distribution of data or workload.
- **Hot partition:** A partition receiving disproportionate requests or resource use.
- **Scatter-gather:** Querying multiple shards and combining their responses.

## Further Reading

- [PostgreSQL 18: Table Partitioning](https://www.postgresql.org/docs/18/ddl-partitioning.html) — range, list, hash partitioning and partition pruning.
- [Amazon DynamoDB: Designing Partition Keys for Uniform Load](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html) — workload-aware partition-key design and hot partitions.
- [Google Cloud Spanner: Primary Key Overview](https://cloud.google.com/spanner/docs/primary-keys-overview) — key ordering, distribution and hotspots.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
