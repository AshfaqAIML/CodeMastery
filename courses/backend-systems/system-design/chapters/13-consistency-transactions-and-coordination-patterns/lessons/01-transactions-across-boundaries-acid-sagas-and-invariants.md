---
lesson_id: SYSTEM-DESIGN-CH13-L01
title: "Transactions Across Boundaries: ACID, Sagas and Invariants"
chapter_id: SYSTEM-DESIGN-CH13
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 1
tags: "system-design,architecture,backend,scalability"
---

# Transactions Across Boundaries: ACID, Sagas and Invariants

## Lesson Summary
A database transaction can make a set of related changes appear atomic inside one database. A business workflow that crosses independent services cannot usually share that same local transaction. This lesson distinguishes the two and designs a recoverable inventory-and-payment workflow using reservations, an outbox and compensating actions.

## Prerequisites
Review transactions and constraints from Chapter 6, isolation and concurrency from Chapter 7, asynchronous delivery and outbox from Chapter 11, and partial failure from Chapter 12. The key distinction is that a timeout does not prove an operation failed: the remote service may have committed and lost its reply.

## Learning Objectives
By the end, learners can:
- identify business invariants and place each inside the smallest suitable local transaction;
- explain ACID and why it does not automatically span independent service databases;
- compare two-phase commit with a saga at a high level;
- model reservation, confirmation, expiry and compensation states;
- design recovery for duplicate messages, timeouts and failed compensation.

## Why This Lesson Matters
Imagine a store has one item left. Two customers attempt to buy it while payment processing and shipping run in separate services. The system must not sell the same unit twice, charge a customer without a recoverable order, or claim shipment before a carrier accepts it. The challenge is not simply making three API calls. It is preserving business rules when calls and replies can fail independently.

## Local ACID Boundaries
ACID describes four properties of a database transaction:

- **Atomicity:** all writes in the transaction commit, or none do.
- **Consistency:** constraints and application invariants remain true across a successful commit.
- **Isolation:** concurrent transactions behave according to the selected isolation guarantee.
- **Durability:** committed data survives the failures covered by the database's durability configuration.

A local transaction might reserve stock by conditionally decrementing available quantity and inserting a reservation row. Both writes belong together. If either fails, roll back both. Keep the transaction short: do not hold row locks while waiting for a payment provider or shipping API.

A useful invariant is: available quantity must never become negative. Enforce it with a database constraint and a conditional update, not only with a prior application read. A read-then-write sequence can race: two workers may both observe one available item. The write must be the point where the condition is checked atomically.

Example SQL:

    BEGIN;
    UPDATE inventory
       SET available = available - 1
     WHERE sku = 'BOOK-42' AND available > 0;
    -- Check that exactly one row was updated.
    INSERT INTO reservations(reservation_id, sku, state)
    VALUES ('r-901', 'BOOK-42', 'HELD');
    COMMIT;

If the update affects zero rows, do not insert the reservation. In production, use parameterized queries, generate identifiers safely and handle transaction errors. This example illustrates the invariant; it is not a complete schema.

## Why a Distributed Workflow Is Different
A database cannot normally roll back a payment provider's external capture or erase a carrier's physical shipment. A service owns its own database transaction. Once it commits, another service may observe the result even if the caller never receives the acknowledgement.

Two-phase commit (2PC) coordinates participants through a prepare phase and a commit/abort decision. It can provide atomic commit across participating transactional resources, but requires compatible participants and introduces coordinator, availability, blocking and operational concerns. It is not the same as consensus, and it is not a magic wrapper for arbitrary HTTP APIs.

A saga instead coordinates a sequence of local transactions. Each step commits locally and emits a durable outcome. If a later step cannot proceed, the workflow executes compensating business actions. A compensation is a new action, not time travel: refunding a captured payment creates a refund record and may incur delay or fees; releasing inventory changes reservation state.

## Worked Example: Inventory, Payment and Shipment
Assume an order requests one item. Model explicit states:

1. **PENDING** — order accepted for processing, not yet confirmed.
2. **INVENTORY_HELD** — inventory service atomically creates a time-limited reservation.
3. **PAYMENT_AUTHORIZED** — payment provider authorizes funds; authorization is not necessarily capture.
4. **ORDER_CONFIRMED** — order service records confirmation.
5. **SHIPMENT_REQUESTED** — fulfilment accepts the shipping request.
6. **COMPLETED** — the business workflow reaches its intended end state.

Failure paths matter. If inventory is unavailable, reject the order before payment. If payment authorization fails, release the inventory hold. If the order service times out after payment authorization, query or reconcile payment state using a stable payment reference before deciding whether to retry or compensate. If shipping fails after confirmation, the business policy may retry fulfilment, cancel and refund, or request human intervention. The correct action depends on whether shipment was merely requested, accepted, or physically dispatched.

The saga coordinator should persist its current step, correlation ID, deadlines, attempt count and last known result. Every transition must be durable before the next external action is relied upon. Use an outbox in the same local transaction as the state change so that a committed state transition cannot silently lose its event. Consumers must tolerate duplicate delivery.

## Orchestration and Choreography
In **orchestration**, a coordinator explicitly issues commands and records workflow state. It is easier to inspect the overall sequence and centralize deadlines, but the orchestrator becomes important infrastructure and can accumulate business logic.

In **choreography**, services react to events published by other services. It reduces central control and can fit a small number of independent steps, but the workflow can become difficult to understand as participants and event dependencies multiply. Correlation, tracing and ownership must remain explicit.

Choose based on workflow complexity and operational visibility, not fashion. A five-step payment workflow with deadlines and compensations often benefits from orchestration. A simple notification fan-out may not need a saga coordinator.

## Compensation Is Not a Guaranteed Undo
Compensations can fail, time out or be impossible. A refund may be pending. A shipment may already be in transit. A reservation may have expired and been reallocated. Define:
- retryable versus terminal failures;
- idempotent compensation commands;
- a deadline and escalation policy;
- a reconciliation process for ambiguous external outcomes;
- a manual intervention state with an audit trail.

Do not mark an order cancelled merely because a refund request was sent. Represent refund-pending and refund-completed separately. Likewise, do not release stock until the payment/shipping policy permits it.

## Practical Activity
Draw a booking saga with reserve, authorize, confirm and fulfil steps. Add a failure branch after every step. For each branch, state the compensation, whether it is safe to retry, and what happens if compensation itself fails. Include a reservation expiry time and an operator-visible stuck state.

## Common Mistakes and Misconceptions
- **“A saga rolls everything back.”** It cannot erase an external side effect. It runs new compensating actions. Detect this misunderstanding by asking what a refund means after a card capture.
- **“The API timeout means payment failed.”** The provider may have committed. Reconcile using a stable provider reference before repeating a non-idempotent action.
- **“Keep a database transaction open across network calls.”** This holds locks and connections while remote latency is uncontrolled. Commit local intent, call asynchronously and persist the outcome.
- **“Every failed step should cancel the order.”** Some failures are transient and deserve retry; others require compensation or human action. Use explicit state and policy.

## Knowledge Check With Answer Guidance
1. **Which invariant belongs in one database transaction?** The conditional stock decrement and reservation insert should commit together because they share one database and jointly enforce a local invariant.
2. **What if compensation fails?** Persist the failure, retry only under a bounded policy, reconcile the external state and expose an operator intervention path. Do not claim the saga is complete.
3. **Why is a saga not equivalent to ACID?** Other services can observe intermediate commits; compensation is a later business action and isolation across the whole workflow is not provided.

## Assessment and Expected Learning Outcome
Submit a state diagram and transition table for the booking saga. Every transition must identify its owner, durable write, emitted event, timeout, retry rule and compensation. A strong answer distinguishes authorization from capture and does not claim a refund is instantaneous.

## Glossary
- **Invariant:** a rule that must remain true.
- **Reservation:** a temporary claim on a resource.
- **Saga:** a sequence of local transactions with recovery actions.
- **Compensation:** a new business action that counteracts an earlier action.
- **Orchestrator:** component that coordinates workflow steps.
- **Outbox:** durable event record committed with local business data.

## Further Reading
- AWS Prescriptive Guidance, Saga pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-data-persistence/saga-pattern.html
- AWS Prescriptive Guidance, Saga patterns: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html
- AWS Prescriptive Guidance, Transactional outbox: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- PostgreSQL, Transaction isolation: https://www.postgresql.org/docs/current/transaction-iso.html

## Topic-Specific Visual
![Saga state machine with forward actions and compensation.](../assets/svg/01-transactions-across-boundaries-acid-sagas-and-invariants.svg)

## Status
- Manuscript: in-progress; unpublished.
- SVG: existing dedicated asset referenced.
- Review, link validation, XML/render validation and repository checks remain outstanding.
