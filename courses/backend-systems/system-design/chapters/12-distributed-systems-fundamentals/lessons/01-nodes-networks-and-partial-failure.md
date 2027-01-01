---
lesson_id: SYSTEM-DESIGN-CH12-L01
title: "Nodes, Networks and Partial Failure"
chapter_id: SYSTEM-DESIGN-CH12
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 1
tags: "system-design,distributed-systems,architecture,backend,consistency"
---

# Nodes, Networks and Partial Failure

## Lesson Summary

Nodes, Networks and Partial Failure is part of the distributed-systems foundation. This lesson connects the underlying mechanism to user-visible behavior, operational consequences and concrete design choices.

## Why This Lesson Matters

A distributed design must remain correct when nodes, links, clocks and replicas do not behave as one perfectly synchronized machine. This lesson develops the reasoning needed to make those failure boundaries explicit.

## Prerequisites

Review Chapter 11's message delivery and retry semantics, and Chapters 8–10's replication, caching, load balancing, health checks and backpressure. Specialist concepts are introduced below; no prior distributed-systems theory is assumed.

## Learning Objectives

By the end of the lesson, learners should be able to:
- explain the core concepts in simple, technically accurate language;
- trace the relevant request, data or control path;
- apply the concepts to the worked scenario and practical activity;
- identify limitations, trade-offs and failure modes;
- justify a design decision using explicit assumptions and guarantees.

## A system can be partly healthy

A single-process program often has a relatively direct view of its local state: it can read its own memory, call a local function and observe whether that function returned. A distributed system is different. It is made of independent processes—often running on different machines or regions—that coordinate by exchanging messages over a network.

A node may be healthy while a link to it is broken. A node may be alive but overloaded. A request may have reached a remote service even though its response never reached the caller. One region may be able to reach a database replica while another region cannot. This is **partial failure**: some components or communication paths fail while other parts of the system continue operating.

This is not an unusual edge case. It is a normal condition that system designers must expect. Chapter 11 introduced asynchronous messages and retries; this lesson explains why those patterns are needed in the first place.

## Nodes, processes and communication links

A **node** is a participating machine or execution environment. A node can host one or more processes. A process is a running program with its own memory and execution state. A **communication link** is the path over which nodes exchange messages. The path may involve network interfaces, switches, routers, DNS, load balancers, firewalls, service meshes and remote processes.

A request from service A to service B crosses several boundaries:
1. A resolves B's address or service name.
2. A establishes or reuses a transport connection.
3. A sends request bytes.
4. The network transports packets, possibly with delay, loss or reordering.
5. B receives and processes the request.
6. B sends a response.
7. A receives and interprets the response.

Failure at any step can look similar to the caller: it did not receive a successful response. Yet the underlying outcomes differ. The request may never have left A; it may have been dropped; B may be processing it; B may have completed it and lost the response; or A may have received a response after its deadline.

A local function call and a remote procedure call (RPC) should therefore not be treated as equivalent. A local call usually shares process memory and does not depend on a network path. An RPC has serialization, transport, remote execution, timeouts, authentication, capacity and independent failure boundaries. A remote call is not simply a function call with a longer duration.

## Latency, loss and partitions

**Latency** is the time taken for an operation or message exchange. It varies with distance, routing, congestion, queuing, processing, connection setup and load. A service that usually responds in 20 milliseconds may occasionally take seconds. Design with distributions and tail latency, not only averages. The 99th percentile describes a slower tail than the median; if a request fans out to many dependencies, a slow dependency can dominate the total response.

**Packet loss** means some transmitted packets do not arrive. Transport protocols may retransmit, but recovery adds delay and is not guaranteed to meet the application's deadline. At the application layer, a request or response can also be lost, rejected or abandoned.

A **network partition** is a condition in which groups of nodes cannot reliably communicate across some network boundary. The nodes may continue running. A partition is not necessarily a complete network outage: A can reach B, B can reach C, but A cannot reach C; or one region may be isolated from another. The system's topology and routing determine which operations remain possible.

Do not label every timeout a partition. A timeout is an observation made by one caller after waiting too long. The cause could be a slow process, congestion, packet loss, an overloaded queue, DNS failure, a firewall rule or a genuine partition. The caller generally cannot know the exact cause from the timeout alone.

## Failure detection is suspicion, not proof

A **failure detector** is a mechanism that estimates whether another process is reachable or responsive. A heartbeat is a periodic message used to show liveness. If heartbeats stop arriving within a configured interval, a monitor may mark the node unhealthy.

But missing heartbeats do not prove a process has crashed. The node might be busy, the network might be delayed, or the monitor itself might be overloaded. A short detection timeout improves reaction speed but increases false suspicions. A long timeout reduces false positives but leaves real failures undetected for longer.

Separate three questions:
- **Liveness:** Is the process making progress or responding to the health check?
- **Readiness:** Should this instance receive new work right now?
- **Reachability:** Can this observer communicate with it?

These are related but not identical. A process may be alive but not ready because it is still warming a cache or recovering state. A process may be ready locally but unreachable from one region.

Use health checks as inputs to routing and recovery, not as proof that all work is safe to retry. Health endpoints should be cheap and representative. If every instance checks the same overloaded database on every probe, health checks can add load and cause a feedback loop.

## The timeout ambiguity: a payment example

Suppose a checkout service sends a charge request to a payment processor. The processor accepts the charge and records it. Its response is delayed or lost. Checkout reaches its five-second deadline and reports a timeout.

What does checkout know? It knows only that it did not receive a timely response. It does not know whether the processor charged the customer. Retrying with a new payment identity could create a second charge.

The safe design uses a stable logical payment operation ID, for example `payment_77`. The processor's idempotency facility should treat repeated requests with that key as the same logical operation. If the processor offers a status lookup, checkout can query the outcome. If neither is available, the system needs a reconciliation path rather than pretending the outcome is known.

A timeout should therefore produce a state such as `OUTCOME_UNKNOWN` or `RECONCILIATION_REQUIRED`, not automatically `PAYMENT_FAILED`. The user-facing experience can say the payment is being confirmed and prevent a second independent attempt until the original operation is resolved.

### Request timeline

| Time | Checkout | Payment processor | What is known |
|---|---|---|---|
| T0 | Sends request with key payment_77 | Receives request | Request may execute |
| T1 | Waiting | Charges and stores result | Charge succeeded at processor |
| T2 | Deadline expires | Response is delayed/lost | Checkout cannot infer result |
| T3 | Queries or retries with same key | Returns stored outcome | One logical charge is confirmed |

The important distinction is between **operation outcome** and **response delivery**. A failed response does not imply a failed operation.

## Timeouts, retries and deadlines

A timeout bounds how long a caller waits. It is not a cancellation protocol unless the remote service explicitly supports cancellation and confirms it. A client-side timeout usually stops waiting; the server may continue.

Use separate timeout budgets where appropriate:
- connection establishment;
- request/response or read;
- overall operation deadline;
- downstream sub-operation budget.

A total deadline should be propagated across service calls. If an API has 800 milliseconds remaining, a downstream call should not receive an independent 2-second timeout. Otherwise, work can continue long after the caller has abandoned it.

Retries are useful only when the failure may be transient and the operation is safe to repeat. Use bounded attempts, exponential backoff and jitter. Avoid retrying at every layer: three retries in the client, three in a gateway and three in a service can multiply load dramatically. Retry budgets and idempotency belong in the design, not as accidental library defaults.

A retry can worsen an overload. If a dependency is already saturated, more attempts increase the queue and delay. Apply concurrency limits, rate limits, circuit breakers or load shedding when appropriate. Chapter 10 introduced backpressure and overload protection; use those controls with retry policy.

## Designing for partial failure

A robust service makes uncertainty explicit:
- assign stable IDs to logical operations;
- define which side effects are idempotent;
- persist operation state and expose it to callers;
- distinguish failed, pending and unknown outcomes;
- set realistic timeouts and propagate deadlines;
- use bounded retries only for eligible errors;
- monitor latency distributions, timeout rate, connection errors and dependency saturation;
- provide reconciliation for operations whose outcome cannot be inferred.

Do not make every dependency optional. If a payment authorization is essential before confirming a paid order, the system must not silently skip it. But a recommendation refresh or analytics update may be deferred. The business contract determines what can degrade.

## Worked example: three-node service during a link failure

Consider three nodes: API-A, worker-B and database-C. API-A can reach database-C, but its link to worker-B is interrupted. The API can still read order state from C, but asynchronous receipt work may not be processed by B. If B is isolated from A but still reaches C, it may continue other tasks. The system is partly functional.

Design questions:
1. Does the API store the receipt task durably before responding?
2. Can another worker take over without duplicating the receipt?
3. How is the backlog measured?
4. Does the API return order success with receipt pending, or does the business require receipt completion?
5. When connectivity returns, how does the system drain backlog without overwhelming the email provider?

A durable queue, idempotent worker and explicit operation state can preserve the task across the temporary link failure. If the task existed only in API-A's memory, a restart could lose it.

## Practical activity: annotate a three-node failure

Draw three nodes and their communication links. Show a normal request path and then remove one link. For each node, mark process health, reachable peers, durable state and work in progress. Create a table for four cases: remote process crash, slow response, one-way packet loss and network partition. For each case state what the caller observes, what it can safely conclude, whether retry is appropriate and what evidence would resolve uncertainty.

Then write a payment API contract with operation ID, timeout behavior, idempotency key, unknown state and reconciliation endpoint. Include one counterexample where a retry with a new key causes duplicate business work.

## Common mistakes and misconceptions

- **A timeout means the remote operation failed.** It means the caller did not receive a response within its budget. The operation may have completed.
- **A health check proves the whole service is healthy.** It samples one path from one observer at one time; it cannot prove every dependency and region is reachable.
- **A network partition means all nodes are down.** Nodes can keep running while communication between groups is disrupted.
- **Retries always improve reliability.** Unbounded or unsafe retries can duplicate effects and amplify overload.
- **Remote calls are local calls with extra latency.** They add independent processes, serialization, network and ambiguity boundaries.

## Knowledge check with answer guidance

1. **What is partial failure?** Some nodes or links fail while other parts continue operating. A distributed service can be partly available.
2. **Why is timeout ambiguous?** The caller observes missing timely response, not the remote execution result. The request may have completed and the response may be lost.
3. **Does a heartbeat prove a node is healthy?** No. It is evidence of responsiveness along one path. Delays and monitor failure can produce false suspicion.
4. **When is a retry safe?** When the error may recover and the logical operation is idempotent or protected by a stable idempotency key, within a bounded policy.
5. **What should a payment system do after an uncertain timeout?** Reuse the same logical operation key, query the processor if possible, and reconcile rather than creating a new charge identity.

## Assessment and expected learning outcome

Submit the annotated three-node diagram, failure-observation table and payment API contract. Your explanation must distinguish process failure, link failure, delay and partition; identify what the caller knows versus what it merely suspects; and show how idempotency and reconciliation prevent a timeout from becoming a duplicate charge.

## Glossary

- **Node:** A machine or execution environment participating in a distributed system.
- **Process:** A running program with its own execution and memory state.
- **Partial failure:** Failure of some components while others continue.
- **Latency:** Time required for an operation or message exchange.
- **Network partition:** A communication split that prevents reliable exchange between groups of nodes.
- **Heartbeat:** Periodic message used as evidence of liveness.
- **Failure detector:** Mechanism that suspects or estimates another process's status.
- **Timeout:** Limit on how long a caller waits; not necessarily remote cancellation.
- **Idempotency key:** Stable identifier used to make repeated requests represent one logical operation.
- **Reconciliation:** Process of resolving an uncertain or mismatched operation outcome.

## Further reading

- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
- Google SRE Book, Managing Critical State: https://sre.google/sre-book/managing-critical-state/
- Cambridge Computer Science, Concurrent and Distributed Systems course: https://www.cst.cam.ac.uk/teaching/2627/ConcDisSys/

## Topic-Specific Visual

![Nodes, Networks and Partial Failure: A broken network path isolates some running nodes while other nodes and links remain healthy.](../assets/svg/01-nodes-networks-and-partial-failure.svg)

**Figure 12.1:** A broken network path isolates some running nodes while other nodes and links remain healthy. Use the visual as a reasoning aid: identify each node, message path, state boundary and failure condition before explaining the outcome.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- SVG XML parsing, rendered visual inspection, Markdown/link validation and repository checks: outstanding.
- Preview integration: outstanding; no live course seed or deployment content changed.
