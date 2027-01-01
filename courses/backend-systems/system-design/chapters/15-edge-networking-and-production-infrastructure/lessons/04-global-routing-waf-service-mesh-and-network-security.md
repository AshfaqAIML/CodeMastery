---
lesson_id: SYSTEM-DESIGN-CH15-L04
title: "Global Routing, WAF, Service Mesh and Network Security"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 60
order: 4
tags: "system-design,multi-region,waf,ddos,service-mesh,tls,data-residency"
---

# Global Routing, WAF, Service Mesh and Network Security

## Lesson Summary

This lesson connects global traffic placement with application-edge protection and service-to-service security. You will compare DNS/global load-balancer routing with Anycast, distinguish active-active from active-passive regional deployment, and define the data and health conditions required for safe failover. You will also examine what a web application firewall (WAF) can and cannot protect, how a service mesh manages internal traffic, and why data residency includes replicas, backups, logs and support access—not only the primary database.

The main design decision is where global routing, edge filtering, service identity, encryption and regional data ownership belong. These controls solve different problems and should not be treated as one security product.

## Why This Lesson Matters

A service may be reachable from many regions while its data remains authoritative in one region. Sending a request to a nearby region does not guarantee that the region has current inventory, account or payment state. Failing over to a stale replica can violate business invariants; allowing two regions to accept conflicting writes can create split-brain behavior.

Likewise, a WAF may block common request patterns, but it cannot repair weak object authorization or an unsafe business workflow. A service mesh can provide mutual TLS and consistent traffic controls, but it adds proxying, certificates, configuration and new failure modes. Data residency may be violated by logs or backups even when the primary database stays in the approved region.

The professional task is to define a complete trust and data-location model, not simply to add a global load balancer, WAF and service mesh to a diagram.

## Prerequisites

You should understand DNS, CDN/Anycast, reverse proxies, TLS, private networks, replication, RPO/RTO, timeouts, service identity and basic threat modelling. **North-south traffic** is traffic between external clients and a service. **East-west traffic** is communication among internal services. **Failover** is the controlled transfer of traffic or authority after a failure. **Data residency** refers to where data is stored or processed and the jurisdictional requirements that apply.

## Learning Objectives

By the end of this lesson, you should be able to:

- compare global DNS steering, global load balancing and Anycast;
- distinguish active-active and active-passive regional designs;
- define health, data freshness, capacity and authority conditions for failover;
- explain WAF/DDoS protection layers and their limitations;
- describe service-mesh data-plane and control-plane responsibilities;
- distinguish mTLS transport identity from application authorization;
- map data residency across primary data, replicas, backups, logs, exports and support access;
- draw trust boundaries and a failover sequence that avoids unsafe dual writers.

## Global Traffic Management

### Choose routing based on what must be controlled

Global traffic management chooses where a client request should be handled. Common mechanisms include:

- DNS-based steering using region, configured weight, latency or health information;
- a global load balancer or provider edge that routes requests using a central policy;
- Anycast, where the same network prefix is announced from multiple locations and routing selects a path;
- CDN edge routing for cacheable public content.

These methods can be combined. A DNS answer may point to a global address, and Anycast may direct packets to a nearby or well-positioned POP. Dynamic API traffic may then be routed to a regional application.

No single method guarantees that the nearest region is the correct region. Resolver location may differ from client location. Anycast follows routing policy, not necessarily geographic distance. A low-latency region may not have the right data or available capacity.

### Active-active and active-passive

An **active-active** architecture has multiple regions serving traffic concurrently. It may reduce latency and increase aggregate capacity. It also requires explicit decisions about where writes go, how replication works, how conflicts are resolved and how a regional traffic shift affects capacity.

An **active-passive** architecture has a primary region and one or more standby regions. It can simplify single-writer data ownership, but the standby must be provisioned, current, secured and tested. A standby that has not been scaled or exercised may not meet the recovery objective after promotion.

A multi-region architecture should be driven by a documented requirement such as global latency, residency, fault isolation or disaster recovery. A well-designed multi-zone deployment within one region may satisfy many workloads with less operational and data-consistency complexity.

## Safe Regional Failover

### Health is more than reachability

A region should receive traffic only when it can safely perform the role assigned to it. A health decision may need to consider:

- application readiness and error rate;
- required dependency health;
- database or replica freshness;
- ability to accept authoritative writes;
- surviving capacity under the projected traffic shift;
- certificate, secret and configuration readiness;
- whether the previous writer has been fenced or otherwise prevented from accepting conflicting writes.

A network probe that only confirms a host responds is not enough to authorize write traffic.

### RPO, RTO and authority

The **Recovery Point Objective (RPO)** is the maximum acceptable data loss measured in time. The **Recovery Time Objective (RTO)** is the target time to restore service after a disruption.

If asynchronous replication is used, data acknowledged by the primary may not yet exist in the standby. The actual recovery point depends on replication lag at failure time. Stronger acknowledgement or consensus mechanisms can reduce some data-loss risks but may add latency or reduce availability during a network partition.

The design must also prevent two regions from accepting writes for the same authoritative data. A single-writer system may use a promotion authority, leader epoch, fencing token or provider-managed failover control. A stale writer must not continue serving authoritative requests after promotion. The exact mechanism depends on the database and architecture.

### A controlled failover sequence

1. Detect a failure and classify whether it is application, dependency, network or regional.
2. Determine whether the primary region can still be authoritative.
3. Check replica freshness and whether the recovery target can meet the RPO.
4. Fence or revoke the old writer's authority using the documented mechanism.
5. Promote the standby only after data and control-plane checks pass.
6. Verify application readiness, capacity, secrets, certificates and dependencies.
7. Shift traffic gradually or according to the declared recovery procedure.
8. Monitor error rate, latency, queue age, replication state and duplicate/replayed operations.
9. Reconcile any in-flight transactions and delayed events.
10. Document the recovery point, recovery time and unresolved data decisions before failback.

Failback is another state transition, not simply pointing DNS at the old region. The team must synchronize data, establish writer authority, test capacity and avoid reversing the problem.

## WAF and DDoS Protection

### What a WAF does

A web application firewall inspects HTTP requests and applies rules to identify or block selected patterns. It may use protocol validation, request-size limits, known attack signatures, reputation signals, rate behavior and managed rule sets.

A WAF can help detect common injection patterns, suspicious request shapes and certain abusive traffic. It cannot guarantee that a request is malicious or safe. False positives may block legitimate traffic; false negatives may allow attacks. A WAF cannot replace:

- object-level authorization;
- secure session and token handling;
- input validation at the application;
- safe query construction;
- business-level rate limits;
- secure file processing;
- correct transaction and payment behavior.

Tune rules against representative traffic, monitor matched actions and retain a safe rollback procedure for policy changes.

### DDoS attacks occur at different layers

A distributed denial-of-service (DDoS) attack attempts to exhaust network or application capacity. Different controls address different layers:

| Attack pressure | Example | Controls that may help |
|---|---|---|
| Volumetric | Large traffic volume saturates links | Provider scrubbing, Anycast distribution, upstream capacity |
| Protocol/connection | Connection state or handshake resources are exhausted | Network-level filtering, connection limits, provider protection |
| Application | Expensive HTTP requests consume CPU or database capacity | WAF rules, rate limits, caching, admission control, request-cost limits |

A single WAF rule does not solve every DDoS scenario. Coordinate with the provider and define the incident playbook: detection, traffic classification, escalation, customer communication, emergency policy change and recovery.

## Service Mesh and East-West Security

### Data plane and control plane

A service mesh manages selected aspects of service-to-service communication. A **data plane** handles traffic, often through proxies beside or in front of service workloads. A **control plane** distributes identity, certificates, configuration and policy.

Depending on the implementation, a mesh can provide:

- mutual TLS (mTLS) between workloads;
- service identity and certificate rotation;
- timeouts and traffic policies;
- selected retries and circuit-breaking behavior;
- traffic splitting for gradual releases;
- telemetry and policy enforcement.

mTLS encrypts a connection and authenticates the peer using certificates. It does not automatically authorize every business action. The application still needs to decide whether a workload identity may read a particular record or perform a payment operation.

### Avoid retry multiplication

A mesh may retry a request, while the application SDK and external client also retry. This can multiply requests and worsen an outage. Set one end-to-end deadline and define which layer owns each retry policy. Retry only operations whose semantics and idempotency contract allow repetition.

A mesh adds proxies, memory/CPU use, certificate lifecycle, control-plane dependencies, configuration and debugging complexity. A small system may be better served by a simpler library, a platform network policy and explicit mTLS at selected boundaries. Adopt a mesh when consistent cross-service identity and traffic controls justify the operating cost.

## Data Residency and TLS Trust Boundaries

### Residency includes all copies and access paths

Data residency can apply to more than the primary database. Map:

- primary records and replicas;
- backups, snapshots and recovery copies;
- logs, traces, metrics and support attachments;
- analytics, search indexes and exports;
- encryption keys and key-management services;
- support or operator access locations;
- third-party processors and disaster-recovery destinations.

A region label on the primary database does not establish that every copy and access path satisfies a residency requirement. Classify data, identify applicable rules and have qualified legal/privacy stakeholders validate actual obligations.

### Trace encryption at every hop

TLS protects data in transit. If a CDN or gateway terminates TLS, the next hop becomes a separate trust boundary. Decide whether edge-to-origin and service-to-service traffic must use TLS or mTLS, how certificates are validated and rotated, and how private keys are protected.

An encrypted channel provides confidentiality and peer authentication according to the configured trust model. It does not guarantee that the peer is authorized to access every business resource.

## Worked Example — Global Documentation and Regulated Account Service

A company runs two products:

- public documentation with mostly versioned static files;
- an account API containing regulated customer data.

The design serves versioned documentation from a CDN and applies WAF and provider DDoS controls at the public edge. Dynamic search requests go to a healthy regional API based on application readiness, latency and capacity. The account service is routed only to approved regions. Its primary data, replicas, backups, logs, exports, encryption keys and support access are mapped before any global replication decision.

The service team uses a private service mesh for selected east-west connections where workload identity and mTLS provide a justified control. It keeps authorization in the application. The account system uses a single-writer authority for sensitive updates; a standby region can accept writes only after data freshness and writer-fencing checks pass.

If the primary data region fails and the standby is too stale to meet the agreed RPO, the service does not silently accept writes against it. It may enter a restricted read-only mode or invoke a controlled recovery process. Customer availability matters, but so does avoiding incorrect account or payment state.

### Failure analysis

| Failure | Unsafe shortcut | Safer design response |
|---|---|---|
| Region is reachable but its database is stale | Route all writes to it | Check freshness and authority; use read-only/degraded mode or controlled recovery |
| Both regions accept writes | Assume replication will merge them | Use single-writer ownership, fencing or explicit conflict resolution |
| WAF blocks legitimate customers | Disable all protection | Inspect matched rule, stage an exception and monitor impact |
| Mesh and SDK both retry | Increase retry count | Define one retry owner and one end-to-end deadline |
| Logs leave approved region | Assume data region means all telemetry stays there | Map log/trace destinations, retention, access and redaction |
| Edge terminates TLS | Assume the rest is encrypted | Define and verify TLS on every subsequent hop |

## Practical Activity — Draw Global Routing and Security Boundaries

Draw users in two regions, DNS/global routing, Anycast or CDN edge, WAF/DDoS controls, regional ingress, private services, service-mesh boundaries and data stores. Mark the approved residency zones and every data copy.

Add a failover sequence showing health evaluation, RPO/RTO, writer fencing, capacity check, traffic shift and reconciliation. Then identify which mesh features are necessary and which could be handled more simply.

**Acceptance criteria:** The design distinguishes public edge routing from data ownership; it does not promote a stale replica or allow conflicting writers; it identifies WAF limits; it distinguishes mTLS from business authorization; and it maps backups, logs, exports, keys and support access for residency review.

## Common Mistakes and Misconceptions

### Treating the nearest region as the correct write region

Low latency does not prove data freshness or write authority. Route according to ownership and consistency requirements.

### Treating a reachable host as a healthy region

Health must represent the service's ability to perform its role, including dependencies, data freshness and capacity.

### Expecting a WAF to fix application vulnerabilities

WAF rules are one layer. Authorization, input handling and business invariants remain application responsibilities.

### Adding a service mesh by default

A mesh adds capabilities and operational cost. Choose it when its identity, traffic or telemetry controls solve a real problem.

### Assuming mTLS is business authorization

mTLS authenticates a workload connection. The receiving service still decides what operations that identity may perform.

### Limiting data residency to the primary database

Replicas, backups, analytics, logs, exports, keys and operator access may also matter.

## Knowledge Check With Answer Guidance

**Why is global routing not the same as safe regional failover?**

Answer guidance: Routing selects a destination. Safe failover additionally requires valid data, correct write authority, sufficient capacity, a promotion procedure and reconciliation of in-flight operations.

**What must be true before a standby region accepts authoritative writes?**

Answer guidance: Its data state must satisfy the agreed recovery target, the previous writer must be fenced or otherwise prevented from accepting conflicting writes, and the standby must have the required capacity, configuration and dependencies.

**What can a WAF protect, and what remains outside its guarantee?**

Answer guidance: It can inspect and filter selected HTTP requests and attack patterns. It does not replace application authorization, safe data handling, business invariants, abuse controls or secure implementation.

**What does mTLS prove?**

Answer guidance: It encrypts a connection and authenticates peers according to certificate trust. It does not by itself grant permission to perform a business action.

**Which systems should be included in a data-residency map?**

Answer guidance: Primary data, replicas, backups, logs, traces, analytics, exports, encryption keys, support access and third-party processing.

## Assessment and Expected Learning Outcome

Submit a regional topology, trust-boundary map and failover sequence. The design must identify who owns writes, what makes a region healthy, which traffic is filtered by WAF, which service connections use mTLS, and where each data copy and support path resides.

Suggested scoring: routing and locality 20%; failover safety 25%; WAF/DDoS and edge defense 20%; service identity and mesh trade-offs 15%; residency/TLS map 20%.

## Glossary

- **Active-active:** Multiple regions serve traffic concurrently.
- **Active-passive:** A primary region serves traffic while a standby waits for controlled promotion.
- **DDoS:** Distributed denial-of-service; an attempt to exhaust network or application resources.
- **East-west traffic:** Communication among internal services.
- **Failover:** Controlled transfer of traffic or authority after a failure.
- **Fencing:** Preventing an old or stale writer from continuing to perform authoritative operations.
- **mTLS:** Mutual TLS; both ends authenticate using certificates.
- **RPO:** Recovery Point Objective; maximum acceptable data loss measured in time.
- **RTO:** Recovery Time Objective; target time to restore service after disruption.
- **Service mesh:** Infrastructure managing selected service-to-service communication, identity and policy.
- **WAF:** Web application firewall; filters selected HTTP requests using rules and signals.
- **North-south traffic:** Traffic between external clients and internal services.

## Further Reading and References

- AWS, *Multi-Region Architecture*: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/multi-region-architecture.html
- AWS, *Reliability Pillar*: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS, *AWS WAF Developer Guide*: https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html
- OWASP, *Core Rule Set*: https://coreruleset.org/
- Istio, *What is a Service Mesh?*: https://istio.io/latest/about/service-mesh/
- NIST SP 800-207, *Zero Trust Architecture*: https://csrc.nist.gov/pubs/sp/800/207/final
- RFC 8446, *TLS 1.3*: https://www.rfc-editor.org/rfc/rfc8446

Multi-region and service-mesh features differ by provider and implementation. Validate failover semantics, routing health, certificate rotation and residency obligations in the actual environment.

## Topic-Specific Visual

![Global Routing, WAF, Service Mesh and Network Security: global client, edge protection, regional router, private service mesh, coordination and data locality.](../assets/svg/04-global-routing-waf-service-mesh-and-network-security.svg)

**Figure 15.4:** The diagram links the global client to edge protection, a regional router, private service-to-service communication and data locality.

Read the diagram from left to right. The edge protection layer filters and absorbs selected public traffic. The regional router selects an eligible application region. Internal service calls then cross a private mesh boundary, while the data-locality area constrains where authoritative information is stored and processed. The “coordination / ownership” label is a reminder that route selection alone does not choose a safe writer; the application and data platform must define promotion authority and conflict behavior.

## Status

- Manuscript: revised learner-facing lesson with global routing comparison, failover sequence, WAF limits, mesh trade-offs, residency map and specific visual walkthrough.
- Review: subject-matter and technical review still required.
- Publication: unpublished; website integration and live verification not performed.
