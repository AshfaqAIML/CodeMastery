---
lesson_id: SYSTEM-DESIGN-CH05-L04
title: "API Styles, Webhooks and Traffic Protection"
chapter_id: SYSTEM-DESIGN-CH05
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,api,webhooks,rate-limiting"
---

# API Styles, Webhooks and Traffic Protection

## Lesson Summary

Not every interaction is best represented by the same API style. This lesson compares REST, RPC, GraphQL and gRPC, then examines real-time delivery, webhooks, quotas and rate-limit algorithms. The goal is to choose an interface based on the communication problem rather than fashion.

## Why This Lesson Matters

A product may expose a public REST API, use gRPC between internal services, offer GraphQL to a flexible user interface and send webhooks to partners. Each choice affects coupling, latency, observability, security and operational cost. Traffic protection is equally important: an otherwise well-designed endpoint can become unavailable when one caller sends too many requests.

## Prerequisites

- Chapter 2: HTTP, connections and request lifecycle.
- Chapter 3: user workflows and non-functional requirements.
- Lessons 5.1–5.3: resources, HTTP semantics, errors and contract evolution.

## Learning Objectives

By the end, you should be able to:
- compare REST, RPC, GraphQL and gRPC by interaction shape;
- choose between polling, Server-Sent Events, WebSockets and webhooks;
- design a signed webhook with delivery identifiers and deduplication;
- explain fixed-window, sliding-window and token-bucket rate limits;
- specify quotas, retry guidance and fair usage dimensions.

## API Styles Are Different Trade-Offs

**REST** organizes interactions around resources and standard HTTP semantics. It is broadly interoperable, easy to inspect and works well for public CRUD-like APIs. It can require multiple requests for a complex screen, and resource boundaries may not map neatly to every action.

**RPC (Remote Procedure Call)** exposes operations such as `ApproveOrder` or `RecalculateInvoice`. It is direct for command-oriented workflows and can make business actions explicit. It can become a collection of loosely consistent verbs if naming and error conventions are not governed.

**GraphQL** lets a client request a shaped graph of fields through a schema and query language. It can reduce over-fetching and under-fetching for clients with varied data needs. It introduces query complexity, authorization at field/resolver boundaries, caching considerations and the risk of expensive nested queries. Complexity limits, depth limits, timeouts and persisted queries may be appropriate.

**gRPC** uses Protocol Buffers and generated service interfaces, commonly over HTTP/2. It offers compact typed messages and efficient service-to-service communication. Browser and external-client compatibility, debugging tools and operational requirements may need additional consideration. gRPC is not automatically faster in every workload; measure the actual payload, connection behavior and processing cost.

These styles are not mutually exclusive across an entire architecture. Choose one per boundary and document why.

## Polling, SSE, WebSockets and Webhooks

A client that repeatedly asks `GET /orders/ord_91` is polling. Polling is simple and often sufficient when updates are infrequent, but it creates repeated requests even when nothing changed. Use an interval that matches freshness needs, add backoff when failures occur, and avoid synchronized clients that all poll at the same instant.

**Server-Sent Events (SSE)** provide a one-way stream from server to client over HTTP. They suit feeds and status updates when the client mainly receives events. Reconnection and event identifiers can support resumption, but the application must define retention and replay behavior.

**WebSockets** provide a persistent, bidirectional connection. They suit interactive collaboration, games or applications where both sides send frequent messages. They require connection lifecycle management, heartbeats, authorization refresh, backpressure and horizontal scaling considerations.

**Webhooks** are server-to-server callbacks. A provider sends an HTTP request to a consumer's registered endpoint when an event occurs, such as `order.shipped`. Webhooks are useful when the receiver needs notification without continuously polling. Delivery is usually at-least-once in practical designs: the same event may be delivered more than once, and delivery can be delayed or fail.

## Designing a Reliable Webhook Contract

A webhook event should include:
- a stable event ID;
- event type and schema version;
- creation time;
- resource reference or carefully selected event data;
- a signature and timestamp for authenticity and replay-window checks.

Example payload:

```json
{
  "id": "evt_5a91",
  "type": "order.shipped",
  "createdAt": "2027-01-01T03:10:00Z",
  "data": {
    "orderId": "ord_91",
    "shipmentId": "shp_12"
  }
}
```

The sender signs a canonical representation of the request body using a shared secret or another agreed cryptographic scheme. The receiver recomputes the signature and compares it using a constant-time comparison. Include a signed timestamp and reject requests outside a defined tolerance to reduce replay risk. Secret rotation should support a transition period with current and next secrets.

The receiver should:
1. verify the signature before trusting the payload;
2. validate the event schema and supported version;
3. record the event ID in durable storage under a uniqueness constraint;
4. acknowledge promptly after durable acceptance;
5. process expensive work asynchronously;
6. ignore an event ID already processed;
7. expose operational status for failed processing and dead-letter handling.

Do not assume one delivery. A timeout may occur after the receiver has processed the event but before the sender sees the acknowledgement. Deduplicate using the stable event ID. If ordering matters, include a sequence or resource version and define how out-of-order events are handled. A webhook is a notification, not proof that every downstream side effect has completed.

## Traffic Protection: Rate Limits and Quotas

A **rate limit** constrains request frequency over a time interval. A **quota** constrains total usage over a larger period or a billable allocation. Limits can be applied by user, API key, tenant, endpoint, IP, organization or a combination. IP-only limits can unfairly group many legitimate users behind a shared NAT and can be bypassed by distributed clients. Identity-aware limits are usually more meaningful when authentication exists.

Common algorithms:

- **Fixed window:** count requests in fixed time buckets. It is simple, but a caller may send a burst near the end of one window and another burst immediately after the next begins.
- **Sliding log:** store timestamps and count events in a rolling interval. It is accurate but can require more storage and processing.
- **Sliding-window counter:** approximate a rolling interval using adjacent bucket counts. It balances accuracy and cost.
- **Token bucket:** tokens refill at a configured rate up to a maximum capacity. Each request consumes a token. It allows controlled bursts while enforcing a long-term average.

Example: a token bucket capacity of 20 tokens refills at 2 tokens per second. A client with a full bucket can send a burst of 20 requests. After that, it can sustain about 2 requests per second as tokens refill. This example is a policy illustration, not a universal recommended limit.

A rate-limited response commonly uses HTTP 429 and may include `Retry-After` and documented rate-limit metadata. Clients should use exponential backoff with jitter where appropriate, respect server guidance and avoid retrying non-idempotent operations without their idempotency contract.

Protect expensive operations separately. A search query with deep filters may cost more than a cached read. Limits should account for cost, fairness and business tier rather than treating every request as equal. Also protect concurrency, payload size, connection counts and expensive query complexity.

## Worked Example: Order Status Updates

Suppose a merchant dashboard must show an order's shipment status. If updates occur every few minutes and slight delay is acceptable, polling may be simplest. If many dashboard users need live one-way updates, SSE may be a better fit. If the dashboard and server both exchange frequent interactive messages, WebSockets may be justified. If a third-party logistics partner needs notification when an order ships, a signed webhook is the natural server-to-server boundary.

Do not choose WebSockets just because "real time" sounds important. Compare freshness target, event frequency, number of concurrent connections, client directionality, network constraints and operational capability.

## Practical Activity

Design a partner API that sends order-status webhooks. Specify event schema, event ID, signature inputs, timestamp tolerance, retry schedule, duplicate handling, ordering behavior and acknowledgement rule. Add tenant-aware rate limits for partner API calls and explain what happens at the limit.

**Expected artefact:** a sequence diagram or event flow, webhook contract and quota table.

## Common Mistakes and Misconceptions

- **Assuming webhooks deliver once:** retries and acknowledgement loss can duplicate delivery. Deduplicate by stable event ID.
- **Trusting webhook JSON without signature verification:** anyone may be able to forge a callback. Authenticate the sender and validate replay windows.
- **Using IP as the only rate-limit key:** shared networks can punish unrelated users. Combine identity, tenant and resource-cost dimensions.
- **Choosing the most complex API style by default:** complexity becomes an operational burden. Start with the simplest style that meets measured needs.
- **Acknowledging before durable acceptance:** a crash can lose an event after a successful acknowledgement. Persist before acknowledging.
- **Retrying every 429 immediately:** this creates a retry storm. Respect Retry-After and use backoff with jitter.

## Knowledge Check

1. When is SSE a better fit than WebSockets?
2. Why should webhook receivers deduplicate event IDs?
3. What weakness does a fixed-window limiter have at a bucket boundary?
4. Why is IP-only rate limiting often unfair?
5. What should a webhook receiver do before acknowledging a delivery?

**Answer guidance:** SSE is suitable for primarily one-way server-to-client updates. Event IDs handle duplicate delivery. Fixed windows permit boundary bursts. Shared IP addresses can represent many unrelated users. The receiver should verify authenticity, validate and durably record the event before acknowledging.

## Assessment and Expected Learning Outcome

You should be able to justify an API style for a given workload, distinguish live connection patterns from webhook callbacks, specify a verifiable webhook contract and select a rate-limit policy that balances fairness, burst tolerance and operational cost.

## Glossary

- **REST:** An architectural style using resource representations and uniform interface constraints.
- **RPC:** A style that exposes remote operations or procedures.
- **GraphQL:** A query language and runtime for requesting data through a typed schema.
- **gRPC:** A remote procedure framework commonly using Protocol Buffers and HTTP/2.
- **SSE:** A one-way server-to-client event stream over HTTP.
- **WebSocket:** A persistent bidirectional communication protocol.
- **Webhook:** An HTTP callback sent when an event occurs.
- **At-least-once delivery:** Delivery may be repeated, so consumers must handle duplicates.
- **Token bucket:** A rate-limiting algorithm that refills tokens at a configured rate.
- **Quota:** A usage allowance over a defined period or billing unit.

## Further Reading

- Google Cloud API Design Guide: https://cloud.google.com/apis/design
- RFC 9110 — HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html
- Google API Versioning guidance: https://google.aip.dev/185

## Topic-Specific Visual

![API Styles, Webhooks and Traffic Protection: interaction patterns connect clients and services while signed events and rate controls protect partner boundaries.](../assets/svg/04-api-styles-webhooks-and-traffic-protection.svg)

**Figure 5.4:** Choose an interaction style by direction, latency and client needs; protect every public boundary.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
