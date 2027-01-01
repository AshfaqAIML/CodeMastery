---
lesson_id: SYSTEM-DESIGN-CH01-L15
title: "Chapter 15 — Observability, Operations, and Incident Management"
chapter_id: SYSTEM-DESIGN-CH01
course_id: SYSTEM-DESIGN
status: published
published: true
difficulty: "beginner"
estimated_minutes: 41
order: 15
tags: "system-design,backend,architecture,scalability"
original_slug: "chapter-15-observability-operations-and-incident-management"
---

**Summary.** Because in a distributed system, users report symptoms, not causes.
**Prerequisites.** None recorded.

**Learning objectives.** By the end of this lesson you should be able to:
- By the end of this chapter, you should understand:
- monitoring vs observability, and why distributed systems need the latter,
- the three pillars — logs, metrics, traces — and the question each answers,
- the four golden signals and the RED / USE methods,
- structured logging, levels, context, correlation IDs, redaction, and cost,
- metric types, percentiles, why averages lie, and cardinality,
- spans, trace context propagation across HTTP and queues, and sampling,
- profiling, lightly,
- how to correlate logs, metrics, and traces into one investigation,
- dashboards designed for 3 AM,
- alerting on symptoms, severity, page vs ticket, and alert fatigue,
- SLI, SLO, SLA, error budgets, and burn-rate alerts,

---

# Chapter 15 — Observability, Operations, and Incident Management

In Chapter 14, you learned to secure the boundaries: verify identity, authorize every object, keep credentials short and revocable, protect data and secrets, and emit audit events. You ended with a promise: a secure, reliable system you cannot see into is still a mystery.

This chapter keeps that promise.

Chapter 11 gave you the tools to survive failure. Chapter 13 gave you services, queues, and sagas that span machines and time. Chapter 14 gave you security events worth watching. But none of those help if, at 3 AM, you cannot answer:

Is the system healthy right now? Which requests are slow, and where is the time going? What changed just before this started? Is this bad enough to wake someone up? What do we do first?

That is observability and operations. It is the discipline of making a system's internal state visible from its outputs, and then running it safely: alerting, deploying, responding to incidents, learning, and planning capacity.

This chapter completes Part III. After it, you will have the full engineering toolkit — and Part IV will use all of it to design real systems.

One refrain:

Metrics tell you something is wrong. Logs tell you what happened. Traces tell you where it went wrong. Changes tell you why. And SLOs tell you whether it matters enough to act.

## Why This Matters

Because in a distributed system, users report symptoms, not causes.

"The app is slow" could be DNS, a cold cache, a missing index, a retry storm, a bad deploy, a hot shard, a saturated connection pool, or a slow dependency. Chapter 12's edge, Chapter 6's database, Chapter 9's queues, Chapter 13's services — every one can be the culprit. Without telemetry, you guess. With telemetry, you walk a method.

And because most outages are changes (Chapter 11). Deployments, config flips, feature flags, migrations. If you cannot correlate "when did this start?" with "what changed then?", you will spend hours on root cause while users suffer. Operations is the discipline of making changes safe and reversible, and making the system tell you when a change went wrong.

Finally, because reliability is a budget, not a vibe. "The site seems fine" is not an engineering statement. "We have consumed 60% of this month's error budget in 4 days" is. SLOs turn reliability into a number that decides when to ship features and when to stop and fix. That is how mature teams operate.

## Prerequisites

You should be comfortable with:

- request flow, edge, services, databases, caches, queues (Chapters 2–13),

- latency percentiles, capacity, availability nines (Chapter 3),

- health checks, cascading failures, mitigate-first, runbooks (Chapters 8, 11),

- correlation IDs and tracing requirements across async flows (Chapters 9, 13),

- audit logging and redaction (Chapter 14).

This chapter turns those into a working operational practice.

# Start With a Real-World Problem

The Green Dashboard Incident.

TaskTracker's dashboard is green. Average latency: 80 ms. Error rate: 0.2%. CPU: 40%. Everything looks healthy.

Support tickets say otherwise: "Saving a task takes 8 seconds. Sometimes it times out." Not all users — a subset. The team opens the dashboard. Green. They SSH into a server and grep logs. Millions of lines, no request IDs, no way to tie a log line to a user's complaint. They restart a server. Nothing changes. They add more servers. The database gets worse (Chapter 6/8's lesson, learned the hard way). Six hours pass.

Eventually someone notices: a deploy two days ago added a "comment count" feature. For each task in a list, it issues a separate query. Users with many tasks get an N+1 explosion (Chapter 6). The average stayed green because most users have few tasks. The p99 for one endpoint, for heavy tenants, was catastrophic.

Every missing capability in that story maps to a section of this chapter:

- Average-only metrics hid the tail → percentiles (§4–5).

- No per-endpoint/tenant breakdown → labels and cardinality discipline (§4).

- No request IDs in logs → structured logging + correlation (§3, §8).

- No trace → distributed tracing (§6) would have shown the N+1 spans in one picture.

- "What changed?" took six hours → change markers + deployment safety (§14).

- Adding servers made it worse → the debugging method (§18) and Chapter 11.

- No alert fired → symptom-based alerting on SLO burn (§10–12).

The system was not unobservable because it was broken. It was unobservable because nobody designed it to be seen. This chapter fixes that.

# Intuition

Think of a hospital patient.

- Vital signs — heart rate, temperature, blood pressure — are metrics. Cheap, continuous, numeric. They tell you something is wrong, fast. They do not tell you why.

- The patient chart and nurse notes are logs. Discrete events with context: "14:02, administered medication X, patient reported nausea." They tell you what happened.

- A tracer dye injected and imaged as it flows through the body is a trace. It follows one request through every organ and shows where it got stuck.

- The monitor wall is a dashboard. The alarms are alerts — and if every alarm beeps for every minor fluctuation, staff start ignoring them (alert fatigue), which is how real patients die.

- Triage is incident response: stabilize first, diagnose second (Chapter 11's mitigate-first).

- The morbidity & mortality conference is the postmortem: blameless, timeline-driven, focused on system fixes, not shame.

- And "the patient must be stable 99.9% of the time" is an SLO — a target that tells you when to act.

A hospital does not bolt monitors on after the patient crashes. Monitoring is designed in. Same for software.

# Core Concept

## 1. Monitoring vs Observability

### Simple explanation

Monitoring checks known failure modes: "is CPU > 90%? is the process up?" Observability lets you ask new questions you did not predict: "why are saves slow for tenant X on endpoint Y after deploy Z?"

### Formal terms

- Monitoring: predefined checks and dashboards.

- Observability: the ability to infer internal state from emitted telemetry, explored interactively.

### Why distributed systems need observability

Chapter 10's partial failure means the failure you get is not the failure you planned for. Known checks catch known problems. Unknown problems require rich, correlated telemetry you can slice.

### The three pillars, and the question each answers

| Pillar | Shape | Answers | Example |
| --- | --- | --- | --- |
| Metrics | numeric time series | Is something wrong? How much? How fast? | p99 latency, error rate, queue depth |
| Logs | discrete events | What happened, in detail? | "task 123 save failed: DB timeout, trace_id=abc" |
| Traces | causal request graphs | Where did this request spend time / fail? | gateway→auth→task→DB waterfall |

You need all three, correlated. Metrics alone = green dashboard incident. Logs alone = grep archaeology. Traces alone = no aggregate view.

## 2. The Golden Signals, RED, and USE

### The four golden signals (per service)

| Signal | Question | Example metric |
| --- | --- | --- |
| Latency | How long? (separate success vs error latency!) | p50/p95/p99 request duration |
| Traffic | How much demand? | requests/sec, messages/sec |
| Errors | How many fail? | 5xx rate, explicit failures, wrong-content |
| Saturation | How full? | CPU, pool usage, queue depth, disk |

### RED (for request-driven services)

Rate, Errors, Duration. Instrument every endpoint with these three. That alone prevents the green dashboard.

### USE (for resources)

Utilization, Saturation, Errors. For DB, pools, queues, disks, CPU. Tells you which resource is the bottleneck.

### Practical use

Every service gets RED. Every resource gets USE. Dashboards and alerts build on these. Do not start with vanity metrics (total users, uptime since boot).

## 3. Logs

### Simple explanation

A log is a timestamped record of a discrete event.

### Structured, not prose

Bad: User 42 saved task 123 in 210ms Good (structured):

- {

- "ts": "2026-10-05T10:30:00Z",

- "level": "info",

- "service": "task-svc",

- "instance": "task-7f9c",

- "trace_id": "abc123",

- "span_id": "def456",

- "user_id": 42,

- "tenant_id": "acme",

- "endpoint": "POST /v1/tasks",

- "event": "task_saved",

- "task_id": 123,

- "duration_ms": 210

- }

Now you can filter by tenant, endpoint, trace_id, duration. The green dashboard becomes a five-minute query.

### Levels, used honestly

debug (verbose, sampled/off in prod), info (normal events), warn (recoverable anomaly), error (failed operation). Do not log everything at error — that is how alert fatigue starts.

### Context and correlation

Every log carries trace_id, span_id, service, instance, version, and the relevant domain IDs. This is Chapter 13's requirement made concrete.

### Redaction (Chapter 14, non-negotiable)

Never log passwords, tokens, Authorization/Cookie, session IDs, reset tokens, full PII, payment data. Redact at the logging library; allowlist fields; test it. The ShareBox log leak was this rule violated.

### Aggregation, sampling, retention, cost

Ship to a central store (Ch 12's edge does not exempt you). Sample high-volume debug/info; keep all errors and security events (Ch 14). Retention tiers: hot (searchable, days), warm (weeks), cold (archive, compliance). Logs are often the largest observability bill — volume is a design decision (§Scaling).

## 4. Metrics

### Simple explanation

A metric is a numeric measurement over time, cheap to store and aggregate, with labels for slicing.

### Types

| Type | Meaning | Example |
| --- | --- | --- |
| Counter | monotonically increasing | http_requests_total{endpoint,status} |
| Gauge | value that goes up/down | db_pool_in_use, queue_depth |
| Histogram | distribution in buckets | http_request_duration_seconds_bucket{le=0.1} |

Use rates of counters (rate(...[5m])), not raw totals. Raw totals reset on restart and hide trends.

### Labels and cardinality

Labels let you slice: endpoint, method, status, region, instance. Cardinality = number of unique label combinations = number of time series.

Safe: endpoint (10) × status (6) × instance (50) = 3,000 series. Fine. Fatal: add user_id (1,000,000) → 3,000,000,000 series. The metrics backend dies. Never put unbounded IDs (user_id, task_id, trace_id, email) in metric labels. Those belong in logs/traces.

### Percentiles, and why averages lie

100 requests: 99 at 10 ms, 1 at 10,000 ms. Average ≈ 110 ms — green. One user waited 10 s. p99 = 10,000 ms. The tail is the experience for your heaviest users (often your biggest customers).

Report p50 (typical), p95, p99. Alert on the tail, not the mean. (Deep Dive 1: you cannot average percentiles across instances — merge histograms.)

### Pull vs push (concept)

Pull: backend scrapes endpoints (Prometheus-style). Push: apps emit to a collector (StatsD/OTel-style). Both work; know which your platform uses. The architectural point: metrics are aggregate, cheap, always-on.

## 5. Percentiles, Properly

### Histograms

A histogram counts observations into buckets: ≤10ms: 900, ≤50ms: 950, ≤100ms: 980, ≤500ms: 995, ≤1s: 999, ≤10s: 1000. From buckets you compute approximate percentiles.

### The aggregation trap

Instance A p99 = 100 ms; instance B p99 = 900 ms. Average = 500 ms. Wrong. Percentiles are not averaging-friendly. Merge the underlying histograms, then compute the percentile of the merged distribution. This is why histograms (not pre-computed gauges) are the right metric type for latency.

### Exemplars

Modern systems attach a sample trace_id to a histogram bucket (an exemplar). Click a p99 spike → jump to an actual slow trace. This is the bridge from "something is wrong" to "where."

## 6. Traces

### Simple explanation

A trace follows one request across every service, queue, and dependency it touches, as a tree of spans.

### Span anatomy

- {

- "trace_id": "abc123",

- "span_id": "def456",

- "parent_span_id": "aaa111",

- "service": "task-svc",

- "operation": "db.query",

- "start": "...", "duration_ms": 210,

- "attributes": {"db.statement": "SELECT ...", "tenant": "acme"},

- "status": "ok",

- "events": [{"ts": "...", "name": "pool_wait", "ms": 180}]

- }

### The waterfall (the picture that solves the green dashboard)

- trace abc123 — POST /v1/tasks (heavy tenant)

- gateway            |█| 2ms

- auth             | █| 5ms

- task-svc         |████████████████████| 240ms

- cache GET      |█| 1ms (miss)

- DB: tasks      |██| 15ms

- DB: count c1   |█| 8ms   ┐

- DB: count c2   |█| 8ms   │ N+1: 25 separate

- ...            |...      │ count queries

- DB: count c25  |█| 8ms   ┘

- queue publish  |█| 3ms

- worker       (async, linked) |████| 80ms

One picture. The N+1 is visible. Six hours of grep become one trace.

### Context propagation — including queues

- HTTP: propagate traceparent headers (W3C) or equivalent; each hop creates a child span.

- Queues (Ch 9/13): inject trace context into message headers; consumer creates a span linked to the producer span. The async gap is real time, not latency — model it as a link, not a blocking child. Without this, the trace dies at the queue and the worker is invisible. This is the most common tracing gap.

### Sampling

At 10k rps you cannot keep every trace. Head sampling: decide at the start (e.g., 1%). Tail sampling: decide at the end — keep all errors and slow traces, sample the rest. Tail sampling is what you want for debugging (Deep Dive 5). Always keep security-relevant traces (Ch 14).

### What traces are not

Not aggregate metrics (use metrics for "how many"). Not full logs (spans carry key attributes, not payloads). They are the where.

## 7. Profiling, Lightly

### Simple explanation

A profiler shows where CPU time or memory goes inside one process.

- CPU flame graph: wide bars = hot functions. Find the expensive loop/serializer.

- Memory profile: what allocates; find leaks (Ch 11's OOM blast radius).

Use when metrics say "CPU high" or "memory grows" and traces say "time is in-process, not a dependency." Continuous profiling (always-on, low overhead) is increasingly standard; know it exists.

## 8. Correlation: One Request, Three Views

The power is in joining:

- Metric: p99 for POST /tasks spiked at 14:02 (exemplar trace_id=abc123)

- ↓ click

- Trace abc123: slow span = 25 DB count queries (N+1)

- ↓ trace_id filter

- Logs: task-svc logs for abc123 show deploy version v2.3.1, tenant=acme

- ↓ change marker

- Deploy v2.3.1 at 13:58 added comment-count feature

- ↓

- Mitigate: rollback / flag off. Fix: batch the counts.

IDs are the glue: trace_id in logs and spans; exemplars from metrics to traces; version/deploy markers on dashboards. Without IDs, three pillars are three silos.

## 9. Dashboards

### Design for 3 AM

A dashboard should answer, in order:

- Is users' experience bad? (SLO burn, error rate, p99 by endpoint)

- Which service/endpoint/tenant/region? (labels, breakdowns)

- Which layer? (golden signals per layer: edge, app, cache, DB, queue, dependency)

- What changed? (deploy/config/flag markers on the time axis)

- Where to next? (links to traces, logs, runbooks)

### Standard layouts

- Service overview: RED + saturation + SLO burn + dependency health + change markers.

- Dependency map: who calls whom, error/latency per edge (Ch 13).

- Capacity trends: pool usage, queue depth, disk, growth (weeks/months).

- Business canaries: orders/min, signups/min, saves/min. A drop here is an incident even if tech metrics are green.

Avoid vanity dashboards (total users, uptime since boot). They comfort executives; they do not debug.

## 10. Alerting

### Alert on symptoms, not causes

Page on user-visible harm: SLO burn, error rate, p99 breach, business canary drop. Do not page on "CPU 80%" — high CPU with happy users is fine; low CPU with failing users is not. Causes go on dashboards and tickets.

### Severity and routing

| Severity | Example | Route |
| --- | --- | --- |
| SEV1 | site down / data loss / security breach | page immediately, all-hands |
| SEV2 | major feature degraded, budget burning fast | page on-call |
| SEV3 | minor degradation, no budget threat | ticket, business hours |

### Alert fatigue is a reliability problem

If every alert pages, people silence their phones. Then the real page is missed. Rules:

- Every page must be actionable and urgent.

- Deduplicate and group related alerts (one incident → one page, not 50).

- Every alert links a runbook (§19).

- Review pages monthly: delete or downgrade anything that was not actionable.

- Use burn-rate alerts (§12) instead of raw thresholds for SLOs.

### Page vs ticket

If a human must act now, page. If it can wait, ticket. "Disk 80%" is a ticket; "disk 95% and filling" is a page.

## 11. SLI, SLO, SLA

### Definitions

- SLI (Indicator): the measured number. "fraction of requests with status < 500 and latency < 300 ms."

- SLO (Objective): the internal target. "99.9% of requests meet the SLI over a rolling 30 days."

- SLA (Agreement): the external contract with consequences. "99.5% or we refund credits." SLA is usually looser than SLO (buffer).

### Worked example

Login API: SLI = successful logins / total logins (exclude client errors like wrong password — those are not service failures). SLO = 99.9% over 30 days.

- 30 days = 43,200 minutes

- 0.1% budget = 43.2 minutes of "bad" time per 30 days

That 43.2 minutes is your error budget. It is a number you spend, not a vibe.

### Choosing targets

Do not pick 99.999% because it sounds impressive. Each nine costs ~10× (Ch 11). Pick based on user needs and cost. A login API at 99.9% may be right; an internal tool at 99% may be fine. Write the SLI precisely (what counts as success, what window, what exclusions).

## 12. Error Budgets and Burn-Rate Alerts

### The budget

If SLO = 99.9% over 30 days, you may be "bad" for 43.2 minutes. Consume it slowly and ship features. Consume it fast and stop.

### Burn rate

Burn rate = how fast you are consuming the budget relative to steady consumption.

- Budget: 43.2 min over 720 hours → 0.06 min/hour at burn rate 1×

- Burn rate 14.4× for 1 hour → 14.4 × 0.06 = 0.864 min ≈ 2% of budget in 1 hour → PAGE

- Burn rate 6× for 6 hours → 6 × 6 × 0.06 = 2.16 min ≈ 5% of budget → PAGE

- Burn rate 1× for 3 days → 10% of budget → ticket

Multi-window burn-rate alerts (fast burn short window + slow burn long window) catch both sudden outages and slow leaks without paging on every blip. This is the mature alternative to "error rate > 1% for 5 min."

### Error-budget policy

Write it down before the incident:

- If budget remaining > 50%: normal feature velocity.

- If 10–50%: increase review, pause risky changes.

- If < 10% or exhausted: freeze non-reliability features; focus on fixes.

- Exception: security fixes always ship.

This turns "should we ship?" from an argument into a policy. It also aligns product and engineering: reliability is a shared budget.

## 13. Health Checks, Operationally

Recap Chapters 8/11, now tuned:

- Liveness: shallow. Process responds → alive. Failure → restart. Never depend on optional deps.

- Readiness: can serve traffic? Config loaded, pools ready, critical deps reachable. Failure → remove from rotation, do not restart.

- Startup: for slow-booting apps; gates liveness/readiness until initialized (cold starts, Ch 8).

Tuning: consecutive failures (e.g., 3), sane timeouts, hysteresis to avoid flapping. The deep-check trap (Ch 11): readiness that checks search+recs+analytics will eject your whole fleet over an optional dep. Check only what the core path truly needs; degrade the rest (Ch 11 tiering).

## 14. Deployment Safety

Most outages are changes. Make changes safe and reversible.

| Strategy | How | Trade-off |
| --- | --- | --- |
| Rolling | replace instances gradually | mixed versions briefly; rollback = redeploy |
| Canary | small % traffic to new version, analyze metrics, then promote | needs analysis + auto-rollback; best default for risk |
| Blue-green | two full environments, switch router | instant switch/rollback; double capacity cost |
| Feature flags | deploy code dark, enable per %/tenant | decouples deploy from release; flags need cleanup |
| Kill switch | instant disable of a feature/path | the emergency brake |

### The operational rules

- Change markers on every dashboard (deploy, config, flag, migration). "What changed?" must be one glance.

- Canary analysis: compare canary vs baseline error rate/latency over a window; auto-rollback on breach (Deep Dive 7).

- Rollback ready: previous artifact deployable in one command; DB migrations expand–contract (Ch 13) so rollback is possible.

- Deploys observable: version label on metrics/logs/traces; alert on canary regression.

- Freeze windows around known peaks (Ch 11); error-budget policy gates risky changes (§12).

## 15. Incident Response

### The lifecycle

Detect → Triage → MITIGATE FIRST → Communicate → Resolve → Learn

Mitigate before diagnose (Ch 11). Roll back the deploy, flip the flag, fail over, shed load, scale the bottleneck. Stop the bleeding. Root cause can wait until users are safe.

### Roles (for anything beyond a tiny incident)

- Incident Commander (IC): coordinates, decides, does not debug.

- Operations/tech lead: hands on keyboard, executes mitigations.

- Communications: status page, stakeholders, support.

- Scribe: timeline (feeds postmortem).

Small team? One person wears hats, but the discipline remains: write the timeline, communicate on a cadence, mitigate first.

### Severity and communication

SEV1: page, open a channel, status update every 15–30 min even if "still investigating." SEV2: on-call, updates hourly. Silence is worse than bad news — users and support need to know you know.

### Mitigation menu (from Ch 11)

Rollback, flag off, failover, shed low-priority load, scale the true bottleneck, disable a degradable feature, rate-limit abusive traffic. Pick the fastest reversible action.

## 16. Postmortems

### Blameless, system-focused

Humans make mistakes; the system should make mistakes survivable. "Who deployed?" is the wrong question. "Why did the system allow a bad deploy to reach 100% without canary analysis?" is right.

### Anatomy

- Summary: impact, duration, users affected, budget consumed.

- Timeline: detect, triage, mitigate, resolve (with timestamps).

- Contributing factors: not one "root cause" — usually several (missing index + no canary + alert on avg + no runbook).

- Action items: concrete, owned, dated, tracked to completion. "Add p99-by-endpoint alert" beats "be more careful."

- What went well: keep it.

### Track completion

An untracked action item is a wish. Review monthly. Repeat incidents with the same cause are a process failure, not a people failure.

## 17. Capacity Planning and Load Testing

### Capacity planning

Use trends (weeks/months) of traffic, pool usage, queue depth, disk, cost. Project growth; keep N+1 headroom (Ch 11). Plan for known peaks (Ch 3 peak factor). Capacity is a forecast, not a surprise.

### Load testing types

| Test | Question |
| --- | --- |
| Baseline | meets SLO at expected load? |
| Stress | where does it break, and how? (graceful?) |
| Spike | survives sudden 5×? (cold starts, Ch 8) |
| Soak | leaks over hours? (memory, connections) |

Load test against realistic data and traffic shape (Ch 3 read/write ratio, hot keys). Test failure too (Ch 11 chaos): kill an instance, add dependency latency, fail the primary. Verify your observability during the test — that is the point.

## 18. Debugging Distributed Systems: The Method

A repeatable walk, not vibes:

- 1. SCOPE: one user/tenant/endpoint/region, or all? When did it start?

- 2. CHANGE: correlate start time with deploy/config/flag/migration/traffic.

- 3. LAYER: walk golden signals per layer — edge → app → cache → DB → queue → dependency.

- 4. TRACE: pull a slow/failing request (exemplar); find the slow/error span.

- 5. COMPARE: same endpoint, healthy vs unhealthy tenant/instance; what differs?

- 6. MITIGATE: fastest reversible action (rollback/flag/scale/shed/failover).

- 7. VERIFY: metrics recover; users confirm.

- 8. LEARN: postmortem; action items.

### The green dashboard, solved in minutes

Scope: heavy tenants, POST /tasks, started ~14:00. Change: deploy 13:58. Layer: DB query count per request up; app CPU fine. Trace: 25 count spans. Compare: light tenants 1 query. Mitigate: flag off. Verify: p99 recovers. Learn: batch counts; add p99-by-endpoint alert; add canary analysis.

That is the method. It works because the telemetry was designed to support it.

## 19. On-Call and Runbooks

### Sustainable on-call

Rotation size matters: a 2-person rotation is burnout. Page budget: if on-call is paged nightly, fix the system, not the people. Escalation path; comp time; handoff notes.

### Runbook anatomy

- Title: Primary DB failover

- Symptoms: write error spike; primary health failing

- Impact: writes fail; reads may continue

- Dashboards: [links]

- Recent changes: [link]

- Mitigation steps: 1... 2... 3... (exact commands)

- Verification: write smoke test; metrics recover

- Escalation: [who, when]

Every page links a runbook. If a page has no runbook, write one after the first occurrence. Runbooks are tested in game days (Ch 11).

## 20. Security and Business Signals

### Security events as observability (Ch 14)

Alert on: authZ-denial spikes (enumeration), refresh-token reuse (theft), secret access anomalies, admin actions, blocked egress (SSRF), config changes (public bucket!). These are incidents, not just audit rows.

### Business canaries

Orders/min, signups/min, saves/min, payments/min. A drop is an incident even when tech metrics are green — maybe the bug is logical, not technical. Business metrics are the ultimate symptom alert.

# Important Terminology

| Term | Plain Explanation |
| --- | --- |
| Monitoring / observability | known checks / ability to ask new questions |
| Three pillars | logs (what), metrics (how much), traces (where) |
| Golden signals | latency, traffic, errors, saturation |
| RED / USE | rate/errors/duration (services); utilization/saturation/errors (resources) |
| Structured log | machine-queryable event with fields |
| Correlation / trace ID | glue across logs/metrics/traces |
| Counter / gauge / histogram | metric types |
| Cardinality | unique label combinations; keep bounded |
| Percentile / p99 | tail experience; never average percentiles |
| Exemplar | trace sample attached to a metric bucket |
| Span / trace | one operation / one request's causal tree |
| Context propagation | passing trace IDs across hops and queues |
| Head / tail sampling | decide at start / keep errors+slow at end |
| Flame graph | CPU profile visualization |
| SLI / SLO / SLA | measured number / internal target / external contract |
| Error budget | allowed badness (e.g., 43.2 min/30d at 99.9%) |
| Burn rate | speed of budget consumption; multi-window alerts |
| Symptom alert | user-visible harm, not cause |
| Alert fatigue | too many pages → ignored pages |
| Liveness / readiness / startup | alive / can serve / initialized |
| Rolling / canary / blue-green | gradual / small%+analysis / two-env switch |
| Feature flag / kill switch | decouple release / emergency disable |
| Change marker | deploy/config/flag annotation on dashboards |
| IC / ops / comms / scribe | incident roles |
| Mitigate first | stop bleeding before root cause |
| Blameless postmortem | system-focused learning |
| MTTD / MTTR | mean time to detect / recover |
| Baseline / stress / spike / soak | load test types |
| Runbook | exact steps for a known failure |
| Business canary | orders/min etc. as symptom signal |

# Mental Model

- Emit (logs+metrics+traces, IDs everywhere, redacted)

- ↓

- Collect (aggregate, sample, retain by tier)

- ↓

- Correlate (trace_id joins; exemplars; change markers)

- ↓

- Visualize (3AM dashboards: symptom → scope → layer → change → next)

- ↓

- Alert (symptoms, burn-rate, severity, runbook links)

- ↓

- Respond (mitigate first, roles, communicate)

- ↓

- Learn (blameless postmortem, tracked actions)

- ↓

- Plan (capacity trends, load+chaos tests, budget policy)

And the debugging mantra: scope → change → layer → trace → compare → mitigate → verify → learn.

# Architecture Diagram

## Stage 0 — Blind

[App] → [DB]     (no telemetry; users are the monitoring)

## Stage 1 — Logs + metrics

- [App instances]

- ├─ structured logs (trace_id, redacted) ─▶ [Log store]

- └─ metrics (RED+USE, bounded labels) ────▶ [Metrics backend] ─▶ [Dashboards/Alerts]

## Stage 2 — Traces across sync + async

- [Gateway] ─traceparent─▶ [Service] ─message headers─▶ [Queue] ─link─▶ [Worker]

- spans to [Trace backend]; exemplars link metrics→traces

## Stage 3 — Full operational loop

- Telemetry ─▶ Dashboards + SLO burn alerts ─▶ On-call (runbooks)

- ─▶ Incident (IC/ops/comms/scribe, mitigate first)

- ─▶ Postmortem (tracked actions) ─▶ Capacity/chaos/load tests ─▶ back to design

- Change markers (deploy/config/flag) annotated on every dashboard.

# Step-by-Step Request Flow

## Flow A — One request, what each pillar records

- 1. Gateway: metric http_requests_total{endpoint,status}; span "gateway"; log with trace_id.

- 2. Auth: child span; metric auth latency; log success/failure (no tokens!).

- 3. Task svc: RED metrics; spans for cache/DB/queue; structured log (tenant, task_id, duration).

- 4. Cache: span 1ms miss; metric hit/miss.

- 5. DB: span 210ms (the slow one); metric pool_in_use, query latency.

- 6. Queue publish: span; inject trace context into message headers.

- 7. Worker: linked span (async gap modeled); log with same trace_id; metric job duration.

- 8. Response: gateway log + metric status/duration; exemplar on p99 bucket → trace abc123.

Now "why was this slow?" is: metric spike → exemplar → trace → slow span → logs → change marker. Minutes.

## Flow B — Alert → incident → mitigation timeline

- 14:02 deploy v2.3.1 (change marker)

- 14:05 p99 POST /tasks burns budget at 14.4× → PAGE (runbook link)

- 14:07 IC opens channel; comms posts status; scribe starts timeline

- 14:09 scope: heavy tenants; layer: DB query count up; trace: N+1 spans

- 14:11 MITIGATE: feature flag off (fastest reversible)

- 14:13 verify p99 recovers; comms updates

- 14:20 resolve; schedule postmortem

- Next day: blameless postmortem; actions: batch counts, p99-by-endpoint alert, canary analysis

Mitigate at 14:11, root cause confirmed later. Users safe first.

# Simple Example

Instrument one endpoint:

- counter  http_requests_total{endpoint="/v1/tasks",method="POST",status}

- histogram http_request_duration_seconds{endpoint,method}  (buckets 10ms..10s)

- gauge    db_pool_in_use{service}

- log      {trace_id, span_id, tenant, endpoint, event, duration_ms, version}  (redacted)

- span     POST /v1/tasks → cache → DB → queue (context in headers)

Five lines of instrumentation. The green dashboard incident becomes impossible.

# Practical Example

The opening incident, solved with the method (§18):

- Scope: metrics sliced by endpoint and tenant → heavy tenants, POST /tasks, started 14:00.

- Change: marker at 13:58, deploy v2.3.1.

- Layer: DB query count per request up; app CPU fine; pool usage up.

- Trace: exemplar → 25 count spans (N+1).

- Compare: light tenants 1 query; heavy 25.

- Mitigate: flag off at 14:11.

- Verify: p99 recovers; budget stops burning.

- Learn: batch counts; add p99-by-endpoint alert; canary analysis would have caught it at 5% traffic.

Six hours → nine minutes. That is the ROI of observability.

# Scaling Example

Telemetry volume is a design decision:

- Logs: 10k rps × 1KB = 10MB/s ≈ 864GB/day.

- Levers: sample debug/info (1%), keep all errors+security; structured fields; retention tiers.

- Traces: 10k rps × 2KB × 100% = 20MB/s.

- Levers: head-sample 1% (100 traces/s) + tail-keep 100% errors/slow.

- Metrics: 10 endpoints × 6 status × 50 instances = 3,000 series (fine).

- Add user_id (1M) → 3B series → backend dies. Cardinality is a budget.

Cost levers: sampling, retention tiers, bounded labels, exemplars instead of full traces, aggregate security events. Observability is not "log everything forever." It is "emit enough to answer the questions, at a cost you can afford."

# Failure Scenario

Detect / mitigate / recover / degrade:

1. No logs / no IDs. Users are the monitoring. Fix: structured logs + trace_id everywhere. 2. Secrets in logs (Ch 14). Rotate, purge, restrict; redaction at library + tests. 3. Alert storm. 50 pages for one incident → fatigue. Fix: symptom alerts, grouping, burn-rate, monthly page review. 4. Trace dies at queue. Worker invisible. Fix: inject context into message headers; consumer linked span. 5. Averages-only dashboard. Green while p99 suffers. Fix: histograms, p95/p99 by endpoint/tenant. 6. SLO too loose. 99% "fine" while users suffer. Fix: SLI tied to user experience; tighten with cost awareness. 7. No rollback. Bad deploy stuck. Fix: previous artifact ready; expand–contract migrations; flags. 8. Customer-discovered incident. No symptom alerts. Fix: SLO burn + business canaries. 9. Cardinality explosion. Metrics backend OOMs. Fix: bounded labels; IDs in logs/traces, not metrics. 10. Head sampling hides the one failing request. Fix: tail sampling keeps errors/slow; security traces always.

# Trade-Offs

1. Log volume vs cost/privacy. Full fidelity vs bill and PII risk. Sample debug; keep errors/security; redact; tier retention. 2. Trace sampling vs visibility. 100% expensive; 1% may miss the bug. Tail sampling: keep errors+slow, sample rest. 3. Cardinality vs debuggability. Per-user metrics would be great and fatal. Bounded labels; IDs in logs/traces. 4. Strict alerts vs fatigue. Page on everything → ignored. Symptom + burn-rate + severity + runbooks. 5. Deploy speed vs safety. Canary/analysis slows releases; catches regressions at 5%. Feature flags decouple. 6. SLO tightness vs velocity. Each nine costs ~10× (Ch 11). Pick user-need targets; budget policy aligns ship/fix. 7. Retention vs cost/compliance. Hot days, warm weeks, cold archive; security/audit longer (Ch 14). 8. Build vs buy platform. Managed observability reduces ops burden; cost and lock-in. Small teams: buy the paved road (Ch 13).

# Common Beginner Mistakes

- Averages only; no p95/p99.

- Logs without trace_id/tenant/endpoint/version.

- No trace propagation across queues (worker invisible).

- Alerting on causes (CPU) not symptoms (SLO burn).

- Paging on everything → fatigue → missed real page.

- user_id/trace_id in metric labels → cardinality explosion.

- No runbooks; every page is archaeology.

- No change markers; "what changed?" takes hours.

- SLO without a budget policy; it is decoration.

- Blame postmortems; no tracked action items.

- Head sampling that drops the one failing trace.

- Observability as an afterthought; users as monitoring.

- Vanity dashboards (total users) instead of golden signals.

- Averaging percentiles across instances instead of merging histograms.

# Deep Dive

## Deep Dive 1 — Why you cannot average p99s

A: 100 reqs, p99=10ms. B: 100 reqs, p99=900ms. Average=455ms — meaningless. Merge histograms (sum bucket counts), then compute p99 of the 200. This is why latency metrics must be histograms, not pre-computed gauges.

## Deep Dive 2 — Cardinality budget

Safe series ≈ endpoints(10) × methods(4) × status(6) × instances(50) = 12,000. Add user_id(1M) → 12B. Rule: labels must be bounded and low-cardinality; unbounded IDs live in logs/traces. Set a per-service series budget; alert on it.

## Deep Dive 3 — Trace propagation across queues

Producer injects traceparent into message headers. Consumer extracts, creates a span linked to producer span (async gap is real time, not latency). Without this, the trace ends at publish and the worker is a mystery — the most common tracing gap in event-driven systems (Ch 9/13).

## Deep Dive 4 — Burn-rate math

99.9%/30d → 43.2 min budget. Burn 14.4× over 1h = 2% of budget → page. Burn 6× over 6h = 5% → page. Burn 1× over 3d = 10% → ticket. Multi-window catches fast outages and slow leaks without paging on blips.

## Deep Dive 5 — Tail sampling

Buffer spans until trace completes; decide: keep if any error, duration > threshold, or security-relevant; else sample 1%. You keep the interesting traces at a fraction of the cost. Head sampling decides too early and drops the bug.

## Deep Dive 6 — The debugging decision tree

Scope (who/what/when) → change correlation → layer walk (golden signals per layer) → exemplar trace → slow/error span → compare healthy/unhealthy → mitigate (fastest reversible) → verify → learn. Print it; put it in every runbook.

## Deep Dive 7 — Canary analysis

Compare canary vs baseline error rate/p99 over 10 min at 5% traffic. Auto-rollback if canary error rate > baseline + threshold or p99 > SLO. The green dashboard deploy would have been rolled back at 14:03, automatically, before most users noticed.

## Deep Dive 8 — Runbook + roles timeline

Runbook: symptoms, impact, dashboards, recent changes, exact mitigation steps, verification, escalation. Roles: IC decides, ops executes, comms updates, scribe logs. The Flow B timeline is what this looks like in practice.

# Active Learning Checks

## Think About It

Q: Why can the dashboard be green while users suffer? A: Averages hide tails; aggregates hide subsets. p99 by endpoint/tenant + exemplars + traces reveal the heavy-tenant N+1.

## Predict

Q: You add user_id as a metric label. What happens? A: Cardinality explodes (millions of series); metrics backend degrades/dies. IDs belong in logs/traces.

## Find the Bottleneck

Q: p95 up, error rate normal, CPU normal, DB connections high. Where? A: Pool saturation / slow queries / missing index / leak / long transactions (Ch 6). Trace → DB span; check pool wait; query plan.

## Find the Failure

Q: Traces end at queue publish; workers invisible. Cause and fix? A: No context in message headers. Inject traceparent; consumer linked span.

## Compare

Q: Page on "CPU > 80%" vs "SLO burn 14.4× for 1h"? A: CPU is a cause; may be fine. Burn is user harm; actionable. Page on symptoms; CPU on dashboards/tickets.

## Design This

Q: SLO for a login API. A: SLI = successful logins / total (exclude wrong-password client errors). SLO 99.9%/30d → 43.2 min budget. Burn-rate alerts (14.4×/1h, 6×/6h page; 1×/3d ticket). Policy: <10% freeze non-reliability. Runbook + dashboard.

# Architecture Exercise

## Weak Design

- [App] → [DB]

- - no traces; logs unstructured, no IDs

- - metrics: averages only; alert on CPU>80% pages

- - no change markers; deploy = replace all at once

- - no runbooks; no SLO; postmortems blame

Task: design the minimum viable observability + operational loop.

## Hints

H1 Requirements: what questions must you answer at 3AM? (symptom, scope, layer, change, where). H2 Architecture: structured logs + trace_id; RED histograms + USE gauges; traces with queue propagation; exemplars. H3 Alerting: symptom + burn-rate; severity; runbook links; page review. H4 Operations: canary + flags + rollback; change markers; incident roles; blameless postmortem; capacity/chaos tests.

## Improved Direction

The Stage 1–3 diagrams + Flow B timeline + §12 policy. Minimum viable: RED histograms by endpoint, structured logs with trace_id (redacted), traces across sync+async, SLO burn alerts with runbooks, canary+rollback, change markers. That is the floor, not the ceiling.

# Design Exercise: Observability + SLO for the Login API

Problem: TaskTracker login API, 100k DAU, peak ~115 rps (Ch 3). Design SLI/SLO, alerts, dashboards, runbook, and incident plan.

## Steps

1. SLI. Successful logins / total logins; success = 2xx with valid session/token; exclude 4xx client errors (wrong password is not service failure). Latency SLI: p99 < 500 ms for successful logins.

2. SLO. 99.9% success over rolling 30 days → 43.2 min budget. Latency SLO: 99% of successful logins < 500 ms.

3. Metrics. RED by endpoint/status; histogram latency; USE for DB pool, session store, auth dependency; business canary logins/min.

4. Dashboards. Symptom (burn, error rate, p99) → scope (region/instance/version) → layer (DB pool, session store, dependency) → change markers → links to traces/logs/runbook.

5. Alerts. Burn 14.4×/1h and 6×/6h → page (runbook). Burn 1×/3d → ticket. Business canary drop > 30% → page. Security: authZ-denial spike, refresh reuse (Ch 14) → page. CPU/disk → ticket.

6. Runbook. Symptoms; impact; dashboards; recent changes; mitigation menu (rollback, flag, failover session store, shed load, scale DB pool); verification; escalation.

7. Incident plan. SEV1 if login down; IC/ops/comms/scribe; status updates every 15 min; mitigate first; postmortem with tracked actions.

8. Prove it. Load test at 115 rps + spike 5×; chaos: kill instance, add DB latency, fail session store; verify alerts fire and runbook works (Ch 11 game day).

## Hints (if solving first)

H1: define success precisely; exclude client errors. H2: histograms, not averages; bounded labels. H3: burn-rate, not raw thresholds. H4: every page links a runbook; test it.

Final solution: the above. The senior parts: precise SLI, budget policy, runbook links, and proof via load/chaos tests.

# Practice Questions

## Conceptual

- Monitoring vs observability? 2. Three pillars and questions? 3. Golden signals? 4. RED vs USE? 5. Structured log fields? 6. Why redact (Ch 14)? 7. Counter/gauge/histogram? 8. Why averages lie? 9. Why not average percentiles? 10. Cardinality; safe vs fatal labels? 11. Span anatomy? 12. Propagation across queues? 13. Head vs tail sampling? 14. Exemplars? 15. Profiling when? 16. Dashboard 3AM order? 17. Symptom vs cause alerts? 18. Page vs ticket? 19. SLI/SLO/SLA? 20. Error budget math? 21. Burn-rate multi-window? 22. Budget policy? 23. Liveness/readiness/startup? 24. Rolling/canary/blue-green/flags? 25. Mitigate first; roles; postmortem; load test types; runbook anatomy?

## Scenario

S1. Green dashboard, heavy tenants slow. Diagnosis path? (p99 by endpoint/tenant → exemplar → trace N+1 → change marker → flag off.) S2. Traces end at queue. Fix? (headers + linked span.) S3. 50 pages one incident. Fix? (symptom alerts, grouping, burn-rate, review.) S4. Metrics backend OOM after adding user_id label. Fix? (bounded labels; IDs in logs/traces.) S5. Bad deploy reached 100% before detection. Fix? (canary analysis + auto-rollback + change markers + flags.)

## Calculations

C1. 99.9%/30d budget minutes? (43.2.) C2. 10k rps × 1KB logs/day? (864GB; sample debug, keep errors.) C3. 10 endpoints × 6 status × 50 instances series? Add 1M users? (3,000; 3B — fatal.)

# Interview Questions

Q1. "Three pillars?" Logs what, metrics how much, traces where; correlate via IDs/exemplars; green dashboard story. Q2. "Why averages lie?" Tail math; p95/p99; merge histograms; exemplars. Q3. "Design SLO/alerts for login." Precise SLI, 99.9%/30d, burn-rate multi-window, policy, runbook, proof. Q4. "Debug slow request across services." Scope→change→layer→trace→compare→mitigate→verify→learn. Q5. "Trace across queues?" Inject headers; linked span; async gap; most common gap. Q6. "Error budget policy?" Budget math; burn alerts; freeze/ship gates; security exception. Q7. "Canary vs blue-green?" Small%+analysis+auto-rollback vs two-env instant switch; cost/risk. Q8. "Fix alert fatigue?" Symptom alerts, severity, grouping, runbooks, monthly page review. Q9. "Cardinality explosion?" Bounded labels; IDs in logs/traces; series budget. Q10. "Postmortem?" Blameless, timeline, contributing factors, tracked actions; mitigate first.

# Self-Check

Can you:

- explain the three pillars and correlate them with IDs/exemplars?

- instrument an endpoint with RED + histogram + structured log + span?

- explain why averages lie and why you cannot average p99s?

- compute a cardinality budget and name fatal labels?

- propagate trace context across a queue and model the async gap?

- design an SLI/SLO with burn-rate alerts and a budget policy?

- tune health checks and avoid the deep-check trap?

- choose canary vs blue-green vs flags and set auto-rollback?

- run an incident with roles, mitigate-first, and comms cadence?

- write a blameless postmortem with tracked actions?

- walk the debugging method on the green dashboard?

- design minimum viable observability for a bare system?

Weak spots → reread: §3–8 (pillars/correlation), §10–12 (alerts/SLO), §14–18 (deploy/incident/debug), Deep Dives 1–7.

# DSA/Backend/Coding Connection

| Programming Concept | Observability Connection |
| --- | --- |
| Histogram / quantile estimation | latency percentiles; merge buckets |
| Sampling / reservoir | trace sampling; tail decisions |
| Hash / UUID | trace/span IDs; correlation |
| Time-series / windowed aggregation | rates, burn-rate windows |
| Graph / tree | trace span trees; dependency maps; flame graphs |
| Queue / pipeline | telemetry collection; backpressure (Ch 9) |
| Token bucket | sampling rate; alert rate limiting |
| State machine | incident lifecycle; deploy states |
| Set / cardinality estimation | label budgets; HyperLogLog concept |
| Append-only log | audit (Ch 14); change markers |
| Idempotency | alert dedup; incident actions |

Implement: a histogram with mergeable buckets; a tail-sampler (keep errors/slow); a structured logger with redaction tests; a burn-rate calculator. Four small programs that make this chapter permanent.

## Learning Objectives (recorded)

- By the end of this chapter, you should understand:
- monitoring vs observability, and why distributed systems need the latter,
- the three pillars — logs, metrics, traces — and the question each answers,
- the four golden signals and the RED / USE methods,
- structured logging, levels, context, correlation IDs, redaction, and cost,
- metric types, percentiles, why averages lie, and cardinality,
- spans, trace context propagation across HTTP and queues, and sampling,
- profiling, lightly,
- how to correlate logs, metrics, and traces into one investigation,
- dashboards designed for 3 AM,
- alerting on symptoms, severity, page vs ticket, and alert fatigue,
- SLI, SLO, SLA, error budgets, and burn-rate alerts,

## Key Takeaways (recorded)

- Observability makes a distributed system's state visible; operations makes running it safe.
- Emit: structured logs (redacted, IDs), RED/USE metrics (histograms, bounded labels), traces (propagated across sync+async), exemplars.
- Correlate: trace_id joins; change markers; one request, three views.
- Visualize: 3AM dashboards (symptom→scope→layer→change→next).
- Alert: symptoms, burn-rate, severity, runbook links; fight fatigue.
- SLOs: precise SLI, error budget, burn alerts, policy — reliability as a number.
- Operate: health checks tuned; canary/flags/rollback; incident roles; mitigate first; blameless postmortems; capacity/load/chaos tests.
- Debug: scope→change→layer→trace→compare→mitigate→verify→learn.
- The green dashboard becomes a nine-minute fix. That is the point.
- Metrics tell you something is wrong. Logs tell you what. Traces tell you where. Changes tell you why. SLOs tell you whether to act. And mitigate first.

