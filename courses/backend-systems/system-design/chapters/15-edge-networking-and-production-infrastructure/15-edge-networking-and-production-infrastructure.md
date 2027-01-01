---
chapter_id: SYSTEM-DESIGN-CH15
chapter_number: 15
title: "Edge Networking and Production Infrastructure"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 270
order: 15
---

# Chapter 15 — Edge Networking and Production Infrastructure

## Chapter Overview

Trace global name resolution and packet routing, distinguish CDN edge caching from origin behavior, place L4/L7 load balancers and API gateways at the correct ingress boundary, segment public/application/data networks, and design controlled egress, WAF protection, service identity and regional failover.

## Why This Chapter Matters

Every request crosses several control boundaries before application logic runs. DNS answers may be cached, routes may change, an edge cache may serve a response, a proxy may terminate TLS, and a firewall may allow or deny a network flow. These decisions affect latency, availability, privacy and cost. A reliable design makes the responsibility and failure behavior of each layer explicit.

## Course Connection and Prerequisites

Builds on Chapter 14. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Trace a request from DNS resolution through routing, CDN, ingress proxy and backend service.
- Choose between L4 and L7 routing and explain where TLS terminates.
- Design public, private and isolated network tiers with narrow flow rules and controlled egress.
- Explain WAF/DDoS controls, service-to-service identity, regional failover and data-residency boundaries.

## Lesson Index and Concept Coverage

### Lesson 1 — DNS Routing, Anycast and Content Delivery Networks

Trace recursive DNS resolution, TTL caching, DNS traffic steering, Anycast and CDN hit/miss behavior. Design separate cache policies for reusable public assets and authenticated account data, then estimate origin load from a stated hit ratio.

**Concepts:** DNS routing and TTL; anycast and proximity; CDN edge/origin; cache keys and origin shield.

**Worked example:** Deliver product images globally while keeping account responses private.

**Practical activity:** Design edge delivery for versioned assets and dynamic API traffic.

**Misconceptions to address:** Assume geo-DNS always picks nearest.; Cache private content publicly.

### Lesson 2 — L4/L7 Load Balancers, Reverse Proxies and API Gateways

Compare L4 connection routing with L7 HTTP routing, trace reverse-proxy upstream selection and API gateway policy, and identify the TLS and trusted-header boundaries on a real request path.

**Concepts:** Layer 4 vs Layer 7; reverse proxy and upstream; API gateway policy; TLS termination and trusted headers.

**Worked example:** Route API paths to multiple services behind one entry point.

**Practical activity:** Draw ingress and label TLS, routing, auth and rate limits.

**Misconceptions to address:** Put business logic in gateway.; Trust arbitrary forwarding headers.

### Lesson 3 — Private Networks, Firewalls, Subnets and NAT

Place a public load balancer, private application and worker workloads, and isolated data services into network tiers. Write least-privilege route and firewall rules, design NAT/private-endpoint egress and troubleshoot a failed dependency connection.

**Concepts:** VPC/subnet; route tables and security groups; firewalls and ACLs; NAT and outbound access.

**Worked example:** Place gateway, app pool and DB into isolated network zones.

**Practical activity:** Create access matrix for web, worker, DB and payment.

**Misconceptions to address:** Expose DB publicly.; Allow all ports between tiers.

### Lesson 4 — Global Routing, WAF, Service Mesh and Network Security

Compare global DNS/load-balancer routing with Anycast, define safe regional promotion using data freshness, writer authority, RPO/RTO and surviving capacity, and evaluate WAF, DDoS, service-mesh, mTLS and residency controls without confusing transport identity with business authorization.

**Concepts:** regional routing and failover; WAF/DDoS protection; east-west mesh; data residency and TLS.

**Worked example:** Design global documentation site and regulated data service.

**Practical activity:** Prepare edge-security and regional-routing diagram.

**Misconceptions to address:** Assume WAF prevents all vulnerabilities.; Ignore data residency.

## Practical Project

Draw secure network for public API with CDN/WAF/gateway/private app and data subnets.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| DNS Routing, Anycast and Content Delivery Networks | 1 | [01-dns-routing-anycast-and-content-delivery-networks.svg](./assets/svg/01-dns-routing-anycast-and-content-delivery-networks.svg) | Global edge path from user through routing and CDN to origin. |
| L4/L7 Load Balancers, Reverse Proxies and API Gateways | 2 | [02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg](./assets/svg/02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg) | Ingress comparison across transport and HTTP/API layers. |
| Private Networks, Firewalls, Subnets and NAT | 3 | [03-private-networks-firewalls-subnets-and-nat.svg](./assets/svg/03-private-networks-firewalls-subnets-and-nat.svg) | Segmented network showing public ingress, private app/data and egress. |
| Global Routing, WAF, Service Mesh and Network Security | 4 | [04-global-routing-waf-service-mesh-and-network-security.svg](./assets/svg/04-global-routing-waf-service-mesh-and-network-security.svg) | Global topology showing edge protection, routing, internal traffic and locality. |

## Production Status

Four learner-facing manuscripts have been substantively revised after the repository quality audit (approximately 11,525 words combined). Generic summary, prerequisite, objective and diagram-walkthrough boilerplate has been removed. Each lesson now contains topic-specific learning objectives, an explicit request/control path, worked reasoning, failure analysis, acceptance criteria, answer guidance and a walkthrough of its existing matching SVG. The lessons remain unpublished and require subject-matter review, exhaustive link validation, SVG XML/render inspection, repository validation and website integration.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
