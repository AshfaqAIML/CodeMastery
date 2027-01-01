---
lesson_id: SYSTEM-DESIGN-CH15-L04
title: "Global Routing, WAF, Service Mesh and Network Security"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,networking,infrastructure"
---

# Global Routing, WAF, Service Mesh and Network Security

## Lesson Summary

Global Routing, WAF, Service Mesh and Network Security — a complete lesson on the chapter's specified concepts, worked scenario and design task.

## Prerequisites

Review the preceding System Design chapters and the concepts named in this lesson's outline. Specialist terms are explained before use.

## Learning Objectives

By the end, learners can explain the listed concepts, trace the relevant request/data/control path, apply the technique to the worked scenario, identify trade-offs and diagnose a failure mode.

## Concept Coverage and Teaching Notes

A multi-region system must decide where requests go, what happens when a region fails, which traffic is inspected, how services authenticate each other and where regulated data may be stored or processed. North-south traffic is client/external-to-service; east-west traffic is between internal services.

A multi-region system may be active-active, active-passive or hybrid. Active-active regions serve concurrently, improving proximity and capacity but requiring deliberate replication, conflict handling and global capacity planning. Active-passive has a primary and standby; it can simplify writes but standby readiness and failover time must be tested.

Global traffic management may use DNS policy, Anycast, a global load balancer or a combination. Health checks should test the service's ability to perform its role, not merely whether a host responds. Failover must consider application health, dependencies, data freshness, write ownership, surviving-region capacity and flapping risk. A reachable region that cannot safely accept writes must not be promoted as healthy for write traffic. Define recovery objectives, promotion authority, fencing/leader-epoch controls where appropriate and rollback. DNS changes alone cannot guarantee rapid or safe failover.

A web application firewall (WAF) evaluates HTTP requests against rules and signals such as protocol anomalies, known attack patterns, suspicious inputs, reputation and rate behaviour. It can block or challenge selected traffic before it reaches the application. A WAF is not a complete application-security solution. It cannot understand every business rule, prevent all credential abuse, fix insecure authorization or guarantee that a matching signature is malicious. False positives block legitimate users; false negatives allow attacks. Tune rules against representative traffic and keep emergency rollback.

DDoS attacks try to exhaust bandwidth, connection capacity or application resources. Volumetric attacks overwhelm links; protocol attacks consume network/transport state; application floods generate expensive HTTP requests. Upstream scrubbing, Anycast distribution, rate controls, caching, connection limits, autoscaling and admission control address different layers. No single WAF rule solves every DDoS scenario. Coordinate with providers and define an incident playbook.

A service mesh manages service-to-service communication. A data plane (often proxies beside or in front of workloads) handles traffic; a control plane distributes identity, certificates and policy. Capabilities may include mTLS, service identity, retries, timeouts, traffic splitting, telemetry and authorization policy. A mesh can standardize transport concerns but does not remove application authentication, business authorization, safe retries or deadlines. It adds proxies, configuration, certificates, resource use, failure modes and debugging complexity. For a small system, a library or platform network policy may be simpler. Adopt a mesh when consistent cross-service controls justify the cost.

East-west mTLS encrypts and authenticates service connections, but certificate issuance, rotation, trust roots and identity mapping must be operated correctly. An encrypted connection proves cryptographic peer identity; the application still decides whether that identity may perform a business action.

Data residency concerns where data is stored or processed and which jurisdiction's rules apply. It may cover primary records, replicas, backups, logs, analytics exports, support access and disaster-recovery copies. A region label alone does not establish compliance. Map data classes, legal requirements, processors, encryption keys, backups and operational access; involve qualified legal/privacy stakeholders for actual obligations.

TLS protects data in transit. Use supported protocol versions, certificate validation, private-key protection and automated renewal. Termination at a CDN or gateway creates a new trust boundary: decide whether the next hop also needs TLS and how origin verifies the edge. Use mTLS and workload identity where justified.

## Worked Example

 a company runs a global public documentation site and an account service containing regulated customer data. Serve versioned documentation assets from a CDN. Route dynamic search to a healthy regional API with measured latency and capacity. Keep regulated data in approved regions; map replica, backup and support-access locations before global replication. Put WAF and DDoS protections at public edge. Keep account/payment services private; use service identity and mTLS where justified. Fail over only when target region has correct data, authority and capacity. If primary data region fails, do not automatically send writes to a stale replica; read-only mode or controlled recovery may be safer.

## Practical Activity

 draw user locations, DNS/global routing, WAF/CDN, regional ingress, private services, data stores, mesh boundaries and residency zones. Annotate data crossing each boundary, TLS, failover trigger and health signal authorizing it.

## Common Mistakes and Misconceptions

 WAF does not prevent all vulnerabilities; replicas/backups/logs/support can violate residency boundaries; reachability alone is not safe failover; a mesh adds complexity and should solve a real problem; TLS termination does not mean end-to-end encryption.

## Knowledge Check With Answer Guidance

 WAF inspects HTTP requests and selected attributes but is not a universal attack detector; a mesh adds service identity, mTLS, traffic controls and telemetry; write failover needs safe data state, authority, capacity and controlled promotion; residency map includes primary data, replicas, backups, logs, analytics, keys, support access and DR locations.

## Assessment and Expected Learning Outcome

 submit regional architecture and explain routing, security, mesh adoption and data locality. Separate public/internal traffic, state WAF limits, secure service communication and define safe failover. Score topology 25%, security 25%, residency/TLS 25%, failover 25%.

## Glossary

 north-south external-to-service traffic; east-west internal service traffic; active-active multiple regions serve concurrently; active-passive primary and standby; WAF web application firewall; DDoS distributed denial-of-service; service mesh infrastructure managing service traffic; data residency jurisdictional data-location requirements; mTLS mutual TLS.

## Further Reading

 [Cloudflare CDN architecture](https://developers.cloudflare.com/reference-architecture/architectures/cdn/), [AWS Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html), [OWASP Core Rule Set](https://coreruleset.org/), [Istio service mesh](https://istio.io/latest/about/service-mesh/), [NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final), [RFC 8446 TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446).

## Topic-Specific Visual

![Global Routing, WAF, Service Mesh and Network Security.](../assets/svg/04-global-routing-waf-service-mesh-and-network-security.svg)

**Figure 15.4:** Dedicated chapter diagram. Use it alongside the request-flow explanation above.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
