---
lesson_id: SYSTEM-DESIGN-CH11-L02
title: "Queues, Topics, Events and Streams"
chapter_id: SYSTEM-DESIGN-CH11
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability,messaging,event-driven"
---

# Queues, Topics, Events and Streams

## Lesson Summary

Producer publishes to a retained topic read by independent consumer groups.

## Why This Lesson Matters

Modern backend systems must handle work slower than a request, shared by several services, or vulnerable to partial failure. This lesson develops the design model rather than teaching a broker product as a collection of configuration flags. Every decision is tied to a business guarantee, observable state and failure boundary.

## Prerequisites

Review HTTP request/response behavior, database transactions, API contracts, caching and load balancing from Chapters 5–10. Specialist concepts are defined when first introduced.

## Learning Objectives

By the end, learners should be able to explain the concepts and problem they solve; trace request, message, data and control paths; choose a suitable pattern for a workload; identify duplicate, delayed, lost or out-of-order work; and justify a design with explicit guarantees, trade-offs and recovery behavior.

## Start with the delivery question

A messaging system transports information between components that do not need to execute in the same request. But “message” covers different contracts. A task queue distributes work; publish/subscribe lets independent subscribers react; an event log retains history that consumers read at their own pace. A product may combine these capabilities, but the design questions remain distinct.

## Queue: distribute a unit of work

A work queue represents tasks waiting to be completed. A producer submits a job such as “resize image 918”. One worker in a competing-consumer group takes responsibility. After successful handling, the job is acknowledged or removed according to the broker's model.

If there are four workers, the broker can distribute different image jobs among them. Adding workers increases parallel processing, subject to downstream limits. This is useful when each task should normally be performed once as a business operation, while recognizing that delivery may still be repeated after failures.

A queue does not necessarily retain a permanent history for arbitrary replay. Persistence, delayed delivery, visibility timeouts and dead-letter routing are product-specific. Do not infer a guarantee from the word queue; read the broker contract.

## Topic and publish/subscribe: independent reactions

A topic is a named stream or channel to which producers publish messages. In publish/subscribe (pub/sub), subscribers express interest in the topic. A logical subscriber may be one process or a group of instances.

Suppose an order is placed. Notification sends a receipt; warehouse prepares fulfilment; analytics counts the order; loyalty awards points. These are independent reactions. Publishing one OrderPlaced event to a topic can let each subscriber group process its own copy or cursor independently.

Within one subscriber group, instances often share work: each event is assigned to one member according to broker rules. Across separate groups, each group receives the event independently. Four worker instances in one group do not usually mean four copies of each event; four logical groups may each observe it.

## Event log, offsets and replay

An event records that something meaningful happened, usually in past tense: OrderPlaced, PaymentAuthorized, ShipmentDispatched. A command asks a component to do something; an event states a fact that has occurred. Naming events as facts helps consumers avoid treating them as instructions that may or may not have succeeded.

In an append-only event log, records are retained for a configured period or policy. Each record has a position, commonly called an offset. A consumer stores its progress and can resume from that position. A new consumer group can often start at an earlier retained position and replay records to rebuild a projection or run analytics.

Replay is powerful but not magic. A replayed consumer must tolerate old data, schema evolution and repeated side effects. A consumer that sends an email for every replayed event may send duplicates. Separate projection rebuilding from irreversible actions, or use explicit replay mode and idempotency controls.

## Ordering is scoped

A common mistake is assuming all events in a topic have one global order. Distributed brokers partition a topic to scale storage and consumption. Ordering is guaranteed only within a partition or other documented scope. Events with the same key can be routed to the same partition, preserving their relative order there.

Key order events by order_id if each order's lifecycle must be processed in order. This does not establish a total order across all orders. A single hot key can concentrate load on one partition. Choose a key based on the entity whose sequence matters, and document the boundary.

## Schemas and compatibility

A message schema defines structure and meaning. It may use JSON, Avro, Protocol Buffers or another encoding. A schema is a contract between producers and consumers that may deploy at different times.

An event might contain event_id, event_type, schema_version, occurred_at, order_id, customer_id, total_minor and currency. Use minor currency units for money to avoid ambiguous floating-point values. Include a stable event ID for deduplication. A schema version helps identify changes, but a version field alone does not make a breaking change safe.

Prefer additive optional fields with defined defaults when evolving shared events. Do not rename or repurpose a field while old consumers still interpret it using the previous meaning. For incompatible changes, use explicit versioning or migration, test old and new consumers, and plan how long both formats must be supported.

## Retention and privacy

Retention determines how long records remain available for consumption or replay. Longer retention improves recovery and reprocessing options but increases storage cost and may conflict with data-minimization obligations. Events should contain only information subscribers need. Avoid copying passwords, access tokens or unnecessary personal data into broadly consumed topics.

A topic is not automatically a database of record. Decide which service owns authoritative business state, what the event represents, how consumers detect gaps and how a projection can be rebuilt. Event streams can be a durable source in event-sourced architectures, but that requires explicit event-sourcing design, not merely enabling broker retention.

## Worked example: image queue, order topic, analytics stream

- **Image resizing:** a work queue distributes independent resize jobs among workers. The job contains an object key and transformation profile, not a huge image blob.
- **Order events:** an orders topic publishes OrderPlaced and OrderCancelled. Fulfilment, notification and loyalty each use a separate subscriber group.
- **Analytics:** a stream processor reads retained order events, groups them into time windows and computes sales totals. It can rebuild an aggregate from retained history if its projection is lost.

This choice follows the workload. Image resizing is a task to distribute. Order placement is a fact with multiple independent subscribers. Analytics needs a continuous feed and historical processing. One broker product may support all three, but the semantics remain distinct.

## Practical activity: design order, payment and shipment topics

Create an event catalogue with topic name, event type, producer/owner, key, schema fields, retention, consumers and ordering requirement. Include OrderPlaced keyed by order ID; PaymentAuthorized and PaymentDeclined keyed by order or payment ID with the choice documented; ShipmentDispatched keyed by order ID.

Draw consumer groups for fulfilment, customer notification, finance reporting and analytics. Mark which groups share work internally and which receive independent copies. Explain how a new analytics consumer can replay without resending customer notifications.

## Common mistakes and misconceptions

- **A topic broadcasts one copy to every worker.** Instances in one group commonly share partitions; separate groups consume independently.
- **The broker preserves global order.** Ordering is usually scoped to a partition. Choose a stable key for the entity sequence that matters.
- **An event is a command.** A command requests action; an event records a fact.
- **Adding a field is always safe.** Compatibility depends on requiredness, defaults, meaning and consumer behavior.
- **Retained events are automatically safe to replay.** Reprocessing can repeat side effects; make consumers idempotent.

## Knowledge check with answer guidance

1. **Queue or topic?** A queue-like competing-consumer contract distributes work; pub/sub lets independent logical subscribers react.
2. **What is an offset?** A consumer's position in a partition log, used to resume or replay.
3. **How preserve order for one order lifecycle?** Route related events with a consistent order ID key and process that partition in order.
4. **Why evolve schemas carefully?** Producers and consumers deploy independently; incompatible changes can break older consumers.
5. **Why retain events?** Delayed consumers, recovery, new subscribers and historical reprocessing within the retention window.

## Assessment and expected learning outcome

Submit the event catalogue, topic/group topology and schema evolution plan. Show message ownership, independent subscribers, key/ordering scope, retention, privacy boundary and replay safety. Justify why each workload uses a queue, topic or stream rather than choosing technology by popularity.

## Glossary

- **Queue:** Destination buffering tasks for competing consumers.
- **Topic:** Named channel or stream for published records.
- **Publish/subscribe:** Pattern decoupling publishers from logical subscribers.
- **Event:** Record of a fact that occurred.
- **Consumer group:** Logical subscriber whose instances coordinate consumption.
- **Offset:** Position of a record within a partition log.
- **Retention:** Policy controlling how long records remain available.
- **Schema compatibility:** Ability of different schema versions to interoperate.

## Further reading

- Apache Kafka documentation: https://kafka.apache.org/documentation/
- Apache Kafka design: https://kafka.apache.org/design/
- CloudEvents specification: https://cloudevents.io/

## Topic-Specific Visual

![Queues, Topics, Events and Streams: Producer publishes to a retained topic read by independent consumer groups.](../assets/svg/02-queues-topics-events-and-streams.svg)

**Figure 11.2:** Producer publishes to a retained topic read by independent consumer groups. Walk through the actors, boundaries, arrows and state transitions; the diagram is an instructional model, not decoration.

## Reference integrity

The primary documentation below is a starting point. Verify product-specific guarantees against the deployed broker/version and configuration; do not generalize one vendor's semantics to every messaging system.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- Relative links, SVG XML/rendering, repository validators and preview integration: outstanding.
- Publication: not published; live seed and course JSON unchanged.
