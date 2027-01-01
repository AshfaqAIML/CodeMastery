---
lesson_id: SYSTEM-DESIGN-CH13-L02
title: "Consistency Guarantees and Session Semantics"
chapter_id: SYSTEM-DESIGN-CH13
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability"
---

# Consistency Guarantees and Session Semantics

## Lesson Summary
Consistency is about which observations a system permits when operations overlap or data is replicated. This lesson turns abstract guarantees into histories that can be checked, then chooses different guarantees for balances, likes, comments and settings.

## Prerequisites
Review replicas and lag, linearizability, eventual consistency, read-your-writes and monotonic reads from Chapter 12. Here the focus is comparing histories and making product-level choices rather than repeating the basic definitions.

## Learning Objectives
- describe a system's consistency guarantee in terms of allowed observations;
- distinguish linearizability from sequential consistency and eventual convergence;
- identify read-your-writes and monotonic-read session guarantees;
- classify simple operation histories;
- select a guarantee according to the cost of stale or reordered observations.

## Why This Lesson Matters
A user may update a profile setting and immediately see the old value, or transfer money and briefly see a balance that appears to reverse. Both involve stale observations, but the acceptable behavior differs. A system design should say what a user can observe, not merely state that it uses replicas.

## Histories: Operations and Observations
A **history** is a record of operations, their invocation and response, and the order in which they occur. A read returns a value; a write changes a value. Two operations are concurrent if neither completes before the other begins. A consistency model defines which histories are allowed.

Consider a register initially set to 0. Client A writes 1 and receives success. Later, client B begins a read and receives 0. If the read starts after the completed write, this violates linearizability: the system is behaving as though the completed write had not happened. It may still be possible under weaker models if the operations overlap or the model permits different replica observations.

## Linearizability
**Linearizability** requires each operation to appear as if it took effect at one instant between its invocation and response, while preserving real-time order for non-overlapping operations. If write X completes before read Y begins, Y must reflect X or a later write in the linearized order.

This is a useful mental model for inventory allocation, account balance reads, uniqueness claims and other operations where a user expects a completed action to be visible to subsequent users. It can require coordination between replicas and may increase latency or reduce availability during network problems.

Do not infer linearizability from the fact that a database has replicas or uses a leader. The complete read/write path and failover behavior must uphold the guarantee. A read from a lagging follower can violate read-after-write expectations even when writes go through a primary.

## Sequential Consistency
**Sequential consistency** requires operations to appear in one total order that preserves each individual process's program order. Unlike linearizability, that global order need not preserve real-time order between different clients.

For example, Client A writes setting X=1 and receives a response. Client B then starts a read and may still observe X=0 under a sequentially consistent history if the global order places B's read before A's write, provided the per-client program orders are preserved. This can surprise users because the real-time relation is not enforced.

Linearizability is therefore stronger: it combines a sequential order with real-time constraints. Do not treat these terms as synonyms.

## Eventual Convergence
**Eventual consistency** describes a system in which, if updates stop and communication/reconciliation continue successfully, replicas eventually converge to a consistent value or state under the system's conflict-resolution rules. It does not promise a fixed convergence time, immediate read-your-writes, or that every intermediate value is visible.

This can suit likes, view counters, recommendation signals or social reactions where brief disagreement is acceptable. It is dangerous to use as a vague excuse for unbounded staleness. Define a freshness objective, conflict policy and behavior when replication is delayed. A counter that loses increments is not correct merely because it is eventually consistent.

## Session Guarantees
A **session** is a sequence of operations associated with one user, device or logical client.

- **Read-your-writes:** after a client successfully writes a value, its later reads in the same session do not return an older value.
- **Monotonic reads:** once a session has observed a value/version, later reads in that session do not move backward to an older version.
- **Monotonic writes:** writes from one session are applied in their issue order.
- **Writes-follow-reads:** a write is ordered after the reads that informed it.

These guarantees can be implemented through sticky routing to a sufficiently fresh replica, version tokens, session metadata, primary reads after writes, or server-side tracking. Sticky routing alone is not enough if a replica can still lag or fail over to an older state.

## Worked Example: Balance, Likes, Comments and Settings
Classify each domain by the harm caused by stale reads:

| Domain | Likely requirement | Reason |
|---|---|---|
| Available balance used to authorize spending | Strong/linearizable decision at the authoritative write boundary | Stale balance can permit overspending |
| Like count | Eventual convergence often acceptable | A short delay in aggregate count is usually tolerable |
| Comment creation | Durable write plus read-your-writes for author | Author should see a comment after successful submission |
| Privacy setting | Strong update semantics and read-your-writes | Old privacy behavior can expose data unexpectedly |

The table is a starting hypothesis, not a universal rule. A payment display may be slightly stale while the authorization decision remains strongly protected. A like count may need abuse-resistant deduplication even if its display is eventually consistent. A privacy setting may need to invalidate cached policy decisions quickly.

## How to Classify a History
For every example, write down:
1. initial value and all writes;
2. which operations overlap;
3. when each operation begins and completes;
4. what each read returns;
5. the guarantee being tested.

Then ask whether a legal total order exists. For linearizability, also preserve real-time precedence for non-overlapping operations. For sequential consistency, preserve each client's program order. For eventual convergence, examine the quiescent state and conflict-resolution result; do not use it to excuse a violated invariant.

## Practical Activity
Create four timelines: one linearizable history, one sequentially consistent but not linearizable history, one eventual-convergence example, and one session that violates monotonic reads. Label each operation's invocation and response. Explain why each history passes or fails the chosen model.

## Common Mistakes and Misconceptions
- **“Eventual consistency means it will be fast.”** It describes convergence behavior, not a latency bound. Define a separate freshness objective.
- **“A primary replica automatically makes reads linearizable.”** Read routing, commit acknowledgement, failover and stale caches matter.
- **“Sequential consistency preserves real time.”** It preserves each process's order, not necessarily cross-client real-time order.
- **“Sticky sessions solve consistency.”** They can improve session affinity but do not guarantee replica freshness or safe failover.

## Knowledge Check With Answer Guidance
1. **What does linearizability add over sequential consistency?** Real-time order for non-overlapping operations.
2. **What does monotonic reads prevent?** A session seeing a newer version and later being sent an older version.
3. **Why is eventual consistency not a latency guarantee?** It states eventual convergence under assumptions, not a maximum delay.
4. **Which guarantee should a like count use?** Often eventual convergence for display, with deduplicated updates and a separately protected source of truth.

## Assessment and Expected Learning Outcome
Submit a history table with at least six operations and classify it under linearizability and sequential consistency. State any session guarantee and explain the product impact of a stale observation. Answers must show the timeline, not only name the model.

## Glossary
- **History:** ordered record of invocations, responses and returned values.
- **Linearizability:** atomic-looking operations preserving real-time order.
- **Sequential consistency:** one total order preserving each process's program order.
- **Convergence:** replicas reaching a common state after updates cease.
- **Read-your-writes:** session sees its own successful writes.
- **Monotonic reads:** session does not move to an older observed version.

## Further Reading
- Herlihy and Wing, Linearizability: A Correctness Condition for Concurrent Objects: https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf
- PostgreSQL, Transaction isolation: https://www.postgresql.org/docs/current/transaction-iso.html
- Apache Cassandra, Guarantees: https://cassandra.apache.org/doc/latest/cassandra/architecture/guarantees.html
- Lamport, Time, Clocks, and the Ordering of Events in a Distributed System: https://lamport.azurewebsites.net/pubs/time-clocks.pdf

## Topic-Specific Visual
![History timeline comparing writes, concurrent updates, session reads and convergence.](../assets/svg/02-consistency-guarantees-and-session-semantics.svg)

## Status
- Manuscript: in-progress; unpublished.
- SVG: existing dedicated asset referenced.
- Review, link validation, XML/render validation and repository checks remain outstanding.
