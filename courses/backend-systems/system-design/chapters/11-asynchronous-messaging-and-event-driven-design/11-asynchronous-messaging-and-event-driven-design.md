---
chapter_id: SYSTEM-DESIGN-CH11
chapter_number: 11
title: "Asynchronous Messaging and Event-Driven Design"
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Intermediate"
estimated_minutes: 270
order: 11
---

# Chapter 11 — Asynchronous Messaging and Event-Driven Design

## Chapter Overview

Design queues, topics and streams with realistic delivery, retries, ordering, deduplication, outbox and saga patterns.

## Why This Chapter Matters

Async work improves responsiveness but introduces delayed results, duplicates and operational complexity.

## Course Connection and Prerequisites

Builds on Chapter 10. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Choose messaging model.
- Explain delivery guarantees.
- Design resilient consumers.
- Use outbox/saga patterns.

## Lesson Index and Concept Coverage

### Lesson 1 — Synchronous Calls, Queues and Asynchronous Work

Identify when work should leave request path and how queue changes coupling/failure.

**Concepts:** blocking and non-blocking work; producer/consumer queue; acknowledgement; eventual completion.

**Worked example:** Send receipt after order creation without blocking checkout.

**Practical activity:** Model pending completion and user notification.

**Misconceptions to address:** Treat enqueue as business completion.; Hide pending state.

### Lesson 2 — Queues, Topics, Events and Streams

Compare message delivery models for tasks, fan-out and replay.

**Concepts:** queue versus topic; publish/subscribe; event log and offsets; schema and retention.

**Worked example:** Choose queue for image resizing, topic for order events, stream for analytics.

**Practical activity:** Design topics and groups for order, payment and shipment events.

**Misconceptions to address:** Assume global event order.; Change event schema incompatibly.

### Lesson 3 — Delivery Semantics, Retries, Ordering and Dead Letters

Handle duplicates, poison messages, retries and ordering constraints realistically.

**Concepts:** at-most/at-least once; acknowledgement/redelivery; partition ordering; backoff and dead-letter.

**Worked example:** Consumer charges payment but crashes before acknowledgement.

**Practical activity:** Specify duplicate, malformed and transient failure behavior.

**Misconceptions to address:** Claim exactly once without boundary.; Retry poison forever.

### Lesson 4 — Outbox, Sagas and Long-Running Workflows

Coordinate operations across DB, broker and services without pretending one ACID transaction spans all.

**Concepts:** dual-write problem; transactional outbox/relay; saga orchestration/choreography; compensation and workflow state.

**Worked example:** Place order, reserve stock and charge payment; handle payment decline.

**Practical activity:** Design saga with explicit states and operator intervention.

**Misconceptions to address:** Publish before commit.; Assume compensation is rollback.

## Practical Project

Design order workflow across DB, payment and notifications with retry and compensation.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Synchronous Calls, Queues and Asynchronous Work | 1 | [01-synchronous-calls-queues-and-asynchronous-work.svg](./assets/svg/01-synchronous-calls-queues-and-asynchronous-work.svg) | Request-to-worker sequence separating immediate acceptance from eventual completion. |
| Queues, Topics, Events and Streams | 2 | [02-queues-topics-events-and-streams.svg](./assets/svg/02-queues-topics-events-and-streams.svg) | Producer publishes to topic consumed by independent groups with retained log. |
| Delivery Semantics, Retries, Ordering and Dead Letters | 3 | [03-delivery-semantics-retries-ordering-and-dead-letters.svg](./assets/svg/03-delivery-semantics-retries-ordering-and-dead-letters.svg) | Message state machine with acknowledgement, bounded retry and dead-letter outcome. |
| Outbox, Sagas and Long-Running Workflows | 4 | [04-outbox-sagas-and-long-running-workflows.svg](./assets/svg/04-outbox-sagas-and-long-running-workflows.svg) | Outbox and saga linking atomic persistence, relay, consumers and business states. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
