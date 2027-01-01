---
lesson_id: SYSTEM-DESIGN-CH12-L04
title: "Network Partitions, CAP and Quorum Reasoning"
chapter_id: SYSTEM-DESIGN-CH12
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 4
tags: "system-design,distributed-systems,architecture,backend,consistency"
---

# Network Partitions, CAP and Quorum Reasoning

## Lesson Summary

Network Partitions, CAP and Quorum Reasoning is part of the distributed-systems foundation. This lesson connects the underlying mechanism to user-visible behavior, operational consequences and concrete design choices.

## Why This Lesson Matters

A distributed design must remain correct when nodes, links, clocks and replicas do not behave as one perfectly synchronized machine. This lesson develops the reasoning needed to make those failure boundaries explicit.

## Prerequisites

Review Chapter 11's message delivery and retry semantics, and Chapters 8–10's replication, caching, load balancing, health checks and backpressure. Specialist concepts are introduced below; no prior distributed-systems theory is assumed.

## Learning Objectives

By the end of the lesson, learners should be able to:
- explain the core concepts in simple, technically accurate language;
- trace the relevant request, data or control path;
- apply the concepts to the worked scenario and practical activity;
- identify limitations, trade-offs and failure modes;
- justify a design decision using explicit assumptions and guarantees.

## The partition problem

A network partition separates nodes that would normally exchange messages. Each side may still have healthy machines, storage and users. The question is not simply whether the system is “up”. The question is what guarantees it can preserve when coordination messages cannot cross the partition.

Imagine a three-replica inventory service. Two replicas can communicate with each other, while the third is isolated. Or imagine two data centres that cannot communicate at all. If both sides accept writes to the same limited resource, they may create conflicting outcomes. If one side refuses writes until coordination returns, some users cannot complete the operation.

This is the central trade-off explored by the CAP theorem.

## Define CAP precisely

CAP describes three properties of a distributed data store:
- **Consistency (C):** in the formal CAP definition, every read receives the most recent write or an error. This is commonly described in terms of linearizable behavior.
- **Availability (A):** every request received by a non-failing node eventually receives a non-error response.
- **Partition tolerance (P):** the system continues operating despite messages being lost or delayed between nodes.

The theorem says that when a network partition occurs, a distributed data store cannot guarantee both consistency and availability for all requests. It must choose which property to relax during the partition.

A common but misleading summary is “choose any two of three”. Real distributed systems cannot opt out of network partitions in the general case. The practical decision is what the system does when a partition occurs: reject or delay some requests to preserve a single consistent history, or answer more requests while allowing temporary divergence or stale results.

CAP is not a universal rating for an entire product. A database can provide different consistency levels for different operations. A service can be available for catalogue reads but reject financial writes. The behavior must be specified per operation and failure scenario.

## CP and AP behavior in a concrete example

Suppose two regions, East and West, each have a copy of a profile record.

**Consistency-first behavior (often called CP):** During a partition, only the side with the required quorum or authoritative leader accepts writes. The other side rejects or defers writes. The system sacrifices availability for those operations to avoid accepting conflicting updates.

**Availability-first behavior (often called AP):** Both sides continue accepting certain writes. Users can keep editing, but the two sides may diverge. When communication returns, the system must reconcile changes using versioning, conflict resolution, merge rules or user intervention.

Neither label means “always consistent” or “always available” under every failure. They describe a choice in the partition scenario, under a defined model. A design must also account for node crashes, storage loss, overload, client behavior and recovery.

## Shopping cart versus account balance

A shopping cart may permit temporary independent edits. If a user adds an item while offline, the client can store a pending operation and synchronize later. Concurrent additions may be merged. But quantity limits, promotions and inventory reservations need additional rules. “Accept everything” can create impossible cart states.

An account balance is different. If two regions independently accept transfers from the same account while partitioned, both may spend funds that only one authoritative balance can cover. A system that must prevent overdrafts should require coordination or reject/defer writes when it cannot establish the required authority. It may still serve clearly labeled stale statements, but it must not use them to authorize new transfers.

The design decision follows the invariant, not the product category. A cart checkout may require strong inventory reservation, while a cart draft can be eventually synchronized. A banking app may serve cached transaction history while rejecting a new transfer if the authoritative ledger is unreachable.

## Quorums and overlap

Quorum systems use a subset of replicas to accept or commit operations. A common majority quorum for N voting replicas is floor(N/2)+1. With three voters, a majority is two. With five, it is three.

Why does overlap matter? Any two majorities in the same fixed membership set intersect in at least one member. Consensus protocols use this property with persistent voting and protocol rules to prevent conflicting decisions from being committed by two disjoint majorities.

For a simplified read/write quorum model with N replicas:
- a write is acknowledged by W replicas;
- a read consults R replicas;
- if R + W > N, the read set and write set must overlap.

For example, with N=3, W=2 and R=2, the sets overlap by at least one replica. But this arithmetic is not a complete consistency protocol. The system still needs version comparison, conflict resolution, repair, write ordering and rules for concurrent writes. Some systems use quorum reads/writes with tunable consistency; others use consensus-backed replication. Do not assume the same formula means the same guarantee everywhere.

If the cluster has three voters and a partition splits it 2-to-1, the two-node side may retain majority and continue consensus operations. The one-node side cannot form a majority and must not independently commit conflicting state. If the partition is 1-to-1-to-1, no majority is available; writes requiring consensus stop.

## CAP is not PACELC

CAP focuses on the partition trade-off. In normal operation, distributed systems also face latency-versus-consistency choices. PACELC is a complementary way to describe this: if there is a partition (P), the system chooses between availability (A) and consistency (C); else (E), it chooses between latency (L) and consistency (C).

You do not need PACELC to apply CAP correctly, but it highlights a common oversight: stronger coordination may add latency even when no partition exists. A cross-region quorum write can be slower because it waits for remote acknowledgements. The system's normal-path design and partition behavior should both be measured.

## Recovery after a partition

Restoring connectivity does not automatically resolve divergent state. Recovery may require:
1. identify which writes were committed under the protocol;
2. compare replica log positions or entity versions;
3. repair lagging replicas;
4. reconcile concurrent writes according to explicit conflict rules;
5. verify invariants and audit records;
6. gradually restore traffic and monitor lag, errors and duplicate effects.

A system that accepted writes on both sides must define how conflicts are resolved. “Last write wins” based on wall-clock timestamps is easy to implement but can discard a valid update if clocks disagree. Use a reliable versioning/causality strategy or application-specific merge.

A system that rejected writes on one side must also provide a user experience for rejected work: retry after recovery, queue a draft locally, or route to the quorum side where policy allows. Do not claim that every request will eventually succeed; a client may abandon or duplicate a request.

## Worked example: three replicas and a partition

Let replicas A, B and C vote in one consensus group. The majority is two.

| Network state | Available voters | Can a majority commit? | Safe expected behavior |
|---|---:|---|---|
| All connected | 3 | Yes | Normal operation |
| A isolated; B and C connected | 2 on B/C side | Yes, on majority side | A must not independently commit |
| C isolated; A and B connected | 2 on A/B side | Yes, on majority side | C must not independently commit |
| All mutually isolated | 1 per side | No | Stop quorum-dependent writes |
| One node crashed; other two connected | 2 | Yes | Continue if remaining capacity is adequate |

The table assumes fixed membership, crash-failure model and a consensus protocol with majority voting. It does not describe every database or dynamic-membership configuration.

## Practical activity: partition decision record

Write a decision record for a regional profile service and a financial ledger. For each operation define:
- the authoritative state and invariant;
- whether reads can be stale and by how much;
- whether writes require quorum;
- behavior on each side of a partition;
- the user-visible response and retry rule;
- conflict resolution and recovery;
- metrics and alerts that demonstrate convergence.

Include a 3-node partition diagram and show the 2-to-1 and 1-to-1-to-1 cases. State the assumptions behind any quorum arithmetic. Explain why a read/write overlap formula is not, by itself, proof of linearizability.

## Common mistakes and misconceptions

- **CAP means permanently choose two of three.** The trade-off concerns behavior during a network partition; the practical decision is consistency versus availability for affected requests.
- **Partition tolerance is optional.** A real distributed network can lose or delay communication. Design the response to that condition.
- **AP means no consistency and CP means no availability.** These are shorthand labels for a partition-time trade-off, not complete product descriptions.
- **R + W > N guarantees linearizability.** It establishes set overlap under a simplified model; protocol, versions, concurrency and repair determine the actual guarantee.
- **A majority is always available.** A 2-to-1 partition has a majority side; a 1-to-1-to-1 split does not.
- **Connectivity restoration resolves conflicts automatically.** Divergent writes require reconciliation and invariant checks.

## Knowledge check with answer guidance

1. **What does CAP consistency mean?** The formal property is that each read returns the most recent write or an error; it is commonly associated with linearizability.
2. **What is the partition-time choice?** Preserve consistency by rejecting/delaying some requests, or preserve availability by responding while relaxing consistency for affected operations.
3. **Why can two majorities not be disjoint in a fixed membership set?** Each contains more than half of the members, so they must share at least one member.
4. **For N=3, R=2 and W=2, what does overlap arithmetic show?** A read set and write set must share at least one replica. Additional protocol rules are still needed for stronger guarantees.
5. **Why might a cart and ledger choose different partition behavior?** Their invariants differ. A draft cart can reconcile edits; a ledger must prevent conflicting financial state transitions.
6. **What is required after a partition heals?** Replica catch-up, conflict resolution where needed, invariant verification and controlled traffic restoration.

## Assessment and expected learning outcome

Submit the partition decision record, 3-node diagram and recovery plan. Your answer must define CAP accurately, show partition-specific behavior, state quorum assumptions, distinguish overlap from linearizability, and justify degraded behavior using business invariants.

## Glossary

- **Network partition:** Loss or severe delay of communication between groups of nodes.
- **CAP consistency:** Formal guarantee that reads return the latest write or an error.
- **CAP availability:** Every request to a non-failing node receives a non-error response.
- **Partition tolerance:** Continued operation despite lost or delayed messages between nodes.
- **CP behavior:** Partition-time choice favoring consistency over availability for affected requests.
- **AP behavior:** Partition-time choice favoring availability while allowing consistency to be relaxed.
- **Quorum:** Protocol-defined set of replica responses sufficient for an operation.
- **Majority quorum:** More than half of a fixed membership set.
- **Read/write overlap:** Condition where a read set and write set share at least one replica.
- **PACELC:** Model describing partition-time availability/consistency and normal-time latency/consistency trade-offs.
- **Conflict resolution:** Rules for reconciling concurrent or divergent updates.
- **Repair:** Process of bringing replicas back into agreement with authoritative or reconciled state.

## Further reading

- Apache Cassandra, Guarantees and CAP: https://cassandra.apache.org/doc/latest/cassandra/architecture/guarantees.html
- Google SRE Book, Managing Critical State: https://sre.google/sre-book/managing-critical-state/
- Cambridge Computer Science, Concurrent and Distributed Systems: https://www.cst.cam.ac.uk/teaching/2627/ConcDisSys/

## Topic-Specific Visual

![Network Partitions, CAP and Quorum Reasoning: Decision matrix showing rejection or potentially stale reads during a network split.](../assets/svg/04-network-partitions-cap-and-quorum-reasoning.svg)

**Figure 12.4:** Decision matrix showing rejection or potentially stale reads during a network split. Use the visual as a reasoning aid: identify each node, message path, state boundary and failure condition before explaining the outcome.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- SVG XML parsing, rendered visual inspection, Markdown/link validation and repository checks: outstanding.
- Preview integration: outstanding; no live course seed or deployment content changed.
