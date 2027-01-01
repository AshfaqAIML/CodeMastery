---
lesson_id: SYSTEM-DESIGN-CH10-L02
title: "Load-Balancing Algorithms, Health and Session Affinity"
chapter_id: SYSTEM-DESIGN-CH10
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability"
---

# Load-Balancing Algorithms, Health and Session Affinity

## Lesson Summary

A load balancer selects a backend for each incoming connection or request. The right policy depends on what the balancer can observe, how long requests occupy a backend, how instance capacities differ and how health is measured. Learn Layer 4 and Layer 7 routing, common algorithms, liveness/readiness and the costs of sticky sessions.

## Why This Lesson Matters

Sending equal numbers of requests to every server sounds fair, but equal counts do not mean equal work. One request may finish in 10 milliseconds while another streams for 20 minutes. A small instance and a large instance may also have different safe capacities. Poor routing can leave some servers overloaded while others are idle, or keep sending traffic to a process that is alive but unable to serve useful requests.

## Prerequisites

Complete Lesson 10.1. Understand TCP connections, HTTP requests, application instances and readiness. A **backend** is a target server or service instance that receives traffic from the load balancer.

## Learning Objectives

By the end of this lesson, you should be able to:

- distinguish Layer 4 transport routing from Layer 7 application-aware routing;
- compare round-robin, least-connections, weighted and hash-based routing;
- choose a policy for short requests and long-lived streams;
- distinguish liveness from readiness and explain why health checks can cause cascading failures;
- evaluate session affinity without using it as a substitute for shared state.

## Layer 4 and Layer 7 Load Balancing

A **Layer 4 load balancer** routes using transport-level information such as IP addresses, ports and connection state. It may distribute TCP or UDP flows without parsing the full HTTP request. It can be efficient and protocol-general, but usually has less information for routing based on URL path, HTTP method, headers or application identity.

A **Layer 7 load balancer** understands application protocols such as HTTP. It can route by host name, path, header, cookie or other request attributes; terminate or pass through TLS depending on architecture; and apply application-aware policies. This flexibility has costs: parsing, certificate management, request buffering, policy complexity and a larger application-aware failure surface.

Neither layer is universally better. A system may use Layer 4 at a network edge and Layer 7 at an ingress proxy. Choose the layer based on the routing decision required and where protocol responsibility belongs.

## Round-Robin

**Round-robin** sends requests to backends in a repeating sequence. With three equally weighted backends, a simplified sequence is A, B, C, A, B, C. It is simple and works well when requests have similar cost and instances have similar capacity.

Its weakness is that it counts assignments, not actual work. If A receives a long request and B receives a short one, the next round-robin turn does not account for their remaining work. Long streams can accumulate on one server even while request counts appear evenly distributed.

## Least Connections

**Least-connections** selects the backend with the fewest active connections, sometimes considering weights. It can work better when connection duration varies, because long-lived connections remain visible as active load.

It is not a perfect measure of CPU or request cost. One connection may be idle, while another continuously performs expensive work. HTTP/2 can multiplex many requests over one connection, so raw connection count may not represent application concurrency. Use least connections as a useful signal, not as a universal load oracle.

Some load balancers also support least-time, random, generic-hash and other policies. Verify the exact algorithm and health behavior in the specific product. NGINX documentation, for example, describes round-robin, least-connected and IP-hash methods, with additional choices in some product editions.

## Weighted and Hash-Based Routing

**Weighted routing** assigns a larger share of traffic to instances with greater measured capacity. If server A has twice the capacity of B, an initial 2:1 weight ratio may be reasonable. It is a starting model, not a guarantee: capacity can vary by endpoint, current load and downstream constraints. Tune weights from measured saturation and latency.

**Hash-based routing** computes a destination using a stable input such as a user or tenant identifier. It can provide locality or reduce cache fragmentation by tending to send a key to the same backend. The result depends on membership and hash algorithm; adding or removing backends can remap traffic unless a consistent hashing or related scheme is used.

Hash routing can create uneven load if some keys are much more active than others. A popular tenant can overload its assigned instance while others have spare room. Use hash routing where locality is valuable, monitor key skew, and have a plan for rebalancing. Do not use client IP hashing as a reliable user identity: many users may share a NAT address, and one user may change addresses.

## Health: Liveness and Readiness Are Different Questions

A **liveness check** asks whether the process should be restarted because it cannot make progress. A **readiness check** asks whether the instance should receive new traffic right now. A **startup check** can protect a slow-starting process from being restarted before initialization finishes.

These checks have different consequences:

- A failed liveness check can cause a restart.
- A failed readiness check removes the instance from normal traffic selection while it may continue running.
- A startup check can delay the other probes until initialization succeeds.

An instance may be alive but not ready because it is loading configuration, draining for maintenance, warming a required cache or unable to reach a mandatory dependency. It should not necessarily be restarted for those conditions.

A dangerous health check calls every downstream service at a very high frequency. When a dependency becomes slow, many instances may fail readiness at once, leaving fewer instances to handle the same traffic. If liveness checks also fail under overload, the system may restart otherwise-recoverable processes and amplify the incident. Keep health checks cheap and distinguish local process health from readiness to accept a specific class of work.

## Worked Example: Short Requests and Long Streams

A cluster has two large instances and two small instances. The workload is 90% short API calls and 10% long-lived event streams. Assume the large instances can safely handle 200 concurrent ordinary requests each and the small instances 100 each. Long streams consume connection slots for much longer than short calls.

Pure round-robin may send equal numbers of requests to each server, ignoring that the large instances can safely support more and the streams remain connected. A better design could:
- use weighted routing for ordinary request capacity;
- use a separate upstream pool for long-lived streams;
- use least-connections or a measured concurrency signal within that pool;
- enforce per-instance maximum streams;
- expose readiness when stream capacity is exhausted;
- test client reconnect behavior when a backend is removed.

The split makes load easier to reason about. It also adds routing configuration and may create a hot pool if the traffic estimate is wrong. Measure concurrency, request duration and resource usage by route, not just total connections.

## Compare Policies

| Policy | Strong fit | Weakness or risk |
|---|---|---|
| Round-robin | Similar request cost and equal instances | Ignores duration and active work |
| Least connections | Variable connection lifetimes | Connection count can misrepresent work |
| Weighted | Different capacity classes | Weights can become stale |
| Hash/affinity | Locality or repeat-client routing | Skew and remapping on membership changes |
| Separate pools by workload | Streams versus short APIs | More operational and routing complexity |

## Routing, Health and Affinity

![Load-Balancing Algorithms, Health and Session Affinity: The diagram separates Layer 4 and Layer 7 decisions, compares routing signals and filters backends by readiness while illustrating the limited role of session affinity.](../assets/svg/02-load-balancing-algorithms-health-and-session-affinity.svg)

**Figure 10.2:** The algorithm selects among eligible backends; readiness determines eligibility. Affinity is a routing hint, not a storage mechanism.

## Practical Activity: Choose a Policy for a Heterogeneous Cluster

Design routing for six instances: two large, three medium and one small. Traffic includes short JSON API requests, file uploads, and long-lived server-sent event streams. Some tenants are much more active than others.

Choose Layer 4/Layer 7 placement, an algorithm for each pool, weights, concurrency limits, health checks and session strategy. State how an instance is drained for deployment and how the balancer responds when one zone fails.

**Expected artefact:** A routing policy matrix and a sequence diagram for one short request and one long stream, with a failure case.

## Common Mistakes and Misconceptions

- **Treat liveness as readiness.** Restarting an overloaded but recoverable instance can reduce capacity further. Use readiness to stop new traffic and reserve liveness for unrecoverable process failure.
- **Use sticky sessions for all state.** Affinity can break on failover and make load uneven. Store session state externally unless locality has a clear reason.
- **Assume round-robin is fair.** It assigns request counts, not equal CPU work or duration.
- **Treat active connections as exact load.** Multiplexing and idle connections make counts imperfect. Combine connection, concurrency, latency and resource metrics.
- **Use client IP as a permanent identity.** NAT, mobile networks and proxies make IP-to-user mapping unreliable.

## Knowledge Check With Answer Guidance

1. **Why can round-robin be poor for long requests?** It does not account for how long previous requests continue to occupy backends. Equal assignments can produce unequal active work.
2. **How do liveness and readiness differ?** Liveness determines whether restart may be appropriate; readiness determines whether an instance should receive new traffic.
3. **When is weighted routing useful?** When backend capacities differ and measured weights can reflect their safe share of work.
4. **What is a weakness of IP hash?** Many clients can share an IP, a client may change IP and key distribution can be skewed.
5. **Why must draining be planned?** Existing connections may still be active. The instance must stop receiving new work while allowing suitable requests to finish or reconnect safely.

## Assessment and Expected Learning Outcome

Submit the heterogeneous-cluster policy matrix. Explain why each algorithm fits its workload, show how health signals affect eligibility and state the behavior when one instance or zone is lost. A strong answer does not claim that a single routing policy optimises every request type.

## Glossary

- **Layer 4:** Transport-layer routing based mainly on network addresses, ports and connection state.
- **Layer 7:** Application-aware routing that can inspect HTTP or another application protocol.
- **Round-robin:** Repeating distribution of requests across eligible backends.
- **Least-connections:** Routing toward the backend with fewer active connections.
- **Weighted routing:** Traffic allocation adjusted by backend capacity or assigned weight.
- **Hash routing:** Selecting a backend from a hash of a key.
- **Liveness:** Whether a process should continue running or be restarted.
- **Readiness:** Whether an instance should receive traffic.
- **Session affinity:** A tendency to route one client or key to the same backend.

## Further Reading

- [NGINX: Using NGINX as an HTTP Load Balancer](https://nginx.org/en/docs/http/load_balancing.html) — round-robin, least-connected and IP-hash methods.
- [Kubernetes: Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/) — probe purpose and operational effects.
- [Kubernetes: EndpointSlices](https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/) — tracking service backend endpoints.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
