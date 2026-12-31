---
lesson_id: SYSTEM-DESIGN-CH01-L11
title: "Chapter 11 — Reliability, Fault Tolerance, and Disaster Recovery"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 66
order: 11
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-11-reliability-fault-tolerance-and-disaster-recovery"
---

**Summary.** Users do not care that your database had a bad day.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- why failure must be treated as normal, not exceptional,
- the difference between reliability, availability, and durability,
- what a single point of failure is, including hidden ones,
- what redundancy is and when it actually helps,
- what active-active and active-passive mean,
- what failover is and why it is risky,
- how health checks support failure detection,
- how to set timeouts and retry policies safely,
- what retry storms and retry amplification are,
- what a circuit breaker is and how its states work,
- what bulkheads are and how they isolate failures,

---

# Chapter 11 — Reliability, Fault Tolerance, and Disaster Recovery

In Chapter 10, you learned that distributed systems fail in messy ways.

Machines fail independently.

Networks delay, drop, reorder, and duplicate messages.

A timeout does not tell you whether an operation happened.

A dependency can be slow instead of dead.

Some parts of a system can work while other parts are broken.

That chapter taught you to expect failure.

This chapter teaches you to design for failure.

Knowing that failure happens is not enough.

You must now learn the concrete engineering tools that keep a system working when parts of it break:

- redundancy,

- failover,

- health checks,

- timeouts,

- retries,

- circuit breakers,

- bulkheads,

- rate limiting,

- load shedding,

- graceful degradation,

- backpressure,

- backups,

- disaster recovery.

This is the chapter where failure-first thinking becomes a practical skill.

## Why This Matters

Users do not care that your database had a bad day.

They care that:

- their payment went through,

- their message was delivered,

- their file was not lost,

- the app works when they open it.

Reliability is the product.

A clever architecture that collapses when one component fails is worse than a boring architecture that survives.

There is also a mathematical reason failure matters more as systems grow.

Suppose one server fails, on average, once every 3 years.

That sounds rare.

Now suppose your system has 1,000 servers.

- 1,000 servers × 1 failure per 3 years

- ≈ 333 failures per year

- ≈ almost 1 failure per day

At scale, failure is not an emergency.

It is a daily event.

If your system cannot tolerate routine failure, it cannot operate at scale.

And even small systems face failure:

- a bad deployment,

- an expired certificate,

- a full disk,

- an accidental deletion,

- a cloud region outage.

The size of the system changes the frequency, not the necessity, of failure planning.

## Prerequisites

Before this chapter, you should understand:

- clients, servers, requests, and responses,

- databases, replication, and replication lag,

- caching and cache failure behavior,

- load balancers and health checks,

- message queues, retries, and idempotency,

- partial failure, timeouts, and consistency trade-offs from Chapter 10.

If you have read Chapters 1–10, you are ready.

# Start With a Real-World Problem

Let us watch a healthy system destroy itself.

An online store has this architecture:

- [Clients]

- |

- v

- [Load Balancer]

- |

- +--> [API Server 1]

- +--> [API Server 2]

- +--> [API Server 3]

- |

- +--> [Product Database]

- +--> [Recommendation Service]

The product page shows:

- product details from the database,

- a "You may also like" section from the Recommendation Service.

Recommendations are nice to have.

They are not essential.

One afternoon, the Recommendation Service becomes slow.

It does not crash.

It just starts responding in 8 seconds instead of 80 milliseconds.

The API servers have no timeout on that call.

Or rather, the timeout is 30 seconds, which might as well be infinity.

Here is what happens next.

Each API server has a pool of 200 worker threads.

Normally, a request finishes in 100 ms, so 200 threads handle plenty of traffic.

Now every product-page request holds a thread for 8 seconds waiting for recommendations.

New requests arrive faster than threads free up.

Within a minute:

- All 200 threads on Server 1 are waiting on recommendations.

- All 200 threads on Server 2 are waiting on recommendations.

- All 200 threads on Server 3 are waiting on recommendations.

Now something terrible happens.

The API servers cannot process any request.

Not product pages.

Not login.

Not checkout.

Not the health check endpoint.

The load balancer's health checks start timing out.

The load balancer marks servers unhealthy and removes them.

The site is down.

The database is perfectly healthy.

The API servers are perfectly healthy.

The only broken thing is an optional feature.

But an optional, slow dependency consumed a shared resource — threads — and took the entire system with it.

This is called a cascading failure.

A small failure in one component spreads and causes a much larger failure.

Now ask yourself:

- Why did a slow recommendation service block checkout?

- Why did one dependency get access to all threads?

- Why was there no short timeout?

- Why did the system keep calling a service that was clearly failing?

- Could the product page have been served without recommendations?

Every one of those questions maps to a tool in this chapter:

- timeouts,

- bulkheads,

- circuit breakers,

- fallbacks and graceful degradation.

The outage was not caused by the slow service.

It was caused by a design that let one slow service matter too much.

That is what reliability engineering prevents.

# Intuition

Think about how a ship is built.

A ship's hull is divided into watertight compartments.

If the hull is breached in one compartment, water fills that compartment only.

The doors between compartments are sealed.

The ship stays afloat.

These compartments are called bulkheads, and software borrowed the name.

Now think about a hospital.

A hospital cannot lose power during surgery.

So it has:

- grid power as the normal source,

- backup generators,

- battery systems for the gap before generators start,

- regular tests where the power is deliberately switched to prove the backups work.

Notice three ideas:

- Redundancy: more than one way to get power.

- Automatic switching: failover without a human running to the basement.

- Testing: a backup that has never been tested is a hope, not a plan.

Finally, think about a spare tire in a car.

The spare is useless if:

- it is flat,

- it is locked in a trunk you cannot open,

- or you never learned how to change a tire.

Reliability engineering is the same:

Redundant parts, fast detection, safe switching, controlled degradation, and regular practice.

The core mindset shift is this:

Beginners ask:

"How do I make this system work?"

Reliability engineers ask:

"This system will break somewhere. How do I make sure it breaks small?"

# Core Concept

We will build reliability in a practical order:

- Accept failure is normal

- ↓

- Find single points of failure

- ↓

- Add redundancy and failover

- ↓

- Detect failure with health checks

- ↓

- Contain failure with timeouts, retries, breakers, bulkheads

- ↓

- Protect capacity with rate limits, load shedding, backpressure

- ↓

- Degrade gracefully instead of collapsing

- ↓

- Prepare for disasters with backups and recovery plans

- ↓

- Test everything

Let us go step by step.

## 1. Failure Is Normal

### Simple explanation

Every component fails eventually. A reliable system is designed so that component failure does not become system failure.

### What actually fails in real systems

| Failure Source | Examples |
| --- | --- |
| Hardware | Disk death, memory errors, power loss, network card failure |
| Software | Bugs, memory leaks, deadlocks, crashes |
| Network | Partitions, packet loss, DNS failure, latency spikes |
| Dependencies | Payment provider down, email API rate limiting, cloud service outage |
| Humans | Bad deployment, wrong config, accidental deletion, expired certificate |
| Load | Traffic spike, retry storm, hot key, queue overload |
| Environment | Region outage, data center cooling failure, fiber cut |

Two lessons from this table:

First, most outages are not exotic hardware failures. They are deployments, configuration changes, and overload. Humans and load break systems more often than disks do.

Second, failure frequency grows with the number of components. From the introduction:

- 1,000 servers, each failing once per 3 years

- ≈ 1 failure per day somewhere in the fleet

### Practical use

Design question shift:

- Wrong: "What if the database fails?" said with fear, as if it were unlikely.

- Right: "When the database fails, what exactly happens to each user-facing feature?"

Write that answer down for every dependency. That document is the beginning of a reliability design.

## 2. Reliability vs Availability vs Durability

You met these terms in Chapter 3. Let us sharpen them, because reliability engineering targets all three differently.

| Property | Question It Answers | Example of Violation |
| --- | --- | --- |
| Availability | Is the system responding? | Site returns 503 for an hour |
| Reliability | Does it behave correctly and dependably? | Site responds fast but sometimes loses saved tasks |
| Durability | Does committed data survive failures? | Database confirms a write, then loses it on crash |

A system can be:

- available but unreliable (fast, wrong answers),

- reliable but unavailable (correct, but down),

- available and reliable but not durable (works until the disk dies).

### Practical use

Different tools target different properties:

- Availability: redundancy, failover, load shedding.

- Reliability: idempotency, timeouts, circuit breakers, correct failure handling.

- Durability: replication, write-ahead logs, backups, restore testing.

When someone says "make it more reliable," ask which property they actually mean.

## 3. Failure-First Thinking: Detect, Mitigate, Recover, Degrade

For every significant component, answer four questions:

- 1. DETECT:    How do we find out it failed? How fast?

- 2. MITIGATE:  How do we stop the failure from spreading?

- 3. RECOVER:   How do we restore full function?

- 4. DEGRADE:   What do users experience while it is broken?

Example: distributed cache fails.

- DETECT:   Cache error rate and latency metrics; connection failures in logs.

- MITIGATE: Circuit breaker opens; stop hammering cache; rate-limit expensive endpoints.

- RECOVER:  Cache cluster restarts or fails over; warm cache gradually.

- DEGRADE:  Serve reads from database with reduced capacity; some pages slower;

- non-critical features disabled.

### Practical use

If you cannot answer all four questions for a component, your design has a gap.

Most beginners can answer RECOVER ("restart it").

Most outages happen because DETECT, MITIGATE, and DEGRADE were never designed.

## 4. Single Points of Failure

### Simple explanation

A single point of failure, or SPOF, is a component whose failure stops the whole system.

### Formal term

Single point of failure.

### How to find them

Walk the request path and ask of each box: "If this dies, does everything stop?"

[Client] → [DNS] → [One Load Balancer] → [One App Server] → [One Database]

In this diagram:

- the load balancer is a SPOF,

- the app server is a SPOF,

- the database is a SPOF,

- DNS may be a SPOF if you use one fragile provider.

### Hidden SPOFs

Beginners find the obvious boxes and stop. Experienced engineers look for the hidden ones:

| Hidden SPOF | Example |
| --- | --- |
| One region | All servers healthy, but the whole cloud region goes down |
| One certificate | TLS cert expires; every client rejects the site |
| One secret/credential | API key revoked; all calls to a provider fail |
| One DNS provider | Provider outage; nobody can resolve your domain |
| One shared dependency | Every service uses the same auth service; it dies; everything dies |
| One queue | All background work flows through one broker with no replica |
| One person | Only one engineer knows how to restore the database |
| One config file | A single bad push breaks every server at once |

### Practical use

For each SPOF, decide deliberately:

- remove it (add redundancy),

- reduce its blast radius (isolate it),

- or accept it consciously because requirements are modest.

A small internal tool with one server may be fine. A payment platform with one database is not.

The mistake is not having SPOFs. The mistake is not knowing you have them.

## 5. Redundancy

### Simple explanation

Redundancy means having more than one of a component, so one can fail while others continue.

### Formal term

Redundancy.

### Two main modes

#### Active-active

All instances serve traffic at the same time.

- [Load Balancer]

- |

- +--> [App Server 1]  (serving)

- +--> [App Server 2]  (serving)

- +--> [App Server 3]  (serving)

If Server 2 dies, the others absorb its traffic.

Advantages:

- full use of capacity,

- no switching delay,

- failure is naturally absorbed.

Requirements:

- instances must be interchangeable — this is why statelessness from Chapter 8 matters,

- enough headroom to survive losing instances.

#### Active-passive

One instance serves; a standby waits.

- [Primary Database]  (accepting writes)

- |

- | replication

- v

- [Standby Database]  (waiting)

If the primary dies, the standby is promoted.

Advantages:

- simpler for stateful components like databases,

- avoids conflicting writers.

Disadvantages:

- standby capacity is idle cost,

- failover takes time,

- the standby might be stale.

### The headroom rule: N+1

If you need 3 servers to handle peak traffic, running exactly 3 is not redundancy.

If one dies, the remaining 2 cannot carry peak.

- Needed for peak: N = 3

- Run: N + 1 = 4

Now any one server can die and the system still meets peak demand.

This is called N+1 redundancy. Critical systems may use N+2 or spread across multiple zones so losing an entire zone still leaves N.

### The independence rule

Redundancy only helps if failures are independent.

Two servers in the same rack sharing one power supply are not truly redundant.

Two replicas in the same region do not protect against region failure.

Two backups on the same disk do not protect against disk failure.

Ask:

"What single event could take out all of my copies at once?"

That question exposes correlated failures. We will do the math in the Deep Dive.

### Practical use

- Stateless app servers: active-active across zones, N+1 or better.

- Databases: primary plus replicas, ideally in different zones.

- Load balancers: use a managed, internally redundant service, or run a pair.

- Queues and caches: clustered/replicated configurations.

- Backups: separate storage, separate location, separate failure domain.

## 6. Failover

### Simple explanation

Failover is switching work from a failed component to a healthy one.

### Formal term

Failover.

### The four steps of failover

- 1. DETECT:  Notice the primary is unhealthy.

- 2. DECIDE:  Confirm it is really failed (not just a network blip).

- 3. PROMOTE: Make the standby the new primary.

- 4. ROUTE:   Send traffic to the new primary.

Every step has failure modes.

### Detection risk

Too fast: a brief network hiccup triggers an unnecessary failover, which itself causes disruption.

Too slow: users suffer errors while the system waits.

Typical approach: require several consecutive failed checks over a window, not a single failure.

### Decision risk: split brain

From Chapter 10: if the old primary is actually alive but unreachable, and you promote the standby, you now have two primaries accepting writes.

Data diverges. Reconciliation is painful or impossible.

Mitigations:

- require a majority (quorum) of cluster nodes to agree before promotion,

- fencing: block the old primary from accepting writes (for example, with fencing tokens or by cutting its access),

- conservative automatic policies plus human confirmation for risky cases.

### Promotion risk: data loss window

With asynchronous replication, the standby may be behind.

- Replication lag at moment of failure: 5 seconds

- Committed writes in that 5-second window: potentially lost on promotion

This is a real trade-off, not a bug:

- asynchronous replication → fast writes, possible data loss on failover,

- synchronous replication → slower writes, little or no loss.

For payments, you may accept latency. For analytics, you may accept loss.

### Routing risk

Clients, connection pools, DNS caches, and service discovery may keep pointing at the dead primary.

Failover is not complete until traffic actually reaches the new primary. Test this.

### Automatic vs manual failover

| Approach | Pros | Cons |
| --- | --- | --- |
| Automatic | Fast, works at 3 AM, no human delay | Can fail over wrongly; split-brain risk if poorly designed |
| Manual | Human judgment; safer for ambiguous failures | Slow; humans make mistakes under pressure |

Common pattern: automatic failover for well-understood cases (server instance death), manual or guarded failover for ambiguous cases (whole-region network weirdness).

### Failback

After the old primary is repaired, do you switch back?

Failback is another risky operation. Often the repaired node returns as a replica, and you fail back later during a calm, planned window — or never, because the new primary is fine.

### Practical use

Write the failover runbook before the failure:

- who or what detects,

- what confirms failure,

- exact promotion steps,

- how routing updates,

- how to verify success,

- what data loss is possible and acceptable.

## 7. Health Checks for Failure Detection

You learned liveness and readiness in Chapter 8. Here is the reliability perspective.

### Recap

- Liveness: is the process alive? Failure → restart it.

- Readiness: can it serve traffic right now? Failure → remove from load balancer rotation, do not restart.

### The deep-check trap

A tempting readiness check:

/health/ready checks: database + cache + auth + search + queue

Now the search service has a hiccup.

Every app server fails readiness.

The load balancer removes all servers.

Total outage — caused by an optional dependency.

This is the cascading failure story again, this time triggered by the health check itself.

### Better pattern

- Liveness: extremely shallow. Process responds → alive.

- Readiness: check only what is truly required to serve the core path (for example, primary DB reachability), and even then consider whether degraded service beats no service.

- Dependency health: monitor separately, alert separately, and let feature-level degradation handle optional dependencies.

### Tuning

| Parameter | Too Aggressive | Too Lenient |
| --- | --- | --- |
| Check interval | Overhead, false alarms | Slow detection |
| Failure threshold | Flapping during blips | Dead server serves errors for a long time |
| Timeout | GC pause = "death" | Slow servers stay in rotation |

A reasonable starting point: check every 5 seconds, fail after 3 consecutive failures, timeout 2 seconds, require 2 successes to return. Tune with data.

## 8. Timeouts and Deadline Budgets

From Chapter 10: every remote call needs a timeout. Here is how to choose values.

### Setting a timeout

A timeout should reflect:

- the dependency's normal latency (say p99 = 200 ms),

- a margin for variance (say 2×),

- the caller's total budget.

- Dependency p99: 200 ms

- Timeout: 400–500 ms

Not 30 seconds. A 30-second timeout on a 200 ms dependency is not a timeout; it is a resource leak waiting to happen.

### The budget rule

Nested timeouts must fit inside the caller's budget.

Wrong:

- User-facing budget: 1 s

- API → Service A timeout: 5 s

- Service A → DB timeout: 5 s

The user gave up long before the timeouts fire. Work continues for nobody.

Right: propagate a deadline (Chapter 10). Each layer checks remaining time and fails fast when the budget is exhausted.

### Timeouts everywhere

Not just service calls:

- database queries (statement timeouts),

- cache reads,

- lock acquisition,

- queue publishing,

- connection pool checkout,

- TLS handshakes.

A wait without a limit is a future outage.

## 9. Retries: Powerful and Dangerous

Retries fix transient failures. Retries also cause outages. Both statements are true.

### Rules for safe retries

- Retry only transient failures: timeouts, connection resets, 503s, brief 429s with Retry-After.

- Never retry permanent failures: 400 validation, 401/403 auth, 404, business rule rejections. Retrying will not change the answer.

- Retry only idempotent operations — or make them idempotent first (Chapter 4 and 9). A retried non-idempotent payment is a double charge.

- Limit attempts: typically 2–3 retries, not 10.

- Backoff with jitter: 100 ms → 200 ms → 400 ms, plus randomness.

- Respect the deadline: no retry if the budget is exhausted.

### Retry amplification

This is the subtle killer. Retries multiply across layers.

- Client retries up to 3 attempts

- API retries up to 3 attempts per call to Service A

- Service A retries up to 3 attempts per call to Service B

Worst case, one user action produces:

3 × 3 × 3 = 27 attempts hitting Service B

Service B is already struggling. Now it receives 27× traffic. It dies completely.

This is a retry storm.

Mitigations:

- retry at one layer only (usually the edge or the client, not every hop),

- retry budgets: cap retries as a fraction of total requests, for example 10%; when retries exceed the budget, stop retrying,

- circuit breakers (next section) so retries stop when a dependency is clearly down.

### Practical use

Document your retry policy per dependency:

- Payment provider:

- retry on: timeout, 503

- attempts: 2

- backoff: 500 ms × 2 + jitter

- idempotency: provider idempotency key required

- budget: retries ≤ 10% of payment calls

## 10. Circuit Breakers

### The problem

A dependency is failing consistently. Every request still tries it, waits for a timeout, maybe retries, and fails.

This wastes threads and time, adds load to a struggling dependency, and delays every user response.

### Simple explanation

A circuit breaker notices repeated failures and temporarily stops calling the dependency, failing fast instead.

### Formal term

Circuit breaker.

The name comes from electrical breakers: when current is dangerous, the breaker trips and stops the flow.

### The three states

- CLOSED (normal)

- Requests pass through.

- Failures are counted.

- If failure rate exceeds threshold → OPEN

- OPEN (tripped)

- Requests fail immediately without calling the dependency.

- Optional fallback runs instead.

- After a cooldown (e.g., 30 s) → HALF-OPEN

- HALF-OPEN (probing)

- A few test requests are allowed through.

- If they succeed → CLOSED

- If they fail → OPEN (wait again)

Diagram:

- failure rate > threshold

- CLOSED ----------------------------> OPEN

- ^                                   |

- | test requests succeed             | cooldown expires

- |                                   v

- +-------------- HALF-OPEN <---------+

- |

- | test request fails

- v

- OPEN

### Concrete configuration example

- Window: last 20 requests or 10 seconds

- Open when: ≥ 50% failures in window

- Open duration: 30 seconds

- Half-open: allow 3 probe requests

- Close when: all 3 probes succeed

### Why this helps

- Failing fast frees threads and connections instantly.

- The struggling dependency gets breathing room to recover.

- Users get a fast fallback instead of a slow error.

### One breaker per dependency

Do not use one global breaker. The Recommendation Service failing should not trip the breaker for the Payment Service.

- [API Server]

- |

- +--> [Breaker: Recommendations] --> Recommendation Service

- +--> [Breaker: Payments]        --> Payment Service

- +--> [Breaker: Search]          --> Search Service

### What happens while the breaker is open?

This is the design question beginners skip. The breaker must be paired with a fallback (section 12). Opening a breaker without deciding the fallback just converts slow failures into fast failures. Useful, but incomplete.

## 11. Bulkheads

### The problem

In the opening story, recommendations consumed all threads. One dependency starved everything else.

### Simple explanation

A bulkhead gives each dependency its own limited resource pool, so one failing dependency can only exhaust its own pool.

### Formal term

Bulkhead pattern.

### Example

Instead of one shared pool of 200 threads:

- [API Server: 200 threads total]

- |

- +--> Payments pool:        50 threads

- +--> Product catalog pool: 100 threads

- +--> Recommendations pool:  30 threads

- +--> Everything else:       20 threads

Now the Recommendation Service goes slow.

Its 30 threads fill up and block.

New recommendation calls fail fast (pool full).

Payments still have 50 threads. Catalog still has 100.

The site stays up. The "You may also like" section shows a fallback.

### Bulkheads apply to more than threads

| Resource | Bulkhead Example |
| --- | --- |
| Thread pools | Separate pool per dependency |
| DB connection pools | Separate pools for checkout vs reporting queries |
| HTTP connection pools | Per-provider connection limits |
| Queues | Separate queues for critical vs bulk work (Chapter 9) |
| Instances | Dedicated server fleet for critical endpoints |
| Rate limits | Per-tenant quotas so one tenant cannot starve others |

### Sizing trade-off

Small pools isolate better but may throttle a dependency during legitimate bursts. Size pools from real traffic: expected concurrency plus headroom, with a hard cap that protects the rest of the system.

## 12. Fallbacks

### Simple explanation

A fallback is what the system does instead when the normal path fails.

### Common fallback types

| Fallback | Example |
| --- | --- |
| Cached (possibly stale) data | Show last-known product price with "price may have changed" |
| Default/empty result | Recommendations unavailable → show popular items instead |
| Reduced functionality | Search down → browse categories only |
| Cached page | Serve yesterday's rendered homepage |
| Defer to queue | Notification provider down → enqueue for later (Chapter 9) |
| Honest failure | Checkout cannot proceed → clear error, do not fake success |

### The honesty rule

Fallbacks must not lie about correctness-critical operations.

- Showing a stale recommendation is fine.

- Showing a stale account balance as if it were current is not.

- Returning "payment successful" without confirmation is never acceptable.

For critical writes, the correct fallback is usually a clear, retryable failure — not a fabricated success.

## 13. Rate Limiting

### Simple explanation

Rate limiting caps how many requests a client (or the system itself) may make in a period.

### Why it belongs in reliability

Rate limiting protects capacity:

- stops one abusive client from consuming everyone's resources,

- stops buggy clients in retry loops from melting the backend,

- keeps external provider calls inside contract limits,

- preserves fairness across tenants.

### The four classic algorithms

#### Fixed window

Count requests per calendar window (e.g., per minute). Over the limit → reject.

- Limit: 100 requests/minute

- 12:00:00–12:00:59 → count resets at 12:01:00

Problem: boundary bursts. A client sends 100 requests at 12:00:59 and 100 more at 12:01:00 — 200 requests in 2 seconds, both windows "legal."

#### Sliding window

Count requests in the trailing window (last 60 seconds from now). Smooths the boundary problem. More state or approximation required.

#### Token bucket

A bucket holds tokens, refilled at a steady rate. Each request consumes a token. No tokens → reject.

- Bucket capacity: 100 tokens

- Refill rate: 10 tokens/second

- Sustained allowed rate: 10 rps.

- Burst allowed: up to 100 at once (if bucket is full).

This is the most common choice: it permits bursts but bounds the average.

#### Leaky bucket

Requests enter a queue that drains at a fixed rate. Output is perfectly smooth; excess is dropped or delayed.

Good for protecting a downstream that cannot tolerate bursts at all (e.g., a provider with a hard rate cap).

### Responding to limited clients

- HTTP/1.1 429 Too Many Requests

- Retry-After: 5

Tell clients when to come back. Well-behaved clients back off.

### Where limits live

- API gateway / edge (per IP, per key),

- application (per user, per tenant, per endpoint),

- worker pools (per provider).

Expensive endpoints deserve tighter limits than cheap ones (Chapter 4).

### Distributed rate limiting, briefly

With many app servers, per-server counters are approximate. A shared counter store (e.g., a cache with atomic increments) gives a global limit — at the cost of a network hop and a new dependency. Decide whether approximate local limits are good enough; often they are.

### Fail open or fail closed?

If the rate limiter itself breaks:

- Fail open (allow traffic): preserves availability, risks overload.

- Fail closed (reject traffic): protects backend, blocks legitimate users.

Public read APIs often fail open with alerts. Payment or abuse-sensitive endpoints may fail closed. Decide per endpoint, not globally.

## 14. Load Shedding

### Simple explanation

When the system is overloaded, deliberately reject some work so the rest succeeds.

### Formal term

Load shedding.

### The counterintuitive truth

Under extreme overload, trying to serve everyone serves no one:

- queues grow without bound,

- every request times out,

- retries multiply traffic,

- the system does enormous work and completes almost nothing.

Shedding 20% of requests may let the other 80% succeed quickly.

- Capacity: 1,000 rps

- Incoming: 1,500 rps

- Option A: accept all → everything queues → effective success ≈ 0

- Option B: accept 950, reject 550 fast → 950 happy users

### Shed by priority

Not all traffic is equal:

| Priority | Example | Under Overload |
| --- | --- | --- |
| Critical | Login, checkout, payment confirmation | Protect at all costs |
| Important | Browsing, task list | Serve if capacity allows |
| Deferrable | Notifications, exports | Delay via queue |
| Disposable | Analytics events, prefetch, background sync | Drop first |

### Shedding signals

Shed when: queue length exceeds a threshold, p99 latency breaches a limit, CPU saturates, or a deadline has already expired (do not start work whose result nobody will wait for).

### Response

Fast and honest:

- HTTP/1.1 503 Service Unavailable

- Retry-After: 2

A fast rejection is a gift compared to a 30-second timeout.

## 15. Graceful Degradation

### Simple explanation

When parts fail, keep the core working and reduce or disable the rest.

### Formal term

Graceful degradation.

### Dependency tiering

Make degradation decisions in advance by classifying dependencies:

| Tier | Meaning | Failure Behavior |
| --- | --- | --- |
| Tier 1: Critical | Core cannot work without it (primary DB, auth) | Fail the affected core operations honestly; trigger failover |
| Tier 2: Important but degradable | Cache, search | Bypass with reduced performance; serve fallback results |
| Tier 3: Optional | Recommendations, analytics, badges | Hide the feature; never affect core |

The opening outage happened because a Tier 3 dependency was treated like Tier 1 by the thread pool.

### Degradation examples

Video site during a recommendations outage:

- playback: normal (core),

- search: falls back to cached popular results,

- homepage: served from cache,

- recommendations section: hidden,

- upload: accepted, processing delayed via queue.

E-commerce during database stress:

- browse: cached catalog pages,

- search: degraded index or category browse,

- cart: works from session store,

- checkout: only if inventory can be verified; otherwise pause with honest message,

- reviews/ratings: hidden.

### The UX rule

Degraded is not broken. Tell users the truth briefly ("Recommendations are temporarily unavailable") rather than spinning forever.

## 16. Backpressure and Admission Control

### Simple explanation

Backpressure means pushing back on incoming work when you cannot keep up, instead of silently accumulating it.

You met this with queues in Chapter 9. Generalize it:

| Mechanism | How It Pushes Back |
| --- | --- |
| Bounded queues | Queue full → producer blocks or gets rejected |
| Admission control | Decide at the door whether to accept a request at all |
| 429/503 + Retry-After | Tell clients to slow down |
| Connection limits | Refuse excess connections instead of accepting and starving all |
| Worker pull model | Workers take work only when ready (queues naturally do this) |

### Admission control example

Before accepting an expensive export job:

- if queue_depth > 10,000: reject new export requests with 503

- if estimated_wait > 10 minutes: tell the user honestly, let them decide

The opposite of backpressure is unbounded acceptance: memory grows, latency grows, everything eventually fails. Bounded everything is a reliability principle.

## 17. Cascading Failures: Putting the Story Together

### Simple explanation

A cascading failure is a small failure that triggers resource exhaustion, retries, and overload in other components until large parts of the system are down.

### The classic chain

- Dependency slows down

- ↓

- Callers' threads/connections fill up waiting

- ↓

- Callers become slow for ALL requests

- ↓

- Their callers time out and retry

- ↓

- Load multiplies

- ↓

- Health checks fail; instances removed

- ↓

- Remaining instances get MORE traffic

- ↓

- They fail too

- ↓

- Outage

### The defense stack

Each tool from this chapter cuts one link of the chain:

| Chain Link | Defense |
| --- | --- |
| Waiting too long | Short timeouts + deadline budgets |
| One dependency eats all resources | Bulkheads |
| Calling a known-bad dependency | Circuit breaker |
| Retry multiplication | Retry budgets, single-layer retries, jitter |
| Overload accepting everything | Load shedding, admission control |
| Optional feature blocking core | Dependency tiering + fallbacks |
| Removing too many instances | Careful readiness checks, thresholds |

No single tool prevents cascades. The combination does.

## 18. Disaster Recovery: RPO and RTO

Everything so far handles component failures. Now consider disasters: a whole region down, a corrupted database, an accidental deletion of a production table, ransomware in your storage.

Two numbers define your disaster plan.

### RPO: Recovery Point Objective

How much data loss is acceptable, measured in time?

- RPO = 0        → no committed data may be lost

- RPO = 5 min    → losing the last 5 minutes of writes is acceptable

- RPO = 24 hours → losing a day is acceptable

RPO drives your replication/backup frequency:

| Mechanism | Achievable RPO (roughly) |
| --- | --- |
| Synchronous replication to another region | ~0 |
| Async replication | seconds (the lag) |
| Continuous log shipping (PITR) | seconds–minutes |
| Hourly snapshots | up to 1 hour |
| Nightly backup | up to 24 hours |

### RTO: Recovery Time Objective

How long may the system be down before service is restored?

- RTO = 1 minute  → automatic failover required

- RTO = 1 hour    → rehearsed manual procedures may suffice

- RTO = 1 day     → restore-from-backup workflows may suffice

RTO drives your standby infrastructure and automation.

### Requirements decide, not fashion

| System | Sensible Targets |
| --- | --- |
| Payment ledger | RPO ≈ 0, RTO minutes |
| Task tracker | RPO minutes, RTO ~1 hour |
| Analytics warehouse | RPO hours, RTO hours (rebuild from sources) |
| Cache | RPO irrelevant (rebuildable), RTO minutes |

Notice the last row: a cache needs no data recovery at all because the database is the source of truth. Classify data before spending money protecting it.

### Cost reality

Halving RPO or RTO can multiply cost: cross-region replicas, hot standbys, continuous log shipping, rehearsed automation. Buy the targets the business actually needs.

## 19. Backups

### Simple explanation

A backup is a separate copy of data kept so you can restore after loss or corruption.

### Replication is not a backup

Critical distinction:

- Replication copies EVERYTHING — including mistakes.

- DELETE FROM tasks;  → replicated to all replicas instantly.

Replicas protect against hardware failure. Backups protect against logical failure: bad migrations, accidental deletes, corruption, malicious acts. You need both.

### Backup types

| Type | What It Copies | Trade-off |
| --- | --- | --- |
| Full | Everything | Slow/expensive to take; simple to restore |
| Incremental | Changes since last backup | Cheap to take; restore needs the chain |
| Differential | Changes since last full | Middle ground |
| Snapshot | Point-in-time volume/image copy | Fast; often storage-system dependent |
| Continuous log archive (PITR) | Every change log segment | Enables restore to any second, not just backup times |

### Point-in-time recovery, conceptually

- 1. Restore the most recent full backup (say, 02:00).

- 2. Replay archived write logs from 02:00 to 14:37:29.

- 3. Stop just BEFORE the accidental DELETE at 14:37:30.

This is how you survive "someone dropped the table at 2:37 PM."

### The 3-2-1 rule

A classic guideline:

- 3 copies of the data

- 2 different storage types/media

- 1 copy off-site (different failure domain)

The off-site copy is what survives a region disaster or a compromised account deleting everything reachable.

Also: backup copies should be immutable or access-restricted so the same credentials that run production cannot delete the backups.

### Restore testing: the non-negotiable part

A backup you have never restored is a rumor.

Real failure stories share a pattern: backups existed for years; the first attempted restore was during the disaster; the restore failed (corrupt files, missing keys, wrong format, a step nobody remembered).

Schedule regular restore drills:

- Monthly: restore latest backup to a scratch environment

- Verify: row counts, checksums, application boots, sample queries work

- Measure: how long the restore took → that is your real RTO

Your RTO is not what the plan says. It is what the last drill measured.

## 20. Chaos Engineering and Game Days

### Simple explanation

Deliberately break things in a controlled way to prove the system survives — before reality does it uncontrolled.

### Formal terms

- Chaos engineering: controlled failure-injection experiments.

- Game day: a scheduled team exercise simulating a failure.

### Why it is necessary

You built redundancy, failover, breakers, and fallbacks. Do they actually work?

Untested reliability features rot silently:

- the failover script references an old hostname,

- the breaker threshold was never tuned,

- the standby's credentials expired,

- the runbook assumes a tool that was decommissioned.

### Safe progression

- 1. Staging: kill an app instance; verify LB reroutes.

- 2. Staging: add 500 ms latency to a dependency; verify timeouts/fallbacks.

- 3. Staging: fail the primary DB; verify promotion and routing.

- 4. Production, controlled: during business hours, small blast radius,

- one instance, with an abort switch and everyone watching.

- 5. Game day: simulate a region failover with the on-call team using only runbooks.

Rules: define a steady-state metric first (e.g., success rate ≥ 99.9%), limit blast radius, have an instant abort, never experiment on data you cannot restore.

## 21. Runbooks and Incident Response, Briefly

Tools handle seconds. Humans handle minutes. Prepare the humans too.

### Runbook

A step-by-step document for a known failure scenario:

- Runbook: Primary database failover

- Symptoms: write error rate spike, primary health check failing

- 1. Confirm failure via dashboard X (avoid acting on a blip)

- 2. Check replication lag on standby (data loss window)

- 3. Execute promotion command Y

- 4. Update routing via Z; verify writes succeed

- 5. Announce in incident channel; note possible lost writes for reconciliation

### Incident response shape

Detect → Triage → MITIGATE FIRST → Communicate → Recover fully → Postmortem

The key discipline: mitigate before diagnosing. Roll back the bad deploy, fail over, shed load — stop the bleeding. Root-cause analysis can happen after users are safe.

And check the most common cause first: what changed recently? Deployments and config changes cause most outages.

Postmortems should be blameless and produce concrete fixes ("add timeout to X", "alert on lag > 30 s"), not just narrative.

Observability — the logs, metrics, and traces that make all of this possible — gets its own full treatment later in the course.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| SPOF | Single point of failure: one component whose death stops everything |
| Redundancy | Extra copies of a component so one can fail safely |
| Active-active | All instances serve traffic simultaneously |
| Active-passive | One serves; standby waits to take over |
| N+1 | Run one more instance than peak requires |
| Failover | Switching work from failed component to healthy one |
| Failback | Returning work to the original component after repair |
| Split brain | Two nodes both believing they are the primary |
| Fencing | Blocking a stale primary/lock-holder from acting |
| Circuit breaker | Fail fast instead of calling a known-failing dependency |
| Bulkhead | Isolated resource pool per dependency |
| Fallback | Alternative behavior when the normal path fails |
| Rate limiting | Capping request frequency to protect capacity |
| Token bucket | Rate limiter allowing bursts up to a capacity |
| Load shedding | Deliberately rejecting work under overload |
| Graceful degradation | Core keeps working; optional features reduced/hidden |
| Backpressure | Pushing back on producers when consumers can't keep up |
| Admission control | Deciding at the door whether to accept work |
| Cascading failure | Small failure spreading into system-wide failure |
| Retry storm | Retries multiplying load on a struggling dependency |
| RPO | Maximum acceptable data loss, in time |
| RTO | Maximum acceptable downtime duration |
| PITR | Point-in-time recovery via log replay |
| Restore drill | Practicing restoration to prove backups work |
| Chaos engineering | Controlled failure injection to verify resilience |
| Game day | Rehearsed team failure simulation |
| Runbook | Written steps for handling a known failure |
| Blast radius | How much of the system one failure can affect |

# Mental Model

- Failure is WHEN, not IF

- ↓

- Know your SPOFs and blast radii

- ↓

- Redundancy + tested failover for stateful cores

- ↓

- Per-dependency containment:

- timeout → retry (bounded) → breaker → bulkhead → fallback

- ↓

- Capacity protection:

- rate limit → admission control → load shed → backpressure

- ↓

- Degradation plan by dependency tier

- ↓

- Disaster plan: RPO/RTO → backups + PITR + restore drills

- ↓

- Practice: chaos experiments, game days, runbooks

One sentence to remember:

Detect fast, contain small, degrade honestly, recover provably.

# Architecture Diagram

Let us evolve an architecture for reliability, explaining each addition.

## Stage 0: Everything Is a SPOF

[Client] → [One LB] → [One App Server] → [One DB]

Any box dies → outage. No backups mentioned → data at risk.

## Stage 1: Redundant Stateless Tier

- [Client]

- |

- v

- [Managed/Redundant Load Balancer]

- |

- +--> [App Server 1]  (zone A)

- +--> [App Server 2]  (zone B)

- +--> [App Server 3]  (zone A)   ← N+1 headroom

Why: stateless servers (Chapter 8) are interchangeable; spread across zones so one zone failure is survivable; health checks remove dead instances.

New complexity: LB itself must be redundant (managed services usually are).

## Stage 2: Database Redundancy and Failover

- App Servers

- |

- +--> [Primary DB]  (zone A)

- |

- | replication

- v

- [Standby DB]  (zone B)

Why: the DB is stateful, so active-passive with promotion. Async lag = your failover RPO; choose sync if loss is unacceptable.

New complexity: promotion logic, split-brain protection, routing updates, lag monitoring.

## Stage 3: Containment Inside Each App Server

- [App Server]

- |

- +--> [Bulkhead: payments 50] --[Breaker]--> Payment Service

- +--> [Bulkhead: catalog 100] -------------> Database

- +--> [Bulkhead: recs 30]     --[Breaker]--> Recommendation Service

- |

- fallback: popular items

Why: the opening story. Timeouts everywhere; breakers stop calling failing deps; bulkheads cap the damage; fallbacks keep pages useful.

New complexity: pool sizing, breaker tuning, fallback logic to write and test.

## Stage 4: Capacity Protection at the Edge

- [Client] → [Edge: rate limiting + admission control]

- |

- v

- [Load Balancer] → app tier

- |

- under overload: shed low-priority (503 + Retry-After)

Why: retries and spikes must not convert a brownout into a blackout.

## Stage 5: Disaster Recovery

- REGION A (active)                REGION B (recovery)

- [LB → App tier → Primary DB]  --->  [Standby DB / warm stack]

- |                          ^

- | log archive              | restore/PITR

- v                          |

- [Backups: immutable, off-site, separate account]

Why: region loss, corruption, and human error are not covered by in-region redundancy. Backups are isolated so a compromised production account cannot delete them.

New complexity: cross-region cost, replication lag, rehearsed failover runbooks, regular restore drills.

Every stage added a failure it defends against and a complexity it introduces. That is the pattern of all reliability work.

# Step-by-Step Request Flow

## Flow A: Request During a Dependency Outage (Containment Working)

Scenario: Recommendation Service is down. User opens a product page.

- 1. Client → LB → App Server 2.

- 2. App checks breaker for Recommendations: OPEN (tripped 20 s ago).

- 3. App does NOT call Recommendations. Fallback path chosen instantly.

- 4. App fetches product data: catalog bulkhead has free threads;

- DB query has a 300 ms statement timeout; succeeds in 20 ms.

- 5. Fallback: read "popular items" list from cache (2 ms).

- 6. Response 200: product details + popular items, recommendations hidden.

- 7. Total latency: ~80 ms. User barely notices.

- 8. Meanwhile, breaker is HALF-OPEN on one probe request per cooldown;

- when Recommendations recovers, probes succeed → breaker CLOSED → feature returns.

Compare with the opening story: same dependency failure, no outage — because timeout, breaker, bulkhead, tiering, and fallback each did their job.

## Flow B: Primary Database Failover

- 1. Primary health checks fail 3 consecutive times (15 s window).

- 2. Cluster coordinator checks quorum: majority agrees primary is unreachable.

- 3. Fencing: old primary's write access is revoked (prevents split brain).

- 4. Standby lag checked: 2 s behind → up to ~2 s of writes may be lost (known RPO).

- 5. Standby promoted to primary.

- 6. Routing updated (connection strings/service discovery); pools reconnect.

- 7. Write smoke test succeeds; alerts fire; incident channel opened.

- 8. Lost-write window logged for reconciliation (e.g., idempotent client retries

- and outbox events let many "lost" operations be safely re-applied).

- 9. Old primary repaired later, rejoins as a replica. Failback is a planned choice.

# Simple Example

Two stateless app servers behind a load balancer, shared session store (Chapter 8).

Kill Server 1 at peak traffic.

- Health check fails within ~15 s; LB removes it.

- In-flight requests on Server 1 fail; clients retry GETs safely; retried POSTs carry idempotency keys (Chapter 4) so no duplicates.

- Sessions live in the shared store → users stay logged in.

- Server 2 alone must handle peak → this only works because we ran N+1.

- Autoscaler launches a replacement; readiness gates traffic until warm.

User-visible impact: a few seconds of errors for a fraction of requests. Not an outage.

Now remove any one ingredient — shared sessions, N+1 headroom, idempotency — and re-run the scenario mentally. Each removal turns a non-event into an incident. That is how you audit a design.

# Practical Example: Payment Provider Outage

Your checkout depends on an external payment provider. It goes down for 20 minutes. This will happen; providers have outages.

Design decisions in advance:

- Timeout: provider p99 is 1.5 s → timeout 3 s, inside a 6 s checkout budget.

- Retries: 1 retry on timeout, with the same provider idempotency key — a timeout might mean the charge succeeded (Chapter 10's "unknown" outcome). Never retry with a fresh key.

- Breaker: opens after repeated failures; checkout fails fast with "payments temporarily unavailable, please try again shortly."

- State machine: orders enter payment_pending, never paid, until confirmed. A reconciliation job later queries the provider by idempotency key to resolve unknowns — this catches charges that succeeded during timeouts.

- Queue: confirmation emails and fulfillment events wait on PaymentConfirmed; nothing downstream acts on unconfirmed payments.

- Honesty: never show "paid" without confirmation. Offer "we'll email you when payment completes" only if you truly built the pending flow.

- Webhooks: provider recovery may deliver a burst of delayed callbacks — consumers are idempotent (Chapter 9), so replays are safe.

Notice: most of this is decisions and states, not new infrastructure. Reliability is often design discipline, not more boxes.

# Scaling Example

Reliability economics change with scale.

Failure frequency (from the intro): 1,000 servers ≈ daily failures. Automation (health checks, auto-replacement, autoscaling) stops being optional — humans cannot hand-fail-over daily events.

Headroom math: peak needs 10 instances.

- Run 10: any failure = degradation

- Run 11 (N+1): survive one instance

- Survive a zone (3 zones): run ~15, so any zone's 5 can vanish

Redundancy cost is roughly the headroom fraction. N+1 at 10 instances = 10% overhead; at 2 instances = 50% overhead. Small systems pay proportionally more for redundancy — one reason tiny systems sometimes accept SPOFs consciously.

Blast radius partitioning: at large scale, split into cells/shards so one failure affects 5% of users, not 100%. One queue per tenant group, one DB shard per user range (Chapter 6), independent fleets per critical path. Scale makes "contain small" both harder and more valuable.

# Failure Scenario

Ask of each: detect / mitigate / recover / degrade.

1. Bad deployment. Error rate spikes 2 minutes after release. Detect: deploy-correlated alert. Mitigate: instant rollback (keep previous version deployable). Recover: fix forward later. Lesson: most outages are changes; make changes reversible.

2. Certificate expiry. Every client rejects TLS. Detect: expiry-date alert 30 days out (this failure is scheduled — inexcusable to miss). Mitigate: automated renewal. Degrade: nothing helps once expired; prevention is the whole game.

3. Retry storm after brief DB blip. DB recovers but app-tier retries keep it pinned. Mitigate: retry budgets + jitter + breakers; temporarily shed load to let it breathe.

4. Split brain during network partition. Both DB nodes accept writes. Detect: divergent write logs / two primaries metric. Mitigate: quorum + fencing beforehand; after the fact, reconcile using version vectors/business rules — painful, sometimes lossy. This is why prevention beats cure.

5. Accidental table deletion. Replicas faithfully replicate the DELETE. Recover: PITR to one second before the mistake. Degrade meanwhile: read-only mode on unaffected data. Prevent: permissions, review on destructive migrations, delayed replicas (a replica intentionally 1 hour behind can be a fast recovery source).

6. Region outage. Everything in one region is gone. Recover: cross-region failover per runbook; RPO = replication lag; RTO = rehearsed time. If you never rehearsed it, your real RTO is "unknown, probably hours."

7. Cache cluster loss. DB hit rate explodes (Chapter 7). Mitigate: breakers on cache, request coalescing, rate limits, serve stale where allowed; warm gradually — a cold cache under full traffic is its own outage.

8. Queue backlog explosion. Consumers fell behind (Chapter 9). Mitigate: admission control on producers, scale consumers, shed disposable messages; protect critical queues via separate bulkheads.

9. Slow-but-alive instance. Passes shallow health checks, serves 10-second responses. Detect: per-instance latency metrics, not just up/down. Mitigate: latency-aware LB or eject on p99; the "slow is worse than dead" lesson from Chapter 10.

10. Backup found corrupt during the disaster. No mitigation exists at 3 AM. The only fix happened last month: restore drills. This scenario is why section 19 insisted.

# Trade-Offs

1. Redundancy vs cost. Every standby, headroom instance, and cross-region copy costs money. Buy redundancy per requirement: 99.9% needs less than 99.99%. Over-buying reliability is also a failure — of judgment.

2. Sync vs async replication (recap with DR lens). Sync: RPO≈0, slower writes, replica trouble can block writes. Async: fast writes, failover may lose the lag window. Match to data criticality, per data class — payments sync, analytics async.

3. Automatic failover vs manual. Auto: seconds of downtime, risk of wrong failover/split brain. Manual: safer judgment, minutes-to-hours of downtime. Common: auto for clear-cut instance death; guarded/manual for ambiguous partitions.

4. Load shedding vs serving everyone. Rejecting requests feels wrong and is often right. A fast 503 to 20% beats timeouts for 100%. Trade-off: which users get shed — make it priority-based and explicit, not random cruelty.

5. Fail fast vs patient retry. Breakers/timeouts give fast errors; sometimes the dependency would have answered in 200 more ms. Tune from latency distributions, not vibes.

6. Degradation vs correctness. Stale recommendations: fine. Stale balances: not. Every fallback must be audited for honesty. When in doubt on money/permissions/inventory: fail honestly instead of serving stale.

7. Deep health checks vs shallow. Deep checks catch more real problems but can eject the whole fleet over an optional dep (the trap in section 7). Shallow checks + separate dependency alerting + feature degradation usually wins.

8. Chaos in production vs safety. Prod experiments find real bugs staging hides; they also risk real harm. Bound blast radius, abort switches, business hours, and never on unrecoverable data.

# Common Beginner Mistakes

- Designing only the happy path. No timeouts, no fallbacks, no failure answers. The opening story is the result.

- Timeouts of 30 seconds on 100 ms dependencies. That is resource hoarding, not patience.

- Retries at every layer. 3×3×3 = 27× load on the struggling component.

- Retrying non-idempotent operations. Double charges, duplicate orders.

- One global thread/connection pool. Any slow dependency starves everything. No bulkheads.

- Readiness checks that depend on optional services. Search hiccups → whole fleet ejected → self-inflicted outage.

- "We have replicas, so we're backed up." Replicas replicate your DELETE too. Backups + PITR are separate.

- Never restoring a backup. Untested backup = hope. First real restore must not be during the disaster.

- Redundancy in one failure domain. Three replicas, one rack/region/account. One event kills all three.

- Automatic failover without fencing. Split brain writes divergent truths.

- Accepting all work under overload. Unbounded queues turn brownouts into blackouts. Shed instead.

- Treating optional features as critical. Recommendations must never be able to take down checkout. Tier your dependencies.

- No headroom (running exactly N). First failure = capacity outage. N+1 minimum for anything that matters.

- Reliability features never exercised. Breakers untuned, failover scripts stale, runbooks fictional. Chaos and game days or it didn't happen.

# Deep Dive

## Deep Dive 1: Availability Math — Series and Parallel

Components in series (all must work) multiply availability:

- LB 99.99% × App 99.9% × DB 99.9%

- = 0.9999 × 0.999 × 0.999 ≈ 0.9979 → ~99.79%

Chains are weaker than their weakest link — and every added mandatory hop makes it worse. This is the mathematical argument for fewer critical dependencies and for dependency tiering.

Parallel redundancy (any one suffices), assuming independent failures:

- Two servers, each 99% available:

- P(both down) = 0.01 × 0.01 = 0.0001

- Availability = 99.99%

Two nines become four nines — if independent. Same rack power? Same region? Same bad config pushed to both? Independence collapses, and so does the math. Correlated failure is why zones, regions, accounts, and staged rollouts exist.

## Deep Dive 2: Cascading Failure, with Numbers

100 rps incoming; each request needs 1 recommendation call.

Normal: recs 50 ms → concurrency ≈ 100 × 0.05 = 5 threads busy. Fine.

Recs slows to 5 s: concurrency ≈ 100 × 5 = 500 threads needed. Pool is 200. Queue grows; latency for everything explodes; health checks (sharing the pool!) time out; instances ejected; survivors get 150 rps each...

Now apply the stack: timeout 300 ms caps recs concurrency at ~30 (bulkhead size). Excess recs calls fail fast → breaker opens → concurrency ≈ 0. Catalog untouched. Same failure, contained by arithmetic you can do in an interview.

Concurrency ≈ arrival rate × latency. This one formula (Little's Law, informally) predicts most thread-pool disasters.

## Deep Dive 3: Circuit Breaker Tuning

Too sensitive: one blip trips it; users lose a working feature. Too dull: 30 seconds of timeouts before tripping.

Starting points: minimum request volume (don't trip on 2 of 3 requests), error-rate threshold ~50%, rolling 10 s window, 30 s open, 3 half-open probes. Count timeouts and 5xx as failures; do not count 4xx client errors — the dependency is healthy; the requests are bad. Per-dependency breakers, dashboarded state, alert on open.

## Deep Dive 4: Bulkhead Sizing

Use the concurrency formula. Payments: 20 rps × 0.4 s ≈ 8 concurrent → pool 25 (headroom). Recommendations: 100 rps × 0.05 s ≈ 5 → pool 30 caps its worst case. Sum of pools ≤ total threads, with slack. Revisit after latency changes — a dependency getting 10× slower silently needs 10× concurrency; the cap is what saves you.

## Deep Dive 5: Rate Limiter Comparison in One Table

| Algorithm | Burst Handling | Smoothness | State | Typical Use |
| --- | --- | --- | --- | --- |
| Fixed window | Boundary double-burst | Poor | Tiny counter | Cheap coarse limits |
| Sliding window | Fair | Good | More (or approximated) | Public API fairness |
| Token bucket | Allows burst ≤ capacity | Average bounded | 2 numbers | Most APIs; provider clients |
| Leaky bucket | Absorbs into queue | Perfect output rate | Queue | Protecting hard-capped downstreams |

## Deep Dive 6: RPO/RTO Worked Example

Nightly full backup at 02:00; disaster at 18:00.

RPO without logs: lose 16 hours. With continuous log archive: replay to 17:59:59 → lose ~seconds.

RTO estimate: restore 500 GB at ~100 MB/s ≈ 5,000 s ≈ 83 min, + log replay + verification + routing ≈ plan ~2–3 hours. If the business needs RTO 5 min, nightly-backup restore cannot meet it — you need a warm standby and failover, not a faster backup. Targets choose architecture, not the reverse. And measure the drill, don't trust the estimate.

## Deep Dive 7: The Failover Data-Loss Window

Async lag 5 s at failure: committed-but-unreplicated writes are lost on promotion. Reduce the window: sync for critical tables only; lag monitoring with write-throttling when lag > threshold; after failover, reconcile using client idempotency keys and outbox replays — many "lost" writes are safely re-submittable. Publish the honest statement: "up to N seconds of writes may need re-submission" — that is an RPO the business signed for.

## Deep Dive 8: Blast Radius and Cells

Partition users into independent cells (app fleet + DB shard + queue per cell). One cell's failure affects 1/K of users. Costs: routing layer, per-cell ops, cross-cell features get harder. This is the large-scale endpoint of "contain small": make the architecture itself a bulkhead.

## Deep Dive 9: Safe Chaos Experiment Template

- Hypothesis: killing 1 of 4 API instances keeps success rate ≥ 99.9%

- Steady-state metric: 5-min success rate

- Blast radius: one instance, one zone, business hours

- Abort: re-add instance / halt experiment if success < 99.5%

- Run → observe → record → fix what broke → repeat monthly

The experiment's value is the fixes it forces, not the killing.

## Deep Dive 10: Dependency Tiering Worksheet

For each dependency write one row: name / tier / timeout / retry policy / breaker? / bulkhead size / fallback / owner alert. This single table, filled honestly, prevents most cascading designs — and it is a superb interview artifact: drawing it is failure-first thinking made visible.

# Active Learning Checks

## Think About It

Q: Why is a slow dependency often more dangerous than a dead one?

A direction: A dead dependency fails fast and gets routed around. A slow one holds threads/connections for its full latency, exhausting shared resources — concurrency ≈ rate × latency — and drags healthy paths down with it.

## Predict

Q: Client retries ×3, gateway retries ×3, service retries ×3. The deepest dependency is struggling. What load does it see per user action, worst case?

A direction: Up to 27 attempts. Retry amplification; fix with single-layer retries, budgets, jitter, breakers.

## Find the Bottleneck

Q: During an incident: DB healthy, CPU low everywhere, but all 200 threads per instance are BLOCKED waiting on an external API, and the readiness endpoint shares the pool. What fails next?

A direction: Readiness times out → LB ejects all instances → total outage from an external slowdown. Fixes: bulkhead that API, short timeout, breaker, separate/shallow health endpoint.

## Find the Failure

Q: DELETE FROM orders WHERE ... runs without its WHERE on the primary. You have 3 healthy replicas and nightly backups, no log archive. What is your best recovery, and what does it cost?

A direction: Replicas already deleted too. Restore last night's backup → lose up to ~24 h of orders (your real RPO). PITR would have cut loss to seconds. Also: a delayed replica would have helped; permissions/review should have prevented it.

## Compare

Q: During a partition, should a payments service (a) keep charging on both sides and reconcile, or (b) refuse charges until quorum?

A direction: (b). Duplicate/conflicting charges are unacceptable; availability is the right sacrifice here. The opposite choice fits likes/view-counts. Requirements pick the CAP side (Chapter 10).

## Design This

Q: Recommendations are down. Design the product-page behavior.

A direction: Tier 3 dep: 200–300 ms timeout, small bulkhead, breaker; fallback = cached popular items or hidden section; page still 200 with product data; alert + auto-recover via half-open probes. Never let recs touch checkout resources.

# Architecture Exercise

## Weak Design

[Client] → [One Nginx VM] → [One App VM (sessions in memory)] → [One MySQL VM]

Also: 30 s timeouts on all calls; retries ×5 at every layer; readiness checks call every dependency; nightly backup never restored; all VMs in one zone; recs/search/analytics called synchronously in-request from the shared pool.

Task: rank the fixes; you cannot do everything at once.

## Hints

Hint 1 — Requirements: What availability does the business need? What data loss is tolerable? Rank by blast radius × likelihood.

Hint 2 — Architecture: Cheapest big wins first: statelessness + second app instance + LB pair/managed LB; sessions to shared store (Ch 8).

Hint 3 — Scaling/Containment: Timeouts to ~2×p99; retries only at edge with jitter; bulkheads + tiering so optional deps can't starve core; shallow readiness.

Hint 4 — Reliability/DR: DB replica in another zone + tested failover runbook; backups off-zone + PITR; monthly restore drill; then chaos-test each claim.

## Improved Direction

- [Managed LB] → [App ×3 across 2 zones, stateless]

- |  per-dep: timeout/breaker/bulkhead/fallback

- +--> [Session cache (replicated)]

- +--> [Primary DB zone A] --repl--> [Standby zone B]

- +--> [Queue] → optional work async

- [Backups: immutable, off-site] + [PITR logs] + [monthly restore drill]

- [Edge rate limit + priority load shed] + [runbooks + game days]

Ordered, justified, testable — not a shopping list of boxes.

# Design Exercise: Degradation Plan for an E-Commerce Site During Database Failure

Problem: The primary DB is unavailable; failover is in progress (est. 10 min). Define behavior per feature. Constraints: never fake payment success; never oversell inventory; keep revenue paths alive where honestly possible.

## Steps

1. Tier the features. Browse/search (Tier 2, cacheable) · product detail (Tier 2) · cart (session store, independent) · checkout (Tier 1: needs inventory + payment truth) · reviews/recs (Tier 3) · order history (Tier 1 data, but reads could degrade).

2. Decide per feature.

| Feature | During DB Outage |
| --- | --- |
| Homepage/browse | Serve cached pages (CDN/app cache); banner: "some info may be delayed" |
| Search | Cached popular results or category browse; label degraded |
| Product detail | Cached copy; hide "add to cart" if stock unverifiable or mark "availability confirmed at checkout" |
| Cart | Works (session store) |
| Checkout | Pause with honest message + notify-me; do NOT queue blind charges |
| Recs/reviews | Hidden |
| Order history | "Temporarily unavailable" (honest) rather than stale-as-fresh |

3. Why not queue orders? Accepting orders without inventory verification risks overselling and charging for unfulfillable orders — correctness beats conversion here. A "reserve later" flow is possible only if the business accepts explicit backorder semantics; that's a product decision, not a default.

4. Protect the recovery. While DB is down: shed disposable traffic, rate-limit aggressive refreshers, breakers open on DB paths so threads don't pile up; when DB returns, warm caches and ramp traffic — full cold-cache load can re-kill it (Ch 7).

5. Comms + practice. Status banner, support macros; game-day this exact scenario quarterly.

## Hints (if solving yourself first)

- Requirements: which promises are legally/financially binding? Those define Tier 1.

- Architecture: what already lives outside the DB (CDN, session cache)? That's your degraded surface.

- Scaling: what happens at the moment of recovery? Cold caches + retry backlog.

- Reliability: every fallback must pass the honesty audit — stale display ok, stale commitment never.

Final solution: the table above + honest checkout pause + recovery ramp + rehearsal. Degradation designed in advance beats improvisation at 3 AM.

# Practice Questions

## Conceptual

- Why is failure "normal" at scale? 2. Reliability vs availability vs durability? 3. What is a SPOF; name three hidden ones. 4. Active-active vs active-passive? 5. What is N+1 and why isn't N enough? 6. Why must redundant copies fail independently? 7. Four steps of failover? 8. What is split brain; two preventions? 9. Why can deep readiness checks cause outages? 10. How to pick a timeout value? 11. Which errors deserve retries; which never? 12. What is retry amplification? 13. Circuit breaker's three states? 14. Why per-dependency breakers? 15. What is a bulkhead; two resource types it applies to? 16. Fallback honesty rule? 17. Token bucket vs leaky bucket? 18. Fixed-window boundary problem? 19. Why can rejecting 20% of requests save the system? 20. What is dependency tiering? 21. RPO vs RTO in one sentence each? 22. Why isn't replication a backup? 23. What is PITR? 24. What is a restore drill; why mandatory? 25. What is a game day?

## Scenario

S1. Recs latency 50 ms→5 s; pool 200; 100 rps. Compute needed concurrency; predict the outage; name four fixes. (500 needed vs 200 → exhaustion; timeout/bulkhead/breaker/fallback.)

S2. Async lag 8 s at primary death. State the RPO reality and two ways to shrink it. (≤8 s loss; sync-for-critical, lag-throttling; reconciliation via idempotency/outbox.)

S3. Limit 100/min fixed-window; client bursts 100 at :59 and 100 at :01. Legal? Fix? (Legal-but-200-in-2 s; sliding or token bucket.)

S4. All breakers open after a network blip; features gone though deps recovered. Diagnosis? (Half-open probes failing/too few; thresholds too twitchy; tune volume/window/probes.)

S5. Restore drill: 500 GB takes 3 h; business RTO is 15 min. Conclusion? (Backup-restore can't meet RTO → warm standby + failover; targets choose architecture.)

## Calculations

C1. Series: 99.99% × 99.9% × 99.9% ≈ ? (~99.79%.) C2. Two independent 99% instances, either suffices → ? (99.99%.) C3. Peak needs 6 instances; survive one zone of 3 → run? (~9, N per zone 3 → losing 3 leaves 6.) C4. 3-layer ×3 retries → max attempts on deepest dep? (27.) C5. Backups every 6 h; failure at 5 h 59 m after last → worst-case loss? (~6 h; PITR reduces to log-shipping lag.)

# Interview Questions

Q1. "How do you make a system highly available?" Direction: define the target (99.9? 99.99?); remove SPOFs with redundancy across independent zones + N+1 headroom; stateless tier behind redundant LB; DB primary/standby with tested failover; containment (timeouts/breakers/bulkheads); shedding/degradation; backups+PITR with drills; measure and rehearse. Emphasize: availability is designed per requirement, not bought as a product.

Q2. "A dependency is slow, not down. What happens and what do you do?" Direction: concurrency = rate × latency → pool exhaustion → cascade; short timeouts, bulkheads, breaker on latency too, fallback, shed; slow-is-worse-than-dead.

Q3. "Explain circuit breaker states." Direction: closed counts failures; open fails fast + fallback + cooldown; half-open probes; per-dependency; don't count 4xx; pair with fallback.

Q4. "Retries: when do they help, when do they cause outages?" Direction: transient + idempotent + bounded + backoff/jitter + budget; amplification 3³=27; single-layer retries; breakers stop retrying dead deps.

Q5. "RPO vs RTO?" Direction: data-loss window vs downtime window; examples; targets pick mechanisms (sync repl / PITR / warm standby); drill-measured RTO is the real one.

Q6. "We have three replicas. Are we safe from data loss?" Direction: no — replicas copy logical mistakes; need isolated immutable backups + PITR + restore tests; also correlated-failure domains.

Q7. "What is load shedding and when is it right?" Direction: overload math (accept-all → zero goodput); priority tiers; fast 503+Retry-After; protect critical paths.

Q8. "How do you prevent split brain?" Direction: quorum-majority promotion, fencing tokens/access revocation, conservative auto-failover; detection via divergent-primary metrics.

Q9. "Design checkout behavior when the payment provider is down." Direction: timeout+same-key retry, breaker, pending state machine, reconciliation by idempotency key, honest UX, idempotent webhook consumers on recovery.

Q10. "What would you do in the first 10 minutes of an outage?" Direction: mitigate before diagnose; check recent changes → rollback; dashboards for blast radius; failover/shed per runbook; communicate; postmortem after.

Q11. "Why test failure in production?" Direction: staging lies (traffic, data, config drift); bounded blast radius, steady-state metric, abort switch; game days prove runbooks; untested reliability rots.

# Self-Check

Can you:

- explain why slow beats dead in danger, using concurrency ≈ rate × latency?

- list your architecture's SPOFs, including three non-server ones?

- walk a DB failover with quorum, fencing, lag/RPO, routing, failback?

- configure a breaker (window, threshold, cooldown, probes) and its fallback?

- size a bulkhead from rps and p99?

- compute retry amplification and name three storm defenses?

- choose a rate-limit algorithm and defend fail-open vs closed for a given endpoint?

- build a degradation table for a site you know, feature by feature, honestly?

- state RPO/RTO for payments vs analytics and pick mechanisms to match?

- explain why last night's untested backup is not a recovery plan?

- write a five-line chaos experiment with steady-state and abort?

Weak spots → reread: §8–12 (containment), §18–19 (DR), Deep Dives 1–2 and 6.

# DSA/Backend/Coding Connection

| Programming Concept | Reliability Connection |
| --- | --- |
| try/except/finally | timeouts, fallbacks, cleanup |
| Bounded queue / semaphore | bulkheads, admission control |
| Exponential backoff loop | retry policy with jitter |
| State machine | breaker states; payment pending/paid flows |
| Circuit-breaker as memoized failure state | fail-fast caching of "dependency is down" |
| Token bucket ≈ rate-limiter with counter+timestamp | classic interview coding problem |
| Little's Law (rate × latency) | pool sizing arithmetic |
| Checksums / hashing | backup verification, corruption detection |
| Idempotent function design | safe retries everywhere |
| Unit tests / property tests | chaos experiments are tests at system scope |
| Immutable data / append-only log | PITR, immutable backups, fencing |

A token bucket is ~20 lines of code (tokens, last_refill, capacity, refill_rate) — implement it once and you will never forget the trade-off between burst and average. A breaker is a small state machine with a counter and a clock. Reliability patterns are ordinary data structures and state machines, promoted to architecture.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- why failure must be treated as normal, not exceptional,
- the difference between reliability, availability, and durability,
- what a single point of failure is, including hidden ones,
- what redundancy is and when it actually helps,
- what active-active and active-passive mean,
- what failover is and why it is risky,
- how health checks support failure detection,
- how to set timeouts and retry policies safely,
- what retry storms and retry amplification are,
- what a circuit breaker is and how its states work,
- what bulkheads are and how they isolate failures,

## Key Takeaways (recorded)

- Failure is routine; reliability is engineered, not hoped for.
- We built the full toolkit:
- Accept & classify: failure-at-scale math; reliability vs availability vs durability; detect/mitigate/recover/degrade for every component.
- Structure: find SPOFs (including certs, DNS, regions, humans); redundancy active-active/passive; N+1; independence; failover with quorum, fencing, lag-aware RPO, routing, failback.
- Contain: shallow-vs-deep health checks; timeouts from p99 and budgets; safe retries (transient, idempotent, bounded, jitter, budgets, single-layer); per-dependency circuit breakers with fallbacks; bulkheads sized by concurrency ≈ rate × latency.
- Protect capacity: rate limits (fixed/sliding/token/leaky, fail-open vs closed); load shedding by priority; graceful degradation via dependency tiering and honest fallbacks; backpressure/admission control.
- Survive disasters: RPO/RTO chosen by business, met by sync/async replication, PITR, isolated immutable backups, 3-2-1, and measured restore drills.
- Prove it: chaos experiments with blast-radius limits, game days, runbooks, mitigate-first incident response, blameless postmortems.
- The opening cascade — optional recs killing checkout — is defeated not by one magic component but by the stack: timeout → bulkhead → breaker → fallback → tiering, with shedding and honest UX behind it.
- Detect fast, contain small, degrade honestly, recover provably.

