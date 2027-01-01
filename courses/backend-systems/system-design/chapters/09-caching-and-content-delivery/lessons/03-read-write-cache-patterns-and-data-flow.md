---
lesson_id: SYSTEM-DESIGN-CH09-L03
title: "Read/Write Cache Patterns and Data Flow"
chapter_id: SYSTEM-DESIGN-CH09
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Read/Write Cache Patterns and Data Flow

## Lesson Summary

Different cache patterns place responsibility for loading, updating and persisting data in different parts of the system. Learn cache-aside, read-through, write-through, write-around and write-behind, then select a pattern for catalogue data, sessions and click counters.

## Why This Lesson Matters

A cache read is easy to draw; the difficult part is keeping the cache and authoritative store consistent enough for the product. If an application updates the database but leaves an old cache value, users see stale data. If it acknowledges a write before durable storage, a cache outage can lose information. A pattern is a set of ordering and failure decisions, not just a sequence of arrows.

## Prerequisites

Complete Lessons 9.1 and 9.2. Understand which data is authoritative, which values are safe to recompute, and what freshness means to the consumer. A **write** changes data; a **read** retrieves it. A **durable** write survives the failures covered by the system's durability guarantee.

## Learning Objectives

By the end of this lesson, you should be able to:

- trace cache-aside and read-through miss behavior;
- compare write-through, write-around and write-behind;
- identify the failure windows created by write ordering;
- choose different patterns for catalogue, session and click-counter data;
- explain why write-behind must not be assumed durable by default.

## Start by Naming the Source of Truth

Before choosing a cache pattern, identify the authoritative record. For a product description, it may be the catalogue database. For a session, it may be a dedicated session store with replication and persistence settings. For a click counter, the source of truth might be a durable event log or database rather than a transient counter key.

A cache can be a copy, a temporary acceleration layer or—in a deliberately designed system—part of a write path. Never let the word "cache" hide the durability contract. Ask what the API response means when it says “saved”.

## Cache-Aside: The Application Owns the Miss

In **cache-aside**, the application checks the cache. If the key is present and eligible, it returns the value. If the key is missing, the application loads the authoritative source, writes the result into the cache and then responds.

Flow:

1. Application checks cache.
2. On hit, return the cached value.
3. On miss, read from database.
4. Populate the cache with a TTL.
5. Return the source result.

This is often a good default for read-heavy product data because the application caches only items that users actually request. It is explicit and works with many cache products.

Its risks include duplicated miss work under concurrency, stale values after writes and the possibility that a slow database is overwhelmed by a wave of misses. Lesson 9.4 covers coalescing and invalidation. A cache miss must not be treated as exceptional; the source path needs capacity and timeouts.

## Read-Through: The Cache Layer Owns the Loader

In **read-through**, the application asks the cache for a key and the cache system or cache library loads the backing store when the key is absent. The application sees a lookup abstraction instead of writing the miss path itself.

The result can look similar to cache-aside from the user's perspective. The distinction is ownership: with cache-aside, application code performs the source read and cache fill; with read-through, a cache provider/loader abstraction performs that work.

Read-through can simplify repeated access logic, but the loader must still handle timeouts, source failures, negative results, key construction and consistency. It does not remove the need for invalidation or a freshness policy.

## Write-Through: Treat the Cache Update as a Synchronous Write Path

In a common **write-through** pattern, the application writes through the cache layer, which synchronously forwards the write to the backing store before reporting success. Depending on the product and library, the cache may update its own copy before or after persistence; the ordering guarantee must be documented.

The benefit is that the cache is kept aligned with the write path instead of waiting for a later miss. The cost is extra work on writes and a dependency on both cache and backing store. If either fails, the application needs a clearly defined success/failure result and repair behavior.

Do not assume that a cache write and database transaction are automatically atomic. If the cache accepts the value and the database write fails, or the database commits and the cache update fails, copies may disagree unless the pattern has explicit coordination or recovery.

## Write-Around: Persist First, Bypass the Cache

In **write-around**, the application writes to the backing store without inserting the new value into the cache. A later read loads the value into cache through the miss path.

This is useful for data that is written once and rarely read soon afterward. It avoids filling cache memory with one-time writes. However, if an old copy already exists in cache, the write-around operation still needs to invalidate it or otherwise prevent it from being served.

For example, a bulk update to thousands of catalogue descriptions may bypass cache population and invalidate affected keys. The next request loads the updated values on demand. If the invalidation is incomplete, old values can remain visible until expiry.

## Write-Behind: Acknowledge Before the Backing Store

In **write-behind** (also called write-back), the application writes to a cache or buffering layer and the backing-store update happens asynchronously later. The caller may receive success before the durable database write completes.

This can absorb bursts and combine many updates, such as incrementing counters or aggregating non-critical telemetry. It also creates a durability and ordering problem: if the cache node is lost before flushing the buffered changes, acknowledged updates may disappear.

A production write-behind design needs an explicit durability mechanism such as a persistent log, durable queue, replicated write buffer or a database feature with a documented guarantee. It also needs retry, replay, idempotency, ordering, back-pressure, monitoring and a recovery procedure. A Redis value sitting in memory is not automatically a durable event log.

Use write-behind only when the product can state exactly what can be lost, how much, and under which failures—or when the buffer itself has been engineered to meet the required durability target.

## Compare the Patterns

| Pattern | Read miss | Write path | Main benefit | Main risk |
|---|---|---|---|---|
| Cache-aside | Application loads source and populates cache | Usually source write plus invalidation/update | Simple, demand-driven | Miss storms and invalidation races |
| Read-through | Cache loader loads source | Independent write policy | Centralised loading | Loader behavior can be opaque |
| Write-through | Depends on read policy | Cache layer synchronously forwards to source | Cache updated as part of write flow | Added write latency and partial failure |
| Write-around | Application loads source on miss | Write bypasses cache | Avoids caching rarely-read writes | Old cached copy must be invalidated |
| Write-behind | Usually reads cache | Buffer/cache acknowledges, source persists later | Smooths bursts and batches work | Loss, reordering or delayed persistence |

Patterns can be combined. A product may use cache-aside for reads and write-around plus invalidation for updates. A session store may use a different write policy. The table is a vocabulary, not a requirement to select one pattern for an entire application.

## Write Ordering and Failure Windows

Consider a catalogue description update. The database is authoritative and the cache contains a copy.

**Database first, then invalidate:**

1. Update the database and commit.
2. Delete the cache key.
3. The next read misses and loads the new database value.

This is a common cache-aside approach, but there is a race: a reader may load the old value before the database commit and populate the cache after invalidation. The old value can then remain until it expires or another invalidation arrives.

**Invalidate first, then update the database:**

1. Delete the cache key.
2. A reader misses and loads the old database value before the update commits.
3. That reader repopulates the cache with the old value.
4. The update commits.

This can also leave an old value cached. There is no universal two-line ordering that makes cache and database changes atomic.

More robust approaches include versioned keys, generation numbers, transactional outbox events, ordered invalidation consumers, short TTLs and a policy that routes consistency-critical reads to the source. The right method depends on the database transaction boundary and event-delivery guarantees. Lesson 9.4 develops these techniques.

## Worked Example: Catalogue, Session and Click Counter

Choose patterns according to the data's meaning:

| Data | Suggested pattern | Reason and caution |
|---|---|---|
| Product catalogue descriptions | Cache-aside reads; source write then invalidation or versioned key | Read-heavy and safe to rebuild; stale window must be bounded |
| User sessions | Dedicated shared session store or read-through lookup with explicit expiry | Sessions are security-sensitive; expiry, revocation and availability must be deliberate |
| Product click counter | Durable event/stream ingestion with asynchronous aggregation; optionally cache a derived count | A transient write-behind cache alone may lose acknowledged clicks; aggregation must be idempotent |

Assume a catalogue item is read 5,000 times per minute but changed twice per day. Cache-aside reduces repetitive database reads. A user session may be read on many requests, but its revocation and expiry semantics are more important than maximising hit rate. A click counter can tolerate a short reporting delay, but if the business requires an auditable count, record the events durably before treating the aggregate as safe.

## Pattern Flows and Data Ownership

![Read/Write Cache Patterns and Data Flow: Read patterns distinguish application-owned cache-aside from cache-owned read-through; write patterns distinguish synchronous backing-store writes from bypass and delayed persistence.](../assets/svg/03-read-write-cache-patterns-and-data-flow.svg)

**Figure 9.3:** The diagram compares the normal path and the dangerous failure boundary. A pattern should be judged by who owns the write, when it becomes durable and how disagreement is repaired.

## Practical Activity: Draw Two Read/Write Flows

Choose two data types: a product description and a click counter. For each, draw the read path and write path. Mark the authoritative source, cache, persistence acknowledgement, invalidation point and retry behavior.

For the counter, specify what happens if the process crashes after the cache increments but before the durable event or database write is confirmed. State whether the system loses a count, retries it or can double-count it.

**Expected artefact:** Two sequence diagrams and a failure table covering cache unavailable, database unavailable, process crash and duplicate retry.

## Common Mistakes and Misconceptions

- **Treat write-behind as durable by default.** It may acknowledge before the durable store is updated. Require a documented buffer durability contract and recovery path.
- **Use one pattern for all data.** Descriptions, sessions, stock levels and counters have different freshness and correctness requirements.
- **Assume write-through is atomic across systems.** Cache and database can fail independently. State how partial success is detected and repaired.
- **Forget old entries in write-around.** Bypassing the cache does not remove a previously cached value. Invalidate or version it.
- **Return success before defining what success means.** An API should say whether data is persisted, queued durably or merely accepted by a volatile buffer.

## Knowledge Check With Answer Guidance

1. **What happens on a cache-aside miss?** The application loads the authoritative source, writes the result to cache under the chosen key and TTL, then returns the result.
2. **What if a cache write succeeds but the database write fails?** The system may hold a value that was not committed. It needs a consistency/repair plan; a cache success must not be mistaken for durable persistence.
3. **When is write-around useful?** For writes whose results are unlikely to be read soon, provided any previous cached copy is invalidated or versioned.
4. **Why is write-behind risky for payments or inventory?** Acknowledged data could be lost or delayed, violating business invariants. Use a durable transaction/queue/outbox and an authoritative state transition.
5. **Is read-through fundamentally faster than cache-aside?** Not necessarily. The main difference is ownership of the miss loader; performance depends on implementation and workload.

## Assessment and Expected Learning Outcome

Submit two data-flow diagrams and the failure table. Explain why each data type uses its pattern, what event makes the write durable, how the cache is repaired after partial failure and what user-visible behavior is allowed during an outage.

## Glossary

- **Cache-aside:** Application-managed cache lookup and source loading on misses.
- **Read-through:** Cache or provider-managed source loading on misses.
- **Write-through:** Synchronous write path through a cache layer to the backing store.
- **Write-around:** Write directly to the backing store while bypassing cache population.
- **Write-behind/write-back:** A pattern where persistence to the backing store is delayed after an earlier acknowledgement.
- **Durability:** A guarantee that committed/acknowledged data survives specified failures.
- **Write ordering:** The sequence in which source and cache mutations occur.
- **Transactional outbox:** A pattern that records a business change and an event in one database transaction for later delivery.

## Further Reading

- [Redis: Cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) — practical read-miss flow, TTL and invalidation.
- [Microsoft Azure Architecture Center: Cache-Aside pattern](https://learn.microsoft.com/azure/architecture/patterns/cache-aside) — application-managed cache loading and consistency trade-offs.
- [Microsoft Azure Architecture Center: Cache-Aside pattern considerations](https://learn.microsoft.com/azure/architecture/patterns/cache-aside#problems-and-considerations) — failure and stale-data considerations.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
