---
lesson_id: SYSTEM-DESIGN-CH01-L12
title: "Chapter 12 — Network Edge and Infrastructure Components"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 55
order: 12
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-12-network-edge-and-infrastructure-components"
---

**Summary.** Two reasons. First, physics. Your users are spread across the planet.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what "the edge" means, and north-south vs east-west traffic,
- how DNS works in production as a traffic control point,
- DNS TTLs, routing policies, and why DNS failover is slow,
- what anycast is, conceptually,
- how a CDN actually works: edges, hits, misses, origins, cache keys, purging,
- why caching the wrong thing at a CDN is a security disaster,
- what origin shields and stale-while-revalidate do at the edge,
- the real difference between Layer 4 and Layer 7 load balancing,
- what an API gateway does that a load balancer does not,
- how reverse proxies, load balancers, and gateways overlap and differ,
- what a WAF is and what it cannot do,

---

# Chapter 12 — Network Edge and Infrastructure Components

In Chapter 11, you learned how to keep systems alive through failure: redundancy, failover, timeouts, circuit breakers, bulkheads, load shedding, backups, and recovery plans.

Now we zoom out and look at a part of the architecture we have been drawing for many chapters without fully opening it.

Every request from a user crosses a journey before it reaches your application code:

User → DNS → ... something ... → your server

In Chapter 2, that "something" was mostly invisible.

In Chapter 8, we introduced load balancers and reverse proxies.

In Chapter 7, we mentioned CDNs as caches near users.

In Chapter 11, we added rate limiting and firewalls to the picture.

This chapter opens the whole box.

You will learn each component that sits between users and your application servers, why it exists, what problem it solves, what happens if it fails, and when you should not add it at all.

These components are collectively called the edge of the system — the boundary where the public internet meets your private infrastructure.

## Why This Matters

Two reasons.

First, physics. Your users are spread across the planet. Light in fiber travels roughly 200 kilometers per millisecond. A user in India talking to a server in Virginia faces a round trip of about 200–250 ms before any software runs. TCP and TLS handshakes multiply that round trip. You cannot fix physics with better code. You fix it with placement — CDNs, edges, regional routing. Edge components are how architecture fights distance.

Second, exposure. The moment your service has a public address, it is scanned, probed, and attacked — automatically, continuously, by bots. The edge is where you decide what is allowed to reach your application at all: firewalls, WAFs, rate limits, private subnets. Most of the internet should never be able to touch your database. The edge is how you enforce that.

And a third, practical reason: interviews and incidents. "What happens when you type a URL" is a classic question, and the production answer is an edge story. When users report "the site is down," the fault is frequently at the edge — DNS, certificates, CDN config, WAF rules — not in your code. You cannot debug what you cannot name.

## Prerequisites

You should be comfortable with:

- IP addresses, domain names, DNS basics, ports (Chapter 2),

- HTTP, HTTPS, TLS, headers, status codes (Chapters 2 and 4),

- caching, cache keys, TTL, invalidation (Chapter 7),

- load balancers, reverse proxies, health checks, statelessness (Chapter 8),

- timeouts, rate limiting, failure-first thinking (Chapters 10 and 11).

If those are familiar, this chapter connects them into one production picture.

# Start With a Real-World Problem

TaskTracker has become a photo-heavy product used worldwide. Let us watch five problems appear, one per week, and let each problem demand its own component. We will not add a single box that a problem did not ask for.

Week 1 — Distance. The app runs in one US data center. Users in India complain images take forever. You measure:

- India user → US origin round trip: ~250 ms

- Cold connection: TCP handshake (1 RTT) + TLS handshake (1 RTT)

- + HTTP request (1 RTT) ≈ 3 × 250 = 750 ms

- ...before the first image byte even starts traveling.

A 2 MB photo then crawls across the ocean. The code is fast. The planet is slow. You need copies of content near users → CDN.

Week 2 — Origin drowning. 95% of your bandwidth is images, CSS, and JavaScript — the same files, millions of times. Your origin servers spend their network capacity shipping static bytes instead of running your API. You need someone else to answer the repetitive requests → again CDN, plus a reverse proxy for efficient static serving and connection handling at home.

Week 3 — Attack traffic. A bot flood sends 50,000 requests/second at your login endpoint, and a scanner finds your database's public IP and starts guessing passwords. Your app cannot tell bots from humans at that volume, and your database should never have been reachable at all. You need filtering before the app (WAF, rate limiting, DDoS absorption) and a network where the database has no public address (firewall / private subnet).

Week 4 — Many services. You now have Tasks API, Photos API, and Payments API. Mobile clients complain about calling three hosts with three auth schemes. You want one front door that checks tokens, applies quotas, and routes /tasks, /photos, /payments to the right service → API gateway in front of a Layer 7 load balancer.

Week 5 — Failover that isn't. You move the API to a new region and update DNS. Half the world keeps hitting the old region for a day. You learn the hard way that DNS is cached everywhere, TTLs are contracts, and DNS is a slow steering wheel, not a fast one.

Five problems, five lessons. The edge is not decoration. Every component is an answer to a specific pain — and every component is also a new thing that can break. This chapter teaches both halves.

# Intuition

Think of a large airport.

- The booking directory tells you which airport and terminal to go to. That is DNS: name → address. It is consulted before the journey, and its information can be stale if you printed it last week (TTL).

- Local ticket offices in your city sell the same standard tickets so you don't travel to the hub for routine things. That is a CDN: standard, shareable content served near you.

- The security checkpoint stops prohibited things before they reach the gates. That is the firewall and WAF: allow the acceptable, block the dangerous, occasionally annoy an innocent passenger (false positive).

- The check-in desk verifies your identity and documents once, then issues you a boarding pass. That is the API gateway: authenticate at the boundary, attach context, route you onward.

- Marshals direct arriving passengers to the shortest of several identical counters. That is the load balancer.

- The staff-only corridors and locked doors are your private subnets — the public never walks there.

- The receptionist who places outside calls on behalf of internal staff is NAT: insiders reach out; outsiders cannot dial in.

- And the campus itself, with its fences and internal signage, is the VPC with its route tables.

Nobody builds an international airport for a village airstrip. The art is matching the edge to the traffic — and this chapter ends with exactly that sizing discipline.

One vocabulary pair to carry through:

- North–south traffic: clients ↔ your system   (crosses the edge)

- East–west traffic:   service ↔ service       (inside your system)

CDN, DNS, WAF, gateway, load balancer: north–south tools. Service mesh (end of chapter): an east–west tool.

# Core Concept

## 1. The Edge, Defined

### Simple explanation

The edge is the set of components between the public internet and your application servers, plus the network boundary that decides what may cross.

### What lives there

| Component | One-line Job |
| --- | --- |
| DNS | Turn names into addresses; steer traffic coarsely |
| CDN | Serve cacheable content from locations near users |
| DDoS protection | Absorb/filter flood traffic before it reaches you |
| WAF | Inspect HTTP for attack patterns; block them |
| Firewall / security groups | Allow/deny network flows by address/port |
| Load balancer (L4/L7) | Distribute traffic across healthy servers |
| Reverse proxy | Receive requests on behalf of servers; terminate TLS, route, log |
| API gateway | API-specific front door: auth, quotas, routing, transformation |
| NAT | Let private machines initiate outbound connections |
| VPC/subnets/routes | The private network fabric all of this sits in |

### Practical use

When a request fails, walk this list in order. When designing, add items only when a requirement demands them (section 18 sizes this).

## 2. DNS in Production

Chapter 2 taught DNS as a phonebook. In production it is also a steering wheel — a coarse, cached, slow-reacting one.

### The resolution chain (conceptual)

- Browser cache → OS cache → Recursive resolver (ISP or public)

- → Root servers → TLD servers (.com) → Your authoritative DNS

- → Answer: A/AAAA/CNAME + TTL

Every layer may cache the answer for the TTL you set. You control the TTL; you do not control who obeys it perfectly (most do; some resolvers and clients over-cache).

### TTL is a contract

- TTL = 300 s    → changes propagate in ~minutes; more DNS queries

- TTL = 86400 s  → changes may take ~a day; fewer queries

Migration playbook (the Week-5 lesson, formalized):

- 1. Days before the move: lower TTL to 300.

- 2. Wait out the OLD TTL (24 h) so caches drain.

- 3. Make the change; propagation now ~5 min.

- 4. After stability: raise TTL again.

### DNS routing policies

Modern DNS services do more than one-name-one-IP:

| Policy | Behavior | Use |
| --- | --- | --- |
| Simple | One record set | Basics |
| Weighted | Split answers by weights (90/10) | Canary releases, gradual migrations |
| Latency-based | Answer with the region giving the user lowest latency | Global apps |
| Geolocation | Answer by user's geography | Data residency, regional products |
| Failover | Health-checked primary; switch answer to backup | Coarse DR steering |
| Multi-value | Return several healthy IPs | Client-side spread + rudimentary HA |

### DNS limitations you must respect

- Cached ⇒ slow failover. Even TTL=60 does not guarantee 60-second cutover everywhere. DNS failover RTO is minutes-to-hours, not seconds (Chapter 11: your RTO must be measured, and DNS alone rarely meets a tight one).

- No ports, no paths. DNS cannot route /payments or port 8080. That is L7's job.

- Health checks are from the DNS provider's viewpoint, not the user's — partial reachability (Chapter 10) can fool it.

- Clients pin answers. Long-lived connections ignore new DNS answers until they reconnect.

### Practical use

DNS is your first and coarsest control: choose regions, weight migrations, publish failover targets. Do fine, fast steering with load balancers and gateways behind it.

## 3. Anycast, Conceptually

### Simple explanation

Anycast means the same IP address is announced from many locations, and the internet's routing (BGP) delivers each user's packets to a nearby one.

- 203.0.113.10 announced from: Mumbai, Frankfurt, Virginia, São Paulo

- User in Mumbai → routed to Mumbai site (same IP!)

### Why it matters

- DNS-based geo steering depends on resolver location and caching; anycast steers at the network layer, per-packet-path, and fails over when a site withdraws its announcement — often faster than DNS.

- CDNs and DDoS networks lean on anycast: floods get spread across many sites instead of hitting one origin.

### Trade-off

TCP sessions can break if routes flap mid-connection (packets suddenly land at a different site). Modern deployments manage this carefully; you just need the concept and the "network-layer vs name-layer steering" distinction.

## 4. CDN: Content Delivery Network

### The problem it solves

Week 1 and 2: distance and repetitive bytes.

### Simple explanation

A CDN is a globally distributed cache. Providers run edge locations (PoPs) in many cities. Your content is cached there; users are steered to a nearby edge.

### Formal terms

- Edge / PoP: a caching site near users.

- Origin: your source of truth for content (app server or object storage).

- Hit: edge has a fresh copy → serves it; origin untouched.

- Miss: edge fetches from origin, caches per your rules, then serves.

### Flow

- User (Mumbai) → nearest CDN edge (Mumbai)

- HIT  → respond in ~20 ms RTT world

- MISS → edge → origin (US) → cache per Cache-Control → respond

- Next Mumbai user → HIT

### What controls caching

Your origin's headers are the contract (Chapter 7):

- Cache-Control: public, max-age=31536000, immutable   ← versioned static assets

- Cache-Control: public, max-age=60                    ← semi-static listings

- Cache-Control: private, no-store                     ← personalized/secret data

Plus CDN-specific controls: cache keys, TTL overrides, purge/invalidate APIs, surrogate keys/tags (purge "everything tagged product-123" in one call).

### Cache keys at the edge

The cache key decides what counts as "the same object." Typically: host + path + selected query params, optionally selected headers/cookies.

Two disasters to know:

- Key too small: you cache /api/me without user context → User B receives User A's profile. A data leak, not a bug. Personalized responses must be private, no-store (or keyed very deliberately).

- Key too big: you Vary: Cookie everything → every user's cookies make a unique key → hit rate collapses → origin drowns anyway.

### Origin shield

An extra CDN caching tier in front of your origin: all edges miss to the shield; only the shield misses to you.

100 edges MISS → 1 shield fetch → 1 origin fetch

Protects origins from miss storms and thundering herds at global scale (Chapter 7's stampede, at CDN scale).

### Stale-while-revalidate at the edge

Cache-Control: public, max-age=60, stale-while-revalidate=300

Edge may serve up-to-5-minute-stale content instantly while refreshing in the background — availability and latency over freshness, when the data may be stale (Chapter 7 honesty rule).

### What CDNs are bad at

- Highly personalized responses (uncacheable or dangerous).

- Instant global invalidation (purges take seconds-to-minutes; design versioned URLs so you rarely purge).

- WebSockets/long-lived streams (some support exists; not the classic use).

### Practical use

Static assets, images, video segments, public API GETs with short TTLs, downloadable files. Version filenames (app.8f3a2b.js) + long TTL + immutable beats purge workflows.

## 5. Reverse Proxy, in Production

Chapter 8 defined it: a server that receives requests on behalf of backends. In production it earns its place by doing the boring, universal work so your app doesn't:

| Job | Why at the proxy |
| --- | --- |
| TLS termination | Certificates in one place; app CPU freed |
| Connection handling | Buffer slow clients; keep app workers for real work |
| Compression (gzip/brotli) | Uniform, tuned once |
| Static file serving | Efficient sendfile paths |
| Routing by host/path | One entry, many backends |
| Request IDs, access logs | Uniform observability at the boundary |
| Header hygiene | Add X-Forwarded-For/Proto; strip hop-by-hop junk |
| Basic limits | Body size caps, timeouts, header limits |

Slow-client buffering deserves a note: without a proxy, a client on a terrible mobile link can hold an app worker for many seconds just uploading a body slowly. The proxy absorbs the slow bytes and forwards a complete, fast request inward. This is a bulkhead (Chapter 11) implemented as infrastructure.

Trust rule (recap from Chapter 8): only honor X-Forwarded-* from your known proxies; from anyone else they are attacker-supplied lies.

## 6. Load Balancer: Layer 4 vs Layer 7, Properly

Chapter 8 introduced both. Now the working distinction.

### L4 (transport)

Sees IPs, ports, TCP/UDP. Forwards connections (or packets). Does not parse HTTP.

- Client ──TCP──> L4 LB ──TCP──> Backend

- (one connection, spliced/forwarded; contents opaque)

- Pros: extremely fast, protocol-agnostic (any TCP: databases, gRPC, MQTT), can pass TLS through untouched (end-to-end encryption to backend).

- Cons: no path/host routing, no header logic, health checks are crude (connect succeeds ≠ app healthy), per-connection balancing (a long-lived connection pins its backend).

### L7 (application)

Parses HTTP. Balances per request, routes by path/host/header/cookie, rewrites, retries safe methods, injects IDs, terminates TLS, does real health checks (GET /health/ready).

- /api/tasks/*    → tasks-service pool

- /api/payments/* → payments-service pool

- Host: admin.…   → admin pool (stricter auth upstream)

- Pros: all the intelligent behavior above.

- Cons: more CPU, more config, more ways to misconfigure; TLS visibility means it can see plaintext (a security consideration, section 13).

### They compose

A common production stack is L4 in front, L7 behind (or a managed service that is both): L4 spreads across L7 proxy instances; L7 does per-request intelligence toward apps.

### Practical use

Choose L4 when you need raw throughput or TLS passthrough or non-HTTP protocols. Choose L7 when you need routing, retries, header logic, or HTTP-aware health. Most web systems want L7 at the app boundary.

## 7. API Gateway

### The problem it solves

Week 4: many services, many clients, duplicated cross-cutting work.

### Simple explanation

An API gateway is an API-aware front door: one entry point that authenticates, authorizes coarsely, rate-limits, routes, and sometimes transforms requests/responses for a family of services.

### Typical responsibilities

| Responsibility | Example |
| --- | --- |
| Authentication | Validate JWT signature/expiry once at the door |
| Coarse authorization | "This API key may call /photos but not /payments" |
| Rate limiting / quotas | 100 req/min per key; 429 + Retry-After |
| Routing & versioning | /v1/tasks → tasks v1 pool; /v2 → v2 pool |
| Request/response shaping | Add correlation IDs; enforce body limits; CORS |
| Aggregation (careful!) | One mobile call → fan out to 3 services → combined reply |
| Observability | Uniform access logs, metrics, traces at the boundary |
| Client contracts | API keys for partners, separate policies per client class |

### Gateway vs load balancer vs reverse proxy

They overlap; the honest table:

| Question | Reverse proxy | Load balancer | API gateway |
| --- | --- | --- | --- |
| Primary intent | Represent servers; connection/TLS/log hygiene | Spread traffic across healthy instances | Manage an API product: identity, quotas, contracts |
| Understands "an API client"? | No | No | Yes (keys, plans, scopes) |
| Typical layer | L7 | L4 or L7 | L7 |
| Can be the same box? | Often yes — one product may play all three roles |  |  |

Do not fight taxonomy wars. Name the responsibilities you need, then pick something that does them.

### Anti-patterns (important)

- Business logic in the gateway. Pricing rules, order workflows, domain validation belong in services. The gateway becomes a second monolith nobody can deploy safely.

- Fine-grained authz at the gateway only. "Can user 42 delete task 123?" requires resource ownership data — that check lives in the service (Chapter 4/14). Gateway does coarse gates; services do precise ones.

- Mandatory aggregation. Aggregation cuts client round trips but couples the gateway to product shapes and creates fan-out latency/failure coupling (Chapter 10). Use sparingly, or per-client "backend-for-frontend" layers later in the course.

- The gateway as SPOF. It is now on every request's path: it must be redundant, autoscaled, timeout-bounded, and load-shedding (all of Chapter 11 applies to the edge itself).

## 8. WAF: Web Application Firewall

### Simple explanation

A WAF inspects HTTP requests (and sometimes responses) for attack patterns and blocks or challenges them before your app sees them.

### What it checks

- Known attack signatures: SQL injection (' OR 1=1-- in a param), XSS (<script> in inputs), path traversal (../../etc/passwd), known exploit paths (/wp-admin probes on a non-WordPress site).

- Protocol anomalies: malformed headers, absurd sizes.

- Rate-based rules: >2,000 req/5 min from one IP → block for a while.

- Geo/IP allow-deny lists; bot management signals; managed rule sets updated by the provider.

### Where it sits

Usually at the edge (CDN/L7/gateway integrated), so bad requests die far from your servers.

### What a WAF is not

- Not a substitute for secure code. Parameterized queries, output encoding, authz — the WAF is defense in depth, a seatbelt, not the brakes.

- Not free of cost: false positives. A legitimate JSON body containing SQL-like text (a code-snippet pastebin! our Chapter 3 example) can trip a rule and block real users. Tuning, allowlists, and "count mode first, block later" rollouts are the operational reality.

### Practical use

Managed rule sets in count mode → review matches → block confirmed classes → per-path exceptions where the product legitimately looks suspicious.

## 9. Firewalls and Security Groups

### Simple explanation

Network-level allow/deny rules based on addresses, ports, and protocols — below HTTP. A WAF judges content; a firewall judges who may talk to whom at all.

### Security groups (cloud-style, stateful)

Attached to instances/services; stateful means return traffic for an allowed outbound/inbound flow is automatically permitted.

Least-privilege example for a three-tier app:

| Target | Allow Inbound From | Port |
| --- | --- | --- |
| Load balancer | 0.0.0.0/0 (the world) | 443 |
| App servers | LB's security group only | 8080 |
| Database | App servers' group only | 5432 |
| Cache | App servers' group only | 6379 |
| Admin SSH | Bastion/VPN group only | 22 |

Read that table as a security architecture: the internet can only touch 443 on the LB. Everything else is reachable only from the previous tier. The Week-3 database scanner finds nothing to connect to.

### Practical use

Default-deny; open the minimum; reference groups, not brittle IP lists, so autoscaling doesn't break rules. Audit rules like code (a 0.0.0.0/0 → 5432 line is an incident waiting).

## 10. VPC, Subnets, Route Tables

### Simple explanation

A VPC / virtual network is your private, isolated network inside a cloud. You carve it into subnets (IP ranges, usually per zone). Route tables decide where packets go.

### Public vs private subnet — the actual definition

A subnet is public if its route table sends internet-bound traffic to an internet gateway and its instances can have public addresses. It is private if it has no direct route to/from the internet.

- Internet

- |

- [Internet Gateway]

- |

- ┌────────────────┴─────────────────┐

- │ VPC 10.0.0.0/16                  │

- │                                  │

- │  Public subnet 10.0.1.0/24       │

- │   [Load Balancer]  [NAT GW]      │

- │        |                         │

- │  Private subnet 10.0.11.0/24     │

- │   [App servers]                  │

- │        |                         │

- │  Private subnet 10.0.21.0/24     │

- │   [Database]  [Cache]            │

- └──────────────────────────────────┘

- Inbound: world → IGW → LB (public) → app (private) → DB (private). Security groups enforce each hop's allow-list.

- Outbound from private apps (software updates, calling Stripe): via NAT (next section). The DB typically needs no outbound internet at all.

- Admin access: through a bastion host or VPN into the private network — never a public IP on the database.

### Practical use

This layout is the single highest-leverage security decision in a typical cloud system, and it is nearly free. "Private by default, public only at the door" is the rule.

## 11. NAT, Conceptually

### Simple explanation

NAT (Network Address Translation) rewrites addresses/ports on packets as they cross a boundary. The common cloud case: many private machines share one public IP for outbound connections.

### How outbound works

- App 10.0.11.5:51000 → api.stripe.com:443

- NAT rewrites source → 203.0.113.9:40001

- Reply comes to 203.0.113.9:40001 → NAT maps back → 10.0.11.5:51000

The NAT keeps a translation table. Outsider-initiated connections to 203.0.113.9 have no mapping → dropped. That is the "receptionist" property: insiders dial out; nobody dials in.

### The failure you will actually meet: port exhaustion

A NAT IP has ~65,536 ports per destination endpoint. If 200 app servers each open thousands of connections to the same database endpoint through one NAT:

200 × 400 = 80,000 > ~65k → new connections fail mysteriously

Symptoms: intermittent connect timeouts to one specific destination while everything else works. Fixes: more NAT IPs, connection pooling (Chapter 6!), or private connectivity that bypasses NAT for that destination. NAT is where Chapter 6's pooling advice becomes network reality.

## 12. TLS Termination Patterns

Where does encryption end? Four patterns, four trade-offs:

- A) Terminate at edge, plaintext inside private network

- Client ==TLS==> [LB/Proxy] --HTTP--> App

- + simplest, cheapest, full L7 features

- – inside traffic readable if network compromised; relies on VPC isolation

- B) Terminate at edge, re-encrypt to origin

- Client ==TLS==> [LB] ==TLS==> App

- + defense in depth; still L7-capable at LB

- + two cert domains to manage; more CPU

- C) L4 passthrough

- Client ==TLS=====================> App (LB never decrypts)

- + true end-to-end; LB can't see content

- – no L7 routing/headers/WAF at that hop; certs on every backend

- D) mTLS inside (often via mesh)

- Edge as B, plus both sides present certs service-to-service

- + strong identity + encryption east–west

- – certificate lifecycle machinery (rotation, trust bundles)

### Practical use

Small system: A is defensible inside a properly isolated VPC. Compliance-sensitive: B or D. Passthrough when the LB must not read content. Whatever you choose, automate certificate renewal (ACME/Let's Encrypt or managed certs) and alert on expiry 30 days out — Chapter 11's scheduled-failure lesson.

## 13. Geographic Routing and Data Residency

### Why route geographically

- Latency: serve users from a nearby region (DNS latency-based answers or anycast).

- Residency: laws/policies may require EU users' data to stay in EU regions. This is a requirement (Chapter 3), not an optimization — it constrains where you may store and process, and thus your whole data architecture (Chapter 6 shard-by-region hints).

- Failover: steer away from an unhealthy region — remembering DNS's slow, cached nature; tight RTOs need warmer standby paths than DNS alone.

### The catch that bites everyone

Geo routing gets the request to a nearby region; it does not magically make the data local. If EU users hit Dublin but every write still crosses to a Virginia primary, you saved little. Real geographic architecture is a data placement problem (replication, home regions, consistency — Chapters 6 and 10), of which routing is only the front door.

## 14. DDoS Protection, Conceptually

### Two families

- Volumetric / L3-L4 floods: raw packet/bandwidth floods (e.g., amplification floods). Your 10 Gbps link cannot out-muscle 1 Tbps. Defense: a network bigger than the attack — anycast absorption and scrubbing at provider scale, upstream of you.

- Application / L7 floods: plausible-looking HTTP requests (login spam, expensive-search spam). Defense: WAF rate rules, bot detection, challenges, caching (a CDN hit costs the attacker nothing to receive but costs you nothing to serve), gateway quotas, and Chapter 11 load shedding.

### Hide the origin

If attackers can reach your origin IP directly, they bypass the CDN/WAF entirely. Therefore:

- Origin security groups accept traffic only from the CDN/LB ranges (or a private link).

- Do not leak origin IPs (old DNS records, outbound email headers, error pages).

- Keep an origin-rotation plan if a leak happens.

### Practical use

For most teams: turn on the provider's DDoS layer, put everything behind CDN/LB, lock origin ingress, rate-limit expensive endpoints, and rehearse shedding. You are renting a bigger fire hose, not building one.

## 15. Service Mesh, Lightly (East–West)

### Simple explanation

A service mesh puts a small sidecar proxy next to every service instance. All service-to-service calls flow through these proxies, which enforce policy uniformly.

- [Service A] ⇄ [sidecar] ==mTLS== [sidecar] ⇄ [Service B]

- \                 /

- control plane (policies, certs, config)

### What it gives you

- Automatic mTLS and service identity (section 12-D without app code).

- Uniform retries, timeouts, circuit breaking at the infrastructure layer (Chapter 11 patterns, centrally configured).

- Traffic splitting for canaries; per-route metrics and traces for free.

### What it costs

- An extra proxy hop per call (latency, CPU).

- A distributed system under your distributed system: control plane upgrades, sidecar versions, debugging "is it the app or the proxy?"

- Real operational maturity required.

### The honest guidance

Three services and five engineers? You do not need a mesh; a gateway, good client libraries, and Chapter 11 discipline suffice. Fifty services, many teams, strict mTLS mandates? A mesh starts paying for itself. A mesh moves reliability policy from code to platform — it does not remove the need to understand the policy.

## 16. Cloud Mapping (Concept First, Names Second)

You now know the concepts; provider names are just labels. A short crosswalk so job posts and docs become readable:

| Generic concept | AWS example | Azure example | GCP example |
| --- | --- | --- | --- |
| DNS with routing policies | Route 53 | Azure DNS (+ Traffic Manager) | Cloud DNS |
| CDN | CloudFront | Azure CDN / Front Door | Cloud CDN |
| L7 LB / reverse proxy | ALB | Application Gateway | Cloud Load Balancing (HTTP/S) |
| L4 LB | NLB | Azure Load Balancer | Network LB |
| API gateway | API Gateway | API Management | Apigee / API Gateway |
| WAF | AWS WAF | Azure WAF | Cloud Armor |
| Virtual network / subnets | VPC | VNet | VPC |
| NAT egress | NAT Gateway | Azure NAT Gateway | Cloud NAT |
| Managed TLS certs | ACM | App Service certs / Key Vault | Managed certs |
| DDoS layer | Shield | DDoS Protection | Cloud Armor (DDoS) |

Do not memorize this table. Notice that every column has the same rows — the architecture is portable; the SKUs are not.

## 17. Which Edge for Which System?

The sizing discipline, so you never draw a cargo-cult diagram:

| System | Sensible edge |
| --- | --- |
| Internal tool, 50 users | DNS → one small LB/reverse proxy (TLS) → app in private subnet; DB private; backups. No CDN, no gateway, no WAF, no mesh. |
| Public content site | DNS + CDN (static) + managed TLS + basic WAF + LB → stateless apps → private DB |
| Public API product | Above + API gateway (keys, quotas, versions) + rate-based WAF rules + DDoS layer |
| Global media platform | Above + multi-PoP CDN with origin shield + geo/latency DNS + multi-region origins + origin hiding |
| Large microservices estate | Above + (evaluate) mesh for east–west mTLS/policy; per-service ingress where teams need it |

Every added box must cite the requirement it serves and the failure it introduces (Chapter 11's audit). If you cannot cite both, delete the box.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Edge | Components between internet and your apps |
| North–south / east–west | Client↔system traffic / service↔service traffic |
| PoP / edge location | A CDN site near users |
| Origin | The source the CDN fetches from |
| Cache key | What makes two requests "the same object" at a cache |
| Purge / invalidate | Remove cached content before TTL expiry |
| Surrogate key / tag | Label on cached objects for group purge |
| Origin shield | Extra CDN tier protecting the origin from misses |
| Anycast | Same IP announced from many sites; routing picks nearest |
| TTL (DNS) | How long an answer may be cached |
| Weighted / latency / geo / failover DNS | Answer-selection policies |
| L4 LB | Connection-level (TCP/UDP) distribution |
| L7 LB | HTTP-aware, per-request routing |
| Reverse proxy | Front server acting on behalf of backends |
| API gateway | API product front door: identity, quotas, routing |
| WAF | HTTP attack-pattern filter |
| Security group | Stateful instance-level network allow-list |
| VPC / VNet | Your isolated cloud network |
| Public / private subnet | Has / lacks direct internet routing |
| Internet gateway | VPC's door to the internet |
| Route table | Per-subnet "where do packets go" rules |
| NAT | Address/port translation; private→internet egress |
| TLS termination / passthrough / re-encrypt | Where encryption ends |
| mTLS | Both sides authenticate with certificates |
| DDoS scrubbing | Filtering flood traffic upstream |
| Origin hiding | Only edge ranges may reach origin |
| Sidecar / service mesh | Per-instance proxy + control plane for east–west policy |
| False positive (WAF) | Legitimate request blocked as an attack |

# Mental Model

- Name → Address        : DNS (cached, coarse, slow steering)

- Near → Far            : CDN / anycast (physics fix)

- Bad → Blocked         : DDoS layer, WAF, firewalls (exposure fix)

- One door → Many healthy servers : LB (L4 connections / L7 requests)

- API as a product      : Gateway (identity, quotas, contracts)

- Private by default    : VPC, private subnets, NAT out, SG allow-lists

- Encrypt with intent   : termination pattern chosen, certs automated

- East–west policy      : mesh only when scale/teams justify it

And the audit sentence for every box:

"Which requirement forces this component, and which new failure does it introduce?"

# Architecture Diagram

Evolution, with justification per stage (Weeks 1–5 made structural):

## Stage 0 — Naked origin (what not to ship)

[User] → [Public VM: app + DB, one IP, HTTP]

Every problem from the story lives here.

## Stage 1 — Name, TLS, one door

- [User] → DNS → [Managed LB/reverse proxy :443, TLS]

- |

- [App servers, private subnet]

- |

- [DB, private subnet, SG: apps-only]

Adds: cert automation, health checks, slow-client buffering, network isolation. New failures: LB config, cert expiry (automated), DNS TTL discipline.

## Stage 2 — Content near users

- [User] → DNS → [CDN] --miss--> [LB → apps / object storage origin]

- |

- hit → user (origin untouched)

Adds: latency fix, origin bandwidth offload, edge WAF/rate hooks. New failures: cache-key mistakes, purge lag, stale content, origin-IP leakage.

## Stage 3 — API product door

- [User] → DNS → CDN/WAF → [L7 LB] → [API Gateway]

- ├─ /tasks   → tasks pool

- ├─ /photos  → photos pool

- └─ /payments→ payments pool

Adds: one auth/quota/version surface; per-service routing; uniform edge logs/IDs. New failures: gateway as SPOF/overload point → make it redundant, bounded, shedding (Ch 11 applied to the edge).

## Stage 4 — Global, private, hardened

- [Anycast/Geo DNS + DDoS layer]

- /            \

- [Region A edge stack]   [Region B edge stack]

- |                        |

- VPC A (public LB tier /  VPC B (same shape)

- private apps / DB+NAT)   ...

- Origins accept ONLY edge ranges; DB never public; certs automated;

- cross-region data plan per Ch 6/10 (routing ≠ data locality!)

Each stage answered a stated pain; each stage's new failure modes are named. That is the whole discipline.

# Step-by-Step Request Flow

## Flow A — A production API call, end to end

`GET https://api.tasktracker.example/v1/tasks?status=open` from Mumbai; origin in Virginia.

- 1. DNS: resolver answers with latency-based record → nearest edge IP.

- (Cached? TTL honored? Failure here = "site not found", Ch 2.)

- 2. TCP+TLS to the NEARBY edge: RTT ~20 ms → handshakes ~60 ms total,

- not ~750 ms to Virginia. Physics paid locally.

- 3. DDoS layer: volumetric junk already absorbed upstream.

- 4. WAF: signature + rate rules pass this request.

- (Failure mode: false positive → 403 on legit traffic; tune/count-mode.)

- 5. CDN: /v1/tasks is per-user → Cache-Control: private, no-store → PASS-THROUGH.

- (A "hit" here would be a data leak — key design, Ch 7.)

- 6. Edge → origin over a REUSED warm connection (no per-request handshake).

- 7. L7 LB at origin: health-checked pool; picks app instance; injects X-Request-ID.

- 8. Gateway: validates JWT, applies per-key quota (429 if over), routes /v1/tasks.

- 9. App (private subnet): fine-grained authz (owner=42?), cache-aside, DB query

- with statement timeout; SGs ensured only LB could reach it.

- 10. Response outward: gateway adds quota headers; proxy compresses; edge forwards;

- user sees ~200 ms total dominated by the ONE ocean crossing, not three.

Every stage has a purpose, a failure, and a knob. That is how you should read any edge diagram — including your own.

## Flow B — Image download, hit vs miss

- GET https://cdn.example/img/p/123.v7.jpg   (versioned URL, max-age=1y, immutable)

- HIT (99% after warm):

- Mumbai edge has it → ~20 ms world → done. Origin cost: zero.

- MISS (first view in region):

- edge → origin shield (maybe HIT there) → object storage origin

- → cache at shield & edge → serve.

- Purge needed? Rarely: new image = new URL (v8). Purge is for emergencies,

- and it takes seconds–minutes globally — never design correctness on purge speed.

# Simple Example

A blog: 100,000 image views/day, 1 MB average.

- Without CDN: origin egress = 100 GB/day, every viewer pays full-distance RTTs.

- With CDN at 95% hit: origin egress = 5 GB/day (20× less),

- most viewers ~20–40 ms from edge.

Two headers did most of the work: versioned URLs + public, max-age=31536000, immutable. Total new infrastructure: none you operate — you rented the CDN. This is the cheapest big win in edge engineering.

# Practical Example

Global photo platform (our Chapter 3 numbers): 2M DAU, ~3 TB/day of image views, uploads ~60 GB/day, auth-heavy API.

Edge design, requirement by requirement:

- Latency for views → CDN, versioned image URLs, long TTLs; origin shield so 100 PoPs don't stampede storage (Ch 7).

- Origin bandwidth → 90% view hit rate ⇒ origin serves ~300 GB/day, not 3 TB (Ch 3 math, now realized).

- Uploads → not through the API edge: presigned direct-to-storage uploads (Ch 4/9), API only records intent + completion; keeps big bytes off gateway/LB paths.

- API → gateway with JWT validation + per-key quotas; per-user responses private, no-store at CDN (pass-through only).

- Security → WAF managed rules (count→block), rate rule on login; SGs: storage/API origins accept only edge ranges; DB private, apps-only; NAT for egress with pooling to avoid port exhaustion.

- TLS → managed certs at edge, re-encrypt to origin (pattern B) for defense in depth.

- Availability → geo/latency DNS across two regions, with the Chapter 11 caveat: DNS failover is minutes-scale; data replication plan (Ch 6) sets the real RPO/RTO.

- DDoS → provider layer + origin hiding + shedding plan.

Notice what is absent: no service mesh (a handful of services), no aggregation layer, no exotic routing. Requirements drew this diagram, not fashion.

# Scaling Example

Where edge capacity actually comes from:

- Hit-rate leverage (dominant): origin load ≈ traffic × miss-rate. 10,000 rps at 95% hit = 500 rps origin. Improve keys/TTLs before buying origin servers (Ch 7 arithmetic, now at the edge).

- Handshake amortization: edge↔origin connection reuse turns per-user handshakes into a few warm pipes; TLS CPU concentrates at edges built for it.

- Fan-in protection: origin shield collapses N-edge misses into ~1 fetch per object per TTL — global stampede control.

- Absorption: anycast + provider scrubbing spreads floods across sites; your origin never negotiates with the flood.

- The new bottleneck moves inward: once the edge is right, the next limit is usually the DB (Ch 6) or a hot key (Ch 7) — measure per-stage (Ch 3 budgets) so you scale the true culprit.

Cost note: CDN egress is typically far cheaper than origin egress, and origin egress is often the priciest line in a media bill — hit rate is a financial metric too.

# Failure Scenario

Detect / mitigate / recover / degrade, edge edition (Ch 11 habit):

1. DNS mischange / provider outage. Site "not found" though servers are healthy. Detect: external synthetic checks from many networks. Mitigate: change process (lower TTL first, review), secondary DNS provider for critical domains. Degrade: nothing app-side helps — this failure is above your app; treat DNS as a Tier-1 dependency with its own runbook.

2. CDN caches personalized data. User B sees User A's /api/me. Detect: canary accounts + cache-key audit. Mitigate: kill-switch purge + set private, no-store at origin and CDN default-deny for API paths. Recover: purge, fix keys, add regression test asserting no shared-cache storage of user paths. This is a security incident, not a cache bug.

3. Expired certificate. Every client refuses TLS. Detect: expiry alerts at T-30/T-7 (a scheduled failure). Mitigate: automated renewal; recovery: issue+deploy cert. No graceful degradation exists — prevention is the entire game (Ch 11).

4. WAF false positive wave. Legit pastebin/JSON posts blocked after a rule update. Detect: 403 spike correlated with rule change; user reports. Mitigate: rule → count mode / path exception; recover: tuned rule; lesson: rollout rules in count mode first.

5. Gateway overload / SPOF. One gateway instance saturates; all APIs fail together. Mitigate: gateway is stateless+redundant+autoscaled with its own timeouts/breakers/shedding — Chapter 11 applied to the door itself. Degrade: per-client quotas protect the many from the few.

6. Origin unreachable; edges healthy. Static content fine (hits), dynamic 5xx. Degrade: stale-while-revalidate where honest; honest errors on writes; status page. Recover: origin failover per Ch 11; edges shield users from the blast meanwhile.

7. LB health-check flapping. Pool shrinks/expands; capacity oscillates. Same medicine as Ch 8/11: shallow liveness, sane thresholds, consecutive counts; don't let readiness depend on optional deps.

8. NAT port exhaustion. Intermittent connect timeouts to one destination (payments provider). Detect: NAT metrics (port allocation errors). Mitigate: pooling to that endpoint, more NAT IPs, or private link. A pure Chapter 6 lesson wearing a network costume.

9. Origin IP leaked; DDoS bypasses CDN. Origin saturates despite "we have DDoS protection". Mitigate: SG allow only edge ranges (should've been default); rotate origin IP; hunt the leak (old DNS, mail headers).

10. Geo-failover loop. Health check flaps; DNS swings users between regions; caches cold on each swing → latency spikes everywhere. Mitigate: hysteresis (require sustained failure), minimum dwell times; remember DNS is not a fast switch — warm standby paths for tight RTOs.

# Trade-Offs

1. CDN vs origin-only. CDN: latency+cost+DDoS wins; costs: staleness, purge lag, key-design risk, config surface. Public cacheable content: almost always yes. Personalized APIs: pass-through, not cache.

2. Gateway vs plain LB. Gateway adds identity/quotas/contracts — worth it for multi-client API products; for one first-party app, an L7 LB + app-level auth is simpler and one less SPOF to feed.

3. Central gateway vs per-service ingress. Central: uniform policy, one audit point, one blast radius. Per-service: team autonomy, smaller blast radius, policy drift risk. Org size and Chapter 13 boundaries decide, not taste.

4. TLS A vs B vs C vs D. Simplicity/CPU vs defense-in-depth vs passthrough opacity vs identity machinery. Pick per compliance and threat model; write the choice down; automate certs regardless.

5. DNS steering vs anycast vs L7 routing. DNS: cheap, coarse, cached-slow. Anycast: fast network-level, provider-dependent. L7: precise per-request, but only after traffic reaches you. Real systems layer all three at different granularities.

6. WAF strictness vs false positives. Stricter = fewer attacks through, more legit users blocked. Count-mode rollouts + per-path exceptions buy both.

7. Mesh vs libraries. Platform-uniform policy and mTLS vs an extra hop, a control plane, and debugging indirection. Below ~dozens of services, libraries+gateway usually win.

8. Edge features vs edge as Tier-1. Every feature you enable at the edge (WAF, gateway, geo rules) makes the edge more critical. Budget Chapter 11 discipline for the edge itself: redundancy, bounded work, shedding, drills.

# Common Beginner Mistakes

- Caching personalized responses at shared edges. The /api/me leak. Keys and private/no-store are security controls.

- Vary: Cookie (or per-user headers) on static assets. Hit rate → ~0; you built an expensive pass-through.

- Believing DNS failover is fast. TTLs + rogue caches + pinned connections ⇒ minutes–hours. Tight RTO needs warmer paths.

- Changing DNS without lowering TTL first. The Week-5 day-long split brain of traffic.

- Public database / 0.0.0.0/0:5432. The Week-3 scanner's gift. Private subnets + SG allow-lists are near-free.

- Trusting X-Forwarded-For from anyone. Spoofable unless stripped/set by your known proxies.

- Business logic in the gateway. The second monolith; deploy fear; ownership fog.

- WAF as the security strategy. Seatbelt, not brakes; and untuned rules block your users.

- "TLS terminates at LB, so we're encrypted" — while origins accept the whole internet. Termination pattern ≠ origin hiding.

- Manual cert renewal. A calendar invite is not a reliability mechanism.

- Mesh for three services. You adopted a distributed system to manage a distributed system you don't have yet.

- Drawing every box from every blog post. No requirement cited, no failure named — cargo-cult edge. Delete boxes until each one earns its place.

# Deep Dive

## Deep Dive 1 — TTL Migration Playbook, with Numbers

Current TTL 86,400; cutover Friday.

- Mon: TTL → 300 (answer content unchanged)

- Tue–Thu: old 24 h caches drain; resolvers now re-ask every ~5 min

- Fri: flip answer; ~95%+ of traffic follows within ~5–15 min

- Mon: TTL → 3600+ for steady state

Residual stragglers (pinned connections, over-caching clients) are why you keep the old origin serving/redirecting for a grace period. Migrations are overlaps, not switches.

## Deep Dive 2 — Cache-Key Anatomy

A deliberate key for a public, localized listing:

key = host + path + whitelist(query: page, sort) + whitelist(header: accept-language→bucketed{en,fr,other})
NOT in key: cookies, auth header, analytics params (strip them)

Two rules: whitelist, never blacklist (unknown params must not silently fork or poison keys), and normalize/bucket high-cardinality inputs (languages → few buckets) or hit rate dies. Personalized ⇒ not cacheable, full stop.

## Deep Dive 3 — Origin Shield Math

100 PoPs, object TTL 60 s, 10,000 rps spread evenly, cold object:

- No shield: up to 100 simultaneous origin fetches per expiry (per object)

- Shield:    ≤ ~1 fetch per TTL per object; edges miss to shield

That's Chapter 7's request-coalescing implemented as topology. Cost: an extra internal hop on misses; benefit: origins survive viral moments.

## Deep Dive 4 — L4 vs L7 on the Wire

L4: sees SYN → 203.0.113.9:443, picks backend, splices; TLS bytes are opaque; one client connection = one backend for its lifetime (long-lived gRPC streams pin!). L7: terminates TLS, reads GET /v1/tasks, per request picks a backend, can retry a failed idempotent GET on another instance, injects X-Request-ID. This is why "gRPC through an L4 LB doesn't balance well" — connections, not requests, are being balanced.

## Deep Dive 5 — Choosing a TLS Pattern, as a Threat Model

Ask: who might read the internal segment? Pattern A trusts VPC isolation + SGs; if your threat model includes compromised neighbors/insiders on the network, choose B or D. Compliance frameworks often mandate encryption in transit everywhere ⇒ B/D. Write the assumption next to the diagram; auditors and future-you both need it.

## Deep Dive 6 — NAT Port Math

One NAT IP → one destination (IP:port): ~64k usable ephemeral ports; TIME_WAIT holds ports after close.

3,000 new conns/s to same endpoint × 60 s TIME_WAIT ≈ 180k port-seconds > 64k ⇒ exhaustion

Fixes ranked: pool/reuse connections (Ch 6), add NAT IPs, private-link the destination. The symptom fingerprint — one destination failing, others fine — is the diagnostic gold.

## Deep Dive 7 — Packet Walk: Internet → Private App

- 1. Client → IGW (dest: LB public IP:443)

- 2. LB (public subnet) terminates TLS, picks app 10.0.11.5:8080

- 3. VPC local route delivers within VPC; SG(app) allows src=SG(LB):8080 ✔

- 4. App → DB 10.0.21.9:5432; SG(DB) allows src=SG(app) ✔

- 5. App → internet (updates): route 0.0.0.0/0 → NAT (public subnet) → IGW;

- NAT maps source; reply unmapped-inbound is impossible ✔

Five lines that explain 80% of "why can't my server reach X / why is X reachable?!" tickets.

## Deep Dive 8 — Gateway Aggregation, Costed

Mobile home screen needs user + unread-count + 3 recs:

- Client-direct: 3 RTTs (or 3 parallel) + 3 auth checks + chatty mobile radio

- Gateway /home: 1 client RTT; gateway fans out 3 east–west calls (fast DC network)

- Cost: gateway now knows "home screen" (product coupling); tail latency = slowest

- of 3 (Ch 10); needs per-call timeouts + partial-response policy

Rule: aggregate stable, high-value screens; always define partial-failure behavior ("recs missing → omit section", Ch 11 tiering) — never let aggregation make an optional dep Tier-1.

## Deep Dive 9 — Anycast vs Geo-DNS, Side by Side

|  | Geo/latency DNS | Anycast |
| --- | --- | --- |
| Steering layer | Name resolution | Packet routing (BGP) |
| Reaction to site loss | TTL-bound (minutes+) | Route withdrawal (often seconds) |
| Granularity | Per-resolver, cached | Per-path, live |
| Session stability | Stable per answer | Can flap mid-TCP (managed in practice) |
| Who runs it | You, at your DNS provider | Providers/CDNs mostly |

Use DNS for coarse policy (residency, region choice, weighted migrations); rely on anycast/edges for fast reachability. They complement; neither replaces L7 precision behind them.

# Active Learning Checks

## Think About It

Q: Why can't excellent code fix an India→Virginia latency complaint, and what can? A: ~250 ms RTT is fiber physics; handshakes multiply it. Placement fixes it: CDN hits locally, edge TLS termination nearby, warm edge↔origin pipes, regional origins for dynamic paths.

## Predict

Q: You set Cache-Control: public, max-age=3600 on /api/me (returns the caller's profile). What happens at the CDN? A: First user's profile is cached under a shared key; for up to an hour, other users receive it. A data breach via header. Correct: private, no-store.

## Find the Bottleneck

Q: CDN hit rate 40% on images; origin egress saturating; keys include all query params, and marketing appends ?utm_... uniquely per campaign. A: Key explosion — every utm variant is a distinct object. Strip/whitelist params; hit rate → 95%+; origin egress collapses ~10×+.

## Find the Failure

Q: Everything healthy; only connections to api.payments.com intermittently timeout from private subnets; NAT shows port-allocation errors. A: NAT port exhaustion to one destination (Deep Dive 6). Pool connections, add NAT IPs, or private-link it.

## Compare

Q: One first-party web app, one team: gateway or L7 LB + in-app auth? A: LB + in-app auth. No multi-client API product ⇒ gateway's identity/quota/contract value is low; skip the extra SPOF. Revisit when partners/mobile variants arrive.

## Design This

Q: Place components: (a) EU data must stay in EU; (b) static images slow in Asia; (c) DB password-guessing from internet; (d) three APIs, three auth schemes; (e) 1 Tbps flood. A: (a) geo DNS + EU region + residency-aware data placement; (b) CDN; (c) private subnet + SG apps-only (and rotate that credential!); (d) API gateway; (e) provider DDoS/anycast + origin hiding + L7 rate rules.

# Architecture Exercise

## Weak Design

[Users] → HTTP → [One public VM: app + PostgreSQL + uploaded files on disk]

Also: hardcoded IP in the mobile app; TLS "later"; DB listens on 0.0.0.0:5432; no CDN; admin SSH open to the world.

Task: produce a staged fix plan with justifications, not a box shopping list.

## Hints

Hint 1 — Requirements: availability target? audience geography? data sensitivity? These pick the stages you actually need.

Hint 2 — Architecture (door first): DNS name (kill hardcoded IP) → managed TLS at LB/reverse proxy → app private. Cert automation from day one.

Hint 3 — Isolation: VPC; public subnet = LB (+NAT); private = app; DB private, SG apps-only; SSH via bastion/VPN; files → object storage + CDN (Ch 5/7).

Hint 4 — Reliability/Scale: second app instance + health checks (Ch 8/11); CDN for images with versioned URLs; WAF count-mode; backups off-box (Ch 11); then stop — no gateway/mesh until a requirement appears.

## Improved Direction

- DNS → [Managed LB :443, auto-cert] → [App ×2, private]

- |                          ├─ SG: from LB only

- [CDN] ← object storage          └─ [DB private, SG apps-only]

- NAT for egress; bastion for admin; WAF(count→block); backups+drills

Each line cites its problem; each new failure (cert, cache keys, LB config) is named with its mitigation. That is a design, not a diagram.

# Design Exercise: Edge for a Global Media Platform

Problem: 5M DAU worldwide; ~10 TB/day image/video-segment views; authenticated API ~2,000 peak rps; uploads ~500 GB/day; EU residency for EU users; 99.9% availability; frequent press-driven spikes; modest team (6 engineers). Design the edge (data-layer internals are Chapters 6/10 territory — state your assumptions about them).

## Steps

1. Requirements → forces. Distance+10 TB/day ⇒ CDN mandatory. Residency ⇒ geo DNS + EU region + EU-only storage for EU users. Spikes ⇒ origin shield + shedding + autoscaled edge tiers. Small team ⇒ managed services; no mesh; minimal custom gateway logic.

2. Shape.

- [Geo/latency DNS + provider DDoS]

- ├── EU region edge:  CDN/WAF → L7 LB → Gateway → apps(private) → EU DB/storage

- └── US region edge:  same shape, US data

- CDN: versioned media URLs, long TTL, origin shield; API paths private/no-store

- Uploads: presigned direct-to-storage (bypass API edge); completion event → queue (Ch 9)

- Origins: SG allow only CDN/LB ranges; NAT egress; pooled provider connections

- TLS: managed certs at edge; re-encrypt to origin (pattern B)

3. Numbers check. 90% media hit ⇒ origin ~1 TB/day vs 10 TB — the business case for the CDN in one line. 2,000 rps API through gateway: stateless, ×3 instances + headroom (Ch 11 N+1), per-key quotas, login rate rule.

4. Failure plan (per Ch 11). Region loss ⇒ DNS steer (minutes-scale; state honest RTO) + cross-region data plan assumed from Ch 6 (async replicas ⇒ RPO=lag). Origin down ⇒ stale-while-revalidate on media (honest), honest API errors. WAF misfire ⇒ count-mode rollout + fast exception path. Certs ⇒ automation + T-30 alerts.

5. What we deliberately omitted. Service mesh (6 engineers, ~4 services); global active-active writes (residency + consistency cost, Ch 10); custom aggregation (start with per-service APIs; revisit a /home BFF later if mobile demands it).

## Hints (if solving first)

- Requirements: which bytes are shareable vs personal? That single split draws most of this diagram.

- Architecture: uploads through your gateway is the classic self-inflicted bandwidth wound — presign around it.

- Scaling: hit-rate and shield before origin servers; NAT/pooling for provider calls.

- Reliability: the edge is now Tier-1 — give it redundancy, budgets, shedding, drills.

Final solution: the shape above, with numbers and omissions defended. The omissions are the senior part of the answer.

# Practice Questions

## Conceptual

- Edge vs origin? 2. North–south vs east–west? 3. Why is DNS a slow failover tool? 4. TTL migration playbook steps? 5. Weighted vs latency vs geo vs failover DNS? 6. Anycast vs geo-DNS steering layers? 7. CDN hit vs miss vs pass-through? 8. What is a cache key; two ways to get it wrong? 9. Why is Vary: Cookie on assets bad? 10. What does an origin shield solve? 11. stale-while-revalidate at edge — when honest? 12. L4 vs L7: unit of balancing? 13. Why do long-lived gRPC streams pin L4 backends? 14. Reverse proxy's slow-client buffering benefit? 15. Gateway vs LB vs reverse proxy intents? 16. Two gateway anti-patterns? 17. WAF vs firewall vs secure code roles? 18. What is a WAF false positive; rollout practice? 19. Stateful SG meaning? 20. Public vs private subnet definition? 21. NAT's inbound vs outbound property? 22. NAT port exhaustion fingerprint? 23. Four TLS patterns and one trade-off each? 24. Why hide the origin; two leak vectors? 25. When does a mesh earn its cost?

## Scenario

S1. Mobile app hardcodes origin IP; you must migrate regions. Pain and fix? (No steering; app release cycle to change. DNS name + TTL discipline; keep old origin redirecting during grace.) S2. After enabling CDN, users see each other's dashboards. Cause, immediate action, permanent fix? (Shared caching of personalized data; purge+disable cache on API paths now; private,no-store + key audit + regression canaries.) S3. One destination intermittently unreachable from private subnets; NAT errors. (Port exhaustion; pool/add IPs/private-link.) S4. WAF update blocks a legit code-snippet endpoint. (False positive; count-mode/exception; staged rollouts.) S5. "We have a CDN" but origin saturates during a flood. (Origin IP reachable directly; SG allow only edge ranges; rotate IP; find leak.)

## Calculations

C1. 20 TB/day views, 92% hit ⇒ origin egress? (1.6 TB/day.) C2. RTT 240 ms; cold TCP+TLS1.3+HTTP ≈ 3 RTT ⇒ pre-byte wait? Near-edge RTT 15 ms? (~720 ms vs ~45 ms.) C3. 2,500 new conns/s to one endpoint via one NAT IP; 60 s port hold ⇒ steady ports? Verdict? (150k > ~64k ⇒ exhaustion; pool!)

# Interview Questions

Q1. "What happens when you type a URL — production version?" Direction: Ch 2 core, then edge stages with purpose+failure each: cached DNS w/ TTL & policy → nearest edge (anycast/geo) → DDoS/WAF → CDN hit-or-pass (keys!) → warm edge→origin pipe → L7 LB health/route → gateway auth/quota → private app → SG-guarded DB → response outward; name where latency and failures live.

Q2. "How does a CDN work and how do you invalidate?" Direction: PoPs, keys, TTL contract, hit/miss/shield; versioned URLs > purges; purge APIs/tags with propagation lag; never cache personalized; private,no-store.

Q3. "L4 vs L7 load balancing?" Direction: connections vs requests; passthrough vs termination; routing/health/retries at L7; gRPC pinning at L4; composition L4→L7.

Q4. "API gateway vs load balancer — when each?" Direction: intent table; identity/quotas/contracts vs distribution; anti-patterns (business logic, fine authz, SPOF); small system ⇒ skip gateway.

Q5. "WAF vs firewall vs secure code?" Direction: content patterns vs network allow-lists vs correctness; defense in depth; false-positive operations.

Q6. "Design public/private subnets for a three-tier app." Direction: the diagram + SG table + NAT egress + bastion; DB never public; near-free biggest security win.

Q7. "TLS termination options and trade-offs?" Direction: A/B/C/D with threat-model reasoning; cert automation; mTLS↔mesh link.

Q8. "Why is DNS failover slow, and what do you do for a 1-minute RTO?" Direction: TTL/caches/pinned conns; lower-TTL playbook for planned moves; warm standby + L7/anycast steering + rehearsed runbook for tight RTO; DNS as coarse layer only.

Q9. "How do you mitigate DDoS?" Direction: volumetric vs L7; provider absorption/anycast; origin hiding + SG edge-only; WAF rate rules; caching economics; shedding; rehearsal.

Q10. "When would you adopt a service mesh?" Direction: east–west mTLS/policy at many-services scale; costs (hop, control plane, debugging); libraries+gateway below that; policy knowledge still required.

# Self-Check

Can you:

- narrate the full production request path with a purpose and a failure per stage?

- run the TTL migration playbook and explain residual stragglers?

- design a CDN cache key (whitelist, bucketing) and explain the two disasters?

- explain gRPC-through-L4 pinning and the L4→L7 composition?

- fill the gateway/LB/reverse-proxy intent table from memory?

- draw the VPC diagram with SG allow-lists and trace one packet each way?

- diagnose NAT port exhaustion from its fingerprint and rank three fixes?

- choose TLS A/B/C/D from a stated threat model?

- explain why "we have a CDN" failed against a direct-to-origin flood?

- defend omitting a gateway or mesh for a given system?

Weak spots → reread: §2–4 (DNS/CDN), §6–7 (LB/gateway), §10–12 (network/TLS), Deep Dives 2, 4, 6, 7.

# DSA/Backend/Coding Connection

| Programming Concept | Edge Connection |
| --- | --- |
| Hash map / key design | CDN cache keys; whitelist = schema for keys |
| Consistent hashing | CDN/LB distribution across nodes |
| Trie / longest-prefix match | Route tables, path routing (/v1/tasks/*) |
| State machine | TCP/TLS handshakes; connection lifecycle |
| Token bucket | WAF/gateway rate rules (Ch 11 code exercise) |
| Queue / buffering | Proxy slow-client buffering; backpressure at doors |
| Memoization + TTL | Edge caching, stale-while-revalidate |
| Middleware chain | Proxy→gateway→app handler pipelines |
| Allowlist validation | SG rules; cache-key whitelists; WAF exceptions |
| Graph | Network topology; anycast/BGP paths; dependency maps |
| Serialization/parsing | Header rewriting; X-Forwarded-* trust boundaries |

Implement a token bucket (Ch 11) and a tiny reverse proxy that adds X-Request-ID and strips untrusted X-Forwarded-For — two small programs that make this chapter permanent.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what "the edge" means, and north-south vs east-west traffic,
- how DNS works in production as a traffic control point,
- DNS TTLs, routing policies, and why DNS failover is slow,
- what anycast is, conceptually,
- how a CDN actually works: edges, hits, misses, origins, cache keys, purging,
- why caching the wrong thing at a CDN is a security disaster,
- what origin shields and stale-while-revalidate do at the edge,
- the real difference between Layer 4 and Layer 7 load balancing,
- what an API gateway does that a load balancer does not,
- how reverse proxies, load balancers, and gateways overlap and differ,
- what a WAF is and what it cannot do,

## Key Takeaways (recorded)

- The edge is where physics, exposure, and product contracts meet your code.
- DNS turns names into addresses and steers coarsely — cached, TTL-bound, slow to fail over; migrate with the TTL playbook; policies (weighted/latency/geo/failover) are your first control, never your fastest.
- Anycast steers at the routing layer; CDNs and DDoS networks live on it.
- CDNs fix distance and repetitive bytes: keys, TTLs, versioned URLs, shields, stale-while-revalidate — and the cardinal rule: never shared-cache personalized data.
- Reverse proxies and LBs concentrate TLS, connection hygiene, buffering, routing, health; L4 balances connections, L7 balances requests; they compose.
- API gateways manage the API-as-product: identity, quotas, versions, uniform observability — no business logic, no sole fine-grained authz, never a SPOF.
- WAFs, firewalls, SGs, VPCs, private subnets, NAT implement "private by default, public only at the door"; NAT's port math is Chapter 6 pooling in network form.
- TLS patterns are threat-model choices; certificates are automated or they are outages.
- Geo routing serves latency and residency — but locality of data is the real architecture.
- DDoS defense rents bigger pipes and hides origins.

