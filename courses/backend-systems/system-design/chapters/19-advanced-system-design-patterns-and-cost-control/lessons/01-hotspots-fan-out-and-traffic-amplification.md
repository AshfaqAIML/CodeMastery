---
lesson_id: SYSTEM-DESIGN-CH19-L01
title: "Hotspots, Fan-Out and Traffic Amplification"
chapter_id: SYSTEM-DESIGN-CH19
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,hotspots,fan-out,scalability"
---

# Hotspots, Fan-Out and Traffic Amplification

## Lesson Summary
Large systems rarely receive perfectly uniform traffic. A small number of users, keys, tenants or records can attract a disproportionate share of requests and overload one partition while the rest of the cluster remains underused. Fan-out can move work from reads to writes or the other way around, while sharded counters and coalescing spread or reduce pressure. The design challenge is to identify skew, measure amplification and choose where the work should happen.

## Prerequisites
Understand partitioning, caching, queues, load balancing, latency percentiles and asynchronous processing. A partition key determines where related records or operations are placed. A hot key is an identifier that receives unusually concentrated traffic. Fan-out means one logical operation causes work across multiple records, services or consumers.

## Learning Objectives
- identify hot keys, hot partitions, hot tenants and hot rows;
- compare fan-out-on-write and fan-out-on-read;
- design sharded counters and read-time aggregation;
- calculate request amplification and its effect on tail latency;
- select a hybrid strategy using access patterns, freshness and operational cost.

## Concept Coverage and Teaching Notes

### Hot keys and hot partitions
A hot key is a single logical key whose request rate is much higher than typical keys. A hot partition is a storage or compute partition receiving a disproportionate share of work. Related forms include a hot tenant, hot row, hot range or hot cache entry. These problems are caused by skew, not necessarily by insufficient total cluster capacity.

Consider a key-value workload where 10% of keys receive 90% of reads. Adding nodes may not help if the hottest key still maps to one partition or leader. A sequential timestamp or poorly chosen tenant key can also cluster writes into a narrow range. Measure skew by key, tenant, shard, partition, endpoint and operation. One useful diagnostic is the ratio between maximum and median partition load, alongside throttles, queue depth, lock wait and per-key latency.

A partition-key decision should balance distribution and query locality. Randomly spreading every record may improve write distribution but make common queries require many partitions. Composite keys, bucketing and time-based partitions can help, but each creates query and retention trade-offs. A database's adaptive capacity may soften uneven access, but it cannot make every hot-key pattern infinitely scalable; verify the storage engine's documented limits and the application's actual bottleneck.

Mitigations include caching, request coalescing, key replication, bucketing, dedicated partitions for noisy tenants, precomputation, queueing and admission control. Select a mitigation that addresses the measured bottleneck rather than applying all of them.

### Fan-out on write and fan-out on read
Fan-out-on-write performs distribution when an event is created. For a social feed, publishing a post may enqueue feed-entry writes for followers. Reading a feed is then relatively cheap because entries have already been materialised. This is attractive when reads are much more frequent than writes and follower sets are moderate.

Fan-out-on-read stores the original post once and gathers posts from followed accounts when the user opens the feed. Writes remain cheap, but reads perform more work: retrieve candidates, merge, rank and paginate them. This can be appropriate for accounts with very large follower sets, low read frequency or content where freshness and simplicity matter more than read latency.

The choice is not simply read-versus-write volume. Consider follower count distribution, feed-open frequency, ranking complexity, freshness, delivery delay, storage amplification, backfill requirements and failure recovery. Fan-out-on-write can create millions of queue tasks after one celebrity post. Fan-out-on-read can make a feed request query hundreds or thousands of sources. Both can become expensive or slow.

A hybrid strategy uses write fan-out for ordinary accounts and read-time inclusion for exceptional high-follower accounts. Store the original post once, materialise feed entries for a bounded audience, and merge high-follower content at read time. The threshold should be driven by measured work and freshness needs, not by an arbitrary universal follower count. A late or failed fan-out task should be retryable and idempotent; feed generation should tolerate duplicate delivery.

### Sharded counters
A single counter row that every worker updates can become a hot row. A sharded counter divides increments among N independent buckets. Each writer selects a bucket, often by hash or random assignment. A read sums the bucket values. If the workload distributes reasonably evenly, the write pressure per bucket is reduced.

Suppose one global counter receives 12,000 increments per second. Dividing it into 24 buckets gives an expected average of 500 increments per second per bucket, assuming even distribution. This is an estimate, not a guarantee: poor bucket selection, skew or a single hot writer can still concentrate requests. More buckets reduce write contention but make reads and maintenance more expensive.

Decide whether the counter must be exact and immediately consistent. A view count or approximate popularity counter can often tolerate delayed aggregation. Financial balances, inventory and permission decisions generally cannot use an approximate sharded counter as the source of truth. For exact totals, define how to aggregate, handle retries, deduplicate increments and recover failed updates. Periodic compaction may create a new hot spot if every read or merge runs at once.

### Request amplification and tail latency
Request amplification is the amount of downstream work generated by a logical request. One API request might trigger 15 service calls, 4 cache misses, 3 database queries and a retry. Define an amplification factor as downstream attempts divided by incoming logical requests, while being explicit about which operations are counted.

Amplification consumes connection pools, CPU, queue capacity and network bandwidth. Retries can amplify load precisely when a dependency is unhealthy. If each of three layers retries an operation up to three times, the maximum number of attempts may multiply across layers instead of adding. Use bounded retries, backoff, jitter, deadlines and idempotency, and assign retry ownership to a single appropriate layer. A logical request should not be allowed to generate unbounded work.

Fan-out also affects tail latency. If a response waits for every child request, the slowest child determines completion. With more required branches, the chance of encountering an outlier increases. Reduce unnecessary branches, batch calls, cache stable data, bound concurrency, set a total deadline and degrade optional enrichment. Do not skip a dependency when it protects a correctness invariant.

## Worked Example
**Scenario:** Handle a celebrity account with millions of followers.

Assume a creator has 5,000,000 followers and publishes 10 posts per day. A naïve fan-out-on-write design creates up to 50,000,000 feed-entry writes per day for that account alone, before retries, media notifications or secondary indexing. If a post is distributed in a short burst, the queue can become a temporary hot spot. The total database may have spare capacity while the partition or queue consumer group handling this creator is overloaded.

A pure fan-out-on-read design avoids those writes but makes every follower's feed request consult the celebrity's post stream. If many followers open the feed at once, the same celebrity data is fetched and ranked repeatedly.

Use a hybrid:
1. Store the post once as the authoritative record.
2. For ordinary accounts, asynchronously fan out feed entries to eligible followers.
3. For high-follower accounts, do not enqueue a write for every follower. Mark the post for read-time inclusion.
4. At feed read time, merge the user's materialised feed with a bounded set of high-follower posts.
5. Cache reusable candidate data, but keep authorization and visibility checks at the appropriate boundary.
6. Make feed-entry writes idempotent and track queue age, fan-out backlog, per-account work and p99 feed latency.
7. Recompute the threshold using observed write amplification, read amplification, storage cost and freshness objectives.

For the practical event-work estimate, a 5-million-follower post at 10 events per day is 50 million potential feed writes per day. If only 20% of followers are active, the design still needs to reason about whether to fan out to all followers, only active recipients or a delayed/online subset. Reducing unnecessary writes changes cost and latency; it also changes feed freshness semantics and must be stated.

## Practical Activity
Estimate event work for a feed with ordinary accounts and a small set of very high-follower accounts. Design a hybrid fan-out plan. Include read/write estimates, follower distribution, queue capacity, retry behaviour, deduplication key, freshness target, cache strategy, per-tenant isolation and failure recovery. Explain the threshold at which an account switches to read-time fan-out and what metric would make you revisit it.

## Common Mistakes and Misconceptions
- **Assume even traffic distribution:** average throughput hides hot keys and hot tenants. Inspect distribution and maximum-to-median load.
- **Fan out all work synchronously:** large audiences turn one post into a request timeout or traffic spike. Queue bounded, idempotent background work.
- **Treat adding nodes as the only solution:** one partition key or serialized write path may remain the bottleneck.
- **Use sharded counters for correctness-critical state:** aggregation and duplicate handling may violate the invariant.
- **Ignore read amplification:** moving writes out of the publish path can make every feed read much more expensive.
- **Retry without a bound:** retries increase work during overload and can create a feedback loop.

## Knowledge Check With Answer Guidance
1. **Why can one key saturate a cluster?** The key may map to one partition, leader, cache entry or serialized update path. Extra capacity elsewhere is not necessarily available to that key.
2. **How does fan-out trade work?** Fan-out-on-write spends work at publication and makes reads cheaper; fan-out-on-read keeps writes cheap and shifts aggregation work to reads.
3. **Why might a hybrid be better?** Ordinary accounts can be materialised cheaply while exceptional accounts are merged at read time, limiting worst-case write amplification.
4. **What makes a sharded counter inappropriate?** The invariant requires an immediately exact total, or the read aggregation and idempotency model cannot be made correct.

## Assessment and Expected Learning Outcome
Submit a traffic-skew analysis, a fan-out comparison and a hybrid feed design with calculations. A successful design identifies the concentrated resource, estimates amplification, explains how the chosen strategy moves work, and documents freshness, consistency, recovery and cost consequences.

## Glossary
- **Hot key:** Logical key receiving disproportionate traffic.
- **Hot partition:** Partition receiving disproportionate work.
- **Fan-out:** One logical event creates work for multiple records or destinations.
- **Fan-out-on-write:** Distribution performed when content is written or published.
- **Fan-out-on-read:** Distribution or aggregation performed when content is read.
- **Sharded counter:** Counter split into multiple independently updated buckets.
- **Request amplification:** Downstream attempts or operations generated per logical request.
- **Tail latency:** Slow end of a latency distribution, commonly p95 or p99.

## Further Reading
- AWS DynamoDB, Designing Partition Keys to Distribute Workload: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html
- AWS DynamoDB, Burst and Adaptive Capacity: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html
- AWS Well-Architected, Control and Limit Retry Calls: https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html
- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/

## Topic-Specific Visual
![Hotspots, Fan-Out and Traffic Amplification: One popular key creates downstream fan-out and uneven load.](../assets/svg/01-hotspots-fan-out-and-traffic-amplification.svg)

**Figure 19.1:** Follow a popular key through concentrated ingress, partition pressure and downstream fan-out. Compare the read-time and write-time paths, then locate the sharding and hybrid fan-out mitigations.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
