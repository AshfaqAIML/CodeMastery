---
lesson_id: SYSTEM-DESIGN-CH12-L02
title: "Replication, Availability and Consistency Models"
chapter_id: SYSTEM-DESIGN-CH12
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 45
order: 2
tags: "system-design,distributed-systems,architecture,backend,consistency"
---

# Replication, Availability and Consistency Models

## Lesson Summary

Replication, Availability and Consistency Models is part of the distributed-systems foundation. This lesson connects the underlying mechanism to user-visible behavior, operational consequences and concrete design choices.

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

## Why copy data across nodes?

A **replica** is another copy of data maintained on a separate node or storage location. Replication can improve availability, support disaster recovery, place data closer to users and distribute read traffic. It also creates a new problem: copies must be updated and users may observe different versions at different times.

A single database primary may accept writes and send changes to read replicas. A multi-region database may accept writes in more than one location. A distributed cache may keep copies near application servers. These designs all replicate state, but they do not necessarily provide the same consistency guarantees.

Replication is not the same as backup. A replica can immediately copy accidental deletion, corruption or malicious writes. Backups provide a separate recovery point and retention strategy. A replica primarily helps keep service available or reduce read latency; a backup helps recover historical data.

## Primary/replica and replication lag

In a primary/replica design, the primary accepts writes and propagates them to replicas. Replication can be synchronous or asynchronous.

With synchronous replication, the write waits for acknowledgement from one or more replicas before the system reports success. This can strengthen durability or consistency guarantees, depending on the protocol, but adds latency and may reduce availability when a required replica cannot be reached.

With asynchronous replication, the primary can acknowledge a write before replicas have applied it. This often lowers write latency and allows progress during some replica outages, but a read from a lagging replica may return older data. The time or amount of unapplied changes is called **replication lag**.

Example: a user changes their display name from “Amina” to “Amina K.” The primary commits the update. A following profile read is routed to a replica that has not received the change. The user sees the old name. The write succeeded; the replica has not caught up.

A replication lag metric is useful but not sufficient. Measure the age of the newest unapplied change, replication queue size, apply rate and the impact on user-visible reads. A replica can be seconds behind during normal operation and minutes behind during an incident. The acceptable lag depends on the product contract.

## Consistency is a user-visible guarantee

A consistency model describes what values clients are allowed to observe when reads and writes occur across replicas. It is not simply “the database is correct” or “all copies are identical”.

**Strong consistency** is a broad phrase; specify the actual guarantee. A common strong guarantee is **linearizability**: each completed operation appears to take effect at one instant between its invocation and response, and operations respect real-time order. If a write completes before a later read begins, that read must reflect the write or a later one.

**Eventual consistency** means that if no new updates occur and communication/replication eventually succeeds, replicas will converge. It does not mean reads are random or that the system has no rules. A particular database may define conflict resolution, read repair, hinted handoff or consistency levels. Read the actual product contract.

Between these are useful guarantees:
- **Read-your-writes:** a client that has completed a write will subsequently observe that write or a later value.
- **Monotonic reads:** once a client has observed a version, later reads by that client will not move backward to an older version.
- **Monotonic writes:** a client's writes are applied in their issued order.
- **Causal consistency:** causally related operations are observed in an order that preserves their dependencies.

These guarantees can be scoped to a session, key, transaction or system. Do not assume a product provides them globally just because it offers a session token or routes reads to a preferred replica.

## A consistency example: social feed versus account balance

A social feed can often tolerate a short delay. If a user posts a comment, they should ideally see their own comment immediately, but another user may see it a moment later. A feed may use eventual consistency with read-your-writes for the author, plus a background fan-out process.

An account balance is more sensitive. A user should not spend money based on an old balance that ignores a completed debit. The system may require linearizable or serializable operations around the authoritative ledger and balance calculation, or it may use a carefully designed transactional account service. A stale read can create a financial decision error.

Do not infer that all financial reads must always use one specific database setting. The design depends on the invariant. A statement page may tolerate a brief delay if it labels pending entries accurately; an overdraft check or transfer authorization may require a stronger coordination boundary.

## Read routing and session guarantees

A common approach is to route writes to the primary and reads to replicas. This improves read capacity, but the next read after a write may land on a lagging replica.

Possible solutions include:
- route read-after-write traffic to the primary for a short period;
- use sticky session routing to a replica known to have applied the write;
- return a version or consistency token with the write and require subsequent reads to reach that version;
- wait until a replica has applied the relevant log position;
- expose pending state rather than pretending the replica is current.

Each option has costs. Primary reads increase load on the primary. Sticky routing can create uneven traffic and does not survive every failover. Waiting for a replica adds latency. A consistency token requires application and storage support.

A robust API contract can return the committed entity version or sequence. A later request includes a minimum version requirement. The read service either waits within a bounded deadline, routes to a sufficiently current replica or returns a clear retryable response. It should not silently return an older version if the caller requested read-your-writes.

## Availability and degraded behavior

Availability describes whether the system can respond to requests. The exact definition matters. In the CAP theorem, availability is a formal property about every request received by a non-failing node eventually receiving a non-error response. In service operations, teams also measure uptime and successful request rates against an SLO.

A system may remain available while returning stale but valid data. Another system may reject a write when it cannot coordinate with enough replicas. Both choices can be reasonable depending on the business invariant.

Degraded modes should be deliberate:
- serve cached public catalogue data when a recommendation service is down;
- accept a draft that will synchronize later, if conflict handling is defined;
- refuse a transfer if the authoritative balance cannot be checked;
- show an explicit “status delayed” state rather than a stale value presented as current.

The rule is not “always choose availability” or “always choose consistency”. Identify the invariant, the acceptable staleness window, and the consequence of serving or rejecting a request.

## Worked example: four product features

| Feature | Candidate guarantee | Reason | Degraded behavior |
|---|---|---|---|
| Social feed timeline | Eventual + read-your-writes for author | Small delays acceptable; author should see own post | Show local post as pending |
| Account transfer authorization | Strongly coordinated invariant | Must prevent conflicting debits/credits | Reject or defer when coordination unavailable |
| Product catalogue | Eventual consistency | Price/description propagation can tolerate bounded lag if policy allows | Serve last-known version with freshness label |
| Shopping cart quantity | Session or per-cart read-your-writes; conflict policy | User expects own changes to appear; concurrent edits need defined handling | Preserve pending local edits and reconcile |

The table is a starting point, not a universal prescription. For catalogue prices, legal and business requirements may require immediate correctness at checkout even if browsing is eventually consistent.

## Measuring and testing consistency

Do not monitor only replica health. Record replication lag, stale-read rate, read-your-writes violations, conflict frequency, repair backlog and failover behavior. Test with delayed replication, dropped links and replica restart. A useful test sequence is: write version 8, read from different replicas, record which version each returns, then restore connectivity and verify convergence.

For an invariant, define an assertion. For example: after a transfer response reports COMMITTED, a subsequent balance operation must not authorize a second debit using a version older than that commit. Test the application contract, not just that the database process is alive.

## Practical activity: consistency table and API contract

Choose four features from a social network, commerce app, banking app or collaboration tool. For each, state:
1. the invariant that must never be violated;
2. the maximum acceptable staleness;
3. whether read-your-writes or monotonic reads are required;
4. which replica or consistency token is used;
5. behavior when the required replica is unavailable;
6. how the user sees pending or delayed state.

Write a read-after-write API example using an entity version. Explain how the service satisfies a minimum-version read without silently returning older data.

## Common mistakes and misconceptions

- **Eventual consistency means no consistency.** It is a convergence guarantee under assumptions; a product may also provide session guarantees and defined conflict resolution.
- **A replica is a backup.** Replication can copy deletion and corruption. Backups require separate retention and restore testing.
- **Strong consistency is one universal setting.** Specify linearizability, serializability, read-your-writes or another concrete guarantee and its scope.
- **If the primary acknowledged a write, every replica can serve it.** Asynchronous replicas may still lag.
- **All features need the strongest guarantee.** Stronger coordination can increase latency and reduce availability; apply it to invariants that require it.

## Knowledge check with answer guidance

1. **What is replication lag?** Delay between a write becoming committed at its source and being applied/visible at a replica.
2. **What does read-your-writes guarantee?** A client that completed a write does not subsequently read a state older than that write, within the guarantee's scope.
3. **How does linearizability differ from eventual consistency?** Linearizability respects real-time order of completed operations; eventual consistency permits temporary divergence while promising convergence under stated conditions.
4. **Why can a social feed tolerate more staleness than a transfer authorization?** Feed freshness is often a user-experience preference; transfer authorization protects a financial invariant.
5. **Why is a replica not a backup?** It may reproduce unwanted changes immediately and may not preserve historical recovery points.

## Assessment and expected learning outcome

Submit a consistency table for four features, one read-after-write API contract and a failure-test plan. Justify each guarantee in terms of invariant, user-visible behavior, latency and degraded operation. A strong answer names the exact guarantee and scope rather than using “strong” or “eventual” as unexplained labels.

## Glossary

- **Replica:** Copy of data maintained on another node.
- **Replication lag:** Delay before a replica applies an update.
- **Linearizability:** Guarantee that operations appear to occur atomically in an order consistent with real-time completion.
- **Eventual consistency:** Replicas converge if updates stop and communication/repair eventually succeeds.
- **Read-your-writes:** A client sees its completed writes in subsequent reads.
- **Monotonic reads:** A client does not observe an older state after observing a newer one.
- **Causal consistency:** Preserves observation order for causally related operations.
- **Degraded mode:** Deliberately reduced behavior during dependency or coordination failure.
- **Consistency token:** Version or position used to require a read at least as fresh as a prior write.

## Further reading

- Apache Cassandra, Guarantees and CAP: https://cassandra.apache.org/doc/latest/cassandra/architecture/guarantees.html
- Google SRE Book, Managing Critical State: https://sre.google/sre-book/managing-critical-state/
- Designing Data-Intensive Applications, Martin Kleppmann (book).

## Topic-Specific Visual

![Replication, Availability and Consistency Models: Comparison of consistency guarantees and user-visible behavior across replicated copies.](../assets/svg/02-replication-availability-and-consistency-models.svg)

**Figure 12.2:** Comparison of consistency guarantees and user-visible behavior across replicated copies. Use the visual as a reasoning aid: identify each node, message path, state boundary and failure condition before explaining the outcome.

## Status

- Specification: complete; learner-facing manuscript drafted.
- Manuscript status: in-progress; unpublished.
- Subject-matter review and independent technical edit: outstanding.
- SVG XML parsing, rendered visual inspection, Markdown/link validation and repository checks: outstanding.
- Preview integration: outstanding; no live course seed or deployment content changed.
