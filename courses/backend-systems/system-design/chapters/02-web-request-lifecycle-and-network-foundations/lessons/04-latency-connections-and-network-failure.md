---
lesson_id: SYSTEM-DESIGN-CH02-L04
title: "Latency, Connections and Network Failure"
chapter_id: SYSTEM-DESIGN-CH02
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 60
order: 4
tags: "system-design,architecture,backend,latency,networking,reliability"
---

# Latency, Connections and Network Failure

## Introduction: why does a request feel slow?

A user clicks a button and waits. The backend team says the database query takes only 20 milliseconds. The user still waits nearly a second. Both statements can be true because database query time is only one part of end-to-end latency.

A request may spend time resolving a name, establishing a connection, negotiating TLS, waiting in a proxy queue, transferring bytes, waiting for the application, calling downstream services and receiving the response. Some operations happen in sequence; others can happen in parallel. A design that ignores these details can be slow even when each individual component appears fast.

This lesson turns the request path into a latency model and explains how connection reuse, timeouts and retries affect system behavior.

![A cold-request latency budget and serial-versus-parallel downstream timing, with timeout and retry controls.](../assets/svg/04-latency-connections-and-network-failure.svg)

**Figure 2.4:** Latency is the sum of the stages on the critical path; independent downstream work may overlap.

## Why it matters

Network latency is not just a user-experience issue. Slow or blocked calls keep resources occupied, increase queue lengths and can cause a local problem to spread into other services. A retry policy that looks helpful for one request can multiply traffic during an outage. An unlimited timeout can leave threads, sockets and request state waiting long after the user has given up.

A good design sets explicit time budgets, observes where time is spent and handles uncertain outcomes safely.

## Learning objectives

By the end of this lesson, you should be able to:

1. Separate latency, round-trip time, bandwidth and throughput.
2. Break an end-to-end request into measurable time components.
3. Explain connection reuse, keep-alive and connection pooling.
4. Select bounded timeout and retry behavior for a downstream request.
5. Estimate the impact of serial versus independent parallel calls.

## Latency, round-trip time, bandwidth and throughput

**Latency** is the time taken for an operation or communication to complete. In an application, users often care about the time between initiating an action and seeing a useful result.

**Round-trip time (RTT)** is the time for a signal or packet to travel from one endpoint to another and for a response to return. RTT is a network measurement; an HTTP request's total latency also includes processing and queueing.

**Bandwidth** is the theoretical or configured capacity of a link, commonly expressed in bits per second. **Throughput** is the amount of data actually transferred per unit of time. Real throughput is affected by congestion, protocol overhead, loss, server capacity and other conditions, so it is usually lower than the nominal link bandwidth.

A large response can take time to transfer even when the server generates it quickly. A tiny response can take time because it waits for multiple network round trips or slow application work.

### A simple transfer estimate

Suppose a response is 1 MiB and the effective transfer rate is 20 megabits per second. One MiB is 8.388608 megabits. Ignoring protocol overhead and other delays:

~~~text
Transfer time ≈ data size ÷ throughput
              ≈ 8.388608 megabits ÷ 20 megabits/second
              ≈ 0.419 seconds
~~~

This is only an estimate. Compression, retransmission, network sharing and actual throughput will change the result. The lesson is that response size and throughput matter in addition to the server's processing time.

## Break the request into a latency budget

A **latency budget** assigns a target amount of time to stages of an operation. It helps the team decide which parts need improvement and which downstream calls may be allowed to consume the available time.

A cold HTTPS request might include:

- DNS lookup, if no usable answer is cached.
- TCP connection establishment for HTTP/1.1 or HTTP/2, if no reusable connection exists.
- TLS handshake, when a new TLS connection is needed.
- Edge and proxy processing and any queue wait.
- Application work, including authentication and validation.
- Downstream requests to caches, databases or services.
- Response transfer and browser processing.

A warm request may reuse DNS results and an existing connection, so it does not pay every setup cost again. HTTP/2 and HTTP/3 can also multiplex multiple request streams over a connection. Actual timing depends on the client, protocol, network, infrastructure and workload.

### First byte and full completion

**Time to First Byte (TTFB)** measures the time until the client receives the first byte of the response. It is useful, but it is not the same as the time until a page is completely usable. A large response may continue transferring after TTFB, and the browser may then parse and render it or fetch further resources.

When investigating a slow page, ask which user-visible milestone is slow: initial response, first content, interaction readiness or a particular API operation. A single number can hide important differences.

### Percentiles reveal tail latency

An average can make a system appear healthy while a meaningful group of users experience delays. A latency distribution is often described with percentiles:

- p50 is the median: half of measured requests are at or below this value.
- p95 is a value at or below which 95 percent of measured requests fall.
- p99 is a value at or below which 99 percent of measured requests fall.

If p50 is 120 ms and p99 is 2 seconds, most requests may be quick while a small but important tail is slow. System design should specify which percentile matters for the user experience and measure it consistently.

## Serial calls and parallel calls

If one operation must wait for another, their durations add. Suppose a profile request performs three dependent downstream calls:

| Call | Duration |
|---|---:|
| Account service | 75 ms |
| Preferences service | 110 ms |
| Activity service | 65 ms |
| Total downstream waiting | 250 ms |

The downstream portion is 75 + 110 + 65 = 250 ms.

If the three calls are independent and can safely run at the same time, their combined waiting time can be close to the slowest call, 110 ms, plus orchestration and scheduling overhead. It is not simply 250 ms. However, parallelism uses more simultaneous resources and may increase load on dependencies. It also does not apply when the later call requires the result of an earlier call.

The correct design decision depends on data dependencies, capacity, failure policy and whether the product can tolerate partial results.

## Connection reuse, keep-alive and pooling

A new network connection has setup costs. Creating a new TCP connection requires a handshake. HTTPS also requires TLS negotiation unless an appropriate resumption mechanism applies. Reusing a connection can avoid repeating much of this setup.

**Keep-alive** is the practice of allowing a connection to remain available for additional exchanges rather than closing it after one response. **Connection pooling** is a client-side mechanism that keeps a controlled collection of connections available for reuse when an application talks to an upstream service.

Connection reuse can reduce latency and resource consumption, but it must be managed:

- Limit the number of connections so a service does not overload its dependency.
- Bound the time a request waits for a connection from the pool.
- Remove broken or stale connections and recover cleanly when a peer closes one.
- Consider idle timeouts in load balancers, NAT devices and proxies.
- Monitor active connections, pool wait time, connection errors and saturation.

HTTP/2 supports multiple concurrent streams over one TCP connection. HTTP/3 uses QUIC streams. Pooling strategies therefore depend on the protocol and client library rather than assuming one connection per request.

## Timeouts: do not wait forever

A **timeout** limits how long a component waits for an event. Different stages can have different timeouts:

| Timeout | What it limits |
|---|---|
| DNS timeout | Waiting for name resolution |
| Connect timeout | Establishing the transport connection |
| TLS handshake timeout | Completing secure-channel setup |
| Pool-acquisition timeout | Waiting for an available pooled connection |
| Response/read timeout | Waiting for response data or progress |
| Overall deadline | Maximum time allowed for the complete operation |

A timeout should fit within the calling operation's remaining deadline. If a browser expects a response within one second, a downstream call should not be allowed to consume five seconds. The system should propagate a deadline or an equivalent remaining-time budget rather than giving every layer an unrelated long timeout.

Do not set every timeout to the same number automatically. A connect timeout may need to be shorter than the full request deadline. A streaming response may need an idle-progress timeout rather than a short fixed total duration. Choose values from observed latency, user expectations and the amount of time the parent operation can afford.

## Retries: helpful only under the right conditions

A **retry** sends an operation again after a failure that may be temporary. Retrying can help with a short network interruption, but it can make an outage worse when many clients retry together.

A responsible retry policy should usually have:

1. A clear definition of which failures may be retried.
2. A bounded number of attempts.
3. Exponential backoff, so waits grow after repeated failures.
4. Random jitter, so many clients do not retry simultaneously.
5. A total deadline or retry budget.
6. An idempotency strategy for operations that can create side effects.

A retry is not automatically safe because the client saw a timeout. The server might have completed the operation and the response might have been lost. Repeating a payment, order or email submission may duplicate the effect unless the server supports deduplication or an idempotency key.

Retry connection failures and selected transient responses only when the API contract and operation semantics make that safe. Do not blindly retry validation errors, permission failures or every 5xx response. Later chapters cover resilience patterns such as circuit breakers, bulkheads and backpressure in more depth.

### How retries amplify load

Imagine one incoming request fans out to three downstream services. If each downstream operation can be sent up to three times, a single user operation can cause up to nine downstream attempts in a worst-case pattern. During a dependency outage, retries can therefore multiply traffic precisely when the dependency is least able to handle it.

Backoff, jitter, retry budgets and circuit-breaking behavior help prevent this amplification. Sometimes the correct choice is to fail quickly, return a partial result or ask the client to try later.

## Failure modes: timeout, reset and packet loss

**Packet loss** occurs when packets do not reach their intended destination. TCP detects missing data and can retransmit it, but retransmission adds delay. UDP applications must implement any reliability they need themselves; QUIC provides reliability and congestion-control behavior above UDP.

A **connection reset** is an explicit signal that a connection is being aborted. A reset may come from the peer or an intermediary. A **timeout** means the expected event did not arrive within the allowed period. A reset and a timeout are different observations and should be logged separately.

A **partial failure** occurs when one part of a distributed system fails while other parts continue to work. A profile service might load account details but fail to retrieve recommendations. The product design must decide whether to fail the whole page, display a partial result or use a fallback.

The user-facing failure message should be understandable, while the internal telemetry should preserve the technical cause, dependency, timeout stage and correlation identifier.

## Worked example: estimate a profile request

Assume a cold request with the following illustrative timing values:

| Stage | Assumed time |
|---|---:|
| DNS lookup | 12 ms |
| TCP connection setup | 35 ms |
| TLS setup | 25 ms |
| Edge and application entry | 28 ms |
| Account service | 75 ms |
| Preferences service | 110 ms |
| Activity service | 65 ms |
| Response transfer | 18 ms |
| **Total** | **368 ms** |

The total is:

~~~text
12 + 35 + 25 + 28 + 75 + 110 + 65 + 18 = 368 ms
~~~

These values are teaching assumptions, not measurements from a production system. The calculation assumes that the three downstream calls are serial and that their times do not overlap with other stages.

If the three downstream calls are independent and run in parallel, the downstream waiting time can be close to 110 ms rather than 250 ms. Under the same simplified assumptions:

~~~text
12 + 35 + 25 + 28 + 110 + 18 = 228 ms
~~~

That saves about 140 ms in this model. But parallel execution may increase concurrency and resource use. If the activity call needs an account identifier returned by the account service, those calls cannot be fully parallelised without redesigning the interface or data flow.

A warm connection might avoid much of the DNS and connection setup time. A cache hit might avoid a downstream call. A larger response or congested link might increase transfer time. The budget is therefore a model to test against telemetry, not a substitute for measurement.

## Practical activity: build a profile-page latency budget

Design a profile-page budget with a target of 500 ms at p95. Use a table with these stages:

- DNS and connection setup
- TLS when a new secure connection is necessary
- Edge and application routing
- Authentication and account lookup
- Preferences and activity dependencies
- Response serialization and transfer

Assign a time budget to each stage. The values must add to no more than 500 ms for your chosen path. Explain which stages can be skipped on a warm connection, which calls can be parallelised and which failures should cause a partial response or a controlled error.

Then define a timeout and retry policy for one downstream service. Include the maximum attempts, backoff approach, total deadline and whether the operation is safe to repeat.

**Expected artefact:** A latency-budget table, a short request timeline and a written timeout/retry decision.

## Common misconceptions

**“The database is fast, so the page must be fast.”** Database time is only one part of the request. DNS, connection setup, queueing, application work, downstream calls, transfer and browser rendering also matter.

**“Three fast service calls are always fast.”** Serial calls add their waiting times. Independent parallel calls can overlap, but they increase concurrency and may not be valid when dependencies exist.

**“A timeout means the operation did not happen.”** The server may have completed the side effect while the response was lost. The client must treat the result as uncertain until it can reconcile it.

**“Retries always improve reliability.”** Unbounded or synchronised retries can overload a struggling service and cause a retry storm.

**“Keep-alive means a connection can never fail.”** Peers and network intermediaries can close idle connections. Clients must handle stale connections and reconnect when appropriate.

**“The average latency tells the whole story.”** Tail percentiles can reveal severe delays experienced by a smaller group of users.

## Knowledge check with answer guidance

1. **What is the difference between RTT and total request latency?**  
   RTT measures a network round trip. Total request latency also includes connection work, queues, application processing, downstream dependencies, transfer and sometimes client rendering.

2. **Why can three downstream calls of 75, 110 and 65 ms take 250 ms?**  
   If they are dependent and serial, the caller waits for each one in sequence: 75 + 110 + 65 = 250 ms.

3. **What changes if those same calls are independent and run in parallel?**  
   Their waiting time can approach the slowest call, 110 ms, plus scheduling and orchestration overhead. It will not be exactly 110 ms in every system.

4. **What is the difference between bandwidth and throughput?**  
   Bandwidth is the link's nominal or theoretical capacity. Throughput is the amount of data actually transferred per unit of time.

5. **Why should timeouts be bounded by an overall deadline?**  
   A downstream call that waits longer than the user-facing operation's remaining time consumes resources without helping complete that operation in time.

6. **When is retrying a POST dangerous?**  
   When the server may already have performed the side effect but the response was lost. Duplicate protection, idempotency keys or result reconciliation are needed.

7. **Why can retries make an outage worse?**  
   Many clients may create additional traffic against an already overloaded dependency. Backoff, jitter, attempt limits and retry budgets reduce amplification.

## Expected competency

You can turn a request path into a reasoned latency model, distinguish network measurements from application timing, identify opportunities for safe connection reuse or parallel work, and justify bounded timeout and retry behavior.

## Glossary

| Term | Meaning |
|---|---|
| Latency | Time taken for an operation or communication to complete |
| RTT | Time for a signal to travel to another endpoint and for a response to return |
| Bandwidth | Nominal or theoretical data-carrying capacity of a link |
| Throughput | Actual amount of data transferred per unit time |
| Latency budget | Time allocation for the stages of an operation |
| TTFB | Time until the client receives the first response byte |
| Percentile | A value below which a specified percentage of observations fall |
| Keep-alive | Reusing a connection for additional exchanges |
| Connection pool | A managed set of reusable connections |
| Deadline | Overall time limit for an operation |
| Timeout | Limit on waiting for a particular event |
| Retry | Repeating an operation after a selected failure |
| Backoff | Increasing the wait before successive retries |
| Jitter | Random variation added to retry timing |
| Partial failure | Failure of one component while other components continue |
| Idempotency key | Application-level value used to recognise duplicate submissions |

## Further reading

- [RFC 9293 — Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293.html)
- [RFC 9112 — HTTP/1.1 connection management](https://www.rfc-editor.org/rfc/rfc9112.html)
- [RFC 9113 — HTTP/2](https://www.rfc-editor.org/rfc/rfc9113.html)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)
- [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html)
- [Google SRE Book — Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires technical review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
