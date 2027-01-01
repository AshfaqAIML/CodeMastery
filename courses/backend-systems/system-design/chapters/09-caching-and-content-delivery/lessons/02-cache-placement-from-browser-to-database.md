---
lesson_id: SYSTEM-DESIGN-CH09-L02
title: "Cache Placement from Browser to Database"
chapter_id: SYSTEM-DESIGN-CH09
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability"
---

# Cache Placement from Browser to Database

## Lesson Summary

A system can cache the same resource at several layers: browser, CDN edge, application process, shared cache, database buffer cache and operating-system page cache. Learn what each layer can reuse, who shares it, how freshness is controlled and where private data must not leak.

## Why This Lesson Matters

Putting data in the wrong cache can make a system faster but incorrect or unsafe. A browser cache is private to a user agent; a CDN may serve a response to many users; an in-process cache is local to one application instance; and a distributed cache is shared across instances. These layers have different visibility, invalidation and failure properties.

## Prerequisites

Review HTTP request/response behavior from Chapter 2, API privacy and authorization from Chapter 5, and cache keys and TTL from Lesson 9.1. A CDN is a content delivery network: a geographically distributed set of edge locations that can serve reusable content closer to users. An origin is the source server or storage service from which the CDN obtains content.

## Learning Objectives

By the end of this lesson, you should be able to:

- compare browser/HTTP caches, CDN edges and application caches;
- distinguish local in-process caches from shared distributed caches;
- explain database buffer caching and OS page caching;
- trace an image request from browser through CDN to object storage;
- define a safe caching policy for a news site without exposing private responses.

## Think in Terms of Scope and Distance

A cache's placement determines the distance and number of systems between the caller and the reusable value. A browser cache can avoid a network request entirely. A CDN edge can avoid a trip to the origin region. An application cache can avoid repeated database work. A database buffer cache can avoid reading a data page from slower storage.

Closer is often faster, but closer layers may have narrower scope or weaker central control. A browser cache is not shared with other devices. An in-process cache is not automatically shared by two application servers. A CDN cache is shared across users only when the response and cache key are designed to be safe for that audience.

## Browser and HTTP Cache

A browser maintains cached responses and assets according to HTTP caching rules and the response's cache metadata. Reusing a response locally can avoid a network round trip and reduce server load.

The most important response header is **Cache-Control**. Common directives include:

- `max-age`: how long a response can be treated as fresh by a cache.
- `private`: the response is intended for a private cache, not a shared cache.
- `public`: permits shared caching when other HTTP rules allow it.
- `no-store`: instructs caches not to store the response.
- `no-cache`: storage may be allowed, but the response must be validated before reuse.
- `s-maxage`: freshness lifetime for shared caches, taking precedence over `max-age` for them.

Do not read `no-cache` as “do not store”. It means revalidation is required before reuse. Do not read `no-store` as “store and hide it”; it is the directive for not storing the response.

An **ETag** is a validator representing a particular version of a response. A client can send `If-None-Match` on a later request. If the representation has not changed, the server can respond with `304 Not Modified`, allowing the cached body to be reused. This avoids transferring the full body, although the request still reaches a server or cache that performs validation.

Use browser caching for versioned static assets such as JavaScript bundles, CSS and product images. A content-hashed filename can have a long immutable lifetime because a changed file receives a new URL. HTML often needs a shorter or revalidated lifetime because it points to current asset names and application configuration.

## CDN Edge Cache

A CDN stores eligible content at edge locations near viewers. If an image is already present and fresh at the selected edge, the CDN can return it without contacting object storage. This reduces origin traffic and can reduce delivery latency.

The **cache key** at the edge determines which requests are treated as equivalent. It commonly includes the URL path and may include selected query parameters, headers or cookies according to the CDN policy. Including too many dimensions fragments the cache and lowers reuse. Omitting a dimension that changes the response can leak or mix content.

For example, a public image URL such as:

    https://cdn.example.com/products/SKU-482/front-v4.webp

is a good candidate for long-lived edge caching if the asset is immutable and public. An account-specific invoice response is not. A response should not be made public just because a CDN is available.

HTTP headers and CDN-specific policies interact. A CDN can have minimum, default and maximum TTL settings; the effective policy must be tested with the origin's headers. For example, a nonzero CDN minimum TTL can override an origin's intention to avoid caching in some configurations. Always verify the effective cache policy, not only the header emitted by the application.

## Local and Distributed Application Caches

An **in-process cache** lives inside one running application instance. It is extremely close to the code and can be fast, but every instance has its own copy.

Imagine six API servers each caching the same product. They may all load it independently. When the product changes, invalidating only server A leaves servers B–F with old values. Local caches also disappear when a process restarts or is replaced. They are useful for small configuration, short-lived lookups and data where occasional per-instance variation is acceptable.

A **distributed cache** runs outside the application process and is shared by multiple instances. Redis or Memcached are common examples. Shared state avoids each server maintaining a separate copy, but every lookup crosses the network and the cache becomes another service to secure, monitor and operate.

Distributed caches need timeouts, connection limits, memory policies, key namespacing, availability planning and a response for cache failure. A shared cache can itself become a bottleneck or hot key. It is not automatically faster than local memory for every lookup.

A common layered strategy is local cache for a tiny set of very stable values and a distributed cache for reusable data shared across application instances. The invalidation policy must account for both levels.

## Database and Operating-System Caches

Databases cache data pages and index pages in memory. A query may be served from a database buffer without reading the page from persistent storage. This is one reason a query can become faster after its first execution even when the application has no separate Redis cache.

Operating systems also use a **page cache** to keep recently accessed file data in memory. Database storage engines and the operating system interact with this layer differently depending on the database, storage engine and I/O configuration. Avoid assuming that every byte is cached twice or that clearing an application cache will clear database or OS caches.

These lower layers are usually transparent to application code. They reduce physical I/O but do not replace an application cache's ability to reuse an API representation across requests. They also do not remove the need for good indexes, query plans or bounded result sets.

## Worked Example: An Image from Browser to Object Storage

A news website serves a public article image.

1. The browser requests a versioned image URL.
2. If the browser has a fresh response, it displays the local copy.
3. Otherwise the browser requests the CDN URL.
4. The CDN checks the cache key at the nearest edge.
5. If the edge has a fresh image, it returns the cached object.
6. If not, the CDN requests the origin, which reads the object from storage.
7. The CDN stores an eligible copy and returns it to the browser.
8. The browser may store its own copy according to HTTP cache policy.

A new image is published under a new content-versioned URL. This avoids waiting for every old copy to expire. If the same URL is overwritten, the system needs a deliberate invalidation/revalidation process and must account for copies at multiple edges and browsers.

## A Layered Cache View

![Cache Placement from Browser to Database: A browser and CDN can serve public assets before the request reaches the application; the application cache reduces database work, while database and OS caches reduce storage I/O.](../assets/svg/02-cache-placement-from-browser-to-database.svg)

**Figure 9.2:** Each layer has a different audience and invalidation boundary. The image path and the database-backed API path can share the same CDN but need different cache rules.

## Practical Activity: Map a News Site

Map caches for a news site with:

- public article HTML;
- public article images and CSS/JavaScript;
- a user's saved-article list;
- a personalised homepage;
- a breaking-news headline;
- an editor's unpublished preview.

For each item, choose the cache layers, state the audience, give an HTTP policy where applicable, identify the invalidation trigger and explain whether stale content is acceptable.

Pay special attention to shared-edge safety. A shared cache must not serve one user's saved list or an editor preview to another user. Explain how authentication and cache policy prevent that.

**Expected artefact:** A layered request map and a privacy/freshness matrix.

## Common Mistakes and Misconceptions

- **Cache a private response at a shared edge.** A personalised response can be returned to the wrong viewer if the cache treats different users as equivalent. Use private/no-store policy as appropriate and keep personalised data out of a public shared cache.
- **Assume local caches are shared.** Each process has its own memory. A multi-instance service needs a shared layer or a coherent invalidation strategy.
- **Treat every CDN response as public.** CDN products can cache private or authenticated responses under carefully designed policies, but the default safe design is not to share private data. Explicitly define the audience and key.
- **Assume a cache layer replaces another.** Browser and CDN caches reduce network/origin work; application caches reduce compute/database work; database and OS caches reduce storage I/O.
- **Ignore the effective TTL.** Headers, CDN minimum/default/maximum TTL settings and existing cached objects can interact. Test the actual behavior.

## Knowledge Check With Answer Guidance

1. **Which HTTP headers affect cache behavior?** Cache-Control is central; validators such as ETag support revalidation, and Vary identifies request headers that affect representation selection. Expires is also a historical freshness field.
2. **What data must not be placed in a public shared cache without a deliberate security design?** User-specific or confidential responses such as private account records, invoices, saved-item lists and editor previews.
3. **Why can two application instances disagree when using local caches?** They have independent memory and may load or invalidate entries at different times.
4. **What happens on an ETag revalidation when the object is unchanged?** The server/cache can return 304 Not Modified, so the cached body is reused.
5. **What does the database buffer cache do?** Keeps frequently used database pages in memory to reduce storage reads. It does not provide an application-level shared API response.

## Assessment and Expected Learning Outcome

Submit the news-site cache map and policy matrix. You should be able to trace a public asset from browser to origin, identify the audience at each layer, explain why local and distributed caches differ, and demonstrate that private responses cannot leak through a shared cache.

## Glossary

- **Browser cache:** A private HTTP cache maintained by a user agent.
- **CDN edge:** A distributed cache/location that serves content close to viewers.
- **Origin:** The authoritative server or storage location from which cached content is obtained.
- **In-process cache:** Data held in one application's process memory.
- **Distributed cache:** A separately operated cache shared across application instances.
- **ETag:** A validator identifying a representation version.
- **Revalidation:** Asking the origin or an upstream cache whether a stored response remains current.
- **Page cache:** Operating-system memory holding recently accessed file data.
- **Buffer cache:** Database-managed memory holding data and index pages.

## Further Reading

- [RFC 9111: HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111) — HTTP cache behavior, freshness, validators and shared/private caching.
- [Amazon CloudFront: Manage how long content stays in the cache](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) — origin headers, TTL controls and stale serving.
- [Amazon CloudFront: Cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cache-key-understand-cache-policy.html) — cache keys and TTL settings.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
