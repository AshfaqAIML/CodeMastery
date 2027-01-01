---
lesson_id: DBMS-CH10-L04
title: "Distributed SQL, Gently"
chapter_id: DBMS-CH10
course_id: DBMS
status: completed
difficulty: "intermediate"
estimated_minutes: 65
order: 4
---

# Distributed SQL, Gently

## Lesson Overview

A distributed SQL database keeps a relational data model and SQL interface while placing data and computation across multiple machines. Distribution can increase capacity, resilience and geographic reach, but it introduces network delay, replica management, coordination and operational complexity. This lesson follows a query to its owning partition and traces a transfer that crosses two shards.

## Why This Lesson Matters

A single database server can become constrained by storage, CPU, memory, write throughput or the need to remain available during machine failure. Adding machines can help, but machines communicate over a network, fail independently and may temporarily disagree about which data is current.

The design question is not simply whether a database can run on many machines. It is where data is placed, which copies may answer a request, and what coordination is required to preserve the guarantees the application needs.

## Learning Objectives

By the end of this lesson, learners should be able to:

- Explain how a coordinator or routing layer directs SQL work to partitions.
- Distinguish partitioning, sharding and replication.
- Compare single-partition and cross-partition query paths.
- Trace a local transaction and a cross-shard transfer.
- Explain replica lag, failover, network latency and coordination costs.
- Identify operational tasks that become important in a distributed database.

## Prerequisites

You should understand tables, primary keys, indexes, SQL transactions and ACID properties. Review transaction atomicity and commit if those terms are unfamiliar.

## Core Vocabulary

| Term | Plain-language meaning |
|---|---|
| Node | One machine or database process participating in the system. |
| Partition | A portion of a table or dataset, defined by a placement rule. |
| Shard | A partition placed and managed as a separate horizontal unit, commonly on another node. Vendors sometimes use partition and shard differently. |
| Replication | Keeping additional copies of data on other nodes. |
| Leader / primary | A replica currently authorised to accept a class of writes for a replicated group. |
| Follower / replica | Another copy that receives changes from the leader or replication protocol. |
| Coordinator | A component that plans, routes or coordinates work across partitions or nodes. |
| Replication lag | The delay between a change being accepted and becoming visible on another replica. |
| Rebalancing | Moving data or changing partition placement to restore a desired distribution. |

## Partitioning Is Not Replication

Partitioning divides data into pieces. Replication copies data. They solve different problems.

Imagine a customer table with one million rows:

- **Partitioning:** divide rows into smaller groups, perhaps by customer ID range or hash.
- **Sharding:** place those groups on different machines so storage and work are spread across nodes.
- **Replication:** keep another copy of a shard on a different node so the system can tolerate some failures or serve eligible reads.

A system can partition without replicating, replicate without sharding, or do both. Product terminology varies, so check how a database defines its placement units.

### Common partitioning strategies

| Strategy | Rule | Advantage | Risk |
|---|---|---|---|
| Range | Values within a range go together, such as IDs 1–100,000. | Range scans and locality can be efficient. | A popular or newest range can become a hotspot. |
| Hash | A hash of the key selects a partition. | Often spreads well when keys are well distributed. | Range queries may touch many partitions; changing partition count can require movement. |
| List | Explicit values map to partitions, such as region or tenant group. | Useful when categories have operational meaning. | Uneven categories can create unbalanced partitions. |

A partition key influences where data lives, which queries can be routed directly, how evenly work is distributed and which transactions become cross-partition. A monotonically increasing key can concentrate new writes on one range partition. Hashing may reduce that pattern but sacrifice locality for range queries. Choose from measured access patterns, not habit.

## How a Distributed SQL Query Is Routed

A client usually connects through an endpoint that knows enough topology information to route requests. Depending on the product, this may be called a gateway, proxy, coordinator or router.

1. The client sends SQL and parameters.
2. The system parses and plans the statement.
3. The routing layer determines which partition owns the relevant key or data range.
4. A single-partition query is sent to the responsible node or eligible replica.
5. A query spanning partitions is split into work units; results are gathered and combined.
6. The client receives a result or an error.

A query touching one known partition may need one network path. A scatter-gather query may contact many partitions, wait for their responses and combine them. The slowest participant can dominate response time.

### Example placement

Assume this teaching system:

| Shard | Customer ID range | Leader | Follower |
|---|---|---|---|
| A | 1–499,999 | Node A1 | Node A2 |
| B | 500,000–999,999 | Node B1 | Node B2 |

This range assignment is illustrative, not a production recommendation. Real systems may use hash ranges, automatic splitting, many more partitions or a different replication protocol.

A request for customer 120 maps to Shard A. A total across all customers needs information from A and B and a merge or aggregation step.

```sql
-- Conceptual SQL: the application uses an ordinary relational query.
SELECT customer_id, account_balance
FROM accounts
WHERE customer_id = 120;
```

The SQL does not show routing. Database topology and partition metadata determine where the row is stored.

## Replicas, Freshness and Failover

A replica is another copy of a data partition. Replication can protect against node failure and may allow eligible reads away from the write leader. Whether a follower can serve a particular read depends on the product's consistency model and the application's requested guarantees.

### Synchronous and asynchronous replication

- **Synchronous replication:** a write is not reported committed until the required replica acknowledgements arrive. This can reduce the chance of losing an acknowledged write after failure, but adds latency and may reduce write availability when required replicas cannot be reached.
- **Asynchronous replication:** the leader can acknowledge a write before all followers apply it. This can lower write latency, but a follower may return an older value and a sudden leader failure can risk losing changes that had not reached a durable successor.

Products implement these guarantees differently. Some use consensus protocols, quorum acknowledgements or multiple voting replicas. Do not assume every system has one primary and one passive follower.

### What happens when a node fails?

A simplified replicated group may elect or promote an eligible replica after detecting that its leader is unavailable. The system must avoid allowing two leaders to accept conflicting writes. Membership, leases, terms, quorum rules or consensus protocols help establish who may lead.

A failover can cause delayed or rejected requests, client retries, a change in write-serving node, temporary read-freshness gaps and work to restore the failed node. A client timeout does not always reveal whether a transaction committed: the request may have succeeded while its response was lost. Payment and transfer applications need safe retry designs, such as idempotency keys and transaction-status checks.

## Local Transactions and Cross-Shard Transactions

A transaction that touches rows on one shard can often be executed by that shard's transaction machinery. A transaction touching multiple shards must coordinate participants so the database does not expose a half-completed result.

### Local transaction

Assume both accounts are on Shard A:

```sql
BEGIN;

UPDATE accounts
SET balance = balance - 20
WHERE account_id = 'A-101';

UPDATE accounts
SET balance = balance + 20
WHERE account_id = 'A-205';

COMMIT;
```

This example omits application checks for sufficient funds and account existence. A real transfer should verify that exactly one row is updated per account, reject invalid balances and record a transfer identifier. The point is that both rows are assumed to be on one shard.

### Cross-shard transfer

Now account A-101 is on Shard A and account B-880 is on Shard B. The transfer must debit A and credit B as one logical operation. If only the debit commits, money disappears; if only the credit commits, money is created.

One widely taught coordination pattern is **two-phase commit (2PC)**:

1. **Prepare:** the coordinator asks each participant to perform its local work and durably promise that it can commit.
2. **Vote:** each participant reports prepared or failed.
3. **Commit or abort:** if all required participants are prepared, the coordinator records and communicates commit; otherwise it directs abort.
4. **Complete:** participants finish the decision and release transaction resources.

This is a conceptual model, not a claim that every distributed SQL product uses classic 2PC in exactly this form. Some systems combine transaction coordination with consensus replication or use different internal protocols.

2PC adds messages, waiting and durable coordination state. If the coordinator or network fails at an awkward point, a participant may need to wait for or recover the final decision. A timeout is not permission to guess that the transaction aborted.

### Worked transfer with explicit state

Starting balances:

| Account | Shard | Starting balance |
|---|---|---:|
| A-101 | A | 100 |
| B-880 | B | 40 |

Transfer 20 from A-101 to B-880:

| Stage | Shard A view | Shard B view | Meaning |
|---|---|---|---|
| Before | 100 | 40 | No transfer applied. |
| Prepare | Debit 20 prepared | Credit 20 prepared | Both can commit, but final decision is not complete. |
| Commit | 80 | 60 | Both apply the committed transaction. |
| Final | 80 | 60 | Total remains 140. |

If Shard B cannot prepare, the coordinator must not commit only Shard A. The transaction is aborted and both sides recover to the original balances. The database handles the protocol; application developers still need to handle errors, timeouts and safe retries.

## Latency and Availability Trade-offs

Distributed systems exchange local machine work for network communication. Networks have variable delay, and distant regions add physical distance and failure paths.

- **Single-shard lookup:** one partition can answer; usually the simplest distributed path.
- **Scatter-gather query:** multiple partitions answer and a coordinator combines results; more network calls and dependence on several participants.
- **Cross-shard transaction:** multiple partitions must agree on one outcome; coordination and lock or intent lifetimes may increase.
- **Cross-region operation:** data may travel between distant sites; round-trip time can become a major part of transaction latency.

Average latency can hide a poor user experience. Tail latency—the slow end of the response-time distribution—matters because a query waiting for many partitions is exposed to slow participants.

### CAP without the slogan

The CAP theorem concerns behaviour during a network partition: when nodes cannot communicate reliably, a distributed data system cannot guarantee both strong consistency and availability for every request in the affected operation. It is not a general rule that every database must “pick any two” at all times.

- **Consistency** here means operations appear to respect a single up-to-date view under the model being discussed.
- **Availability** means each request to a non-failing node receives a response, though that response may not satisfy the same freshness guarantee.
- **Partition tolerance** means the system continues operating despite communication failures between parts of the network.

Real products make more detailed choices by operation type, quorum, topology and consistency level. Read the product's transaction and failure documentation rather than inferring behaviour from a CAP label.

## Operational Responsibilities

Distribution adds work beyond writing SQL:

- monitor node health, replication lag, quorum and partition balance;
- detect hot keys, hot ranges and uneven storage or traffic;
- back up every required data range and test restore procedures;
- rehearse failover and verify application retry behaviour;
- plan resharding, partition splits and rebalancing;
- coordinate upgrades across compatible node versions;
- understand data locality, residency and cross-region transfer requirements;
- observe query plans and identify unexpected scatter-gather work.

A backup is not proven until a restore has been tested. A replica is not a backup: accidental deletion or corrupt writes may be replicated too.

## Worked Example: Route Three Queries

Use the illustrative placement above.

**Query A — one customer**

```sql
SELECT customer_id, email
FROM customers
WHERE customer_id = 120;
```

Customer 120 is in Shard A's range. The router can direct the request to Shard A. The chosen replica depends on consistency and routing policy.

**Query B — customers in a range**

```sql
SELECT customer_id, email
FROM customers
WHERE customer_id BETWEEN 100 AND 200;
```

Under this range layout, the requested range belongs to Shard A. If the range crossed the boundary at 500,000, the router would need both shards.

**Query C — global count**

```sql
SELECT COUNT(*)
FROM customers;
```

The database may run partial counts on A and B and combine them. A distributed query engine can optimise this, but the logical query needs information from both partitions.

## Practical Exercise

Draw two shards, each with a leader and one follower. Place account A-101 on Shard A and B-880 on Shard B.

1. Route a lookup for A-101 and explain why it is single-shard.
2. Route a query for all accounts and identify the participants.
3. Trace a transfer of 20 from A-101 to B-880 using prepare, commit and abort branches.
4. Describe what changes if Shard B's follower is unavailable but its leader is healthy.
5. Describe what changes if Shard B cannot be reached by the coordinator.
6. Identify one key choice that could create a hot partition and propose a way to detect it.

### Suggested answers

1. A-101's partition key maps to Shard A, so the router can send the lookup there.
2. A global query needs data from A and B, then a merge or aggregate step.
3. Both participants prepare. If both vote prepared, the coordinator commits both; if either cannot prepare, it aborts both.
4. The system may continue writes if its replication policy still has the required quorum. It may have reduced fault tolerance. Exact behaviour is product-specific.
5. The coordinator cannot safely assume the remote participant did nothing. The transaction may fail, wait or return an uncertain outcome while the system resolves the decision.
6. A sequential timestamp or ever-increasing key can concentrate new writes. Monitor per-partition write rate, queue depth, CPU, storage growth and latency; consider a different key or splitting strategy.

## Common Mistakes and Misconceptions

- **“Partitioning and replication are the same.”** Partitioning divides; replication copies.
- **“More nodes make every query faster.”** A query that touches many nodes can become slower because of network and coordination costs.
- **“A follower always has the latest data.”** Asynchronous replication can lag; read guarantees are product-specific.
- **“A timeout means rollback.”** The server may have committed before the response was lost. Check transaction state and use safe retry mechanisms.
- **“CAP means choose any two.”** The trade-off is specifically about behaviour during a network partition, under defined consistency and availability guarantees.
- **“A replica is a backup.”** Replication can copy accidental deletes and corruption. Keep independent backups and test restores.
- **“Distributed SQL is identical across vendors.”** SQL coverage, transaction guarantees, partitioning, failover and operational tools differ.

## Knowledge Check

1. In one sentence, distinguish partitioning from replication.
2. Which strategy is likely to spread uniformly distributed customer IDs across partitions: range, hash or list? What important query trade-off may follow?
3. A query filters on a known partition key. Why can routing it to one shard be cheaper than scatter-gather?
4. A follower is three seconds behind its leader. What risk exists if an application reads from that follower immediately after a write?
5. Why does a transfer between two shards need coordination?
6. In a two-phase commit explanation, what is the purpose of the prepare phase?
7. The coordinator times out after sending commit, and the client does not know the result. Why should the client not blindly repeat the transfer?
8. A global aggregate reads from 30 partitions. Explain why its tail latency may be influenced by one slow partition.
9. During a network partition, explain the consistency/availability tension without saying that a database must always choose any two CAP properties.
10. A workload has one extremely popular tenant whose records all map to one shard. Propose two measurements and one possible design response.

### Answer Guide

1. Partitioning divides a dataset into parts; replication keeps additional copies of a part.
2. Hash partitioning is designed to distribute well across hash buckets when key values are reasonably distributed. Range scans may need several partitions and key-to-partition locality is reduced.
3. The router can contact the owning partition rather than ask many nodes to search and combine results.
4. The read may return the old value, so the application could show stale state or make a decision using outdated data.
5. Both shards must commit or abort consistently; otherwise only one side of the transfer might take effect.
6. It asks participants to complete the work needed to be able to commit and durably record that prepared state before the final decision.
7. The original transfer may already have committed while its response was lost. A repeated transfer could move the money twice; use an idempotency key and transaction-status check.
8. The coordinator may need a response from every required partition, so one slow participant can delay the overall result.
9. When communication is partitioned, a system must decide whether to reject or delay some requests to preserve the defined consistent view, or respond in ways that may not preserve that view. The choice depends on product and operation.
10. Measure per-shard request rate and p95/p99 latency (also storage or queue depth). Consider splitting the tenant, changing placement, or isolating exceptionally large tenants while preserving query locality.

## Expected Learning Outcome

You can explain how a distributed SQL system places and routes data, distinguish partitioning from replication, trace a cross-shard transaction and identify the latency, consistency and operational costs introduced by distribution.

## Key Takeaways

- Partitions divide data; replicas copy data.
- Partition-key design shapes locality, balance and query routing.
- Single-partition work is usually simpler than scatter-gather or cross-shard work.
- Distributed transactions need a coordinated outcome across participants.
- Replication and failover improve resilience only under configured guarantees.
- Timeouts can leave the client uncertain; retries must be designed safely.
- Distribution creates network and operational costs that must be measured.

## References

- PostgreSQL Documentation, “Table Partitioning”: https://www.postgresql.org/docs/current/ddl-partitioning.html
- PostgreSQL Documentation, “Warm Standby”: https://www.postgresql.org/docs/current/warm-standby.html
- PostgreSQL Documentation, “Synchronous Replication”: https://www.postgresql.org/docs/current/warm-standby.html#SYNCHRONOUS-REPLICATION
- CockroachDB Documentation, “Architecture Overview”: https://www.cockroachlabs.com/docs/stable/architecture/overview
- Google Cloud Spanner Documentation, “Transactions”: https://cloud.google.com/spanner/docs/transactions
- Database System Concepts — Abraham Silberschatz, Henry Korth and S. Sudarshan.
