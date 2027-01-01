---
lesson_id: SYSTEM-DESIGN-CH10-L03
title: "Reverse Proxies, Gateways and Service Discovery"
chapter_id: SYSTEM-DESIGN-CH10
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Reverse Proxies, Gateways and Service Discovery

## Lesson Summary

External clients and internal services need stable ways to reach changing application instances. A reverse proxy receives traffic on behalf of backend services, an API gateway applies shared edge/API policies, and service discovery resolves logical service names to current destinations. Learn how these roles fit without turning the gateway into the place where every business rule lives.

## Why This Lesson Matters

A mobile app should not need to know which order-service instance is healthy today. It should call a stable public endpoint. The edge should handle transport and shared ingress concerns, while internal services find healthy peers as instances scale or move. Confusing DNS, reverse proxying, gateway policy and service discovery can create hidden routing dependencies and a single overloaded control point.

## Prerequisites

Review HTTP/TLS from Chapter 2 and API design and authentication from Chapter 5. Complete Lessons 10.1 and 10.2. A **proxy** forwards a request on behalf of another party. A **service endpoint** is the address and port at which a service can be reached.

## Learning Objectives

By the end of this lesson, you should be able to:

- explain reverse proxying and TLS termination/re-encryption;
- identify the common responsibilities and boundaries of an API gateway;
- distinguish a service registry from DNS and service discovery;
- trace a mobile request through an ingress gateway to an order-service instance;
- distinguish north-south traffic from east-west traffic and design an internal routing map.

## Reverse Proxy: A Server in Front of Servers

A **reverse proxy** accepts client connections and forwards requests to one or more backend servers. It hides backend addresses from external clients and can provide TLS handling, routing, load balancing, compression, connection management, request-size limits and access logging.

A forward proxy usually represents clients making outbound requests. A reverse proxy represents servers receiving inbound requests. Both are proxies, but their trust boundaries and routing purposes differ.

A reverse proxy can terminate TLS: the client establishes an encrypted session with the proxy, which decrypts the request and forwards it to a backend. The internal hop may use TLS again (**re-encryption**) or a protected private network with a separately justified trust model. TLS termination does not mean that traffic becomes magically safe after the proxy. Protect credentials and sensitive payloads inside the network, authenticate service-to-service calls where needed, and restrict backend access so callers cannot bypass edge policy.

TLS provides confidentiality, integrity and peer authentication when correctly configured. Certificate rotation, hostname verification, supported protocol versions, cipher choices and private-key protection are operational responsibilities. The edge must not accept arbitrary forwarded identity headers from untrusted clients; only a trusted proxy should set or sanitise them.

## API Gateway: Shared API Boundary

An **API gateway** is an application-aware entry point for a set of APIs. It often combines reverse-proxy behavior with policies such as:
- authentication token validation or delegation;
- rate limiting and quotas;
- request routing and protocol adaptation;
- request/response size limits and schema checks;
- API version routing;
- correlation IDs, access logging and metrics;
- carefully scoped CORS and security headers.

The exact feature set varies by product. A gateway is not automatically the identity provider, business workflow engine or data store. It may validate a token or forward identity claims, but business services should still enforce authorization for their own resources.

A useful rule is: put cross-cutting edge policy in the gateway; keep domain decisions with the service that owns the domain. The gateway may route a request to the order service. It should not normally decide whether a particular order is refundable based on a growing set of business rules. Otherwise it becomes a difficult-to-test central dependency.

A gateway can become a bottleneck or shared failure domain. Use redundant instances, bounded timeouts, safe configuration rollout and observability. Do not add multiple gateway hops without a clear responsibility boundary.

## Service Registry and Discovery

In a dynamic environment, service instances can be created, replaced, moved or removed. Hard-coding a private IP address in every caller makes deployment fragile.

A **service registry** records available service instances and metadata, such as address, port, zone, version and health status. **Service discovery** is the process by which a client or proxy finds an eligible destination.

Two common models:

- **Client-side discovery:** the caller obtains the list of eligible instances and selects one itself.
- **Server-side discovery:** the caller connects to a stable load-balancer or service address, and that component selects an instance.

A registry may be updated by orchestration, health checks or service agents. Discovery systems must handle stale registrations, health transitions and partial failure. A list that is a few seconds old may contain an instance that has already stopped. Callers still need timeouts, retries with limits and circuit-breaker behavior.

DNS is one possible discovery mechanism, but it is not identical to every service registry. DNS resolves names to records under caching and TTL rules; it may not expose rich per-instance health and metadata, and a client may continue using a cached answer. Container platforms may provide stable service names and maintain backend endpoint sets separately. For example, Kubernetes Services supply a stable network abstraction while EndpointSlices track backend endpoints. Know which component performs selection in your architecture.

## North-South and East-West Traffic

**North-south traffic** enters or leaves a system boundary, such as a mobile app calling a public API. It commonly passes through a public edge, firewall/WAF, TLS endpoint, load balancer or gateway.

**East-west traffic** moves between internal services, such as the order service calling inventory, payment or notification services. It may use a service mesh, internal proxy, service DNS or client-side discovery.

The boundary is contextual. A request from a service in one cluster to a service in another cluster may be east-west from the product architecture's perspective, even though it crosses a network perimeter. Label the trust and routing boundary on the diagram rather than relying on compass directions alone.

Internal traffic still needs authentication, authorization, encryption appropriate to the threat model, timeouts, observability and network policy. “It is inside the VPC” is not a complete security design.

## Worked Example: Mobile App to Order Service

Assume the mobile application calls `https://api.example.com/orders`.

1. DNS resolves `api.example.com` to the public edge address.
2. The client establishes TLS with the edge using a valid certificate and hostname.
3. The reverse proxy/API gateway enforces request-size limits and validates the public API token.
4. The gateway applies a per-client quota and routes the order path to the order-service logical name.
5. The internal discovery/load-balancing component resolves that name to healthy order-service instances.
6. The order service authenticates the service identity, authorises the user's order action and executes domain logic.
7. The order service calls inventory and payment using internal service identities and bounded timeouts.
8. The response returns through the gateway, which applies edge response policy and forwards it to the client.

The gateway handles shared ingress controls. The order service owns order rules. Inventory owns stock reservation rules. Discovery maps logical names to live endpoints. These responsibilities are related but not interchangeable.

## External and Internal Traffic Map

![Reverse Proxies, Gateways and Service Discovery: External north-south traffic terminates at a reverse proxy/API gateway; internal east-west calls use service discovery to reach healthy service instances.](../assets/svg/03-reverse-proxies-gateways-and-service-discovery.svg)

**Figure 10.3:** The public API boundary and internal service-routing boundary are shown separately. The same gateway does not need to own every internal hop.

## Practical Activity: Draw an External and Internal Traffic Map

Design ingress for a mobile ordering application with order, inventory, payment and notification services. Draw the DNS name, public edge, TLS termination point, gateway policies, internal service names, registry/discovery mechanism and actual instance pools.

Mark which component owns authentication, authorization, rate limits, order rules, inventory rules and service health. Include a failure in which the registry contains a stale payment-service endpoint and explain timeout, retry and fallback behavior.

**Expected artefact:** A north-south/east-west architecture map and a responsibility matrix.

## Common Mistakes and Misconceptions

- **Put business workflow in the gateway.** Centralising domain rules creates a coupled edge service and makes ownership unclear. Route and enforce cross-cutting policy at the gateway; keep business invariants in their domain services.
- **Confuse DNS and service discovery.** DNS maps names to records; a discovery system may add health, metadata and endpoint selection. Explain the actual mechanism and caching delay.
- **Assume TLS ends the security problem.** A decrypted request still needs protection and identity controls on internal hops. Restrict direct backend access and validate trusted proxy headers.
- **Trust any forwarded identity header.** A client can forge such headers unless the edge removes untrusted copies and writes verified values.
- **Assume service registry data is always current.** Endpoints can fail between discovery and connection. Use timeouts, bounded retries and endpoint health handling.

## Knowledge Check With Answer Guidance

1. **What belongs in an API gateway?** Shared edge responsibilities such as authentication integration, quotas, request validation, routing and observability. Domain decisions remain with owning services.
2. **What is east-west traffic?** Calls between services within the system boundary, such as order-to-inventory or order-to-payment.
3. **How is a reverse proxy different from a forward proxy?** A reverse proxy represents backend services receiving inbound traffic; a forward proxy represents clients making outbound requests.
4. **Why isn't DNS identical to service discovery?** DNS resolves names to records, whereas a discovery system can also maintain instance health and metadata and drive endpoint selection. DNS caching may leave clients with stale addresses.
5. **What is TLS re-encryption?** The edge decrypts the client connection and establishes a separate encrypted connection to the backend, providing protection on both network segments.

## Assessment and Expected Learning Outcome

Submit the architecture map and responsibility matrix. Explain the public trust boundary, TLS handling, internal endpoint discovery, gateway policy and service ownership. A strong design shows how a stale endpoint fails safely and how internal calls remain authenticated and observable.

## Glossary

- **Reverse proxy:** A server that receives requests on behalf of backend servers and forwards them.
- **TLS termination:** Ending a TLS session at a proxy or gateway.
- **TLS re-encryption:** Establishing a new TLS session from the proxy to the backend.
- **API gateway:** An application-aware API entry point for shared routing and edge policies.
- **Service registry:** A record of service instances and their metadata.
- **Service discovery:** Finding eligible service endpoints at request time or through maintained routing data.
- **North-south traffic:** Traffic crossing the system boundary.
- **East-west traffic:** Traffic between internal services.
- **Service mesh:** Infrastructure that manages service-to-service communication policies and telemetry, often through proxies.

## Further Reading

- [RFC 9846: The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc9846) — current TLS 1.3 specification.
- [Kubernetes: Services](https://kubernetes.io/docs/concepts/services-networking/service/) — stable service endpoints for changing Pods.
- [Kubernetes: DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) — DNS naming and resolution inside a cluster.
- [Kubernetes: EndpointSlices](https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/) — backend endpoint tracking.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
