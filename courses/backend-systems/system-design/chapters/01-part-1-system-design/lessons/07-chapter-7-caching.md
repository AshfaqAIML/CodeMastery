---
lesson_id: SYSTEM-DESIGN-CH01-L07
title: "Chapter 7 — Caching"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 64
order: 7
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-7-caching"
---

**Summary.** Imagine a product catalog system. One product page is viewed 100,000 times per day.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what a cache is,
- what a cache hit is,
- what a cache miss is,
- what a cache key is,
- what a cache value is,
- what TTL means,
- what cache eviction means,
- what cache invalidation means,
- what stale data means,
- where caches can live in a system,
- what local caching is,

---

# Chapter 7 — Caching

In Chapter 6, you learned how databases become bottlenecks and how systems scale them using indexing, query optimization, connection pooling, replication, partitioning, and sharding.

One important idea appeared repeatedly:

Many database reads are repeated reads of the same data.

For example:

- thousands of users viewing the same product page,

- many requests loading the same task details,

- repeated profile lookups for the same user,

- frequent reads of configuration data,

- repeated queries for trending posts,

- repeated requests for the same video metadata.

If every one of those reads goes to the database, the database may become slow even when the data has not changed.

This is where caching becomes extremely useful.

Caching means:

Storing a copy of data in a faster place so future requests can be served without doing the full expensive work again.

This chapter teaches caching from first principles.

You will learn what a cache is, how cache hits and misses work, where caches can live, how to invalidate caches, how to avoid stale data, how distributed caches work, and when caching helps or hurts.

Caching looks simple at first.

But in real systems, caching is one of the most powerful and most dangerous tools in backend architecture.

Powerful because it can reduce latency and database load dramatically.

Dangerous because it can cause stale data, inconsistent behavior, thundering herds, hot keys, and difficult debugging.

The goal of this chapter is not to teach you “use Redis.”

The goal is to teach you:

What problem caching solves, how it changes request flow, what trade-offs it introduces, and when it is appropriate.

## Why This Matters

Imagine a product catalog system.

One product page is viewed 100,000 times per day.

The product data changes only once per day.

If every view queries the database, the database does 100,000 reads for data that barely changes.

That is wasteful.

With caching, the system might do:

- First request: read database, store in cache

- Next many requests: read from cache

- When product changes: invalidate or update cache

Now the database may do only a few reads instead of 100,000.

This can:

- make responses faster,

- reduce database cost,

- improve scalability,

- protect the database during traffic spikes,

- allow more users to be served with the same infrastructure.

But caching also introduces questions:

- How long can users see old data?

- What happens when the product price changes?

- What happens if the cache is down?

- What happens if many cache entries expire at the same time?

- What happens if one product becomes extremely popular?

- What happens if the cache and database disagree?

- Should we delete the cache or update it?

- Should the cache be per-server or shared?

These are system design questions.

Caching is not just “store data in memory.”

Caching is a trade-off between speed, freshness, complexity, and reliability.

## Prerequisites

Before this chapter, you should understand:

- what a client is,

- what a server is,

- what a request and response are,

- what an API is,

- what a database is,

- what reads and writes are,

- what latency and throughput are,

- basic database scaling ideas from Chapter 6.

No prior caching knowledge is required.

# Start With a Real-World Problem

Suppose you run an online store.

Customers frequently view product pages.

A product page may need:

- product name,

- description,

- price,

- images,

- stock status,

- rating,

- seller name.

At small scale, the architecture may be:

- [Customer Browser]

- |

- v

- [Web Server]

- |

- v

- [Database]

Every product page request goes to the database.

Now suppose one product becomes popular.

Maybe it is on sale.

Maybe it was featured on the homepage.

Maybe thousands of users view it within minutes.

The database suddenly receives many repeated reads for the same product.

- GET /products/123

- GET /products/123

- GET /products/123

- GET /products/123

- ...

The product data has not changed, but the database keeps doing the same work.

Latency increases.

Database CPU increases.

Other requests slow down.

Eventually, the system may become unstable.

One solution is to add a cache.

- [Customer Browser]

- |

- v

- [Web Server]

- |      |

- |      v

- |   [Cache]

- |

- v

- [Database]

Now the first request may read from the database and store the product in the cache.

Later requests can read from the cache.

This is much faster.

But now new problems appear:

- What if the price changes?

- What if stock becomes zero?

- What if the cache contains old data?

- What if the cache server crashes?

- What if the popular product creates a hot key?

- What if many users request the product at the exact moment the cache entry expires?

This chapter explains how to handle those problems.

# Intuition

A cache is like a desk drawer next to your workspace.

Imagine you work in an office and often need the same documents.

Without a cache:

Every time you need a document, you walk to the central archive, search the shelves, copy the document, and return.

That is slow.

With a cache:

You keep frequently used documents in a drawer near your desk.

When you need one:

- if it is in the drawer, you use it immediately;

- if it is not there, you go to the archive, get it, and maybe put a copy in the drawer.

The drawer is the cache.

The archive is the database.

The important idea:

A cache stores copies of data in a faster place to avoid repeated expensive work.

But there is a catch.

If the original document in the archive changes, the copy in your drawer may become outdated.

In caching, outdated data is called stale data.

So caching gives you speed, but it forces you to manage freshness.

# Core Concept

Let us build caching carefully, one concept at a time.

## 1. What Is a Cache?

### Simple explanation

A cache is a storage layer that keeps copies of frequently or recently used data so future requests can be faster.

### Formal term

Cache.

### Example

A web server may cache product details:

- Key: product:123

- Value: { name: "Wireless Mouse", price: 2500, currency: "USD" }

### Practical use

Caches are used to reduce:

- database reads,

- expensive computation,

- external API calls,

- file access,

- rendering work,

- network latency.

A cache is usually faster than the original source of data.

Common cache characteristics:

- small compared to full database,

- temporary,

- optimized for reads,

- may lose data without catastrophic failure if the original source remains.

Important beginner rule:

A cache should usually not be the only place where important data exists.

If the cache disappears, the system should be able to rebuild it from the source of truth.

## 2. What Is a Cache Hit?

### Simple explanation

A cache hit means the requested data was found in the cache.

### Formal term

Cache hit.

### Example

Request:

`Get product 123`

Cache contains:

`product:123 → product data`

**Result:**

`Cache hit`

The server returns data from cache without querying the database.

### Practical use

High cache hit rate usually means:

- lower latency,

- less database load,

- better throughput.

## 3. What Is a Cache Miss?

### Simple explanation

A cache miss means the requested data was not found in the cache.

### Formal term

Cache miss.

### Example

Request:

`Get product 456`

Cache does not contain `product:456`.

**Result:**

`Cache miss`

The server must read from the database or another source.

### Practical use

Misses are normal.

A system design question is:

What happens after a miss?

Usually:

- Read from source of truth.

- Store result in cache.

- Return result to client.

But if many misses happen at once, the database may become overloaded.

## 4. What Is Cache Hit Rate?

### Simple explanation

Cache hit rate is the percentage of requests that find data in the cache.

### Formula

`Hit rate = cache hits / total cache requests`

Example:

- 10,000 requests

- 9,500 hits

- 500 misses

Hit rate:

`9,500 / 10,000 = 95%`

### Why it matters

If your system receives 10,000 reads per second and cache hit rate is 95%, only 500 reads per second reach the database.

`Database reads/sec = total reads/sec × miss rate`

Example:

- Total reads/sec = 10,000

- Hit rate = 95%

- Miss rate = 5%

- Database reads/sec = 10,000 × 5% = 500

That is a huge reduction.

But if hit rate is only 20%, the cache helps much less.

`Database reads/sec = 10,000 × 80% = 8,000`

So cache effectiveness depends on workload.

## 5. What Is a Cache Key?

### Simple explanation

A cache key is the identifier used to store and retrieve cached data.

### Formal term

Cache key.

### Example:

- product:123

- user:42:profile

- tasks:user:42:status:open:page:1

- feed:user:99

### Practical use

Cache key design is extremely important.

A good cache key:

- is unique for the data being cached,

- includes necessary dimensions,

- avoids collisions,

- is not too large,

- does not contain secrets unnecessarily,

- supports invalidation.

Bad key:

`product`

Why bad?

Because many products would collide.

Better:

`product:123`

But even that may not be enough.

If product data varies by language, region, or user, the key may need those dimensions:

- product:123:lang:en:region:US

- product:123:lang:fr:region:CA

If the key omits language, French users may see English data.

This is a classic caching bug.

## 6. What Is a Cache Value?

### Simple explanation

A cache value is the data stored under a cache key.

### Formal term

Cache value.

### Example:

```text
{
  "product_id": 123,
  "name": "Wireless Mouse",
  "price_cents": 2500,
  "currency": "USD",
  "in_stock": true,
  "updated_at": "2026-10-05T10:30:00Z"
}


```
### Practical use

Cache values can be:

- raw database rows,

- serialized objects,

- JSON responses,

- rendered HTML fragments,

- computed results,

- tokens,

- counters,

- lists.

Important design question:

Should we cache individual objects or whole query results?

This has trade-offs.

## 7. Object Caching vs Query Result Caching

### Object caching

Cache individual entities.

Example:

- product:123 → product object

- user:42 → user object

Advantages:

- reusable across endpoints,

- easier invalidation by object ID,

- smaller values,

- better hit rate across different queries.

Disadvantages:

- may still require assembling multiple objects,

- may need additional queries for lists.

### Query result caching

Cache the result of a specific query.

Example:

`products:category:electronics:page:1:sort:price_asc → list of product IDs or full JSON`

Advantages:

- very fast for repeated identical queries,

- avoids joins and sorting.

Disadvantages:

- many possible query combinations,

- harder invalidation,

- stale results easier,

- lower reuse across slightly different queries.

Beginner recommendation:

Start with object caching for individual resources. Use query result caching carefully for hot, repeated, well-defined queries.

## 8. What Is TTL?

### Simple explanation

TTL means time to live.

It is the amount of time a cache entry remains valid before it expires.

### Formal term

TTL, Time To Live.

### Example:

`product:123 expires in 60 seconds`

After 60 seconds, the cache entry is considered stale or removed.

### Why TTL matters

TTL limits how long stale data can be served.

If a product price changes but invalidation fails, TTL eventually forces a fresh read.

### TTL trade-offs

Short TTL:

- fresher data,

- more database load,

- lower cache hit rate.

Long TTL:

- less database load,

- higher hit rate,

- staler data.

Example:

- TTL = 5 seconds → fairly fresh, more DB reads

- TTL = 1 hour → much less DB load, but users may see old price for up to 1 hour

The right TTL depends on how often data changes and how much staleness users tolerate.

## 9. What Is Stale Data?

### Simple explanation

Stale data is old cached data that no longer matches the source of truth.

### Formal term

Stale cache entry.

### Example

Database:

`price = 3000`

Cache:

`price = 2500`

The cache is stale.

### Why it matters

Stale data can cause user confusion or business problems.

Examples:

- old price,

- old stock status,

- old user permissions,

- old password reset state,

- old payment status,

- old inventory count.

Some stale data is acceptable.

Some is not.

System design question:

How stale is too stale?

For a video view count, a few seconds or minutes may be fine.

For a payment confirmation, stale data may be unacceptable.

## 10. What Is Cache Invalidation?

### Simple explanation

Cache invalidation means removing or updating cached data when the underlying data changes.

### Formal term

Cache invalidation.

### Example

Product price changes in database.

System deletes cache key:

`DELETE product:123`

Next request misses cache, reads fresh data from database, and stores it again.

### Why invalidation is hard

When data changes, copies may exist in:

- local application caches,

- distributed cache,

- CDN,

- browser cache,

- search index,

- materialized views,

- mobile app cache.

Keeping all copies fresh is difficult.

There is a famous saying:

There are two hard problems in computer science: cache invalidation and naming things.

The exact quote varies, but the lesson is real:

Invalidation is harder than it looks.

## 11. Eviction

### Simple explanation

Eviction means removing old or less useful cache entries to make room for new ones.

### Formal term

Cache eviction.

### Why needed

Caches have limited memory.

If the cache is full, it must decide what to remove.

### Common eviction policies

| Policy | Simple Meaning |
| --- | --- |
| LRU | Remove Least Recently Used |
| LFU | Remove Least Frequently Used |
| FIFO | Remove First In, First Out |
| Random | Remove a random entry |
| TTL-based | Remove entries after their time expires |
| LRU-K / TinyLFU | More advanced frequency/recency hybrids |

### LRU example

Cache can hold 3 items.

Recently used:

`A, B, C`

New item D arrives.

LRU removes the least recently used item.

If A was used longest ago, remove A.

### LFU example

Remove the item used least often.

If A was accessed 1 time and B/C were accessed 100 times, remove A.

### Practical use

Eviction policy affects hit rate.

For many systems, LRU is a reasonable default.

But workloads with frequent scans can pollute the cache.

Advanced policies may help.

You do not need to master eviction algorithms now.

Understand:

Caches are finite. Eviction is how they stay within memory limits.

# Where Caches Can Live

A common beginner misconception is:

Cache means Redis.

No.

Caching can happen at many layers.

## 12. Browser Cache

The user’s browser can cache assets and sometimes API responses.

Examples:

- CSS files,

- JavaScript files,

- images,

- fonts,

- API responses with cache headers.

Advantages:

- no server request needed for cached assets,

- very fast for user.

Disadvantages:

- controlled by client,

- hard to invalidate centrally,

- privacy/security concerns.

Example headers:

`Cache-Control: public, max-age=31536000`

For static assets with versioned filenames:

`/app.8f3a2b.css`

browser caching is extremely powerful.

## 13. CDN Cache

A CDN, or Content Delivery Network, caches content near users at edge locations.

Good for:

- images,

- videos,

- CSS,

- JavaScript,

- downloadable files,

- static website assets.

Example:

- User in India requests image

- Edge server near India may already have it

- No need to fetch from origin server far away

Advantages:

- reduces latency,

- reduces origin bandwidth,

- scales static content well.

Disadvantages:

- cache invalidation can be slow,

- dynamic personalized content is harder,

- cost and complexity.

You will study CDNs more in networking chapters, but for caching, understand:

A CDN is a distributed cache for content delivered to users.

## 14. Application Local Cache

Each application server can keep its own in-memory cache.

Example:

```text
App Server 1 local cache:
product:123 → data

App Server 2 local cache:
product:123 → data

```

Advantages:

- extremely fast,

- no network hop,

- simple to start.

Disadvantages:

- inconsistent across servers,

- duplicated memory use,

- hard to invalidate globally,

- cold start after server restart,

- may cause different users to see different cached versions.

Local cache is useful for:

- configuration data,

- rarely changing reference data,

- process-wide constants,

- short-lived hot objects.

But if multiple app servers exist, local cache alone can create consistency problems.

## 15. Distributed Cache

A distributed cache is a shared cache accessible by multiple application servers.

Example:

- App Server 1 --\

- App Server 2 ---+--> [Distributed Cache]

- App Server 3 --/

Advantages:

- shared across servers,

- more consistent than local cache,

- can be scaled independently,

- can store larger total memory than one app server.

Disadvantages:

- network hop,

- operational complexity,

- cache cluster can fail,

- hot keys can overload one cache node,

- requires serialization and key design.

Conceptual examples:

- Redis,

- Memcached,

- vendor-specific in-memory stores.

Important:

Do not learn Redis as a magic answer. Learn it as one implementation of a distributed key-value cache.

## 16. Database Cache

Databases often have internal caches.

Examples:

- buffer pool,

- query cache,

- index cache,

- execution plan cache.

Advantages:

- transparent to application,

- speeds repeated database work.

Disadvantages:

- limited control,

- still consumes database resources,

- does not reduce connection pressure,

- cannot serve requests if database is down.

Application-level caching can reduce load before requests even reach the database.

## 17. Operating System / File Cache

The operating system may cache file data in memory.

Example:

- frequently read files stay in OS page cache.

This is usually invisible to application designers, but it can affect performance.

For system design interviews, this is rarely the main focus.

But understand:

Caching exists at many layers, not only in application code.

# Cache Patterns

Now we study common ways applications use caches.

## 18. Cache-Aside Pattern

### Simple explanation

The application checks the cache first.

If data is present, use it.

If not, read from the database, store it in the cache, then return it.

This is called cache-aside because the cache sits beside the application logic.

### Read flow

```text
Client request
   ↓
App checks cache
   |
   +-- hit → return cached data
   |
   +-- miss → read database
                ↓
              write cache
                ↓
              return data


```
### Example pseudocode
def get_product(product_id):
    key = f"product:{product_id}"
    cached = cache.get(key)

    if cached is not None:
        return cached

    product = db.query_product(product_id)

    if product is not None:
        cache.set(key, product, ttl=60)

    return product


### Advantages

- simple to understand,

- application controls cache logic,

- works well with existing databases,

- cache can be disabled with less architectural change.

### Disadvantages

- application code must handle cache logic,

- race conditions possible,

- stale data possible,

- invalidation still required.

Cache-aside is one of the most common beginner-friendly patterns.

## 19. Read-Through Cache

### Simple explanation

The application asks the cache for data.

If the cache does not have it, the cache itself loads the data from the database.

### Flow

```text
App asks cache for product:123
   |
   +-- cache hit → return data
   |
   +-- cache miss → cache reads database
                      ↓
                    cache stores data
                      ↓
                    returns data to app


```
### Advantages

- simpler application code,

- cache logic centralized.

### Disadvantages:

- cache becomes more intelligent and complex,

- database connection logic may move into cache layer,

- harder to customize per-endpoint behavior.

Read-through is common in libraries and frameworks.

## 20. Write-Through Cache

### Simple explanation

When the application writes data, it writes to the cache and the database together.

### Flow

```text
App updates product
   ↓
Write to cache
   ↓
Write to database
   ↓
Return success

```

or depending on implementation:

- App writes to cache

- Cache writes to database

### Advantages

- cache stays fresh after writes,

- reads may hit cache often,

- useful when read-after-write consistency is important.

### Disadvantages

- write path becomes slower,

- if database write fails, cache may contain data that is not durable,

- more complex error handling.

Important caution:

Do not treat cache as source of truth.

If the database write fails, the cache should not keep the new value as if it succeeded.

## 21. Write-Around Cache

### Simple explanation

Writes go directly to the database, not to the cache.

The cache is updated only on reads.

### Flow

- App updates database

- Does not update cache

- Future reads may miss and load fresh data

### Advantages

- simpler write path,

- avoids writing data that may never be read.

### Disadvantages

- cache may remain stale until TTL expires or invalidation occurs,

- reads after writes may miss.

Often used with TTL or explicit invalidation.

## 22. Write-Back / Write-Behind Cache

### Simple explanation

The application writes to the cache first.

The cache later writes to the database.

### Flow

- App updates cache

- Cache acknowledges quickly

- Cache asynchronously writes to database

### Advantages

- very fast writes,

- can batch database writes,

- useful for some high-throughput systems.

### Disadvantages

- risk of data loss if cache crashes before database write,

- complex durability,

- harder consistency,

- not suitable for critical data unless carefully designed.

Beginner rule:

Avoid write-back caching for payments, orders, passwords, legal records, or any data that must not be lost.

## 23. Negative Caching

### Simple explanation

Cache the fact that something does not exist.

### Example

Request:

`GET /products/999999`

Database says:

`Not found`

Instead of querying the database every time for this nonexistent product, cache:

- product:999999 → NOT_FOUND

- TTL: 30 seconds

### Advantages

- protects database from repeated misses,

- useful against scanning attacks,

- reduces load for frequently requested missing keys.

### Disadvantages

- if object is created later, stale negative cache may hide it,

- needs careful invalidation on creation.

Negative caching is often overlooked by beginners.

# Cache Invalidation Strategies

Invalidation is the heart of caching difficulty.

Let us study common strategies.

## 24. TTL-Only Invalidation

### Simple explanation

Do nothing on write. Let cache entries expire after a time.

Example:

`product:123 TTL = 60 seconds`

If product changes, old data may remain up to 60 seconds.

### Advantages

- very simple,

- no write-path cache logic,

- robust if invalidation events are lost.

### Disadvantages

- stale data for TTL duration,

- not suitable for frequently changing critical data.

Use when:

- data changes slowly,

- staleness is acceptable,

- simplicity matters.

Examples:

- product descriptions,

- profile bios,

- configuration flags,

- non-critical metadata.

## 25. Delete-on-Write

### Simple explanation

When data changes, delete the cache key.

Next read repopulates cache from database.

### Flow

- Update database

- Delete cache key

Example:

- UPDATE products SET price = 3000 WHERE product_id = 123;

- DELETE cache key product:123

### Advantages

- simpler than updating cache directly,

- avoids writing partial or inconsistent cache objects,

- next read gets fresh data.

### Disadvantages

- causes cache miss after every write,

- race conditions possible,

- if delete fails, stale data remains until TTL.

Delete-on-write is often safer than update-on-write.

Why?

Because deleting forces the next reader to load the authoritative value from the database.

## 26. Update-on-Write

### Simple explanation

When data changes, update the cache value directly.

### Flow

- Update database

- Update cache

### Advantages

- avoids immediate cache miss,

- can provide fresh reads.

### Disadvantages

- more complex,

- risk of cache and database diverging,

- race conditions,

- may cache wrong version if concurrent writes happen.

Example race:

- Thread A updates DB to version 2

- Thread B updates DB to version 3

- Thread B updates cache to version 3

- Thread A updates cache to version 2

- Cache now stale even though DB is newer

This is why update-on-write must be done carefully.

## 27. Versioned Cache Keys

### Simple explanation

Include a version number in the cache key.

Example:

- product:123:v17

- product:123:v18

When product version changes, new key is used.

Old key may expire naturally.

### Advantages

- avoids some invalidation races,

- readers can request known version,

- useful for immutable or append-style data.

### Disadvantages

- old entries accumulate until TTL/eviction,

- clients must know current version,

- invalidation still needed for “latest version” pointers.

Versioned keys are useful in feeds, documents, and APIs with entity versions.

## 28. Event-Based Invalidation

### Simple explanation

When data changes, publish an event.

Cache invalidators consume the event and delete/update relevant cache keys.

### Flow

- App updates database

- Database/service publishes ProductUpdated event

- Event consumer invalidates cache keys

### Advantages

- decouples write path from cache invalidation,

- can invalidate multiple cache layers,

- scalable in complex systems.

### Disadvantages

- eventual consistency,

- events may be delayed or lost,

- requires message infrastructure,

- more operational complexity.

Use when:

- many caches depend on same data,

- invalidation must reach multiple services,

- TTL alone is too stale.

## 29. Invalidate by Pattern

Sometimes one entity change affects many cache keys.

Example:

Product price changes.

Cached keys may include:

- product:123

- products:category:electronics:page:1

- products:search:mouse

- user:42:wishlist

- feed:user:99

Deleting all related keys can be difficult.

Options:

- maintain lists of affected keys,

- use version tokens in values,

- use shorter TTL for aggregate caches,

- rebuild affected views asynchronously,

- avoid caching expensive aggregates if freshness matters.

Beginner lesson:

Object caches are easier to invalidate than query-result caches.

# The Cache Invalidation Race Condition

This is one of the most important caching concepts.

Suppose two operations happen concurrently:

- a read that misses cache,

- a write that updates database.

Bad sequence:

```text
Time 1: Reader checks cache → miss
Time 2: Reader reads old value from database
Time 3: Writer updates database to new value
Time 4: Writer deletes cache key
Time 5: Reader writes old value into cache

```

**Result:**

- Database has new value

- Cache has old value

The cache is now stale, and may remain stale until TTL expires.

This is a classic race condition.

## How to Reduce This Race

### Option 1: Use short TTL

Limits damage.

### Option 2: Delete cache after database write with some delay

Example:

- Update DB

- Delete cache

- Wait briefly

- Delete cache again

This is imperfect but sometimes used.

### Option 3: Use versioning

Reader only writes cache if version is still current.

Example:

- Read DB row with version 17

- Writer updates row to version 18

- Reader tries to cache version 17

- Cache rejects because current version is 18

This requires coordination.

### Option 4: Use transactional outbox or event-based invalidation

More robust but complex.

### Option 5: Avoid caching highly contended mutable data

If correctness matters more than speed, maybe do not cache it.

The important lesson:

Caching is not just storing data. It is managing concurrent copies of truth.

# Local Cache vs Distributed Cache

Let us compare these two major cache placements.

## 30. Local Cache

Each application server has its own cache in memory.

### Architecture

```text
[App Server 1] → [Local Cache 1]
[App Server 2] → [Local Cache 2]
[App Server 3] → [Local Cache 3]


```
### Advantages

- fastest access,

- no network hop,

- simple to add,

- no external dependency.

### Disadvantages

- inconsistent across servers,

- duplicate memory usage,

- hard to invalidate globally,

- cold cache after restart,

- different servers may have different hit rates.

### Good uses

- tiny reference data,

- configuration,

- feature flags,

- per-process caches,

- very short-lived hot objects.

## 31. Distributed Cache

A shared cache service used by all application servers.

### Architecture

- [App Server 1] --\

- [App Server 2] ---+--> [Distributed Cache]

- [App Server 3] --/

### Advantages

- shared view across servers,

- can be larger than one server memory,

- easier global invalidation,

- better hit rate if workload is shared,

- can survive individual app server restarts.

### Disadvantages

- network latency,

- operational complexity,

- cache cluster failure risk,

- hot keys can overload one node,

- serialization overhead.

### Good uses

- product pages,

- user sessions,

- API response caching,

- counters,

- shared feeds,

- rate limit counters.

## 32. Multi-Level Caching

Large systems often use multiple cache layers.

Example:

```text
Browser cache
   ↓
CDN cache
   ↓
Application local cache
   ↓
Distributed cache
   ↓
Database

```

A request may be served at the fastest layer that has valid data.

Advantages:

- very low latency for hot content,

- reduced load at each lower layer.

Disadvantages:

- complex invalidation,

- harder debugging,

- different layers may have different staleness.

Beginner rule:

Do not add five cache layers prematurely. Start with one well-designed cache layer.

# Redis and Memcached as Concepts

You may hear:

Use Redis for caching.

But the architectural concept is:

Use a fast shared key-value store as a distributed cache.

Redis and Memcached are examples of such stores.

## 33. What Is an In-Memory Key-Value Store?

### Simple explanation

It is a system that stores data in memory as keys and values.

It is optimized for fast lookups.

### Example:

- SET product:123 {...}

- GET product:123

### Why useful for caching

- fast reads,

- simple API,

- supports TTL,

- can be shared across servers,

- can store small objects or serialized data.

### Important caution

If the in-memory store loses data, the application should still be able to recover from the database.

For critical data, the database remains source of truth.

## 34. Redis Conceptually

Redis is often used as:

- cache,

- session store,

- rate limiter,

- queue,

- pub/sub system,

- small data store.

For caching, important features conceptually include:

- key-value storage,

- TTL,

- in-memory performance,

- optional persistence,

- data structures like strings, hashes, lists, sets, sorted sets.

Do not memorize Redis commands.

Understand the architectural role:

Redis can act as a shared fast cache layer between application servers and databases.

## 35. Memcached Conceptually

Memcached is a simpler distributed memory cache.

Common characteristics:

- key-value,

- in-memory,

- TTL,

- eviction,

- usually no persistence.

Architectural role:

Memcached can act as a shared cache for simple key-value objects.

Again, the concept matters more than the product.

# Caching and Consistency

Caching creates copies.

Copies can disagree.

This section teaches consistency thinking.

## 36. What Is Cache Consistency?

### Simple explanation

Cache consistency describes how closely cached data matches the source of truth.

### Perfect consistency

Cache always matches database.

Hard and expensive.

### Eventual consistency

Cache may be stale temporarily but becomes correct later.

Common and often acceptable.

### Stale-while-revalidate

Serve stale data immediately while refreshing it in the background.

Useful for performance.

Example:

- Cache entry age: 70 seconds

- TTL: 60 seconds

- Stale window: 30 seconds

- Request arrives

- Serve stale data now

- Trigger background refresh

- Next request may get fresh data

This avoids database spikes when popular entries expire.

## 37. Read-Your-Own-Writes with Cache

Problem:

User updates their profile.

System writes to database.

Cache still has old profile.

User immediately reloads page and sees old data.

Feels broken.

Solutions:

### Option 1: Invalidate cache on write

- Update DB

- Delete cache key

Next read gets fresh data.

### Option 2: Update cache on write

- Update DB

- Update cache

Careful with races.

### Option 3: Route recent user reads to database

For a short time after write, avoid cache for that user.

### Option 4: Include version in response and request

Client sends known version; cache/database ensures freshness.

### Option 5: Use local session cache

After write, store new value in user session or client state temporarily.

The right choice depends on how important freshness is.

## 38. When Strong Consistency Is Needed

Avoid aggressive caching or use careful invalidation for:

- authentication state,

- password changes,

- payment status,

- account balance,

- inventory reservation,

- legal documents,

- permission changes,

- security-critical configuration.

Example:

If an admin revokes a user’s permission, stale cached permissions may allow unauthorized access.

That is dangerous.

For such data:

- use short TTL,

- validate permissions at action time,

- avoid caching authorization decisions too broadly,

- use event-based invalidation,

- check source of truth for critical operations.

# Cache Stampede / Thundering Herd

A cache stampede happens when many requests miss the cache at the same time and all hit the database.

## 39. How It Happens

Imagine a popular product page.

Cache TTL is 60 seconds.

At second 60, the cache entry expires.

Suddenly 1,000 requests arrive.

All see cache miss.

All query database.

Database load spikes.

```text
Cache expired
   ↓
Many concurrent misses
   ↓
All read database
   ↓
Database overloaded

```

This is called:

- cache stampede,

- thundering herd,

- dog-piling.

## 40. Mitigations

### Option 1: Request coalescing / mutex

Only one request is allowed to rebuild the cache.

Others wait or receive stale data.

Conceptual flow:

- Request arrives

- Cache miss

- Try to acquire lock for key

- If lock acquired:

- read DB

- write cache

- release lock

- else:

- wait briefly or serve stale

Advantages:

- protects database.

Disadvantages:

- adds complexity,

- waiting requests may experience latency.

### Option 2: Stale-while-revalidate

Serve old data immediately.

Refresh in background.

- Cache entry expired but stale copy available

- Return stale copy

- Async worker refreshes cache

Advantages:

- low latency,

- avoids DB spike.

Disadvantages:

- users may see stale data.

### Option 3: Jittered TTL

Instead of all entries expiring at exactly 60 seconds, add randomness.

Example:

`TTL = 60 seconds ± random 10 seconds`

This spreads expiration over time.

Useful when many keys are created at once.

### Option 4: Refresh-ahead

Proactively refresh cache before expiry for known hot keys.

Example:

`If entry is 80% through TTL, background job refreshes it.`

Advantages:

- hot keys remain fresh.

Disadvantages:

- requires background infrastructure.

### Option 5: Limit concurrency to database

Use semaphores, rate limits, or queues to prevent too many simultaneous DB rebuilds.

# Hot Keys

A hot key is a cache key that receives unusually high traffic.

## 41. Examples

- viral tweet,

- celebrity profile,

- flash-sale product,

- breaking news article,

- popular video metadata,

- global configuration key.

## 42. Why Hot Keys Are Dangerous

In a distributed cache, data is often distributed by key hash.

If one key is extremely popular, all traffic for that key may go to one cache node.

- Cache Node 1: low load

- Cache Node 2: low load

- Cache Node 3: overloaded because hot key lives here

This can create a bottleneck even though the cache cluster overall has capacity.

## 43. Hot Key Mitigations

### Local cache

Add a small local cache in front of distributed cache for hot keys.

`App Server local cache → distributed cache → database`

If one app server gets many requests for hot key, local cache can absorb them.

But be careful with consistency.

### Key replication

Store hot key under multiple shuffled keys.

Example:

- product:123:shard0

- product:123:shard1

- product:123:shard2

Readers randomly choose one shard.

Writers invalidate/update all shards.

This spreads load across cache nodes.

### Precomputation

Render or assemble hot response ahead of time.

Example:

`homepage:featured_product:123 → fully rendered JSON/HTML`

### CDN caching

For public content, cache at edge near users.

### Rate limiting

Protect backend from abusive or excessive hot-key traffic.

# Caching and APIs

API design strongly affects caching.

You learned API design in Chapter 4.

Now connect it to caching.

## 44. GET Requests Are Cache-Friendly

GET requests usually read data.

They can often be cached.

Example:

`GET /v1/products/123`

may be cacheable.

But not always.

If response is private or highly personalized, caching must be careful.

## 45. POST, PUT, PATCH, DELETE Usually Require Invalidation

Write operations change data.

They often require cache invalidation.

Example:

```text
PATCH /v1/products/123
{
  "price_cents": 3000
}

```

After successful update:

- Invalidate product:123

- Invalidate related list caches if needed

## 46. Cache-Control Headers

HTTP headers can tell clients and intermediaries how to cache.

Examples:

- Cache-Control: public, max-age=60

- Cache-Control: private, max-age=30

- Cache-Control: no-store

- Cache-Control: no-cache

Meanings conceptually:

| Directive | Simple Meaning |
| --- | --- |
| public | May be cached by shared caches |
| private | Only cache in user-specific browser/client |
| max-age=60 | Valid for 60 seconds |
| no-cache | Must revalidate before using cached copy |
| no-store | Do not store response anywhere |

Be careful:

`no-cache` does not mean “do not cache.”

It means “do not use cached copy without checking if it is still valid.”

`no-store` is stronger.

## 47. ETag and Conditional Requests

An ETag is a version identifier for a resource.

Example response:

`ETag: "v17"`

Client later asks:

- GET /v1/products/123

- If-None-Match: "v17"

If unchanged, server returns:

`304 Not Modified`

No body sent.

This saves bandwidth.

ETags are useful for:

- browser caching,

- API clients,

- mobile apps,

- conditional fetches.

# Caching Computations, Not Just Data

Caches are not only for database rows.

They can store expensive computed results.

## 48. Examples

- recommended feed,

- search results,

- price calculations,

- tax estimates,

- machine learning predictions,

- rendered HTML,

- aggregated statistics,

- thumbnails,

- resized images,

- reports.

Example:

- recommendations:user:42 → list of product IDs

- TTL: 5 minutes

Instead of recomputing recommendations for every request, cache them.

But if user behavior changes rapidly, recommendations may become stale.

Trade-off again.

# Caching External Service Responses

If your backend calls a third-party API, caching can reduce:

- latency,

- cost,

- rate limit pressure,

- failure impact.

Example:

- weather:city:Berlin → API response

- TTL: 10 minutes

But external services may have their own caching rules and license restrictions.

Also consider:

- what if external API changes,

- what if response contains secrets,

- what if stale data is harmful.

# Caching Failure Paths

Caching can help during failures.

Example:

If database is slow or down, cache may still serve recent reads.

This is called graceful degradation.

But be careful:

- stale data may be misleading,

- write operations may need to fail or queue,

- authorization data should not be trusted too long during security incidents.

Example:

- During DB outage:

- - serve product pages from cache

- - block checkout

- - show “inventory may be outdated”

This is often better than total failure.

# Simple Example: TaskTracker Task Details

Suppose TaskTracker has:

`GET /v1/tasks/{task_id}`

Task details are read often and change occasionally.

Simple cache-aside design:

```text
Key: task:{task_id}
Value: task JSON
TTL: 60 seconds

```

Read flow:

```text
Client requests task 123
App checks cache
If hit → return task
If miss → read DB
Store in cache
Return task

```

Write flow:

- Client updates task 123

- App updates DB

- App deletes cache key task:123

- Return success

Next read repopulates cache.

This is enough for a small system.

Potential issues:

- race condition between read and write,

- related list caches may still be stale,

- if user updates and immediately reads, ensure invalidation works.

# Practical Example: Product Catalog

Consider an e-commerce product page.

Data:

- product name,

- description,

- price,

- images,

- category,

- rating,

- stock status.

Some data changes often:

- stock status,

- price during promotions.

Some data changes rarely:

- description,

- images,

- category.

A better caching strategy may separate concerns.

Example:

```text
product_basic:123 → name, description, images, category
TTL: 1 hour

product_price:123 → current price, promotion info
TTL: 10 seconds

product_stock:123 → in_stock, quantity_bucket
TTL: 2 seconds or not cached if critical
product_rating:123 → average rating, count
TTL: 5 minutes

```

The API server assembles the response from multiple cached pieces.

Advantages:

- rarely changing data cached longer,

- volatile data cached shorter or fetched fresh,

- invalidation scoped by data type.

Disadvantages:

- more keys,

- more complexity,

- partial staleness possible.

This is a realistic architectural pattern:

Do not cache a giant object if parts of it have different freshness requirements.

# Scaling Example

Suppose a product API receives:

`10,000 reads/sec`

Without cache, database handles:

`10,000 reads/sec`

With cache hit rate:

`95%`

Database handles:

`10,000 × 5% = 500 reads/sec`

That is a 20x reduction in database read load.

If peak traffic doubles to:

`20,000 reads/sec`

and hit rate remains 95%:

`Database reads/sec = 1,000`

Still manageable.

But if cache hit rate drops to 50%:

`Database reads/sec = 10,000`

The database may struggle.

So cache hit rate is a critical operational metric.

## Estimating Cache Memory

Suppose:

- Average cached product object = 2 KB

- Number of hot products to cache = 100,000

Approximate memory:

`100,000 × 2 KB = 200,000 KB = 200 MB`

Add overhead for metadata, fragmentation, and eviction.

Maybe plan for 300–500 MB.

If objects are 100 KB, memory becomes:

`100,000 × 100 KB = 10,000,000 KB = 10 GB`

So cache size depends heavily on value size.

Beginner lesson:

Do not cache huge objects casually. Large values consume memory and may reduce hit rate.

# Failure Scenario

Caching introduces failure modes.

Let us examine them.

## Failure 1: Cache Server Down

Architecture:

`App → Cache → DB`

If cache fails, all requests may miss.

Effect:

- database load spikes,

- latency increases,

- possible database overload.

Mitigations:

- cache cluster replication,

- circuit breaker around cache,

- fallback to database,

- rate limiting,

- local cache as first aid,

- load shedding for non-critical requests.

Important:

If cache is down, system should degrade, not collapse.

## Failure 2: Cache Returns Stale Data

Effect:

- user sees old price,

- user sees old stock,

- user sees old profile,

- admin sees old metrics.

Mitigations:

- shorter TTL,

- invalidation on write,

- event-based invalidation,

- versioned responses,

- separate volatile fields,

- avoid caching critical data.

## Failure 3: Cache Stampede

Effect:

- many simultaneous misses hit DB.

Mitigations:

- mutex/coalescing,

- stale-while-revalidate,

- jittered TTL,

- refresh-ahead,

- request limits.

## Failure 4: Hot Key Overloads One Cache Node

Effect:

- one node saturates,

- latency rises for that key,

- other nodes idle.

Mitigations:

- local cache,

- key replication/sharding,

- CDN,

- precomputation,

- isolate hot entities.

## Failure 5: Invalidation Event Lost

Example:

- DB updated

- Invalidation event fails to publish or consume

- Cache remains stale

Mitigations:

- TTL as safety net,

- retry events,

- dead-letter queue for failed invalidations,

- reconciliation jobs,

- version checks.

## Failure 6: Cache Poisoning

Bad data is written into cache.

Example:

- serialization bug,

- attacker-controlled input becomes key/value,

- wrong object stored under key,

- corrupted computed result.

Mitigations:

- validate data before caching,

- schema/version in cache values,

- avoid caching unsafe user input,

- namespace keys carefully,

- test serialization,

- ability to flush namespaces.

## Failure 7: Memory Exhaustion

Cache grows too large.

Effects:

- eviction increases,

- hit rate drops,

- application latency may increase,

- cache node may become unstable.

Mitigations:

- set memory limits,

- choose eviction policy,

- monitor hit rate and eviction rate,

- reduce value size,

- split caches,

- use compression if appropriate.

## Failure 8: Network Partition to Cache

App servers can reach database but not cache.

Effect:

- cache unavailable,

- fallback to DB.

Mitigation:

- timeouts,

- circuit breaker,

- degrade gracefully.

# Trade-Offs

Caching is full of trade-offs.

Let us make them explicit.

## Trade-Off 1: Cache vs No Cache

### No cache

Advantages:

- simpler,

- always reads source of truth,

- no invalidation complexity,

- fewer moving parts.

Disadvantages:

- slower,

- more database load,

- less scalable.

### Cache

Advantages:

- faster reads,

- lower DB load,

- better spike handling.

Disadvantages:

- staleness,

- invalidation complexity,

- extra infrastructure,

- new failure modes.

When to use cache:

- repeated reads,

- expensive reads,

- tolerable staleness,

- high traffic.

When not to cache:

- rarely read data,

- strongly consistent critical data,

- write-heavy data with little reuse,

- data where staleness is dangerous.

## Trade-Off 2: TTL vs Active Invalidation

### TTL only

Advantages:

- simple,

- robust,

- no write-path complexity.

Disadvantages:

- stale up to TTL.

### Active invalidation

Advantages:

- fresher data.

Disadvantages:

- complex,

- events can fail,

- races possible.

Often combine both:

`Active invalidation + TTL safety net`

## Trade-Off 3: Local Cache vs Distributed Cache

### Local

Fast but inconsistent.

### Distributed

Shared but network hop and operational complexity.

Hybrid:

- Local cache for very hot, short-lived data

- Distributed cache for shared consistency

## Trade-Off 4: Delete Cache vs Update Cache

### Delete

Simpler, safer, causes miss.

### Update

Avoids miss, but race-prone.

Default beginner recommendation:

Delete on write, unless you have a strong reason and careful concurrency control.

## Trade-Off 5: Cache Individual Objects vs Cache Whole Responses

### Objects

Reusable, easier invalidation.

### Whole responses

Faster for exact repeated requests, harder invalidation.

Use whole-response caching for:

- hot public pages,

- stable rendered content,

- CDN-cacheable assets.

Use object caching for:

- personalized APIs,

- entities with independent updates,

- services composing multiple objects.

## Trade-Off 6: Freshness vs Performance

More freshness:

- shorter TTL,

- more invalidation,

- more DB reads.

More performance:

- longer TTL,

- more caching,

- more staleness.

Ask:

What is the acceptable staleness for this data?

Examples:

| Data | Acceptable Staleness |
| --- | --- |
| Video view count | Seconds to minutes |
| Product description | Minutes to hours |
| Product price | Seconds, maybe zero for checkout |
| Inventory count | Very low or zero at purchase time |
| User permissions | Very low |
| Password reset state | Very low |
| Analytics dashboard | Minutes to hours |

## Trade-Off 7: Simplicity vs Hit Rate

A simple cache may cache whole objects with one TTL.

A complex cache may split fields, use multi-level caching, refresh-ahead, and per-key policies.

Complexity can improve hit rate and freshness, but increases bugs and operational cost.

Start simple.

Optimize when measurements justify it.

# Common Beginner Mistakes

## Mistake 1: Caching Everything

Not all data benefits from caching.

Bad candidates:

- rarely accessed data,

- highly volatile critical data,

- huge objects,

- write-heavy data with no reuse,

- data where staleness is dangerous.

Cache selectively.

## Mistake 2: Treating Cache as Source of Truth

If cache is the only place data exists, losing cache means losing data.

For important data:

- Database = source of truth

- Cache = copy

## Mistake 3: No TTL

If a cache entry never expires and invalidation fails, stale data may live forever.

Always have a safety TTL unless you have a very strong reason.

## Mistake 4: Bad Cache Keys

Example:

`user_profile`

instead of:

`user_profile:42`

or forgetting language, region, tenant, or version.

Bad keys cause wrong data delivery.

## Mistake 5: Ignoring Invalidation

Adding cache without deciding how it becomes invalid is dangerous.

Ask:

- What changes this data?

- Which keys must be invalidated?

- What if invalidation fails?

- What is the maximum acceptable staleness?

## Mistake 6: Caching Private Data in Shared Cache Without Authorization Awareness

Example:

`GET /v1/me/profile`

If cached under a global key without user context, one user may see another user’s data.

Keys must include user/tenant context when needed.

## Mistake 7: Updating Cache Before Database Write

Dangerous pattern:

- Update cache

- Update database

- Database fails

- Cache now contains data that never existed durably

Usually:

- Update database first

- Then invalidate/update cache

## Mistake 8: Not Handling Cache Failure

If cache is down, application should not crash.

It should fall back to database, with timeouts and protection.

## Mistake 9: No Monitoring

Monitor:

- hit rate,

- miss rate,

- latency,

- eviction rate,

- memory usage,

- error rate,

- hot keys,

- invalidation failures.

Without metrics, caching becomes guesswork.

## Mistake 10: Caching Huge Values

Large cache values:

- consume memory,

- increase network transfer,

- slow serialization,

- reduce hit rate.

Consider compressing, splitting, or caching references instead.

## Mistake 11: Forgetting Serialization Costs

Cache values often must be encoded/decoded.

JSON is convenient but may be large and slow.

Binary formats may be better for high-throughput caches.

But binary formats reduce debuggability.

Choose intentionally.

## Mistake 12: Using Cache as Queue or Database Replacement

A cache can store temporary state, but do not misuse it as:

- durable order store,

- message queue,

- primary database,

- audit log.

Use appropriate systems for those jobs.

# Deep Dive

Now we go deeper into practical caching design.

## Deep Dive 1: Designing Cache Keys

A cache key should encode all dimensions that affect the value.

Example:

Product page varies by:

- product_id,

- language,

- region,

- currency,

- user segment,

- device type,

- experiment bucket.

Possible key:

`product:123:lang:en:region:US:currency:USD:segment:new_user:exp:A`

This can become long.

Alternatives:

- hash parts of the key,

- split into multiple cached objects,

- avoid caching personalized variations,

- use version tokens.

Important:

If two requests can legitimately receive different values, they must not share the same cache key.

Otherwise one user may receive another user’s data.

## Deep Dive 2: Cache Namespaces

Use namespaces to group keys.

Examples:

- product:123

- user:42

- feed:user:42

- session:abc

- rate_limit:user:42

Namespaces help:

- debugging,

- bulk invalidation,

- access control,

- metrics,

- eviction policies.

Some caches support patterns or tag-based invalidation.

But pattern deletion can be expensive.

Design keys so invalidation does not require scanning huge key spaces.

## Deep Dive 3: Cache Value Versions

Include schema version in cached values.

Example:

```text
{
  "schema_version": 3,
  "data": { ... }
}

```

Why?

If your application changes object format, old cached values may break new code.

On read:

- If schema_version != expected:

- treat as miss

- rebuild from database

This prevents deserialization bugs.

## Deep Dive 4: TTL Jitter

If many keys are created at the same time, they may expire at the same time.

Example:

- All homepage modules cached at 12:00 with TTL 300 seconds

- All expire at 12:05

- Database spike

Add jitter:

`TTL = base_ttl + random(-10%, +10%)`

Example:

`base 300s → actual 270–330s`

This smooths expiration.

## Deep Dive 5: Request Coalescing

When many requests miss for the same key, allow only one to fetch from DB.

Conceptual:

- Request 1 misses cache, acquires lock, reads DB

- Request 2 misses cache, sees lock, waits or gets stale

- Request 1 writes cache

- Request 2 reads cache

Implementation can use:

- distributed lock,

- local single-flight,

- lease,

- async refresh.

Be careful with lock failures and timeouts.

## Deep Dive 6: Stale-While-Revalidate

Serve stale data while refreshing.

Conceptual cache value:

```text
{
  "data": { ... },
  "stored_at": 1000,
  "fresh_until": 1060,
  "stale_until": 1090
}

```

Request at time 1070:

- Data is stale but within stale window

- Return data now

- Trigger background refresh

This is useful for:

- feeds,

- recommendations,

- dashboards,

- product listings,

- public content.

## Deep Dive 7: Cache and Database Connection Pressure

Caching can reduce database connections if requests spend less time waiting for DB.

But cache misses can still create bursts.

During cache warmup after deployment or failure, many requests may miss simultaneously.

Mitigations:

- warm cache before traffic,

- gradual rollout,

- refresh-ahead,

- rate limits,

- connection pool tuning.

## Deep Dive 8: Multi-Tenant Caching

In multi-tenant systems, keys must include tenant.

Example:

- tenant:acme:product:123

- tenant:globex:product:123

Never rely only on application filters if cache key lacks tenant.

Otherwise one tenant may read another tenant’s cached data.

Also consider:

- per-tenant rate limits,

- per-tenant cache quotas,

- isolating huge tenants.

## Deep Dive 9: Caching Authorization Decisions

Authorization decisions are sensitive.

Example:

`Can user 42 delete task 123?`

Caching this for too long may allow revoked permissions to continue working.

Safer patterns:

- cache user roles with short TTL,

- cache resource ownership metadata,

- evaluate critical permissions at action time,

- invalidate on permission change,

- audit important decisions.

Do not cache “allowed” forever.

## Deep Dive 10: Cache Observability

Useful cache metrics:

| Metric | Why It Matters |
| --- | --- |
| Hit rate | Shows cache effectiveness |
| Miss rate | Shows DB pressure |
| Cache latency | Adds to request latency |
| Eviction rate | Indicates memory pressure |
| Key count | Capacity planning |
| Memory usage | Operational health |
| Error rate | Cache failures |
| Hot keys | Skew detection |
| Invalidation lag | Freshness risk |
| Stampede events | Spike detection |

Dashboards should answer:

- Is cache improving DB load?

- Is cache stale?

- Are hot keys causing skew?

- Are evictions hurting hit rate?

- Is cache failure degrading system?

# Active Learning Checks

Pause and think before reading answers.

## Think About It

Question:

Why can caching make a system faster but also make debugging harder?

Answer direction:

Caching reduces work by serving copies, but copies may be stale, inconsistent, or distributed across layers. When a user sees wrong data, the problem may be in cache, invalidation, serialization, key design, or source data. You must trace which layer served the response.

## Predict

Question:

A cache has TTL 5 minutes. A product price changes at 10:00. The cache entry was stored at 9:58. Invalidation fails. What happens?

Answer direction:

Users may see the old price until the cache expires at 10:03, assuming no other invalidation.

## Find the Bottleneck

Question:

A system has:

- 10,000 reads/sec

- Cache hit rate 30%

- Database slow

What is likely happening?

Answer direction:

Most requests still miss cache and hit database.

Possible causes:

- cache too small,

- poor key design,

- data too volatile,

- workload not cache-friendly,

- frequent evictions,

- cold cache.

## Find the Failure

Question:

The distributed cache crashes completely. Database is healthy but not sized for full traffic.

What should the application do?

Answer direction:

Fall back to database carefully:

- use timeouts,

- circuit breakers,

- rate limiting,

- serve degraded content,

- prioritize critical endpoints,

- avoid thundering herd.

## Compare

Question:

Which is safer for a product price cache?

Option A:

`Update cache before database`

Option B:

`Update database, then delete cache`

Answer direction:

Option B is safer.

Updating cache before DB risks caching data that never became durable.

Delete after DB is simpler and avoids caching uncommitted values, though races still need attention.

## Design This

Question:

Design caching for a user notification count.

Requirements:

- displayed frequently,

- changes when notifications arrive/read,

- short staleness acceptable,

- high read traffic.

Answer direction:

Possible key:

`notif_count:user:42`

Value:

```text
{
  "unread_count": 7,
  "version": 123
}

```

TTL:

`30–60 seconds`

Invalidation:

- increment/decrement counters on events,

- or delete cache on notification state change,

- use atomic counter if cache supports it,

- reconcile periodically with database.

If exact count is critical, avoid long TTL or store authoritative count in DB/cache with careful updates.

# Architecture Exercise

## Weak Design

A beginner adds caching to an API like this:

- [Client]

- |

- v

- [App Server]

- |

- v

- [Cache]

- |

- v

- [Database]

Rules:

- cache every GET response,

- TTL = 1 hour,

- no invalidation on writes,

- cache key is just URL path,

- includes user-specific data,

- no monitoring.

Example key:

`/tasks`

Value:

```text
{
  "user_id": 42,
  "tasks": [...]
}

```

## Your Task

Identify the problems.

Ask:

- Can one user see another user’s tasks?

- What happens when tasks change?

- What happens when data is personalized?

- What happens if cache grows too large?

- What happens if cache misses spike?

- How do you know if cache is working?

## Hint 1 — Key Design Hint

The key `/tasks` is not enough if response depends on authenticated user.

Use:

`tasks:user:42:status:open:cursor:xyz`

or similar.

## Hint 2 — Invalidation Hint

Writes must invalidate or update relevant keys.

If user creates/updates/deletes task, cached task lists may become stale.

## Hint 3 — TTL Hint

One hour may be too long for mutable user data.

Use shorter TTL or active invalidation.

## Hint 4 — Monitoring Hint

Track hit rate, latency, evictions, and errors.

Without metrics, you cannot know if cache helps or harms.

## Improved Design Direction

- [Client]

- |

- v

- [App Server]

- |

- +--> [Distributed Cache]

- |

- +--> [Database]

Cache keys:

- task:123

- tasks:user:42:status:open:cursor:xyz

TTL:

- task details: 60 seconds

- task lists: 10–30 seconds

Write flow:

- Update DB

- Delete task:123

- Delete or version user list caches

Add:

- negative caching for missing tasks,

- request coalescing for hot tasks,

- cache failure fallback,

- metrics.

# Design Exercise: Caching a Product Catalog

Design a caching strategy for an online product catalog.

System requirements:

- 1 million daily active users,

- 10 million product page views/day,

- 100,000 products,

- product descriptions change rarely,

- prices change occasionally,

- stock changes frequently,

- users may see personalized recommendations,

- read latency target p95 < 200 ms,

- database should not handle all product page reads.

Do not design full architecture.

Focus on caching.

## Step 1: Clarify What Can Be Cached

Ask:

- Is product page public or personalized?

- How stale can price be?

- How stale can stock be?

- Are recommendations user-specific?

- Do we need exact inventory at checkout?

Assume:

- basic product info is public,

- price may be slightly stale but not too stale,

- stock must be accurate near purchase time,

- recommendations are personalized,

- product descriptions rarely change.

## Step 2: Separate Data by Volatility

Do not cache one giant product object with one TTL.

Split:

- product_core:123

- product_price:123

- product_stock:123

- product_media:123

- product_reviews_summary:123

- recommendations:user:42

## Step 3: Suggested TTLs

| Cache Key | Example TTL | Reason |
| --- | --- | --- |
| product_core:123 | 1 hour | changes rarely |
| product_media:123 | 1 day or versioned | images rarely change |
| product_price:123 | 10–60 seconds | price important |
| product_stock:123 | 1–5 seconds or no cache for checkout | stock volatile |
| product_reviews_summary:123 | 5–15 minutes | aggregate can be stale |
| recommendations:user:42 | 1–10 minutes | personalized, changes with behavior |

Exact values depend on business requirements.

## Step 4: Cache Pattern

Use cache-aside for reads:

- App checks cache

- If hit, return

- If miss, read DB

- Store in cache

- Return

For writes:

- Update DB

- Delete affected cache keys

For price change:

- Delete product_price:123

- Delete related list caches if needed

For stock change:

- Delete product_stock:123

- Or use atomic counter with short TTL

- At checkout, verify stock from authoritative source

## Step 5: Handle Hot Products

For flash-sale product:

- add local cache with very short TTL,

- replicate hot key,

- use CDN for static product assets,

- precompute product page fragments,

- rate limit non-critical reads,

- use stale-while-revalidate for non-critical fields.

Checkout stock should not rely on stale cache.

## Step 6: Handle Cache Stampede

Popular product cache expires.

Use:

- jittered TTL,

- request coalescing,

- stale-while-revalidate for core data,

- refresh-ahead for known hot products.

## Step 7: Monitor

Track:

- hit rate by key type

- cache latency

- DB reads saved

- evictions

- hot keys

- invalidation lag

- error rate

Example:

If product_core hit rate is 98%, great.

If product_stock hit rate is 98% but users complain about wrong availability, TTL may be too long.

## Hint System

If you want to try before reading further:

### Hint 1 — Requirements Hint

Ask which data can tolerate staleness.

### Hint 2 — Architecture Hint

Split cache by volatility instead of caching one giant object.

### Hint 3 — Scaling Hint

Hot products need special handling: local cache, key replication, refresh-ahead.

### Hint 4 — Reliability Hint

Cache failure should fall back to DB with protection, not collapse.

## Final Solution Direction

A reasonable caching design:

- Clients

- |

- v

- CDN for static assets

- |

- v

- Load Balancer

- |

- +--> App Servers

- |

- +--> Local cache for very hot short-lived data

- |

- +--> Distributed cache

- |

- +--> Database

Cache keys:

```text
product_core:{id}
product_price:{id}
product_stock:{id}
product_media:{id}
reviews_summary:{id}
recommendations:user:{id}

```

Patterns:

- cache-aside reads,

- delete-on-write invalidation,

- TTL safety net,

- request coalescing for hot keys,

- stale-while-revalidate for non-critical data,

- authoritative stock check at checkout.

This balances speed, freshness, and complexity.

# Practice Questions

Try answering without rereading.

## Conceptual Questions

- What is a cache?

- What is a cache hit?

- What is a cache miss?

- What is hit rate?

- What is a cache key?

- What is a cache value?

- What is TTL?

- What is stale data?

- What is cache invalidation?

- What is eviction?

- What is LRU?

- What is local cache?

- What is distributed cache?

- What is cache-aside?

- What is read-through?

- What is write-through?

- What is write-back?

- What is negative caching?

- What is a cache stampede?

- What is a hot key?

- Why is delete-on-write often safer than update-on-write?

- What is stale-while-revalidate?

- What is jittered TTL?

- Why should cache values include schema version?

- Why must cache keys include user/tenant/language when relevant?

## Scenario Questions

### Question 1

A system has 10,000 reads/sec and 90% cache hit rate.

How many reads reach the database?

Answer:

`10,000 × 10% = 1,000 reads/sec`

### Question 2

A cache entry has TTL 300 seconds. Invalidation fails after a write.

What is worst-case staleness?

Answer:

`Up to 300 seconds, depending on when entry was cached and when write occurred.`

### Question 3

Many cache keys expire at the same time and database spikes.

What is this problem?

Answer:

`Cache stampede or thundering herd.`

### Question 4

One product receives 90% of cache traffic and overloads one cache node.

What is this problem?

Answer:

`Hot key.`

### Question 5

User updates profile and immediately sees old profile.

What consistency problem is this?

Answer:

`Read-your-own-writes violation due to stale cache.`

## Design Questions

### Question 1

Would you cache a user’s password hash?

Answer direction:

Usually no, not in a shared cache. Authentication should check authoritative store or secure session/token system. Caching password hashes can create security risk.

### Question 2

Would you cache a payment confirmation status?

Answer direction:

Only carefully. Payment status is critical. If cached, use very short TTL, strong invalidation, and verify authoritative status before irreversible actions.

### Question 3

Would you cache a public product description?

Answer direction:

Yes, often good. It changes rarely and is read often. Use TTL and invalidation on update.

### Question 4

Would you cache search results for a rare query?

Answer direction:

Maybe not. Rare queries may not benefit and can waste memory. Cache hot queries instead.

# Interview Questions

These are common beginner-to-intermediate system design interview questions.

## Question 1

Interviewer: What is caching and why do we use it?

Good answer direction:

Caching stores copies of data or computed results in a faster layer to reduce latency and avoid repeated expensive work. It is used to reduce database load, speed up reads, absorb traffic spikes, and improve user experience. The trade-off is staleness and invalidation complexity.

## Question 2

Interviewer: What happens on a cache miss?

Good answer direction:

The application reads from the source of truth, such as the database, then optionally stores the result in cache with a TTL before returning it. If many misses happen simultaneously, the database may be protected using coalescing, stale-while-revalidate, or rate limiting.

## Question 3

Interviewer: How do you invalidate a cache?

Good answer direction:

Common strategies are TTL expiry, delete-on-write, update-on-write, versioned keys, and event-based invalidation. Delete-on-write plus TTL is often a safe default. For complex systems, events can invalidate multiple cache layers, but require retry and monitoring.

## Question 4

Interviewer: What is a cache stampede and how do you prevent it?

Good answer direction:

A cache stampede occurs when many requests miss the cache at once and overload the backend. Prevention includes request coalescing, mutex/lock per key, stale-while-revalidate, jittered TTL, refresh-ahead, and limiting concurrent rebuilds.

## Question 5

Interviewer: What is a hot key?

Good answer direction:

A hot key is a cache key receiving disproportionate traffic. In distributed caches, it can overload one node. Mitigations include local caching, replicating the key across multiple cache keys, CDN caching, precomputation, and isolating hot entities.

## Question 6

Interviewer: Should you cache user-specific data?

Good answer direction:

Yes, but carefully. Cache keys must include user or tenant identity, and responses must not leak private data across users. Personalized data may have shorter TTL and stronger invalidation. Authorization should still be enforced at request time.

## Question 7

Interviewer: What is the difference between local and distributed cache?

Good answer direction:

Local cache lives inside each application server and is fastest but inconsistent across servers. Distributed cache is shared across servers, more consistent and scalable, but adds network latency and operational complexity. Large systems may use both.

## Question 8

Interviewer: When is caching a bad idea?

Good answer direction:

When data is rarely read, highly volatile, security-critical, requires strong consistency, or when staleness causes harm. Also avoid caching huge objects without need. Caching adds complexity; use it when benefits exceed costs.

## Question 9

Interviewer: How do you handle read-your-own-writes with caching?

Good answer direction:

Invalidate cache on write, update cache carefully with versioning, route recent user reads to primary, use session consistency, or return fresh data to client and avoid cached stale reads.

## Question 10

Interviewer: How do you measure whether caching is working?

Good answer direction:

Track hit rate, miss rate, cache latency, eviction rate, database load reduction, error rate, hot keys, and invalidation lag. Also measure user-visible latency and business metrics.

# Self-Check

Ask yourself honestly:

- Can I explain what a cache is in simple words?

- Can I explain cache hit, miss, TTL, eviction, and invalidation?

- Can I describe cache-aside read flow?

- Can I explain why delete-on-write is often preferred?

- Can I explain what stale data is and when it is acceptable?

- Can I design a cache key for user-specific data?

- Can I explain local vs distributed cache trade-offs?

- Can I describe a cache stampede and mitigations?

- Can I explain hot keys and how to reduce them?

- Can I decide whether a given piece of data should be cached?

- Can I explain how caching affects database load?

- Can I identify failure modes introduced by caching?

If you can answer most of these, you understand caching at a beginner-to-intermediate system design level.

If not, review:

- cache-aside,

- invalidation races,

- TTL vs invalidation,

- hot keys,

- cache stampede,

- and cache key design.

# DSA/Backend/Coding Connection

Caching connects strongly to data structures and algorithms.

| Programming Concept | Caching Connection |
| --- | --- |
| Hash map | Cache key-value lookup |
| LRU cache | Eviction policy |
| LFU cache | Frequency-based eviction |
| TTL timer | Expiration |
| Lock/mutex | Request coalescing |
| Queue | Background refresh jobs |
| Serializer/deserializer | Encoding cache values |
| Version vector | Cache consistency |
| Bloom filter | Negative caching / membership checks |
| Consistent hashing | Distributed cache key placement |
| Big-O complexity | Cache lookup vs database scan |

For example, a simple in-memory cache is often just a hash map plus TTL and eviction policy.

A distributed cache extends that idea across many machines.

Request coalescing uses locking ideas.

Cache invalidation uses versioning and event processing.

So caching is another place where system design is large-scale data structures.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what a cache is,
- what a cache hit is,
- what a cache miss is,
- what a cache key is,
- what a cache value is,
- what TTL means,
- what cache eviction means,
- what cache invalidation means,
- what stale data means,
- where caches can live in a system,
- what local caching is,

## Key Takeaways (recorded)

- This chapter taught you caching as a core system design tool.
- A cache stores copies of data in a faster place to avoid repeated expensive work.
- Caching can:
- reduce latency,
- reduce database load,
- improve throughput,
- protect systems during spikes,
- enable graceful degradation.
- But caching also introduces:
- stale data,

