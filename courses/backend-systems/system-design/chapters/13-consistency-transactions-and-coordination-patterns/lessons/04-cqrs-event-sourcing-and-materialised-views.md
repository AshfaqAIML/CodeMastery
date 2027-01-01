---
lesson_id: SYSTEM-DESIGN-CH13-L04
title: "CQRS, Event Sourcing and Materialised Views"
chapter_id: SYSTEM-DESIGN-CH13
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# CQRS, Event Sourcing and Materialised Views

## Lesson Summary
Command Query Responsibility Segregation (CQRS) separates the model used to change state from the model used to read it. Event sourcing stores accepted state changes as an append-only event history and derives current state and read views from that history. These are related but independent patterns; neither is a default requirement for every application.

## Prerequisites
Review domain entities and transaction boundaries from Chapters 6–7, asynchronous messaging and outbox from Chapter 11, and consistency from Chapters 12–13.

## Learning Objectives
- distinguish commands from queries and CQRS from event sourcing;
- explain aggregates, event stores and version checks;
- design a projection/materialised read model;
- rebuild and evolve projections safely;
- evaluate operational complexity and choose a simpler alternative when appropriate.

## Why This Lesson Matters
A customer-support dashboard may need to search orders by customer, status, date and delivery region. The write model, however, must protect order invariants and accept commands such as PlaceOrder, CancelOrder and MarkShipped. One data model may not serve both needs efficiently. Separating responsibilities can help, but it creates synchronization and operational work.

## Commands and Queries
A **command** asks the system to change state and may be accepted or rejected: PlaceOrder, ReserveStock or CancelSubscription. A **query** asks for information and should not change business state: GetOrder or SearchInvoices.

CQRS separates the write model that validates commands from one or more read models optimized for queries. It does not necessarily mean separate databases, microservices or event sourcing. A small application can use separate code paths and tables within one database.

The command side owns business rules. It validates authorization, current state, invariants and concurrency. A successful command records a durable result. The query side exposes a representation designed for a read use case, perhaps denormalized for fast filtering or aggregation.

## Aggregates and Event Stores
An **aggregate** is a consistency boundary: a group of related domain state changed through rules that must be enforced together. The aggregate root is the entry point for commands. For an account, the aggregate may own the current balance and reject a debit that would make it negative.

In **event sourcing**, the authoritative record is a sequence of accepted domain events rather than only the latest mutable row. Events describe facts that have happened, such as AccountOpened, MoneyDeposited and MoneyWithdrawn. They should be named in the past tense and carry stable identifiers, aggregate ID, sequence/version, timestamp and schema version.

A command loads or otherwise obtains the aggregate's current state, checks the expected version and business rules, then appends new events atomically. Optimistic concurrency prevents two writers from appending incompatible events at the same aggregate version. Event append and publication must be coordinated with an outbox or event-store mechanism; writing an event and separately publishing a message creates a dual-write failure window.

Events are facts, not mutable snapshots. Correcting a mistake usually means recording a compensating or correcting event, not editing history silently. Sensitive data must not be placed casually in immutable logs: retention, deletion, encryption and privacy requirements need deliberate design.

## Projections and Materialised Views
A **projection** consumes events and builds a read model. A **materialised view** is stored derived data that can be queried directly. For an account, a projection might maintain current balance, monthly totals and transaction count. For order tracking, another projection may combine order, payment and shipment events into a customer-facing status card.

The projection can lag behind the event stream. This creates eventual consistency between the write model and read model. A command may succeed before the search page reflects it. Options include returning the command result, providing read-your-writes via a version token, temporarily querying the authoritative model, or showing a clear “updating” state.

Each projection should be rebuildable from a known event position. Store a checkpoint/offset only after the corresponding batch is safely applied. Make event handlers idempotent so replay does not double-count. If a projection update and checkpoint are in one database, commit them atomically. If not, design for duplicate processing and reconciliation.

## Worked Example: Account Balance from Debit and Credit Events
Suppose an account begins at 0. Its event stream is:

| Version | Event | Amount | Derived balance |
|---:|---|---:|---:|
| 1 | AccountOpened | 0 | 0 |
| 2 | MoneyDeposited | 100 | 100 |
| 3 | MoneyWithdrawn | 25 | 75 |
| 4 | MoneyDeposited | 40 | 115 |

The projection folds events in version order. The current balance is 115. A monthly statement projection may group events by month; a fraud projection may track velocity and unusual patterns. Multiple projections can serve different read needs without changing the authoritative event history.

If event 3 is delivered twice, the projection must not subtract 25 twice. Use event ID/aggregate version deduplication and apply the event plus checkpoint atomically. If events arrive out of order, buffer or reject until the missing version is resolved; do not silently apply a sequence that violates domain ordering.

## Replay, Schema Evolution and Snapshots
**Replay** rebuilds a projection by processing the event history again. It is useful for fixing projection bugs or creating a new read model. It can be expensive for a long history, so systems may use **snapshots**: stored aggregate state at a known version, followed by replay of later events. Snapshots are an optimization, not the source of truth.

Event schemas evolve. Add optional fields with defaults where possible; version events explicitly; use upcasters or translation code to map older event shapes to the current domain representation. Avoid changing the meaning of an old event in place. Test old event samples against new code before deploying.

Replay can trigger side effects if handlers send emails, charge cards or call external APIs. Projection rebuilds should be isolated from external side effects. Treat replay as data processing, not as re-running the whole business workflow.

## When to Use It—and When Not To
CQRS can help when read and write workloads differ substantially, read queries require multiple denormalized views, or command rules are complex and deserve a clear boundary. Event sourcing can help when an auditable sequence of business facts, temporal reconstruction or multiple projections is a real requirement.

Avoid event sourcing for ordinary CRUD where the latest row is sufficient. It adds event schema governance, replay, projection lag, storage growth, privacy concerns, debugging complexity and operational tooling. A conventional relational model with an audit table may satisfy the requirement at lower cost.

## Practical Activity
For order tracking, define three commands, five event types and one customer-facing projection. Include aggregate ID, event ID, sequence/version, schema version and event time. Draw how a projection is rebuilt after a bug and how a duplicate event is prevented from changing the result twice.

## Common Mistakes and Misconceptions
- **“CQRS always means event sourcing.”** CQRS separates write and read models; the write side can still update ordinary tables.
- **“Event sourcing is just logging.”** The event stream is the authoritative state history and must have stable semantics, ordering and concurrency rules.
- **“A projection is always current.”** It is often asynchronous. Expose lag and provide a read-your-writes strategy.
- **“Replay is harmless.”** Handlers may repeat side effects. Keep projections deterministic and isolate external actions.
- **“Use it for every service.”** Complexity is justified only by requirements that simpler CRUD and audit patterns cannot meet.

## Knowledge Check With Answer Guidance
1. **What does CQRS separate?** The command/write model from the query/read model, not necessarily services or databases.
2. **How can a materialised view be rebuilt?** Replay events from a known checkpoint, apply each idempotently and advance the checkpoint only after successful application.
3. **Why use aggregate versions?** To detect concurrent writes and preserve the required order within a consistency boundary.
4. **Why might event sourcing be a poor fit for a basic catalogue?** If current values and simple audit history are enough, event schema/replay/projection complexity adds little value.

## Assessment and Expected Learning Outcome
Submit a command model, event schema and projection design for order tracking. Explain the aggregate boundary, optimistic concurrency rule, duplicate handling, replay plan, schema evolution and read-model lag behavior. Include a short decision record comparing event sourcing with a conventional relational design.

## Glossary
- **Command:** request to change business state.
- **Query:** request to read information.
- **CQRS:** separate command and query models.
- **Aggregate:** consistency boundary for domain changes.
- **Event store:** durable ordered record of domain events.
- **Projection:** process that derives a read model from events.
- **Materialised view:** stored, queryable derived representation.
- **Replay:** reprocessing history to rebuild state or projections.

## Further Reading
- Martin Fowler, CQRS: https://www.martinfowler.com/bliki/CQRS.html
- Martin Fowler, Event Sourcing: https://www.martinfowler.com/eaaDev/EventSourcing.html
- AWS Prescriptive Guidance, Transactional outbox: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- PostgreSQL, Materialized views: https://www.postgresql.org/docs/current/rules-materializedviews.html

## Topic-Specific Visual
![CQRS separates commands and durable events from asynchronous projections.](../assets/svg/04-cqrs-event-sourcing-and-materialised-views.svg)

## Status
- Manuscript: in-progress; unpublished.
- SVG: existing dedicated asset referenced.
- Review, link validation, XML/render validation and repository checks remain outstanding.
