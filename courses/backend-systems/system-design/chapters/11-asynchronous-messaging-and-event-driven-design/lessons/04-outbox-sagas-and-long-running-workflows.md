---
lesson_id: SYSTEM-DESIGN-CH11-L04
title: "Outbox, Sagas and Long-Running Workflows"
chapter_id: SYSTEM-DESIGN-CH11
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability,messaging,event-driven"
---

# Outbox, Sagas and Long-Running Workflows

## Lesson Summary

Atomic business/outbox commit, relay, consumers and saga state/compensation.

## Why This Lesson Matters

Modern backend systems must handle work slower than a request, shared by several services, or vulnerable to partial failure. This lesson develops the design model rather than teaching a broker product as a collection of configuration flags. Every decision is tied to a business guarantee, observable state and failure boundary.

## Prerequisites

Review HTTP request/response behavior, database transactions, API contracts, caching and load balancing from Chapters 5–10. Specialist concepts are defined when first introduced.

## Learning Objectives

By the end, learners should be able to explain the concepts and problem they solve; trace request, message, data and control paths; choose a suitable pattern for a workload; identify duplicate, delayed, lost or out-of-order work; and justify a design with explicit guarantees, trade-offs and recovery behavior.

## Why two writes can disagree

A service often needs to update its database and publish a message. An order service may commit an order and publish OrderPlaced. These are two separate systems: a relational database and a broker. Without a shared atomic transaction, one write can succeed while the other fails.

If the database commits first and the process crashes before publishing, the order exists but downstream services never hear about it. If the message is published first and the database transaction later rolls back, consumers may act on an order that does not exist. A timeout makes it harder: the producer may not know whether the broker accepted the message. This is the dual-write problem.

## Transactional outbox

The transactional outbox stores the event in the same database transaction as the business change. The order service writes the order row and an outbox row, then commits once. Either both records commit or neither does.

A separate relay reads unpublished outbox rows and publishes them to the broker. After successful publication, it marks the row dispatched. The relay may crash after publishing but before marking the row dispatched, so it can publish the same event again. The outbox solves the lost-event gap; it does not remove the need for idempotent consumers.

An outbox table typically contains event_id, aggregate_type, aggregate_id, event_type, schema_version, payload, occurred_at and published_at. Within one transaction, insert the order and its outbox event. The relay needs safe concurrent claiming, bounded batches, retries, metrics, cleanup and a policy for poison rows.

Polling is straightforward but adds database load and publication delay. Change-data capture (CDC) can stream committed outbox inserts from the database log, but introduces connector and offset operations. Select based on volume, latency, operational skill and recovery requirements. Consumers should deduplicate by stable event_id.

## Saga: a business process across services

A saga is a sequence of local transactions coordinated across services. It is useful when an operation spans multiple databases or services and cannot be one practical ACID transaction. Each participant commits its own state and communicates progress.

Consider an order workflow:
1. Order service creates an order in PENDING_PAYMENT.
2. Inventory service reserves stock.
3. Payment service authorizes payment.
4. Order service marks the order CONFIRMED.
5. Fulfilment begins.

What if payment is declined after stock is reserved? The workflow releases the reservation and marks the order PAYMENT_FAILED or CANCELLED. That release is a compensating action.

Compensation is not a database rollback. It is a new business operation that attempts to restore an acceptable business condition. It may fail, be delayed or require a human. If a shipment has left the warehouse, “undo shipment” may be impossible; compensation may create a return workflow.

## Orchestration and choreography

In **orchestration**, a coordinator owns workflow state and tells participants which action to perform next. It can expose current state and apply timeouts, retries and compensations centrally. The trade-off is that the orchestrator becomes important and can accumulate business logic.

In **choreography**, participants react to events and publish outcomes. There is no single central controller. This can reduce direct coupling, but the end-to-end workflow becomes harder to understand because behavior is distributed across subscribers and event contracts.

Choose orchestration when the workflow has many conditional branches, explicit deadlines, human intervention or complex compensation. Choreography can suit a small number of independent reactions with simple contracts. Avoid sprawling chains nobody can trace.

## Model the workflow explicitly

Persist saga state. Do not infer the entire workflow from logs. A workflow record might include saga ID and order ID; current state and version; completed steps; pending command; attempt count and next retry time; deadline; compensation state; last failure category; correlation and causation IDs.

A simplified state model:

    CREATED
      -> INVENTORY_RESERVED
      -> PAYMENT_AUTHORIZED
      -> CONFIRMED

    INVENTORY_RESERVED
      -> PAYMENT_DECLINED
      -> RELEASE_PENDING
      -> CANCELLED

    Any step may enter RETRY_WAIT or MANUAL_REVIEW

Use conditional state transitions or optimistic concurrency so two messages cannot advance the same saga inconsistently. Every command should carry a stable command ID. Every event should carry a stable event ID, correlation ID (workflow identifier) and causation ID (message that caused it).

## Timeouts and late results

A timeout means the coordinator did not receive a result within its deadline. It does not prove the participant did nothing. Inventory may have been reserved while its response was delayed. Before issuing compensation, query or reconcile participant state, or make reserve/release operations idempotent and version-aware.

Late events need explicit rules. If payment authorization arrives after the order has been cancelled, the workflow may need to void the authorization or send the case to reconciliation. Do not ignore late events if that leaves money reserved or inventory locked.

## Worked example: order, stock and payment

Use an orchestrated saga:
- Create order with state PENDING.
- Send ReserveInventory with stable command ID.
- On InventoryReserved, persist that step and send AuthorizePayment.
- On PaymentAuthorized, persist the payment reference and confirm the order.
- On PaymentDeclined, send ReleaseInventory; when release succeeds, mark order CANCELLED_PAYMENT_DECLINED.
- If release fails repeatedly, set COMPENSATION_REQUIRED, alert an operator and retain the reservation ID for reconciliation.

The order is not rolled back to a world where nothing happened. It moves through an auditable business lifecycle. Compensation is visible and can itself fail.

## Practical activity: design a saga and operator runbook

Draw the happy path and at least three failure paths: payment declined, payment timeout with unknown outcome, and inventory release failure. For every transition specify source/target state, command/event name, owner service, idempotency key, timeout/retry policy, compensation, customer-visible status, alert and manual action.

Add the outbox table and relay behavior to the order service. Identify the crash window after publish but before marking the row dispatched, and explain why the consumer's inbox/deduplication record handles it.

## Common mistakes and misconceptions

- **The outbox makes publication exactly once.** Relay may publish and crash before recording success. Consumers still deduplicate.
- **Publish after commit is safe.** A process can crash between commit and publish; outbox commits event intent with business data.
- **A saga is a distributed ACID transaction.** It is a sequence of local commits and compensations with visible intermediate states.
- **Compensation is rollback.** It is a new business action and may be imperfect or impossible.
- **Timeout means participant failed.** It means no timely response was observed; reconcile before harmful duplicate actions.

## Knowledge check with answer guidance

1. **Why is dual-write dangerous?** Database and broker can disagree if one succeeds and the other fails.
2. **What does the outbox guarantee?** Business change and durable intent to publish commit atomically in one database transaction, not single broker delivery.
3. **Why idempotent consumers?** Relay may publish the same outbox row again after a crash or uncertain acknowledgement.
4. **How does a saga differ from one transaction?** It coordinates local transactions with explicit state and compensations, not one global ACID commit.
5. **Why is compensation not rollback?** It is a new business operation and may fail or require intervention.
6. **What after ambiguous payment timeout?** Reuse a stable idempotency key or query/reconcile provider state before another charge or compensation.

## Assessment and expected learning outcome

Submit the saga state machine, outbox schema/transaction, relay recovery sequence and operator runbook. Demonstrate that an order event cannot be silently lost after order commit, duplicates do not repeat business effects, and compensation failures remain visible and actionable.

## Glossary

- **Dual-write:** Updating two independent systems without one atomic commit.
- **Transactional outbox:** Table written in the business transaction and later relayed to a broker.
- **Relay:** Process that publishes outbox records.
- **CDC:** Change-data capture from a database log or stream.
- **Saga:** Long-running workflow made from local transactions and compensations.
- **Orchestration:** Central coordinator directs workflow steps.
- **Choreography:** Participants react to events without one central coordinator.
- **Compensation:** New business action intended to counteract an earlier step.
- **Correlation ID:** Identifier linking messages and logs to one workflow.
- **Causation ID:** Identifier of the message that caused another message.

## Further reading

- AWS transactional outbox pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- AWS saga pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga.html
- Debezium outbox event router: https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html

## Topic-Specific Visual

![Outbox, Sagas and Long-Running Workflows: Atomic business/outbox commit, relay, consumers and saga state/compensation.](../assets/svg/04-outbox-sagas-and-long-running-workflows.svg)

**Figure 11.4:** Atomic business/outbox commit, relay, consumers and saga state/compensation. Walk through the actors, boundaries, arrows and state transitions; the diagram is an instructional model, not decoration.

## Reference integrity

The primary documentation below is a starting point. Verify product-specific guarantees against the deployed broker/version and configuration; do not generalize one vendor's semantics to every messaging system.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- Relative links, SVG XML/rendering, repository validators and preview integration: outstanding.
- Publication: not published; live seed and course JSON unchanged.
