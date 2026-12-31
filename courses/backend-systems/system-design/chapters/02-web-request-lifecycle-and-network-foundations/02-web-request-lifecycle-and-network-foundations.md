---
chapter_id: SYSTEM-DESIGN-CH02
chapter_number: 2
title: "The Web Request Lifecycle and Network Foundations"
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Beginner"
estimated_minutes: 210
order: 2
---

# Chapter 2 — The Web Request Lifecycle and Network Foundations

## Chapter Overview

Follow requests from browser through DNS, transport, TLS, HTTP, proxies and backend processing. Locate latency and failure boundaries.

## Why This Chapter Matters

Network behavior is hidden in many diagrams, yet real latency and partial failure occur between components.

## Course Connection and Prerequisites

Builds on Chapter 1. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Trace a request from URL to response.
- Explain DNS, IP, ports, TCP, TLS and HTTP roles.
- Locate connection and request latency contributors.
- Read HTTP exchanges and diagnose network failures.

## Lesson Index and Concept Coverage

### Lesson 1 — The End-to-End Request Lifecycle

Trace how a browser reaches a backend and receives a response, including DNS, secure connection, routing and processing.

**Concepts:** URL parsing and DNS lookup; connection setup and TLS; edge routing and reverse proxy; application processing and response.

**Worked example:** Trace a product-detail request and mark which stages may use caches.

**Practical activity:** Create a login-request sequence diagram with four possible failure points.

**Misconceptions to address:** Assume DNS points to a permanent machine.; Forget the response path.

### Lesson 2 — DNS, Addressing, Ports and Transport

Explain how names become network destinations and transport connections reach the right service.

**Concepts:** DNS records and recursive resolution; IP addressing and routing; ports and sockets; TCP handshake, retransmission and timeout.

**Worked example:** Diagnose a service reachable by IP but not hostname, then a reachable host with a closed port.

**Practical activity:** Draw DNS-to-TCP path for an API endpoint and label each stage.

**Misconceptions to address:** Confuse DNS with app routing.; Treat open TCP as application health.

### Lesson 3 — HTTP, HTTPS and the Request/Response Contract

Teach methods, resources, headers, bodies and status codes, then explain TLS protection.

**Concepts:** methods, paths and query strings; headers and message bodies; status-code families and errors; TLS certificates and encrypted transport.

**Worked example:** Compare GET /products/42 with POST /orders and interpret expected responses.

**Practical activity:** Write HTTP examples for create, read and invalid-input operations.

**Misconceptions to address:** Use success codes for every outcome.; Assume HTTPS authorises a user.

### Lesson 4 — Latency, Connections and Network Failure

Connect network behavior to perceived latency and teach connection reuse and safe timeout/retry policies.

**Concepts:** DNS and connection setup; round-trip time and bandwidth; keep-alive and pooling; timeouts, resets and packet loss.

**Worked example:** Estimate the cost of three serial downstream calls on a user-facing request.

**Practical activity:** Create a latency budget for a profile page and assign a limit to each hop.

**Misconceptions to address:** Set unlimited timeouts.; Retry every error immediately.

## Practical Project

Annotate browser request path from DNS to application server and mark failure boundaries.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| The End-to-End Request Lifecycle | 1 | [01-the-end-to-end-request-lifecycle.svg](./assets/svg/01-the-end-to-end-request-lifecycle.svg) | A sequence from browser and DNS through secure connection and application to response. |
| DNS, Addressing, Ports and Transport | 2 | [02-dns-addressing-ports-and-transport.svg](./assets/svg/02-dns-addressing-ports-and-transport.svg) | A domain name becomes an IP-and-port endpoint and established TCP connection. |
| HTTP, HTTPS and the Request/Response Contract | 3 | [03-http-https-and-the-request-response-contract.svg](./assets/svg/03-http-https-and-the-request-response-contract.svg) | HTTP message semantics compared with TLS transport protection. |
| Latency, Connections and Network Failure | 4 | [04-latency-connections-and-network-failure.svg](./assets/svg/04-latency-connections-and-network-failure.svg) | A request timeline decomposes lookup, connection, transfer and processing time. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
