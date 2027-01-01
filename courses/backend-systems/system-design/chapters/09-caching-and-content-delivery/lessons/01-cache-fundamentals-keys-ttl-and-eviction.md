---
lesson_id: SYSTEM-DESIGN-CH09-L01
title: "Cache Fundamentals, Keys, TTL and Eviction"
chapter_id: SYSTEM-DESIGN-CH09
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Cache Fundamentals, Keys, TTL and Eviction

## Lesson Summary

A cache stores a reusable copy of data or a computed result so the next request can avoid repeating expensive work. Learn how lookups become hits or misses, how to design safe keys, how time-to-live controls freshness, and how memory pressure causes eviction.

## Why This Lesson Matters

A catalogue page may be requested thousands of times while its description changes only occasionally. Repeating the same database query for every request wastes time and capacity. A cache can reduce that work, but a bad key can mix tenants or languages, an unsuitable lifetime can show old data, and a memory limit can remove entries earlier than expected.

The important distinction is that a cache is a performance layer, not automatically the authoritative source of truth. A safe design makes it possible to rebuild cache entries from an authoritative source or to define explicitly what happens when a cached value is missing.

## Prerequisites

Review database reads and indexes from Chapters 6–7 and the scaling/replica concepts from Chapter 8. A database is the authoritative store in the examples unless stated otherwise. A cache is a faster layer that holds copies or derived results.

## Learning Objectives

By the end of this lesson, you should be able to:

- explain cache hits, misses and hit rate;
- design cache keys that include every dimension that changes the result;
- distinguish a time-to-live (TTL) from freshness and eviction;
- compare least-recently-used and least-frequently-used policies;
- set separate caching rules for product descriptions, inventory and other changing data.

## The Basic Lookup: Hit, Miss and Source Read

A cache is a lookup table from a key to a value. The key identifies the item; the value is the data or computed result stored for later reuse.

A **cache hit** occurs when the requested key exists and its value is eligible to be served. A **cache miss** occurs when the key is absent, expired, evicted or otherwise unusable. On a miss, the application usually calls the authoritative source, obtains the result and may store a new cache entry.

For a simple cache-aside flow:

1. The API receives a request for product SKU-482.
2. It builds the cache key.
3. It looks up that key.
4. If the entry is valid, the application returns it: a hit.
5. If it is missing, the application queries the database: a miss.
6. The application stores the returned value with a TTL and responds.

The **hit rate** is:

    hit rate = cache hits / total eligible cache lookups

Suppose an endpoint makes 10,000 eligible lookups in one minute. The cache serves 9,000 and misses 1,000.

    hit rate = 9,000 / 10,000 = 0.90 = 90%

If every miss goes to the database, the cache has reduced source lookups from 10,000 to 1,000 for this interval. That does not mean database load fell by exactly 90% overall: misses may be more expensive than hits, some requests may bypass the cache, and other endpoints may still query the database.

Measure hit rate by endpoint, key family and tenant where useful. A global 95% hit rate can hide a 5% cold-start population that is causing a serious database spike. Also measure miss latency, origin requests, bytes served, eviction rate and the age of values returned. A high hit rate is not a success when the cache is returning incorrect or unacceptably old data.

## Cache Keys and Values

A cache key must identify the exact result that can be safely reused. Include every input that changes the result, and avoid dimensions that do not matter.

Consider a product description. If the text differs by language, the language belongs in the key. If price or description differs by tenant-specific catalogue, the tenant or price-book identity belongs in the key as well.

Example key shapes:

    public:catalog:product:v3:locale=en:sku=SKU-482
    tenant:acme:catalog:product:v3:locale=en:sku=SKU-482
    inventory:v2:warehouse=WH-7:sku=SKU-482

The version segment lets the application change the value structure or interpretation without confusing old and new entries. It is often safer to use a namespace and schema version than to change a serialized object in place and assume every reader understands it.

**Key collision** means that two logically different requests produce the same key. If a tenant identifier is omitted, one tenant could receive another tenant's cached result. This is a data-isolation and privacy defect, not merely a performance bug.

A cache **value** can be a serialized object, a small representation, a rendered page, a query result or a computed aggregate. Keep it bounded. Large values consume memory and network bandwidth, and can create long serialization pauses. Store only fields needed by the cache consumer rather than caching an entire database row by default.

Do not put passwords, bearer tokens or other secrets directly into cache keys. Keys can appear in logs, metrics and debugging tools. Use stable, non-secret identifiers and enforce authorization before returning data. A cache lookup does not replace access control.

## TTL and Freshness

A **time-to-live** is the lifetime assigned to a cache entry. Once its TTL expires, the entry is no longer considered fresh under that cache's policy and normally must be reloaded or revalidated.

TTL creates a time-based bound on reuse. It does not guarantee that the value remains current until expiry. The source may change one millisecond after the cache was filled. A write invalidation or versioned key can shorten that stale window; TTL is a backstop when invalidation is missed or delayed.

For example, suppose a product description is allowed to be up to 15 minutes old. A 10-minute TTL may be reasonable, provided the product workflow also invalidates the key when a description changes. Inventory is different: an item can sell out within seconds. It may need a very short TTL, a cache used only for display, or no cache on the authoritative checkout decision.

A freshness policy should answer:

- How old may this data be when shown?
- Is a brief stale value harmless, confusing or dangerous?
- Does a successful write need to invalidate or replace the cache?
- What should happen if the source cannot be reached?
- Is a maximum age enough, or is read-your-own-writes required?

TTL choices are product decisions, not random tuning constants. A longer TTL usually improves the chance of a hit and reduces source load, but increases the period during which a missed invalidation can remain visible.

## Expiration Is Not Eviction

Expiration and eviction are different mechanisms.

- **Expiration** is a time rule: the entry's TTL has elapsed.
- **Eviction** is a capacity rule: the cache removes an entry to free memory, possibly before its TTL expires.

A cache can evict a value that is still within its TTL. A cache can also retain an expired record internally for a short time but refuse to serve it as fresh. The application should treat a missing or expired cache entry as a normal condition and reload from the authoritative source.

Memory pressure occurs when the cached working set grows beyond the memory budget. It can be caused by too many keys, values that are too large, high-cardinality query parameters, poor TTL discipline or an unexpected traffic pattern.

## LRU and LFU Eviction

An eviction policy decides which entries are candidates for removal when the cache needs memory.

**Least Recently Used (LRU)** prefers to remove entries that have not been accessed recently. The intuition is that recently used data is more likely to be requested again. LRU can work well when the workload has a hot working set that changes over time.

**Least Frequently Used (LFU)** prefers to retain keys that are accessed frequently and remove keys with lower observed frequency. It can help when a small group of items is consistently popular, although frequency counters need to adapt when popularity changes.

These are models, not perfect predictions. Implementations may approximate recency or frequency to reduce tracking overhead. Redis, for example, documents sampled approximations for LRU and LFU and several alternative policies; the policy must be selected against the workload rather than assumed to be exact.

LRU can discard an item that was popular yesterday but has not been read recently. LFU can retain an item that was popular last week even after demand has moved elsewhere unless its frequency estimate decays. Random eviction can be acceptable for some uniform workloads. A no-eviction policy may reject writes at the memory limit rather than silently removing keys. Learn the behavior of the specific cache product you deploy.

## Worked Example: Product Description Versus Inventory

A marketplace stores product description, product images and inventory availability. Assume descriptions change a few times a month, while inventory can change several times per minute.

Use separate keys and policies:

| Data | Example key | Candidate policy | Reason |
|---|---|---|---|
| Product description | `catalog:v3:locale=en:sku=482` | TTL of several minutes plus write invalidation | Description is reused and changes relatively slowly |
| Product image | Versioned asset URL | Long browser/CDN lifetime | New content can use a new URL |
| Inventory display | `inventory:v2:warehouse=7:sku=482` | Very short TTL or near-real-time read | Availability changes quickly |
| Checkout reservation | Not decided by a stale cache | Authoritative conditional write | Must protect the stock invariant |

The values should not share one combined cache entry with one TTL. A long description lifetime should not accidentally make inventory appear fresh for the same period. Checkout must re-check the authoritative inventory or reservation service; a cached display value is not permission to sell the last item twice.

The key also depends on the result's dimensions. Inventory for SKU-482 at warehouse 7 is not the same as inventory at warehouse 9. If the key omits the warehouse, the cache can show the wrong fulfilment availability.

## Cache Lookup and Memory Lifecycle

![Cache Fundamentals, Keys, TTL and Eviction: A key lookup produces a hit or a miss; misses load the source and populate the cache, while TTL and memory pressure independently determine whether entries remain usable.](../assets/svg/01-cache-fundamentals-keys-ttl-and-eviction.svg)

**Figure 9.1:** The lookup path and two separate removal mechanisms. Expiration is driven by age; eviction is driven by capacity.

Design the key first, then define the value, freshness bound and memory behavior. Instrument hits, misses, expirations, evictions and source latency together. This lets you distinguish a poor key or short TTL from a cache that is simply too small.

## Practical Activity: Keys and TTL Rules

Design cache rules for:

1. a user profile that may contain private information;
2. a public product description available in multiple languages;
3. a shipping quote based on destination, package size and service level;
4. inventory for a SKU at a specific warehouse.

For each item, write an example key, value shape, freshness requirement, TTL, invalidation trigger and authorization rule. Explain which entries may be evicted safely and which must never be treated as authoritative.

**Expected artefact:** A cache key catalogue and a policy table. Include at least one example of a key collision you prevented.

## Common Mistakes and Misconceptions

- **Use an incomplete tenant key.** This can return data across tenant boundaries. Review every input that changes the result and test with two tenants that request the same product identifier.
- **Assume TTL guarantees freshness.** TTL only limits reuse time. Writes may need explicit invalidation or version changes.
- **Confuse eviction with expiration.** An entry can disappear early because of memory pressure. A miss must be expected at any time.
- **Optimise only for hit rate.** A cache can have a high hit rate but return stale values or consume too much memory. Track freshness, tail latency and origin impact as well.
- **Cache the whole object without considering value size.** Large objects waste bandwidth and memory. Cache a bounded representation for the intended caller.
- **Treat cache contents as durable.** If a cache is cleared or evicts keys, the system must still recover correct values from its source or from a separately durable event/log.

## Knowledge Check With Answer Guidance

1. **What causes a cache miss?** The key may never have been stored, may have expired, may have been evicted, or may be rejected by a version/freshness rule. The application should follow the miss path safely.
2. **How do TTL and eviction differ?** TTL is an age/freshness rule. Eviction removes entries to manage capacity and can happen before TTL.
3. **Why should warehouse ID be included in an inventory key?** Because the result differs by warehouse. Leaving it out can return availability for the wrong fulfilment location.
4. **When might LFU be preferred to LRU?** When sustained popularity is a better signal than recent access, such as a stable popular catalogue set. Measure behavior; LFU can also retain yesterday's hot set too long.
5. **Does a 95% hit rate prove the cache is correct?** No. It says nothing by itself about data isolation, stale values, authorization or the 5% miss path.

## Assessment and Expected Learning Outcome

Submit the key catalogue and policy table. For every cached item, explain its result dimensions, acceptable age, invalidation rule and memory behavior. A strong answer separates display convenience from authoritative decisions and demonstrates that cache misses and early eviction are normal, tested paths.

## Glossary

- **Cache hit:** A valid cached value is found for a lookup.
- **Cache miss:** A usable value is not found and the source or another path must be consulted.
- **Hit rate:** The proportion of eligible cache lookups served as hits.
- **Cache key:** Identifier used to locate a cached value.
- **TTL:** Time-to-live; the configured reuse lifetime of an entry.
- **Freshness:** Whether a value is recent enough for its consumer's policy.
- **Eviction:** Removal of an entry to satisfy a memory or capacity policy.
- **LRU:** Least Recently Used eviction model.
- **LFU:** Least Frequently Used eviction model.
- **Working set:** The portion of cached data actively accessed during a period.

## Further Reading

- [Redis: Cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) — cache lookup, miss loading, TTL and invalidation.
- [Redis: Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) — memory limits and eviction policy trade-offs.
- [Google Cloud Architecture Framework: Caching](https://cloud.google.com/architecture/framework/performance/caching) — caching as a performance and system-design technique.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
