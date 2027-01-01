---
lesson_id: SYSTEM-DESIGN-CH20-L04
title: "Design Chat, Polling and Reservation Workflows"
chapter_id: SYSTEM-DESIGN-CH20
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 4
tags: "system-design,chat,websockets,reservations,concurrency"
---

# Design Chat, Polling and Reservation Workflows

## Lesson Summary
Interactive products combine durable application state with fast delivery. A chat application needs persisted messages, ordering, reconnect replay and ephemeral presence; a poll needs unique voting rules; a reservation service needs atomic capacity control and expiry. WebSocket connections provide a bidirectional transport, but they do not create durable storage or guarantee that every message reaches a disconnected client.

## Prerequisites
Understand relational transactions, unique constraints, queues, HTTP, WebSockets, caching, idempotency and concurrency. A durable record survives process restarts according to its storage guarantees. Ephemeral state is temporary and may be rebuilt or allowed to expire.

## Learning Objectives
- distinguish durable chat messages from ephemeral connection/presence state;
- design message ordering, fan-out and reconnect recovery;
- explain WebSocket delivery and its limitations;
- prevent duplicate poll votes and reservation oversell;
- model reservation holds, expiry and payment state transitions.

## Concept Coverage and Teaching Notes

### Message and reservation state
A chat message should have a stable message ID, conversation ID, sender, sequence or ordering token, creation time, content and moderation/deletion state. Persist the message before acknowledging it as durable. A separate delivery event can fan it out to connected participants. If the process crashes after persistence but before fan-out, a worker or replay mechanism must still deliver it. If the message is sent to clients before persistence and the server then fails, users may see a message that is lost after reconnect.

Not every chat-related field is durable. Typing indicators, online presence and transient connection heartbeats can be ephemeral with a TTL. Message history, membership changes, permissions, read cursors and moderation actions often require durable records. Decide retention, edit/delete semantics, attachment storage, encryption and search based on the product.

A reservation is not merely a row labelled reserved. Model a lifecycle: AVAILABLE → HELD → CONFIRMED or EXPIRED/CANCELLED. A hold temporarily reduces capacity for a specific user or checkout attempt. It needs an expiry timestamp, an idempotency key and an explicit transition policy. A payment can be authorized, captured, failed or uncertain; reservation state must not assume a network timeout means payment failure.

### Real-time delivery and presence
WebSocket provides a persistent bidirectional communication channel over a TCP connection after an opening handshake. It is useful for chat events, presence updates and low-latency notifications. The connection can close because of network changes, proxies, deployments, mobile sleep or server restarts. Ping/Pong frames can help detect an unresponsive peer, but they do not prove that an application message was persisted or processed.

A real-time gateway maintains connection state, authenticates connection setup, authorizes conversation subscriptions and routes events to connected clients. It should have limits on connections, message size, send queue and fan-out. Backpressure matters: a slow client should not cause an unbounded in-memory queue. Disconnect or drop optional ephemeral events when necessary; durable messages must be recoverable through history/replay.

Presence is usually approximate. A user may have several devices or connections. Store connection leases with expiry and heartbeat, and derive online state from active leases. A short network interruption can briefly show offline; extending TTL reduces flapping but leaves stale presence longer. Presence should not be used as a correctness or authorization decision.

### Concurrency, uniqueness and oversell prevention
Concurrency occurs when two requests attempt to change the same logical state at nearly the same time. A poll should enforce one vote per eligible voter using a unique constraint on poll ID and voter ID (or equivalent idempotency rule). The server must validate poll state and authorization inside a transaction. Client-side disabling of the vote button is only a user-interface aid.

A reservation system must enforce remaining capacity atomically. For a small inventory table, a conditional update can decrement available seats only when the current value is sufficient. Alternatively, a row lock or serializable transaction can protect the invariant. A read-then-write sequence without atomic enforcement can oversell: two requests both observe one seat available and both create a reservation.

Hold expiry is a state transition, not a background-job assumption. When confirming a hold, check that it is still active and owned by the expected reservation/customer. When expiring it, use a conditional update so an old expiry job cannot release a hold that was already confirmed or extended. Use idempotency keys for retries and a unique reservation/payment relationship. Choose whether payment authorization happens before or after a seat hold; both orders have compensation implications.

### Reconnect, ordering and persistence
A reconnecting chat client needs a cursor such as last received conversation sequence or message ID. On reconnect, it authenticates, re-authorizes the conversation, resumes live subscription and requests messages after the cursor. The service replays persisted events and then continues live delivery without a gap. To avoid a race between replay and subscription, establish a high-water mark or use a protocol that buffers live events while history is fetched, then merge and deduplicate by message ID/sequence.

Per-conversation sequence numbers give a clear order, but allocating them can create a serialization point for a very active room. Timestamps alone do not guarantee a total order across servers because clocks can drift and events may arrive late. Decide whether the product needs strict per-room order, per-sender order or only an eventual display order. The server should document the guarantee.

A WebSocket message can be lost when a connection breaks, duplicated after reconnect or received out of order across concurrent publishers. Durable storage plus cursor-based replay repairs gaps. Message delivery semantics are separate from message processing: the client may receive a message but crash before marking it seen. Acknowledgements, read cursors and idempotent clients can improve user experience, but none should be confused with a database commit.

## Worked Example
**Scenario:** Design persistent group chat with reconnect.

Assume a conversation has 50,000 members, with up to 5,000 concurrently connected. The message is submitted by a connected user. The API authenticates the sender, verifies membership and permission to post, validates the payload and writes the message to durable storage. The transaction assigns a stable message ID and an ordering value for the conversation. It also writes a delivery/outbox event. After commit, a fan-out service publishes the message to relevant connection gateways and records delivery progress where required.

A client receives the message over WebSocket and stores its last processed sequence. If the client's network drops, presence eventually expires. On reconnect, the client authenticates again, rechecks membership, sends its last sequence and asks for missing messages. The server returns the durable gap, then resumes live events above the high-water mark. Duplicate deliveries are ignored by message ID; an event not yet delivered is replayed from the outbox or durable event log.

| Data | Durability | Recovery |
|---|---|---|
| Message content and ID | Durable | Load from conversation history |
| Conversation membership/roles | Durable | Re-check on reconnect |
| Last read cursor | Usually durable | Restore per user/device |
| Typing indicator | Ephemeral TTL | Recreate or let expire |
| Online presence | Ephemeral lease | Rebuild from live connections |
| WebSocket connection | Ephemeral | Reconnect and replay |

For a highly active group, avoid sending every event synchronously through one application process. Partition by conversation or gateway assignment, bound outbound queues and use durable fan-out so gateway restarts do not lose accepted messages. Large rooms may require batching, pagination or a separate high-fan-out strategy.

## Practical Activity
Design a poll or limited-seat reservation with safeguards. For a poll, define eligible voters, one-vote rule, unique constraint, update/change policy, close time and duplicate submission response. For reservations, define capacity, hold TTL, atomic decrement/lock, payment authorization/capture, expiry worker, idempotency, compensation and recovery. Include tests where two clients request the final seat concurrently, a hold expires during payment, a confirmation arrives after an expiry message and a retry repeats a vote.

## Common Mistakes and Misconceptions
- **Assume WebSocket guarantees persistence:** it is a transport connection; persist accepted messages and replay from durable state.
- **Allow oversell:** use an atomic capacity invariant, not a read-then-write check.
- **Use timestamps as the only ordering rule:** clock drift and concurrent publishers can reorder events.
- **Treat online presence as exact:** network partitions and mobile sleep create stale or ambiguous state.
- **Send before durable commit:** the client may observe a message that disappears after a crash.
- **Assume one delivery means one processing:** reconnect and retry can duplicate events; clients need stable IDs and deduplication.
- **Expire holds without checking current state:** a delayed expiry worker must not release a confirmed reservation.

## Knowledge Check With Answer Guidance
1. **Which chat data must be durable?** Message history, membership/permission changes and product-required read state; typing and heartbeat presence are usually ephemeral.
2. **How do reconnecting clients recover missed messages?** Present an authenticated cursor and fetch persisted events after it, then resume live delivery with a gap-free high-water-mark strategy.
3. **Why does WebSocket not guarantee persistence?** It provides transport over a connection; the server or client can disconnect before data is committed or processed.
4. **How do you prevent a duplicate poll vote?** Enforce a unique voter/poll relationship in the database and make retries return the original result.
5. **How do you prevent duplicate seat reservations?** Use an atomic conditional capacity update or suitable lock/transaction, unique idempotency keys and checked hold transitions.

## Assessment and Expected Learning Outcome
Submit a chat architecture with durable/ephemeral state, a message sequence and reconnect flow, plus a poll or reservation correctness model. A strong design defines ordering guarantees, fan-out and backpressure, verifies membership on reconnect and proves its capacity or vote invariant under concurrent retries.

## Glossary
- **WebSocket:** Bidirectional communication protocol over a persistent connection.
- **Presence:** Approximate information about whether a user or device is connected.
- **Cursor:** Position in an ordered event or message stream.
- **High-water mark:** Boundary identifying events included in a replay snapshot.
- **Backpressure:** Limiting or slowing producers when consumers cannot keep up.
- **Idempotency:** Repeating the same logical operation does not create additional effects.
- **Hold:** Temporary reservation of capacity before final confirmation.
- **Oversell:** Confirming more reservations than available capacity.

## Further Reading
- RFC 6455, The WebSocket Protocol: https://www.rfc-editor.org/rfc/rfc6455
- PostgreSQL Unique Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL Explicit Locking: https://www.postgresql.org/docs/current/explicit-locking.html
- AWS Prescriptive Guidance, Transactional Outbox Pattern: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
- Google Cloud Architecture, Real-Time Communication: https://cloud.google.com/architecture

## Topic-Specific Visual
![Design Chat, Polling and Reservation Workflows: Interaction state from user action to durable state and delivery.](../assets/svg/04-design-chat-polling-and-reservation-workflows.svg)

**Figure 20.4:** Trace user action to authorization and durable state before live delivery. Use the reconnect path to distinguish persisted messages from ephemeral connection state, and the reservation path to locate the atomic capacity invariant.

## Status
Manuscript drafted; subject-matter review, reference/link validation, SVG XML/render inspection and repository checks remain outstanding. Unpublished.
