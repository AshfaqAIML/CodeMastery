---
lesson_id: SYSTEM-DESIGN-CH14-L01
title: "Failure Models, Redundancy and Fault Domains"
chapter_id: SYSTEM-DESIGN-CH14
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Failure Models, Redundancy and Fault Domains

## Lesson Summary
Reliability starts by identifying how components fail, what depends on them and which failures can spread. Redundancy improves availability only when copies do not share the same failure cause and enough capacity remains after a failure.

## Prerequisites
Review system boundaries from Chapter 1, availability and capacity from Chapters 3–4, load balancing from Chapter 10, and partial failure from Chapter 12.

## Learning Objectives
- Distinguish a fault, an error and a service failure.
- Identify obvious and hidden single points of failure.
- Map infrastructure into fault domains and explain correlated failure.
- Compare active-active and active-passive redundancy.
- Calculate simple series and parallel availability under stated assumptions.
- Propose a failure-aware design for a service with shared dependencies.

## Why This Lesson Matters
A service may run three healthy application instances and still be one database outage away from complete failure. Counting boxes is not enough. Reliability engineering asks which failures each copy protects against, which dependencies remain shared, and whether the surviving system can carry demand.

## Fault, Error and Failure
A **fault** is an underlying defect or abnormal condition: a failed power supply, software bug, expired certificate or bad configuration. An **error** is an incorrect internal state caused by a fault: a request cannot reach the database, a replica is stale or a process calculates an invalid result. A **failure** is an externally visible violation of expected behavior: a user cannot log in, a payment is not confirmed or a response exceeds its latency objective.

A fault does not always become a visible failure. Redundancy, validation and containment can mask or limit its effects. Conversely, one fault can create many errors and a large user-visible failure. Use the chain fault → internal error → service failure during incident analysis. Ask where detection happened, where the error crossed a boundary and why containment did not stop it.

## Single Points of Failure
A **single point of failure (SPOF)** is a component or dependency whose failure prevents a required capability from operating. It is an architectural property, not simply a machine count.

Consider a login service with three application instances behind a load balancer. All three use one database and one identity gateway. The app tier has instance redundancy, but the database and gateway remain shared SPOFs. If the gateway is unavailable, every login request may fail although the application fleet is healthy.

Hidden SPOFs include:
- one DNS provider, certificate authority or secret store;
- one network route, NAT gateway, power feed or rack switch;
- one region or control plane;
- one queue or shared cache without a recovery path;
- one deployment pipeline that can push a bad configuration everywhere;
- one person who alone knows how to restore the database.

A dependency map should include people, configuration, identity, networking and operations—not only compute nodes. For every critical capability, ask: “What single event can make this unavailable?”

## Fault Domains and Correlated Failure
A **fault domain** is a set of resources exposed to one failure event. Examples include a process, host, rack, availability zone, region, cloud account, network provider or administrative control plane.

Replicas on separate hosts protect against host failure. Replicas in separate zones may protect against a zone-level power or network event. A second region can protect against some regional disasters, but adds replication, routing, residency and operational complexity.

**Correlated failure** occurs when nominally separate components fail from a shared cause. Two servers in different racks may share one power feed. Two regions may receive the same destructive deployment or compromised credentials. Redundancy reduces risk only to the extent that failure causes are independent.

## Availability Arithmetic
Suppose one application instance is available 99% of the time. If two instances fail independently and either can serve the request:

- Per-instance unavailability = 1 − 0.99 = 0.01.
- Both unavailable = 0.01 × 0.01 = 0.0001.
- Combined availability = 1 − 0.0001 = 0.9999 = **99.99%**.

This depends on independent failures, correct routing, interchangeable instances and enough capacity in the survivor. If both share a failed database, the service still fails. Do not use this calculation as a production SLO without including shared dependencies and correlated risks.

For components in series, where every component must work, availability multiplies. If a gateway is 99.99%, the application tier 99.9% and database 99.9%, approximate end-to-end availability is 0.9999 × 0.999 × 0.999 ≈ 99.79%. Each mandatory dependency consumes part of the total availability budget.

## Active-Active and Active-Passive
In **active-active** design, multiple instances serve traffic simultaneously. It is useful for stateless application servers and services whose writes can be safely coordinated. It requires enough spare capacity to absorb traffic after an instance or zone fails.

In **active-passive** design, one component serves while a standby is ready to take over. This is common for stateful systems with a primary/standby database topology. The standby may be fully provisioned or scaled down. Failover introduces detection, promotion, routing and possible data-loss windows.

Neither pattern is automatically safer. Active-active can introduce concurrent-write conflicts, split-brain risks and complex consistency. Active-passive can have slower recovery, stale standby data and a promotion procedure that has not been exercised.

## Capacity Is Part of Redundancy
If three instances are required to serve peak load, running exactly three means one failure leaves only two. N+1 means provisioning one additional unit beyond required capacity, assuming one unit can fail independently.

Example: peak demand is 240 requests/second. Each instance safely handles 100 requests/second at target latency. Three instances provide 300 normally, but after one fails only 200 remain. Four instances provide 400 normally and 300 after one failure. That covers the assumed peak, before uneven routing, zone loss and further headroom are considered.

For zone protection, calculate capacity after losing the entire zone, not just one server. Two zones with two instances each may not survive a zone loss if the remaining two cannot handle peak demand.

## Worked Example: Three Instances, One Database and One Gateway
Assume three stateless app instances span two zones; one database primary has a standby in the second zone; all login requests require an external identity gateway; peak load is 240 requests/second and each app safely handles 100.

1. One app process fails: the load balancer removes it, but two instances handle only 200 requests/second. The service remains reachable but misses its capacity objective.
2. Zone A fails: the database primary may be lost. Promotion and routing must be tested; the external gateway may remain shared.
3. Identity gateway fails: logins fail unless a safe alternative exists. Cached tokens are not a universal bypass because expiry, revocation and policy checks matter.
4. A bad deployment reaches every instance: zone diversity does not help. Use staged rollout, health gates and rollback.

Evaluate redundancy per failure domain and per dependency path.

## Practical Activity
Draw a fault tree for a login service. Include DNS, edge/load balancer, app instances, database, identity provider, secrets, network and deployment pipeline. Mark fault domains and identify three SPOFs, one correlated-failure scenario, user impact, a mitigation, residual risk and surviving capacity after host and zone loss.

## Common Mistakes and Misconceptions
- **Counting replicas as proof of resilience.** Replicas may share power, network, credentials, region or deployment errors. Inspect fault-domain diversity.
- **Confusing load balancing with failover.** Load balancing distributes normal traffic; failover detects and routes around a failed component. A load balancer can itself be a SPOF.
- **Ignoring capacity after failure.** A system can remain online but miss latency and throughput objectives. Calculate N−1 and zone-loss capacity.
- **Assuming active-active is always better.** Concurrent state changes may make it more complex than primary/standby.

## Knowledge Check With Answer Guidance
1. **Why might two same-zone instances be insufficient?** A zone-level event can affect both; the copies share a fault domain.
2. **What remains a SPOF in the example?** The identity gateway and potentially the database failover path.
3. **When is the 99.99% parallel calculation valid?** Only under independent failures, correct routing, interchangeable instances and sufficient surviving capacity.
4. **How do active-active and active-passive differ?** Whether multiple instances serve concurrently or a standby waits for promotion.

## Assessment and Expected Learning Outcome
Submit a fault tree and topology for the login service. Include an SPOF register, fault-domain map, availability calculation, N+1 or zone-loss capacity check, and a decision record comparing active-active with active-passive for the database. State assumptions.

## Glossary
- **Fault:** underlying defect or abnormal condition.
- **Error:** incorrect internal state or behavior.
- **Failure:** externally visible violation of expected service behavior.
- **SPOF:** single point whose failure stops a required capability.
- **Fault domain:** resources exposed to a shared failure event.
- **Correlated failure:** multiple components fail from a common cause.
- **Active-active:** multiple instances serve simultaneously.
- **Active-passive:** one serves while another is standby.
- **N+1:** required capacity plus one failure unit.

## Further Reading
- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
- AWS Well-Architected Reliability Pillar: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- NIST SP 800-34 Rev. 1, Contingency Planning Guide: https://csrc.nist.gov/pubs/sp/800/34/r1/final

## Topic-Specific Visual
![Multi-zone topology highlights independent instances and shared dependencies.](../assets/svg/01-failure-models-redundancy-and-fault-domains.svg)

## Status
- Manuscript: in-progress; unpublished.
- Dedicated SVG: existing asset referenced; full XML/render validation outstanding.
- Technical review, relative-link validation, repository checks and preview integration remain outstanding.
