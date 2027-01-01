---
lesson_id: SYSTEM-DESIGN-CH21-L01
title: "Design a Social Feed and Recommendation Path"
chapter_id: SYSTEM-DESIGN-CH21
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 55
order: 1
tags: "system-design,social-feed,recommendations,fan-out,ranking,caching"
---

# Design a Social Feed and Recommendation Path

## Lesson Summary

A social feed turns a large, changing graph of people and content into a useful, ordered page for one viewer. The system must discover eligible posts, rank them, enforce privacy and block rules, deliver fresh results and paginate without losing or repeating too many items. It must do this while creators publish at different rates and readers refresh at different rates.

The central design challenge is **fan-out**: one new post may need to become visible to many followers. A small account may have a few hundred followers, while a celebrity may have ten million. Sending every post to every follower in the same way can overload write paths; finding every followed creator's recent posts on every read can overload read paths. A practical system uses a hybrid: precompute feed entries for many ordinary accounts and generate or merge candidates at read time for very large accounts.

A feed is not simply a sorted database table. It is a product policy implemented by data models, asynchronous pipelines, ranking logic, privacy checks, caches and recovery mechanisms.

## Why This Lesson Matters

Feeds appear in social networks, activity streams, collaboration products, marketplaces, news applications and recommendation surfaces. Their design affects what users see, how quickly content appears, how the service behaves during traffic spikes and whether privacy changes take effect.

A design that optimises only average latency can fail badly for users who follow very popular creators. A design that precomputes everything can produce huge write amplification. A design that ranks all possible content synchronously can spend most of its request budget calculating candidates that will never be shown. A design that caches results without policy-aware invalidation can expose deleted, blocked or private content.

The purpose of this lesson is to make those trade-offs explicit and measurable.

## Prerequisites

You should understand the following ideas from earlier chapters:

- an API request passes through application services and data stores;
- indexes help find records without scanning an entire table;
- queues allow work to run asynchronously after a durable handoff;
- caches reduce repeated reads but may contain stale values;
- idempotency and unique constraints protect correctness when work is retried;
- p95 latency is the time within which 95% of requests complete.

A **candidate** is a post that might appear in a viewer's feed. **Ranking** assigns candidates an order or score. **Fan-out** means distributing one event to many destinations. These terms are used throughout the lesson.

## Learning Objectives

By the end of this lesson, learners should be able to:

- model users, follows, posts and feed entries with appropriate ownership and indexes;
- compare fan-out-on-write, fan-out-on-read and hybrid feed generation;
- explain why celebrity accounts create fan-out and hot-key problems;
- design a candidate-generation and ranking pipeline with privacy and freshness controls;
- use stable cursor pagination over a changing feed;
- choose cache boundaries and invalidation strategies;
- estimate the cost of a ten-million-follower post;
- identify partial failures, retries, backpressure and recovery requirements.

## Start With the Product Contract

Before selecting a database or queue, define what the feed promises.

A reasonable first product contract might be:

| Question | Example decision |
|---|---|
| Who can read? | An authenticated viewer can read posts they are allowed to see. |
| Which posts qualify? | Recent posts by followed accounts, plus explicitly opted-in recommendations. |
| How fresh? | Most ordinary posts should appear within several seconds; a celebrity post may be merged at read time. |
| How ordered? | The feed is relevance-ranked, with a deterministic tie-breaker. |
| What is private? | Private-account approval, blocks, mutes, audience restrictions and deletion are enforced. |
| How much is returned? | A bounded page, for example 20 entries, with a continuation cursor. |
| What if ranking is down? | Return a safe chronological fallback for eligible candidates. |
| What does refresh mean? | New posts may appear; an existing cursor remains tied to a stable pagination boundary. |

These are example targets, not universal guarantees. Product owners must choose actual freshness and latency objectives from user research and measured workload.

Separate the system's promises into three categories:

1. **Correctness and policy:** the viewer must never receive content they are not authorised to read. Blocks, mutes, deleted posts and audience rules must be applied consistently.
2. **Freshness:** a post can take a short time to appear if distribution is asynchronous. The product should state or measure this delay.
3. **Relevance:** the order is an estimate of usefulness, not a correctness guarantee. A fallback may be less personalised but should remain understandable and safe.

Do not trade privacy correctness for feed speed. It is usually acceptable for a recommendation to be a little stale; it is not acceptable to reveal a private post to an unauthorised viewer.

## Follow Graph and Candidate Generation

### The follow graph

A **follow graph** represents who subscribes to whose content. If viewer A follows creator B, the system stores a directed relationship from A to B (or from B to A, depending on query orientation). The direction must be explicit because different workloads need different lookup patterns.

A minimal relational model could be:

\`\`\`sql
CREATE TABLE follows (
    follower_id  BIGINT NOT NULL,
    followee_id  BIGINT NOT NULL,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    status       TEXT NOT NULL DEFAULT 'active',
    PRIMARY KEY (follower_id, followee_id)
);

CREATE INDEX follows_by_followee
    ON follows (followee_id, follower_id)
    WHERE status = 'active';
\`\`\`

The primary key supports "which accounts does this viewer follow?" The reverse index supports "which viewers follow this creator?" That reverse lookup is necessary for fan-out-on-write. The partial index keeps inactive relationships out of the active lookup path, provided the database's query predicate matches the index condition.

For a production product, the relationship may have more states than active/inactive: pending approval, rejected, muted, blocked or removed. These states should not be collapsed into one boolean if they have different product meanings. A private creator may require an approved follow relationship. A block may need to suppress content in both directions.

A follow graph can be stored in a relational database, a specialised graph store or a sharded key-value representation. Do not select a graph database merely because the data is called a graph. If the main queries are bounded adjacency lookups—followers of one account and followees of one viewer—well-indexed relational or key-value storage may be simpler. A graph engine becomes more compelling when the product needs complex multi-hop traversals or graph algorithms as core operations.

### Posts and feed entries

A post record should have a stable identifier, author, creation time, content reference, visibility policy, moderation state and deletion state. Large media should usually live in object storage, with the post storing metadata and a reference rather than a large binary object.

A simplified schema:

\`\`\`sql
CREATE TABLE posts (
    post_id       BIGINT PRIMARY KEY,
    author_id     BIGINT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL,
    visibility    TEXT NOT NULL,
    status        TEXT NOT NULL,
    content_ref   TEXT,
    version       BIGINT NOT NULL DEFAULT 1
);

CREATE INDEX posts_by_author_time
    ON posts (author_id, created_at DESC, post_id DESC);
\`\`\`

The author/time index supports fetching recent posts from one creator. The stable post ID provides a tie-breaker when timestamps are equal. A timestamp alone is not a unique ordering key.

A **feed entry** is a lightweight reference indicating that a post may be relevant to a viewer. It usually stores viewer ID, post ID, source or reason, insertion time and perhaps a ranking feature snapshot. It should not duplicate the full post body unless there is a measured reason to do so.

\`\`\`sql
CREATE TABLE feed_entries (
    viewer_id      BIGINT NOT NULL,
    post_id        BIGINT NOT NULL,
    inserted_at    TIMESTAMPTZ NOT NULL,
    source_type    TEXT NOT NULL,
    source_id      BIGINT,
    PRIMARY KEY (viewer_id, post_id)
);

CREATE INDEX feed_entries_by_viewer_time
    ON feed_entries (viewer_id, inserted_at DESC, post_id DESC);
\`\`\`

The unique key makes fan-out retries idempotent: processing the same post for the same viewer does not create another logical feed entry. A production design may partition this table by viewer, time or a derived key. Partitioning should follow access patterns and operational limits, not fashion.

Feed entries are derived data. The authoritative post and follow relationship remain the source of truth. If a feed entry is missing, the system can rebuild or backfill it. If a post is deleted or a follow relationship is revoked, feed entries and caches must be filtered or cleaned up.

### Candidate sources

A feed may combine candidates from several sources:

- posts from followed accounts;
- posts from accounts or topics the viewer has explicitly subscribed to;
- recommendations based on declared interests or observed interactions;
- sponsored content, when clearly labelled and governed by separate rules;
- product-specific updates, such as group activity or marketplace events.

Each candidate should carry a source and enough metadata to apply policy and ranking. The feed service should not assume that every candidate source has the same trust level or freshness.

An important separation is **candidate generation versus ranking**. Candidate generation answers, "What could this viewer see?" Ranking answers, "In what order should eligible candidates appear?" Combining them too early makes it harder to diagnose missing content, ranking defects and privacy-policy defects separately.

## Fan-Out Strategies

### Fan-out-on-write

With fan-out-on-write, the post publication path identifies followers and inserts a feed entry for each one. The creator's post event is durably recorded, then a background worker distributes references to followers.

A simplified flow:

1. The client submits a post.
2. The API authenticates the creator and validates the content.
3. A database transaction writes the post and an outbox event.
4. A relay publishes the event to a durable queue.
5. Workers fetch follower batches and create feed entries with idempotent inserts.
6. The reader retrieves precomputed entries and hydrates them with post data.

**Benefits:** reads are fast and predictable; the read path does not need to fetch every followed creator's recent posts; feed entries can be ranked or filtered in background jobs.

**Costs:** one post can cause a large number of writes; fan-out queues can lag; follower-list scans consume resources; derived entries need cleanup and policy checks; a creator with millions of followers can create a large burst.

Fan-out-on-write is useful when follower counts are moderate, reads greatly outnumber writes and low read latency matters. It is not automatically the best choice for every account.

### Fan-out-on-read

With fan-out-on-read, a feed request fetches recent posts from the accounts the viewer follows, combines them and ranks the result. It avoids inserting one feed row for every follower at post time.

**Benefits:** publishing is cheap; a new post can be discovered without waiting for a large distribution job; there is less write amplification and fewer derived feed rows.

**Costs:** every feed read does more work; viewers who follow many active creators produce many candidate queries; the service must merge results and may hit hot author partitions; candidate retrieval can become expensive under high read traffic.

Fan-out-on-read is attractive for accounts with very large follower counts, low-fan-out content or workloads where read volume is limited. It is also useful for recommendation sources that are naturally assembled at request time.

### Why celebrity accounts are different

Suppose a creator has ten million followers. If every post is inserted into ten million feed rows, then each post causes up to ten million derived writes before considering retries, indexes, replication and downstream cache effects.

If this creator publishes four posts per day, the simple upper bound is:

\[
10{,}000{,}000 \times 4 = 40{,}000{,}000
\]

That is forty million feed-entry insert attempts per day for one creator, before amplification from secondary indexes, replicas or duplicate retries. It is not necessarily forty million successful new rows: inactive relationships, privacy rules and deduplication may reduce the count. The point is the scale of the work, not a precise capacity forecast.

If this work is completed within a ten-minute distribution window, the average worker rate required for this creator alone is:

\[
\frac{40{,}000{,}000}{600} \approx 66{,}667
\]

That is about 66.7 thousand feed-entry operations per second across the worker fleet, assuming uniform work and no failures. Real traffic is bursty and the system needs headroom. The estimate also excludes follower lookup, queue overhead, database index maintenance and cache updates. It is a warning that pure fan-out-on-write is a poor default for this account class.

Fan-out-on-read avoids that write burst, but shifts work to the reader. A viewer's feed request can merge the creator's recent posts with already prepared candidates from ordinary accounts. This costs more per read, but only viewers who request a feed pay the merge cost.

### Hybrid fan-out

A hybrid design uses fan-out-on-write for ordinary creators and fan-out-on-read for high-follower or high-activity creators.

The classification must not be a permanent hard-coded list. Use measured factors such as follower count, post rate, reader activity, fan-out backlog, write cost and read cost. An account may move between strategies as its audience grows or activity changes.

A hybrid read might work as follows:

1. Read the viewer's prepared feed candidates.
2. Identify followed accounts that use read-time fan-out.
3. Fetch a bounded number of recent posts from those accounts.
4. Merge both candidate sets.
5. Apply visibility, block, mute and moderation policy.
6. Rank eligible candidates.
7. Return a bounded page and continuation cursor.

The system should cap per-source candidate retrieval. Without a cap, one viewer following thousands of large creators could turn a single feed request into a large scatter-gather operation.

A feed service should also support a chronological or prepared-feed fallback when recommendation infrastructure is unavailable. A smaller, less personalised feed is preferable to a request that times out or returns unsafe items.

## Celebrity Hotspots and Workload Isolation

A **hot key** is a key or partition receiving a disproportionate share of traffic. Celebrity accounts can create hot keys in follower lists, post timelines, counters, ranking features and feed candidate caches.

Hotspot controls include:

- shard or partition follower relationships when a single author adjacency list becomes too large;
- scan follower IDs in bounded, resumable batches;
- distribute work across queue partitions using stable, appropriately chosen keys;
- avoid using only author ID as a queue key if strict per-author ordering would serialise a huge fan-out;
- maintain separate concurrency and rate budgets for exceptional accounts;
- cache stable author metadata and recent post summaries with explicit invalidation;
- use read replicas or precomputed summaries for high-volume read-only views where freshness permits;
- measure the slowest shard and queue age, not just fleet averages.

A common mistake is to partition all work by author ID to preserve ordering. For a celebrity with ten million followers, that may place every fan-out task behind one serial queue partition. Ordering is usually required per post or per viewer's feed semantics, not necessarily across every follower write. Partition work into bounded follower ranges or work batches, and use idempotent writes so batches can run concurrently.

Do not simply split a celebrity across arbitrary workers without an authoritative follower snapshot or cursor. Followers may be added or removed while fan-out is running. Define the event's eligibility boundary: for example, a post is eligible for followers active at publication time, subject to policy checks at read time. Use a stable snapshot or a versioned follower cursor when the product requires a precise boundary.

## Ranking and Recommendation Path

### A staged ranking pipeline

Ranking estimates which eligible candidates are most useful to a viewer. It can use recency, relationship strength, topic affinity, explicit feedback, quality signals and product policy. Ranking should be staged so expensive work is applied only to a manageable candidate set.

A typical path:

1. **Eligibility filtering:** remove deleted, blocked, muted, unauthorised, moderated or expired candidates.
2. **Candidate retrieval:** fetch recent posts from prepared feed entries and read-time sources.
3. **Lightweight pre-ranking:** use inexpensive rules to reduce thousands of candidates to a few hundred.
4. **Feature enrichment:** attach bounded features, such as recent interactions or topic affinity.
5. **Final ranking:** calculate scores or use a model to order the short list.
6. **Diversity and policy constraints:** avoid excessive repetition from one author/topic and apply sponsored-content rules.
7. **Response assembly:** hydrate the selected posts and return a page.

This is often called a **retrieval and ranking** architecture. Retrieval finds a broad candidate pool; ranking spends more computation on a smaller subset.

### A simple illustrative score

A basic educational score might combine recency and relationship strength:

\[
score = 0.50 \times relationship + 0.30 \times topic\_match + 0.20 \times freshness
\]

Assume each feature is normalised between 0 and 1. A post with relationship 0.8, topic match 0.6 and freshness 0.9 receives:

\[
0.50(0.8) + 0.30(0.6) + 0.20(0.9)
= 0.40 + 0.18 + 0.18 = 0.76
\]

The weights are illustrative, not a recommended production model. Real scoring should be validated against product goals and user outcomes. A production recommendation model must also consider feedback loops, popularity bias, creator diversity, content quality, abuse manipulation, explainability where required and applicable privacy rules.

### Freshness versus ranking quality

Freshness is the delay between an event occurring and a user being able to see it. It can be measured as:

\[
distribution\_lag = feed\_entry\_visible\_time - post\_published\_time
\]

Track this distribution by account class and region. Average lag can hide a long tail, so measure percentiles and the age of the oldest pending fan-out batch.

A fully precomputed feed may be fast to read but temporarily miss a new post while fan-out is delayed. A read-time merge can improve freshness for high-follower accounts. A ranking model may improve relevance but add latency or fail because features are unavailable.

Define a fallback ladder:
- use the full candidate and ranking path when healthy;
- if feature enrichment is slow, use a small cached feature set;
- if the model is unavailable, use a simpler deterministic score;
- if ranking is unavailable, use chronological order for eligible candidates;
- if a candidate source is unavailable, return remaining eligible sources and record degraded mode.

Never bypass visibility or moderation filters in a fallback.

## Cursor Pagination for a Changing Feed

Offset pagination asks for items after skipping a number of rows. It is simple but can become expensive for deep pages and unstable when new posts are inserted near the top. If page one is fetched, new posts arrive, then page two uses an offset, the viewer may see duplicates or skip items because the positions shifted.

A **cursor** represents the last item or boundary seen by the client. For a chronological feed, a cursor may contain the last tuple \`(created_at, post_id)\`. The next query uses a keyset predicate:

\`\`\`sql
SELECT post_id, inserted_at
FROM feed_entries
WHERE viewer_id = :viewer_id
  AND (inserted_at, post_id) < (:last_inserted_at, :last_post_id)
ORDER BY inserted_at DESC, post_id DESC
LIMIT 20;
\`\`\`

This requires the ordering columns to be stable and the tuple comparison to match the sort direction. A tie-breaker such as post ID is essential when timestamps match.

For ranked feeds, scores may change between requests. A cursor should therefore carry a stable ranking snapshot identifier or an explicit high-water boundary where the product needs stable traversal. Another option is to materialise a short-lived feed session containing candidate IDs and their ranking order. That improves stability but adds storage and expiry management. Do not put raw database offsets in an untrusted client token.

A cursor should be opaque to the client and signed or authenticated so it cannot be modified to change another user's query scope. Bind it to viewer identity, sort mode, snapshot/version and expiry. Re-check authorisation on every page; a valid cursor must not preserve access after a block or privacy change.

Pagination does not mean "return the next 20 rows no matter what." The service may scan more than 20 candidates to fill a page after filtering deleted or blocked content. It should cap scan work and provide a safe continuation behavior when many candidates are filtered.

## Caching and Invalidation

Caching can exist at several layers:

- **candidate cache:** recent candidate IDs for a viewer;
- **feed-page cache:** a short-lived response for a viewer and cursor;
- **post cache:** public post metadata and content references;
- **author cache:** stable author profile and relationship summary;
- **feature cache:** bounded, reusable ranking features.

Cache keys must include every dimension that changes the result: viewer or permission scope, cursor/snapshot, ranking version, locale where relevant and product surface. A key that omits viewer identity or privacy scope can leak one person's feed to another.

Private and personalised feed pages are usually unsafe for shared public CDN caching. Use private cache directives or authenticated application caches with strict key separation. Public post assets may be CDN-cacheable independently from feed membership.

Invalidation is harder than cache population. A new post can be added asynchronously. A post can be deleted, edited, moderated or made private. A user can block or mute an author. A follow may be removed. Use versioned keys, short TTLs, targeted invalidation events and authoritative policy checks. The feed response path should apply a final eligibility filter even if a candidate ID came from a stale cache.

For a high-risk privacy or moderation change, invalidate or bypass affected caches promptly and verify policy on read. A short TTL is not a substitute for authorisation.

## End-to-End Architecture

A conceptual architecture separates write, distribution, read and policy responsibilities:

\`\`\`text
                           POST WRITE PATH
Creator
  |
  v
Post API -> Authentication / validation
  |
  v
Post DB transaction: posts + outbox event
  |
  v
Outbox relay -> Durable event stream
                   |
             +-----+------------------+
             |                        |
       Ordinary authors          High-follower authors
             |                        |
       Fan-out workers          Read-time candidate source
             |
       Feed-entry store
             |
             +-------------------------------+
                                             |
                                             v
VIEWER READ PATH                   Feed API / candidate merger
                                             |
                            Prepared entries + celebrity candidates
                                             |
                                  Visibility / policy filter
                                             |
                                   Pre-rank and feature lookup
                                             |
                                      Final ranker
                                             |
                                 Diversity and response assembly
                                             |
                                       Opaque cursor
                                             |
                                           Viewer
\`\`\`

The post transaction and outbox solve a dual-write problem: without an outbox, the database write may succeed while event publication fails, or an event may publish for a post that later rolls back. The relay can publish more than once, so consumers must be idempotent.

### Core APIs

An illustrative contract:

| Method and path | Purpose | Important behavior |
|---|---|---|
| \`POST /v1/posts\` | Create a post | Authenticated author; validate visibility; idempotency key for retries |
| \`GET /v1/feed?cursor=...\` | Read feed page | Cursor bound to viewer and ranking snapshot; bounded page size |
| \`POST /v1/posts/{postId}/interactions\` | Record like/comment/share signal | Authorise actor; deduplicate repeated event IDs |
| \`DELETE /v1/posts/{postId}\` | Delete or tombstone post | Authorise author/moderator; trigger derived-data and cache cleanup |
| \`POST /v1/users/{userId}/blocks\` | Block account | Apply policy immediately on reads; asynchronously clean derived entries |

The API should return a stable post identifier and a publication state. It should not promise that all followers' feed entries have been written before responding if distribution is asynchronous. A product can separately expose "published" and "distribution complete" internally without making the user wait for millions of writes.

### Example data and processing ownership

| Component | Owns | Must not become |
|---|---|---|
| Post service | Authoritative post content and visibility state | A synchronous fan-out worker |
| Follow service | Follow/block/mute relationships | An unbounded full-graph query per feed request |
| Distribution workers | Derived feed entries for ordinary accounts | Source of truth for post existence |
| Candidate service | Bounded candidate retrieval | Final privacy authority |
| Ranking service | Score/order for eligible candidates | Permission checker |
| Feed API | Merge, final policy filter, pagination and response | A place for unbounded model computation |
| Outbox/stream | Durable publication work and replay | Proof that every viewer has received the post |

## Worked Example: A Celebrity With Ten Million Followers

### Assumptions

A service has one creator with ten million active followers. The creator publishes four posts a day. Assume the ordinary-account path uses fan-out-on-write. A distribution target of ten minutes is used only to estimate the work rate; it is not a service-level objective. The read path has a much larger request volume than the write path.

### Compare strategies

| Strategy | Work caused by one post | Main cost |
|---|---:|---|
| Pure fan-out-on-write | Up to 10,000,000 feed-entry writes | Large write burst and queue backlog |
| Pure fan-out-on-read | No follower feed-entry writes | Every requesting viewer's read path retrieves celebrity candidates |
| Hybrid | Ordinary creators fan out; celebrity candidate merged when their followers read | More complex read merger and strategy classification |

For the four-post day:

\[
4 \times 10{,}000{,}000 = 40{,}000{,}000
\]

Up to forty million derived feed-entry attempts per day would be attributable to this creator if every active follower receives every post. If a ten-minute completion window is assumed:

\[
40{,}000{,}000 / (10 \times 60) \approx 66{,}667
\]

The fleet would need to sustain about 66.7 thousand feed-entry operations per second on average during that window for this creator alone. Real capacity must be higher to absorb burstiness, retries, database index work, replication and uneven follower distribution. This is a workload sketch, not a final sizing result.

A hybrid design avoids the full write burst. At publish time, the system writes the post and a durable distribution event. Ordinary-author followers receive prepared feed entries in bounded batches. The celebrity's post remains available through the author's recent-post source. When a follower opens the feed, the merger fetches a small, bounded set of recent posts from followed high-follower authors and combines them with prepared candidates. The ranking service then scores a reduced list.

### Read-path example

Suppose viewer V follows 400 ordinary accounts and 12 celebrity-class accounts. The prepared feed store returns up to 300 recent candidate IDs. The read-time source contributes at most 3 recent posts per celebrity, or 36 candidates. Before ranking, the feed API has at most 336 candidates, then filters blocked, deleted, private or moderated posts. The exact limits are product and load-test decisions; the important principle is bounded work.

The feed service should not issue 12 unbounded timeline queries and then retrieve every historical post. It fetches only a small indexed recent window per source, merges by ordering metadata and caps work. The ranker can reduce the eligible set to perhaps 100 before more expensive feature calls. These values are illustrative.

### Failure analysis

- **Queue outage:** the post remains durable in the database and outbox. The feed can discover it through a safe read-time recent-post fallback or show a distribution delay. The relay resumes later.
- **Duplicate queue delivery:** the unique \`(viewer_id, post_id)\` key makes ordinary fan-out idempotent.
- **Worker crash halfway through a follower batch:** persist a checkpoint or continuation cursor; safely retry the batch.
- **Celebrity source timeout:** return prepared candidates and other available sources; record degraded mode. Do not stall the entire feed.
- **Ranking model timeout:** use cached features or deterministic chronological ranking.
- **Post is deleted after caching:** final policy filtering suppresses it; invalidation removes cached copies as quickly as possible.
- **Author turns private or a block is created:** read-time authorisation checks suppress content even if a stale feed entry exists.

## Failure Handling and Operational Design

The distribution pipeline needs explicit state and observability.

Track:
- publication-to-first-feed visibility lag and its p50/p95/p99;
- oldest pending outbox event and queue age;
- fan-out events processed, failed, retried and dead-lettered;
- feed-entry writes per post and per author class;
- candidate counts before and after policy filters;
- feed API p50/p95/p99 latency and timeout rate;
- ranking fallback rate and feature-cache hit rate;
- hot partitions, top-key request share and database saturation;
- duplicate suppression and cleanup backlog.

Use bounded retries with exponential backoff and jitter. A poison event should not retry forever; move it to a dead-letter queue with enough diagnostic metadata for safe replay. Avoid logging private post bodies or access tokens. Use trace/correlation IDs to follow a publication event into the distribution and feed-read paths.

Backpressure protects the system when distribution cannot keep up. Workers should limit concurrency and queue intake according to database capacity. Increasing worker count without limit can overload the datastore and make the backlog worse. Separate ordinary-author fan-out from exceptional high-follower handling so one account cannot starve the rest of the system.

A recovery procedure should support:
1. identify the affected publication range and author class;
2. determine whether the post and outbox event committed;
3. inspect queue lag and failed batch checkpoints;
4. replay idempotently from the last safe checkpoint;
5. verify expected feed-entry or candidate visibility;
6. watch database saturation, duplicates and privacy-filter outcomes;
7. close the incident only after lag returns to the agreed target.

## Security, Privacy and Abuse Controls

Feed generation is security-sensitive because it moves content into new contexts. Enforce authorization at candidate-read time, not only when the feed entry is first created.

Important controls include:
- authenticate the viewer and scope every feed query by viewer ID;
- verify follow approval and audience restrictions;
- apply block and mute rules before response assembly;
- remove or suppress deleted, moderated and expired content;
- prevent cursor tampering and cross-viewer cursor reuse;
- rate-limit feed refresh and interaction endpoints;
- protect ranking and recommendation signals from spam or coordinated manipulation;
- minimise stored behavioral data and define retention/access policies;
- ensure cache keys include privacy scope and never share private feed pages publicly.

A recommendation model should not infer or use sensitive attributes unless the product has a lawful, transparent and appropriately governed basis. Keep the lesson's architecture focused on user-controlled relationships and permitted interaction signals.

## Practical Activity

Design a social feed for a product with:

- 5 million monthly active viewers;
- 50,000 ordinary creators with 100–5,000 followers each;
- 20 celebrity-class creators with 1–10 million followers;
- 2 million new posts per day;
- feed reads that substantially outnumber post writes.

Treat these as exercise assumptions, not real service data.

### Deliverables

1. Draw the post-write and feed-read paths. Mark durable writes, queue boundaries, policy checks, caches and ranking.
2. Choose fan-out-on-write, fan-out-on-read or hybrid separately for ordinary and celebrity-class accounts.
3. Estimate daily derived writes for one ordinary creator and one high-follower creator. State all assumptions.
4. Define the \`follows\`, \`posts\` and \`feed_entries\` data model, including uniqueness and access indexes.
5. Specify candidate limits and a staged ranking pipeline.
6. Define cursor fields and explain how new posts arriving between pages affect results.
7. Write a failure table for queue outage, worker retry, model outage, stale cache and privacy change.
8. State five operational metrics and propose one alert that is tied to user impact.

### Review Questions

- Which path should remain available when the ranking model is down?
- Which data is authoritative, and which can be rebuilt?
- How does a block take effect if a stale feed entry exists?
- What happens when a celebrity's follower list changes during fan-out?
- Which workload should be partitioned by viewer, author, event or follower range, and why?

## Common Mistakes and Misconceptions

- **Use one strategy for all followers.** This seems simpler, but it makes either the write path or read path disproportionately expensive for at least one workload. Measure per-author fan-out and read cost; use hybrid classification.
- **Rank all candidates synchronously.** Expensive ranking on a huge candidate set consumes request time and feature-store capacity. Retrieve and pre-rank broadly, then apply expensive ranking to a bounded shortlist.
- **Assume a feed entry grants permission.** A follow, block or privacy change may happen after insertion. Apply final policy checks when reading.
- **Use timestamp-only ordering.** Equal timestamps and concurrent writes can create unstable pagination. Use a deterministic tie-breaker.
- **Treat queue delivery as exactly once.** Retries and acknowledgements can duplicate work. Make handlers idempotent and monitor dead letters.
- **Cache personalised pages in a shared namespace.** Missing viewer or permission dimensions can leak data. Scope cache keys and use private caching.
- **Increase worker concurrency whenever lag rises.** The database may already be saturated. Apply backpressure and measure the bottleneck first.

## Knowledge Check With Answer Guidance

1. **Why does a follow graph need two useful access directions?** The viewer read path needs the accounts a viewer follows; fan-out-on-write needs the viewers who follow an author. Separate indexes support those different adjacency lookups.
2. **When is fan-out-on-write appropriate?** When follower counts and publication rates make the derived writes manageable and feed-read latency benefits from prepared entries.
3. **Why are celebrity accounts a hotspot?** One post can trigger millions of downstream writes or many concurrent reads against a small number of author keys.
4. **What is the main benefit of hybrid fan-out?** It places work where it is cheaper: precompute for ordinary accounts and merge high-follower content only for viewers who request a feed.
5. **Why separate retrieval from ranking?** It bounds expensive scoring work and allows candidate-generation defects to be diagnosed separately from ranking quality.
6. **How should a feed handle a ranking outage?** Use an eligible deterministic fallback, such as chronological order, without skipping privacy and moderation checks.
7. **Why use a cursor rather than a deep offset?** Keyset pagination follows a stable ordering boundary and avoids scanning/skipping large numbers of preceding rows; a changing ranked feed may also need a snapshot identifier.
8. **Can a stale feed entry expose a private post?** It must not. The read path re-checks current visibility, blocks and moderation state before returning content.
9. **What does the 66.7k operations/second estimate mean?** It is the average rate needed to attempt 40 million writes within ten minutes, not a measured throughput guarantee or complete capacity plan.
10. **What makes fan-out retry safe?** A unique viewer/post identity, idempotent insert/upsert behavior and resumable batch checkpoints prevent duplicate logical entries.

## Assessment and Expected Learning Outcome

Submit a design package containing:
- a context and component architecture;
- post publication and feed-read sequence diagrams;
- relational or key-value access model and index rationale;
- a fan-out strategy with a ten-million-follower workload calculation;
- a staged candidate and ranking design;
- cursor and cache policies;
- privacy, deletion and moderation handling;
- failure-mode analysis and operational metrics.

A strong submission explains why the design is hybrid, where it may bottleneck at 10× load, how it degrades safely and how an operator can recover delayed distribution without exposing unauthorised content.

## Glossary

- **Candidate:** A post that may appear in a viewer's feed before final eligibility and ranking.
- **Fan-out:** Distribution of one event or post to multiple recipients or destinations.
- **Fan-out-on-write:** Preparing recipient feed entries when a post is published.
- **Fan-out-on-read:** Finding and merging source posts when a viewer requests the feed.
- **Hybrid feed:** A design that combines write-time preparation and read-time source retrieval.
- **Follow graph:** Directed relationships between followers and followed accounts.
- **Hot key:** A data key or partition receiving disproportionate requests.
- **Write amplification:** Extra writes caused by one logical operation, such as one post producing many feed entries.
- **Ranking:** Ordering candidates according to relevance or product rules.
- **Feature:** A measurable input used by a ranking system.
- **Freshness:** How recently a change becomes visible to the user.
- **Cursor pagination:** Returning subsequent pages using a position token rather than a numeric offset.
- **Keyset pagination:** Querying records after/before a stable ordered key tuple.
- **Outbox:** A database-backed record of events to publish after a transaction commits.
- **Backpressure:** Limiting incoming work when consumers cannot keep up.
- **Dead-letter queue:** A location for messages that cannot be processed successfully after bounded attempts.
- **Idempotent operation:** An operation that can be safely repeated without creating additional logical effects.

## Further Reading

- Meta Engineering, *Facebook's News Feed: A New Era*: https://engineering.fb.com/2015/07/01/core-data/facebook-s-news-feed-a-new-era/
- Meta Engineering, *Scaling the Instagram Infrastructure*: https://engineering.fb.com/2016/09/14/core-data/scaling-the-instagram-infrastructure/
- Google Cloud, *Spanner: TrueTime and External Consistency* (background on distributed time and ordering): https://cloud.google.com/spanner/docs/true-time-external-consistency
- PostgreSQL, *Indexes*: https://www.postgresql.org/docs/current/indexes.html
- PostgreSQL, *Multicolumn Indexes*: https://www.postgresql.org/docs/current/indexes-multicolumn.html
- PostgreSQL, *INSERT ... ON CONFLICT*: https://www.postgresql.org/docs/current/sql-insert.html
- AWS Prescriptive Guidance, *Transactional Outbox Pattern*: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- Redis, *Cache-aside pattern*: https://redis.io/docs/latest/develop/use-cases/cache-aside/

## Topic-Specific Visual

![Design a Social Feed and Recommendation Path: Hybrid feed from publication through candidate generation and ranking.](../assets/svg/01-design-a-social-feed-and-recommendation-path.svg)

**Figure 21.1:** Follow the publication event into the ordinary-author fan-out path and compare it with read-time candidate retrieval for high-follower accounts. The viewer path then applies current policy, ranking and cursor pagination.

## Status

Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection, repository checks and preview integration remain outstanding. Unpublished.
