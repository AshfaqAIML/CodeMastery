---
lesson_id: SYSTEM-DESIGN-CH15-L02
title: "L4/L7 Load Balancers, Reverse Proxies and API Gateways"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,networking,infrastructure"
---

# L4/L7 Load Balancers, Reverse Proxies and API Gateways

## Lesson Summary

L4/L7 Load Balancers, Reverse Proxies and API Gateways — a complete lesson on the chapter's specified concepts, worked scenario and design task.

## Prerequisites

Review the preceding System Design chapters and the concepts named in this lesson's outline. Specialist terms are explained before use.

## Learning Objectives

By the end, learners can explain the listed concepts, trace the relevant request/data/control path, apply the technique to the worked scenario, identify trade-offs and diagnose a failure mode.

## Concept Coverage and Teaching Notes

Layer 4 is the transport layer, such as TCP or UDP. Layer 7 is the application layer, such as HTTP. An L4 balancer distributes connections using network information such as destination address and port. It generally does not need to understand URL paths or HTTP headers. An L7 balancer understands the application protocol and can route /orders to one pool and /catalog to another, inspect hostnames and headers, apply selected policies and use HTTP health checks. This flexibility requires parsing and processing and introduces protocol-specific failure modes.

Use L4 when connection distribution or non-HTTP protocols dominate. Use L7 when routing depends on host, path, headers, cookies or application-level health. A system may use both: a network balancer at the public boundary and an HTTP proxy behind it.

A proxy makes a request or connection on behalf of another party. A forward proxy typically helps clients reach external services. A reverse proxy sits in front of servers and accepts requests on their behalf. An upstream is the destination service or pool to which it forwards traffic. A reverse proxy can select a healthy instance, reuse backend connections, enforce request-size/time limits, add telemetry and hide internal topology.

Health checks should represent readiness, not merely process liveness. If no upstream is healthy, fail predictably rather than route to a known-bad instance. Timeouts and retries must be bounded. Retrying a non-idempotent payment request can duplicate side effects unless the application uses idempotency protection.

An API gateway is an API-aware reverse-proxy entry point. Common responsibilities include token validation, consumer quotas, rate limits, request-size limits, routing, protocol mediation, analytics and carefully chosen transformations. It should not own core business workflows. Order eligibility, pricing and payment-state rules belong in the owning service. The gateway enforces cross-cutting edge policy and forwards identity context in a controlled way. It can become a shared bottleneck or failure domain, so run redundant instances, control configuration changes and measure synchronous dependencies.

TLS protects data in transit and authenticates the server to the client. TLS termination means a proxy decrypts the incoming connection so it can inspect HTTP and forward the request. It may establish a second TLS connection to the backend. These are two separate legs: public HTTPS does not prove that the internal hop is encrypted. Define client-to-edge, edge-to-origin and service-to-service requirements separately. Restrict origin access so clients cannot bypass the edge.

Proxies may add Forwarded or X-Forwarded-For metadata. Such headers are untrusted when supplied by arbitrary clients. The trusted edge must remove or overwrite incoming copies, then add its own values. Applications should accept them only from known proxy hops with a documented parsing rule. Otherwise an attacker can spoof client IP, bypass IP-based limits or poison audit logs.

## Worked Example

 api.example.com serves orders, catalog and payments. Use L7 ingress because routing depends on HTTP path. The proxy terminates public TLS, validates request size and forwards to upstream pools. Gateway policy validates tokens and enforces quotas. Orders decides whether an order can be placed; Payments owns payment state. A POST /orders request resolves DNS, reaches edge, completes TLS, passes token/quota checks, routes to Orders and returns through the proxy. If Orders is unhealthy, return a controlled error. Do not route to Payments or replay an uncertain write.

## Practical Activity

 draw ingress for three services. Label L4/L7 boundaries, certificate ownership, TLS legs, authentication, rate limits, health checks, upstream pools and trusted forwarding headers. Add an unhealthy-service path and a forged X-Forwarded-For test.

## Common Mistakes and Misconceptions

 business logic belongs in gateway (domain invariants belong to services); forwarding headers are trustworthy (only trusted proxy hops may assert metadata); TLS ends at browser (inspect every leg); every failure should be retried (timeouts do not prove writes failed); shallow health checks prove readiness (dependencies may still be unavailable).

## Knowledge Check With Answer Guidance

 L7 can inspect host/path/headers/cookies; reverse proxies provide controlled server-side routing, balancing and TLS; forwarding headers must be restricted because clients can forge them; order rules belong in Orders service.

## Assessment and Expected Learning Outcome

 submit ingress diagram and explain responsibilities. Select a layer based on protocol and routing, show both TLS legs, identify trusted proxy boundaries and keep business invariants in the owning service. Score protocol correctness 30%, flow 30%, security 25%, failure behaviour 15%.

## Glossary

 L4 transport layer; L7 application layer; reverse proxy server-side intermediary; upstream backend destination/pool; API gateway API-aware ingress; TLS termination decryption at intermediary; mTLS mutual TLS; forwarding header proxy metadata.

## Further Reading

 [NGINX reverse proxy](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/), [Envoy](https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy), [RFC 7239 Forwarded](https://www.rfc-editor.org/rfc/rfc7239), [RFC 8446 TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446), [OWASP HTTP Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).

## Topic-Specific Visual

![L4/L7 Load Balancers, Reverse Proxies and API Gateways.](../assets/svg/02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg)

**Figure 15.2:** Dedicated chapter diagram. Use it alongside the request-flow explanation above.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
