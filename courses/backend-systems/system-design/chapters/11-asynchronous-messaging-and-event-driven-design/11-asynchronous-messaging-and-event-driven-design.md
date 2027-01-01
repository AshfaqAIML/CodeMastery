---
chapter_id: SYSTEM-DESIGN-CH11
chapter_number: 11
title: "Asynchronous Messaging and Event-Driven Design"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 270
order: 11
---

# Chapter 11 — Asynchronous Messaging and Event-Driven Design

## Chapter Overview

Learn to move work safely beyond the immediate request, select queues/topics/streams, design consumers for realistic delivery semantics, and coordinate long-running workflows across services. This chapter builds on traffic management in Chapter 10 and prepares learners for distributed systems and consistency in Chapters 12–13.

## Why This Chapter Matters

Asynchronous processing can improve responsiveness, absorb bursts and isolate non-critical dependencies. It also introduces delayed outcomes, duplicate delivery, ordering constraints, message retention, schema evolution, operational backlogs and multi-step failure recovery. A design is incomplete until it explains those consequences.

## Prerequisites

Chapters 5–10: HTTP/API contracts, database transactions, database scaling, caching, stateless application servers, load balancing, health checks, backpressure and overload protection. Specialist concepts are recapped in each lesson.

## Learning Objectives

- Choose synchronous, task-queue, publish/subscribe and retained-stream patterns based on business requirements.
- Explain producer, consumer, acknowledgement, topic, partition, offset, retention and schema compatibility.
- Distinguish at-most-once, at-least-once and bounded exactly-once claims by their guarantee boundaries.
- Design idempotent consumers, bounded retries, dead-letter handling and entity-scoped ordering.
- Explain the database/broker dual-write problem and implement the transactional outbox pattern.
- Model a saga with explicit state, timeouts, compensations and operator intervention.

## Lesson Index

1. **Synchronous Calls, Queues and Asynchronous Work** — blocking/non-blocking work, producer/consumer queue, acknowledgement and eventual completion. Worked example: send receipt after order creation without blocking checkout.
2. **Queues, Topics, Events and Streams** — queue versus topic, publish/subscribe, event log and offsets, schemas and retention. Worked example: image-resize queue, order-event topic and analytics stream.
3. **Delivery Semantics, Retries, Ordering and Dead Letters** — at-most/at-least once, acknowledgement/redelivery, partition ordering, backoff and dead-letter policy. Worked example: payment side effect succeeds before consumer crash.
4. **Outbox, Sagas and Long-Running Workflows** — dual writes, transactional outbox/relay, saga orchestration/choreography, compensation and workflow state. Worked example: order, inventory and payment with payment decline.

## Practical Project

Design an order workflow across the order database, message broker, inventory service, payment provider and notification service. Submit event catalogue, API-visible pending state, message topology, idempotency/retry policy, outbox design, saga state machine and operator runbook.

## Chapter Assessment

Show the critical request path, distinguish acceptance from completion, justify delivery and ordering semantics, prevent duplicate business effects, explain outbox relay recovery, and show saga compensation and manual intervention. Every diagram must identify ownership and failure boundaries.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---:|---|---|
| Synchronous Calls, Queues and Asynchronous Work | 1 | [01-synchronous-calls-queues-and-asynchronous-work.svg](./assets/svg/01-synchronous-calls-queues-and-asynchronous-work.svg) | Request-to-worker sequence separating immediate acceptance from eventual completion. |
| Queues, Topics, Events and Streams | 2 | [02-queues-topics-events-and-streams.svg](./assets/svg/02-queues-topics-events-and-streams.svg) | Producer publishes to a retained topic read by independent consumer groups. |
| Delivery Semantics, Retries, Ordering and Dead Letters | 3 | [03-delivery-semantics-retries-ordering-and-dead-letters.svg](./assets/svg/03-delivery-semantics-retries-ordering-and-dead-letters.svg) | Message lifecycle with acknowledgement, bounded retry and dead-letter path. |
| Outbox, Sagas and Long-Running Workflows | 4 | [04-outbox-sagas-and-long-running-workflows.svg](./assets/svg/04-outbox-sagas-and-long-running-workflows.svg) | Atomic business/outbox commit, relay, consumers and saga state/compensation. |

## Authoritative References

- HTTP Semantics, RFC 9110: https://www.rfc-editor.org/rfc/rfc9110
- Apache Kafka documentation: https://kafka.apache.org/documentation/
- Apache Kafka design and delivery semantics: https://kafka.apache.org/design/
- AWS transactional outbox pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- AWS saga pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga.html
- AWS retries, timeouts and jitter: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/

## Status and Publication Boundary

Chapter status: in-progress. Four learner-facing manuscripts and four dedicated SVG assets are present on the curriculum branch. Review, complete SVG parsing/rendering, repository validation and preview integration remain outstanding. New manuscripts are published: false. The legacy published lesson, deployment seed, course JSON and live website have not been changed.
