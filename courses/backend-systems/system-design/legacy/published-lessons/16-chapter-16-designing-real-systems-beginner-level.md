---
lesson_id: SYSTEM-DESIGN-CH01-L16
title: "Chapter 16 — Designing Real Systems — Beginner Level"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 22
order: 16
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-16-designing-real-systems-beginner-level"
---

**Summary.** Because the most common failure in system design — in interviews and in production — is jumping to boxes.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should be able to:
- run the full design framework on a small system without prompting,
- clarify scope and state assumptions before drawing anything,
- estimate traffic, storage, and bandwidth to justify decisions,
- design APIs and data models from access patterns,
- evolve an architecture from tiny to scaled, adding each component only when a requirement forces it,
- trace the important request flows, including failure paths,
- choose storage, caching, and async processing with reasons,
- identify the bottleneck and the single points of failure,
- attach security and observability to the design, not after it,
- explain the trade-offs of every major choice,
- and recognize the patterns that repeat across different products.

---

# Chapter 16 — Designing Real Systems — Beginner Level

Part III is complete. You now have the full toolkit:

- Foundations (Ch 1–5): clients, servers, web, requirements, APIs, data.

- Scaling (Ch 6–9): databases, caching, app servers, queues.

- Distribution & operations (Ch 10–15): partial failure, reliability, edge, service boundaries, security, observability.

Until now, you learned each tool mostly in isolation. Part IV changes the task. You will no longer ask "what is a cache?" You will ask "given this product, what should the whole system look like, and why?"

This is the skill interviews test and the skill the job requires. And it is built the same way any skill is built: repetition of one method until it becomes automatic.

This chapter designs five real systems, end to end, using the same framework every time:

- URL Shortener

- Pastebin / Code Share

- File Upload Service

- Notification Service

- Simple Chat System

Do not read them as five architectures to memorize. Read them as five repetitions of one thinking process. By the fifth, you should be predicting each step before you read it.

## Why This Matters

Because the most common failure in system design — in interviews and in production — is jumping to boxes.

A candidate is asked to design a URL shortener and immediately draws Kafka, Redis, Kubernetes, and twelve microservices. They never asked how many links, how many reads, whether links expire, or whether analytics matter. The diagram is impressive and wrong.

The framework prevents this. It forces you to earn every box. A URL shortener at 1,000 links/day needs one server and a database. The same product at 100 million redirects/day needs caching and replicas. The requirements choose the architecture — not your familiarity with tools.

This chapter trains that discipline on five systems small enough to fully understand, so the method transfers to the larger systems in Chapter 17.

## Prerequisites

Chapters 1–15. Specifically you will reuse:

- estimation (Ch 3), API design and idempotency (Ch 4), data modeling (Ch 5),

- database scaling (Ch 6), caching and hot keys (Ch 7), stateless scaling (Ch 8),

- queues, retries, DLQ, idempotent consumers (Ch 9),

- partial failure and consistency (Ch 10), reliability tools (Ch 11),

- edge/CDN/presigned concepts (Ch 12), boundaries (Ch 13),

- security: IDOR, SSRF, XSS, secrets (Ch 14), observability (Ch 15).

No new theory is introduced here. Everything is application.

# Start With a Real-World Problem

Two teams build the same "simple" link shortener.

Team A draws boxes first. Microservices, a message bus, a cache, a shard router. They ship. Then reality arrives:

- They never estimated reads. Redirects are 100× writes. The database melts on day one.

- They used a hash of the long URL for the code. Two different URLs collide; one silently overwrites the other.

- They returned 301 Moved Permanently. Browsers cached it. Now analytics are wrong and a mistyped target can never be fixed.

- No rate limit on creation. A bot creates 10 million links.

- No ownership checks. Anyone can delete anyone's link by guessing an ID.

Team B asks questions first. Reads ≫ writes. Links are immutable once created. Analytics matter. They choose: a counter-based code (no collisions), 302 (analytics + editable target), cache-aside for hot links, async click events, rate-limited creation, ownership checks. One server and a database at launch; cache and replicas added when metrics demand.

Same product. Same tools available. The difference is method. Team A memorized an architecture; Team B ran the framework. This chapter makes you Team B.

# Intuition

Designing a system is like being an architect handed "build a house."

You do not draw walls first. You ask: who lives here? How many? Budget? Climate? Will they add rooms later? The answers constrain the design. A studio and a family home are both "houses"; the requirements differ, so the structures differ.

The framework is that questionnaire, made repeatable. And like an architect who has designed many houses, you get faster by designing many systems — not by memorizing one perfect blueprint. Five repetitions here; five harder ones next chapter; then the method is yours.

# Core Concept

## 1. The Framework (Use It Every Time)

| Step | What it produces | Taught in |
| --- | --- | --- |
| 1. Clarify | scope, users, out-of-scope, assumptions | Ch 3 |
| 2. Functional requirements | the verbs the system must do | Ch 3 |
| 3. Non-functional requirements | scale, latency, availability, durability, consistency | Ch 3 |
| 4. Capacity estimation | RPS, storage, bandwidth, read/write ratio | Ch 3 |
| 5. API design | endpoints, contracts, idempotency | Ch 4 |
| 6. Data model | entities, keys, access patterns, storage choice | Ch 5 |
| 7. High-level architecture | the boxes, each justified | Ch 6–13 |
| 8. Request flow | step-by-step for the important paths | Ch 2, 10 |
| 9. Deep dive | the one or two hard parts | — |
| 10. Scaling | what breaks at 10×, what you add | Ch 6–9 |
| 11. Failure handling | SPOFs, detection, mitigation, degradation | Ch 10–11 |
| 12. Security | authN/authZ, input, secrets, abuse | Ch 14 |
| 13. Observability | golden signals, SLO, alerts, canaries | Ch 15 |
| 14. Trade-offs | why this and not that | all |
| 15. Final architecture | the cleaned-up, justified design | — |

## 2. How to Use This Chapter

For each system: attempt the design yourself first, then read. Use the hint system (Requirements → Architecture → Scaling → Reliability) if stuck. Watch the evolution ladder every design follows:

- tiny: client → app → DB

- → add cache (read-heavy)

- → add LB + stateless replicas (traffic)

- → add queue + workers (slow/async work)

- → add replicas/shards/CDN (scale)

- → attach security + observability throughout

Every added box must cite the requirement that forces it (Ch 12's sizing discipline).

## 3. Design 1 — URL Shortener (The Template)

1. Clarify. Create short links; redirect; optional custom alias; optional expiry; basic click analytics; authenticated management. Out of scope: full spam/malware engine (mention it). Assume anonymous creation allowed.

2. Functional. Create link; redirect code→URL; list/delete own links; view stats; expire links.

3. Non-functional. Read-heavy (assume 100:1). Redirect p99 < 100 ms. High availability (redirects are the product). Links durable once created. Eventual consistency acceptable for analytics; strong for link creation (no lost links, no silent overwrite).

4. Estimate.

- Creates: 1M/day → ~12/s avg, ~60/s peak (5×)

- Redirects: 100M/day → ~1,160/s avg, ~5,800/s peak

- Storage: ~500 B/link → 500 MB/day → ~180 GB/yr → ~1 TB over 5 yr

- Key space: base62, 7 chars → 62^7 ≈ 3.5 trillion (centuries of headroom)

- Bandwidth: redirects are headers (~500 B) → ~50 GB/day (small)

Conclusion: read-heavy, small rows, tiny bandwidth. Cache is the main lever; one database is fine for years.

5. API.

- POST   /v1/links            {url, custom_alias?, expires_at?} → 201 {code, short_url}

- GET    /{code}              → 302 Location: <long_url>

- GET    /v1/links/{code}     (auth, owner) metadata

- GET    /v1/links?cursor=    (auth) list

- DELETE /v1/links/{code}     (auth, owner)

- GET    /v1/links/{code}/stats

Creation uses an idempotency key (Ch 4) so retries don't mint duplicates.

6. Data model. Access pattern is lookup-by-code → key-value shape.

- links: short_code(PK) | long_url | owner_id? | created_at | expires_at | deleted_at

- clicks: event stream (async) → aggregated stats store

SQL or KV both work; KV is natural. Unique constraint on short_code (and on custom alias).

7. Architecture (evolution).

- tiny:   [Client] → [App] → [DB]

- scale:  [Client] → [LB] → [App ×N] → [Cache] → [DB primary + replicas]

- analytics: redirect → [Queue] → [Click workers] → [Stats store]

8. Request flow (redirect).

- GET /abc123 → LB → app → cache hit? yes → 302

- no → DB lookup → cache set → 302

- → publish click event (async, non-blocking)

- expired/deleted → 404/410

9. Deep dive — code generation.

| Method | Pros | Cons |
| --- | --- | --- |
| Hash(long URL)截取 | dedups same URL | collisions; must check-and-retry |
| Counter + base62 | unique, no collision | sequential/guessable; needs distributed ID generator |
| Random 7 chars | unguessable | collision check + retry (rare at 3.5T space) |

Choose counter (with a range-allocating ID generator, Ch 10) or random-with-unique-constraint. Custom alias → unique constraint → 409 on conflict.

Deep dive — 301 vs 302. 301 = browser caches → less load, but analytics lost and target unchangeable. 302 = every click reaches us → accurate analytics, editable target, more load. Analytics matter here → 302.

10. Scaling. Cache hot links (traffic is Zipf-distributed: few links get most clicks) → 90%+ hit rate. Read replicas. Shard by code hash only if a single primary can't hold writes/storage (years away at 1 TB). Rate-limit creation.

11. Failure. Cache down → DB spike → coalescing + rate limit (Ch 7). DB down → serve from cache/replica, degrade honestly. Viral link → hot key → local cache/replication (Ch 7). Collision → unique constraint + retry.

12. Security. Validate target scheme (block javascript:, data:); phishing/malware checks (async); rate-limit creation; ownership checks on manage/delete (IDOR, Ch 14); random codes reduce enumeration.

13. Observability. Redirect p99, cache hit rate, create rate, error rate, click-event lag; business canary redirects/min.

14. Trade-offs. 301 vs 302; hash vs counter vs random; KV vs SQL; cache TTL vs freshness; sync vs async analytics; single DB vs shard.

15. Final.

- [Client] → [LB] → [Stateless App ×N]

- ├─ [Cache] (hot codes)

- ├─ [DB primary + replicas] (links)

- └─ [Queue] → [Click workers] → [Stats store]

- Rate-limited creation; ownership checks; 302; async analytics.

## 4. Design 2 — Pastebin / Code Share

Same shape as the shortener; the deltas are payload size, expiry, and abuse.

Clarify/FR/NFR. Create paste (text up to ~1 MB); retrieve by id; optional language, expiry, visibility (public/unlisted/private); delete. Read-heavy (~10:1). Durable until expiry. p99 read < 150 ms.

Estimate. 100k pastes/day × 10 KB = 1 GB/day; 30-day expiry → ~30 GB steady. Reads 1M/day ≈ 12/s. Small.

API. POST /pastes {content, language, ttl, visibility} → {id, url}; GET /pastes/{id} (rendered) and /raw; DELETE.

Data/storage. Metadata in DB; body in DB text column for small pastes, object storage for large. KV-with-TTL is natural if expiry is the main lifecycle. Trade-off: DB gives querying/listing; KV gives native TTL; object storage gives cheap large bodies.

Architecture. [Client] → [LB] → [App] → [Cache] → [DB + object storage]; CDN for public raw pastes.

Deep dive — expiry. Native TTL (KV) vs cron sweep (DB expires_at index). Burn-after-read = delete on first read (a nice feature; needs atomic read-and-delete).

Scaling/failure. Cache hot pastes; expired → 410; storage down → degrade; abuse flood → rate limit + size caps.

Security. XSS in rendered pastes is the headline risk (Ch 14): output-encode, sanitize, CSP, serve raw with text/plain + nosniff. Private-paste authZ (IDOR). Rate limit; size limits. People paste secrets — consider secret-detection warnings.

Observability/trade-offs. Read p99, cache hit, expiry-sweep lag; DB vs KV vs object storage; TTL vs sweep; rendered vs raw caching.

## 5. Design 3 — File Upload Service

The delta: bytes dominate. Keep them off your API servers.

Clarify/FR/NFR. Upload files (MB–GB); download; metadata; access control; async virus scan + thumbnails. Bandwidth-heavy; durable; upload resumable.

Estimate. 1M uploads/day × 5 MB = 5 TB/day; downloads 10× → 50 TB/day egress. Egress is the cost. Storage grows fast → lifecycle policies.

API.

- POST /v1/uploads            {filename, size, type} → {upload_id, presigned URL(s)}

- (client PUTs bytes directly to storage)

- POST /v1/uploads/{id}/complete

- GET  /v1/files/{id}         → metadata + presigned GET

- multipart: initiate / part URLs / complete

Data. Metadata DB (owner, size, type, status, storage key); bytes in object storage. Never store bytes in the DB (Ch 5).

Architecture.

- [Client] ─presigned PUT─▶ [Object Storage]

- [Client] → [App] (metadata only) → [DB]

- └─ [Queue] → [Scan/Thumbnail workers] → update status

- [Client] ─presigned GET / CDN─▶ [Storage]

Deep dive — presigned URLs. Short-TTL, scoped (one object, one method), issued after authZ. Multipart for large/resumable uploads. Dedup by content hash. Virus scan gates "ready" status (Ch 9 async).

Request flow. Intent → presign → direct upload → complete → queue scan/thumbnail → status ready → download via presigned GET/CDN.

Scaling/failure. Bandwidth is the bottleneck, not RPS → CDN + direct-to-storage. Interrupted upload → resumable multipart. Worker crash → idempotent retry (Ch 9). Storage down → honest error.

Security. Presign scoping; content-type/size limits; ownership (IDOR); malware gating; SSRF if you ever fetch remote URLs (Ch 14); no secrets in URLs beyond the signature.

Observability/trade-offs. Upload success rate, egress cost, scan lag, storage growth; direct vs proxied upload; sync vs async processing; dedup vs privacy.

## 6. Design 4 — Notification Service

The delta: fan-out, providers, priorities, retries.

Clarify/FR/NFR. Send email/push/SMS; templates; user preferences/opt-outs; priority (password-reset ≫ marketing); delivery status; retries; no duplicate sends.

Estimate. 10M/day ≈ 116/s avg, ~580/s peak. Providers rate-limited (e.g., SMS 50/s) → workers must throttle.

API. POST /v1/notifications {user, type, channels, data, priority, idempotency_key} → 202 + status URL; provider webhooks for delivery receipts.

Data. notifications (status, idempotency key); per-channel delivery rows; templates; preferences.

Architecture.

- [Service] → [Notification API] → [DB]

- ├─ [critical queue] → [email/push/SMS workers] → providers

- ├─ [normal queue]   → ...

- └─ [bulk queue]     → ...

- failures → retry/backoff → [DLQ]

- provider webhooks → status updates (idempotent)

Deep dive. Fan-out: one event → many users/channels (Ch 9). Per-provider token bucket (Ch 11). Idempotent sends (Ch 9) so retries/webhooks don't double-send. Priority queues so marketing never blocks password resets.

Failure. Provider down → backoff/DLQ; backlog → shed bulk, protect critical; duplicate → idempotency.

Security. No secrets in push payloads; enforce opt-out; template injection; rate limit; provider credentials in vault (Ch 14).

Observability/trade-offs. Queue depth by priority, delivery latency, provider error rate, DLQ size; sync vs async; per-channel queues vs shared; at-least-once + idempotency vs exactly-once.

## 7. Design 5 — Simple Chat System

The delta: real-time connections, presence, ordering.

Clarify/FR/NFR. 1:1 and small group messages; history; delivery/read receipts; presence; offline delivery. Low latency; per-conversation ordering; durable messages.

Estimate. 1M DAU × 20 msg = 20M/day ≈ 231/s avg, ~1,157/s peak; 200 B/msg → 4 GB/day.

API. WebSocket connect (auth); send message; GET /conversations/{id}/messages?cursor; receipts; presence.

Data. messages by (conversation_id, seq); conversations; participants; read state; presence (TTL).

Architecture.

- [Client] ⇄WS⇄ [WS Gateway] (holds connection)

- ↕ [user→gateway map]

- [Client] → [Message API] → [DB] → fan-out to online participants via their gateways

- └─ offline → [Queue] → push

- presence: heartbeats → TTL store

Deep dive. Gateways are stateful connections but message logic stays stateless (Ch 8): a map routes user→gateway. Ordering: per-conversation sequence numbers. Delivery: at-least-once + client dedup by message id. Presence: heartbeat + TTL, not a permanent flag.

Request flow. Send → persist → ack → fan-out to online (via gateways) / offline (push) → receipts update read state.

Failure. Gateway crash → clients reconnect elsewhere; messages persisted before ack; offline queue; duplicates deduped.

Security. Auth on WS connect; conversation-membership authZ (IDOR); rate limit; (E2EE noted, out of scope).

Observability/trade-offs. Message latency, delivery lag, connection count, fan-out lag; WS vs polling; push vs pull fan-out; ordering vs throughput.

## 8. What Repeated (The Point of the Chapter)

Across all five:

- Read-heavy → cache. Shortener, pastebin, file metadata.

- Slow/side-effect work → queue. Analytics, scans, notifications, offline push.

- Big bytes → object storage + presigned + CDN. Files, large pastes.

- Ownership checks everywhere. IDOR is the recurring bug.

- Idempotency on every write that can retry. Creates, sends, uploads.

- Evolution ladder, not a big diagram. Each box earned by a requirement.

The framework is the constant; the products are the variables. That is what "automatic" means.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| base62 | 0-9a-zA-Z alphabet for compact codes |
| custom alias | user-chosen short code; unique constraint |
| 301 vs 302 | permanent (cached) vs temporary (re-hit) redirect |
| Zipf / hot key | few items get most traffic |
| burn-after-read | delete on first read |
| presigned URL | time-limited, scoped storage access |
| multipart upload | split large file into parts; resumable |
| dedup by hash | store once per content hash |
| fan-out | one event → many deliveries |
| priority queue | critical work never blocked by bulk |
| DLQ | quarantine for repeatedly failing messages |
| WebSocket | persistent bidirectional connection |
| presence | online/offline via heartbeat + TTL |
| per-conversation seq | ordering within a conversation |
| at-least-once + dedup | practical delivery guarantee |
| evolution ladder | tiny → cache → replicas → queue → shards/CDN |

# Mental Model

- Clarify → FR → NFR → Estimate → API → Data → Architecture → Flow

- → Deep dive → Scale → Fail → Secure → Observe → Trade-offs → Final

And the ladder: start tiny; add a box only when a number or a failure forces it. Five repetitions make it a reflex.

# Failure Scenarios (Cross-System)

| Failure | Where | Mitigation (chapter) |
| --- | --- | --- |
| Cache down → DB spike | shortener/pastebin | coalescing, rate limit (7) |
| Hot key (viral link/poll) | all read-heavy | local cache/replication (7) |
| Duplicate create/send | all writes | idempotency (4, 9) |
| Provider down | notifications | backoff/DLQ/priority (9, 11) |
| Interrupted upload | files | resumable multipart |
| Gateway crash | chat | reconnect + persisted-before-ack (8, 9) |
| IDOR | all | ownership checks (14) |
| XSS in rendered content | pastebin | encode/CSP/nosniff (14) |
| Egress cost explosion | files | CDN + lifecycle (12) |

# Trade-Offs (Cross-System)

| Decision | A | B | Choose by |
| --- | --- | --- | --- |
| Redirect | 301 (cache, no analytics) | 302 (analytics, editable) | analytics need |
| Code | hash (dedup, collisions) | counter/random (unique) | collision tolerance |
| Body storage | DB (query) | KV/object (TTL/size) | access pattern |
| Upload | proxied (control) | presigned (bandwidth) | byte volume |
| Processing | sync (simple) | async (responsive) | latency budget |
| Delivery | push (fast) | pull (simple) | real-time need |
| Consistency | strong (creates) | eventual (analytics) | correctness need |

# Common Beginner Mistakes

- Boxes before questions.

- No estimation; cache/shards added "because scale."

- Hash codes without collision handling.

- 301 when analytics matter.

- Bytes through the API server.

- No idempotency on retryable writes.

- No ownership checks (IDOR).

- Rendered user content without encoding (XSS).

- Marketing sharing a queue with password resets.

- Treating WS gateways as fully stateless (connection map needed).

- No expiry/cleanup plan.

- No rate limit on creation/send.

- Memorizing the final diagram instead of the method.

# Deep Dive

1. Code-space math. 62^7 ≈ 3.5T; at 1M/day ≈ 9,600 years. Random collision prob with 1B keys ≈ 1B/3.5T ≈ 0.03% per insert → unique constraint + retry suffices.

2. Presigned mechanics. Server authZ → signs (object, method, expiry) → client talks to storage directly → complete callback verifies size/type → async scan. Bytes never touch your API.

3. WS routing. Gateway holds connection; a user→gateway map (TTL) routes fan-out. Gateway crash → map entry expires → client reconnects → map updated. Message logic stateless.

4. Fan-out math. 1 event × 1,000 recipients = 1,000 deliveries. Async + batch + priority; never synchronous in the request path.

5. Expiry strategies. Native TTL (KV) vs indexed sweep (DB) vs lazy-expire-on-read. Combine lazy + sweep for correctness and cost.

# Active Learning Checks

Think. Why does the shortener need cache but the notification service needs queues? (Read-heavy vs slow side-effects.) Predict. You return 301 and later fix a mistyped target. What happens? (Browsers cached the old target; can't fix.) Find the bottleneck. File service RPS low but users complain. (Egress bandwidth, not RPS.) Find the failure. Notification webhook delivered twice. (Idempotent consumer dedups.) Compare. Chat push vs pull fan-out. (Push = low latency, connection mgmt; pull = simpler, laggy.) Design this. Add burn-after-read to pastebin. (Atomic read-and-delete; idempotent; 410 after.)

# Architecture Exercise

Weak design (shortener). Microservices + Kafka + sharded DB at launch; hash codes; 301; no rate limit; no ownership; sync analytics in the redirect path.

Hints. H1: estimate first (read-heavy, small). H2: one app + DB + cache; async analytics. H3: counter/random codes; 302. H4: rate limit + ownership + collision handling.

Improved. The Design 1 final diagram, with each box justified by a number.

# Design Exercise: Simple Poll / Voting System

Problem. Create a poll; vote; view results; prevent double-voting; optional expiry. ~10k polls/day, some viral.

Steps. FR: create/vote/results/close. NFR: read-heavy results; viral hot polls; no double votes. Estimate: votes ≫ creates; results cacheable with short TTL. API: POST /polls, POST /polls/{id}/votes (idempotency key / voter token), GET /polls/{id}/results. Data: polls, options, votes (unique per voter+poll); results aggregate. Architecture: app + DB + cache; hot-poll counters bucketed (Ch 6/7); results cached 1–5 s (eventual). Failure: hot key → bucketing; duplicate vote → unique constraint; cache down → DB + rate limit. Security: voter dedup (token/account), rate limit, ownership for close. Observability: vote rate, cache hit, hot-poll skew. Trade-offs: strong vote count vs cached results; account vs anonymous dedup.

Hints. H1: is double-voting prevented by account or token? H2: unique constraint is the source of truth; cache is a view. H3: viral poll = hot key → bucket counters. H4: results may be eventually consistent; votes must not be lost.

Final. App + DB (unique votes) + bucketed counters + short-TTL results cache; idempotent vote; rate-limited; ownership on close.

# Practice Questions

Conceptual. 1. Why estimate before boxes? 2. 301 vs 302? 3. Three code-gen methods and trade-offs? 4. Why presigned uploads? 5. Why priority queues for notifications? 6. Why per-conversation ordering? 7. Why idempotency on creates/sends/votes? 8. Why ownership checks everywhere? 9. Why cache read-heavy but queue slow work? 10. What repeats across all five?

Per-system. Shortener: collision handling; analytics async. Pastebin: XSS + expiry. Files: multipart + scan gating. Notifications: provider throttling + DLQ. Chat: gateway map + presence TTL.

# Interview Questions

- "Design a URL shortener." (Run the framework; 302; cache; async analytics; collision handling.)

- "Design Pastebin." (Storage choice; expiry; XSS.)

- "Design file upload." (Presigned; multipart; async scan; egress.)

- "Design a notification service." (Queues/priority/providers/idempotency/DLQ.)

- "Design simple chat." (WS gateway map; ordering; receipts; offline.)

- "How do you prevent duplicate votes/sends?" (Unique constraint + idempotency.)

- "What breaks at 10× for each?" (Cache/hot key; egress; provider limits; fan-out.)

- "Why not microservices here?" (Ch 13: no force; small team.)

- "Where is the SPOF and the bottleneck?" (Per system.)

- "What would you add first when it grows?" (The ladder, justified by metrics.)

# Self-Check

Can you run all 15 steps on each of the five systems without looking? Can you say what breaks at 10× and what you'd add first? Can you defend 302, presigned, priority queues, and per-conversation ordering? Can you spot IDOR/XSS/hot-key/duplicate risks in each? If yes, the framework is becoming automatic. If not, re-run one design from a blank page.

# DSA/Backend/Coding Connection

| Concept | Use here |
| --- | --- |
| Hash map / unique constraint | codes, dedup votes/sends |
| Counter + base62 | code generation |
| LRU/TTL cache | hot links/pastes/results |
| Bucketed counters | hot polls/likes |
| Queue + worker | analytics/scans/notifications |
| Token bucket | provider throttling |
| Sequence numbers | chat ordering |
| Cursor pagination | history/lists |
| Bloom filter (concept) | dedup at scale |

## Learning Objectives (recorded)

- By the end of this chapter, you should be able to:
- run the full design framework on a small system without prompting,
- clarify scope and state assumptions before drawing anything,
- estimate traffic, storage, and bandwidth to justify decisions,
- design APIs and data models from access patterns,
- evolve an architecture from tiny to scaled, adding each component only when a requirement forces it,
- trace the important request flows, including failure paths,
- choose storage, caching, and async processing with reasons,
- identify the bottleneck and the single points of failure,
- attach security and observability to the design, not after it,
- explain the trade-offs of every major choice,
- and recognize the patterns that repeat across different products.

## Key Takeaways (recorded)

- Five systems, one method. Clarify → requirements → estimate → API → data → architecture → flow → deep dive → scale → fail → secure → observe → trade-offs → final. Every box earned by a requirement; every design evolved from tiny; every write idempotent; every object ownership-checked; every read-heavy path cached; every slow path queued. The products differ; the framework does not. That repetition is the skill.
- Method over memorized diagrams.
- Estimate before boxes.
- Read-heavy → cache; slow work → queue; big bytes → object storage.
- 302 when analytics matter; 301 when pure scale.
- Codes: counter/random + unique constraint; handle collisions.
- Presigned + multipart keep bytes off your API.
- Priority queues protect critical notifications.
- Idempotency on every retryable write.
- Ownership checks prevent IDOR everywhere.

