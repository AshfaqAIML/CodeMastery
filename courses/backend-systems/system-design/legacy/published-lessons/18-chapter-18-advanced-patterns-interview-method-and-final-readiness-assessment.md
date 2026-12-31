---
lesson_id: SYSTEM-DESIGN-CH01-L18
title: "Chapter 18 — Advanced Patterns, Interview Method, and Final Readiness Assessment"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 69
order: 18
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-18-advanced-patterns-interview-method-and-final-readiness-assessment"
---

**Summary.** Because the failure mode at this level is not ignorance — it is over-application.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- The thirteen advanced patterns, when each applies, and when each is a mistake.
- How to choose between alternatives with numbers, not preference.
- A repeatable, time-boxed interview process.
- How to communicate reasoning rather than recite diagrams.
- How to handle unknowns and mid-interview requirement changes.
- How to self-assess across fourteen competencies.
- How to complete a full capstone design independently.

---

# Chapter 18 — Advanced Patterns, Interview Method, and Final Readiness Assessment

You have finished seventeen chapters. You know the components, the failure modes, the trade-offs, and you have run the design framework ten times on real systems.

This final chapter does three things:

- Section A consolidates the advanced patterns that appear across every large system — hotspots, fan-out, consistency, locks, rate limiting, idempotency, ordering, deduplication, partitioning, multi-region, disaster recovery, and cost.

- Section B teaches the interview method itself: how to run a 45-minute design conversation, communicate reasoning, handle unknowns, and adapt when requirements change.

- Sections C–E give you mock problems, a hint system, and a final assessment that classifies whether you are ready — with a capstone design you must complete independently.

The thesis of this chapter:

At this level, the skill is selection and justification, not vocabulary. Anyone can name twelve technologies. Very few can explain why a system needs three of them, what they cost, and what breaks without them.

## Why This Matters

Because the failure mode at this level is not ignorance — it is over-application. A candidate who knows consistent hashing, Bloom filters, CRDTs, and multi-region active-active will often draw all of them for a URL shortener. That is not seniority; it is a pattern collection. Seniority is choosing the boring design that meets the requirements and explaining exactly what would force you to change it.

## Prerequisites

Chapters 1–17. This chapter assumes the framework is already familiar and consolidates rather than re-teaches.

# Start With a Real-World Problem

Two candidates are asked: "Design a URL shortener."

Candidate A immediately draws: an API gateway, three microservices, Kafka, Redis Cluster, a sharded Cassandra ring with consistent hashing, a Bloom filter for collision checks, and multi-region active-active with CRDT counters. Twelve minutes in, they have not asked a single question. When asked "how many links?", they say "billions, obviously." When asked "what happens if the cache fails?", they say "we have replicas."

Candidate B asks: How many links created per day? Read:write ratio? Do links expire? Do we need click analytics? Custom aliases? Then estimates: 1M creates/day, 100M redirects/day, ~12 writes/s and ~1,160 reads/s average, ~1 TB over five years. They say: "One service, one database, cache-aside for hot codes. No sharding — a single primary handles this for years. 302 rather than 301 because analytics matter. Async click events. Here's what I'd add at 10×, and here's the metric that would tell me to add it."

Candidate B is hired. Not because they know less — because they selected instead of collected.

The production version of this story is worse: a team adopts multi-region active-active for a product with 5,000 users. Now they have conflict-resolution bugs, tripled infrastructure cost, and a team that spends its time on replication instead of features. Over-engineering is a real, expensive failure.

This chapter trains selection.

# Intuition

A junior engineer's toolbox is a list: "I know Redis, Kafka, sharding, CRDTs."

A senior engineer's toolbox is a decision tree: "What is the access pattern? Where is the skew? What must be consistent? What is the dominant cost? What fails first?" — and each answer eliminates most of the list.

The patterns below are not additions to your vocabulary. They are branches in that tree. For each one, learn the question that selects it and the question that rejects it.

# Section A — Advanced System Design Patterns

Each pattern follows the same shape: problem → mechanism → use when → avoid when → cost it introduces.

## A1. Hotspots

Problem. Average load is fine; one key, partition, tenant, or row is saturated.

Types. Hot key (viral post), hot partition (bad shard key), hot tenant (whale customer), hot row (global counter), hot range (monotonic timestamp keys).

Detection. Per-key/per-shard metrics; skew ratio = max / median. Averages hide this entirely (Ch 7, 17).

Mitigations.

| Technique | How |
| --- | --- |
| Bucketed counters | write to random bucket of N; read sums N |
| Local cache + short TTL | absorb reads in-process |
| Key replication | copy hot key across nodes; read any |
| Dedicated shard | isolate the whale tenant |
| Request coalescing | one fetch, many waiters (Ch 7) |
| Per-tenant rate limits | contain the noisy neighbor |
| Precompute | materialize the hot result |

Numbers. 10,000 rps on one key while the cluster serves 100,000 → one node dies. Bucket into 16 → ~625 rps per bucket.

Use when skew is structural and sustained. Avoid when a short-TTL cache already absorbs it — don't re-architect for a transient.

Cost. Read-side aggregation complexity; more keys; bucket-count tuning.

## A2. Fan-out

Problem. One action produces N downstream operations; N can be enormous.

Cost formulas.

- Feed writes    = posts × followers

- Notifications  = events × recipients × channels

- Aggregation    = 1 client request × M service calls

Controls. Async queues; batching; priority lanes; active-only recipients; per-event fan-out budgets; backpressure; hybrid push/pull (Ch 17).

Failure. A celebrity's 50M-delivery job starves everyone else → separate lanes by size/priority; never fan out synchronously in the request path.

Use when the product is inherently one-to-many. Avoid synchronous fan-out always.

Cost. Write amplification, queue depth, lag SLOs, duplicate handling.

## A3. Eventual Consistency and Session Guarantees

Definition. Replicas converge if writes stop. Not "never consistent" — temporarily divergent.

Session guarantees make eventual consistency usable:

| Guarantee | Meaning |
| --- | --- |
| Read-your-writes | you see your own update |
| Monotonic reads | you never go back in time |
| Monotonic writes | your writes apply in order |
| Writes-follow-reads | causality is preserved |

Implementation. Version tokens; route recent-writer reads to primary; sticky routing to a caught-up replica; client-side echo of just-written data (Ch 6, 7, 10).

Acceptable: feeds, counts, search, recommendations, analytics. Unacceptable: money, inventory commit, permissions, uniqueness.

Conflict resolution. Last-write-wins (clock danger, Ch 10), version vectors, CRDTs (counters/sets), application merge.

Cost. UX complexity, reconciliation, harder testing.

## A4. Distributed Locks (and Why to Avoid Them)

Problem. Two nodes must not do the same thing simultaneously.

Why locks fail. Holder pauses (GC), network partitions, lease expires while work continues → two actors believe they hold the lock.

The fix if you must lock: lease + fencing token — a monotonically increasing token per acquisition; the storage rejects writes bearing stale tokens.

Better alternatives (in order):

- Single-writer partitioning — one owner per entity; no lock needed.

- Atomic conditional update (CAS) — UPDATE … WHERE status='available'.

- Unique constraint — the database arbitrates.

- Idempotency + queue — duplicates become harmless.

Use when coarse, rare, off the critical path (e.g., a batch leader), with fencing. Avoid when per-request, high-throughput, or correctness-critical without fencing.

Rule of thumb: if correctness depends on the lock, you need fencing — and once you have fencing, you often no longer need the lock.

## A5. Rate Limiting Algorithms

| Algorithm | Behavior | Weakness |
| --- | --- | --- |
| Fixed window | count per calendar window | boundary double-burst |
| Sliding log | exact trailing window | memory heavy |
| Sliding counter | weighted approximation | slight inaccuracy |
| Token bucket | burst up to capacity, bounded average | needs 2 counters |
| Leaky bucket | perfectly smooth output | queue/latency |

Numbers. Capacity 100, refill 10/s → sustained 10 rps, burst 100.

Distributed limiting. Local approximate (cheap, imprecise) vs shared counter (INCR+TTL, precise, extra hop + dependency) vs key-sticky routing. Choose by how costly over-admission is.

Dimensions. Per user / IP / API key / tenant / endpoint; expensive endpoints tighter.

Response. 429 + Retry-After + quota headers. Fail-open vs fail-closed per endpoint (Ch 11, 14): public reads open+alert; auth/payments closed.

## A6. Idempotency Keys

Mechanism.

- Client sends Idempotency-Key: <uuid> (per logical operation)

- Server stores: key, request_hash, response, status, expiry (24h–7d)

- same key + same hash  → replay stored response

- same key + diff hash  → 409 Conflict

- in-flight             → mark processing; return 409/202 (never execute twice)

Rules. Scope to user/tenant/endpoint. Persist with a unique constraint (not cache-only). Pass an idempotency key to external providers too (payments). Expire keys, but keep longer than your retry window.

Natural idempotency. PUT/DELETE semantics, unique business keys, state-machine guards (only PENDING → PAID).

Use for every retryable write with side effects. Cost: storage, one extra lookup, TTL policy.

## A7. Ordering Guarantees

Global ordering serializes everything → throughput collapses. Per-key ordering (partition by entity id) is the standard: order within a conversation/order/account, parallelism across them.

Handling out-of-order delivery anyway:

- Sequence numbers; apply only if version > stored.

- Idempotent upserts (commutative where possible).

- Resequencing buffer; or "prerequisite missing → retry later".

Platform note. A partition is the unit of order; consumer parallelism ≤ partition count (Ch 9).

Ask first: does ordering matter globally, per entity, or not at all? Most systems need only per-entity.

## A8. Deduplication

Exact. Dedup table keyed by message_id with a TTL window longer than your maximum redelivery window. Content hash for files.

Bloom filter as a pre-check. Probabilistic set: no false negatives, some false positives. "Definitely new" → skip the expensive lookup; "maybe seen" → confirm exactly.

Numbers. ~10 bits/key at ~1% FP → 1B keys ≈ 1.25 GB in memory, versus 100+ GB for an exact set.

Fuzzy. SimHash/MinHash for near-duplicate text; perceptual hashes for images.

Use when at-least-once delivery, retries, or user re-submits. Cost: memory, window sizing, FP handling.

## A9. Data Partitioning Strategies

| Strategy | Strength | Weakness |
| --- | --- | --- |
| Hash | even spread | no range queries; resharding moves data |
| Range | range scans, archival | hot ranges (monotonic keys!) |
| Directory/lookup | flexible placement, whale isolation | extra hop; directory is critical |
| Tenant | isolation, compliance | whale tenants |
| Geo | latency, residency | cross-region consistency |
| Composite (tenant+time) | matches real access | complexity |
| Consistent hashing | minimal reshuffle on membership change | eventual mapping consistency |

Selection rule. Match the dominant access pattern; keep transactions single-shard; avoid monotonic keys as a range shard key; plan resharding via expand–contract (Ch 6, 13).

## A10. Multi-Region Architecture

| Model | Latency | Complexity | RTO/RPO |
| --- | --- | --- | --- |
| Active-passive | high for far users | low | minutes / replication lag |
| Active-active | low everywhere | high (conflicts) | seconds / ~0 with sync |

Data placement options.

- Single global primary — simple consistency, slow distant writes.

- Regional primaries + async replication — fast, needs conflict resolution.

- Strongly consistent global database — simple semantics, latency cost.

- Home-region per user — route each user to their home; replicate reads elsewhere. Often the best compromise.

Non-negotiables. Residency requirements (Ch 12/14); rehearsed failover; DNS is a slow steering wheel.

Multi-region is a data problem first, a routing problem second. Never adopt active-active without a written conflict-resolution story.

## A11. Disaster Recovery Strategies

| Strategy | RTO | RPO | Cost |
| --- | --- | --- | --- |
| Backup & restore | hours | last backup / PITR point | $ |
| Pilot light (core running) | tens of minutes | replication lag | $$ |
| Warm standby | minutes | lag | $$$ |
| Active-active | seconds | ~0 | $$$$ |

Most teams need backups + PITR more than multi-region: human error and corruption are far more common than region loss (Ch 11).

Mandatory: isolated/immutable backups, restore drills, game days, written runbooks. Your real RTO is what the last drill measured.

## A12. Consistency Trade-offs (Classification)

| Data | Consistency | Why |
| --- | --- | --- |
| Money, ledger | strong + idempotent | correctness is legal |
| Inventory commit | strong | overselling |
| Permissions | strong, short cache | revoked access must bite |
| Order/trip state | strong transitions | invalid states |
| Feed, search, counts | eventual (seconds) | UX tolerates |
| Analytics | eventual (minutes+) | approximate is fine |

CAP/PACELC recap. During a partition choose consistency or availability; otherwise choose latency or consistency. Real systems are mixed: strong core, eventual periphery.

## A13. Cost as a Design Constraint

Drivers. Compute, storage, egress (often the killer), replication factor, cross-AZ/region traffic, observability ingestion, and headcount.

Levers. CDN hit rate; compression; lifecycle tiering; right-sizing; spot for workers; log/trace sampling; fewer replicas for non-critical data; batching.

Unit economics make trade-offs concrete:

- cost per 1,000 requests

- cost per active user per month

- cost per GB delivered

If a design halves latency but triples cost per user, that is a business decision, not an engineering one — say so explicitly.

Over-engineering has a cost too: complexity → incidents → headcount.

# Section B — The System Design Interview Method

## B1. The Time-Boxed Structure (45 minutes)

- 0–5    Clarify scope, users, out-of-scope

- 5–10   Functional + non-functional requirements, assumptions

- 10–15  Estimation (traffic, storage, bandwidth, ratio)

- 15–20  API design + data model

- 20–30  High-level architecture + one request flow traced

- 30–40  Deep dive (interviewer steers) + bottlenecks + scaling

- 40–45  Failures, security, observability, trade-offs, summary

Scale proportionally for 60 minutes. Never skip the first 15 minutes — they are what distinguishes candidates.

## B2. The 17-Step Framework

- clarify → scope → FR → NFR → estimate → APIs → data model → architecture

- → request flows → deep dive → bottlenecks → scaling → failures → security

- → observability → trade-offs → summary

Same framework you used ten times. The interview is simply the framework, spoken aloud, under time pressure.

## B3. Communication: Reasoning, Not Scripts

Phrases that show thinking (adapt, don't memorize):

- "Let me clarify scope — are we including X, or focusing on Y?"

- "I'll assume 10M DAU. If that's off by 10×, the piece that changes is Z."

- "Read:write is about 100:1, so caching is my main lever, not sharding."

- "This is the bottleneck because each request fans out to four queries."

- "I'd avoid microservices here — the team is small and the domain is one capability."

- "The trade-off is freshness versus load; I chose a 30-second TTL because…"

- "If you now require strong consistency, I'd move this read to the primary and accept the latency."

Narrate decisions, not boxes. "I'm adding a queue because transcode takes minutes and the user shouldn't wait" beats drawing a queue silently.

## B4. Handling Unknowns

- Ask once, briefly.

- If unanswered, state an assumption and proceed.

- Mark its sensitivity: "This assumption matters because it decides whether we need sharding."

- Never freeze. Momentum with explicit assumptions beats paralysis.

## B5. When the Interviewer Changes Requirements

This is a test, not an interruption.

- 1. Acknowledge the change explicitly.

- 2. Identify what breaks in the current design.

- 3. Adapt incrementally — don't restart.

- 4. State the new trade-off.

Example: "Now require read-your-own-writes." → "Then replica reads are unsafe right after a write. I'd route post-write reads to the primary for a few seconds, or carry a version token. Cost: more primary load."

## B6. Prioritization Under Time

- Design the core flow end-to-end before optimizing anything.

- Depth beats breadth: one well-defended deep dive > five shallow boxes.

- Ask the interviewer where to go deeper — that is collaboration, not weakness.

- Leave 3–5 minutes for failures, trade-offs, and a summary. Those minutes carry disproportionate signal.

## B7. What Interviewers Actually Score

| Signal | Evidence |
| --- | --- |
| Problem decomposition | clarifying questions, scope control |
| Requirements discipline | FR/NFR stated, assumptions explicit |
| Quantitative reasoning | estimates that drive decisions |
| Design correctness | coherent architecture, traced flow |
| Depth | one component explored rigorously |
| Trade-off articulation | alternatives named, choice defended |
| Failure thinking | SPOFs, degradation, recovery |
| Communication | drives the session, responds to hints |

## B8. Common Interview Mistakes

- Architecture before requirements.

- Too many boxes; no justification.

- Microservices for a small team/domain.

- "Use Kafka" without naming the decoupling problem.

- "Use Redis" without identifying the read pattern.

- Skipping the data model.

- No estimation.

- No failure scenarios.

- No security or observability.

- No cost awareness.

- Over-engineering for imaginary scale.

- No trade-offs — presenting one option as inevitable.

- Confusing scalability with performance; availability with reliability.

- Reciting a memorized diagram.

- Drawing in silence; ignoring hints; arguing instead of adapting.

# Section C — Mock Design Problems

Attempt each before reading solutions. For each: the prompt, what it truly tests, the numbers to estimate, and the crux.

## Beginner (Ch 16 reps)

| # | Prompt | Tests | Crux |
| --- | --- | --- | --- |
| 1 | URL shortener | read-heavy design | code generation + collisions; 301 vs 302; cache |
| 2 | Pastebin | storage + lifecycle | TTL/expiry; size limits; XSS on render |
| 3 | File upload service | bandwidth separation | presigned + multipart; async scan; metadata vs bytes |
| 4 | Notification service | async + providers | priority queues; retries/DLQ; idempotent sends |
| 5 | Simple chat | real-time | WS gateway map; per-conversation order; offline delivery |

## Intermediate (Ch 17 reps)

| # | Prompt | Tests | Crux |
| --- | --- | --- | --- |
| 6 | Social feed | skew | hybrid fan-out; celebrity math; feed cache |
| 7 | Ride booking | write streams + geo | separate location ingest; atomic claim; trip state machine |
| 8 | Food delivery | multi-step consistency | saga + accept timeout; auth-then-capture |
| 9 | Video platform | bandwidth + pipeline | segments/ABR; CDN-first; transcode jobs |
| 10 | Search/autocomplete | indexes | inverted index; doc sharding; separate autocomplete tier |

## Advanced (new)

11. Multi-region chat. Tests: ordering + placement + presence. Estimate: messages/s, cross-region RTT. Crux: home-region per conversation; per-conversation ordering preserved within its home; presence via TTL; offline fan-out; failover moves ownership with fencing. Avoid global ordering and multi-master message writes without a conflict story.

12. Notification platform at 100M/day. Tests: throughput + provider constraints. Estimate: ~1,160/s avg, ~6,000/s peak; per-provider quotas. Crux: priority lanes; per-provider token buckets; idempotent sends; template/preference service; delivery receipts via idempotent webhooks; DLQ + replay; per-tenant fairness.

13. Payments with idempotency and reconciliation. Tests: correctness under unknown outcomes. Crux: client idempotency key + provider key; append-only ledger; state machine PENDING → AUTHORIZED → CAPTURED/FAILED; timeouts are unknown, never re-charge with a fresh key; reconciliation job matches provider records; refunds as separate compensating entries; exactly-once effect via idempotency, not exactly-once delivery.

14. Live analytics ingestion at 1M events/s. Tests: stream architecture. Estimate: 1M/s × 500 B = 500 MB/s ≈ 43 TB/day. Crux: append-only log → stream processors → windowed aggregation; at-least-once + dedup; late/out-of-order events via event-time windows and watermarks; idempotent sinks; raw to cheap object storage, aggregates to a query store; sampling for exploratory queries.

15. Collaborative document editing (conceptual). Tests: concurrency semantics. Crux: per-document single-writer/sequencer (simple, needs presence + reconnect) or CRDT/OT for concurrent merges (complex, offline-friendly); versioning and snapshots; presence via heartbeats; permission checks on every operation. Choose single-writer unless offline/concurrent editing is a hard requirement.

# Section D — The Hint System

Use this ladder for every practice problem. Do not read the solution first.

- Hint 1 — Requirements: What must be clarified? What is out of scope?

- Hint 2 — Architecture: Which component does the core flow need?

- Hint 3 — Scaling:      What breaks first at 10×? What is the dominant cost?

- Hint 4 — Reliability:  What fails, and what does the user see?

- Then: your design. Only then compare with a reference.

Worked example — Problem 13 (payments):

- H1: Is double-charging unacceptable? Are refunds required? What is the retry window?

- H2: A ledger + state machine + idempotency store; provider calls with their own key.

- H3: Volume is modest; the hard part is correctness, not throughput. Reconciliation is a batch job.

- H4: Timeout after capture → unknown → reconcile, never re-charge. Provider outage → pending + honest UX.

If your design contains those four answers, it is correct regardless of box count.

# Section E — Final Readiness Assessment

## E1. The Fourteen Competencies

Score each 0 / 1 / 2: 0 = cannot do it; 1 = can with guidance; 2 = can independently and defend it.

| # | Competency | Test question |
| --- | --- | --- |
| 1 | Requirements thinking | Can you produce FR/NFR and scope for an unfamiliar product in 5 minutes? |
| 2 | Estimation | Can you derive RPS, storage, bandwidth, and ratio from user counts? |
| 3 | API design | Can you define endpoints, errors, pagination, idempotency? |
| 4 | Data modeling | Can you choose entities, keys, indexes, and storage by access pattern? |
| 5 | Architecture | Can you draw a coherent high-level design with every box justified? |
| 6 | Request flow | Can you trace a request end-to-end including failure branches? |
| 7 | Scaling | Can you name the first bottleneck at 10× and the fix? |
| 8 | Caching | Can you place a cache, design keys/TTL/invalidation, and handle stampede? |
| 9 | Async processing | Can you decide sync vs async and design retries/DLQ/idempotency? |
| 10 | Reliability | Can you find SPOFs and design detection/mitigation/degradation? |
| 11 | Security | Can you place authN/authZ, protect data/secrets, and name abuse defenses? |
| 12 | Observability | Can you define SLI/SLO, alerts, and a debugging path? |
| 13 | Trade-offs | Can you name alternatives and defend your choice with numbers? |
| 14 | Communication | Can you drive a 45-minute design conversation clearly? |

Total: 28 points.

## E2. Classification

| Score | Gate | Classification |
| --- | --- | --- |
| ≥ 22 | no 0 in #1, #2, #4, #13 | INTERVIEW PRACTICE READY |
| 14–21 | — | BEGINNER READY |
| < 14 | or any 0 in #1, #2, #4, #13 | NEEDS TARGETED REVISION |

Meaning:

- INTERVIEW PRACTICE READY — you can design independently; now do timed mocks and refine communication.

- BEGINNER READY — concepts are solid; you need guided reps before timed interviews.

- NEEDS TARGETED REVISION — specific foundations are missing; revise those chapters before more mocks.

## E3. Revision Map

| Weak competency | Revise |
| --- | --- |
| 1, 2 | Ch 3 |
| 3 | Ch 4 |
| 4 | Ch 5 |
| 5, 6 | Ch 1, 2, 12, 13 |
| 7 | Ch 6, 8 |
| 8 | Ch 7 |
| 9 | Ch 9 |
| 10 | Ch 10, 11 |
| 11 | Ch 14 |
| 12 | Ch 15 |
| 13 | Ch 18 §A + trade-off sections of every chapter |
| 14 | Ch 18 §B + timed mocks (Ch 16–17 problems) |

## E4. The Capstone (Complete Independently)

Design a global photo-sharing platform for 50 million monthly active users. Users upload photos, organize albums, follow others, and browse a feed. Photos may be private, shared with specific people, or public. Mobile and web clients. EU users' data must remain in the EU. Target 99.9% availability.

Required deliverables (all fourteen):

- Clarifying questions + explicit scope

- Functional requirements

- Non-functional requirements

- Capacity estimates (traffic, storage, bandwidth, read/write ratio)

- API design (upload, feed, sharing, permissions)

- Data model + storage choices

- High-level architecture diagram

- Two traced request flows (upload; feed read) including failures

- Deep dive of your choice (fan-out, upload pipeline, or permissions)

- Scaling plan: first bottleneck at 10× and the fix

- Failure handling: SPOFs, degradation, recovery

- Security: authZ on private photos, sharing links, secrets, abuse

- Observability: SLIs/SLOs, alerts, business canary

- Trade-offs: at least five defended decisions

Hints (only if stuck):

- H1 Requirements: Is the feed chronological or ranked? Are private photos in the feed? What is the upload size limit?

- H2 Architecture: Bytes never touch your API — presigned direct-to-storage; metadata separate; async derivatives.

- H3 Scaling: Compute media egress; CDN hit rate is the financial lever. Feed fan-out follows Ch 17 hybrid.

- H4 Reliability: Upload must be durable before "success"; feed may be eventually consistent; residency constrains placement.

Reference numbers to check your work against:

- MAU 50M → assume 40% DAU = 20M DAU

- API: 20M × 30 req/day = 600M/day ≈ 6,900/s avg, ~35,000/s peak

- Uploads: 2% of DAU × 1 photo × 3 MB = 400k uploads/day ≈ 1.2 TB/day raw

- Derivatives ~1.5× → ~3 TB/day stored → ~1 PB/year (lifecycle tiers required)

- Media egress: ~20 TB/day; at 90% CDN hit → ~2 TB/day origin

- Feed reads: 20M × 5 = 100M/day ≈ 1,160/s avg, ~5,800/s peak

- Metadata: 400k rows/day × 1 KB ≈ 400 MB/day (small; shard by user later)

Reference solution sketch (compare only after attempting):

- [Client] ──presigned multipart──▶ [Object Storage (regional)]

- [Client] → [Edge/CDN/WAF] → [Gateway] → [API ×N stateless]

- ├─ [Metadata DB: shard by user_id; regional for EU]

- ├─ [Cache: photo/feed/permission metadata]

- └─ [Queue] → [scan/resize workers] → derivatives

- [Feed] hybrid fan-out (push normal, pull celebrity, active-only) → feed store

- [Reads] CDN versioned URLs + origin shield; private photos → authZ + short-lived signed GET

- [Security] ownership/grant checks on every read; share links = expiring capability tokens

- [DR] warm standby in-region + isolated immutable backups + PITR + drills

- [Observe] upload success rate, feed p99, CDN hit rate, derivative lag, authZ denial spikes

Defended trade-offs to look for: presigned vs proxied upload (bandwidth); eventual feed vs strong upload commit; hybrid vs pure fan-out (skew); home-region vs global active-active (residency + conflicts); CDN versioned URLs vs purge workflows; single primary + replicas vs early sharding (metadata is small).

Score yourself with E1. Any competency you could not produce independently points to a chapter in E3.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Skew ratio | max/median load; reveals hotspots |
| Fencing token | monotonic token that invalidates stale lock holders |
| CAS | compare-and-swap / conditional update |
| Session guarantees | read-your-writes, monotonic reads/writes |
| CRDT | conflict-free replicated data type |
| Bounded staleness | guaranteed maximum lag |
| Bloom filter | probabilistic set; no false negatives |
| Resequencing | buffering to restore order |
| Home region | user's authoritative region |
| Pilot light / warm standby | DR levels between backup and active-active |
| Watermark | event-time progress marker for late data |
| Unit economics | cost per request/user/GB |
| Exactly-once effect | idempotency, not exactly-once delivery |

# Mental Model

- Requirements → numbers → shape (skew? stream? multi-step? cost?)

- → select the MINIMUM pattern set that satisfies them

- → name what each costs and what fails without it

- → state what would force a change at 10×

Selection, not collection.

# Trade-Offs (Advanced Summary)

| Decision | Choose A when | Choose B when |
| --- | --- | --- |
| Lock vs single-writer | rare coarse coordination | per-entity high throughput |
| Strong vs eventual | money/permissions | feeds/counts/search |
| Global vs per-key order | truly global invariant | per-entity semantics |
| Exact dedup vs Bloom+exact | small key space | huge key space |
| Hash vs range partition | uniform key lookups | range scans/archival |
| Active-passive vs active-active | cost/simplicity | latency mandate + conflict story |
| Backup vs warm standby | hours RTO acceptable | minutes RTO required |
| Sync vs async | user needs the answer | work is slow/bursty |

# Common Mistakes at This Level

- Collecting patterns instead of selecting.

- Multi-region without a conflict or residency story.

- Distributed locks on the hot path without fencing.

- Exactly-once claims without idempotency.

- Global ordering "to be safe."

- Dedup windows shorter than retry windows.

- Ignoring egress and observability cost.

- No unit economics in trade-off discussion.

- Interview: skipping estimation and jumping to boxes.

- Interview: silence, no narration, ignoring hints.

- Interview: restarting when requirements change.

- Treating the capstone as reading rather than doing.

# Active Learning Checks

Think. Why is "we use exactly-once delivery" usually the wrong claim? (Duplicates are normal; you need idempotent effects.) Predict. 1B dedup keys: exact set vs Bloom at 1% FP? (~100+ GB vs ~1.25 GB.) Find the failure. Lease expires while the holder is paused; it resumes and writes. (Fencing token rejects the stale write.) Find the bottleneck. 1M events/s ingestion; the query store melts. (Aggregate in-stream; write raw to cheap storage; don't index everything.) Compare. Home-region vs active-active for EU residency. (Home-region satisfies placement with far less conflict complexity.) Design this. Payments timeout after capture. (Unknown → reconcile by idempotency key; never re-charge fresh.)

# Practice Questions

- State the four shape questions and what each selects.

- Give three hotspot mitigations and their costs.

- Derive fan-out write volume for 5M posts/day at 200 followers.

- When is eventual consistency unacceptable? Three examples.

- Why prefer CAS over a distributed lock?

- Token bucket: capacity 200, refill 20/s — sustained and burst?

- Design an idempotency record and its conflict rules.

- Why does global ordering limit throughput?

- Bloom filter: which error is impossible?

- Choose a partition strategy for time-series IoT data and justify.

- Multi-region: what must exist before active-active?

- Which DR level meets RTO 5 minutes?

- Classify consistency for six data types.

- Name three cost levers and their trade-offs.

- Run the 45-minute interview timeline from memory.

# Interview Questions (Meta-Level)

- "Walk me through how you approach a design problem." (The framework, time-boxed.)

- "Defend your choice of X over Y." (Numbers, cost, failure modes.)

- "What changes at 10×?" (Name the first bottleneck and the metric that reveals it.)

- "What would you remove from this design?" (Justify minimalism.)

- "Now require strong consistency." (Adapt incrementally, state the cost.)

- "Where does this design cost the most?" (Unit economics.)

- "What breaks first, and what does the user see?" (Degradation, honesty.)

- "What did you deliberately not build?" (Scope control, maturity.)

# Self-Check

Can you run the 45-minute structure without notes? Can you defend five trade-offs with numbers on any system from Chapters 16–17? Can you complete the capstone's fourteen deliverables independently? Can you name, for each advanced pattern, the question that selects it and the question that rejects it?

If yes — you are interview practice ready. If not, the revision map tells you exactly where to go.

# DSA/Backend/Coding Connection

| Concept | Pattern |
| --- | --- |
| Hashing / consistent hashing | partitioning, cache rings |
| CAS / atomic ops | claim, inventory, lock-free correctness |
| Probabilistic structures | Bloom filters for dedup |
| Heaps / top-K | trending, autocomplete, merge |
| Sliding windows / watermarks | rate limits, stream aggregation |
| State machines | payments, orders, sagas |
| Idempotent functions | exactly-once effect |
| Version vectors / CRDTs | conflict resolution |
| Graph of dependencies | failure blast radius |
| Cost complexity | unit economics of design |

# Course Close

The goal set in Chapter 1 was:

You can independently design, explain, critique, and improve a backend system.

Not "you know Redis and Kafka." You now know what problem each component solves, where it belongs, how it scales, what fails, and what it costs — and you have practiced that reasoning on ten systems plus a capstone.

Keep it sharp with one timed mock per week, scored against the fourteen competencies.

Next: the four appendices — the design checklist, the capacity formula sheet, the glossary, and the pattern catalog — as the reference material that accompanies this book.

End of Chapter 18.

# Appendices

Reference material for the book System Design from Absolute Beginner to Interview Ready. These four appendices complete the course. They are designed to be printed, kept beside you during design work, and used under interview time pressure.

# Appendix A — The System Design Checklist

## A1. How to Use This

In an interview: run the checklist top to bottom, aloud, time-boxed (see A10). Do not skip steps 1–4.

In real design work: run it as a review document. Every step must produce an artifact (a number, a list, a diagram, a decision). If a step produces nothing, the design has a hole.

In practice: design first from a blank page, then audit against this checklist. The gaps you find are your revision list.

## A2. The Full Checklist

### Step 1 — Clarify the problem

- [ ] What is the system for, in one sentence?

- [ ] Who uses it (humans, apps, other services, partners)?

- [ ] What is explicitly out of scope?

- [ ] What are the 2–3 core user journeys?

Artifact: a scope statement and an out-of-scope list.

### Step 2 — Functional requirements

- [ ] List the verbs the system must support (create, read, update, delete, search, notify…).

- [ ] Mark which are core vs. nice-to-have.

Artifact: 5–10 bullet FRs.

### Step 3 — Non-functional requirements

- [ ] Scale (users, requests, data).

- [ ] Latency target (p95/p99, not "fast").

- [ ] Availability target (99.9%? 99.99%?).

- [ ] Durability (may committed data ever be lost?).

- [ ] Consistency per data type (strong vs. eventual).

- [ ] Security/privacy/residency constraints.

- [ ] Cost constraints.

Artifact: an NFR table with numbers.

### Step 4 — Capacity estimation

- [ ] DAU from MAU (state the assumption).

- [ ] Requests/day → average RPS → peak RPS (state peak factor).

- [ ] Read/write ratio.

- [ ] Storage per record → per day → per year → retention steady state.

- [ ] Bandwidth: ingress and egress; peak.

- [ ] Any write amplification (fan-out, indexes, replicas).

Artifact: a numbers block (Appendix B formulas).

### Step 5 — API design

- [ ] Endpoints for each core verb.

- [ ] Request/response shapes; pagination for lists.

- [ ] Status codes and a consistent error format.

- [ ] AuthN method; authZ rule per endpoint.

- [ ] Idempotency for retryable writes.

- [ ] Rate limits and quotas.

- [ ] Sync vs. async (202 + status endpoint) for slow work.

Artifact: an endpoint table.

### Step 6 — Data model

- [ ] Entities and relationships.

- [ ] Primary keys; uniqueness constraints.

- [ ] Access patterns first, then indexes.

- [ ] Storage choice justified (relational / KV / document / object / search / time-series).

- [ ] What must be transactional together (keep it in one store).

- [ ] Retention, deletion, archival.

Artifact: schema sketch + access-pattern list + storage decision.

### Step 7 — High-level architecture

- [ ] Draw the boxes.

- [ ] Every box cites the requirement that forces it.

- [ ] Mark stateful vs. stateless components.

- [ ] Mark the source of truth for each datum.

Artifact: a diagram you can defend line by line.

### Step 8 — Request flows

- [ ] Trace one core write end to end.

- [ ] Trace one core read end to end.

- [ ] Mark timeouts, retries, and failure branches on each hop.

Artifact: two numbered flows.

### Step 9 — Deep dive

- [ ] Pick the hardest part (the interviewer usually chooses).

- [ ] Explore it rigorously: algorithm, data structure, concurrency, failure.

Artifact: one component explained in depth.

### Step 10 — Bottlenecks and scaling

- [ ] What breaks first at 10×? At 100×?

- [ ] What metric reveals it?

- [ ] What is the fix, in order (optimize → cache → replicas → partition)?

- [ ] What is the dominant cost (RPS, storage, egress, compute)?

Artifact: a bottleneck ladder with triggers.

### Step 11 — Failure handling

- [ ] List single points of failure (including hidden ones: certs, DNS, region, credentials, one person).

- [ ] For each critical dependency: detect / mitigate / recover / degrade.

- [ ] Timeouts, retries (bounded, jittered, idempotent), circuit breakers, bulkheads.

- [ ] Load shedding and graceful degradation plan.

- [ ] Backups, PITR, restore drills; RPO/RTO.

Artifact: a failure table.

### Step 12 — Security

- [ ] AuthN at the edge; authZ per object in the owning service.

- [ ] Input validation (allowlists); mass-assignment-safe binding.

- [ ] Response allowlists (no over-exposure).

- [ ] Secrets in a vault; never in code/logs/URLs.

- [ ] Encryption in transit and at rest; sensitive fields.

- [ ] Rate limits and abuse defenses.

- [ ] Audit logging (and what must never be logged).

Artifact: a control per trust boundary.

### Step 13 — Observability

- [ ] SLIs and SLOs for the core journeys.

- [ ] Golden signals per service (latency, traffic, errors, saturation).

- [ ] Logs (structured, redacted), metrics, traces with correlation IDs across queues.

- [ ] Alerts on symptoms; runbooks.

- [ ] One business canary (orders/min, uploads/min, redirects/min).

Artifact: an SLO + alert list.

### Step 14 — Trade-offs

- [ ] For each major decision: alternative named, why rejected, what it costs.

- [ ] What you deliberately did not build.

- [ ] What would force a change later.

Artifact: 5+ defended decisions.

### Step 15 — Summarize

- [ ] Restate the design in 60 seconds.

- [ ] Name the top 2 risks and the next evolution step.

## A3. The Four Shape Questions (Ask Before Drawing)

| Question | If yes → |
| --- | --- |
| Is load skewed? | hybrid fan-out, bucketing, hot-key caching, tenant isolation |
| Is it a stream, not transactions? | separate ingest → log → specialized stores |
| Does one action span multiple owners? | saga + semantic locks + durable state + compensations |
| Is the dominant cost not RPS? | attack egress/compute/storage directly (CDN, encoding, tiering) |

## A4. Failure-First Mini Checklist

For every box, ask:

- What happens if it is down?

- What happens if it is slow (worse than down)?

- What happens if it is partitioned from some peers but not others?

- What happens if the response is lost after the work succeeded?

- What happens if the message/request is delivered twice?

- What does the user see in each case?

If you cannot answer #4 and #5, you need idempotency. If you cannot answer #2, you need timeouts and bulkheads.

## A5. Security Quick Checklist

- [ ] Identity derived server-side, never from client-supplied fields.

- [ ] Ownership/grant check on every object read and write (IDOR).

- [ ] Passwords: slow salted KDF; never fast hashes.

- [ ] Tokens short-lived; refresh rotating; logout revokes server-side.

- [ ] Parameterized queries; allowlist identifiers.

- [ ] Output encoding for user content (XSS); SameSite + CSRF tokens for cookie auth.

- [ ] No arbitrary server-side URL fetch without SSRF controls.

- [ ] Backups private, encrypted, isolated; access reviewed.

- [ ] No secrets/tokens/PII in logs.

## A6. Observability Quick Checklist

- [ ] Can I trace one user action across every service and queue?

- [ ] Do I have p95/p99, not just averages?

- [ ] Do I alert on user-visible symptoms, not every cause?

- [ ] Is there a runbook for each page?

- [ ] Can I answer "where is order 123 stuck?" in minutes?

## A7. Trade-Off Prompts

Use these to generate the trade-off section on any problem:

- SQL vs. NoSQL — by access pattern, not fashion.

- Cache vs. direct read — freshness vs. load.

- Strong vs. eventual consistency — correctness vs. availability/latency.

- Sync vs. async — immediacy vs. resilience.

- Push vs. pull fan-out — write cost vs. read cost.

- Monolith vs. services — simplicity vs. independence.

- Single region vs. multi-region — cost/complexity vs. latency/resilience.

- Precompute vs. on-demand — storage/compute vs. freshness.

- Strong security vs. usability — friction vs. risk.

- Simplicity vs. headroom — cost now vs. cost later.

## A8. Red Flags (Stop and Fix)

| Red flag | Fix |
| --- | --- |
| No numbers anywhere | estimate before continuing |
| A box with no stated purpose | delete it or justify it |
| "Exactly-once delivery" | replace with at-least-once + idempotency |
| Distributed lock on the hot path | single-writer / CAS / unique constraint |
| Shared database across services | database per service |
| Global ordering "to be safe" | per-entity ordering |
| AuthN only, no object authZ | add ownership checks |
| Retries at every layer | one layer + budget + jitter |
| No failure discussion | run A4 |
| No cost discussion | name the dominant cost |

## A9. The One-Page Card

- 1. What is it? Who uses it? What is out of scope?

- 2. What must it do? How well (numbers)?

- 3. How much traffic, data, bandwidth? Read:write?

- 4. What shape: skew / stream / multi-step / cost?

- 5. APIs + data model from access patterns.

- 6. Simplest architecture that meets it. Every box justified.

- 7. Trace a write and a read, including failures.

- 8. Deep dive one hard part.

- 9. What breaks at 10x? What metric tells me? What do I add?

- 10. What fails? What does the user see? How do we recover?

- 11. Who may do what to which object? Where are secrets?

- 12. How do I know it is healthy? What is the SLO?

- 13. What did I choose against, and why? What did I not build?

## A10. Interview Time-Box (45 Minutes)

| Minutes | Steps |
| --- | --- |
| 0–5 | Clarify, scope |
| 5–10 | FR, NFR, assumptions |
| 10–15 | Estimation |
| 15–20 | API + data model |
| 20–30 | Architecture + one traced flow |
| 30–40 | Deep dive + bottlenecks + scaling |
| 40–45 | Failures, security, observability, trade-offs, summary |

For 60 minutes, extend the deep dive and scaling sections; never extend by skipping the first 15 minutes.

# Appendix B — Capacity Estimation Formula Sheet

## B1. Constants

- 1 minute          = 60 s

- 1 hour            = 3,600 s

- 1 day             = 86,400 s        (~100,000 s for mental math)

- 1 month (30 days) = 2,592,000 s

- 1 year            = 31,536,000 s    (~31.5 M s)

- 1 day             = 1,440 minutes

## B2. Data Units

- 1 byte = 8 bits

- 1 KB = 1,000 B      (decimal; use for estimation)

- 1 MB = 1,000 KB

- 1 GB = 1,000 MB

- 1 TB = 1,000 GB

- 1 PB = 1,000 TB

- 1 KiB = 1,024 B     (binary; use only when precision matters)

- 1 Mbps = 125 KB/s

- 1 Gbps = 125 MB/s

Rule: stay in one system per calculation and say which you used.

## B3. Traffic

- DAU              = MAU × activity_ratio            (state the ratio, e.g. 40%)

- Requests/day     = DAU × requests_per_user_per_day

- Average RPS      = Requests/day ÷ 86,400

- Peak RPS         = Average RPS × peak_factor       (2x–5x typical; 10x+ for events)

- Read RPS         = Total RPS × read_fraction

- Write RPS        = Total RPS × write_fraction

Peak factor guidance: steady internal tool 2×; consumer app 3–5×; business-hours app 5–10×; flash sale/ticket release 10×+.

## B4. Concurrency (Little's Law)

Concurrency = Arrival rate × Latency

Uses:

- Threads needed        = RPS × avg_request_seconds

- DB connections needed = DB_QPS × avg_query_seconds

- Workers needed        = jobs_per_second × seconds_per_job

Example: 100 rps × 5 s (slow dependency) = 500 concurrent → a 200-thread pool collapses.

## B5. Storage

- Row size          = sum of field sizes (state assumptions)

- Storage/day       = new_records_per_day × row_size

- Storage/year      = Storage/day × 365

- Steady state      = Storage/day × retention_days     (for expiring data)

- Total footprint   = raw × index_overhead × replication_factor

- (index overhead ~1.1–1.5; replication = number of copies)

- Backups           = separate; full + incremental chain, kept off-domain

## B6. Bandwidth

- Ingress/day  = writes/day × avg_request_payload

- Egress/day   = reads/day  × avg_response_payload

- Average MB/s = total_MB_per_day ÷ 86,400

- Peak MB/s    = average × peak_factor

- Origin egress = total_egress × (1 − CDN_hit_rate)

Media:

- Bytes per stream = bitrate_bps × duration_seconds ÷ 8

- Total egress     = viewers × bytes_per_stream

Example: 3 Mbps × 1,800 s ÷ 8 = 675 MB per 30-minute view.

## B7. Fan-Out and Amplification

- Feed writes/day   = posts/day × average_followers

- Deliveries/day    = events/day × recipients × channels

- DB queries/sec    = API_RPS × queries_per_request

- Retry amplification = attempts ^ layers        (3^3 = 27)

## B8. Caching

- DB load = total_reads × (1 − hit_rate)

- Cache memory ≈ keys × (value_size + per_key_overhead) × 1.2

- Miss storm size ≈ concurrent_requests_for_same_key_at_expiry

Example: 10,000 rps at 95% hit → 500 rps to the database (20× reduction).

## B9. Queues and Workers

- Workers needed = arrival_rate × service_time

- Lag growth/s   = arrival_rate − service_rate

- Drain time     = backlog ÷ (service_rate − arrival_rate)

- Dedup window   > max_redelivery_window

## B10. Availability

Downtime = (1 − availability) × period

| Availability | Per year | Per month (30d) | Per day |
| --- | --- | --- | --- |
| 99% | 3.65 days | 7.2 hours | 14.4 min |
| 99.9% | 8.76 hours | 43.2 min | 1.44 min |
| 99.99% | 52.6 min | 4.32 min | 8.64 s |
| 99.999% | 5.26 min | 25.9 s | 0.86 s |

Composition:

- Series (all must work):  A_total = A1 × A2 × A3

- Parallel (any suffices): A_total = 1 − (1 − A)^n     [independent failures only]

Two independent 99% components in parallel → 99.99%. In series → 98.01%.

## B11. Latency Reference Numbers

| Operation | Order of magnitude |
| --- | --- |
| L1 cache reference | ~1 ns |
| RAM reference | ~100 ns |
| NVMe SSD random read | ~10–100 µs |
| HDD seek | ~10 ms |
| Same-datacenter RTT | ~0.5 ms |
| Cross-AZ (same region) | ~1–2 ms |
| Cross-continent RTT | ~100–250 ms |
| Redis GET (same DC) | ~0.2–1 ms |
| Indexed DB query | ~1–10 ms |
| TLS 1.3 handshake | 1 RTT |
| TCP handshake | 1 RTT |

Cold HTTPS request ≈ 3 RTTs before first byte. At 250 ms RTT that is ~750 ms; at 20 ms, ~60 ms. This is why CDNs exist.

## B12. Tail Latency Under Fan-Out

P(all k hops fast) = p^k

Each hop 99% under 100 ms → 5 hops: 0.99⁵ ≈ 95.1% (≈4.9% slow); 10 hops ≈ 90.4%.

## B13. Key Spaces and Probabilistic Structures

- base62^n keys:  62^7 ≈ 3.5 × 10^12

- Collision probability per random insert ≈ existing_keys ÷ key_space

- Bloom filter bits ≈ 9.6 × n  for 1% false-positive rate (~10 bits/key)

- 1B keys ≈ 1.25 GB (Bloom) vs 100+ GB (exact set)

## B14. Network Limits

- NAT ports per IP per destination ≈ 64,000

- Ports in use ≈ new_connections_per_second × TIME_WAIT_seconds

Example: 2,500 new conn/s × 60 s = 150,000 > 64,000 → exhaustion. Fix with pooling.

## B15. Cost / Unit Economics

- Cost per 1,000 requests = (compute + storage + egress + observability) ÷ (requests ÷ 1,000)

- Cost per DAU per month  = monthly_total ÷ DAU

- Cost per GB delivered   = egress_spend ÷ GB_delivered

Cache hit rate, compression, and tiering are financial levers, not just performance levers.

## B16. Worked Example (Photo Platform)

- Given: 50M MAU; assume 40% DAU; 30 requests/user/day; 90% reads; peak 5x

- DAU              = 50M × 0.40 = 20M

- Requests/day     = 20M × 30 = 600M

- Average RPS      = 600M ÷ 86,400 ≈ 6,944

- Peak RPS         ≈ 34,700

- Read RPS (avg)   ≈ 6,250 ; Write RPS (avg) ≈ 694

- Uploads/day      = 2% of DAU = 400,000

- Raw storage/day  = 400,000 × 3 MB = 1.2 TB

- With derivatives ≈ 3 TB/day → ~1.1 PB/year  (lifecycle tiers required)

- Metadata/day     = 400,000 × 1 KB = 400 MB → ~146 GB/year (small)

- Media egress/day = 20 TB

- Origin egress    = 20 TB × (1 − 0.90) = 2 TB/day

- Feed reads/day   = 20M × 5 = 100M → ~1,157/s avg, ~5,800/s peak

- Fan-out writes   = posts/day × avg_followers (state assumptions; use hybrid for skew)

## B17. Common Estimation Mistakes

- Using registered users instead of active users.

- Assuming uniform traffic (no peak factor).

- Counting requests but not bytes.

- Ignoring write amplification (fan-out, indexes, replicas).

- Forgetting retention (steady state ≠ yearly growth).

- False precision ("37.42 servers").

- Not stating assumptions.

- Ignoring queries-per-request when sizing the database.

- Sizing threads/connections without Little's Law.

- Ignoring egress cost in media systems.

# Appendix C — Glossary

Terms across Chapters 1–18. Chapter references in the last column.

## A

| Term | Definition | Ch |
| --- | --- | --- |
| ACID | Atomicity, Consistency, Isolation, Durability — transaction guarantees | 5 |
| Active-active | All instances/regions serve traffic simultaneously | 11, 18 |
| Active-passive | One serves; standby waits to take over | 11, 18 |
| Adaptive bitrate (ABR) | Player switches video quality per segment based on bandwidth | 17 |
| Admission control | Deciding at the door whether to accept work | 11 |
| Allowlist | Permit only enumerated values/fields/destinations | 14 |
| Anycast | Same IP announced from many sites; routing picks the nearest | 12 |
| API | Contract defining how components communicate | 1, 4 |
| API gateway | API-aware front door: identity, quotas, routing, contracts | 12 |
| At-least-once | Delivery may duplicate but not lose; needs idempotency | 9 |
| At-most-once | Delivery may lose but not duplicate | 9 |
| Audit log | Tamper-evident record of who did what, when, from where | 14 |
| AuthN | Authentication — verifying who you are | 14 |
| AuthZ | Authorization — verifying what you may do to which object | 14 |
| Availability | Fraction of time the system is usable | 3, 11 |
| Autoscaling | Adding/removing instances automatically based on load | 8 |

## B

| Term | Definition | Ch |
| --- | --- | --- |
| Backoff | Increasing delay between retries (usually exponential + jitter) | 9, 11 |
| Backpressure | Signaling producers to slow down when consumers lag | 9, 11 |
| Base62 | 0-9a-zA-Z alphabet used for compact short codes | 16 |
| BFF | Backend-for-Frontend; per-client-type composition layer | 12, 13 |
| Blast radius | How much of the system one failure can affect | 11 |
| Bloom filter | Probabilistic set; no false negatives, some false positives | 18 |
| Blue-green | Two environments; switch traffic to the new one | 15 |
| Bounded staleness | Guaranteed maximum replication/read lag | 18 |
| Bulkhead | Isolated resource pool per dependency to contain failure | 11 |
| Burn-after-read | Content deleted on first read | 16 |

## C

| Term | Definition | Ch |
| --- | --- | --- |
| Cache-aside | App checks cache; on miss reads DB and populates cache | 7 |
| Cache key | Identifier determining what counts as the same cached object | 7, 12 |
| Canary | Release to a small traffic slice before full rollout | 15 |
| CAP | During a partition, choose consistency or availability | 10 |
| Capacity | Maximum load sustainable while meeting requirements | 3 |
| CAS | Compare-and-swap; atomic conditional update | 17, 18 |
| CDC | Change data capture; stream of database changes | 13, 17 |
| CDN | Globally distributed cache serving content near users | 7, 12 |
| Cell architecture | Independent user partitions limiting blast radius | 11, 18 |
| Choreography | Async flow via mutual event reactions, no coordinator | 13 |
| Circuit breaker | Fail fast instead of calling a known-failing dependency | 11 |
| Client | The party that sends a request | 1 |
| Clock skew | Divergence between machine clocks; unsafe for ordering | 10 |
| Cold start | Latency before a new instance is ready to serve | 8 |
| Compensation | Semantic undo of a completed saga step | 13 |
| Concurrency | Number of operations in flight (rate × latency) | 11, App B |
| Connection pooling | Reusing bounded DB connections | 6 |
| Consistency | What readers see relative to writes across replicas | 10 |
| Consistent hashing | Mapping that minimizes reshuffling when nodes change | 6, 18 |
| Consumer | Component that reads and processes messages | 9 |
| Correlation ID | Identifier linking logs/traces across services and queues | 13, 15 |
| CQRS | Separate write model from read model | 5, 13 |
| CRDT | Conflict-free replicated data type; merges without coordination | 18 |
| Credential stuffing | Reusing breached credentials across sites | 14 |
| CSRF | Forged request riding auto-sent cookies | 14 |
| Cursor pagination | Opaque pointer to the next page; stable for large sets | 4 |

## D

| Term | Definition | Ch |
| --- | --- | --- |
| DAU / MAU | Daily / monthly active users | 3 |
| Dead-letter queue | Quarantine for messages that repeatedly fail | 9 |
| Deadline propagation | Passing the remaining time budget down the call chain | 10, 11 |
| Deduplication | Detecting and suppressing repeated messages/data | 9, 18 |
| Denormalization | Duplicating data to speed reads; costs update complexity | 5 |
| Dependency tiering | Classifying dependencies critical / degradable / optional | 11 |
| Distributed lock | Cross-node mutual exclusion; needs fencing to be safe | 10, 18 |
| Distributed monolith | Services that still deploy/fail/scale together | 13 |
| DLQ | See dead-letter queue | 9 |
| DNS | Maps names to addresses; cached, coarse traffic steering | 2, 12 |
| Durability | Committed data survives failures | 3, 5 |

## E–F

| Term | Definition | Ch |
| --- | --- | --- |
| Edge | Components between the internet and your applications | 12 |
| Egress | Outbound data transfer; often the dominant cost | 12, 17 |
| Envelope encryption | Data key encrypted by a master key in a KMS | 14 |
| Event | Message stating something happened | 9 |
| Eventual consistency | Replicas converge if writes stop | 10 |
| Eviction | Removing cache entries to reclaim memory (LRU/LFU/TTL) | 7 |
| Exactly-once effect | Achieved via idempotency, not delivery guarantees | 9, 18 |
| Expand–contract | Add new alongside old → migrate → retire old | 13, 14 |
| Failover | Switching work from a failed component to a healthy one | 11 |
| Fan-out | One action producing many downstream operations | 9, 17 |
| Fault tolerance | Continuing to operate despite component failure | 11 |
| Fencing token | Monotonic token rejecting stale lock holders' writes | 10, 18 |
| Foreign key | Column referencing a row in another table | 5 |
| Four alones | Deploy / own-data / fail / scale alone — service test | 13 |

## G–I

| Term | Definition | Ch |
| --- | --- | --- |
| Geohash | Hierarchical string encoding of coordinates | 17 |
| Golden signals | Latency, traffic, errors, saturation | 15 |
| Graceful degradation | Core keeps working; optional features reduced | 11 |
| Health check | Liveness (alive?) / readiness (can serve?) probe | 8, 11 |
| Hit rate | Fraction of cache requests served from cache | 7 |
| Horizontal scaling | Adding more machines | 8 |
| Hot key / partition | One key or shard receiving disproportionate load | 7, 18 |
| Idempotency | Repeating an operation has the same effect as once | 4, 9 |
| Idempotency key | Client-supplied key enabling safe retries | 4, 18 |
| IDOR | Missing object-level authorization; the top API bug | 14 |
| Index (DB) | Structure accelerating lookups; costs writes and space | 5, 6 |
| Inverted index | Term → document list; the core search structure | 17 |
| Isolation gap | Saga intermediate states are visible to others | 13 |

## J–L

| Term | Definition | Ch |
| --- | --- | --- |
| Jitter | Randomness added to retry delays to avoid synchronization | 9, 11 |
| JWT | Signed, self-contained token; payload is readable, not secret | 14 |
| KDF | Key derivation function; slow salted password hashing | 14 |
| KMS | Managed key service for encryption keys | 14 |
| Latency | Time to complete an operation | 3 |
| Leader election | Choosing one node to coordinate | 10 |
| Lease | Lock with expiry; renew to retain ownership | 10 |
| Leaky bucket | Rate limiter producing perfectly smooth output | 11, 18 |
| Least privilege | Grant only the minimum access required | 13, 14 |
| Liveness | Probe indicating the process is alive | 8 |
| Load balancer | Distributes traffic across healthy instances (L4/L7) | 8, 12 |
| Load shedding | Deliberately rejecting work under overload | 11 |

## M–O

| Term | Definition | Ch |
| --- | --- | --- |
| Manifest | Video playlist listing renditions and segments | 17 |
| Mass assignment | Binding forbidden fields from client input | 4, 14 |
| Message broker | System storing and delivering messages | 9 |
| Microservice | Independently deployable service owning its data | 13 |
| Modular monolith | One deploy with enforced internal module boundaries | 13 |
| Monotonic reads | Never observing older data after newer data | 10 |
| mTLS | Mutual TLS; both sides present certificates | 12, 14 |
| Multipart upload | Splitting a large upload into resumable parts | 16 |
| N+1 query | One query plus one per row; a common bottleneck | 6 |
| NAT | Address translation enabling private egress | 12 |
| Negative caching | Caching the absence of data | 7 |
| NFR | Non-functional requirement: how well, not what | 3 |
| Orchestration | Central coordinator driving saga steps | 13 |
| Outbox | Writing state and event atomically, then relaying | 9, 13 |

## P–R

| Term | Definition | Ch |
| --- | --- | --- |
| PACELC | Partition: A or C; else: latency or consistency | 10 |
| Partitioning | Splitting data into pieces (hash/range/tenant/geo) | 6, 18 |
| Peak factor | Multiplier from average to peak load | 3 |
| Percentile (p95/p99) | Latency below which 95%/99% of requests fall | 3 |
| PITR | Point-in-time recovery by replaying logs | 11 |
| Poison message | Message that repeatedly fails processing | 9 |
| Presigned URL | Time-limited, scoped storage access | 16 |
| Primary / replica | Writer node / copied read node | 6 |
| Producer | Component that sends messages | 9 |
| Pub/Sub | One message delivered to many subscribers | 9 |
| Quorum | Minimum nodes required for a read/write decision | 10 |
| Rate limiting | Capping request frequency to protect capacity | 11, 18 |
| Read-your-writes | A user always sees their own recent write | 6, 10 |
| Readiness | Probe indicating the instance can serve traffic | 8 |
| Reconciliation | Background job resolving unknown/inconsistent outcomes | 13, 18 |
| RED | Requests, Errors, Duration — service metrics method | 15 |
| Replication lag | Delay before a replica reflects a write | 6 |
| Resharding | Moving data to a new shard layout | 6 |
| Retry budget | Cap on retries as a fraction of total requests | 11 |
| Reverse proxy | Front server acting on behalf of backends | 8, 12 |
| RPO / RTO | Max acceptable data loss / downtime | 11 |
| RPS / QPS | Requests / queries per second | 3 |

## S

| Term | Definition | Ch |
| --- | --- | --- |
| Saga | Sequence of local transactions with compensations | 13 |
| Salt / pepper | Per-user random / server-side secret added to password hashing | 14 |
| Scalability | Ability to handle growth by adding resources | 3 |
| Semantic lock | Status flag marking a non-final state (PENDING/RESERVED) | 13 |
| Service discovery | Finding healthy addresses of other services | 10 |
| Service mesh | Sidecar proxies enforcing east–west policy | 12 |
| Session fixation | Attacker pre-sets a session ID; fixed by rotating on login | 14 |
| Shard key | Field determining which shard holds a row | 6 |
| Skew | Uneven load distribution; max/median ratio | 17, 18 |
| SLI / SLO / SLA | Indicator / objective / agreement | 15 |
| SPOF | Single point of failure | 11 |
| SSRF | Server fetches an attacker-chosen URL | 14 |
| Stampede | Many simultaneous cache misses hitting the database | 7 |
| Stateless | No required local state between requests | 8 |
| Sticky session | Routing a user to the same server; a workaround | 8 |
| Strangler fig | Incremental extraction of a monolith behind routing | 13 |

## T–Z

| Term | Definition | Ch |
| --- | --- | --- |
| Throughput | Work completed per unit time | 3 |
| Timeout | Maximum wait for a dependency | 10, 11 |
| Token bucket | Rate limiter allowing bursts up to capacity | 11, 18 |
| Tombstone | Marker for deleted data pending compaction | 5 |
| Trace / span | End-to-end request record / one operation within it | 15 |
| Trade-off | Giving up one benefit to gain another | 1 |
| Trie | Prefix tree used for autocomplete | 17 |
| TTL | Time to live; expiry for cached or stored data | 7 |
| Two-phase commit | Distributed atomic commit; blocking and complex | 10, 13 |
| USE | Utilization, Saturation, Errors — resource method | 15 |
| Vertical scaling | Making one machine bigger | 8 |
| VPC / subnet | Isolated cloud network / its address ranges | 12 |
| WAF | Web application firewall; HTTP attack-pattern filter | 12 |
| WAL | Write-ahead log enabling durability and PITR | 5, 11 |
| Watermark | Event-time progress marker handling late data | 18 |
| Webhook | Server-to-client callback; needs signatures and retries | 4, 9 |
| WebSocket | Persistent bidirectional connection | 16 |
| Write amplification | Extra writes caused by indexes, replicas, fan-out | 6, 18 |
| XSS | Attacker script executing in your origin | 14 |
| Zero trust | Authenticate and authorize every hop, including internal | 14 |
| Zipf | Distribution where few items receive most traffic | 16, 17 |

# Appendix D — Common Architecture Patterns

Each pattern: the problem it solves, its shape, when to use it, when not to, and what it introduces.

## D1. Foundational

### Client–Server

Problem: one program must serve many users.

[Client] -> [Server] -> [Database]

Use: always the starting point. Not: nothing simpler exists. Introduces: network failure, a shared data bottleneck. (Ch 1–2)

### Layered / Three-Tier

Problem: mixing presentation, logic, and storage becomes unmaintainable.

[Presentation] -> [Application] -> [Data]

Use: nearly all business systems. Not: ultra-low-latency paths where layers add hops. Introduces: mapping overhead between layers. (Ch 5, 13)

### Load-Balanced Stateless Tier

Problem: one app server is a capacity limit and a SPOF.

[Clients] -> [LB] -> [App x N] -> [Shared session/cache] -> [DB]

Use: any system needing horizontal scale or availability. Not: single-instance internal tools. Introduces: state externalization, LB as a new critical component, downstream connection pressure. (Ch 8)

## D2. Data Patterns

### Cache-Aside

Problem: repeated expensive reads.

- App -> Cache (hit -> return)

- miss -> DB -> populate cache -> return

Use: read-heavy, tolerable staleness. Not: strongly consistent or rarely-read data. Introduces: invalidation, staleness, stampede, hot keys. (Ch 7)

### Read/Write Split with Replicas

Problem: reads overwhelm the primary.

writes -> Primary --replication--> Replicas <- reads

Use: read-heavy with acceptable lag. Not: write-bound systems. Introduces: replication lag, read-your-writes handling, failover complexity. (Ch 6)

### Sharded Data Tier

Problem: one node cannot hold the data or write rate.

Router -> Shard A | Shard B | Shard C

Use: after optimization, caching, and replicas are exhausted. Not: early. Introduces: shard-key choice, cross-shard queries/transactions, resharding. (Ch 6)

### Bucketed Counters

Problem: one hot counter row/key saturates a node.

write -> random bucket of N ; read -> sum N buckets

Use: likes, views, votes, inventory under skew. Not: low-traffic counters. Introduces: read aggregation, bucket tuning. (Ch 7, 17, 18)

### Object Storage + Metadata DB

Problem: large files bloat the database.

bytes -> Object storage ; metadata -> DB (storage_key)

Use: photos, video, documents, backups. Not: tiny values needing transactions. Introduces: two-system consistency (upload succeeded, metadata failed). (Ch 5, 16)

## D3. Asynchronous Patterns

### Work Queue + Workers

Problem: slow or bursty work blocks the request path.

API -> Queue -> Workers -> DB/external

Use: email, thumbnails, reports, indexing. Not: when the user needs the result now. Introduces: duplicates, retries, DLQ, lag, status tracking. (Ch 9)

### Publish/Subscribe (Event-Driven)

Problem: many services must react to one fact.

Producer -> Topic -> Consumer A | B | C

Use: growing consumer set, decoupling. Not: request-response semantics. Introduces: eventual consistency, schema evolution, ordering, debugging difficulty. (Ch 9, 13)

### Transactional Outbox

Problem: state commits but the event is lost (or vice versa).

TX { write state ; write outbox } -> relay -> broker

Use: any service publishing events about its own state. Not: non-transactional stores. Introduces: relay component, duplicate publishes, table cleanup. (Ch 9, 13)

### Saga (Orchestrated)

Problem: a business action spans services with no shared transaction.

Orchestrator: T1 -> T2 -> T3 ; on failure: C2 -> C1

Use: orders, bookings, payments across owners. Not: single-database operations. Introduces: compensation design, isolation gap, durable state, reconciliation. (Ch 13, 17)

### CQRS + Read Model

Problem: cross-service joins and heavy queries.

owners' events -> projector -> query-shaped read store

Use: feeds, search, dashboards, listings. Not: correctness-critical reads. Introduces: lag, projection maintenance, rebuilds. (Ch 5, 13, 17)

### Async Media/Index Pipeline

Problem: heavy multi-stage processing.

ingest -> queue -> stage workers -> status -> publish

Use: transcoding, scanning, indexing. Not: instant-result operations. Introduces: job state, idempotent stages, partial-failure status. (Ch 17)

## D4. Edge Patterns

### CDN + Origin Shield

Problem: distance and repetitive bytes; miss storms.

User -> Edge (hit) ; miss -> Shield -> Origin

Use: static/media/public cacheable content. Not: personalized responses. Introduces: cache-key risk, purge lag, origin-hiding requirement. (Ch 12, 17)

### API Gateway

Problem: many clients and services duplicating identity/quota logic.

Clients -> Gateway (authN, quota, route) -> Services

Use: multi-client API products. Not: one first-party app. Introduces: a critical hop; must be redundant and bounded. (Ch 12)

### Backend-for-Frontend

Problem: mobile and web need different shapes; chatty clients.

- Mobile -> Mobile BFF -> services

- Web    -> Web BFF    -> services

Use: divergent client needs. Not: a single client type. Introduces: product coupling at the edge; partial-response rules. (Ch 13)

### Presigned Direct Upload

Problem: large bytes saturate API servers.

API signs -> Client PUTs to storage -> API completes -> async processing

Use: any file upload of meaningful size. Not: tiny payloads needing validation first. Introduces: signing/scoping discipline, completion verification. (Ch 16)

## D5. Scale and Resilience Patterns

### Hybrid Fan-Out

Problem: push is cheap to read but explodes for celebrities.

- normal authors -> push to active followers

- celebrities    -> pull and merge at read time

Use: feeds, timelines, notifications with skew. Not: uniform small audiences. Introduces: threshold tuning, merge logic, two paths to test. (Ch 17)

### Stream Ingest + Specialized Stores

Problem: high-rate telemetry overwhelms transactional storage.

devices -> ingest -> log -> current-state store (TTL) + history store

Use: location, metrics, IoT, clickstream. Not: low-rate business records. Introduces: two stores, freshness semantics, retention policy. (Ch 17, 18)

### Waiting Room / Admission Control

Problem: a spike vastly exceeds capacity (flash sale).

CDN page -> waiting room tokens -> rate-limited booking -> inventory

Use: ticketing, launches, enrolment spikes. Not: steady traffic. Introduces: fairness policy, token security, honest UX. (Ch 17)

### Cell-Based Architecture

Problem: one failure affects everyone.

Router -> Cell 1 (app+DB+queue) | Cell 2 | Cell 3

Use: large multi-tenant systems needing blast-radius limits. Not: small systems. Introduces: routing layer, per-cell operations, cross-cell features. (Ch 11, 18)

### Multi-Region Active-Passive

Problem: region loss.

Region A (active) --replication--> Region B (standby)

Use: most systems needing DR. Not: when seconds-level RTO is mandatory. Introduces: replication lag (RPO), rehearsed failover (RTO). (Ch 11, 18)

### Home-Region (Multi-Region with Ownership)

Problem: global latency plus residency, without conflict chaos.

user -> home region (authoritative) ; replicas elsewhere for reads

Use: global products with data-residency rules. Not: truly global concurrent writes. Introduces: ownership routing, migration of home region, cross-region reads. (Ch 18)

### Service Mesh

Problem: uniform east–west mTLS, retries, and telemetry across many services.

Svc A <-> sidecar ==mTLS== sidecar <-> Svc B

Use: many services, many teams, strict policy. Not: three services and six engineers. Introduces: extra hop, control plane, debugging indirection. (Ch 12, 13)

## D6. Migration Pattern

### Strangler Fig

Problem: a monolith must evolve without a risky rewrite.

Gateway routes: 95% -> monolith ; 5% -> new service (grow the slice)

Use: every extraction. Not: big-bang rewrites. Introduces: dual running, parity verification, expand–contract data migration. (Ch 13)

## D7. Pattern Selection Table

| Problem | First pattern to consider |
| --- | --- |
| One server is a limit/SPOF | Load-balanced stateless tier |
| Repeated expensive reads | Cache-aside |
| Reads overwhelm the primary | Read replicas |
| Writes/storage exceed one node | Sharding (after optimization) |
| Slow/bursty side work | Work queue + workers |
| Many reactors to one fact | Pub/Sub |
| State + event must be atomic | Transactional outbox |
| Action spans services | Saga |
| Cross-service queries | CQRS read model |
| Large files | Object storage + presigned upload |
| Global static/media traffic | CDN + origin shield |
| Many clients, one API product | API gateway (+ BFF if shapes diverge) |
| Audience skew | Hybrid fan-out + bucketing |
| High-rate telemetry | Stream ingest + specialized stores |
| Extreme spike | Waiting room + admission control |
| Blast radius too large | Cell architecture |
| Region loss | Active-passive (or home-region) |
| Monolith extraction | Strangler fig |

## D8. Anti-Patterns

| Anti-pattern | Why it fails |
| --- | --- |
| Shared database across microservices | Destroys independent deployment |
| Distributed monolith | Network costs without independence |
| Nano-services per table | Chatty chains, no capability ownership |
| Synchronous fan-out in the request path | One big audience blocks everyone |
| Global ordering by default | Throughput collapse |
| Distributed locks on the hot path | Contention and stale-holder corruption |
| Cache as source of truth | Data loss on eviction/failure |
| Replicas as backups | Replicates deletions and corruption |
| Untested failover/backups | Reliability that exists only on paper |
| Multi-region active-active without a conflict story | Divergent truth |
| Gateway containing business logic | A second monolith nobody can deploy |
| AuthN without object authZ | IDOR breaches |

## Book Complete

Eighteen chapters and four appendices. The course goal was never vocabulary; it was this:

What problem exists → why a component is needed → where it belongs → how it works → how it scales → what can fail → what trade-off it introduces.

Next step: take Mock Problem 1 (URL shortener, Chapter 18 §C) under a 45-minute timer, design it from a blank page using the Appendix A time-box, then score yourself against the fourteen competencies in Chapter 18 §E1. That single rep tells you exactly which chapter to revisit.

## Learning Objectives (recorded)

- The thirteen advanced patterns, when each applies, and when each is a mistake.
- How to choose between alternatives with numbers, not preference.
- A repeatable, time-boxed interview process.
- How to communicate reasoning rather than recite diagrams.
- How to handle unknowns and mid-interview requirement changes.
- How to self-assess across fourteen competencies.
- How to complete a full capstone design independently.

## Key Takeaways (recorded)

- The advanced patterns are branches in a decision tree, not items in a checklist. Hotspots, fan-out, consistency, locks, rate limits, idempotency, ordering, dedup, partitioning, multi-region, DR, and cost each answer a specific question — and each introduces a failure mode and a bill.
- The interview is the same framework you have run ten times, spoken aloud under time pressure: clarify, estimate, model, design, trace, deep-dive, scale, fail, secure, observe, defend. Communication and selection carry more signal than vocabulary.
- Finally, readiness is measurable. Fourteen competencies, scored honestly, tell you whether to practice, revise, or interview — and the capstone proves it.
- Selection beats collection.
- Every pattern must cite the problem it solves and the cost it adds.
- Skew, not averages, breaks large systems.
- Fan-out cost = events × recipients; control it with hybrid + budgets.
- Eventual consistency needs session guarantees to be usable.
- Prefer single-writer/CAS/unique constraints over distributed locks.
- If you lock, fence.

