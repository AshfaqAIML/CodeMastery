---
lesson_id: SYSTEM-DESIGN-CH01-L17
title: "Chapter 17 — Designing Real Systems — Intermediate Level"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 25
order: 17
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-17-designing-real-systems-intermediate-level"
---

**Summary.** Because the naive design works at small scale — and then fails catastrophically at a boundary you did not model.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should be able to:
- recognize when skew, not average load, is the real problem,
- compare fan-out on write, fan-out on read, and hybrid models with numbers,
- design high-rate ingest pipelines separate from transactional storage,
- use geospatial indexes (grid, geohash, quadtree/S2) and understand their trade-offs,
- design state machines and sagas with timeouts, compensations, and semantic locks,
- design async media pipelines and reason about CDN-first bandwidth architecture,
- explain inverted indexes, sharding, ranking, and autocomplete structures,
- classify which data needs strong consistency and which may be eventual,
- analyze what breaks at 10× and 100× for each system,
- and defend the dominant cost driver: storage, egress, compute, or writes.

---

# Chapter 17 — Designing Real Systems — Intermediate Level

In Chapter 16, you ran the framework five times on small systems. The method should now feel familiar: clarify, estimate, API, data, architecture, flow, deep dive, scale, fail, secure, observe, trade-offs, final.

The systems in this chapter use the same framework. What changes is the shape of the problem.

Beginner systems fail because of size — too many requests for one server. Intermediate systems fail because of shape:

- Skew: one user has 50 million followers; everyone else has 200.

- Write rate: 100,000 drivers ping location every 4 seconds — 25,000 writes/second, forever.

- Multi-step consistency: an order spans payment, restaurant, and courier; any step can fail after others succeeded.

- Pipelines: a video must be uploaded, transcoded, segmented, and distributed before anyone can watch.

- Dominant cost that isn't RPS: petabytes of egress, CPU-hours of encoding, index freshness.

Five systems, five new shapes:

- Social Media Feed — skew and fan-out

- Ride Booking — write-rate streams and geospatial matching

- Food Delivery — multi-step sagas and real-world timeouts

- Video Streaming — pipelines and bandwidth

- Search / Autocomplete — indexes and freshness

Attempt each design before reading. The framework is identical; only the deep dives get harder.

## Why This Matters

Because the naive design works at small scale — and then fails catastrophically at a boundary you did not model.

Fan-out on write is brilliant until a celebrity joins. Writing driver locations to your database is fine until you have 100,000 drivers. Charging before the restaurant accepts is fine until the restaurant rejects. These are not bugs; they are architectural assumptions meeting reality.

Interviewers probe exactly this: "What happens when a user with 50 million followers posts?" They are testing whether you modeled the shape, not just the average.

## Prerequisites

Chapters 1–16, especially: estimation (3), caching and hot keys (7), queues and outbox (9), consistency (10), reliability (11), CDN/edge (12), sagas and boundaries (13), security (14), observability (15), and the framework repetitions (16).

# Start With a Real-World Problem

Three teams, three shapes, one lesson.

Circle (social feed). Fan-out on write: when you post, we write your post into every follower's feed list. Works beautifully for a year. Then a celebrity with 50 million followers joins and posts once.

50,000,000 feed writes ÷ 50,000 writes/s capacity ≈ 1,000 seconds ≈ 17 minutes

One post occupies the entire fan-out pipeline for 17 minutes. Everyone else's feed stops updating. The average follower count is 200 — the average was never the problem. Skew was.

Ride (location). 100,000 drivers ping every 4 seconds → 25,000 writes/s, each also updating an index. Written to the same relational database as trips and payments. The database spends all its I/O on location churn; trip writes time out. Write rate and workload mixing were the problem.

Delivery (order). Customer charged → restaurant tablet is offline → order never accepted → customer charged for food that never existed. No compensation, no timeout. Multi-step consistency was the problem.

Three systems, three shapes. This chapter teaches you to see the shape before you draw the boxes.

# Intuition

Beginner design asks: "How many requests per second?"

Intermediate design asks four more questions:

- Is the load evenly spread? (skew: celebrities, viral videos, hot queries)

- Is it a stream or a transaction? (location pings vs. trip records)

- Does one business action span multiple owners? (saga)

- What is the dominant cost? (egress, compute, writes, storage — not always RPS)

Answer those, and the architecture almost draws itself.

# Core Concept

## 1. The Framework (Unchanged)

- Clarify → FR → NFR → Estimate → API → Data → Architecture → Flow

- → Deep dive → Scale (10×/100×) → Fail → Secure → Observe → Trade-offs → Final

New at this level: the estimate must include skew and write streams; the deep dive is where the design lives; consistency classification per data type is mandatory.

## 2. Design 1 — Social Media Feed

Clarify. Post; follow; read a feed of followed users' posts; like/comment; media referenced. Chronological or ranked. Private accounts exist.

FR. Create post; follow/unfollow; read feed (paginated); like; delete.

NFR. Feed read p99 < 200 ms. Feed eventual (seconds acceptable). Posts durable. Must survive celebrity skew. Read-heavy.

Estimate.

- 50M DAU × 5 feed reads/day = 250M reads/day ≈ 2,900/s avg, ~14,500/s peak

- Posts: 5M/day ≈ 58/s avg, ~290/s peak

- Avg followers: 200 → fan-out writes = 5M × 200 = 1B/day ≈ 11,600/s avg, ~58,000/s peak

- Celebrity: 50M followers → ONE post = 50M writes

- Feed storage: active users × 1,000 items × 100 B ≈ single-digit TB

The fan-out write rate is 200× the post rate. That is the design driver.

API.

- POST /v1/posts

- GET  /v1/feed?cursor=&limit=20

- POST /v1/users/{id}/follow

- POST /v1/posts/{id}/like

Data.

- posts(post_id, author_id, media_ref, created_at)

- follows(follower_id, followee_id)  — indexed both directions

- feed_items(user_id, post_id, score) — materialized, capped per user

- likes/counters — bucketed for hot posts (Ch 7)

- media → object storage + CDN

Architecture.

- WRITE: post → posts DB → outbox → [fan-out queue] → workers → feed store (per-user list)

- READ:  feed API → feed cache (post IDs) → hydrate from post cache → rank → return

- CELEBRITY: skip fan-out; merge their recent posts at READ time (pull)

Flow (read). Cursor → fetch precomputed ID list → hydrate posts (batch) → merge celebrity posts (pull) → filter visibility → rank → return. Fan-out lag means a post may appear seconds late — acceptable, and label it.

Deep dive — fan-out models.

| Model | Write cost | Read cost | Celebrity | Storage |
| --- | --- | --- | --- | --- |
| Push (on write) | O(followers) | O(1) | ✗ breaks | high |
| Pull (on read) | O(1) | O(following) merge | ✓ fine | low |
| Hybrid | O(followers) for normal | O(1) + small merge | ✓ | medium |

Hybrid rules: push for authors below a follower threshold (e.g., 100k); pull for celebrities; push only to active users (seen in 30 days) — inactive feeds are built on demand. This kills the 17-minute problem and most wasted writes.

Scaling. 10×: feed cache hit rate is everything; shard feed store by user_id; scale fan-out workers; tune celebrity threshold. 100×: regional feed replicas; push only to active; tiered storage; separate hot-post counters.

Failure. Fan-out lag → stale feed (degrade honestly). Feed store down → fall back to pull mode (slower but alive). Post DB down → reads from cache, writes fail honestly. Hot post → bucketed counters.

Consistency. Post create: strong. Feed: eventual. Like counts: eventual. Follow/unfollow: read-your-own-writes.

Security. Visibility filter at read time (fan-out must never deliver private posts to non-followers); ownership on delete (IDOR); rate-limit posting; async spam/abuse.

Observability. Feed p99, fan-out lag (the key SLO), cache hit, celebrity pull latency.

Trade-offs. Push vs pull vs hybrid; chronological vs ranked (compute); store IDs vs full posts; active-only fan-out; freshness vs cost.

## 3. Design 2 — Ride Booking

Clarify. Rider requests; match nearby driver; driver accepts; trip lifecycle; live location; fare; payment; rating.

FR. Request, match, accept, start, complete, track, pay, rate.

NFR. Match in seconds. No double-assignment (strong). Location may be seconds stale. Payment idempotent. City-level availability.

Estimate.

- 1M rides/day ≈ 12/s avg, ~60/s peak

- 100k active drivers × ping every 4s = 25,000 location writes/s   ← dominant

- Location: 25k/s × 100 B = 2.5 MB/s ≈ 216 GB/day (keep current + sampled history)

- Trips: 1M/day × 1 KB = 1 GB/day

Never write location pings to the transactional database. That single decision defines this architecture.

API.

- POST /v1/ride-requests {pickup, drop} → estimate + request_id

- POST /v1/ride-requests/{id}/accept    (driver, atomic claim)

- POST /v1/trips/{id}/start | /complete

- PUT  /v1/drivers/{id}/location        (high-rate; stream ingest)

- GET  /v1/trips/{id}                   (status + driver position)

Data.

- riders, drivers, trips(state machine), payments  → relational (strong)

- current driver position → in-memory geo store, TTL ~30s, keyed by cell

- location history → stream → time-series/columnar (sampled, cheap)

Architecture.

- [Driver app] → [Location ingest] → [Stream]

- ├→ [Current-position geo store] (TTL)

- └→ [History store] (sampled)

- [Rider] → [Matching svc] → geo query (nearby available) → offer → atomic claim

- → [Trips DB state machine] → outbox → notifications/payment

Deep dive — geospatial index.

| Structure | How | Trade-off |
| --- | --- | --- |
| Fixed grid | map → cells; neighbors = 9 cells | simple, fast; unbalanced (dense vs rural) |
| Geohash | lat/lon → hierarchical string; prefix = cell | range query by prefix; boundary neighbors needed |
| Quadtree / S2 | adaptive subdivision; dense areas split finer | balanced; more complex |

Query = expanding rings of cells around pickup; filter available; rank by ETA (not straight-line distance).

Deep dive — no double-assign. Two riders can match the same driver. Use an atomic claim: conditional update (UPDATE drivers SET status='busy' WHERE id=? AND status='available') or a single-writer-per-driver partition. Prefer this over distributed locks (Ch 10).

Trip state machine. REQUESTED → MATCHED → EN_ROUTE → IN_PROGRESS → COMPLETED | CANCELLED. Every transition guarded (only legal moves), idempotent, persisted with outbox events.

Scaling. 10×: shard by city/region (natural geographic partition); per-city geo store and matching workers. 100×: cell-based architecture (Ch 11 blast radius); downsample history; separate ingest pipeline; multi-region.

Failure. Driver offline → TTL removes them. Matching down → queue + honest error. Payment provider down → pending + reconciliation. GPS drift → sanity checks. Offer timeout → next driver.

Consistency. Assignment/payment: strong. Location: eventual. Fare estimate: approximate.

Security. Location is sensitive PII (Ch 14): minimize retention, encrypt, strict authZ; rider sees only their trip's driver; rate limit.

Observability. Match latency and success rate, ingest lag, driver availability, trip-state distribution.

Trade-offs. Ping frequency vs freshness/cost; grid vs adaptive; offer-one vs batch; ETA accuracy vs compute.

## 4. Design 3 — Food Delivery

Clarify. Browse menu; order; restaurant accepts/prepares; courier assigned/picks up/delivers; payment; refunds; notifications.

FR. Menu, cart, order, accept/reject, dispatch, track, pay, refund.

NFR. Money correct. Extreme meal-time spikes. Minutes-scale dispatch acceptable. Strong order state.

Estimate.

- 500k orders/day ≈ 6/s avg, peak 10× (lunch/dinner) ≈ 60/s

- Menu reads 100:1 → 50M/day ≈ 580/s avg, ~5,800/s peak (cacheable)

- 50k couriers × ping every 5s = 10,000 writes/s (same pattern as rides)

Services (Ch 13). Identity · Catalog/Menu · Orders (saga orchestrator) · Payments · Dispatch · Location ingest · Notifications.

Deep dive — the order saga.

- T1 create order (PENDING)            C1 cancel order

- T2 authorize payment (hold)          C2 void authorization

- T3 restaurant accept (timeout 5 min) C3 cancel + notify restaurant

- T4 assign courier                    C4 unassign

- T5 pickup → T6 deliver → capture payment

- Restaurant rejects → C2 void, notify customer (never captured)

- No courier in time → cancel + void, or delay with honest ETA

- Post-delivery failure → support flow, not auto-refund

Semantic locks (Ch 13): PENDING_ACCEPT, AUTHORIZED(hold), item reserved. UI shows truth; other logic respects non-final states. Compensations are idempotent, retried, DLQ'd, reconciled — and the orchestrator's state is durable so a crash resumes.

Auth-then-capture is the key money decision: authorize at order, capture at delivery. Rejecting a restaurant then costs nothing.

Menu availability. Cache menus aggressively (read-heavy) but verify at accept time — items go out of stock mid-order.

Dispatch. Geospatial like rides, plus batching (one courier, multiple orders) and prep-time prediction so the courier arrives when food is ready.

Scaling. 10×: autoscale for meal spikes + queue buffering; shard by city; menu CDN; separate location ingest. 100×: read models for order history; warehouse for analytics; per-city cells.

Failure. Restaurant tablet offline → timeout, auto-cancel, void. Courier no-show → reassign. Capture fails after delivery → reconciliation + support. Stuck saga → sweep + alert.

Consistency. Money/order state: strong. Menu cache: eventual but verified. ETA: approximate.

Security. Never store card data — provider tokens (Ch 5/14). AuthZ on orders; address PII minimization; refund-abuse detection.

Observability. Order success rate, stuck saga count, accept-timeout rate, dispatch latency, refund rate. Business canary: orders/min.

Trade-offs. Auth vs immediate charge; auto-cancel vs wait; batched vs dedicated courier; orchestration vs choreography (Ch 13).

## 5. Design 4 — Video Streaming

Clarify. Upload; transcode to multiple qualities; adaptive playback; thumbnails; global delivery.

FR. Upload, process, playback, seek, quality adaptation, view counts.

NFR. Startup < 2 s; minimal rebuffering; processing may take minutes (async); massive egress.

Estimate — the number that defines the architecture.

- 10M DAU × 30 min/day at 3 Mbps

- = 3 Mbps × 1,800 s = 5,400 Mb = 675 MB per user per day

- × 10M users = 6.75 PB/day

- Average bandwidth ≈ 78 GB/s ≈ 625 Gbps; peak ~1.9 Tbps

- Uploads: 500k/day × 500 MB = 250 TB/day raw

- Renditions (5 qualities) ≈ 1.5× raw → ~600 TB/day stored

No origin can serve 625 Gbps. The CDN is not an optimization; it is the architecture. Origin egress must be a few percent.

Pipeline.

- [Client] ─presigned multipart─▶ [Raw object storage]

- → [Queue] → [Transcode workers: split → encode segments → merge]

- → [Segments + manifest (HLS .m3u8 / DASH .mpd)] → [Object storage]

- → [CDN] → [Player: measures bandwidth, picks rendition per segment]

Deep dive — why segments (2–10 s).

- Seek = fetch one segment, not the whole file.

- Adaptive bitrate = switch quality at a segment boundary as bandwidth changes.

- Caching = small immutable objects with versioned URLs → near-perfect CDN keys (Ch 12).

Transcoding. CPU/GPU-heavy; parallelize per segment (split-and-merge); spot instances; priority queue; idempotent jobs with durable state (Ch 9).

Scaling. 10×: origin shield (Ch 12) so 100 PoPs don't stampede storage; pre-warm trending titles. 100×: multi-CDN; regional origins; cold-storage tiers for old content; per-title encoding to cut bitrate at equal quality.

Failure. Worker crash → retry, job state persists. CDN miss storm → shield + coalescing. Corrupt upload → validate, mark failed. Storage down → uncached playback fails honestly.

Consistency. Availability eventual (processing). View counts approximate/eventual. Upload durable.

Security. Presigned scoping; signed URLs/cookies for playback authZ; DRM license server conceptually; moderation async; hotlink protection.

Observability. Startup time, rebuffer ratio (the QoE metric that matters), CDN hit rate, transcode lag, errors by rendition/device.

Trade-offs. Pre-transcode all vs on-demand for rare titles; rendition count vs storage/compute; newer codec (compute up, bandwidth down); multi-CDN cost vs resilience.

## 6. Design 5 — Search / Autocomplete

Clarify. Search documents/products; autocomplete while typing; ranked results; near-real-time updates.

FR. Index; query; prefix-complete; rank; filter; paginate.

NFR. Query p99 < 100 ms; autocomplete p99 < 50 ms; freshness seconds–minutes; read-heavy.

Estimate.

- 100M queries/day ≈ 1,160/s avg, ~5,800/s peak

- Autocomplete: ~5 keystrokes/query → 500M/day ≈ 5,800/s avg, ~29,000/s peak  ← 5× query load

- Corpus: 100M docs × 2 KB = 200 GB; index ~1–2×

- Updates: 1M/day

Autocomplete is a different workload (5× volume, tighter latency) → separate service.

Deep dive — inverted index.

- Forward:  doc1 → [system, design, cache]

- Inverted: "system" → [doc1, doc7, doc9...]   (+ positions, freq)

- "design" → [doc1, doc3, doc7...]

- Query "system design": tokenize/normalize → intersect postings → rank (BM25 + signals) → top-K

Sharding: by document (each shard indexes its own docs; query fans out, merge top-K) — standard. Term-sharding exists but complicates phrase/ ranking.

Deep dive — autocomplete. Trie of prefixes with precomputed top-K completions per node (by popularity); or edge n-grams in the index. Hot prefixes are Zipf-distributed → cache aggressively. Personalization optional, layered on top.

Indexing pipeline. Source DB → outbox/CDC (Ch 13) → queue → indexers build segments → merge → publish new index version. Near-real-time; the primary DB remains the source of truth, never the index (Ch 13 read models).

Scaling. 10×: replicas per shard for read throughput; hot-query cache; separate autocomplete tier. 100×: hot/warm index tiers; query routing; per-tenant isolation.

Failure. Shard down → replica or honest partial results. Index lag → stale results, labeled. Typos → edit-distance "did you mean". Hot query → cache.

Consistency. Eventual. Never use search results for correctness-critical decisions (inventory, permissions).

Security. AuthZ filtering at query time — private documents must not leak through search (a classic breach); query-injection hygiene; rate limits; PII care in query logs (Ch 14).

Observability. Query/autocomplete p99, zero-result rate (quality signal), index lag, cache hit, shard skew.

Trade-offs. Doc vs term sharding; trie vs n-gram; freshness vs indexing cost; ML re-rank vs latency.

## 7. What Is New at This Level

| Shape | Systems | Answer |
| --- | --- | --- |
| Skew | feed, video, search | hybrid push/pull, hot-key bucketing, caching |
| Write streams | ride, delivery | separate ingest → stream → specialized stores |
| Multi-step consistency | delivery, ride | sagas, semantic locks, state machines |
| Pipelines | video, search | async stages, durable job state, status |
| Non-RPS cost | video (egress), search (compute) | CDN-first, encoding/index efficiency |

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Fan-out on write / read | push to followers vs merge at read |
| Hybrid fan-out | push normal, pull celebrity; active-only |
| Geohash / S2 / quadtree | hierarchical / adaptive geo cells |
| Atomic claim | conditional update preventing double-assign |
| Semantic lock | non-final status flag (PENDING/AUTHORIZED) |
| Auth-then-capture | hold money now, take it later |
| Segment / manifest | video chunk / playlist of renditions |
| ABR | adaptive bitrate switching per segment |
| Rebuffer ratio | QoE metric: time stalled / time watched |
| Inverted index | term → document list |
| BM25 | text relevance scoring |
| Document sharding | each shard indexes its docs; merge top-K |
| Trie top-K | precomputed completions per prefix |
| Edge n-gram | prefix tokens in the index |
| Zero-result rate | search quality signal |
| CDC / outbox | change feed for indexing/read models |

# Mental Model

- Ask the four shape questions:

- skew? → hybrid + bucketing + cache

- stream? → separate ingest + specialized store

- multi-owner action? → saga + semantic locks + durable state

- dominant cost? → attack that (CDN / encoding / index), not RPS

- Then run the framework as usual.

# 10× / 100× Analysis

| System | Breaks at 10× | Breaks at 100× | Dominant cost |
| --- | --- | --- | --- |
| Feed | fan-out workers, feed cache misses | celebrity writes, inactive-user waste | writes + storage |
| Ride | location ingest, geo store | city-level isolation, history volume | writes |
| Delivery | meal spikes, dispatch latency | saga volume, cross-city ops | compute + ops |
| Video | origin egress, transcode queue | multi-CDN, storage tiers | egress |
| Search | autocomplete QPS, index lag | shard replicas, index tiers | compute + memory |

# Failure Scenarios (Cross-System)

| Failure | System | Mitigation |
| --- | --- | --- |
| Celebrity post saturates fan-out | feed | hybrid pull + threshold |
| Feed store down | feed | fall back to pull (degraded latency) |
| Double driver assignment | ride | atomic claim / single writer |
| Location store lag | ride/delivery | TTL + honesty; matching uses stale-tolerant ETA |
| Restaurant never accepts | delivery | timeout → saga compensation → void |
| Compensation fails | delivery | idempotent retry → DLQ → reconcile (Ch 13) |
| Transcode worker crash | video | durable job state + idempotent retry |
| CDN miss storm | video | origin shield + coalescing (Ch 12) |
| Shard down | search | replica or honest partial results |
| Private doc leaks via search | search | authZ filter at query time (Ch 14) |

# Trade-Offs (Cross-System)

| Decision | A | B | Choose by |
| --- | --- | --- | --- |
| Feed | push (fast read) | pull (cheap write) | skew profile |
| Geo index | fixed grid (simple) | adaptive (balanced) | density variance |
| Money | charge now | auth-then-capture | rejection likelihood |
| Video | pre-transcode all | on-demand rare titles | long-tail economics |
| Search freshness | seconds (costly) | minutes (cheap) | product need |
| Consistency | strong (money/state) | eventual (feeds/counts/search) | correctness cost |

# Common Beginner Mistakes

- Modeling averages, ignoring skew.

- Synchronous fan-out inside the post request.

- Writing location pings into the transactional DB.

- Straight-line distance instead of ETA for matching.

- Assigning a driver without an atomic claim.

- Charging before the restaurant accepts.

- Sagas without timeouts, durable state, or compensation-failure paths.

- Serving video from origin "with a CDN in front" but no shield/versioned keys.

- Treating the search index as the source of truth.

- No authZ filter in search (private docs leak).

- Autocomplete sharing the query tier (5× load, tighter latency).

- No consistency classification per data type.

# Deep Dive

1. Fan-out math. 50M followers ÷ 50k writes/s = 1,000 s. Hybrid: celebrity posts pulled at read time (merge ~20 recent posts) → constant cost. Threshold tuning is a product decision.

2. Geo neighbor query. Geohash prefix gives a cell; the true neighborhood needs the 8 adjacent cells (boundary problem). Expanding rings until K candidates found; rank by ETA.

3. Atomic claim. UPDATE ... WHERE status='available' returns rows-affected; 0 means lost the race. Single-writer-per-driver partition avoids locks entirely (Ch 10).

4. Saga timeouts. Restaurant accept has a deadline; the orchestrator persists timers; on expiry it runs compensations. Crash → resume from durable state; sweeper reconciles stuck sagas.

5. Segment mechanics. Manifest lists renditions; player picks per segment based on measured throughput; immutable segment URLs → CDN-friendly; seek = one GET.

6. Index merge. Each shard returns top-K; coordinator merges to global top-K. Deep pagination is expensive → use search-after cursors (Ch 4).

7. Trie top-K. Store the K most popular completions at each prefix node, updated by a periodic popularity job. Memory-bound; shard by prefix range.

8. Hot-key bucketing (reused everywhere). Split a hot counter into N buckets; write to a random bucket; read sums. Used for likes, view counts, poll votes, inventory shards.

# Active Learning Checks

Think. Why does fan-out-on-write fail only for celebrities? (Write cost is O(followers); skew, not average.) Predict. 50M followers at 50k writes/s? (~17 minutes for one post.) Find the bottleneck. Ride DB CPU pegged, trips timing out. (Location writes mixed into transactional DB.) Find the failure. Charged, restaurant rejected. (Auth-then-capture + compensation voids; never capture on reject.) Compare. Document vs term sharding. (Doc: simple merge, standard; term: complex phrase/ranking.) Design this. Autocomplete at 29k rps, p99 < 50 ms. (Separate tier; trie top-K or n-grams; aggressive hot-prefix cache; replicas.)

# Architecture Exercise

Weak feed design. Synchronous fan-out in the post request; all authors pushed including celebrities; feed built by SQL joins at read; no cache; likes as a single row counter.

Hints. H1: estimate fan-out writes (200× posts) and skew. H2: async outbox → workers; hybrid celebrity pull. H3: materialized capped feed lists + cache; bucketed counters. H4: fan-out lag SLO; pull fallback when feed store is down.

Improved. The Design 1 architecture, with active-only fan-out and a tuned celebrity threshold.

# Design Exercise: Ticket Booking / Flash Sale

Problem. 100,000 tickets for a hot event; 5 million users arrive in the first minute. No overselling. Payment may fail. Fair-ish access.

Steps.

- FR/NFR: browse event; reserve seat/hold; pay; confirm; release expired holds. Strong inventory (no oversell); spike tolerance; idempotent payment.

- Estimate: 5M arrivals/min ≈ 83k rps at the edge; only ~100k inventory operations matter. Event page is static → CDN. The spike is a queueing problem, not a database problem.

- Architecture: CDN event page → waiting room (tokenized admission) → rate-limited booking API → inventory service (per-event single writer or bucketed allocation) → hold with TTL → payment (idempotent) → confirm; saga compensation releases holds.

- Deep dive: inventory hot key → pre-partition inventory into buckets; atomic decrement; hold TTL (e.g., 10 min) with a sweeper; never oversell even under retries.

- Failure: payment timeout → unknown outcome (Ch 10) → reconcile by idempotency key; hold expiry → release; queue overflow → honest "sold out / try later".

- Security/abuse: bot mitigation, per-account limits, one hold per user, authZ on confirmation.

- Observability: admission rate, hold conversion, oversell count (must be zero), payment failures, queue depth.

Hints. H1: is overselling unacceptable? (Yes → strong inventory.) H2: smooth the spike before it reaches the DB. H3: hot event = hot key → bucket/shard inventory. H4: holds must expire and compensations must be idempotent.

Final. CDN + waiting room + bucketed atomic inventory + TTL holds + idempotent payment + saga release + reconciliation. The database never sees 83k rps.

# Practice Questions

Conceptual. 1. Four shape questions? 2. Push vs pull vs hybrid with numbers? 3. Why separate location ingest? 4. Grid vs geohash vs quadtree? 5. Atomic claim vs distributed lock? 6. Auth-then-capture rationale? 7. Semantic locks and the isolation gap? 8. Why video segments? 9. Why CDN-first for video? 10. Inverted index and doc sharding? 11. Trie top-K vs n-grams? 12. Consistency classification per system?

Per-system 10×. State the first bottleneck and the first fix for each of the five.

# Interview Questions

- "Design a news feed." (Hybrid fan-out with numbers; active-only; feed cache; lag SLO.)

- "Design Uber." (Location stream separate; geo index; atomic claim; trip state machine; city sharding.)

- "Design food delivery." (Saga with accept timeout; auth-then-capture; dispatch; compensations.)

- "Design YouTube/Netflix." (Bandwidth math; segment pipeline; ABR; CDN + shield; QoE metrics.)

- "Design search/autocomplete." (Inverted index; doc sharding; separate autocomplete tier; freshness; authZ filter.)

- "A celebrity posts — what breaks?" (Fan-out math; hybrid.)

- "How do you prevent double-assigning a driver?" (Atomic claim / single writer.)

- "How do you avoid overselling tickets?" (Bucketed atomic inventory + TTL holds + idempotent payment.)

- "What's the dominant cost in video?" (Egress; CDN hit rate is a financial metric.)

- "Which data can be eventually consistent?" (Classify per system with reasons.)

# Self-Check

Can you run the framework on all five without looking? Can you produce the fan-out math, the location-write math, and the video-bandwidth math from memory? Can you draw the delivery saga including a failing compensation? Can you explain segments, ABR, inverted indexes, and trie top-K in plain language? Can you name the dominant cost and first bottleneck for each? If yes, you are ready for the final chapter.

# DSA/Backend/Coding Connection

| Concept | Use here |
| --- | --- |
| Fan-out complexity O(followers) | feed model choice |
| Spatial hashing / trees (quadtree) | geo matching |
| CAS / conditional update | atomic driver claim, inventory |
| State machine | trips, orders, saga |
| Queue + durable job state | transcode, index, fan-out |
| Inverted index / postings intersection | search |
| Trie + top-K heap | autocomplete |
| Merge K sorted lists | shard top-K merge |
| Bucketed counters | hot likes/views/votes |
| Edit distance | spell correction |

## Learning Objectives (recorded)

- By the end of this chapter, you should be able to:
- recognize when skew, not average load, is the real problem,
- compare fan-out on write, fan-out on read, and hybrid models with numbers,
- design high-rate ingest pipelines separate from transactional storage,
- use geospatial indexes (grid, geohash, quadtree/S2) and understand their trade-offs,
- design state machines and sagas with timeouts, compensations, and semantic locks,
- design async media pipelines and reason about CDN-first bandwidth architecture,
- explain inverted indexes, sharding, ranking, and autocomplete structures,
- classify which data needs strong consistency and which may be eventual,
- analyze what breaks at 10× and 100× for each system,
- and defend the dominant cost driver: storage, egress, compute, or writes.

## Key Takeaways (recorded)

- Same framework, harder shapes. Skew defeats averages (feed). Write streams must not share transactional storage (ride, delivery). Multi-owner actions need sagas with timeouts, durable state, semantic locks, and compensation-failure paths (delivery). Pipelines turn heavy work into async stages with status (video, search). And the dominant cost is often egress or compute, not RPS (video, search). Classify consistency per data type; analyze 10× and 100×; attach security and observability during design. The method is now yours.
- Shape beats size: skew, streams, multi-step, pipelines, cost.
- Fan-out on write is O(followers); celebrities break it.
- Hybrid push/pull + active-only fan-out is the standard answer.
- Never mix high-rate location writes with transactional data.
- Geo indexes trade simplicity (grid) vs balance (adaptive); query neighbors.
- Rank matches by ETA, not distance.
- Atomic claims prevent double-assignment; prefer over locks.
- State machines make transitions legal, idempotent, and auditable.
- Auth-then-capture makes rejections free.

