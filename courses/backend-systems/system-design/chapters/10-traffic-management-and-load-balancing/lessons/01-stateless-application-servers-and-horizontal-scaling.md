---
lesson_id: SYSTEM-DESIGN-CH10-L01
title: "Stateless Application Servers and Horizontal Scaling"
chapter_id: SYSTEM-DESIGN-CH10
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Stateless Application Servers and Horizontal Scaling

## Lesson Summary

Horizontal scaling adds application instances to share request-processing work. It becomes straightforward only when any healthy instance can handle a request without depending on private state stored in another instance's memory. Learn how resource limits, stateless request handling, external session state and per-instance capacity fit together.

## Why This Lesson Matters

A login API may work perfectly on one server and fail as soon as a load balancer sends the next request to a second server. The first server created a session in its own memory; the second server cannot see it. The result is not a CPU problem but a state-placement problem. Scaling safely therefore requires both more compute and a design in which request state can be accessed wherever the next request is handled.

## Prerequisites

Review request/response flow from Chapter 2, traffic estimation from Chapter 4, API authentication from Chapter 5, and caching from Chapter 9. An application server is the process or instance that runs business logic for incoming requests. A process is an executing program; an instance is one deployable copy of that service.

## Learning Objectives

By the end of this lesson, you should be able to:

- identify CPU, memory, connection, file-descriptor and dependency limits on an application server;
- explain stateless request handling and distinguish it from a system with no state;
- move session state from one process into a shared store or a signed client token;
- estimate the safe capacity of a pool of instances;
- explain why horizontal scaling can move the bottleneck to a database or downstream service.

## A Single Instance Has Several Limits

An application instance consumes resources while it handles requests. CPU is used for parsing, business logic, encryption, serialisation and compression. Memory stores working data, request buffers, caches and runtime objects. Network sockets and file descriptors are finite. Thread or event-loop capacity can be exhausted by blocked calls or too much concurrent work.

The useful capacity is not a single theoretical request-per-second value. It depends on the request mix and the service objective. A CPU-light health request and a CPU-heavy report are not equivalent. A system can also fail before CPU reaches 100% if its database pool, outbound connections or memory is exhausted.

Measure:
- CPU usage and CPU throttling;
- memory, garbage-collection pauses and out-of-memory restarts;
- active requests and concurrent connections;
- request queueing, p95/p99 latency and timeouts;
- downstream connection pools, database load and dependency latency.

A high CPU reading can indicate useful work or an overloaded queue. A low CPU reading with long latency may indicate blocked I/O or contention. Always connect resource measurements to the requests that consume them.

## Vertical and Horizontal Scaling

**Vertical scaling** gives one instance more resources, for example more CPU or memory. It is operationally simple, but hardware and service limits remain, and a larger node can increase the impact of a node failure.

**Horizontal scaling** adds more instances and distributes requests among them. It can increase aggregate capacity and reduce reliance on one host, but it adds routing, deployment, discovery, shared-state and coordination requirements.

Suppose one instance safely serves 180 ordinary requests per second at the required p95 latency. Three instances do not automatically guarantee 540 requests per second. The load balancer, network, shared database, cache and downstream services must also support the combined load. Capacity tests must include the whole request path.

## Stateless Request Handling

A service is **stateless at the instance level** when it does not require a particular instance's private memory to understand the next request. This does not mean the product has no state. Users, sessions, orders and preferences still exist; the system stores them in a shared database, cache, identity service, token or other durable/shared component.

Consider a login flow:
1. The client sends credentials to any healthy API instance.
2. The instance validates them against the identity store.
3. The service creates a session record in a shared session store, or issues a signed token.
4. The response returns a cookie or token to the client.
5. The next request may reach any healthy instance.
6. That instance verifies the token or reads the shared session record.

The instances can now be replaced, restarted or scaled independently. A request may still have temporary in-memory data while it is being processed; the important rule is that data needed by a later request must not exist only in one instance's private memory.

## External Session State

A **shared session store** keeps session records outside application instances. It makes session lookup consistent across the pool and supports central expiry/revocation, but adds a dependency and network hop. The store needs its own availability, capacity, security, TTL and failure policy.

A **signed token** carries claims that a server can verify using a cryptographic signature. The service can validate it without a database lookup for every request. A signature prevents undetected modification; it does not automatically encrypt the token or make it revocable. Tokens should be short-lived, have carefully scoped claims and avoid sensitive data. Immediate logout or permission revocation may require a denylist, token-version check or short expiry.

A **sticky session** routes a client repeatedly to the same instance. It can preserve access to instance-local state temporarily, but makes replacement and failover harder, can create uneven load and is not a substitute for a durable session design. Use affinity only when the workload has a justified locality requirement and losing affinity has a safe fallback.

## Instance Capacity and Pool Sizing

Measure safe per-instance capacity with a representative workload. Suppose one application instance can sustain 180 requests/second while meeting the latency objective. There are four instances, but the design targets at most 70% of this measured capacity to preserve headroom.

    pool safe target = 4 × 180 × 0.70
                     = 504 requests/second

If production demand peaks at 460 requests/second, this pool has only modest spare capacity. The calculation assumes all instances are healthy, traffic is evenly distributed, and shared dependencies can support the load. For an N+1 design, repeat the calculation with one instance removed:

    degraded pool target = 3 × 180 × 0.70
                         = 378 requests/second

The pool cannot meet 460 requests/second at the same target after one instance fails. Options include more baseline instances, lower per-request work, a different headroom target supported by testing, or a controlled degraded mode. Do not claim high availability merely because the diagram has four boxes.

## Worked Example: Move a Login API from One Host to Four

The original service stores sessions in local memory. A user logs in on Host A, which creates session ID S-91 in its process map. The next request is routed to Host C. Host C has no record for S-91 and responds as if the user is unauthenticated.

The fix is to move session ownership to a shared store:
- Host A validates the login and writes session S-91 to the shared store with a defined expiry.
- The client receives a secure, HTTP-only cookie containing an opaque session identifier.
- Host C receives the next request, validates the cookie and reads S-91 from the shared store.
- If the session is expired or revoked, Host C rejects it consistently.
- Any of the four hosts can handle later requests.

A signed self-contained token is an alternative if its revocation and expiry model meet the product requirements. The decision depends on the need for central session mutation, logout, device management and immediate permission changes.

## Stateless Pool Architecture

![Stateless Application Servers and Horizontal Scaling: The load balancer sends each request to any ready application instance; session state lives in a shared store rather than in one instance's private memory.](../assets/svg/01-stateless-application-servers-and-horizontal-scaling.svg)

**Figure 10.1:** The pool is replaceable because the request can reach any instance and retrieve shared state through an explicit contract.

## Practical Activity: Refactor In-Memory Sessions

Draw the current single-instance login flow. Identify which state is process-local, which state must persist across restarts and which state should be held by the client. Redesign it for four instances.

Include a session-store outage, an expired session, a server restart, a revoked account and one request routed to a different instance. Compare shared sessions with signed tokens and justify your choice.

**Expected artefact:** A before/after architecture diagram, session data contract, expiry/revocation policy and a capacity worksheet that includes the one-instance-failed case.

## Common Mistakes and Misconceptions

- **Keep session state in one process.** This couples the user to one host. A restart or different route can log the user out. Externalise state or use a deliberate token design.
- **Assume stateless means no state.** The system still has users, sessions and orders. Statelessness means instances do not own irreplaceable per-user state in private memory.
- **Assume scale-out always helps.** More instances can multiply database queries and outbound connections. Measure the whole dependency path and set connection budgets.
- **Use sticky sessions as the only fix.** Affinity hides local-state coupling until the selected host fails or traffic becomes uneven.
- **Ignore warm-up and deployment.** A new instance may need secrets, configuration, connection pools and caches before it is ready. Do not route traffic before its readiness conditions pass.

## Knowledge Check With Answer Guidance

1. **What makes an application instance stateless?** A later request can be handled by another healthy instance because required state is in a shared store, durable system or verifiable client credential rather than only in the previous instance's memory.
2. **Does a stateless service have no state?** No. State exists in databases, session stores, identity systems and clients. It is not owned exclusively by one replaceable process.
3. **What bottleneck can appear after adding instances?** Database connections, cache capacity, a downstream API, network bandwidth or the load balancer itself. Check the full request path.
4. **Why test N+1 capacity?** It shows whether the service can meet its objective after losing one instance, rather than only under ideal pool size.
5. **When might a shared session store be better than signed tokens?** When immediate revocation, server-side mutation or central session inventory is important enough to justify the store dependency.

## Assessment and Expected Learning Outcome

Submit the refactored session design and capacity worksheet. Explain where session state lives, how any instance validates a request, what happens during store failure and whether the four-instance pool meets demand after one host is lost. A strong answer separates state ownership from compute placement.

## Glossary

- **Application instance:** One running copy of an application service.
- **Vertical scaling:** Adding resources to one instance.
- **Horizontal scaling:** Adding instances to distribute work.
- **Stateless instance:** An instance that does not require private per-user state to handle later requests.
- **Session store:** Shared system holding server-managed session records.
- **Signed token:** A token whose integrity can be checked with a cryptographic signature.
- **Sticky session:** Routing affinity that sends a client to the same instance.
- **N+1 capacity:** The ability to maintain a service objective after losing one of N active instances.

## Further Reading

- [Kubernetes: Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) — scaling workload replicas in response to observed metrics.
- [Kubernetes: Services](https://kubernetes.io/docs/concepts/services-networking/service/) — stable service access to changing backend Pods.
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — session identifiers, cookies and security considerations.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
