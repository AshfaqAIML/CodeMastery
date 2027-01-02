---
lesson_id: SYSTEM-DESIGN-CH22-L01
title: "A Repeatable System Design Interview and Discovery Method"
chapter_id: SYSTEM-DESIGN-CH22
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 55
order: 1
tags: "system-design,architecture,interviews,requirements,capacity,tradeoffs"
---

# A Repeatable System Design Interview and Discovery Method

## Lesson Summary

A system-design interview is a collaborative exercise in turning an incomplete product request into a defensible technical design. The candidate must discover what matters, make assumptions explicit, estimate the workload, choose useful boundaries, explain request and data paths, investigate a consequential risk, and communicate trade-offs.

This lesson provides a repeatable 45-minute method. It is not a script to recite mechanically and it is not a guarantee of how any particular company scores candidates. It is a time-management framework that keeps the discussion grounded in user needs and engineering consequences.

The worked example designs a URL-shortening service. The baseline workload is then changed in two ways: redirect traffic grows by an order of magnitude, and the durability requirement becomes stricter. Those changes reveal which architecture decisions should remain stable, which may need to change, and why the design must be driven by explicit constraints rather than fashionable technology.

## Why This Lesson Matters

Many candidates know the names of databases, caches, queues and load balancers but struggle to connect them to a specific problem. They may begin with a diagram before understanding the user journey. They may list every possible feature, estimate capacity without stating assumptions, or choose a database because it is familiar.

A strong design conversation is different. It makes uncertainty visible and reduces it in a deliberate order.

The interviewer should be able to follow:
1. what product behavior is being designed;
2. which requirements matter most;
3. what workload the system must handle;
4. how the main request and data flows work;
5. where the design could fail or become expensive;
6. why one option is preferred over a reasonable alternative;
7. what evidence would validate the design after implementation.

The candidate does not need to design every internal detail in 45 minutes. The goal is to make the important decisions understandable and to go deep enough to demonstrate sound reasoning.

## Learning Objectives

By the end of this lesson, learners should be able to:

- run a time-boxed design discussion without skipping discovery;
- ask focused clarification questions and separate requirements from assumptions;
- translate user needs into functional requirements and measurable quality targets;
- estimate average and peak workload using visible arithmetic;
- define the core entities, APIs, invariants and request paths;
- draw a high-level design at the correct level of detail;
- select a deep dive based on impact, risk and uncertainty;
- compare options using business consequences rather than technology slogans;
- adapt a design when traffic, durability or another constraint changes;
- summarise a design with decisions, risks, mitigations and validation steps.

## Prerequisites and Vocabulary

This lesson uses concepts from earlier chapters. A **functional requirement** describes something the system must do. A **quality attribute** describes how well it must do it, such as availability, latency, durability, security or operability. A **workload model** estimates the requests and data that will pass through the system. A **request path** follows one user operation through application components. A **data path** follows the information created, read, changed or stored by that operation.

A **deep dive** is a focused examination of one important part of the architecture, such as a hot database key, a consistency race or a failure-recovery path. A **trade-off** is a choice where improving one quality or reducing one risk has a cost elsewhere. An **assumption** is a temporary statement used because the problem does not provide enough information. An assumption should be stated, tested or replaced; it should not be quietly treated as a fact.

A **service-level indicator (SLI)** is a measurement of a service behavior that matters to users. A **service-level objective (SLO)** is a target for that measurement. For example, a redirect success ratio or a latency percentile may be an SLI, while the desired value over a stated time window is the SLO. SLO values in interview examples are proposals to be negotiated from user impact and business needs, not universal defaults.

An **architecture decision record (ADR)** is a short document explaining the context, options, decision and consequences of an important architecture choice. It records why the system is designed a certain way, not only what components it contains.

## The 45-Minute Method

Use a visible time budget. Tell the interviewer how you plan to structure the discussion, invite correction and keep the stages flexible.

| Time | Stage | Main questions | Expected output |
|---|---|---|---|
| 0–5 min | Clarify the problem | Who uses it? What must work? What is outside scope? | Scope and assumptions |
| 5–10 min | Requirements and workload | What matters most? How much traffic and data? | Priorities and rough estimates |
| 10–15 min | APIs and data model | What are the core operations and records? | API sketch and core entities |
| 15–23 min | High-level design | Which components own each responsibility? How does a request flow? | Architecture and main paths |
| 23–35 min | Deep dive | What is the most consequential risk or bottleneck? | Detailed mechanism and failure path |
| 35–41 min | Trade-offs and validation | Why this option? What could change the decision? | Decision rationale and validation plan |
| 41–45 min | Summary | What is solved, what remains uncertain? | Concise final walkthrough |

## Topic-Specific Visual

![A Repeatable System Design Interview and Discovery Method: Seven timed stages from clarification through final synthesis.](../assets/svg/01-a-repeatable-system-design-interview-and-discovery-method.svg)

**Figure 22.1 — The 45-minute design conversation.** Read the flow from left to right. Clarify scope before estimating; define requirements and workload before modelling APIs and data; draw the high-level path before choosing one deep dive; then explain trade-offs and validation before summarising. The minute ranges are a suggested budget, not a company-specific interview rubric. Move time when the interviewer changes the priority, but preserve enough time to communicate the final decision and its risks.

This is a default allocation, not a rigid law. If the interviewer asks to spend more time on data consistency, move time from a less important stage and explain the adjustment. If the prompt is narrow, the clarification stage may be shorter. If the prompt is ambiguous, do not skip discovery just to draw more boxes.

### Before the clock starts: listen to the product request

Write down the noun and verb in the request. For “design a URL shortener,” the product noun is a short link and the central verbs are create and redirect. This gives you a first boundary. It does not yet tell you whether links can expire, whether users own them, whether destinations can change, or whether analytics must be exact.

A useful opening is:

> “I’ll first confirm the core user journeys and constraints, then estimate the workload, sketch the API and data model, and use the remaining time for the highest-risk design area. Please redirect me if you want a different emphasis.”

This communicates a plan and invites collaboration. It is better than silently following a memorised checklist.

## Stage One — Clarify the Problem

Clarification is not asking every possible question. It is identifying the unknowns that could materially change the design.

### Start with actors and user journeys

Ask who creates a short link and who follows it. Are these anonymous users, registered customers, internal employees or partner applications? Does a creator need to manage, disable or inspect a link later?

For the redirect user, ask what should happen after opening a short code. Should the service immediately redirect, show a warning, check whether the link is disabled, or record an analytics event before sending the response?

State the primary journeys in plain language:

- a creator submits a long destination URL and receives a short URL;
- a visitor opens the short URL and is redirected to the destination;
- an owner may inspect, disable or update a link if those features are in scope.

If the prompt asks only for creation and redirect, do not design a complete marketing analytics platform unless the interviewer asks for it.

### Separate core scope from optional features

| Area | Core assumption for this exercise | Optional or deferred |
|---|---|---|
| Link creation | Create a short code for a valid destination URL | Bulk imports and team workspaces |
| Redirect | Resolve code and return HTTP redirect | Full browser preview and safety interstitial |
| Ownership | Store creator reference if authenticated | Complex roles and organisation hierarchy |
| Expiry | Support optional expiry if time permits | Advanced retention and legal deletion |
| Custom alias | Not required initially | Premium aliases and reserved words |
| Analytics | Best-effort click events | Real-time dashboards and billing-grade counts |
| Abuse | Validate scheme and apply basic rate limits | Full reputation and fraud platform |

This boundary prevents scope creep. A candidate can say, “I will keep analytics asynchronous and best effort for this exercise; if the product requires billing-grade event counts, that becomes a separate durability requirement.”

### Ask questions that change the architecture

High-value clarification questions include:

- Is the service public or restricted to signed-in users?
- Can a user edit or disable a link after creation?
- Are custom aliases required?
- Do links expire?
- Is redirect latency more important than exact click counting?
- Must a successful create response guarantee the mapping will survive a machine or zone failure?
- Is traffic concentrated in one region or global?
- Are there security or regulatory constraints on the destination URL?

Do not ask for details whose answers will not affect your current design. If the interviewer does not know a value, state a reasonable assumption and continue.

### Keep a visible assumptions list

| Assumption | Why it is reasonable for this exercise | What changes if it is false? |
|---|---|---|
| Redirects dominate writes | A short link may be opened many times after creation | A write-heavy import product needs a different balance |
| The short code is globally unique | A link is resolved from the public URL | Tenant-scoped codes require tenant context during resolution |
| A mapping is immutable after creation in the baseline | It simplifies cache correctness | Editable destinations require versioning and cache invalidation |
| Analytics can be asynchronous | Redirect response should stay fast | Exact counts require stronger event durability and deduplication |
| One primary write region is acceptable | Simpler uniqueness and write ownership | Multi-region writes need coordination or partitioned ownership |

The purpose is not to defend every assumption. It is to show which ones are provisional and which decision depends on them.

### Know when to stop clarifying

Stop when you can describe the product, name its critical requirements, estimate a rough workload and identify the most important unknowns. More questions have diminishing value once they no longer change the design.

A weak interview may spend ten minutes debating whether the button is blue. A strong interview asks whether the redirect should be cached and whether a disabled link must stop working immediately, because those answers affect request flow and consistency.

## Stage Two — Requirements and Workload

### Write requirements in priority order

For the baseline URL shortener:

**Functional requirements**
1. Create a short code for a valid destination URL.
2. Resolve a short code and redirect the visitor.
3. Reject unknown, expired or disabled codes.
4. Enforce uniqueness of short codes.
5. Apply basic creation limits to reduce abuse.

**Secondary functional requirements**
- allow a link owner to inspect or disable a link;
- record click events asynchronously;
- support optional expiry;
- support custom aliases if the business requires them.

**Quality requirements**
- redirect requests should be low latency;
- a successfully acknowledged mapping should not be silently lost under the agreed failure model;
- redirect resolution should remain available during ordinary application-instance failures;
- the system should protect users from malicious destinations and automated abuse;
- operators should be able to detect failures and understand redirect performance.

Do not say “the service must be infinitely scalable.” State a workload and an objective that can be tested.

### Convert vague qualities into measurable targets

| Quality | Example target to discuss | Why it matters |
|---|---|---|
| Redirect latency | p99 below 100 ms at the service edge, excluding destination-site load | A slow redirect harms the primary journey |
| Redirect availability | 99.95% successful resolution over a stated window | Redirect is the main user-facing function |
| Create latency | p95 below 300 ms under normal load | Link creation should feel responsive |
| Durability | Acknowledged mappings survive a single database-node or availability-zone failure | Creators should not lose a link after success |
| Correctness | No duplicate code ownership and no redirect to a mapping that is logically disabled after the agreed propagation window | Preserves basic product behavior |
| Abuse resistance | Rate limits and URL validation are enforced server-side | Reduces phishing, spam and resource abuse |

These values are assumptions for discussion, not a claim about an industry standard. Ask whether the product needs stronger or weaker objectives. Google SRE guidance recommends measuring behavior that matters to users and choosing SLO targets deliberately; a 100% target is generally not a useful operational objective because it leaves no room for failure or change. See [Google's Service Level Objectives chapter](https://sre.google/sre-book/service-level-objectives/) and [SLO implementation guidance](https://sre.google/workbook/implementing-slos/).

An SLO must name the measurement window, request population and success condition. “99.9% available” is incomplete if no one knows whether invalid codes count as service failures, whether the measure is taken at the browser or server, and whether the window is one day or one month.

### Estimate requests before choosing components

Use round numbers and show the arithmetic. For the worked baseline, assume:

- 10 million new links per month;
- 100 million redirect requests per day;
- peak traffic is approximately ten times average traffic;
- one month is approximated as 30 days;
- analytics is asynchronous and does not block a redirect.

Average redirect rate:

\[
\frac{100{,}000{,}000}{86{,}400}
\approx 1{,}157\ \text{redirects/second}
\]

Peak redirect rate using a 10× multiplier:

\[
1{,}157 \times 10 \approx 11{,}570\ \text{redirects/second}
\]

Average link creation rate:

\[
\frac{10{,}000{,}000}{30 \times 86{,}400}
\approx 3.86\ \text{creates/second}
\]

Average redirect-to-create ratio over the same 30-day period:

\[
\frac{100{,}000{,}000}{10{,}000{,}000/30}
= 300
\]

The baseline is strongly read-heavy: approximately 300 redirects for each new link when averaged over the same day. A real system may have much higher short-term bursts, a viral hot key, or a seasonal change. The peak multiplier is an explicit modelling assumption, not a measured fact.

### Estimate data volume

Suppose a mapping record averages about 300 bytes before indexes, row overhead, replicas and backups. With 10 million new records each month:

\[
10{,}000{,}000 \times 300
= 3{,}000{,}000{,}000\ \text{bytes}
\]

That is approximately 3 GB of raw logical record payload per month using decimal units. At 12 months:

\[
3\ \text{GB} \times 12 = 36\ \text{GB/year}
\]

This deliberately excludes secondary indexes, metadata, MVCC or page overhead, replicas, backups and analytics data. A rough planning multiplier such as 2–3× can be used for an early conversation, but the correct multiplier must come from the chosen database and measured schema. State the limitation instead of presenting raw payload as final disk capacity.

### Identify the hot path and the expensive path

The redirect path is high volume and latency sensitive. The creation path is lower volume but must enforce uniqueness and durability. Analytics may produce a large number of events, but it should not hold up the redirect response.

This gives an early design direction:

- optimise code lookup and cached redirect resolution;
- keep mapping creation transactional;
- make short-code uniqueness a database-enforced rule;
- move click analytics to an asynchronous path;
- protect the create endpoint from automated abuse.

A candidate should not choose a database engine solely from the request count. Data shape, consistency, query pattern, write ownership, operations experience and durability targets also matter.

## Stage Three — APIs and Data Model

### Start with the contract

An API contract says what clients can request and what the service promises to return. Keep the first version small.

**Create a short link**

~~~http
POST /v1/links
Content-Type: application/json
Idempotency-Key: 5b34c9...

{
  "destination_url": "https://example.com/articles/design",
  "expires_at": null
}
~~~

Possible success response:

~~~http
201 Created
Content-Type: application/json

{
  "code": "K7mQ2x9P",
  "short_url": "https://s.example/K7mQ2x9P",
  "destination_url": "https://example.com/articles/design",
  "created_at": "2027-01-01T10:00:00Z"
}
~~~

The server validates the URL, assigns the code, persists the mapping and returns success only after the write has reached the durability level promised by the product. If the caller times out and retries, the idempotency key should return the original logical result instead of creating an additional mapping.

**Resolve a short code**

~~~http
GET /K7mQ2x9P
~~~

Possible response:

~~~http
HTTP/1.1 302 Found
Location: https://example.com/articles/design
Cache-Control: public, max-age=60
~~~

A 302 is a temporary redirect. A 301 communicates permanent redirection and may be cached more persistently by clients or intermediaries. The correct status depends on whether the destination can change, whether disabled links must take effect quickly, and the caching policy. HTTP redirect semantics are defined in [RFC 9110, Section 15.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4).

**Disable a link**

~~~http
POST /v1/links/K7mQ2x9P/disable
Authorization: Bearer <token>
~~~

The service checks ownership and changes the mapping to disabled. The redirect path must have a documented cache invalidation or bounded-staleness policy.

### Model the core record

A simple relational model might contain:

~~~sql
CREATE TABLE short_links (
    code          VARCHAR(16) PRIMARY KEY,
    owner_id      UUID,
    destination   TEXT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL,
    expires_at    TIMESTAMPTZ,
    disabled_at   TIMESTAMPTZ,
    version       BIGINT NOT NULL DEFAULT 1
);

CREATE INDEX short_links_owner_created
    ON short_links (owner_id, created_at DESC);
~~~

The primary key enforces code uniqueness at the authoritative store. The owner index supports a management page. In a real schema, add destination validation metadata, tenant or account scope if needed, deletion/retention state, audit information and constraints appropriate to the product.

The record should not store a separate authoritative redirect counter if exact counting is not required. Click volume can be enormous and would turn one popular link into a hot write row.

### Generate codes carefully

A short code can be generated from a random alphabet such as Base62: digits, uppercase letters and lowercase letters. With eight characters, the namespace size is:

\[
62^8 \approx 2.18 \times 10^{14}
\]

A random generator still can produce a collision. Correctness comes from the unique constraint, not from assuming collision probability is zero:

1. generate a candidate code using a cryptographically appropriate random source;
2. attempt to insert the mapping;
3. if the code conflicts with an existing record, generate another candidate and retry a bounded number of times;
4. return success only when the insert commits;
5. alert if collisions or retries become unexpectedly frequent.

An alternative is to allocate a unique numeric ID and encode it in Base62. That makes allocation straightforward, but codes may become predictable and can reveal approximate creation volume. Random codes reduce easy enumeration but do not make a public redirect service private. Rate limits, abuse detection and authorisation are still required.

### State the invariants

Useful invariants include:

- every active short code maps to at most one destination;
- a code is never reused while old clients, caches or external references may still use it;
- a successful create response corresponds to a durable mapping;
- a disabled or expired link is not treated as active after the defined propagation window;
- only an authorised owner can change or disable a managed link;
- analytics events do not change the redirect result.

These invariants help choose data constraints, transaction boundaries and tests.

## Stage Four — Draw the High-Level Design

### Draw the system boundary first

Start with users and external systems:

~~~text
Creator / Owner                 Visitor
      |                            |
      v                            v
  Create API                 Redirect endpoint
      |                            |
      +-------------+--------------+
                    |
                    v
             Short-link service
                    |
          +---------+---------+
          |                   |
          v                   v
    Link database         Cache / CDN
          |
          v
   Outbox / event stream
          |
          v
   Analytics consumers

External dependencies:
- Identity provider
- Destination website (outside this system)
- Abuse / reputation data source (optional)
~~~

The destination website is not a subsystem that the URL shortener controls. The shortener can issue a redirect response, but it cannot guarantee that the destination site is online or fast.

### Then draw containers and responsibilities

The C4 model is one way to move between architecture zoom levels: a system-context diagram shows the system and its environment; a container diagram opens the system into applications and data stores; component and code views add detail when needed. The purpose is to communicate the level of detail relevant to the current question, not to create every diagram in one interview. See the [C4 model introduction](https://c4model.com/introduction).

~~~text
                    +----------------------+
Creator ---------->| Create API            |
                    | - auth / validation   |
                    | - idempotency         |
                    +----------+-----------+
                               |
                               v
                    +----------------------+
                    | Link write service    |
                    +----------+-----------+
                               |
                  +------------+------------+
                  |                         |
                  v                         v
             Link database             Outbox events
                  |
                  | read / resolve
                  v
Visitor ---> Edge / Redirect service ---> Cache
                    |                       |
                    +-----------+-----------+
                                |
                            cache miss
                                |
                                v
                          Link database

Outbox / click event ---> Queue ---> Analytics workers
~~~

Explain the arrows. A box without a labelled request or data path does not show how the product works.

### Trace the create path

1. The creator sends a request with an authentication context and idempotency key.
2. The API validates the destination scheme and length, checks abuse rules and verifies the user's quota.
3. The service generates a candidate code.
4. A database transaction inserts the mapping and the idempotency outcome.
5. The transaction commits at the promised durability level.
6. The service returns the short URL.
7. Optional analytics or audit events are published asynchronously through an outbox or another durable mechanism.

Do not call an external reputation provider while holding a database lock. If validation is slow, perform it before the short transaction or use a clearly modelled asynchronous moderation state.

### Trace the redirect path

1. A visitor requests a short code.
2. The edge or redirect service checks a cache.
3. On a cache hit, it validates the cached state according to the freshness policy and returns the redirect response.
4. On a miss, it reads the authoritative mapping or an appropriately consistent replica.
5. It checks expiry and disabled status.
6. It returns the chosen redirect response and publishes a click event asynchronously if the product requires analytics.
7. Analytics workers aggregate events later.

The redirect service should not wait for a dashboard counter update. If analytics is temporarily unavailable, the product may continue redirecting and record an event-loss or delayed-processing metric. If event delivery must be durable for billing or regulatory reasons, that is a different requirement and needs a durable acknowledgment design.

### State the cache invalidation policy

Caching improves lookup latency and reduces database read load, but it can make a newly disabled link continue to redirect until the cache expires or is invalidated.

Choose a policy based on the business requirement:

| Requirement | Possible approach | Cost |
|---|---|---|
| Small bounded delay is acceptable | Short TTL and cache refresh on miss | Some stale redirects remain within the TTL |
| Disable must propagate quickly | Explicit invalidation plus short TTL as a safety net | More operational complexity |
| Strict immediate disable required | Consult an authoritative state or version check on each redirect | Higher latency and database load |
| Public immutable links | Longer cache TTL and immutable destination | Cannot easily change or revoke behavior |

Do not state “the cache is always correct.” State the maximum tolerated staleness and how the system behaves if invalidation is lost.

## Stage Five — Choose the Deep Dive

### Do not deep-dive everything

A 45-minute discussion cannot fully design storage, caching, analytics, global routing, security, disaster recovery and every API. Choose the area with the greatest expected user or business impact.

Use four questions:

1. **Impact:** If this part is wrong, how badly does the product or business suffer?
2. **Likelihood:** Is this a realistic failure under the stated workload?
3. **Uncertainty:** Do we lack evidence about how the design behaves here?
4. **Irreversibility:** Would changing this decision later be expensive or disruptive?

A practical prioritisation rule is to examine high-impact, high-uncertainty decisions first. In the baseline URL shortener, suitable deep dives include:
- how a hot short code is served during a viral event;
- how the system prevents duplicate codes;
- how a successful mapping is protected against data loss;
- how disable operations interact with cache invalidation;
- how analytics remains off the redirect critical path.

Tell the interviewer why you selected one:

> “The redirect workload is read-heavy, and a viral code can become a hot key. I’ll examine cache behavior and database fallback because this is where the assumed peak traffic could overwhelm the system.”

If the interviewer instead asks about durability, change focus:

> “The create path is low-volume, but acknowledged mappings must survive the stated failure model. I’ll examine write acknowledgment, replication and recovery because those directly define whether the product keeps its promise.”

### Deep dive should expose a mechanism

It is not enough to say, “We will use Redis.” Explain:
- what key is stored;
- who populates it;
- how a cache miss is resolved;
- how expiry or disable invalidation works;
- what happens if the cache is unavailable;
- whether the database is the source of truth;
- what metric reveals an unhealthy cache.

The same principle applies to a database. Name the query, index, uniqueness rule, transaction boundary and failure behavior that matter.

## Worked Example — A 45-Minute URL-Shortener Interview

This section walks through the exact session. The text in quotation marks is an example of what a candidate might say. Adapt the language to your own style; do not memorise it as a speech.

### Minute 0–5: clarify the product

**Prompt:** “Design a URL-shortening service.”

A candidate might begin:

> “I understand the core workflow as creating a short URL and redirecting visitors who open it. Before choosing the architecture, I want to confirm whether links can expire or be disabled, whether users are authenticated, and how important click analytics is.”

Suppose the interviewer gives these answers:
- anyone can open a short link;
- registered users can create links;
- links may have optional expiry;
- owners can disable their links;
- analytics is useful but not billing-critical;
- redirects are the dominant workload.

The candidate summarises:

> “I’ll include create, redirect, optional expiry and owner disable. I’ll keep detailed analytics asynchronous. I’ll assume one primary write region for the first design and will call out what changes if global write availability or zero data loss across a region becomes mandatory.”

This is a good stopping point. The scope is clear enough to proceed.

### Minute 5–10: state requirements and estimate

The candidate lists the critical user journeys and quality targets. Then they present the baseline assumptions:

| Workload input | Assumption |
|---|---:|
| New links | 10 million/month |
| Redirects | 100 million/day |
| Average redirect rate | About 1,157/second |
| Peak multiplier | 10× |
| Estimated peak redirects | About 11,570/second |
| Average create rate | About 3.86/second |
| Redirect/create ratio | About 300:1 |

The candidate says:

> “This is a read-heavy service. I will optimise the redirect lookup path, but I will not make mapping creation eventually consistent if the create API promises that a returned link is ready to use.”

They also note that the estimate is average traffic over a day and a month. Real traffic may be more bursty, so the peak factor must be tested.

### Minute 10–15: model APIs and data

The candidate proposes:
- POST /v1/links to create a mapping;
- GET /{code} to resolve a code;
- POST /v1/links/{code}/disable for an authorised owner.

The data record contains a unique code, destination, owner, creation time, optional expiry, disabled time and version.

They explain:

> “The unique constraint is the final protection against duplicate codes. The code generator can retry after a collision, but the generator alone cannot guarantee uniqueness.”

For redirect status, they ask whether destinations can be edited. If they can, a temporary redirect is a reasonable baseline because clients and caches should not treat the destination as permanently fixed. If destinations are immutable, a permanent redirect may be appropriate under a deliberate caching policy.

### Minute 15–23: draw the high-level architecture

The candidate draws the create and redirect paths, then labels data ownership:
- API layer: authentication, validation and rate limits;
- link service: mapping creation and lifecycle;
- relational store: authoritative mapping and uniqueness;
- cache or edge layer: hot redirect lookups;
- outbox/queue: asynchronous click events;
- analytics consumers: aggregation and dashboards.

The candidate walks through one create request and one redirect request. They explain the cache-miss behavior and the disabled-link propagation window. They do not try to show internal classes or every deployment resource.

### Minute 23–35: deep dive into a hot redirect

The candidate chooses a viral code as the primary risk.

Suppose one influencer shares a link and a large fraction of requests target that same code. A naive cache design can still overload the database if the cache entry expires and thousands of requests all miss simultaneously. This is a cache-stampede problem.

A reasonable design discussion includes:

1. **Hot-key caching:** cache the code-to-destination mapping close to visitors, where policy permits.
2. **Request coalescing:** allow one request to refresh a missing key while concurrent requests wait for or reuse that result.
3. **TTL jitter:** vary cache expiry slightly to reduce synchronized expiration across many keys.
4. **Stale-while-revalidate where safe:** serve a previously valid mapping while refreshing in the background only if the product's disable/expiry policy permits the bounded staleness.
5. **Negative caching:** briefly cache a not-found response to reduce repeated abusive lookups, with a short TTL so newly created codes become visible.
6. **Load shedding:** protect the database with rate limits, bounded concurrency and circuit breakers when it is unhealthy.
7. **Fallback:** if the cache is unavailable, query the primary or a read path with capacity for the fallback. Do not assume the database can absorb the full unthrottled edge workload.

They add:

> “The cache improves speed but does not own the mapping. If a customer disables a link, we need an invalidation signal and a short fallback TTL. The allowed staleness is a product requirement.”

This is a useful deep dive because it links a concrete workload pattern to a real failure mode and a measurable mitigation.

### Minute 35–41: explain trade-offs

The candidate summarises the options:

| Decision | Chosen approach | Alternative | Consequence |
|---|---|---|---|
| Mapping store | Relational database with unique code key | Distributed key-value store | SQL constraints and simple transactions versus a more specialised distributed lookup path |
| Redirect speed | Cache plus authoritative fallback | Always query database | Lower read load and latency versus invalidation complexity |
| Analytics | Async queue/consumer | Synchronous counter update | Fast redirect path versus delayed or best-effort analytics |
| Code allocation | Random Base62 with unique constraint | Encoded sequence | Harder casual enumeration versus a sequence that is easy to allocate but more predictable |
| Write topology | One primary writer | Multi-region writes | Simpler uniqueness versus greater coordination complexity |

A good decision statement has five parts:
- recommendation;
- assumption;
- reason;
- cost or downside;
- validation.

For example:

> “I recommend a relational primary with a cache for the baseline because creation is low-volume and the data model needs strong uniqueness. The cost is that the primary remains a write bottleneck and failover needs careful handling. I would validate it with peak create traffic, hot-key redirect tests, failover exercises and cache-invalidation tests.”

### Minute 41–45: summarise the design

A concise final walkthrough could be:

> “Registered users create short links through an authenticated API. The service validates the destination, generates a random code, and commits the mapping under a unique constraint before returning success. Visitors open the code through an edge or redirect service. A cache serves popular mappings, while misses go to the authoritative store. Expired or disabled links are rejected under a documented cache-freshness policy. Click events are asynchronous so analytics does not block redirects. The main risks are viral hot keys, cache stampedes, stale disabled mappings and data loss during failover. I would test those with peak-load, hot-key, cache-invalidation and recovery exercises. The design assumes one primary write region; the stricter durability requirement would change the replication decision.”

That summary is more useful than repeating a list of technologies.

## Changed Assumption One — Redirect Traffic Increases by 10×

Now the interviewer changes one input:

**“A major campaign makes redirect traffic ten times higher than the original peak estimate.”**

The previous peak was approximately 11,570 redirects per second using the rounded baseline rate. A tenfold increase therefore gives approximately 115,700 redirects per second. Using the unrounded daily average produces about 115,740 redirects per second, as shown in the calculation below:

\[
11{,}570 \times 10 \approx 115{,}700\ \text{redirects/second}
\]

The average for 1 billion redirects/day is:

\[
\frac{1{,}000{,}000{,}000}{86{,}400}
\approx 11{,}574\ \text{redirects/second}
\]

A 10× peak multiplier gives approximately 115,740 redirects/second.

What changes?

**What remains the same**
- the mapping must still be unique;
- a successful create must still meet its durability promise;
- disabled and expired link semantics still matter;
- analytics should remain outside the latency-sensitive redirect response.

**What needs more attention**
- edge distribution and regional cache hit ratio;
- hot-key behavior for viral links;
- cache stampede prevention;
- database fallback capacity;
- rate limits and overload behavior;
- observability at p95 and p99, not only average latency.

A candidate might say:

> “I would first measure how much of the redirect traffic can be served from edge caches under the product's freshness rules. If a high hit ratio is realistic, the origin sees a much smaller fraction of the total traffic. I would not simply multiply the database size or add more database replicas without checking the cache behavior and hot-key distribution.”

If the byte or request hit ratio is 95%, the origin may receive roughly 5% of cacheable traffic in the simplified steady-state example. But a request hit ratio is not automatically a byte hit ratio, and a miss during a hot-key event can still create a spike. Measure both the total edge request rate and origin request rate.

The deep dive may shift from ordinary cache lookup to:
- multi-region edge placement;
- cache invalidation and stale response policy;
- hot-key partitioning or request coalescing;
- capacity protection when cache infrastructure fails;
- load shedding and graceful degradation.

Do not propose a global distributed database just because redirect traffic grew. Redirects are reads, and the mapping store may remain a small write system if caches absorb the lookup demand.

## Changed Assumption Two — Durability Becomes Much Stricter

The interviewer now says:

**“A successful create response must never be lost, even if the entire primary region fails.”**

The original assumption protected acknowledged writes against a node or zone failure. The new requirement is stronger: it explicitly includes a regional disaster and asks for zero data loss for an acknowledged mapping.

The candidate should first clarify the exact promise:
- Does “never be lost” mean RPO = 0 for the failure of one region?
- Is higher create latency acceptable?
- May creation pause if another region cannot participate?
- Is the service allowed to have one write leader or does it require active multi-region writes?
- What is the required recovery time (RTO)?

**Recovery point objective (RPO)** is the maximum acceptable amount of data loss measured in time. RPO = 0 means the system must not lose acknowledged writes for the failure scenario covered by the requirement. **Recovery time objective (RTO)** is the target time to restore service after a disruption.

A candidate might explain:

> “An asynchronous replica in another region can lag behind the primary. If the primary region is lost before replication catches up, some acknowledged mappings may be missing. That does not meet a zero-RPO regional-failure requirement.”

Possible approaches:

| Option | Durability behavior | Cost or limitation |
|---|---|---|
| Primary plus asynchronous cross-region replica | Lower latency; a regional disaster may lose recently acknowledged writes | Does not guarantee RPO 0 |
| Synchronous replication across availability zones | Can protect against selected zone failures | Does not by itself protect against whole-region loss |
| Cross-region synchronous quorum or consensus | Can require an acknowledged write to reach a durable quorum across failure domains | Higher write latency and more complex availability behavior |
| Partitioned regional ownership | Each region owns a subset of codes or tenants | Avoids some global coordination, but requires routing and failover ownership rules |

For a strict zero-RPO regional requirement, the design needs a commit protocol or quorum that ensures an acknowledged mapping is durably committed across the required failure domains before success is returned. The service may be unable to acknowledge writes during a network partition if it cannot prove the durability condition.

This is a trade-off, not an implementation detail to hide. Stronger durability can increase write latency and reduce write availability during certain failures. The right design depends on whether the business values uninterrupted creation or the guarantee that an acknowledged link will not be lost.

Backups are still necessary, but backups alone do not provide zero-RPO failover. A backup is a recovery source; it is not necessarily current enough to contain every acknowledged write.

The candidate should also distinguish the write and read paths. Redirect traffic can continue to use replicated or cached read paths if the product permits, while link creation may pause when the system cannot meet the durability guarantee. The system should communicate this behavior explicitly rather than silently weakening the promise.

## How to Communicate Trade-offs Clearly

A design discussion should use a repeatable sentence structure:

**“I recommend [option] because [requirement or evidence]. This assumes [assumption]. The downside is [cost or risk]. I would mitigate it by [control] and validate it with [test or metric].”**

Example:

> “I recommend caching popular redirect mappings at the edge because redirect traffic is much higher than creation traffic. This assumes the product can tolerate a short, explicit staleness window for disabled links. The downside is that stale cache entries can continue redirecting after a disable action. I would use invalidation plus a short TTL and test the maximum disable-propagation delay.”

This is stronger than saying “Redis is fast” or “microservices scale better.” A technology name does not explain the requirement, mechanism or consequence.

### Compare alternatives without pretending one is always best

| Question | Option A | Option B | Decision driver |
|---|---|---|---|
| Store mapping | Relational database | Key-value store | Constraints, transaction needs and access pattern |
| Generate code | Random code | Encoded sequence | Predictability, allocation and collision handling |
| Serve reads | Cache plus database | Database only | Read load, latency and invalidation requirements |
| Process analytics | Async stream | Synchronous write | Accuracy, durability and redirect latency |
| Replicate writes | Async | Synchronous quorum | RPO, write latency and partition behavior |

The correct answer is conditional. Do not describe a trade-off table as a competition in which the more complicated option automatically wins.

### Explain uncertainty and confidence

Not every number in an interview will be known. State whether a value comes from the prompt, a calculation or a provisional assumption.

For example:
- “The prompt gives 100 million redirects per day.”
- “Dividing by 86,400 gives about 1,157 requests per second on average.”
- “I am assuming a 10× peak factor until we receive traffic distribution.”
- “I would validate the hot-key behavior with a workload test rather than treating the estimate as a benchmark.”

This makes the design reviewable. It also gives the interviewer a clear place to challenge the assumptions.

## Practical Activity — Complete a Timed Design and Self-Score

### Scenario

Design a URL-shortening service for a public product. Users create short links, visitors open them, and owners can disable links. Analytics is useful but is not used for billing.

Start with these assumptions:

| Input | Baseline |
|---|---:|
| New links | 10 million/month |
| Redirects | 100 million/day |
| Peak factor | 10× |
| Durability | Acknowledged mappings survive one node or zone failure |
| Regions | One primary write region |
| Analytics | Asynchronous and best effort |
| Link management | Owner can disable a mapping |

Complete the design in 45 minutes. At minute 30, introduce both changes:
1. redirect traffic grows by 10×;
2. acknowledged mappings must survive total loss of the primary region with RPO = 0.

### Required deliverables

**Discovery notes**
- actors and user journeys;
- functional requirements and exclusions;
- quality targets and their measurement windows;
- assumptions and questions that remain open.

**Workload sheet**
- average create requests/second;
- average redirects/second;
- peak redirect rate;
- redirect-to-create ratio;
- approximate annual raw mapping volume;
- at least two caveats about the estimates.

**API and data model**
- create, resolve and disable contracts;
- data schema with uniqueness and ownership constraints;
- code-generation and collision handling;
- idempotency behavior for create retries.

**Architecture**
- context and container diagrams;
- create path and redirect path;
- cache behavior on hit and miss;
- async analytics path;
- one failure path for a cache or database outage.

**Deep dive**
- state why you selected the hot-key or durability problem;
- explain the mechanism, not merely the technology;
- show one alternative and why it was not chosen;
- list the measurements needed to validate the design.

**Changed-assumption response**
- recalculate the traffic;
- explain which components change and which invariants remain;
- compare asynchronous replication with cross-region synchronous durability;
- state what happens to create availability if the required quorum cannot be reached.

**Final summary**
- give a two-minute explanation of the design;
- identify the three largest risks;
- identify the most important unresolved assumption.

### Self-scoring rubric

| Criterion | Weight | Strong evidence |
|---|---:|---|
| Discovery and scope | 15% | Focused questions; assumptions and exclusions are visible |
| Requirements and workload | 15% | Correct arithmetic; averages and peaks are distinguished |
| API and data model | 15% | Clear contracts, unique code rule and ownership |
| Architecture and paths | 15% | Components have responsibilities; create and redirect paths are traceable |
| Deep dive | 15% | Real mechanism, failure case and reason for selection |
| Trade-off communication | 15% | Recommendation, alternative, downside, mitigation and validation |
| Adaptation and summary | 10% | Handles both changed assumptions and gives a coherent conclusion |

Suggested interpretation:
- **85–100:** Strong, structured reasoning; remaining gaps are specific and testable.
- **70–84:** Sound foundation; one or two stages need more depth or clearer communication.
- **50–69:** Some useful components, but important assumptions, paths or trade-offs are missing.
- **Below 50:** Revisit the method and repeat the exercise with a simpler scope.

This rubric is a learning tool, not a hiring-company scorecard.

## Common Mistakes and Misconceptions

### Jumping to tools before understanding the product

This happens because technology names feel concrete. It fails because the same tool can solve different problems with different trade-offs. Ask which user journey, workload or quality requirement requires the component.

### Treating every feature as equally important

A design interview has limited time. Detailed analytics, custom aliases, administration screens and fraud workflows may be valid product features, but they are not all equally central to the redirect path. Prioritise by user impact and risk.

### Drawing boxes without request paths

A diagram with “API,” “database,” “cache” and “queue” does not explain the system. Label the main requests, data ownership, cache miss, failure response and asynchronous boundary.

### Giving numbers without showing the calculation

A request rate is meaningless unless the time unit and assumptions are visible. Show the division, explain the peak multiplier and state what the number excludes.

### Designing for average traffic only

Averages hide bursts and hot keys. Estimate peak traffic and identify uneven distribution. A service with 10,000 average requests per second may still fail if one key receives a large share of traffic.

### Assuming cache means consistency

A cache can serve stale data. Explain invalidation, TTL, maximum acceptable staleness and fallback behavior. If immediate disable is a requirement, a long cache TTL may be incompatible with the product.

### Choosing microservices as a default

More services add network calls, deployment boundaries, failure modes and operational cost. Begin with responsibilities and ownership. Separate deployable services only when scale, team ownership, fault isolation or independent evolution justify it.

### Calling asynchronous replication “zero data loss”

An asynchronous replica may lag. If the primary region fails before the latest writes arrive, acknowledged data can be missing. State the failure model and the RPO explicitly.

### Hiding the downside of a recommendation

Every meaningful architecture choice has a cost. A strong candidate names it and explains how to measure or mitigate it.

### Spending the whole session on one detail

A detailed code-generation algorithm is not useful if the interviewer never learns the requirements or request path. Keep the time budget visible and ask permission before a long deep dive.

### Treating the interview as a monologue

System design is collaborative. Check whether the interviewer wants a deeper explanation, state assumptions and invite correction. A disagreement is an opportunity to explain consequences, not a reason to become defensive.

## Knowledge Check

### 1. What should you ask before choosing a database?

**Answer guidance:** Clarify the core operations, data model, read/write ratio, query patterns, consistency requirements, uniqueness constraints, durability, scale, latency and operational constraints. You do not need every detail before proposing a provisional option, but you should know which requirements the database must satisfy.

### 2. How should you select a deep dive?

**Answer guidance:** Choose the issue with high user or business impact, realistic likelihood, meaningful uncertainty and potentially expensive consequences. State why it matters to the current design. A hot redirect key or a strict durability requirement may deserve attention before a secondary dashboard feature.

### Additional reasoning questions

3. Why is the average request rate not enough to size a redirect service?
4. Why must code uniqueness be enforced by the data store even if the generator uses random values?
5. What does the cache change about the disable-link consistency guarantee?
6. Why can asynchronous click analytics be acceptable for one product but unacceptable for billing-grade usage records?
7. What changes when an acknowledged write must survive total loss of the primary region?
8. Why is a backup not equivalent to zero-RPO synchronous replication?
9. What should a candidate do when the interviewer changes an important assumption after the architecture has been drawn?
10. What five parts should appear in a clear trade-off recommendation?

## Self-Assessment

Before moving to the next lesson, try to explain the method without reading the table:

- Can you clarify users, scope and critical behavior in five minutes?
- Can you distinguish a requirement from an assumption?
- Can you calculate average and peak request rates with units?
- Can you identify the core API and data invariants?
- Can you draw the create and redirect paths?
- Can you identify a meaningful deep dive and explain why you chose it?
- Can you state a recommendation, alternative, downside, mitigation and validation?
- Can you adapt the design when traffic or durability assumptions change?
- Can you finish with a concise summary and explicit open risks?

If the answer to any question is no, repeat the relevant stage with a smaller example before attempting a full timed exercise again.

## Glossary

| Term | Meaning |
|---|---|
| Architecture interview | A collaborative discussion about requirements, system structure, behavior and trade-offs |
| Functional requirement | A behavior or capability the system must provide |
| Quality attribute | A measurable or assessable property such as latency, availability, durability or security |
| Assumption | A provisional statement used when the prompt does not specify a value or behavior |
| Workload model | An estimate of traffic, concurrency, data growth and request distribution |
| Peak factor | A multiplier used to estimate a busy period from an average rate |
| Deep dive | A focused explanation of one consequential architecture problem |
| Trade-off | A choice that improves one property while adding cost or risk elsewhere |
| SLI | Service-level indicator; a measurement of user-relevant service behavior |
| SLO | Service-level objective; a target for an SLI over a defined window |
| RPO | Recovery point objective; the maximum acceptable data loss for a stated failure scenario |
| RTO | Recovery time objective; the target time to restore service after a disruption |
| ADR | Architecture decision record; a document explaining context, options, decision and consequences |
| Cache stampede | Many requests simultaneously attempting to load the same missing or expired cache entry |
| Request coalescing | Combining concurrent requests for the same missing data into one refresh operation |
| Idempotency | A property where retrying the same logical operation does not duplicate its side effect |
| Hot key | A key receiving a disproportionate share of requests |
| Source of truth | The authoritative store or service that owns a piece of data |

## Further Study and References

Use these primary references to deepen the method. They are frameworks and technical references, not a substitute for understanding the specific product brief.

1. [C4 model — Introduction](https://c4model.com/introduction): context, container, component and code views, and how diagrams support architecture communication.
2. [AWS Well-Architected Framework — Review process](https://docs.aws.amazon.com/wellarchitected/2025-02-25/framework/the-review-process.html): a consistent, constructive and lightweight architecture review process.
3. [AWS Well-Architected Framework — Overview](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html): quality dimensions and explicit trade-offs across operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability.
4. [Google Cloud — Architecture Decision Records](https://docs.cloud.google.com/architecture/architecture-decision-records): a practical ADR structure for context, requirements, alternatives and the chosen decision.
5. [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/): selecting user-relevant indicators and objectives.
6. [Google SRE Workbook — Implementing SLOs](https://sre.google/workbook/implementing-slos/): turning reliability expectations into measurable indicators and targets.
7. [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html): HTTP methods, status codes and redirect semantics used in the URL-shortener example.

## Status

- Specification: complete.
- Learner-facing manuscript: drafted; first-pass technical/editorial review completed on 2027-01-02; independent subject-matter review remains outstanding.
- Arithmetic cross-check: 10 million links/month is approximately 3.86 creates/second; 100 million redirects/day is approximately 1,157 redirects/second; a 10× peak is approximately 11,574 redirects/second. The 300-byte raw-record estimate gives approximately 3 GB/month before indexes, row overhead, replicas and backups.
- Durability review: the zero-RPO regional-failure discussion correctly distinguishes asynchronous replication from synchronous commitment across the required failure domains and notes the availability cost when the required quorum cannot be reached.
- Reference review: C4, AWS Well-Architected, Google Cloud ADR, Google SRE SLO and RFC 9110 references were checked. The AWS review-process reference now uses its official versioned documentation URL.
- Existing dedicated SVG: referenced once and explained in the lesson; XML parsing and rendered desktop/mobile inspection remain outstanding.
- Publication: not published.
- Website integration, deployment seed and live-site update: not performed.
- Completion still requires independent subject-matter review, full SVG XML parsing and rendered inspection, exhaustive link validation, repository checks, preview integration and live-site verification.
