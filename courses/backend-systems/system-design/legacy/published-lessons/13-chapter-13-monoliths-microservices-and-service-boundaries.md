---
lesson_id: SYSTEM-DESIGN-CH01-L13
title: "Chapter 13 — Monoliths, Microservices, and Service Boundaries"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 50
order: 13
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-13-monoliths-microservices-and-service-boundaries"
---

**Summary.** Two failure stories, both real patterns you will meet in industry.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- what a monolith actually is, and why "monolith = bad" is a myth,
- the genuine pains that appear when monoliths grow,
- what a modular monolith is and why it is the right default for most teams,
- what microservices actually are — independence, not smallness,
- the two prices of microservices: network reality and organizational machinery,
- what bounded contexts are and how to find service boundaries,
- the "four alones" independence test for a candidate service,
- why each service must own its data, and why a shared database is an anti-pattern,
- synchronous vs asynchronous service communication, and how to choose,
- why distributed transactions are hard, and how sagas replace them,
- compensation, saga isolation gaps, and semantic locks,

---

# Chapter 13 — Monoliths, Microservices, and Service Boundaries

In Chapter 12, you learned how to design the edge of a system: DNS, CDNs, load balancers, gateways, firewalls, and private networks. You can now control what reaches your application and how.

This chapter turns inward and asks a question that generates more arguments than almost any other in software:

Should the application itself be one big program, or many small services?

You have already seen hints of both worlds. Chapter 9's queues decoupled workers from APIs. Chapter 10 warned you that every network hop adds partial failure. Chapter 11 gave you tools to survive those failures. Chapter 12's gateway routed /tasks, /photos, /payments to different services — as if the decision to have separate services was already made.

It is not already made. It is the decision this chapter teaches you to make.

Let me state the thesis up front, because the industry often teaches the opposite:

Microservices are not automatically better. They are a trade: you buy independence for teams and components, and you pay for it with network failure, distributed data problems, and operational machinery. If you do not need the independence, you are paying the price for nothing.

The goal is not to make you pro-monolith or pro-microservices. It is to make you able to look at a system, a team, and a set of requirements, and justify the architecture — including the justification for keeping things together.

## Why This Matters

Two failure stories, both real patterns you will meet in industry.

Story A — the premature split. A three-engineer startup builds a task app as twelve microservices because a conference talk said so. Adding one field to a task now touches five repositories, three event schemas, and a deploy ordering document. A user-facing bug takes two days to trace because nobody wired up distributed tracing. All twelve services share one database anyway, so every schema migration still requires a meeting. They have the costs of distribution with none of the independence. This is a distributed monolith, and it is the most common microservices outcome for small teams.

Story B — the monolith that earned its split. A forty-engineer company runs a well-structured monolith. It works — but every deploy carries twenty teams' changes in one train; one team's bad migration blocks everyone's release; the video-processing module needs expensive GPU machines while the API needs cheap ones, and scaling means replicating everything; a memory leak in reporting OOMs the checkout path. Here, specific, measurable forces are pushing pieces apart. Extracting those pieces — carefully, one at a time — buys real relief.

Same technology label ("microservices"), opposite judgments. The skill is telling the stories apart. Interviews probe exactly this: not "do you know microservices," but "when would you not use them, and why?"

## Prerequisites

You should be comfortable with:

- APIs, idempotency, versioning (Chapter 4),

- databases, transactions, schemas (Chapters 5–6),

- queues, events, outbox, sagas at intro level (Chapter 9),

- partial failure, timeouts, consistency trade-offs (Chapter 10),

- circuit breakers, bulkheads, degradation (Chapter 11),

- gateways and service discovery basics (Chapters 10 and 12).

This chapter uses those tools; it does not re-teach them.

# Start With a Real-World Problem

TaskTracker is now a business. Eight engineers, one codebase, one deployment, one PostgreSQL database. Inside the code there are clear areas: identity, tasks/projects, billing, notifications, and a media module that generates thumbnails and previews for attachments.

Three concrete pains arrive:

Pain 1 — Deploy contention. Billing ships a critical fix on Tuesday. To release it, they must deploy everything, including media's half-finished refactor. So releases become a scheduled "train": batch everyone's changes, deploy twice a day, and if anything is bad, roll back all of it. Twenty changes per train; one bad change punishes nineteen innocent ones. Mean time to ship a one-line fix: hours.

Pain 2 — Scaling mismatch. Thumbnail generation is CPU-heavy and bursty. The API is I/O-light and steady. To keep up with a media spike, ops replicates the whole application ×10 — paying for ten copies of billing, identity, and everything else just to get ten copies of the thumbnail code.

Pain 3 — Blast radius. A reporting query loads a huge result into memory. The process OOMs. Tasks, login, billing — all die together, because they share one process.

Now the temptation: "Split everything into microservices!"

But look closer. Each pain has a specific shape:

- Pain 2 is about one module with a different resource profile — and it is already asynchronous (Chapter 9 made thumbnailing a queued job). Extracting just that worker is a small, low-risk move.

- Pain 1 is about release independence — which might be solved by better CI, feature flags, and deploy discipline before any split.

- Pain 3 is about isolation — which bulkheads and separate worker pools (Chapter 11) can partly fix inside one process.

The mature response is not a philosophy. It is a sequence:

- Make the monolith modular (enforce boundaries in-process).

- Fix what process discipline can fix.

- Extract the ONE piece with the strongest, measured force (media workers).

- Re-evaluate. Extract again only when a new force justifies it.

That sequence — and the machinery to do the extractions safely — is this chapter.

# Intuition

Picture a restaurant kitchen.

One big kitchen, one head chef (the monolith). Ingredients are in one fridge (one database). The chef changes the whole menu at once (one deployment). Communication is shouting across the counter — instant, reliable (in-process calls). If the chef gets sick, the restaurant closes (blast radius). If ten customers arrive, you clone the entire kitchen, not just the grill station (scaling mismatch).

Specialized commissaries (microservices). One makes sauces, one bakes bread, one grills proteins. Each has its own fridge and its own schedule (data ownership, independent deploy). They coordinate by delivery contracts and phone calls (APIs and events) — which can be late, lost, or duplicated (Chapter 10). A dish that spans three commissaries needs a coordination protocol with undo steps (a saga): if the grill fails after the sauce was made, someone must cancel the sauce order (compensation). And you now need a logistics office, drivers, and tracking (platform team, CI/CD, tracing, on-call).

The commissaries win when the operation is big enough that independent schedules and specialized equipment outweigh logistics costs. For a six-table bistro, one good kitchen wins every time.

And one more intuition, which turns out to be a law: the kitchens will mirror your org chart. If you have one team, you will naturally build one kitchen. If you have three teams that never talk, you will build three commissaries with bad contracts between them. This is Conway's law, and we will use it deliberately rather than suffer it accidentally.

# Core Concept

## 1. What a Monolith Actually Is

### Simple explanation

A monolith is an application whose parts are deployed together as one unit. One build artifact, one release, one (logical) process type — typically replicated behind a load balancer, talking to one database.

[Clients] → [Load Balancer] → [Monolith ×N — all modules inside] → [One DB]

### What the label does not mean

- Not "badly structured." A monolith can be beautifully modular.

- Not "unscalable." Stateless monoliths scale horizontally fine (Chapter 8) — you just scale all of it together.

- Not "old." Most successful products start here, and many never need to leave.

### What it is genuinely great at

| Strength | Why |
| --- | --- |
| Simplicity | One repo, one deploy, one thing to debug |
| Local ACID transactions | Create order + decrement stock + write audit in one DB transaction (Chapter 5). This is a superpower distribution takes away. |
| Fast, reliable calls | In-process function calls: nanoseconds, no partial failure |
| Easy refactoring | Change a module interface and all callers atomically in one commit |
| Simple testing | End-to-end tests run in one process |
| Low ops burden | One pipeline, one dashboard, one on-call target |

### Practical use

For a small team, an unclear domain, or an early product, the monolith's superpowers (especially local transactions and atomic refactoring) dominate. Default to it. The burden of proof is on splitting.

## 2. The Real Pains of a Growing Monolith

These are the legitimate forces — the ones worth measuring before any split.

- Deploy contention. Many teams, one artifact → release trains, batched risk, coupled rollbacks (our Pain 1).

- Scaling mismatch. One module's resource profile (CPU/GPU/memory) differs wildly; you must replicate everything to scale one thing (Pain 2).

- Blast radius. One module's crash/leak/deadlock takes down all modules (Pain 3).

- Ownership blur. Everyone edits everything; no clear on-call boundary; reviews bottleneck.

- Technology lock-in. One runtime/version for all; upgrading a framework is a whole-org event.

- Build/test drag. CI time and test suites grow with the whole codebase, slowing every team.

### Practical use

Write down which pains you actually have, with numbers (deploys/week blocked, cost of mismatched replicas, incidents caused by cross-module blast radius). These numbers are your split justification — and your prioritization order. No numbers, no split.

## 3. The Modular Monolith: The Middle Path

### Simple explanation

One deployable application, but internally divided into modules with enforced boundaries: each module owns its tables, exposes an explicit interface, and other modules may only call that interface — never its tables, never its internals.

- [ Monolith (one deploy) ]

- ├─ identity   ── owns schema: identity.*

- ├─ tasks      ── owns schema: tasks.*

- ├─ billing    ── owns schema: billing.*

- ├─ media      ── owns schema: media.*

- └─ notifications ─ owns schema: notifications.*

- Rules (enforced by code review, package structure, or tooling):

- • cross-module calls go through the module's public interface

- • NO cross-module SQL / table reads

- • each module's events are published via an internal outbox

### Why this is the strategic default

- You get most of microservices' design benefits — clear ownership, bounded models, independent evolution of internals — without the network.

- Cross-module operations can still be local transactions when needed.

- Refactoring a boundary is a commit, not a migration.

- And crucially: a well-modularized monolith is a pre-cut microservices plan. When a force finally justifies extraction, the seam already exists. Extracting a module with a clean interface and its own schema is a project; extracting a ball of mud is an archaeology expedition.

### Practical use

Adopt this now, whatever your size. Enforce seams with package/module structure, internal APIs, schema-per-module, lint rules against cross-schema queries. "Modular first" is the single highest-leverage architectural habit in this chapter.

## 4. What Microservices Actually Are

### Simple explanation

Microservices are independently deployable services, each built around a business capability, each owning its data, communicating over the network via APIs and events.

- [Clients] → [API Gateway]

- ├─ Orders svc    → Orders DB

- ├─ Payments svc  → Payments DB

- ├─ Inventory svc → Inventory DB

- └─ Notify svc    → Notify DB

- ▲

- [Event bus] ← outbox publishers / consumers

### The defining property is independence, not size

"Micro" is a misleading name. A service can be sizable and still be a good service; a tiny service can be a terrible one. The test is whether it can live alone — the four alones:

| Alone | Question | If NO… |
| --- | --- | --- |
| Deploy alone | Can I ship my service without coordinating releases with others? | It's a module, not a service |
| Own data alone | Do I exclusively own my storage; others access via my API/events? | Shared-DB coupling (section 6) |
| Fail alone | If I'm down, do others degrade rather than cascade? (Ch 11) | Temporal coupling too tight |
| Scale alone | Can I add capacity for my load without replicating others? | No scaling benefit realized |

A candidate "service" that fails these tests is a distributed monolith fragment. Run this test on every box in every diagram you draw.

### The two prices

Price 1 — the network. Every former function call becomes Chapter 10: latency, timeouts, unknown outcomes, duplicates, partial failure. Every former transaction becomes a saga (section 9). Every former join becomes a cross-service query problem (section 11).

Price 2 — the organization. You now need, per service: CI/CD, infra-as-code, secrets, dashboards, alerts, runbooks, on-call — plus shared: tracing with correlation IDs, a service catalog, contract testing, a gateway/broker platform. This is real headcount. If you cannot staff it, you cannot afford the architecture (section 14's checklist).

## 5. Service Boundaries: Bounded Contexts

### The problem

Where do you cut? The worst cuts are technical ("a UI service, a DB service") or per-table CRUD ("TaskService, CommentService, LabelService" — our Story A). Those produce chatty chains and distributed monoliths.

### Simple explanation

Cut along business capabilities whose model and language are self-consistent — a bounded context: a region of the system where a word means one specific thing, with its own rules and data.

### The canonical example: "User" is not one thing

The same human is three different models in three contexts:

- Identity context   → User      { user_id, email, password_hash, mfa, sessions }

- Billing context    → Customer  { customer_id, user_id(ref), tax_id, plan, payment_methods }

- Notify context     → Recipient { user_id(ref), device_tokens, channels, quiet_hours, opt_ins }

Trying to build one god-User shared by all three is the classic mistake: every context's change becomes everyone's change; the model bloats; ownership vanishes. Bounded contexts say: let each context model the human as it needs, linked by a shared identifier, kept in sync by events (UserEmailChanged → billing/notify update their copies).

### How to find boundaries in practice

- Follow the business workflows and domain events. "Order placed," "Payment captured," "Restaurant accepted," "Driver assigned." Clusters of tightly-related events/commands suggest a context.

- Change-together = live-together. If two things always change in the same ticket, keep them in one service. Split along seams where change is independent.

- Data affinity. Entities that must be transactionally consistent together are strong candidates for one service (keeps local ACID).

- Team ownership. A service should map to one team's cognitive load and on-call (section 13).

- Volatility & scale isolation. Isolate the piece that changes fastest or scales differently (our media worker).

- Start coarse. Two or three services beat twelve. Merge is allowed; boundaries evolve as the domain teaches you.

## 6. Data Ownership: Database per Service

### The rule

Each service exclusively owns its data. No other service reads or writes its tables. Access is via the owner's API (for queries/commands) or its events (for copies).

### The anti-pattern: the shared database

- [Orders svc] ───┐

- [Payments svc] ─┼──→ [ ONE shared DB ]   ← coupling lives here

- [Inventory svc]─┘

Why this destroys the whole point:

- Schema is a hidden contract. Orders adds a column; Payments' ORM breaks. Every migration is a cross-team negotiation — you kept the deploy train, just moved it into the DB.

- No independent deploy (fails the four alones).

- No technology/scale freedom per service.

- Business rules bypass. Payments writes straight into Orders' tables, skipping Orders' invariants. Now nobody knows what's true.

The shared DB gives you microservices' network costs with monolith's coupling. It is the single most reliable predictor of a failed microservices effort.

### "But I need their data!"

Three legitimate patterns:

- API call for fresh, small reads (accept latency + availability coupling; Ch 11 protections).

- Event-carried copies. Owner publishes CustomerUpdated; you keep a local, clearly-labeled copy for your own reads/joins. Duplication is not a sin here — it's the design. You must accept lag and label freshness honestly (Ch 7/10).

- Read models / warehouse for cross-cutting queries and analytics (section 11).

Each datum has one source of truth (its owner); every copy has a freshness policy and a reconciliation story (Ch 5's polyglot persistence, now at service scale).

## 7. Communication: Synchronous

### What it is

Service A calls Service B and waits — REST/HTTP or gRPC (Ch 4). Request–response.

### When it's right

- You genuinely need the answer now to proceed (reserve stock before confirming; charge before shipping).

- Queries where staleness is unacceptable.

### What it costs

- Temporal coupling: B must be up at the moment A asks. A's availability becomes ≤ B's (Ch 11 series math).

- Latency chains: A→B→C→D adds up; tails multiply (Deep Dive 3).

- Cascade risk: B slow ⇒ A's pools fill ⇒ … (Ch 11's opening story, now inter-service).

### Non-negotiable protections (all from Ch 11, now mandatory)

Per-dependency timeouts inside a propagated deadline budget; bounded, jittered retries only on idempotent ops; circuit breakers; bulkheads per dependency; a designed fallback/degradation for each call. A synchronous call without this stack is an outage scheduled for later.

## 8. Communication: Asynchronous

### What it is

Service A publishes an event ("this happened") or sends a command ("do this") to a broker (Ch 9); consumers process when they can. A does not wait.

### What it buys

- Loose coupling: B down? Events buffer; B catches up. A's availability decoupled from B's.

- Buffering & independent scale (Ch 9).

- Natural fan-out: one OrderConfirmed → fulfillment, notifications, analytics, search-index — adding a consumer requires zero change to Orders.

### What it costs

- Eventual consistency — the UI must tolerate "processing…" states.

- Duplicates, ordering, lag, DLQs — all of Chapter 9's machinery, now load-bearing.

- Debugging difficulty — flows span time and services; tracing/correlation IDs are mandatory (section 15).

### Two styles of async coordination

- Choreography: each service reacts to events and emits its own; no central coordinator. Decentralized, easy to start; harder to see/monitor the overall flow; cycles and hidden coupling can creep.

- Orchestration: a saga orchestrator explicitly commands each step and handles failures. Clear flow, central monitoring; the orchestrator is a component you must make reliable.

Rule of thumb: choreography for simple 2–3 step reactions; orchestration once flows have branching, timeouts, and compensations (next section).

### The decision guide

| Need | Prefer |
| --- | --- |
| Answer required to proceed now | Sync (with full Ch 11 stack) |
| Fresh read, small | Sync query |
| "This happened" fact, many reactors | Async event |
| Deferrable/retryable work | Async command/job |
| Long-running, multi-step business flow | Async saga (orchestrated) |
| Fan-out to growing consumers | Async event |

Real systems are hybrid: sync where the user waits, async everywhere else. Our request flow below shows exactly that.

## 9. Distributed Transactions and Sagas

### Why the monolith's superpower breaks

"Create order + reserve stock + charge payment" was one ACID transaction. Across three services with three databases, there is no local transaction. Options:

2PC (recap Ch 10): a coordinator asks all to prepare, then commit. It gives atomicity but: coordinator is a SPOF; participants hold locks while waiting (blocking); a crash between phases leaves dangling prepared transactions; latency and availability suffer. Avoid for typical business flows.

### The saga

A saga is a sequence of local transactions, each with a defined compensating action that semantically undoes it if a later step fails.

- T1: Reserve inventory      C1: Release inventory

- T2: Charge payment         C2: Refund payment

- T3: Confirm order          C3: (mark cancelled / notify)

- Happy:  T1 → T2 → T3 → done

- Fail at T2:  T1 → T2✗ → C1 → order FAILED

- Fail at T3:  T1 → T2 → T3✗ → C2 → C1 → order FAILED

Compensations run backward from the last successful step. This is semantic undo, not ACID rollback: the refund is a new transaction; the reservation existed for a while and was visible.

### The isolation gap (the part beginners miss)

Between T1 and C1, stock was reserved — other users saw "unavailable." Between T2 and C2, money was charged. Sagas do not give isolation. You must design for intermediate states:

- Semantic locks / status flags: order is PENDING_PAYMENT, stock is RESERVED (pending) — UI and other logic treat these honestly, not as final.

- Timeouts: restaurant hasn't accepted in 5 min → auto-cancel saga, release reservation.

- Commutative/low-risk ordering: do the most likely to fail / hardest to compensate step early (charge before irreversible fulfillment).

### Compensations can fail too

Refund API down? Compensation must be retried with backoff, idempotent, and finally DLQ'd + alerted + reconciled (Ch 9/11). A saga engine persists its state so a crashed orchestrator resumes; a reconciliation job sweeps stuck sagas. "It compensates automatically" is only true if you built and tested the failure paths.

### Outbox is the backbone (recap Ch 9, now central)

Each step's local transaction writes its state and an outbox event atomically; a publisher relays to the bus. This is what makes "state changed" and "world informed" consistent across services. Every saga step, every event-carried copy, rides on outbox.

## 10. Cross-Service Queries and Reporting

"No joins across services" sounds fatal until you learn the three patterns:

- API composition. The page needs order + payment status + customer name → caller (or a composition layer/BFF) fetches from each owner's API in parallel, with per-call timeouts and partial-response rules (Ch 11 tiering: customer name missing? render without it). Fine for small fan-outs; tail latency = slowest call.

- CQRS read models (Ch 5, now fed by events). Subscribe to owners' events; build a denormalized, query-shaped store ("order search view"). Fast reads, no runtime coupling; lag is the price — label it ("updated seconds ago") and never use it for correctness-critical decisions.

- Warehouse/analytics. Owners export events/CDC to a warehouse; analysts join there, off the production path. Operational dashboards must not fan out queries across every service's DB (Ch 6's cross-shard storm lesson, at service scale).

Never solve reporting by granting cross-service DB access. That's the shared-DB anti-pattern wearing a BI costume.

## 11. Contracts and Versioning

In a monolith, a caller and callee change in one commit. Across services, they change independently — so the contract (API shape, event schema, semantics) is the product.

Rules that keep independence real:

- Backward-compatible by default: add optional fields; never remove/rename/retype in place; consumers use the tolerant reader (ignore unknown fields).

- Expand–contract for breaking changes: publish v2 alongside v1 → migrate consumers → verify v1 usage → retire v1 on an announced sunset (Ch 4 deprecation). Same for DB migrations inside a service: add column → dual-write/backfill → switch reads → drop old.

- Events are contracts too. OrderConfirmed's schema is depended on by strangers; version topics for breaking changes; additive evolution otherwise.

- Consumer-driven contract tests (lightly): each consumer publishes its expectations; provider CI runs them, so a breaking change fails the provider's build before deploy — the cross-repo safety net that replaces the monolith's atomic commit.

- Share contracts, not internals. A shared god-library of domain code re-couples services (upgrade lockstep = distributed monolith). Share thin, versioned schema/clients; duplicate business logic freely — duplication is cheaper than coupling here.

## 12. Teams: Conway's Law

"Organizations design systems that mirror their own communication structures." — Conway

If three teams build a compiler, you get a three-pass compiler. If your teams are siloed, your services will have bad contracts at the silo boundaries.

Use it deliberately (the inverse Conway maneuver): shape teams to the architecture you want.

- One service (or small group of related services) per team, end-to-end: build, run, on-call. "You build it, you run it" makes ownership real.

- Don't split finer than your teams. 3 engineers running 12 services = 4 on-call rotations per person — Story A's drowning.

- Platform team owns the paved road: gateway, broker, CI/CD templates, tracing, secrets, deploy tooling — so product teams pay a toll, not a construction cost, for the ops machinery.

- Team boundaries are boundary candidates: a seam nobody staffs is a seam nobody maintains.

## 13. BFF, Lightly

A Backend-for-Frontend is a thin, per-client-type composition layer (mobile-BFF, web-BFF) at the edge: it aggregates the 3–5 service calls a screen needs into one client-shaped response, with partial-failure rules. It's the disciplined version of Ch 12's "aggregation, careful!" — keep product-shaping here, business rules in services. Adopt when mobile/web needs genuinely diverge; skip for one client.

## 14. When Microservices Help vs Hurt

### They help when (most of these are true)

- Multiple teams need independent release cadence (measured deploy contention).

- Components have different scale/resource profiles (measured mismatch).

- Blast-radius isolation is a stated requirement (measured incidents).

- Domain boundaries are understood and stable (you've run the modular monolith a while).

- You can staff the maturity checklist below.

### They hurt when

- Small team, early/unclear domain (boundaries will be wrong; re-cutting distributed systems is expensive).

- The workflow is transaction-heavy and you'd saga-ify everything for no independence gain.

- Ops maturity is missing (no tracing, no per-team on-call, manual deploys).

- The split is per-table/layer, or motivated by fashion/résumé.

### The operational maturity checklist (gate before splitting)

- □ CI/CD per service; infra as code; automated rollback

- □ Centralized logs + metrics + distributed tracing with correlation IDs

- □ Service catalog with owners; on-call + runbooks per team

- □ Gateway/broker/secrets/deploy platform (paved road)

- □ Contract tests; schema/versioning discipline

- □ Ch 11 stack standardized: timeouts/retries/breakers/bulkheads/shedding

- □ Saga/outbox/DLQ/reconciliation patterns proven in at least one flow

Missing boxes? The modular monolith wins until you build them. This checklist is the honest answer to "are we ready for microservices?"

## 15. Observability Is Not Optional Here

One process gave you one stack trace. Ten services give you a distributed mystery unless you build:

- Correlation/trace IDs propagated through gateway → sync calls → event headers → consumers (Ch 9/12), so one user action is one trace across time and queues.

- Per-service golden signals (rate/errors/duration) + dependency maps + saga state dashboards (stuck sagas, DLQ depth, consumer lag).

- Contract/version dashboards (who still calls v1?).

If you can't answer "where did order 123 get stuck?" in minutes, you're not ready to split further.

## 16. The Strangler-Fig Migration Path

Named for the vine that grows around a tree until the tree is gone. Never big-bang rewrite. Extract incrementally behind the gateway (Ch 12):

- 1. Modularize in-process; pick the highest-force seam (e.g., media workers).

- 2. Build the new service beside the monolith; it owns its data (new store).

- 3. Gateway routes a slice: /media/jobs → new service; rest → monolith.

- 4. Migrate data expand–contract: backfill + outbox/CDC dual-run; verify parity

- (shadow traffic / dark-launch reads, compare outputs).

- 5. Shift traffic gradually (weighted routing, Ch 12 DNS/gateway); keep instant rollback.

- 6. Cut over writes; keep old module read-only for a grace period; then delete it.

- 7. Re-measure pains. Stop, or pick the next seam.

- [Clients] → [Gateway]

- ├─ 95% /api/*  → [Monolith (modules shrinking)]

- └─  5% /media/* → [Media svc + own store]   ← grow this %

Each extraction is reversible, evidence-driven, and bounded. The monolith shrinks; it is never "rewritten."

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Monolith | One deployable unit containing all modules |
| Modular monolith | One deploy, enforced internal module boundaries + schema ownership |
| Microservice | Independently deployable service around a capability, owning its data |
| Distributed monolith | Split services that still deploy/fail/scale together — costs without benefits |
| Bounded context | A region where a model/language is self-consistent; boundary candidate |
| Four alones | Deploy / own-data / fail / scale alone — the independence test |
| Database per service | Exclusive data ownership; access via API/events |
| Shared-DB anti-pattern | Multiple services writing one DB — hidden coupling |
| Temporal coupling | Sync caller needs callee up right now |
| Choreography | Async flow via mutual event reactions, no coordinator |
| Orchestration | Central saga coordinator commands steps |
| Saga | Sequence of local transactions + compensations |
| Compensation | Semantic undo of a completed step |
| Isolation gap | Saga intermediate states are visible; design for them |
| Semantic lock | Status flag (RESERVED/PENDING) marking non-final state |
| Outbox | Atomic state+event write; relay to bus |
| Event-carried copy | Local replica fed by owner's events; labeled lag |
| API composition | Assemble a view from several owners' APIs, with partial rules |
| CQRS read model | Query-shaped store built from events |
| Tolerant reader | Consumer ignores unknown fields |
| Expand–contract | Add new alongside old → migrate → retire old |
| Consumer-driven contract test | Consumer expectations run in provider CI |
| Conway's law | Systems mirror org communication; inverse maneuver uses it |
| BFF | Per-client-type composition layer at the edge |
| Strangler fig | Incremental extraction behind routing, never big-bang |
| Paved road / platform team | Shared machinery so product teams pay toll, not construction |

# Mental Model

- Forces measured? (deploy contention / scale mismatch / blast radius / ownership)

- │ no → Modular monolith. Stop. Enjoy local ACID.

- ▼ yes

- Modularize first (seams + schema ownership + outbox)

- ▼

- Maturity checklist passed?

- │ no → Build platform/observability. Still monolith.

- ▼ yes

- Pick ONE seam with strongest force → four-alones test

- ▼

- Extract via strangler (gateway slice, expand–contract data, parity, gradual shift)

- ▼

- Comms: sync where must-know-now (Ch11 stack); async events/sagas elsewhere

- Data: owner + outbox → bus → copies/read-models; no shared DB, ever

- ▼

- Re-measure. Merge if wrong. Extract again only on new evidence.

Refrain to carry: independence is the benefit; network + organization is the price; buy only what you need.

# Architecture Diagram

## Stage 0 — Monolith (fine!)

[Clients] → [LB] → [Monolith ×N: identity|tasks|billing|media|notify] → [One DB]

One deploy, local ACID, simple ops. Pains appear only with growth (§2).

## Stage 1 — Modular monolith (the strategic default)

- [ Monolith ]

- ├─ identity ─ schema identity.*   ┐

- ├─ tasks    ─ schema tasks.*      │ interface-only calls;

- ├─ billing  ─ schema billing.*    │ no cross-schema SQL;

- ├─ media    ─ schema media.*      │ internal outbox per module

- └─ notify   ─ schema notify.*     ┘

Pre-cut seams; still one deploy; still local transactions when needed.

## Stage 2 — First justified extraction (hybrid)

- [Clients] → [Gateway/LB]

- ├─ /api/*      → [Modular monolith] → [Core DB]

- └─ media jobs  → [Queue] → [Media workers ×M] → [Object storage]

- monolith publishes jobs via outbox; workers own media store

Why media first: already async (Ch 9), different resource profile (Pain 2), clean seam. Smallest move, biggest relief.

## Stage 3 — Full microservices (only when forces + maturity say so)

- [Clients] → [Gateway]

- ├─ Orders    → Orders DB      ┐

- ├─ Payments  → Payments DB    │ each: outbox → [Event bus] → consumers

- ├─ Inventory → Inventory DB   │ (notify, fulfillment, read-models, warehouse)

- └─ Notify    → Notify DB      ┘

Four alones hold per box; Ch 11 stack on every sync edge; sagas span the flow.

## The anti-pattern to recognize on sight

- [Orders]──┐

- [Payments]─┼→ [ ONE DB ]   ✗ deploy-coupled, schema-coupled, invariant-bypassed

- [Inventory]┘

# Step-by-Step Request Flow

## Flow A — Place order (hybrid sync/async), with failure notes

- 1. Client → Gateway: POST /orders  (Idempotency-Key: ord_42_001)   [Ch4]

- 2. Gateway: authN coarse, quota; route → Orders.                   [Ch12]

- 3. Orders: local TX { order PENDING; outbox(OrderCreated) } COMMIT. [Ch5/9]

- 4. Orders → Inventory.reserve  SYNC

- timeout 300ms in 1.5s budget; breaker; bulkhead; retry×1 idempotent.

- ✗ down → breaker open → order REJECTED fast, honest 503; no partial state. [Ch10/11]

- 5. Orders → Payments.charge  SYNC (provider idempotency key = order_id)

- ✗ declined → saga compensation: Inventory.release; order FAILED.  [§9]

- ✗ timeout → UNKNOWN (Ch10): do NOT re-charge with new key;

- mark PENDING_PAYMENT; reconcile by querying provider with same key.

- 6. Orders: local TX { order CONFIRMED; outbox(OrderConfirmed) } COMMIT.

- 7. Outbox relay → bus → Notify, Fulfillment, Read-model, Warehouse (async).

- duplicates → idempotent consumers; failures → retry/DLQ.        [Ch9]

- 8. Response 201 { order_id, status: CONFIRMED }; fulfillment proceeds async.

Sync only where the user waits (reserve, charge); everything deferrable is async. Every sync edge carries the Ch 11 stack; every state change rides an outbox.

## Flow B — Saga with compensation failure (the path you must design)

- T1 reserve ✓ → T2 charge ✗ (declined)

- → orchestrator (persisted state) commands C1 release

- → C1 Inventory.release ✗ TIMEOUT

- → retry w/ backoff+jitter ×N (idempotent: release(order_id))

- → still failing → DLQ + PAGE alert; saga state = COMPENSATION_STUCK

- → meanwhile semantic lock holds: stock shows RESERVED(pending) — honest UI

- → reconciliation job (or human runbook) completes release; saga → FAILED(final)

The orchestrator's state is durable, so a crash resumes here, not restarts. "Automatic compensation" is true only because retries, DLQ, alerts, and reconciliation were built and drilled (Ch 11).

## Flow C — Cross-service read (order detail page)

- BFF/composer: parallel GET Orders/123, Payments/status?order=123, Customers/42

- per-call 200ms timeouts; partial rules: customer missing → omit name block;

- payments slow → show "status updating" (honest), never block whole page.

- Heavy search/listing → CQRS read model (event-fed, labeled lag), not fan-out. [§10]

# Simple Example

TaskTracker, 8 engineers. Do not split into TaskService/CommentService/UserService. Instead: modular monolith with schemas per module; then extract only media workers (already queued, CPU-heavy, clean interface). Result: API stays one deploy with local ACID for tasks+comments; media scales ×M independently on cheap spot workers; deploy train pain is measured — if it persists and grows with headcount, the next seam (perhaps billing, with its own compliance cadence) becomes the candidate. Evidence, one seam at a time.

# Practical Example

E-commerce, ~30 engineers, forces measured (deploy trains, media scale, blast radius). Services and ownership:

| Service | Owns | Sync calls (guarded) | Events out |
| --- | --- | --- | --- |
| Identity | users, creds, sessions | — | UserUpdated |
| Catalog | products, prices, media refs | — | ProductUpdated |
| Orders | orders, status | Inventory.reserve, Payments.charge | OrderCreated/Confirmed/Failed |
| Inventory | stock, reservations | — | StockReserved/Released |
| Payments | payments, provider refs | provider API | PaymentCaptured/Failed |
| Notify | templates, recipient copies | — | (consumes) |
| Read-model/Search | denormalized views | — | (consumes all) |

"User" is three bounded models (§5). Order flow = Flow A/B. Reporting = warehouse from events, never cross-DB joins. Contracts versioned; consumer-driven tests in provider CI. Platform team owns gateway/broker/tracing/paved road. This is what earned microservices look like.

# Scaling Example

Organizational math. 40 engineers, ~20 PRs/day, monolith CI 25 min, trains 2×/day ⇒ ~10 changes/train; one bad change rolls back 10; a one-line fix waits hours. After extracting the 2 highest-contention seams: those teams ship on their own cadence (minutes), trains shrink for the rest. Measure deploys/week and lead-time before/after — that's the ROI.

Resource math. Transcode: 50 GPU-hours/day bursty; API: 4 vCPU steady. Monolith scaling replicates API+everything ×10 to get media capacity ⇒ paying ~10× for non-media. Extract media workers ⇒ scale only them, on spot/GPU nodes. This is Pain 2 converted into a budget line.

Tail math (why chains hurt). Each service p99 = 100 ms, independent. A 5-hop sync chain is under 100 ms only if all five are: 0.99⁵ ≈ 0.951 ⇒ ~4.9% of requests exceed 100 ms even though each hop is "1% slow." Ten hops ⇒ ~9.6%. Sync chains manufacture tail latency; async removes the chain from the user's wait. (Deep Dive 3.)

# Failure Scenario

Detect/mitigate/recover/degrade (Ch 11 habit), service edition:

1. Inventory slow → Orders cascade. Pools fill; checkout dies. Mitigate: per-dep bulkhead+breaker+timeout; degrade: reject new orders fast, honest 503; recover: Inventory scale. The Ch 11 opening story, inter-service.

2. Payments timeout after capture. UNKNOWN (Ch 10). Never re-charge fresh; PENDING_PAYMENT + reconcile by provider idempotency key; idempotent webhooks on recovery.

3. Duplicate OrderConfirmed. Notify sends twice / Fulfillment ships twice. Mitigate: idempotent consumers (processed-event table / business key), Ch 9.

4. Orchestrator crash mid-saga. Durable saga state + resume; reconciliation sweep for stuck; alert on saga age.

5. Compensation fails (refund API down). Retry/backoff/idempotent → DLQ + page + runbook; semantic lock keeps UI honest meanwhile.

6. Breaking event schema. Consumers crash on new required field. Prevent: additive-only + tolerant reader + consumer-driven contract tests in provider CI; version topics for true breaks.

7. Distributed monolith deploy. "Independent" services must ship in order; rollback cascades. Diagnose with four alones; fix: remove shared DB, break sync chains with events, or merge back — merging is a valid outcome.

8. Shared-DB migration locks another team. Orders' ALTER locks Payments' hot table. This is why §6 exists; migrate to per-service ownership via expand–contract + outbox backfill.

9. Reporting fan-out storm. Dashboard queries every service's DB at once ⇒ Ch 6 cross-shard storm at service scale. Fix: warehouse/read-models; rate-limit admin paths.

10. Ownership ping-pong. Incident bounces between teams; nobody owns the flow. Fix: saga/flow owner, trace IDs, dependency map, runbook per flow — org design is architecture (§12).

# Trade-Offs

1. Monolith vs microservices. Simplicity+local ACID+atomic refactor vs independence+isolation+targeted scale. Decide by measured forces + maturity, not fashion. Default monolith; burden of proof on split.

2. Modular monolith as the hedge. Most design benefits, none of the network price; pre-cut seams make later extraction cheap. The dominant strategy for most teams most of the time.

3. Shared DB vs per-service. Shared keeps joins/transactions but destroys independence (the whole point). Per-service buys independence, costs sagas/copies/read-models. If you can't give up the shared DB, you're not ready to split.

4. Sync vs async. Sync: immediate truth, temporal coupling, tail chains. Async: decoupling/buffering/fan-out, eventual consistency + Ch 9 machinery. Hybrid is the real answer; place each edge deliberately.

5. Strong vs eventual (saga isolation). Sagas expose intermediate states; semantic locks/status flags are the honest mitigation. If a flow truly needs ACID isolation end-to-end, keep it in one service/DB — that's a boundary signal, not a saga problem.

6. Orchestration vs choreography. Visibility/control + a coordinator to run vs decentralization + emergent complexity. Simple reactions → choreography; branching/compensating flows → orchestration.

7. Coarse vs fine granularity. Fewer, capability-sized services: fewer contracts, easier flows. Nano-services: chattiness, distributed monolith risk. Start coarse; split on evidence; merge is allowed.

8. Strangler vs rewrite. Incremental: reversible, continuous value, slower total. Big-bang: frozen features, high risk, famous failures. Strangler, essentially always.

# Common Beginner Mistakes

- Microservices by default for a small team/unclear domain — Story A.

- Nano-services per table/entity (TaskService/CommentService) ⇒ chatty chains, no capability ownership.

- Shared database — the independence killer; deploy train reborn as schema meetings.

- Distributed monolith — fails four alones; costs without benefits; detect and merge/fix.

- Splitting by technical layer (UI-svc / DB-svc) — every feature crosses every service.

- God shared library of domain code — lockstep upgrades re-couple everything; share thin contracts instead.

- No contracts/versioning discipline — breaking changes ambush consumers; no tolerant readers; no contract tests.

- Sagas without compensation design — no retries/idempotency/DLQ/reconciliation for the undo path; no durable orchestrator state.

- Ignoring the isolation gap — treating RESERVED/PENDING as final; overselling, double-shipping, angry users.

- No tracing/correlation across async — "where is order 123?" becomes archaeology.

- Splitting before understanding the domain — wrong seams are expensive to re-cut across networks; modularize in-process first, learn, then extract.

- Big-bang rewrite — the strangler exists because rewrites fail; incremental or not at all.

# Deep Dive

## Deep Dive 1 — Bounded "User," concretely

Identity.User{email,password_hash,mfa}; Billing.Customer{tax_id,plan,payment_methods}; Notify.Recipient{device_tokens,quiet_hours,opt_ins}. Shared user_id links them; UserEmailChanged event updates copies. No shared table; each evolves alone. This one example explains bounded contexts better than any definition.

## Deep Dive 2 — The four-alones audit, as a checklist you run on a diagram

For each box: (a) last 10 deploys — any required another service's deploy? (b) does any other service read/write its tables? (c) if it's down 10 min, do others degrade or die? (d) can you 2× it alone? Any "no" ⇒ not a service yet. Run this on your own diagrams; it finds distributed monoliths instantly.

## Deep Dive 3 — Fan-out tail math

P(hop < 100 ms) = 0.99. Chain of k independent hops: 0.99^k. k=5 ⇒ 95.1% (≈4.9% slow); k=10 ⇒ 90.4% (≈9.6% slow). Fan-out to m parallel deps: P(all fast) = 0.99^m — same penalty. This is why Ch 11 budgets/deadlines and async-first design matter more as service count grows, and why "each service is fast" ≠ "the request is fast."

## Deep Dive 4 — Semantic locks, worked

Stock row: available=8, reserved_pending=2. UI: "8 available" (honest); checkout reserves via local TX moving 1→pending; saga confirm ⇒ decrement available+pending; saga cancel ⇒ pending→available. Timeout sweeper releases pendings older than T. This is how you get practical isolation without distributed locks (Ch 10's warning) — state flags + timeouts + idempotent sweeps.

## Deep Dive 5 — Expand–contract extraction, with outbox backfill

Add new store; monolith module dual-writes old+new via outbox; backfill history idempotently; shadow-read new, compare parity metrics; gateway shifts reads gradually; then writes; old module read-only grace; delete. Every step reversible; parity dashboard gates each shift. This is §16's mechanics at data level.

## Deep Dive 6 — A consumer-driven contract, concretely

Notify declares: "OrderConfirmed must include order_id, recipient_id, template_id; I ignore extras." Provider CI runs this pact; a PR renaming recipient_id fails Orders' build pre-deploy. This replaces the monolith's atomic-commit safety with a cross-repo test — the cheapest insurance in microservices.

## Deep Dive 7 — Distributed-monolith detection sheet

Symptoms: deploy ordering docs; shared DB; lockstep library upgrades; sync chains where any dep down kills all; one team on-calls everything; "integration environment" needed for every change. Any two ⇒ run the four alones; fix seams or merge. Merging is engineering, not defeat.

## Deep Dive 8 — Strangler cutover mechanics

Gateway weighted route 5%→25%→100% with instant rollback; dark-launch reads (call new, ignore result, compare); parity SLO gates promotion; keep old path warm through grace; feature-flag kill switch per route. Ch 12's routing + Ch 11's reversibility, applied to architecture change itself.

# Active Learning Checks

## Think About It

Q: Why does a shared database defeat the entire purpose of microservices? A: Independence is the benefit. Shared schema couples deploys/migrations/invariants; you keep network costs and lose the benefit ⇒ distributed monolith.

## Predict

Q: Checkout synchronously calls 5 services, each p99=100 ms, independent. What fraction of requests exceeds 100 ms? A: 1−0.99⁵ ≈ 4.9%. Chains manufacture tails; async removes them from the user's wait.

## Find the Bottleneck

Q: 40 engineers, one artifact, 2 trains/day, 25-min CI, one bad change rolls back 10. What's the bottleneck and the first move? A: Release coupling. First: measure lead-time; improve CI/flags/trains; modularize seams; extract the top-contention seam only when evidence persists.

## Find the Failure

Q: Orchestrator crashes after T1 reserve, before T2 charge. What must exist so this isn't stuck forever? A: Durable saga state + resume on restart; timeout sweeper + reconciliation; semantic lock keeps stock honest meanwhile; alerts on saga age.

## Compare

Q: Refund flow: choreography vs orchestration? A: Branching, timeouts, compensations, auditability ⇒ orchestration (visible state, central retries/DLQ). Choreography fine for a 2-step "event→react" without undo.

## Design This

Q: Notification platform boundaries? A: One capability: templates, recipient copies (event-fed), channel senders, provider adapters, delivery log. Don't split per-channel into services initially — modules/senders scale via worker pools (Ch 9/11); extract a channel only on distinct scale/compliance force. Four alones or it's a module.

# Architecture Exercise

## Weak Design

3 engineers; 12 services (Task, Comment, Label, User, Session, Auth, …); one shared DB; sync chains everywhere; no tracing; deploys require an ordering doc; a "common" lib pins all versions.

Task: diagnose with the four alones; produce a right-sizing plan.

## Hints

H1 Requirements: any measured force for splitting? (None — small team, CRUD domain.) ⇒ default applies. H2 Architecture: collapse to modular monolith (schemas per module, interface-only calls, internal outbox). Keep one async extraction if a real profile differs (e.g., thumbnail workers). H3 Scaling: worker pool scales independently via queue (Ch 9); API scales ×N stateless (Ch 8) — no per-entity services needed. H4 Reliability/Org: one on-call, one pipeline; add tracing/flags now so a future split is cheap; delete the god-lib.

## Improved Direction

- [Clients] → [LB/Gateway]

- ├─ /api/* → [Modular monolith: identity|tasks|billing|notify] → [Core DB, schema-per-module]

- └─ media jobs → [Queue] → [Media workers ×M] → [Object store + media DB]

Twelve boxes become two deployables; independence tests pass where it matters; the option to extract later is preserved by seams. Right-sizing is the skill.

# Design Exercise: Food Delivery Service Boundaries

Problem: 6 teams (~35 engineers); riders, restaurants, customers; order→accept→prepare→pickup→deliver; payments; live location; ~50k orders/day peak bursts; forces: deploy contention between payments/compliance and core product; location updates are write-heavy (≈10k writes/s peak) vs everything else; notification fan-out spikes. Design boundaries, data ownership, comms, and the order saga. Say what you won't split.

## Steps

1. Workflows/events → contexts. OrderPlaced, RestaurantAccepted/Rejected, PaymentAuthorized/Captured, CourierAssigned, PickedUp, Delivered, Cancelled; LocationUpdated (high-rate stream). Cluster by change-together + data affinity + team.

2. Services & ownership (coarse, capability-sized):

| Service | Owns | Notes |
| --- | --- | --- |
| Identity | users/creds; Courier/Customer/Recipient copies elsewhere | bounded "User" (§5) |
| Catalog & Menu | restaurants, menus, prices | one context; don't split menu from catalog |
| Orders | order state machine, saga orchestration | flow owner |
| Payments | auth/capture/refunds, provider refs | compliance cadence ⇒ justified independence |
| Dispatch | courier assignment, matching | geo queries; consumes location stream |
| Location ingest | high-rate rider pings, short-TTL current positions | justified split: 10k w/s profile, Ch 6 write-path patterns; feeds Dispatch via events/cache |
| Notify | templates, recipient copies, channel senders | modules per channel, worker pools (Ch 9) — not per-channel services |

3. Comms map. Sync (guarded, Ch 11): Orders→Payments.authorize at checkout; Orders→Catalog price check. Async: everything else via outbox→bus (OrderPlaced→Dispatch/Notify; Accepted→Orders; LocationUpdated→Dispatch read-model). Saga orchestrated by Orders:

- T1 authorize payment      C1 void/refund

- T2 restaurant accept (timeout 5m)  C2 cancel + notify restaurant

- T3 assign courier         C3 unassign

- T4 pickup → T5 deliver    (post-pickup failures → support flow, not auto-refund)

- Fail T2 ⇒ C1; semantic locks: order PENDING_ACCEPT, payment AUTHORIZED(hold) — honest UI.

- Compensation failures ⇒ retry/idempotent → DLQ + reconcile (Flow B).

4. Scale/isolation. Location ingest scales alone (write-optimized, TTL store, Ch 6/7); Dispatch reads current positions from a geo read-model, not by querying ingest per match; Notify scales workers by queue depth; Payments deploys on its own合规 cadence. Four alones verified per box.

5. What we won't split. Menu≠Catalog; Pricing stays in Orders/Catalog until a force appears; no per-channel notify services; no "DB service." 7 services for 6 teams ≈ one capability per team — right-sized.

6. Read/reporting. Customer order page = API composition with partial rules; ops dashboards = event-fed read models + warehouse; never cross-DB joins.

## Hints (if solving first)

H1: list domain events first; boundaries fall out of event clusters. H2: data affinity + transaction needs keep order+its state machine together; payments separates on compliance cadence. H3: the 10k w/s stream is the measured force ⇒ location ingest is the earned split; everything else stays coarse. H4: the saga's accept-timeout and compensation-failure paths are the design, not the happy path.

Final solution: the table + comms map + saga + explicit non-splits. The non-splits and the measured justification for location/payments are the senior parts of the answer.

# Practice Questions

## Conceptual

- What defines a monolith? 2. Three genuine monolith pains with metrics? 3. What is a modular monolith and why default? 4. What defines a microservice (independence, not size)? 5. State the four alones. 6. What is a bounded context; the "User" example? 7. Six boundary-finding heuristics? 8. Why is shared DB an anti-pattern? 9. Three legitimate ways to get another service's data? 10. Temporal coupling? 11. The mandatory Ch 11 stack on sync edges? 12. Choreography vs orchestration? 13. Saga vs 2PC? 14. What is compensation; why semantic? 15. The isolation gap; semantic locks? 16. Why must compensations be idempotent+retried+DLQ'd? 17. Outbox's role across services? 18. Three cross-service query patterns? 19. Tolerant reader + expand–contract? 20. Consumer-driven contract tests? 21. Conway's law + inverse maneuver? 22. What is a BFF; when? 23. The maturity checklist (name 5)? 24. Strangler steps? 25. Distributed-monolith symptoms?

## Scenario

S1. 4 engineers, unclear domain, investor wants "microservices." Response? (Modular monolith; measure forces; maturity gate; extract on evidence — burden of proof on split.) S2. Orders and Payments share a DB; Payments' migration locks Orders. Diagnosis + fix? (Shared-DB coupling; per-service ownership via expand–contract+outbox backfill.) S3. Checkout p95 doubled after splitting into 6 sync hops. Why + two fixes? (Tail multiplication 0.99^k; async where deferrable; budgets/deadlines; collapse chattiest seam.) S4. Refund compensation fails repeatedly. Design the path. (Idempotent retry/backoff → DLQ + page + reconciliation; semantic lock honest meanwhile; durable saga state.) S5. "Independent" services need a deploy-order doc. Verdict + action? (Distributed monolith; four-alones audit; remove shared DB/sync chains or merge.)

## Calculations

C1. 8 sync hops, each p99=50 ms independent ⇒ P(all<50)? (0.99⁸≈92.3% ⇒ ~7.7% exceed.) C2. 30 PRs/day, trains 3×/day ⇒ changes/train; rollback blast? (10; one bad rolls back 10 — the deploy-contention metric.)

# Interview Questions

Q1. "Monolith vs microservices — how do you choose?" Direction: independence is the benefit, network+org is the price; measured forces (deploy contention, scale mismatch, blast radius, ownership) + maturity checklist; default modular monolith; burden of proof on split; merge is valid.

Q2. "When would you not use microservices?" Direction: small team, unclear domain, transaction-heavy flows, missing ops maturity, fashion-driven; Story A; modular monolith hedge.

Q3. "How do you find service boundaries?" Direction: bounded contexts via domain events/workflows; change-together; data affinity/transaction needs; team ownership; volatility/scale isolation; start coarse; four alones.

Q4. "Why database per service? What if you need their data?" Direction: independence; shared-DB anti-pattern; API calls / event-carried copies (labeled lag) / read-models+warehouse; one source of truth per datum.

Q5. "How do you handle a transaction across services?" Direction: avoid 2PC (blocking/SPOF); saga = local TXs + compensations; orchestration for branching; durable state; isolation gap + semantic locks; compensation failure paths (retry/idempotent/DLQ/reconcile); outbox backbone.

Q6. "Sync vs async between services?" Direction: decision table; sync needs Ch 11 stack + tail math; async needs Ch 9 machinery + eventual consistency; hybrid placement.

Q7. "What is a distributed monolith; how do you detect and fix?" Direction: four alones fail; symptoms (deploy order, shared DB, lockstep libs, sync cascades); fix seams or merge; merging is engineering.

Q8. "How do you migrate a monolith to services safely?" Direction: modularize first; strangler via gateway slices; expand–contract data + outbox backfill; shadow/parity gates; weighted shift + instant rollback; delete old after grace; re-measure.

Q9. "How do you do reporting across services?" Direction: API composition (partial rules) for pages; CQRS read models (lag honesty) for lists/search; warehouse via events/CDC for analytics; never cross-DB access.

Q10. "How do contracts evolve without breaking consumers?" Direction: additive + tolerant reader; expand–contract + sunset; versioned event topics; consumer-driven contract tests in provider CI; share schemas not domain libs.

Q11. "What ops maturity is required before splitting?" Direction: the checklist; platform/paved road; tracing/correlation across async; per-team on-call+runbooks; contract tests; Ch 11 stack standard; saga/outbox/DLQ proven once.

# Self-Check

Can you:

- state the trade and the default, with the burden of proof?

- list the four monolith pains with metrics and the four alones?

- explain bounded contexts using the three "User" models?

- defend database-per-service and name three legitimate data-access patterns?

- place sync vs async on a flow and recite the Ch 11 stack for sync edges?

- compute fan-out tail penalty and explain its design consequence?

- walk a saga including compensation failure, durable state, and semantic locks?

- explain outbox's role and expand–contract extraction with parity gates?

- run the maturity checklist and say "not yet" when it fails?

- detect a distributed monolith and propose fix-or-merge?

- outline the strangler with rollback at every step?

Weak spots → reread: §3–6 (modular/independence/data), §9 (sagas/isolation), §11/16 (contracts/strangler), Deep Dives 2–5.

# DSA/Backend/Coding Connection

| Programming Concept | Service-Architecture Connection |
| --- | --- |
| Encapsulation / private fields | Database per service; interface-only access |
| Coupling & cohesion | Bounded contexts; change-together heuristic |
| Interface / abstract type | API & event contracts; tolerant reader |
| Dependency graph / cycles | Service dependency maps; cycle = distributed-monolith smell |
| Topological sort | Deploy/dependency ordering — if you need one, independence failed |
| State machine | Saga orchestrator; order lifecycle; semantic locks |
| Transactions / rollback | Saga compensations (semantic, not ACID) |
| Idempotent functions | Safe retries & compensations everywhere |
| Producer–consumer / queues | Async events; outbox relay |
| Fan-out probability (0.99^k) | Tail-latency math for sync chains |
| Single-writer principle | One owner per datum; copies via events |
| Refactoring across a module boundary | Expand–contract; strangler extraction |

Write a tiny saga orchestrator as a state machine with persisted state, timeouts, and idempotent compensations — ~150 lines that make §9 permanent. Then run the four-alones audit on a real open-source microservices demo; you will find at least one distributed-monolith fragment, and naming it is the skill.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- what a monolith actually is, and why "monolith = bad" is a myth,
- the genuine pains that appear when monoliths grow,
- what a modular monolith is and why it is the right default for most teams,
- what microservices actually are — independence, not smallness,
- the two prices of microservices: network reality and organizational machinery,
- what bounded contexts are and how to find service boundaries,
- the "four alones" independence test for a candidate service,
- why each service must own its data, and why a shared database is an anti-pattern,
- synchronous vs asynchronous service communication, and how to choose,
- why distributed transactions are hard, and how sagas replace them,
- compensation, saga isolation gaps, and semantic locks,

## Key Takeaways (recorded)

- The architecture question is not "monolith or microservices" as identity — it is a trade: independence for teams/components, paid for with network failure, distributed data, and organizational machinery.
- Monolith: one deploy; superpowers = local ACID, atomic refactor, simple ops. Right default for small teams/unclear domains. Pains appear with growth: deploy contention, scale mismatch, blast radius, ownership blur — measure them.
- Modular monolith: enforced seams + schema ownership + internal outbox; most design benefits, no network price; pre-cut extraction plan. The strategic default.
- Microservices: independently deployable capability services owning their data; test with the four alones; pay Ch 10's network price and the ops-maturity price; gate on the checklist.
- Boundaries: bounded contexts (the three "User" models); find via events, change-together, data affinity, teams, volatility/scale; start coarse; merge is allowed.
- Data: database per service; shared DB is the independence killer; access via API / event-carried copies (labeled lag) / read-models+warehouse.
- Comms: sync where must-know-now (full Ch 11 stack; tail math warns); async events/commands elsewhere (Ch 9 machinery); hybrid is the real design.
- Transactions: avoid 2PC; sagas with compensations, durable orchestrator state, isolation-gap handling via semantic locks/timeouts, and designed compensation-failure paths; outbox under everything.
- Contracts: additive evolution, tolerant readers, expand–contract, consumer-driven tests; share schemas, not god-libs.
- Org: Conway's law — shape teams to the architecture; one capability per team; platform paved road; don't split finer than teams.

