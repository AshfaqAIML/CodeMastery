---
lesson_id: SYSTEM-DESIGN-CH11-L01
title: "Synchronous Calls, Queues and Asynchronous Work"
chapter_id: SYSTEM-DESIGN-CH11
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability,messaging,event-driven"
---

# Synchronous Calls, Queues and Asynchronous Work

## Lesson Summary

Request-to-worker sequence separating immediate acceptance from eventual completion.

## Why This Lesson Matters

Modern backend systems must handle work slower than a request, shared by several services, or vulnerable to partial failure. This lesson develops the design model rather than teaching a broker product as a collection of configuration flags. Every decision is tied to a business guarantee, observable state and failure boundary.

## Prerequisites

Review HTTP request/response behavior, database transactions, API contracts, caching and load balancing from Chapters 5–10. Specialist concepts are defined when first introduced.

## Learning Objectives

By the end, learners should be able to explain the concepts and problem they solve; trace request, message, data and control paths; choose a suitable pattern for a workload; identify duplicate, delayed, lost or out-of-order work; and justify a design with explicit guarantees, trade-offs and recovery behavior.

## The central design question

A request handler should validate the caller's request, enforce the business rules that must hold now, persist the immediate result and return a truthful response. It should not automatically wait for every side effect that follows.

Imagine an online shop. Checkout must validate the cart, calculate the price and create the order. It may also send a receipt, update search, notify a warehouse, refresh recommendations and publish analytics. These tasks do not share the same urgency or correctness boundary. If checkout waits for a third-party email provider, a slow email API can make checkout slow even though the order database is healthy. If analytics is unavailable, should the customer lose a valid order? Usually not.

## Synchronous and blocking work

A synchronous interaction is one in which the caller waits for a result before proceeding. A blocking call occupies the caller's execution path while it waits. These terms are related but not identical: asynchronous APIs can still wait internally, and a synchronous call can return quickly. Focus on the dependency: must this response wait for that operation?

Synchronous work is appropriate when the result is required for the current business decision: validating a payment authorization before confirming a paid order, checking that a resource exists, or committing the essential order state. It is simpler because the caller receives a direct result.

The cost is coupling in time and availability. If service A calls B and B calls C, the user-facing request inherits their latency and failure modes. A timeout does not prove that the remote operation failed; it may have completed while the response was lost. Retrying blindly can duplicate a side effect.

## Asynchronous work and the queue boundary

Asynchronous work allows the producer to hand off a task and continue without waiting for the task's final result. A producer creates work; a queue or broker stores or routes it; a consumer (often a worker) retrieves and processes it. A message describes the task or event. An acknowledgement is the consumer's signal that it handled the message according to the broker's contract.

A typical flow is:
1. The API validates the request and commits the order with receipt status pending.
2. It publishes a receipt task or writes an outbox record in the same database transaction (Lesson 4 explains the outbox).
3. It returns a response that says the order is accepted and receipt delivery is pending.
4. A worker receives the task, calls the email provider and records the outcome.
5. The application exposes status or sends a later notification.

A queue buffers production and processing. Workers can process at a different pace from request handlers and absorb short bursts. It does not create unlimited capacity: if messages arrive faster than workers complete them for long enough, backlog grows. Monitor queue depth, oldest-message age, processing duration and failure rate.

## Acknowledgement is not business completion

A broker acknowledgement means the consumer completed the broker-level handling step, not that every downstream business effect is permanently complete. If a worker acknowledges before persisting its result, a crash can lose work. If it persists the result and crashes before acknowledging, the broker may redeliver.

Workers should make business operations safe to repeat. For a financial effect, use a stable provider idempotency key and reconcile uncertain outcomes. A timeout does not prove that a charge did not happen.

## Return a truthful HTTP response

HTTP status 202 Accepted is useful when a request has been accepted for processing but processing is not complete. It is not a promise that the task will eventually succeed. Include a stable operation identifier and a status URL. The status resource can move through accepted, running, succeeded, retrying, failed or cancelled. Define who may read it and how long it is retained.

Do not return “order complete” if only a job was enqueued. Do not label a durable order failed merely because a non-critical receipt is delayed. Model the order and its side effects separately.

## Choosing the boundary

Use synchronous processing when the caller needs the result for the current decision, the operation is bounded and its latency/failure budget is acceptable. Use asynchronous processing when work is slow, bursty, retryable, independently scalable or not required before the caller can continue.

Do not move every operation to a queue. A queue adds a broker, worker fleet, delayed feedback, duplicate handling, ordering questions and recovery work. If a user must know immediately whether a seat reservation succeeded, returning “accepted” before the seat is secured may violate the product contract.

Ask: what must be true before the response? Which work may finish later? What does acceptance guarantee? Where is pending state stored? How is the outcome exposed? What happens if publishing or processing fails? Can the task be repeated safely?

## Worked example: receipt after order creation

Assume the order database is authoritative. Checkout validates the cart and commits the order. Receipt delivery is a side effect. The order is not rolled back because an email provider is temporarily unavailable.

The API creates the order and an operation record. It returns the order ID and pending receipt state. A worker sends the receipt. On success it marks the operation succeeded. On a transient provider error it schedules a retry. On a permanent invalid-address response it records a terminal delivery failure and exposes a correction path. The order remains valid.

A counterexample is sending the email before the order commit and treating email success as proof that the order exists. If the database commit fails, the customer receives a receipt for a nonexistent order.

## Practical activity

Draw two sequence diagrams for an order workflow: one with synchronous receipt delivery and one with asynchronous delivery. Label the commit point, response point, queue, worker, acknowledgement and status update. Write an API response and a state table. Distinguish order acceptance from receipt delivery, broker acceptance from worker completion, transient from permanent failure, and safe retry from duplicate effect.

## Common mistakes and misconceptions

- **Enqueue means business completion.** It means only that handoff met the queue's acceptance contract. Track pending age and terminal state.
- **A queue makes a dependency reliable.** It buffers and supports retry; it cannot make a permanently unavailable provider succeed.
- **Every slow operation should be asynchronous.** If the result is required for the immediate decision, hiding it behind a queue weakens correctness.
- **The response can say success because the job was accepted.** State precisely what succeeded and expose an operation resource.

## Knowledge check with answer guidance

1. **When is 202 Accepted appropriate?** When processing has been accepted but is not complete. Include an operation ID and status mechanism; do not imply guaranteed success.
2. **What does queue acceptance guarantee?** Only the broker's documented acceptance guarantee under the configured durability settings, not that a worker ran or the business effect completed.
3. **Should receipt failure cancel a committed order?** Usually not; receipt delivery is a separately tracked side effect unless business rules say otherwise.
4. **What should a pending user see?** A truthful state, stable identifier and a path to later completion or failure.

## Assessment and expected learning outcome

Submit the sequence diagrams, response contract, operation-state table and a short decision record. Explain the critical path, durable acceptance point, and worker crash behavior before and after acknowledgement. A strong answer makes pending work visible and does not claim more than the system knows.

## Glossary

- **Blocking call:** A call whose caller waits in its execution path.
- **Producer:** Component that creates and submits a message.
- **Consumer/worker:** Component that receives and handles work.
- **Queue:** Buffer or broker-managed destination for work.
- **Acknowledgement:** Signal that a message was handled under the broker contract.
- **Eventual completion:** Result made available after the initial request returns.
- **Operation resource:** API-visible record of asynchronous work progress.

## Further reading

- HTTP Semantics, RFC 9110: https://www.rfc-editor.org/rfc/rfc9110
- Apache Kafka documentation: https://kafka.apache.org/documentation/
- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/

## Topic-Specific Visual

![Synchronous Calls, Queues and Asynchronous Work: Request-to-worker sequence separating immediate acceptance from eventual completion.](../assets/svg/01-synchronous-calls-queues-and-asynchronous-work.svg)

**Figure 11.1:** Request-to-worker sequence separating immediate acceptance from eventual completion. Walk through the actors, boundaries, arrows and state transitions; the diagram is an instructional model, not decoration.

## Reference integrity

The primary documentation below is a starting point. Verify product-specific guarantees against the deployed broker/version and configuration; do not generalize one vendor's semantics to every messaging system.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- Relative links, SVG XML/rendering, repository validators and preview integration: outstanding.
- Publication: not published; live seed and course JSON unchanged.
