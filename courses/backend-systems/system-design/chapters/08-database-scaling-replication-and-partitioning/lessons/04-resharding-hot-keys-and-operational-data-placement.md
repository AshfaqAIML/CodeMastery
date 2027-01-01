---
lesson_id: SYSTEM-DESIGN-CH08-L04
title: "Resharding, Hot Keys and Operational Data Placement"
chapter_id: SYSTEM-DESIGN-CH08
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# Resharding, Hot Keys and Operational Data Placement

## Lesson Summary

A shard layout that works today may become unbalanced tomorrow. Learn how consistent hashing and virtual partitions can reduce movement, how to migrate data without a dangerous all-at-once cutover, and how to mitigate hot keys and geographic placement constraints.

## Why This Lesson Matters

Resharding is a production migration, not a diagram edit. During movement, requests still arrive, records change, and failures occur. A safe plan preserves one authoritative copy, proves that data has arrived, controls routing versions and provides a rollback path.

## Prerequisites

Complete Lesson 8.3 and understand shard keys, shard maps, skew and scatter-gather. Review Chapter 6's schema migration principles and Chapter 14's failure and recovery objectives. A key-value store or database may use consistent hashing or another placement algorithm; the design must state the actual routing model rather than treating every database as if it uses the same ring.

## Learning Objectives

By the end of this lesson, you should be able to:

- explain consistent hashing and virtual nodes;
- plan an incremental resharding migration with verification and rollback;
- identify hot-key patterns and choose a mitigation that preserves correctness;
- include locality, latency and data-residency constraints in placement decisions;
- create an operational migration plan for a viral product key and a large tenant.

## Consistent Hashing and Virtual Nodes

A simple modulo hash may map a key to a shard by calculating hash(key) modulo the number of shards. It is easy to understand, but changing the shard count can remap many keys. Moving from four shards to five may change the destination for a large fraction of keys, forcing substantial data movement.

Consistent hashing places logical keys and shard positions on a circular hash space, often described as a ring. A key is assigned to the next shard position clockwise. When a shard is added or removed, only the key ranges adjacent to the changed position need to move in the idealised ring model. The real migration still needs data copying, routing updates and validation.

A virtual node is a logical position representing a physical shard. Each physical shard owns multiple virtual positions around the ring. This improves the ability to distribute ranges more evenly and makes capacity-weighted placement easier. It does not guarantee balanced traffic: a single hot key still maps to one logical location, and uneven key popularity remains a workload problem.

Consistent hashing is one placement technique, not a universal requirement. A system with a modest number of tenants may use explicit virtual buckets and a shard map because operators can move a bucket deliberately. Choose the simplest mapping that supports expected growth, observability and safe movement.

## Resharding Is a Controlled Data Migration

Resharding changes where records live. A common unsafe approach is to stop the system, copy every row, change the router and restart. For a large live database this creates long downtime, operational risk and a difficult recovery point.

A safer migration separates the work into observable stages:

1. **Inventory and baseline.** Record current shard sizes, request rates, hot keys, replication health, schema version, data ownership and the reason for changing placement.
2. **Define the new map.** Choose the target shard count or virtual-bucket mapping. Assign a version to the routing map so every service can report which mapping it uses.
3. **Copy a snapshot.** Copy records for the selected logical ranges from the authoritative source to the target. Make the copy restartable and rate-limited so it does not starve production queries.
4. **Capture concurrent changes.** While copying, writes continue. Use a change-data-capture stream, database log, outbox or another ordered change mechanism to apply changes that occurred after the snapshot. Avoid two independent application writes unless you have an explicit atomicity and reconciliation design.
5. **Catch up and verify.** Confirm that the target has applied all changes through a known watermark. Compare row counts, checksums by range and application-level invariants. Counts alone cannot prove correctness.
6. **Canary the route.** Send a small, controlled portion of reads to the new location. Compare results and latency. Keep writes single-owner until the cutover protocol explicitly transfers authority.
7. **Cut over by range.** Advance the map version for a small range, verify, then continue. Ensure stale routers cannot silently write to the old owner.
8. **Retain rollback options.** Keep the old copy and routing metadata until the rollback window ends. Define the exact rollback trigger and how writes made after cutover will be reconciled.
9. **Retire old data.** Only after verification, monitoring and the rollback window are complete should old copies be removed.

This resembles an expand-and-contract schema migration: add the new path, make it correct, switch traffic, then remove the old path. Never delete the source merely because the initial copy completed.

## Worked Example: A Viral Product Creates a Hot Key

Imagine a marketplace with eight shards. Customer records are distributed evenly, but a celebrity promotes one product and nearly every request targets product 7821. The product's inventory row, view counter and product metadata become hot.

The user table can be perfectly balanced while the product key overloads one shard. Adding more shards does not split the key if the routing rule always maps product 7821 to the same owner.

Consider distinct subproblems:

- **Product metadata reads:** cache the product view and use request coalescing so many simultaneous cache misses trigger one database lookup. Keep cache invalidation and acceptable staleness explicit.
- **View counters:** use striped or bucketed counters, then aggregate them. If exact real-time counts are not required, asynchronous aggregation can reduce contention.
- **Inventory:** do not split the authoritative stock value into independent counters without a correct reservation/coordination model. Use an atomic conditional update, a reservation service or a queue that serialises the critical inventory transition.
- **Abusive or accidental bursts:** apply per-key rate limits, admission control or queueing. Protect the database from retry storms.

Suppose the viral product receives 48,000 reads per second while the other seven shards share 12,000 reads per second. The average load is misleading: one shard can be overloaded even when the cluster-wide total appears acceptable. First separate cacheable reads from authoritative inventory decisions, then measure the remaining write and read pressure.

## Hot-Key Mitigation: Match the Technique to the Operation

A hot key is a data item or partition receiving an unusually high volume of traffic. Possible mitigations include:

- cache immutable or slowly changing data close to the application;
- coalesce concurrent cache misses into one database request;
- split commutative counters into multiple buckets and aggregate them;
- add a secondary dimension to a key when queries can use it;
- isolate a very large tenant on a dedicated shard;
- queue writes that can be processed asynchronously;
- rate-limit requests or prioritise critical operations.

Each mitigation has a correctness boundary. Salting a key may improve write distribution, but it makes exact reads and updates require aggregation. A cache can reduce database reads, but stale data may be unacceptable for stock, balances or permissions. A queue smooths bursts, but increases processing delay and needs idempotent consumers.

Do not apply a generic hot-key fix to an operation with invariants. Separate read amplification, counters, inventory, metadata and tenant isolation before choosing a technique.

## Data Locality and Residency

Data locality asks where data and compute should be placed so common users and services can reach them with reasonable latency. A region near most users may reduce network delay. Keeping related records together may reduce cross-region calls. But locality can conflict with availability, replication cost, recovery and legal or contractual constraints.

Data residency means that particular data must remain within a defined jurisdiction or approved boundary. The rules depend on the data category, applicable law, contracts, sector and service design. Do not infer a universal residency requirement from a user's country. Work with the organisation's legal, security and compliance teams to classify data, backups, logs, replicas, encryption keys and support access.

A placement decision should state:
- which data categories may be stored in each region;
- where primary writes occur and where replicas/backups may exist;
- whether cross-region reads or support access are allowed;
- how region failure is handled;
- how latency, replication delay and data transfer cost are monitored.

A nearest-region router is not allowed to route sensitive data across a boundary just because it improves latency. Conversely, residency controls do not automatically require every service component and every non-sensitive cache to be placed identically; the policy must identify exactly what is constrained.

## Resharding and Placement Workflow

![Resharding, Hot Keys and Operational Data Placement: A staged migration from diagnosis through snapshot copy, change catch-up, verification, canary routing and controlled cutover.](../assets/svg/04-resharding-hot-keys-and-operational-data-placement.svg)

**Figure 8.4:** Migration is a sequence of verified state transitions. The lower hot-key lane reminds the operator to solve concentration separately from moving ordinary records.

A migration runbook needs named owners, map versions, rate limits, lag thresholds, count/checksum comparisons, canary scope, alerting, rollback criteria and a stop condition. It must also describe what happens if a process stops halfway through copying or a router still holds the old map.

## Practical Activity: Stage a Resharding Plan

A SaaS application has 12 shards. One shard hosts a tenant that accounts for 28% of database reads and 22% of writes. The company wants to isolate this tenant and introduce two new physical shards. Design a migration plan that includes:

- the new logical partition or virtual-bucket mapping;
- snapshot and ongoing change capture;
- how you verify completeness and consistency;
- a canary and cutover sequence;
- how stale routers and retries are handled;
- rollback conditions and source-retention period;
- hot-tenant measures during the migration;
- locality and residency checks for the target placement.

**Expected artefact:** A staged runbook, a shard-map before/after table, and a risk register. Include a named correctness invariant, such as every tenant document having exactly one authoritative owner at cutover.

## Common Mistakes and Misconceptions

- **Move all records at once.** A large cutover makes failures hard to isolate and rollback difficult. Move bounded ranges with measurable progress.
- **Treat consistent hashing as automatic rebalancing.** It changes the mapping; data still has to move, catch up and be verified.
- **Ignore hot keys after adding shards.** A single popular key can remain concentrated. Use key-specific mitigation and protect correctness.
- **Dual-write to old and new shards without a protocol.** Partial failures can leave two different truths. Prefer snapshot plus ordered change capture and a single authoritative write owner.
- **Ignore residency and backup location.** The data path includes replicas, logs, backups and support tools, not just the primary database.

## Knowledge Check With Answer Guidance

1. **What does consistent hashing reduce?** The proportion of keys that need a new placement when the node set changes, compared with a simple modulo mapping. It does not remove the work of copying data.
2. **What do virtual nodes add?** Multiple logical positions per physical node, improving range distribution and allowing weighted placement. They do not solve every workload hotspot.
3. **How do you verify a migration?** Combine snapshot/change-stream watermarks, row counts, checksums across bounded ranges and application-level invariants. Then canary the new route and compare behavior.
4. **Why can a viral product overload one shard after the system has added shards?** Its hot key still maps to one owner. Separate cacheable reads, counters and authoritative inventory writes and mitigate each appropriately.
5. **What does locality fail to capture?** Legal or contractual residency boundaries, backup and replica placement, recovery objectives and cross-region consistency costs.

## Assessment and Expected Learning Outcome

Submit the migration runbook and hot-key mitigation plan. Your answer must keep one authoritative write owner during cutover, define how concurrent changes are captured, prove how migrated records are verified, and name a rollback trigger. Explain why the hot tenant and viral product need different techniques if their request patterns and correctness requirements differ.

## Glossary

- **Consistent hashing:** A placement method that maps keys and nodes into an ordered hash space to limit reassignment when membership changes.
- **Virtual node:** A logical position or bucket representing a physical shard.
- **Resharding:** Changing the mapping of records to database shards.
- **Change data capture (CDC):** A mechanism that captures ongoing data changes for downstream processing or migration.
- **Hot key:** A key receiving unusually concentrated reads or writes.
- **Striped counter:** A counter split into several independently updated buckets and aggregated when read.
- **Data locality:** Placing data and compute near the systems or users that commonly access them.
- **Data residency:** A policy or requirement governing where specified data may be stored or processed.

## Further Reading

- [Google Cloud Spanner: Primary Key Overview](https://cloud.google.com/spanner/docs/primary-keys-overview) — key design, range distribution and hotspot examples.
- [Amazon DynamoDB: Partition Key Design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) — distributed key design and write sharding.
- [Amazon DynamoDB: Partitions and Data Distribution](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html) — managed partition behavior.
- [PostgreSQL 18: Logical Replication](https://www.postgresql.org/docs/18/logical-replication.html) — an example of change replication mechanisms.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
