---
lesson_id: SYSTEM-DESIGN-CH16-L03
title: "Inter-Service Communication and Contract Governance"
chapter_id: SYSTEM-DESIGN-CH16
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Inter-Service Communication and Contract Governance

## Lesson Summary

Services collaborate through request/response calls and asynchronous events, but both approaches introduce latency, failure and compatibility concerns. This lesson traces an order workflow across inventory, payment and shipping, compares synchronous dependency chains with event-driven collaboration, and shows how contracts evolve without breaking older consumers. The focus is choosing the smallest communication mechanism that preserves the business workflow.

## Prerequisites

You should understand HTTP/API contracts from Chapter 5, queues and delivery semantics from Chapter 11, consistency/idempotency from Chapter 13 and timeout/retry controls from Chapter 14. Review the difference between a durable event and a synchronous response before beginning the worked checkout flow.

## Learning Objectives

By the end of this lesson, you should be able to:
- compare request/response, RPC and asynchronous event communication;
- estimate latency and failure amplification across a synchronous dependency chain;
- define timeouts, deadlines, idempotency and retry ownership across service boundaries;
- design version-compatible event and API contracts for independently deployed producers and consumers;
- select synchronous or asynchronous collaboration based on user-visible consistency and workflow needs.

## Concept Coverage and Teaching Notes

### Communication is an architectural dependency

When components run in one process, a function call usually returns quickly or throws an exception. When they run as separate services, communication crosses a network. The caller must handle latency, timeouts, connection failures, partial responses, duplicate delivery, authentication and version differences. A service boundary therefore changes more than deployment: it changes the failure model.

A **service contract** describes how a consumer interacts with a provider. It includes operation or event names, fields, types, required/optional status, semantics, errors, authentication, authorization, limits, compatibility expectations and ownership. A contract should describe business meaning, not expose a database row or internal implementation detail.

## Request/response and RPC

In request/response communication, a consumer sends a request and waits for a response. HTTP REST APIs and RPC systems such as gRPC are common forms. RPC (remote procedure call) makes a remote operation look like a method invocation, but it is still a network interaction. A call may be delayed, rejected, duplicated by a retry or completed remotely even when the caller sees a timeout.

Synchronous communication is appropriate when the caller needs an immediate decision or result: checking whether an item can be reserved, authorizing a payment, or retrieving a current account status. Keep the dependency chain short. If Checkout calls Pricing, Inventory, Promotions, Tax, Payment and Shipping serially, total latency accumulates and every dependency can reduce availability.

For sequential dependencies, the end-to-end deadline must be budgeted. If a user request has a 1,000 ms deadline, assigning 1,000 ms to each of five downstream calls is incorrect. Allocate smaller budgets, propagate the remaining deadline and stop work when the caller's budget is exhausted. Avoid unbounded queues of waiting requests.

## Events and asynchronous collaboration

An **event** records a fact that has happened, such as OrderPlaced or InventoryReserved. A command asks a component to do something; an event states that a fact occurred. An event should use stable business language and describe a meaningful transition, not simply mirror a database row update.

Asynchronous collaboration allows a producer to publish an event without waiting for every consumer to finish. A broker stores or routes the message; consumers process it later. This decouples timing and can absorb bursts, but introduces eventual consistency, duplicate delivery, ordering questions, replay, poison messages and monitoring obligations.

Example: after an order is accepted, Orders publishes OrderPlaced. Inventory consumes it and attempts a reservation; Shipping may create a fulfilment task after payment policy permits it; Analytics updates a projection. Each consumer owns its reaction and can retry independently. Do not imply that OrderPlaced means the payment is settled or the shipment is dispatched. Those are different facts and should have their own events.

A reliable producer often uses the **transactional outbox**: write business state and an outbox record in the same database transaction, then publish the outbox asynchronously. This avoids the dual-write gap where the database commit succeeds but message publication fails, or publication succeeds while the database transaction rolls back. Consumers should be idempotent because messages may be delivered more than once.

## Choose communication by business need

| Need | Suitable starting pattern | Main trade-off |
|---|---|---|
| Immediate decision required | Synchronous API/RPC | Latency and availability dependency |
| Work can finish later | Queue or command message | Pending state and retry management |
| Notify multiple interested consumers | Domain/integration event | Eventual consistency and schema governance |
| High-volume analytics | Stream or batch pipeline | Lag and separate read model |
| Combine multiple read results | API composition or projection | Fan-out latency or stale data |

Do not use events to hide a request that truly needs an immediate answer. Do not use synchronous calls for work that can be safely completed later merely because it is easy to code.

## Timeouts, dependency graphs and failure amplification

A timeout limits how long a caller waits. It does not prove that the remote operation failed. For example, Payment may authorize a card, but the response is lost. Checkout times out and cannot know whether the authorization happened. The safe response is to query by a stable payment attempt identifier or use an idempotency key, not blindly submit a new charge.

Draw a dependency graph for every critical request. Mark synchronous edges, asynchronous edges, deadlines, retries, fallback and data ownership. A synchronous chain amplifies failure: if each of five independent services has 99.9% availability and all are required, the combined availability is approximately 0.999⁵ ≈ 99.50%. This simplified calculation assumes independence and equal availability; real failures may be correlated. It illustrates why every mandatory hop matters.

Use bounded timeouts, retry only transient failures, apply exponential backoff with jitter and enforce a retry budget. Avoid retries at every layer: if a gateway, application and SDK each retry three times, one user action may create many backend attempts. Use circuit breakers or bulkheads where appropriate, but preserve idempotency and deadlines. For asynchronous consumers, use bounded retry policies, dead-letter queues and operational replay procedures.

## Contract compatibility and governance

A contract evolves over time while producers and consumers may deploy at different speeds. **Backward compatibility** means a new provider version continues to support existing consumers. **Forward compatibility** means a consumer can tolerate additions or future values it does not yet understand, where the format and semantics allow it.

Common safe changes include adding an optional field with a sensible default, adding a new endpoint or event version, or adding a new enum value only when consumers handle unknown values safely. Risky changes include renaming or removing fields, changing units, changing nullability, tightening validation, changing a field's meaning or reusing an identifier with different semantics.

For events, prefer additive evolution and stable event identity. Include event type, schema version, event ID, occurred-at time, aggregate/entity ID and correlation/causation metadata where useful. Do not publish passwords, payment secrets or unnecessary personal data. An event may be retained, replayed or copied to analytics, so data minimization matters.

Governance should not become a committee for every small change. Assign contract owners, publish schemas and examples, run consumer-driven contract tests where suitable, validate compatibility in CI, document deprecation windows and measure actual consumer usage before removal. A schema registry can help manage event schemas, but it does not replace semantic review.

## Worked Example

A customer submits checkout. Checkout synchronously asks Inventory to reserve stock and Payments to authorize the payment because the user needs an immediate acceptance or rejection. The request includes a unique checkout and payment-attempt identifier. If Payment times out, the system records an unknown/pending state and reconciles using the same idempotency key. It must not tell the user that payment definitely failed.

After the order is accepted, Orders commits the order and outbox event. A publisher delivers OrderAccepted. Shipping consumes the event and creates a fulfilment workflow. Notifications and Analytics consume the event independently. A Shipping outage delays fulfilment but does not necessarily make checkout unavailable. The customer sees a clear “confirmed, preparing fulfilment” state.

If stock reservation fails, the order is not accepted. If payment authorization succeeds but order persistence fails, the system needs a defined compensation or reconciliation workflow. Avoid pretending that three independent services can share one local ACID transaction.

## Practical Activity

Design a contract plan for Inventory events consumed by Search and Analytics. Define at least two events, their business semantics, schema, owner, delivery expectations, identity, versioning, privacy constraints and consumer behaviour. Explain how Search handles duplicates and out-of-order updates, and how Analytics replays a historical range.

## Common Mistakes and Misconceptions

- **Build long synchronous chains.** They accumulate latency and reduce end-to-end availability. Keep critical paths short and make nonessential work asynchronous.
- **Publish raw database rows.** This leaks storage details and creates accidental contracts. Publish business facts with explicit semantics.
- **A timeout means the operation failed.** The remote side may have completed the action. Reconcile using operation identity and idempotency.
- **Exactly-once delivery solves duplicates.** End-to-end exactly-once effects are difficult; design idempotent consumers and deduplication.
- **Retries are always safe.** Retrying non-idempotent operations can duplicate charges or reservations.
- **Schema compatibility guarantees semantic compatibility.** A field can retain its type while its meaning changes. Govern semantics too.

## Knowledge Check With Answer Guidance

1. **When should a service publish an event?** When a meaningful business fact has committed and other contexts may react independently.
2. **Why do long synchronous chains amplify latency?** Calls add sequential waiting and each mandatory dependency introduces another failure point.
3. **Why is a timeout ambiguous?** The response may be lost after the provider completed the operation.
4. **How should consumers handle duplicate messages?** Use stable event IDs, idempotent state transitions and deduplication where needed.
5. **What makes a contract backward-compatible?** Existing consumers continue to function under the new provider version, including semantic expectations.

## Assessment and Expected Learning Outcome

Submit the Inventory-to-Search/Analytics contract plan and a checkout sequence diagram. Explain which calls are synchronous, which facts are events, the deadline budget, idempotency strategy, failure recovery and schema evolution policy.

**Rubric:** communication choice 25%; failure/deadline reasoning 25%; event and contract design 25%; compatibility/privacy/governance 25%.

## Glossary

- **Request/response:** interaction where a caller waits for a result.
- **RPC:** remote procedure call over a network.
- **Command:** request to perform an action.
- **Event:** record of a fact that has occurred.
- **Broker:** infrastructure that routes or stores messages.
- **Transactional outbox:** durable event-publication record committed with business state.
- **Idempotency:** repeating an operation produces the same intended effect.
- **Deadline:** latest time by which a request should complete.
- **Consumer-driven contract test:** test expressing a consumer's expectations of a provider.
- **Dead-letter queue:** destination for messages that cannot be processed under normal retry policy.

## Further Reading

- [Microsoft: Interservice communication](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/interservice-communication)
- [Microsoft: Tactical DDD and domain events](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-ddd)
- [AWS Prescriptive Guidance: Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- [Google Cloud: API design guide](https://cloud.google.com/apis/design)

## Topic-Specific Visual

![Inter-Service Communication and Contract Governance.](../assets/svg/03-inter-service-communication-and-contract-governance.svg)

**Figure 16.3:** Inter-Service Communication and Contract Governance — dedicated visual supplied with the chapter specification.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
