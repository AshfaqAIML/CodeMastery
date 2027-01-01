---
lesson_id: SYSTEM-DESIGN-CH11-L03
title: "Delivery Semantics, Retries, Ordering and Dead Letters"
chapter_id: SYSTEM-DESIGN-CH11
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability,messaging,event-driven"
---

# Delivery Semantics, Retries, Ordering and Dead Letters

## Lesson Summary

Message lifecycle with acknowledgement, bounded retry and dead-letter path.

## Why This Lesson Matters

Modern backend systems must handle work slower than a request, shared by several services, or vulnerable to partial failure. This lesson develops the design model rather than teaching a broker product as a collection of configuration flags. Every decision is tied to a business guarantee, observable state and failure boundary.

## Prerequisites

Review HTTP request/response behavior, database transactions, API contracts, caching and load balancing from Chapters 5–10. Specialist concepts are defined when first introduced.

## Learning Objectives

By the end, learners should be able to explain the concepts and problem they solve; trace request, message, data and control paths; choose a suitable pattern for a workload; identify duplicate, delayed, lost or out-of-order work; and justify a design with explicit guarantees, trade-offs and recovery behavior.

## The failure that changes the design

A broker and consumer are separate systems. They cannot generally commit one atomic transaction that includes both broker acknowledgement and every external business side effect. A process can crash between steps. Duplicate delivery is therefore a condition the design must expect.

Consider a payment consumer. It receives ChargePayment, calls a provider, and the provider successfully charges the card. Before the consumer acknowledges the message, its process crashes. The broker cannot know that the charge happened. It may deliver the message again. If the handler charges without checking an idempotency key, the customer may be charged twice.

## Delivery semantics

**At-most-once** means a message is delivered zero or one times from the consumer's perspective. It can be lost if acknowledged or discarded before successful processing. This may suit best-effort telemetry where occasional loss is explicitly tolerated.

**At-least-once** means the system attempts not to lose accepted messages, but a message can be delivered more than once. This is a common practical choice for business processing. The consumer must be idempotent: handling the same logical message repeatedly should produce the same intended business result as handling it once.

**Exactly-once** is not a universal property that can be switched on across arbitrary systems. A broker may provide exactly-once processing within a defined transaction boundary or stream-processing topology. That does not automatically make an external payment API, email provider, database and broker one atomic system. State the boundary: exactly-once what, between which components and under which failure assumptions?

## Acknowledgement timing and redelivery

A consumer receives a message, processes it and acknowledges it. If acknowledgement occurs before the business result is durable, a crash can lose work. If acknowledgement occurs after the result is durable, a crash between commit and acknowledgement can cause redelivery.

For at-least-once processing, a safer pattern is:
1. Receive and validate message identity/schema.
2. Begin a database transaction.
3. Record the message ID in an inbox/deduplication table with a uniqueness constraint.
4. Apply the business state transition.
5. Commit.
6. Acknowledge the message.

If the same message arrives again, the unique message ID indicates it was already applied, so the consumer can acknowledge without repeating the business effect. The deduplication record and business update must share a transaction in the same database. For an external API, use the provider's idempotency feature where available and reconcile uncertain outcomes.

An idempotency key should represent the logical operation, not the delivery attempt. For a charge, a stable key such as payment_77 is more useful than a newly generated request ID on each retry. Define how long deduplication records remain available so old replays do not repeat irreversible actions.

## Retry only what may recover

Failures differ:
- **Transient:** network timeout, temporary provider outage, rate limit or short database failover. A retry may succeed.
- **Permanent/business:** invalid address, unsupported currency, declined payment or missing required data. Repeating unchanged input may not help.
- **Poison message:** malformed or semantically impossible message that repeatedly crashes or fails a handler.
- **Unknown outcome:** request timed out after the provider may have completed the operation. Check status or reuse the same idempotency key; do not assume failure.

Use bounded exponential backoff. For attempt n, delay can be min(cap, base × 2^(n−1)). Add random jitter so consumers do not retry simultaneously after a shared outage. Set a maximum attempt count or elapsed retry window, and consider a circuit breaker or concurrency limit for an unhealthy dependency. Respect provider rate limits and Retry-After guidance.

Immediate tight-loop retries amplify load and can turn a brief outage into a prolonged one. A permanent error should not be retried forever.

## Dead-letter queues and quarantine

A dead-letter queue (DLQ) or quarantine destination stores messages that cannot be processed under the normal policy. Preserve enough context to investigate: original message ID, source queue/topic, failure category, attempt count, timestamps and a safe error summary. Protect sensitive payload data and restrict access.

A DLQ is not a trash can. Define who monitors it, how incidents are raised, how operators inspect records, how corrected messages are replayed, whether replay needs approval, how loops are prevented and how long data is retained.

Replaying after a code bug may be safe for idempotent consumers. Replaying a payment command without checking provider state may not be. Some messages should be resolved through a business workflow rather than blindly replayed.

## Ordering and partition keys

Ordering is often narrower than the product requirement. A broker may guarantee order within one partition, but not across all partitions. If an order emits OrderPlaced, PaymentAuthorized and ShipmentRequested, those records may need the same key and sequence. A key such as order_id can place them on one partition.

This introduces a trade-off. A high-volume key can become a hot partition and limit parallelism. If strict order is not required, consumers can use version numbers, timestamps, state checks or commutative updates to tolerate reordering. If strict order is required, document the entity boundary and accept throughput constraints.

Do not confuse event time with arrival time. A late event can arrive after a later event due to retries, network delay or independent producers. Include an entity version or sequence number and reject, buffer or reconcile out-of-order transitions explicitly.

## Worked example: charge succeeds, acknowledgement is lost

1. Broker delivers message msg_91 with logical payment key payment_77.
2. Consumer calls provider using idempotency key payment_77.
3. Provider charges once and returns success.
4. Consumer stores provider reference and payment state in its database.
5. Consumer crashes before broker acknowledgement.
6. Broker redelivers msg_91.
7. Consumer checks its inbox/operation record and sees payment already completed; it does not create a second charge.
8. Consumer acknowledges redelivery.

If the consumer crashed after provider charge but before storing the result, the next attempt must call the provider with the same idempotency key or query by operation reference. If the provider supports neither, reconciliation or manual review may be necessary. No local transaction erases uncertainty about an external side effect.

## Practical activity: failure policy table

For each case, define action, delay, attempt limit, idempotency behavior, alert and terminal state: provider returns temporary 503; provider returns permanent validation error; handler crashes before side effect; handler crashes after side effect but before acknowledgement; message has unsupported schema; event arrives with older entity version.

Draw the message state machine from received to processed, retry scheduled, acknowledged or dead-lettered. Mark where the business effect becomes durable.

## Common mistakes and misconceptions

- **At-least-once means the effect happens once.** Messages may be delivered more than once; handlers must make repeats safe.
- **Exactly-once solves external side effects.** It does not cover systems outside the documented transaction boundary.
- **Retry every failure.** Permanent errors and poison messages need classification.
- **A DLQ resolves the failure.** It isolates a message; ownership, monitoring, replay and retention are still required.
- **The topic has one global order.** Ordering is commonly partition-scoped.

## Knowledge check with answer guidance

1. **Why can a consumer receive a message twice?** It may complete the side effect and crash before acknowledgement, or acknowledgement may be lost.
2. **At-most-once versus at-least-once?** At-most-once can lose a message but avoids redelivery; at-least-once retries but can duplicate processing.
3. **What makes a handler idempotent?** Repeating the same logical operation does not create additional business effects; stable IDs, unique inbox records and provider idempotency keys help.
4. **When should a message go to a DLQ?** When normal retry policy identifies it as not safely processable, such as a poison message or exhausted retry window.
5. **How preserve order for one aggregate?** Partition by stable aggregate key and process in order, or enforce sequence/version checks in the consumer.

## Assessment and expected learning outcome

Submit the failure policy table, consumer transaction outline, ordering decision and DLQ runbook. Explain the guarantee boundary and walk through a crash after side effect but before acknowledgement. A passing design avoids duplicate effects, infinite retries and invisible unresolved outcomes.

## Glossary

- **At-most-once:** Delivery may be lost but is not redelivered.
- **At-least-once:** Delivery is retried, so duplicates are possible.
- **Idempotency:** Repeating a logical operation does not change its result after first successful application.
- **Redelivery:** Broker sends a message again after failure or missing acknowledgement.
- **Backoff:** Increasing delay between retry attempts.
- **Jitter:** Random variation added to retry delays.
- **Dead-letter queue:** Isolated destination for messages failing normal policy.
- **Partition key:** Value used to route related records to a partition.

## Further reading

- Apache Kafka design, delivery semantics: https://kafka.apache.org/design/
- AWS SQS visibility timeout: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
- AWS timeouts, retries and jitter: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/

## Topic-Specific Visual

![Delivery Semantics, Retries, Ordering and Dead Letters: Message lifecycle with acknowledgement, bounded retry and dead-letter path.](../assets/svg/03-delivery-semantics-retries-ordering-and-dead-letters.svg)

**Figure 11.3:** Message lifecycle with acknowledgement, bounded retry and dead-letter path. Walk through the actors, boundaries, arrows and state transitions; the diagram is an instructional model, not decoration.

## Reference integrity

The primary documentation below is a starting point. Verify product-specific guarantees against the deployed broker/version and configuration; do not generalize one vendor's semantics to every messaging system.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- Relative links, SVG XML/rendering, repository validators and preview integration: outstanding.
- Publication: not published; live seed and course JSON unchanged.
