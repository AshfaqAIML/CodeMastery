---
lesson_id: SYSTEM-DESIGN-CH15-L02
title: "L4/L7 Load Balancers, Reverse Proxies and API Gateways"
chapter_id: SYSTEM-DESIGN-CH15
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 55
order: 2
tags: "system-design,load-balancing,reverse-proxy,api-gateway,tls,ingress"
---

# L4/L7 Load Balancers, Reverse Proxies and API Gateways

## Lesson Summary

This lesson compares transport-layer and application-layer load balancing, explains reverse proxies and upstream pools, and defines the role of an API gateway. You will trace a request through public TLS termination, routing, authentication and rate-limit enforcement to a backend service. The worked design separates cross-cutting ingress policy from business rules owned by the application.

The central decision is where each responsibility belongs. A load balancer distributes traffic. A reverse proxy mediates requests to backend services. An API gateway applies API-aware policies at an entry boundary. These roles often overlap in one product, but treating them as identical hides important security, availability and retry decisions.

## Why This Lesson Matters

A public API can have several services behind one hostname. A client may need to reach the catalogue, orders or payments without knowing internal hostnames or instance addresses. The platform must select a healthy backend, apply consistent request limits and protect internal topology.

If ingress is poorly designed, common failures include:

- a request reaches an unready instance;
- a non-idempotent write is retried after a timeout and creates duplicate side effects;
- the gateway becomes a central bottleneck or single failure domain;
- a backend hop is unencrypted even though the browser uses HTTPS;
- an attacker supplies a fake client IP in a forwarding header;
- business rules are copied into gateway configuration and drift from the owning service.

The correct design keeps cross-cutting transport policy at ingress while leaving domain decisions with the service that owns the data.

## Prerequisites

You should understand IP addresses, TCP/UDP at a basic level, HTTP request/response semantics, TLS, APIs and application services. A **listener** accepts incoming traffic on an address and port. An **upstream** is the destination service or pool to which a proxy forwards requests. A **reverse proxy** accepts requests on behalf of backend servers. A **health check** is a probe used to decide whether an instance can receive traffic. **TLS termination** is the point where an encrypted connection is decrypted for handling.

## Learning Objectives

By the end of this lesson, you should be able to:

- distinguish L4 connection distribution from L7 request routing;
- decide when an ingress component should terminate TLS or pass it through;
- explain reverse-proxy responsibilities and upstream selection;
- distinguish gateway-wide policy from business logic owned by services;
- design readiness checks, connection draining and bounded retries;
- explain the risks of spoofed forwarding headers;
- trace a request through edge TLS, gateway policy, backend TLS and service response.

## Layer 4 and Layer 7 Load Balancing

### Layer 4: transport and connection information

Layer 4 (L4) load balancing operates using transport and network information such as source/destination IP address, protocol and port. It can distribute TCP or UDP connections without needing to parse application-level paths or headers.

An L4 balancer is useful when the system needs connection distribution, high throughput or support for protocols beyond HTTP. It can preserve end-to-end TLS by passing encrypted traffic through to the backend, depending on the design. Because it does not inspect HTTP routes, it cannot normally choose an upstream because a request path begins with /orders or /catalog.

L4 balancing is not automatically faster in every deployment. Performance depends on implementation, traffic patterns, TLS placement, connection reuse and backend behavior.

### Layer 7: application-aware routing

Layer 7 (L7) load balancing understands the application protocol, commonly HTTP. It may route by hostname, path, header, cookie or other request attributes.

For example:

| Request | L7 rule | Upstream |
|---|---|---|
| GET /v1/catalog/items | Path begins with /v1/catalog | Catalogue pool |
| POST /v1/orders | Path begins with /v1/orders | Orders pool |
| POST /v1/payments | Path begins with /v1/payments | Payments pool |

L7 routing can also support HTTP-aware health checks, request-size limits, header normalization, TLS termination and selected authentication or security policies. This flexibility requires parsing requests and handling protocol-specific failure modes. It also means the proxy becomes part of the application trust boundary.

### Choosing the layer

| Requirement | L4 often fits when… | L7 often fits when… |
|---|---|---|
| Routing | Select by IP, port or connection | Select by host, path, header or cookie |
| Protocol | TCP, UDP or opaque encrypted stream | HTTP semantics and request metadata |
| TLS | End-to-end pass-through is required | Proxy must terminate TLS to inspect HTTP |
| Health | Connection/transport checks are sufficient | Application endpoint/readiness behavior matters |
| Policy | Network-level controls are enough | API-aware policy and routing are required |

A system may combine both: an L4 network balancer at the perimeter and an L7 reverse proxy inside the application ingress. The additional hop should have a clear purpose.

## Reverse Proxies and Upstream Pools

A proxy makes a request or connection on behalf of another party. A **forward proxy** represents clients reaching external services. A **reverse proxy** represents servers accepting traffic from clients.

A reverse proxy can:

- select a backend instance from an upstream pool;
- reuse backend connections;
- enforce request-size and timeout limits;
- terminate or re-encrypt TLS;
- add trace/correlation headers;
- standardize forwarding metadata;
- drain an instance during deployment;
- expose a controlled public hostname while hiding internal addresses.

An upstream pool may use round-robin, least-connections, weighted or other provider-specific algorithms. The right policy depends on request duration, connection behavior, instance capacity and health. A load balancer does not automatically know which backend has the lowest application queue or the least expensive request.

### Health, readiness and draining

A process can be alive but unable to serve useful work. **Liveness** asks whether the process should remain running. **Readiness** asks whether it should receive new user traffic. Startup checks can protect a slow-initializing application from being restarted or marked ready too early.

Readiness should reflect the service's ability to perform its intended role. It must not create a tight dependency loop where one optional downstream outage marks every service unready and causes a wider outage. Define which dependencies are critical and what degraded service means.

During deployment or scale-in, a proxy should stop sending new requests to an instance and allow in-flight work to finish within a bounded drain period. Long-lived connections, streaming requests and WebSockets require a deliberate drain/reconnect policy.

### Retries and timeouts

A proxy retry can help when a connection fails before the request is processed. It can also duplicate work if the backend completed a write but the response was lost.

For example, retrying a payment or order-creation POST without application-level idempotency can produce duplicate business operations. A gateway should not blindly retry every 5xx or timeout. Define:

- which methods/operations are safe to retry;
- whether the backend confirms that the request was not processed;
- the total deadline across retries;
- backoff and retry budget;
- the idempotency contract for externally visible writes.

A timeout does not prove that the backend failed before committing the operation.

## API Gateways: Cross-Cutting Policy, Not Domain Ownership

An API gateway is an API-aware entry point, often implemented using reverse-proxy technology. Typical responsibilities include:

- token or API-key validation at the edge;
- client/tenant quotas and rate limits;
- request-size and method restrictions;
- host/path routing;
- protocol translation when justified;
- request/response metadata and correlation;
- analytics and access logs;
- consistent rejection of malformed or abusive requests.

The gateway should not silently become the place where order eligibility, pricing, inventory reservation or payment state is decided. Those are business invariants and belong to services that own the domain data. Duplicating rules in the gateway creates two sources of truth and can make the system inconsistent during deploys.

A gateway can become a shared bottleneck or failure domain. Operate redundant instances, protect configuration rollout, monitor queueing and latency, and keep the gateway's synchronous dependencies small.

## TLS Termination and Forwarded Headers

### Two TLS legs are two trust boundaries

TLS protects data in transit and authenticates the server to the client. If the public proxy terminates TLS, the incoming connection is decrypted at that proxy. The proxy may then open a separate TLS connection to the backend.

    Client
      | HTTPS: client-to-edge TLS
      v
    L7 reverse proxy / API gateway
      | HTTPS or mTLS: edge-to-service TLS
      v
    Backend service

Public HTTPS does not prove that the internal hop is encrypted. Decide separately whether client-to-edge, edge-to-origin and service-to-service connections require TLS or mutual TLS. Protect private keys, automate certificate renewal and verify backend certificates.

TLS pass-through is an alternative when the proxy should not decrypt the application stream. It limits HTTP-aware routing and inspection at that hop, so another component may be needed for application routing.

### Forwarding headers are assertions, not proof

Proxies often add the standard Forwarded header or the widely used X-Forwarded-For family to communicate the original client address and scheme. A client can send arbitrary copies of these headers.

The trusted edge must remove or overwrite incoming forwarding headers and add its own metadata. The application should trust them only from known proxy hops and should parse the documented chain consistently. Otherwise an attacker may spoof client IP information, bypass IP-based limits or poison audit records.

## Worked Example — One Public Hostname, Three Services

An application exposes:

- GET /v1/catalog to the Catalogue service;
- POST /v1/orders to the Orders service;
- POST /v1/payments to the Payments service.

A defensible ingress path is:

1. The client resolves the public hostname and opens HTTPS to the edge.
2. The edge validates TLS and applies connection/request limits.
3. An API gateway validates the client's token and checks a coarse API quota.
4. The L7 proxy selects the upstream based on host and path.
5. The backend connection uses TLS where required by the trust model.
6. The service validates resource authorization and its own business invariants.
7. The response returns through the proxy with correlation metadata.

The gateway can reject a token or a rate-limited client. It cannot decide that an order has enough inventory unless it has authoritative, transactionally correct access to the inventory domain—which would be an inappropriate ownership boundary in this design.

### Failure analysis

| Failure | Likely symptom | Correct response |
|---|---|---|
| Readiness check is too shallow | Requests routed to app that cannot serve | Improve readiness definition and monitor dependency-specific health |
| One upstream pool is saturated | Rising latency and queueing | Apply bounded limits, scale safely or shed traffic |
| Proxy retries a POST | Duplicate order/payment risk | Require idempotency and limit retry conditions |
| Forwarding header is trusted from client | Spoofed source IP in logs/limits | Strip incoming header and trust configured proxy chain only |
| TLS ends at edge but internal hop is plaintext | Sensitive traffic exposed within network | Define and enforce encryption on each hop |
| Gateway configuration breaks all routes | Broad ingress outage | Validate config, stage rollout and preserve rollback path |

## Practical Activity — Design the Ingress Boundary

Draw a public ingress for catalogue, orders and payments. Include the client, public DNS, edge L4/L7 components, gateway policy, upstream pools and backend services.

For each hop, record:

| Hop | Protocol | TLS? | Decision owned here |
|---|---|---|---|
| Client to public edge | HTTPS | Yes | Public connection and certificate |
| Edge to gateway | HTTP or HTTPS, by design | State explicitly | Edge-to-gateway trust |
| Gateway to service | HTTPS/mTLS where required | State explicitly | Upstream routing and identity propagation |
| Service to database | Database protocol over protected channel/network | State explicitly | Domain data and business invariants |

**Acceptance criteria:** The diagram distinguishes L4 from L7; it identifies each TLS leg; it shows which component owns token/quota policy and which service owns business rules; it includes an unhealthy-upstream path; and it explains why a POST must not be blindly retried.

## Common Mistakes and Misconceptions

### Putting every business rule into the gateway

The gateway should enforce cross-cutting ingress policy. The service owning the business data should decide whether an order can be placed or a payment state can change.

### Treating every 5xx or timeout as safe to retry

A remote write may have committed even when the client did not receive the response. Use idempotency and operation-specific retry rules.

### Trusting client-supplied forwarding headers

The client can forge them. Only accept values asserted by a configured trusted proxy chain.

### Assuming browser-to-edge TLS proves end-to-end encryption

TLS termination creates a new trust boundary. Decide and enforce the security requirements for each subsequent hop.

### Using liveness as readiness

A live process may not be ready for customer traffic. Separate process health, startup and readiness.

## Knowledge Check With Answer Guidance

**When is L4 routing sufficient, and when does L7 add value?**

Answer guidance: L4 is useful for transport/connection distribution when host/path/header inspection is unnecessary. L7 adds application-aware routing, health checks and request policies. The extra parsing and proxy behavior must be justified.

**Why is an API gateway not the source of truth for order eligibility?**

Answer guidance: Order eligibility depends on authoritative business data and rules owned by the order/inventory domain. Duplicating them at ingress creates divergent policy and race conditions.

**What is the security effect of TLS termination at the edge?**

Answer guidance: The edge decrypts the client connection and creates a separate trust boundary. The design must state whether and how the next hop is encrypted and authenticated.

**Why can a proxy retry create duplicate effects?**

Answer guidance: A backend may commit a write and lose its response. The proxy sees a timeout but cannot assume the operation did not happen. Use stable idempotency identifiers and bounded, operation-specific retries.

**How should the application handle X-Forwarded-For?**

Answer guidance: Trust it only when received from configured proxy hops. The trusted edge should strip or replace client-supplied copies and add the value it observed.

## Assessment and Expected Learning Outcome

Submit an ingress diagram, routing table and short failure review. A successful submission selects L4/L7 for stated requirements, explains proxy and gateway responsibilities, labels TLS boundaries, protects forwarding metadata and keeps business invariants with their owning services.

Suggested scoring: protocol and routing correctness 25%; boundary/ownership clarity 25%; TLS and trusted metadata 25%; health, timeout and retry behavior 25%.

## Glossary

- **API gateway:** API-aware ingress component applying cross-cutting policies and routing.
- **Health check:** Probe used to assess an endpoint or instance.
- **L4:** Transport-layer handling, such as TCP/UDP connections.
- **L7:** Application-layer handling, such as HTTP requests and headers.
- **Listener:** Address/port/protocol combination that accepts traffic.
- **Readiness:** Whether an instance should receive new application traffic.
- **Reverse proxy:** Server-side intermediary that accepts requests and forwards them to backend services.
- **TLS termination:** Point where a TLS connection is decrypted.
- **Upstream:** Backend service or pool receiving forwarded traffic.
- **Connection draining:** Stopping new traffic to an instance while allowing in-flight work to finish.

## Further Reading and References

- RFC 7239, *Forwarded HTTP Extension*: https://www.rfc-editor.org/rfc/rfc7239
- RFC 8446, *The Transport Layer Security (TLS) Protocol Version 1.3*: https://www.rfc-editor.org/rfc/rfc8446
- NGINX, *Reverse Proxy*: https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/
- Envoy, *What is Envoy?*: https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy
- AWS, *Application Load Balancer Listener Rules*: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html
- OWASP, *HTTP Headers Cheat Sheet*: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html

Provider products differ in routing rules, health-check behavior and header handling. Verify the deployed product and configuration rather than assuming the same feature semantics everywhere.

## Topic-Specific Visual

![L4/L7 Load Balancers, Reverse Proxies and API Gateways: transport-layer distribution, HTTP-aware proxying and API gateway policy.](../assets/svg/02-l4-l7-load-balancers-reverse-proxies-and-api-gateways.svg)

**Figure 15.2:** The diagram compares four ingress roles. The Layer 4 balancer distributes network connections; the Layer 7 proxy can inspect HTTP routing information; the API gateway enforces API-level cross-cutting policy; the application service owns the business operation.

Read the options as a decision comparison rather than a mandatory four-hop chain. A real deployment may combine these responsibilities in fewer products, but it should still assign each responsibility deliberately.

## Status

- Manuscript: revised learner-facing lesson with protocol comparison, TLS trust boundaries, retry analysis, worked request path, ingress activity and figure walkthrough.
- Review: subject-matter and technical review still required.
- Publication: unpublished; website integration and live verification not performed.
