---
chapter_id: SYSTEM-DESIGN-CH02
chapter_number: 2
title: "The Web Request Lifecycle and Network Foundations"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 210
order: 2
---

# Chapter 2 — The Web Request Lifecycle and Network Foundations

## Chapter Overview

Follow requests from browser through DNS, transport, TLS, HTTP, proxies and backend processing. Locate latency and failure boundaries.

## Why This Chapter Matters

Network behavior is hidden in many diagrams, yet real latency and partial failure occur between components. A backend cannot be designed or diagnosed well if the network path is treated as an invisible pipe.

## Course Connection and Prerequisites

Builds on Chapter 1. Learners should know the terms client, server, system boundary, component, interface, request and response. Specialist terms are introduced in the relevant lesson.

## Learning Objectives

- Trace a request from URL to response.
- Explain DNS, IP, ports, TCP, TLS, HTTP and the role of QUIC in HTTP/3.
- Locate connection and request latency contributors.
- Read HTTP exchanges and diagnose network failures.
- Create a latency budget and justify bounded timeout/retry behavior.

## Lesson Index

| Lesson | Title | Core coverage | Status |
|---|---|---|---|
| 1 | The End-to-End Request Lifecycle | URL parsing, DNS, connections, TLS, edge routing, reverse proxies, application processing, response path and caches | in-progress |
| 2 | DNS, Addressing, Ports and Transport | DNS hierarchy and records, TTL, IPv4/IPv6, routing, ports, sockets, TCP handshake, retransmission and UDP/QUIC | in-progress |
| 3 | HTTP, HTTPS and the Request/Response Contract | Methods, paths, query strings, headers, bodies, status codes, TLS certificates and HTTP versions | in-progress |
| 4 | Latency, Connections and Network Failure | RTT, bandwidth, throughput, latency budget, serial/parallel calls, connection reuse, timeouts, retries and partial failures | in-progress |

## Practical Project

Annotate a browser request path from URL parsing to DNS and transport, TLS, edge routing and application processing. Show the response path and mark failure boundaries. Produce a latency budget for the request and justify one timeout/retry policy.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| The End-to-End Request Lifecycle | 1 | [01-the-end-to-end-request-lifecycle.svg](./assets/svg/01-the-end-to-end-request-lifecycle.svg) | Browser, DNS, transport/TLS, edge, application, data dependency and response path. |
| DNS, Addressing, Ports and Transport | 2 | [02-dns-addressing-ports-and-transport.svg](./assets/svg/02-dns-addressing-ports-and-transport.svg) | DNS hierarchy, cached answer, IP/port endpoint and TCP handshake. |
| HTTP, HTTPS and the Request/Response Contract | 3 | [03-http-https-and-the-request-response-contract.svg](./assets/svg/03-http-https-and-the-request-response-contract.svg) | HTTP request and response structures inside a TLS-protected channel. |
| Latency, Connections and Network Failure | 4 | [04-latency-connections-and-network-failure.svg](./assets/svg/04-latency-connections-and-network-failure.svg) | Cold request latency budget, serial versus parallel downstream work and failure controls. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status at in-progress until review and validation are complete; use completed only after checks pass and published only after website verification.

## Status

The four learner-facing manuscripts and topic-specific SVGs have been drafted. This chapter remains unpublished and requires subject-matter review, XML/rendered SVG inspection, Markdown/frontmatter/link validation, repository checks and course-preview verification.
