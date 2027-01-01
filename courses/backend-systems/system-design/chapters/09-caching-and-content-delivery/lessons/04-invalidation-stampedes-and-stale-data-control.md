---
lesson_id: SYSTEM-DESIGN-CH09-L04
title: "Invalidation, Stampedes and Stale-Data Control"
chapter_id: SYSTEM-DESIGN-CH09
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# Invalidation, Stampedes and Stale-Data Control

## Lesson Summary

A cache is only useful when the system knows how old a value may be and what to do when many requests need a refresh at once. Learn invalidation and versioned keys, request coalescing, stale-while-revalidate and origin protection, then apply them to a popular homepage and product-availability workflow.

## Why This Lesson Matters

When a popular cache entry expires, thousands of requests can miss simultaneously and overwhelm the database. When a cache is unavailable, an application that blindly sends every request to the origin can turn a small cache incident into a full outage. When stale data affects inventory or access control, serving the old value can be worse than returning an error.

This lesson connects three decisions: how to make old values unreachable, how to limit refresh work, and when the system is allowed to serve stale data or reject a request.

## Prerequisites

Complete Lessons 9.1–9.3. Understand TTL, cache-aside, source-of-truth ownership and the difference between an ordinary read and an authoritative state transition. A **stampede** is a burst of competing requests that all attempt the same expensive refresh. **Origin protection** means controlling requests sent to the database or service that produces the cache value.

## Learning Objectives

By the end of this lesson, you should be able to:

- compare delete invalidation and versioned keys;
- explain stampedes and request coalescing;
- design stale-while-revalidate and stale-if-error policies;
- protect the origin during cache failure or high miss rates;
- design fail-open/fail-closed behavior for product availability.

## Invalidation: Make an Old Value Unusable

**Invalidation** removes or marks a cached entry unusable after its source changes. It is difficult because the system must connect a write to every cached representation that depends on it.

Common approaches include:

- **Delete on write:** after a successful source update, delete the corresponding cache key. The next read reloads it.
- **Update on write:** update the cached value after the source commit. This can reduce the next miss but adds a second write that can fail.
- **Versioned keys:** include a version or generation in the key. After a change, increment the generation or publish a new version so readers stop requesting the previous key.
- **TTL backstop:** allow old entries to age out even if invalidation is delayed or lost.

For example, a public product page might use `product:482:v17`. A catalogue update creates version 18 and the page renderer now reads `product:482:v18`. The old key may remain until eviction, but current readers do not use it. Versioning is useful when a representation depends on several inputs or is distributed across many cache locations.

Versioned keys trade a simpler invalidation signal for possible orphaned entries and the need to distribute the current version. Deletion is simple but requires knowing all dependent keys. Tag-based invalidation can group related objects, but it needs metadata and a reliable index of dependencies.

## The Invalidation Race

Consider a database-first cache-aside write:

1. A writer commits a new product description in the database.
2. It deletes the cache key.
3. A reader that began just before the commit finishes loading the old database row.
4. That reader writes the old value to the cache after the delete.
5. Later requests can now see the stale value until the next invalidation or expiry.

This is a race between the source read and the invalidation. Reordering operations does not make two independent systems atomic. Safer choices include versioned keys, a generation check, an ordered invalidation event, a short TTL as a backstop and a refresh path that verifies the source version before publishing the cache value.

A **transactional outbox** can help deliver invalidations reliably: the source update and an event record are committed in the same database transaction, then a worker publishes the event. Delivery may still be repeated, so the consumer should be idempotent. The outbox does not make cache updates instantaneous; it makes the change notification recoverable.

## Stampedes and Request Coalescing

A stampede happens when many callers discover the same key is missing or expired and all query the source at nearly the same time. It is also called a thundering herd.

Imagine the homepage key normally handles 12,000 requests per second. If it expires just before a traffic peak, those requests may all miss. Without protection, a database query that was previously needed once per cache lifetime can suddenly be repeated thousands of times.

**Request coalescing** (also called single-flight loading) allows one request to refresh a key while other callers wait for, share or temporarily avoid repeating the same load. A per-process single-flight mechanism reduces duplicate work on one server; a distributed lease or coordination service can reduce duplicate work across servers. A distributed lock needs a bounded lease, owner token and safe release so one caller cannot unlock another caller's lease. If a lease expires while the original loader is still working, a second loader may start. A fencing/version check is needed when the consequences of concurrent refreshes matter.

Other controls include:

- **TTL jitter:** add a small random variation to expiration times so large groups of keys do not all expire together.
- **Early refresh:** refresh a popular key shortly before it expires.
- **Probabilistic refresh:** allow a request to trigger an early refresh according to a controlled probability, spreading refresh work over time.
- **Bounded refresh concurrency:** limit how many cache fills can hit the origin at once.
- **Stale serving:** return a known, bounded-stale value while a refresh runs when the product permits it.

These methods solve related but different problems. Jitter spreads expiration across keys; single-flight coalesces concurrent loads for one key; origin concurrency limits cap total refresh work.

## Stale-While-Revalidate and Stale-If-Error

**Stale-while-revalidate (SWR)** allows a cache to serve a stale response for a bounded extra window while it revalidates or refreshes in the background. The user receives a fast response, and a later request can receive the refreshed value. It is suitable for content where a brief delay is acceptable, such as a news homepage module or public catalogue description.

**Stale-if-error** permits a stale response to be used when the origin encounters an error, within a configured staleness window. It can improve availability for non-critical content when the origin is temporarily unavailable.

These are not permission to serve stale data forever. Define the maximum additional age, expose or log that stale mode is active, and stop using the value when the window expires. HTTP RFC 5861 describes these two independent Cache-Control extensions. CDN products may implement their own limits and policy interactions, so verify the effective configuration.

Never apply a stale policy blindly to a value whose correctness is safety- or money-critical. A stale article headline may be inconvenient. A stale “in stock” result used to authorise a purchase can oversell.

## Origin Protection During Cache Failure

If a shared cache goes down, the naive fallback is to bypass it and send every request to the database. That is a **fail-open** policy with respect to the cache dependency, but it may be catastrophic for the origin. A **fail-closed** policy rejects or pauses requests when the cache is unavailable, protecting the origin but reducing user-visible availability.

Real systems often choose a policy per data type and combine controls:

- **Circuit breaker:** stop sending requests to a failing dependency for a short period and allow controlled probes.
- **Bulkhead:** reserve bounded resources for separate workloads so one refresh storm cannot consume every connection.
- **Rate limit/admission control:** reject or delay excess requests before they reach the origin.
- **Queue and back-pressure:** buffer work only when delayed processing is acceptable and queue capacity is bounded.
- **Stale fallback:** serve a previously cached value only when its age and meaning are acceptable.
- **Load shedding:** prioritise critical operations and shed optional traffic during overload.

A cache should not be the only protection for an already overloaded database. Cache miss paths, cold starts, eviction storms and cache outages all need explicit capacity and failure tests.

## Worked Example: Prevent a Homepage Stampede

Assume one popular homepage module is requested 12,000 times per second. Its cache entry has a 60-second TTL. At expiry, 12,000 concurrent callers see a miss. If the loader issues one database query per caller, the origin receives 12,000 duplicate reads per second for the same payload.

With request coalescing local to 40 application instances, the load may fall to roughly one refresh per active instance (up to about 40 simultaneous source reads, depending on routing and timing) rather than 12,000. A distributed single-flight mechanism may reduce the work further, potentially to one active refresh for the key. It also introduces lock/lease and network failure concerns.

A practical design could:

1. Keep the last good homepage payload for a defined stale window.
2. Refresh early for this highly popular key.
3. Use request coalescing so callers share one refresh result.
4. Add jitter to related homepage keys to spread expiry.
5. Limit refresh concurrency and apply a database query timeout.
6. Serve the previous payload during the refresh window.
7. Stop stale serving after the approved maximum age and show a controlled fallback.

The goal is not to promise exactly one query in every failure scenario. The goal is to bound duplicate work and prevent a cache expiry from causing an origin overload event.

## Staleness and Refresh Control Flow

![Invalidation, Stampedes and Stale-Data Control: A write changes the cache generation or invalidates a key; expired popular entries use coalesced refresh with bounded stale serving, while origin protection controls fallback during outages.](../assets/svg/04-invalidation-stampedes-and-stale-data-control.svg)

**Figure 9.4:** Freshness, refresh coordination and origin protection are separate controls. The stale path is allowed only for data whose product contract permits it.

## Practical Activity: Product Availability — Fail Open or Fail Closed?

Design behavior for an e-commerce product availability endpoint when the shared cache is unavailable and the database is already under pressure.

Separate these actions:

- showing an approximate availability label on a product listing;
- confirming stock before checkout;
- reserving a unit;
- displaying a last-known count when the origin is unavailable.

For each, state whether to use fresh source data, bounded stale data, a retryable error or a rejected request. Explain how your policy prevents overselling and how it protects the origin.

**Expected artefact:** A decision matrix and failure-flow diagram covering cache miss, cache timeout, stale entry, database timeout and recovery.

## Common Mistakes and Misconceptions

- **Synchronise every TTL.** Identical expirations can cause a burst of misses. Add controlled jitter or stagger refreshes.
- **Cache errors indefinitely.** A temporary failure can become a persistent false result. Cache negative results only with a deliberate short TTL and cache transient errors only when their semantics are understood.
- **Use a distributed lock without a lease design.** A crashed loader can leave a permanent lock, or an expired lease can permit two loaders. Use bounded leases, ownership tokens and version checks where needed.
- **Serve stale inventory as an authoritative checkout decision.** A listing can display approximate status, but reservation must validate the current authoritative state.
- **Bypass cache without protecting origin.** A cache outage can send full traffic to a database that was sized for cache hits. Use admission control, bulkheads, timeouts and controlled degradation.
- **Assume invalidation is instantaneous and atomic.** Database commit, event delivery and cache deletion are separate operations unless explicitly coordinated.

## Knowledge Check With Answer Guidance

1. **Why can expiry create a stampede?** Many callers can observe the same missing/expired key at once and independently repeat the expensive source query.
2. **How does request coalescing help?** It allows concurrent requests for the same key to share one in-flight refresh instead of each loading the source.
3. **What does versioned-key invalidation provide?** It makes old entries unreachable by switching readers to a new generation/version, avoiding the need to find and delete every old physical key immediately.
4. **When is stale-while-revalidate appropriate?** When a bounded-stale response is acceptable and refresh can proceed in the background. It is not appropriate for every critical state.
5. **Should checkout fail open to a stale positive stock value?** No. It should confirm or reserve against the authoritative inventory state; otherwise it risks overselling.
6. **What happens if the cache is unavailable?** The policy must protect the origin. Depending on data and risk, serve bounded stale content, shed optional traffic, queue acceptable work or return a controlled error.

## Assessment and Expected Learning Outcome

Submit the homepage refresh design and product-availability decision matrix. Explain the invalidation race, the maximum stale age, how concurrent refreshes are bounded, what happens when the cache or origin fails, and which operation must fail closed to preserve the stock invariant.

## Glossary

- **Invalidation:** Making a cached value unusable after its source changes.
- **Versioned key:** A key containing a version/generation so old representations are no longer requested.
- **Stampede/thundering herd:** A burst of concurrent cache misses that repeat the same expensive source work.
- **Request coalescing:** Combining concurrent requests for the same key into one in-flight load.
- **TTL jitter:** Random variation added to TTLs to spread expiration times.
- **Stale-while-revalidate:** Serving a stale value within a bounded window while refreshing in the background.
- **Stale-if-error:** Serving a bounded-stale value when the origin fails.
- **Origin protection:** Controls that limit work sent to the authoritative database or service.
- **Fail-open:** Continuing through an alternate path when a dependency fails; may increase load on that path.
- **Fail-closed:** Rejecting or stopping an operation when required safety/correctness conditions cannot be verified.

## Further Reading

- [RFC 5861: HTTP Cache-Control Extensions for Stale Content](https://www.rfc-editor.org/rfc/rfc5861) — stale-while-revalidate and stale-if-error.
- [Redis: Cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) — invalidation and stampede-mitigation considerations.
- [Amazon CloudFront: Manage how long content stays in the cache](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) — TTL and stale-content behavior at the CDN edge.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
