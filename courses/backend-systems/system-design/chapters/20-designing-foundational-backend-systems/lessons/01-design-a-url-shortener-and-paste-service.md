---
lesson_id: SYSTEM-DESIGN-CH20-L01
title: "Design a URL Shortener and Paste Service"
chapter_id: SYSTEM-DESIGN-CH20
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 1
tags: "system-design,url-shortener,redirects,caching,abuse-prevention"
---

# Design a URL Shortener and Paste Service

## Lesson Summary
A URL shortener converts a long destination into a compact code and serves that mapping on a very read-heavy redirect path. A paste service stores text content and returns a compact link to retrieve it. The design must generate identifiers safely, resolve redirects quickly, enforce expiry and ownership, prevent unsafe destinations and keep analytics from slowing the critical path.

## Prerequisites
Understand HTTP methods and status codes, relational data modelling, indexes, caches, rate limiting and basic security. A redirect response tells a client to request another URI. A short code is the compact identifier used to look up the stored destination or paste.

## Learning Objectives
- compare random and counter-derived short-code generation;
- reason about collision probability and uniqueness enforcement;
- design the redirect read path and cache policy;
- model ownership, expiry and paste visibility;
- isolate analytics and abuse controls from the latency-sensitive redirect path.

## Concept Coverage and Teaching Notes

### Short codes, entropy and collisions
A short code is a compact public identifier mapped to a destination. The code alphabet and length determine the identifier space. With Base62 characters (A–Z, a–z and 0–9), a code of length 8 has 62^8 possible values, approximately 2.18 × 10^14. A larger space reduces collision probability but increases URL length.

Random generation chooses a code independently for each new link. Use a cryptographically secure random generator when codes should be difficult to guess. The database must still enforce uniqueness: a collision is possible, even if rare. On a unique-constraint conflict, generate a new candidate and retry a bounded number of times. Do not check first and insert later without a unique constraint; concurrent creators can both observe that a code is unused.

For a rough birthday-bound estimate, expected collision pairs are approximately n(n−1)/(2M), where n is the number of codes and M is the code space. With one million records and an eight-character Base62 space, the approximation is about 0.0023 expected collision pairs. This is not a direct probability for every insertion, and the exact probability differs; the useful lesson is that risk rises with the square of record count. Increase code length or use a different allocation strategy as volume grows.

Counter-derived codes allocate a unique sequence number and encode it in Base62. If allocation is atomic and monotonic, collisions are avoided within the allocator's domain. However, raw counters expose approximate creation volume and make codes enumerable. A database sequence can also become a write bottleneck at very high creation rates or across regions. A distributed ID generator can allocate ranges or encode time/node information, but introduces clock, coordination or uniqueness assumptions.

Obfuscating a sequential ID is not the same as making it secret. If codes protect private resources, use authorization or high-entropy capability tokens. Do not rely on obscurity. A practical design may use a database-generated unique ID, encode it for compactness, and use a separate random token when unguessability is part of access control.

### Redirect read path and caching
The redirect path is usually much more frequent than link creation. A request arrives for a short code; the service validates its syntax; checks a cache; reads the mapping on a miss; checks active status, expiry and access policy; records minimal analytics asynchronously; then returns a redirect.

A cache-aside design stores frequently used code-to-destination mappings in Redis or an in-process cache. On a miss, load the mapping from the database and populate the cache with a bounded TTL. Cache only active mappings and consider negative caching for unknown codes with a short TTL. A hot link may benefit from CDN or edge caching, but invalidation and revocation become more complex.

Redirect status affects clients and caches. A temporary redirect such as 302 or 307 communicates that the mapping may change; a permanent redirect such as 301 or 308 may be cached aggressively by browsers and intermediaries. If owners can edit or disable destinations, a temporary redirect is generally easier to operate. Method-preserving semantics differ: 307/308 preserve the request method, while 301/302 have historical method-changing behaviour in some clients. Most shortener visits are GET, but the API should define allowed methods deliberately.

Caching trades latency and database load against staleness. If a destination is disabled for abuse, a long-lived cache entry may continue redirecting. Use short TTLs, explicit invalidation, versioned entries or a safety check for high-risk changes. Do not assume every edge cache can be synchronously purged globally.

### Expiry, ownership and visibility
A mapping should include short code, destination, owner, created time, expiry time, status, visibility policy and optional metadata. A paste record additionally needs content type, content length, storage location or body, retention, access scope and possibly a password or one-time viewing policy.

Expiry is a state transition, not just a timestamp displayed in the UI. Check expiry on the redirect/read path even if a cleanup worker has not deleted the record. A background job can later remove data and cache entries. Use a clear policy for time zones and clock boundaries; store timestamps in a consistent representation such as UTC. Decide whether expired codes can ever be reused. Reuse risks old browser bookmarks and caches pointing at a different destination; permanent non-reuse is safer for many public shorteners.

Ownership controls who can edit, disable, delete or view analytics. Public redirectability does not imply public edit access. Paste content can be public, unlisted or private; unlisted means difficult to discover, not protected from anyone who obtains the link. Private pastes require authentication and authorization. Password-protected content requires secure password verification and careful brute-force controls.

### Abuse and analytics
A shortener can be abused for phishing, malware delivery, spam, open redirects, affiliate abuse and automated enumeration. Accept only supported destination schemes such as HTTP and HTTPS; reject dangerous schemes and malformed destinations. Consider reputation checks, reporting, domain restrictions, per-user quotas, rate limits and rapid disablement. A URL shortener is an attractive abuse amplifier because a trusted short domain can conceal the destination.

Do not accept an arbitrary redirect target supplied on every redirect request. The service should resolve a stored, policy-checked destination associated with a code. This prevents the shortener endpoint from becoming an open redirect.

Analytics may record click counts, referrer, coarse geography or user-agent categories, but these fields raise privacy and retention concerns. Do not block the redirect while writing analytics. Persist a small event to a queue or outbox, aggregate asynchronously and tolerate duplicate events. Counts may be eventually consistent. Define which events are counted: request, bot-filtered visit, unique visitor approximation or confirmed human click.

## Worked Example
**Scenario:** Compare random identifiers with counter-derived encodings.

Assume a service expects 50 million new links over its first few years and redirects greatly exceed creates. Eight-character Base62 provides approximately 2.18 × 10^14 possibilities, but a random allocator still needs unique enforcement and retries. If the product needs unguessable links, prefer a longer random code generated by a cryptographically secure source. If compactness and non-enumerable creation volume matter less than deterministic uniqueness, an atomic counter encoded in Base62 is simpler, but raw sequence codes reveal growth patterns.

A reasonable hybrid architecture can generate a database-backed unique internal ID, encode it for a compact public code, and add a separate random access token for private pastes. The mapping table has a unique index on short_code and a normal index for owner/status/expiry queries. Creation inserts the mapping and returns its URL. Redirect reads use cache-aside; cache misses load the authoritative row and validate status/expiry. Analytics is queued after the response path has been committed.

Compare two designs:

| Choice | Benefit | Risk or cost | Suitable when |
|---|---|---|---|
| Random CSPRNG code + unique index | Harder to enumerate | Collision retry and code-space sizing | Unlisted links or privacy-sensitive codes |
| Counter + Base62 | Compact and collision-free within allocator | Enumerable; allocator coordination | Public mappings where authorization is separate |
| Internal ID + independent capability token | Separates lookup from access secret | More state and lifecycle management | Private pastes or restricted shares |

## Practical Activity
Produce a URL-shortener architecture, API and data model with a bottleneck analysis. Specify create, redirect, edit, disable, delete and analytics APIs. Define uniqueness constraints, collision retry, expiry behaviour, redirect status, cache TTL/invalidation, per-user quotas, abuse response and privacy-aware analytics. Estimate read/write volume using an explicit workload and identify when the database, cache or analytics pipeline becomes the bottleneck.

## Common Mistakes and Misconceptions
- **Ignore collisions:** uniqueness must be enforced by the datastore, not only by probability.
- **Use sequential IDs as secrets:** predictable codes are enumerable; authorization must be separate.
- **Block redirect on analytics:** an analytics outage should not make redirection unavailable.
- **Use permanent redirects without considering edits:** browser or intermediary caching can outlive a destination change.
- **Trust unlisted links as private:** anyone who obtains the link may share it.
- **Allow arbitrary destination schemes:** validate destinations and restrict the service to supported safe schemes.
- **Reuse expired codes casually:** old caches and bookmarks may resolve to an unrelated destination.

## Knowledge Check With Answer Guidance
1. **Which path is read-heavy?** Redirect resolution is typically the high-volume path; creation is a smaller write path.
2. **What is an open redirect?** An endpoint redirects to an arbitrary caller-controlled destination without a trusted stored mapping or suitable validation.
3. **Why does a unique database constraint matter?** Concurrent requests can generate or observe the same candidate; the constraint is the final correctness guard.
4. **Why should analytics be asynchronous?** It keeps the redirect response independent from analytics storage and aggregation failures.
5. **What is the difference between unlisted and private?** Unlisted relies on link secrecy; private requires an authorization check.

## Assessment and Expected Learning Outcome
Submit an end-to-end design with identifier strategy, collision handling, read path, cache policy, expiry/ownership model, abuse controls and analytics pipeline. The learner must justify code generation using volume and privacy requirements, explain cache staleness and identify how the design remains safe when analytics or cache is unavailable.

## Glossary
- **Short code:** Compact identifier mapped to a destination or content.
- **Collision:** Two creation attempts produce the same identifier.
- **Base62:** Encoding alphabet containing 62 alphanumeric symbols.
- **CSPRNG:** Cryptographically secure pseudorandom number generator.
- **Cache-aside:** Application checks cache, loads from source on miss and then populates cache.
- **Open redirect:** Redirect endpoint that accepts an unsafe arbitrary destination.
- **Capability token:** Unpredictable token whose possession grants a narrowly defined permission.
- **Negative cache:** Cached result representing a missing or unavailable key.

## Further Reading
- RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110
- OWASP Unvalidated Redirects and Forwards Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html
- OWASP Input Validation Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
- PostgreSQL Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- Redis, Client-side Caching and Cache Invalidation: https://redis.io/docs/latest/develop/clients/client-side-caching/

## Topic-Specific Visual
![Design a URL Shortener and Paste Service: Write-time mapping creation separate from cached redirect path.](../assets/svg/01-design-a-url-shortener-and-paste-service.svg)

**Figure 20.1:** Follow the write-time mapping creation path separately from the high-volume redirect path. Trace cache hits, database misses, expiry checks and asynchronous analytics to see why they must not block the user redirect.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
