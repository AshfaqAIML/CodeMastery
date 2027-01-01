---
lesson_id: SYSTEM-DESIGN-CH02-L01
title: "The End-to-End Request Lifecycle"
chapter_id: SYSTEM-DESIGN-CH02
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 55
order: 1
tags: "system-design,architecture,backend,networking,http,dns"
---

# The End-to-End Request Lifecycle

## Introduction: one click, many systems

A person opens an online shop, selects a product and sees its details. The screen makes the operation look like one action. Behind it, the browser, local operating system, DNS infrastructure, network, security protocols, edge services, application code, caches and databases may all participate.

System design requires you to see this complete path. A backend is not simply a program waiting for a request. It is one part of a larger chain in which each participant has a responsibility, a delay and a possible failure.

This lesson follows one request from a URL to a rendered page and then follows the response back. The goal is not to memorise every network packet. The goal is to build a reliable mental model for deciding where work happens and where to investigate when something goes wrong.

## Why this matters

Consider these support reports:

- The website works when accessed by an IP address but not by its domain name.
- A user can open the home page but cannot sign in.
- The browser shows a certificate warning.
- A page loads its HTML but the product image never appears.
- The API returns a successful response, yet the page is slow.
- A request reaches the server, but the browser reports a timeout.

These symptoms can originate at different layers. A database investigation will not fix a DNS problem. Changing a certificate will not repair a slow database query. A useful diagnosis starts by locating the stage that failed.

## Prerequisites and vocabulary

You should understand the Chapter 1 terms client, server, component, interface, request, response and system boundary. A **browser** is a client application. A **backend** is the server-side software that applies business rules and accesses trusted data. A **network request** is a message sent from one endpoint to another.

A **protocol** is an agreed set of rules for communication. DNS, TCP, TLS and HTTP are different protocols with different jobs. They are not interchangeable names for “the internet”.

## Learning objectives

By the end of this lesson, you should be able to:

1. Parse the important parts of a URL and explain why DNS may be consulted.
2. Trace connection establishment and explain where TLS protects communication.
3. Explain the roles of an edge service, load balancer and reverse proxy.
4. Trace application processing, downstream work and the response path.
5. Identify at least four failure boundaries and explain how caching changes the path.

## The request path at a glance

The following diagram is a conceptual sequence, not a promise that every website uses exactly these components. A small application may connect directly to one server. A large service may have a content delivery network, web application firewall, load balancer, several proxy layers, application services and multiple data stores.

![A browser request travels through URL parsing, DNS, a secure connection, edge routing, application processing and a response path.](../assets/svg/01-the-end-to-end-request-lifecycle.svg)

**Figure 2.1:** A request path from the client to the application and back. The response does not magically appear: it travels through the established communication path, subject to connection and infrastructure behavior.

## Follow a request one stage at a time

### Parse the URL

A URL tells the client how to locate and request a resource. Consider:

~~~text
https://shop.example.test/products/42?currency=INR#reviews
~~~

| Part | Example | Purpose |
|---|---|---|
| Scheme | https | Selects the secure web scheme |
| Host | shop.example.test | Identifies the destination name |
| Port | not written | Uses the scheme's default port, 443 for HTTPS |
| Path | /products/42 | Identifies the requested route or resource |
| Query | currency=INR | Supplies additional request parameters |
| Fragment | reviews | Identifies a part of the returned representation for the client |

The fragment is normally processed by the browser and is not sent as part of the HTTP request target. The server therefore receives a target such as /products/42?currency=INR, not the fragment #reviews. The generic URI structure is defined in RFC 3986.

A URL is not an IP address. It contains a host name that may need to be resolved, and a URL path is not necessarily a physical file on disk. An application router may interpret the path and call code.

### Resolve the host name

The browser needs a network destination. It may already have a usable address in a browser, operating-system or resolver cache. Otherwise, the device's stub resolver asks a recursive DNS resolver to look up the requested name.

DNS can return one or more records, such as an IPv4 A record or IPv6 AAAA record. The result may point to a content delivery network or edge service rather than to the machine that runs the application. The address is not a permanent identity for one physical server.

DNS caching has a deliberate trade-off. Caching reduces repeated lookup work and resolver traffic, but a cached record can remain in use until its time-to-live (TTL) expires. A change to DNS therefore does not imply that every client immediately starts using the new destination.

### Establish a connection and protect it

The browser chooses a supported HTTP version and transport. HTTP/1.1 and HTTP/2 commonly operate over TCP. HTTP/3 operates over QUIC, which uses UDP as its underlying datagram transport. Do not draw every modern web request as TCP without checking the protocol version.

For a TCP connection, the peers first establish transport state with the TCP three-way handshake. For HTTPS, TLS establishes cryptographic protection and authenticates the server's presented identity through certificate validation. TLS 1.3 negotiates cryptographic parameters and keys before protected application traffic is exchanged.

Connection setup can be reused. A browser may already have an open connection to the same origin, or it may resume a secure session. In that case, the request may skip some of the work that a completely new connection would require.

TLS does not decide whether the person is allowed to view a product or place an order. TLS protects the communication channel and helps the client authenticate the server. Application authentication and authorization are separate checks.

### Reach the edge and route to a service

Many production systems expose an edge endpoint rather than individual application machines. The edge may include a content delivery network (CDN), web application firewall, reverse proxy or load balancer.

A **reverse proxy** receives traffic for backend services and forwards it to an appropriate upstream service. It may terminate TLS, enforce request limits, compress responses, apply routing rules or cache eligible responses. A **load balancer** distributes traffic among several healthy targets according to its configured algorithm and health information.

For example, a request to /products/42 may be routed to a product API, while /account may be routed to an account service. The domain name identifies a destination at the network level; application routing uses information such as the host, path, method and configured rules to select a handler.

Proxy headers such as Forwarded or X-Forwarded-For can carry information about the original request. An application should trust these values only when they are supplied by known, correctly configured proxy infrastructure. A client can otherwise forge ordinary HTTP headers.

### Process the request in the application

The application receives a request and performs work. A typical product-detail handler may:

1. Parse the route and query parameters.
2. Validate the input.
3. Identify the user when the endpoint requires an authenticated session.
4. Check whether the user is allowed to access the requested information.
5. Look for an eligible cached product representation.
6. Read from a database or call another service on a cache miss.
7. Build a response and record useful telemetry.

Validation answers “Is this input shaped correctly?” Authentication answers “Who is making this request?” Authorization answers “May this identity perform this action?” These checks solve different problems and should not be collapsed into a vague “security check”.

The application may itself be split across services. Each network call introduces another dependency, another possible timeout and another place where a partial failure can occur.

### Return the response

The server constructs an HTTP response with a status code, headers and, where appropriate, a body. The response moves back through the edge and network connection to the client. A CDN or reverse proxy may cache the response only when its caching rules say that doing so is safe.

The browser then interprets the response. It may parse HTML, run scripts, apply styles and request additional resources such as images, fonts and API data. A page can therefore involve many HTTP requests rather than one. The first HTML response is not necessarily the end of page loading.

## Where caching can change the journey

Caching stores a reusable result so that future work can be avoided or reduced. It can occur in several places:

| Layer | Example | What it can avoid | Important caution |
|---|---|---|---|
| Browser or service worker | Previously downloaded asset | A network request | Stale or user-specific data must be controlled |
| DNS resolver | Cached address record | A repeated DNS lookup | Old records can remain until TTL expiry |
| CDN or reverse proxy | Public product image or page | A request to the origin | Personalised responses must not leak across users |
| Application cache | Product summary | Repeated application or database work | Invalidation and freshness need a policy |
| Database buffer cache | Frequently read pages | Some physical disk reads | It does not replace query design or indexing |

A cache hit can bypass later stages, but only if the cache is allowed to serve that content. A public product image is a good cache candidate. A private account statement normally requires much more careful access and cache-control design.

Caching is not automatically correct. The design question is: **Who may reuse this result, for how long, and what happens when the underlying data changes?**

## Worked example: trace a product-detail request

Assume a shopper opens:

~~~text
https://shop.example.test/products/42?currency=INR
~~~

Assume the browser has no reusable connection, DNS is not cached, the CDN has no fresh copy of this product response, and the product API requires no sign-in to show the public product description. These assumptions make the cold path visible; a real request may skip stages.

| Step | Participant | Work | Possible shortcut or failure |
|---|---|---|---|
| 1 | Browser | Parses scheme, host, path and query | A service worker or browser cache may answer |
| 2 | DNS resolver | Finds an address for the host | A cached A/AAAA answer may be reused |
| 3 | Client and edge | Establishes transport and TLS protection | A warm connection may already exist |
| 4 | CDN / reverse proxy | Applies edge rules and routes the request | A safe cache hit may answer here |
| 5 | Product API | Validates request and selects handler | Routing or validation can fail |
| 6 | Product API / cache | Checks product cache | Cache miss requires more work |
| 7 | Database | Reads product 42 | Database timeout or missing row |
| 8 | API and edge | Build and return response | Proxy or connection may fail on the return path |
| 9 | Browser | Parses response and renders product | Additional image and script requests may still be pending |

The request might receive a 200 response with product details, a 404 if product 42 does not exist, or a 503 if a required service is temporarily unavailable. The status code should describe the outcome rather than conceal it.

A useful design review asks whether each cache is allowed to store the response, whether user-specific data is excluded from shared caches, and whether an origin failure should produce a controlled error rather than an indefinite wait.

## Failure boundaries: diagnose by stage

| Observation | First area to investigate | What the observation does not prove |
|---|---|---|
| Host name cannot be resolved | Local resolver, DNS records, recursive resolver | It does not prove the application is down |
| Address resolves but connection cannot be opened | Routing, firewall, listener, security group, port | It does not prove application code is faulty |
| Secure connection fails before HTTP | Certificate, TLS configuration, protocol compatibility, clock | It does not prove user credentials are invalid |
| Edge returns an error | Edge policy, routing, upstream health, rate limits | It does not prove the database failed |
| Application returns 4xx | Request, identity, permissions, resource state | It is not automatically a server outage |
| Application returns 5xx | Application and downstream dependency telemetry | It does not identify which dependency failed |
| Browser gets a response but page looks incomplete | Browser console, additional requests, rendering | The first API response may have succeeded |

A timeout is evidence that an expected event did not complete within a configured period. It is not a universal diagnosis. The request may have been delayed, dropped, processed while its response was lost, or blocked at a layer that the client cannot directly see.

A practical investigation follows the path from the earliest observable stage. Check name resolution, then connectivity, then TLS, then the HTTP response and server-side traces. Avoid changing several layers at once because doing so makes the result difficult to interpret.

## Practical activity: draw a login request

Create a sequence diagram with these participants: Browser, DNS Resolver, Edge/Reverse Proxy, Authentication API, User Database and Browser Response.

Show the following stages:

1. Browser requests the authentication API host name.
2. Resolver returns an address, or the browser reuses a cached answer.
3. Browser establishes a secure connection.
4. Browser sends a login request.
5. Edge routes the request to the authentication API.
6. API validates the submitted data and checks the stored account record.
7. API returns a success or failure response through the edge.
8. Browser updates the interface.

Mark at least four failure points. Include one DNS failure, one TLS or connection failure, one invalid-credentials outcome and one database timeout. Distinguish an ordinary HTTP error response from a failure to establish the HTTP exchange.

**Expected artefact:** A labelled sequence diagram plus a short explanation of what the user would observe at each failure point.

## Common misconceptions

**“DNS points to the permanent machine.”** DNS records map names to values that may change. A returned address might identify a CDN edge, load balancer or anycast service. Use DNS as a naming and discovery mechanism, not as a permanent machine identity.

**“The request path ends when the server receives the request.”** A complete user operation includes application work and the response path. The response can be lost, delayed or rejected after the server has already completed a side effect.

**“HTTPS means the user is authorised.”** TLS protects a communication channel and authenticates the server endpoint. Application permissions still need to be checked for each protected operation.

**“A 200 response means the whole page is ready.”** The browser may still need images, scripts, stylesheets or other API responses, and may still be rendering.

**“Every request must perform DNS and a full handshake.”** Caches, connection reuse and session resumption can remove some setup work. A latency investigation must establish whether the connection was cold or warm.

## Knowledge check with answer guidance

1. **What happens before HTTP reaches the application?**  
   The client parses the URL, obtains or reuses a destination address, establishes or reuses a suitable transport connection and, for HTTPS, establishes the required TLS protection. An edge or proxy may receive the request before the application.

2. **Where can TLS terminate?**  
   It can terminate at the application server or at an edge component such as a CDN, load balancer or reverse proxy. If the proxy forwards traffic to the origin, the designer must decide whether that second connection is also protected.

3. **Why can a public product response be cached while an account response needs stricter rules?**  
   Public product information may be identical for many users. Account data is private and user-specific; a shared cache must not return one person's response to another person.

4. **A domain resolves correctly, but the browser cannot connect to port 443. Is the database the first suspect?**  
   No. First investigate routing, firewall or security-group rules, the listener and the edge endpoint. The database may not have been contacted.

5. **Can the server complete an order and still leave the browser showing a timeout?**  
   Yes. The server might commit the order and the response might be lost. This is why clients and APIs need a safe strategy for uncertain outcomes, covered later in the course.

## Expected competency

You can explain the roles of URL parsing, DNS, transport, TLS, edge routing, reverse proxies, application processing and response handling. You can draw both request and response paths, mark failure boundaries and state where caching may shorten the path without weakening privacy or correctness.

## Glossary

| Term | Meaning |
|---|---|
| URL | A locator that identifies a resource and the scheme and destination used to access it |
| DNS | The distributed naming system used to look up records for domain names |
| Resolver | Software or a service that obtains DNS answers for a client |
| TLS | A protocol that protects communication with encryption and integrity checks and can authenticate the peer |
| CDN | A distributed edge network that serves content closer to users and can apply routing or caching |
| Reverse proxy | A server that receives client requests and forwards them to backend services |
| Load balancer | A component that distributes requests or connections across configured targets |
| Cache hit | A reusable result is found in a cache |
| Cache miss | The requested result is not available in the cache and more work is needed |
| Authentication | Establishing which identity is making a request |
| Authorization | Deciding whether an identity may perform an operation |

## Further reading

- [RFC 3986 — Uniform Resource Identifier (URI): Generic Syntax](https://www.rfc-editor.org/rfc/rfc3986.html)
- [RFC 1034 — Domain Names: Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034.html)
- [RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)
- [MDN — Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

## Lesson status

This learner-facing manuscript is an in-progress draft. It is unpublished and requires technical review, link and diagram validation, repository checks and course-preview integration before it can be marked complete.
