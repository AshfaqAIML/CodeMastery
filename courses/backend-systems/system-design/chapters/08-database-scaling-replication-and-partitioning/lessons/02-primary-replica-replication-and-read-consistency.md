---
lesson_id: SYSTEM-DESIGN-CH08-L02
title: "Primary/Replica Replication and Read Consistency"
chapter_id: SYSTEM-DESIGN-CH08
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 40
order: 2
tags: "system-design,architecture,backend,scalability"
---

# Primary/Replica Replication and Read Consistency

## Lesson Summary

Replication copies committed database changes from a primary to one or more replicas. It can improve read capacity and recovery options, but it also creates a time gap and a routing decision: which reads can safely use a replica?

## Why This Lesson Matters

A user may save a profile photo successfully and then see the old photo after refreshing. The write succeeded on the primary, but the next read reached a replica that had not applied the change. Replication is therefore not only an infrastructure topic; it changes what a user can observe.

## Prerequisites

Understand transactions and commit from Chapter 6, database logs and indexes from Chapter 7, and the bottleneck decision tree from Lesson 8.1. A primary is the node that accepts the authoritative writes in this single-writer topology. A replica follows the primary's changes and may serve read-only requests.

## Learning Objectives

By the end of this lesson, you should be able to:

- describe primary and replica responsibilities;
- explain how a replication log carries committed changes;
- compare synchronous and asynchronous replication without assuming one is universally safer;
- explain replication lag and read-your-own-writes;
- route profile, analytics and checkout-confirmation reads according to consistency needs.

## The Primary and Replica Roles

In a primary/replica design, the primary accepts writes and establishes the order in which those writes commit. A replica receives the ordered changes and applies them to its own copy. Applications may send all writes to the primary and distribute eligible reads across replicas.

The separation is important: two machines containing similar data are not automatically interchangeable. The primary decides whether a transaction commits. A replica can only serve the changes it has received and applied. Some products support multiple writers or more complex topologies, but do not assume that behavior from a primary/replica diagram.

A practical deployment might include one primary and two read replicas. The replicas are not independent sources of truth. They are copies that can be used for read scaling, reporting, failover or recovery according to the database product's guarantees and the system's operational policy.

## The Replication Log: Transfer Changes, Not Just Table Copies

Many databases record changes in a durable log. In PostgreSQL, the Write-Ahead Log (WAL) records changes needed for recovery and replication. A streaming standby receives WAL records and replays them so its stored state advances toward the primary.

Conceptually:

1. A transaction modifies rows on the primary.
2. The primary writes the relevant change records to its log.
3. The transaction commits according to the configured durability rules.
4. The primary sends log records to the standby.
5. The standby receives and replays them.
6. Queries on the standby can see changes only after the relevant records have been applied and are visible.

This is different from copying the entire database after every write. The log describes an ordered stream of changes. Real products differ in their log formats, transport, apply pipeline and acknowledgement settings. PostgreSQL's streaming replication is based on WAL; other databases use their own mechanisms.

The log also supports recovery. The same write-ahead principle helps ensure that changes can be reconstructed after a crash. Replication and crash recovery are related but distinct concerns: keeping another node up to date does not replace backups or tested restore procedures.

## Synchronous and Asynchronous Replication

With asynchronous replication, the primary can acknowledge a commit without waiting for a standby to confirm that the change has been received or applied. This keeps the write path less dependent on network round trips to replicas. The cost is a possible freshness gap: a replica can lag, and a failover may lose transactions that had committed on the old primary but had not reached the promoted standby.

With synchronous replication, the primary waits for an acknowledgement from a configured synchronous standby before reporting a commit as successful. The exact acknowledgement level matters. An acknowledgement that the standby has written data is not identical to one that it has replayed the data and made it query-visible. PostgreSQL exposes different synchronous commit acknowledgement levels; other products expose different configuration choices.

Synchronous replication can reduce the window in which an acknowledged commit is absent from the standby, but it increases commit latency and ties write availability to the required acknowledgement path. If the synchronous standby or network is unavailable, writes may block or fail according to configuration. It is not accurate to say that every synchronous setup waits for every replica or that every failure can never lose data.

Use asynchronous replication when lower write latency and scale matter and the application can tolerate a bounded freshness gap. Consider synchronous acknowledgement when the data-loss objective justifies its latency and availability cost. Define what the product means by a successful write before choosing.

## Replication Lag: A User-Visible Time Gap

Replication lag is the delay between a change becoming committed on the primary and becoming available on a replica. Lag may be described as elapsed time, unapplied log bytes, or a position difference. Those measures are related but not interchangeable. A quiet system can show a large time difference for harmless reasons, while a busy system can build a dangerous apply queue quickly.

Common causes include a burst of writes, slow network transfer, a replica with insufficient CPU or I/O, long-running queries that delay cleanup or replay, and storage pressure. Monitor both transport and apply progress, not just a single wall-clock timestamp.

Consider a profile update:

- At 10:00:00.000, a user changes a display name.
- At 10:00:00.030, the primary commits the transaction and returns success.
- At 10:00:00.050, the browser refreshes.
- At 10:00:00.050, the selected replica has only applied changes up to 09:59:59.900.
- The response contains the old name.

The database did not reverse the update. The read was served from a copy that had not caught up. From the user's perspective, however, the product appears broken.

## Session Consistency and Read-Your-Own-Writes

Read-your-own-writes means that after a user successfully changes a value, their later reads in that interaction should not show an older value. It is a session-level guarantee; it does not necessarily mean every user worldwide sees the new value at the same instant.

Several routing strategies are available:

- **Primary pinning:** Route a user's reads to the primary for a short period after a write. This is simple but sends more traffic to the primary.
- **Version or position token:** Return a write version or log position and only use a replica that has reached that point. This is precise when the database exposes a reliable token and the router understands it.
- **Wait for freshness:** The application waits until a selected replica has applied the required change, subject to a strict timeout. This can increase latency or fail under lag.
- **Session affinity:** Keep an interaction on a consistency-aware route. Affinity alone is not enough unless the chosen node is known to have the necessary change.

If the freshness condition cannot be met promptly, fall back to the primary or return a clear retryable response. Do not wait indefinitely.

## Worked Example: Route the Profile, Analytics and Checkout Reads

A SaaS product has one primary and two asynchronous read replicas. The application exposes three read paths:

| Read path | User expectation | Suitable route | Reason |
|---|---|---|---|
| Profile immediately after save | Read-your-own-writes | Primary, or a replica proven fresh enough | A stale profile is visible and confusing |
| Weekly usage dashboard | Eventual freshness is acceptable | Replica or analytical copy | Small delay is acceptable if shown clearly |
| Checkout confirmation after payment | Must reflect authoritative committed order/payment state | Primary or a consistency-checked path | A stale result could show the wrong order state |

Assume the analytics dashboard can be 30 seconds behind, while profile and checkout confirmation require immediate session freshness. The routing rule should state this explicitly. It should not be based only on HTTP method: a GET can still require a read-your-own-writes guarantee.

A replica with 500 milliseconds of lag may be acceptable for a dashboard but unacceptable for checkout confirmation. A replica's lag is a policy input, not a universal pass/fail number.

## Read Routing and Failure Handling

![Primary/Replica Replication and Read Consistency: Primary commits ordered log records, replicas receive and apply them, and the router chooses a source using freshness requirements.](../assets/svg/02-primary-replica-replication-and-read-consistency.svg)

**Figure 8.2:** The replication path and the read-routing policy are separate decisions. A replica can be healthy as a server while still being too stale for a particular read.

A production routing policy should include:

- a health check that distinguishes connection availability from replication freshness;
- a lag threshold for workloads that can use replicas;
- a primary fallback for consistency-critical sessions;
- timeouts and bounded retries;
- failover rules that prevent two primaries from accepting writes at once;
- monitoring for replica apply delay and client-visible stale-read incidents.

Failover is not simply changing a DNS record. The old primary must be fenced or otherwise prevented from accepting conflicting writes, and the new primary must be selected according to the database's failover and durability design. A split-brain situation, where two nodes both accept authoritative writes, can create conflicting histories.

## Practical Activity: Design Read Routing

Create a routing table for profile updates, product catalogue pages, analytics reports, order status and checkout confirmation. For each path, record whether it may read from a replica, the maximum acceptable freshness gap, the fallback behavior and the user-visible consequence of stale data.

Then draw a sequence for an update followed immediately by a read. Include the primary commit, log transfer, replica apply, routing check and timeout/fallback behavior.

**Expected artefact:** A routing diagram and a one-page consistency policy. State which guarantees are session-level and which are global.

## Common Mistakes and Misconceptions

- **Assume replicas are current.** Replication is a process with transfer and apply stages. Monitor lag and make the router freshness-aware.
- **Read critical values from replicas without a policy.** A GET request is not automatically safe for stale reads. Checkout, balances and user-visible confirmation often need stronger rules than analytics.
- **Treat synchronous as a magic word.** The acknowledgement point, failure handling and quorum/topology determine the guarantee. Read the actual database configuration.
- **Treat replication as backup.** Replication can copy accidental deletion or corruption. Keep independent backups and test restores.
- **Fail over without fencing.** Two writable primaries can create divergent histories. Make authority and failover ownership explicit.

## Knowledge Check With Answer Guidance

1. **What is replication lag?** The time or progress gap between a primary's committed changes and the point those changes are received/applied on a replica. State which measurement is being used.
2. **When should a read use the primary?** When the product requires immediate visibility of a recent write, the replica cannot prove that it has reached the required version, or the data is too critical for the allowed stale-read policy.
3. **What is the main asynchronous replication trade-off?** Lower commit-path dependence on replica acknowledgement in exchange for a possible stale-read window and potential loss of unreplicated transactions during failover.
4. **Does synchronous replication always mean every replica has replayed every write before commit?** No. It depends on which standbys are synchronous and what acknowledgement level is configured.

## Assessment and Expected Learning Outcome

Submit the routing table and sequence diagram. Your explanation must distinguish commit acknowledgement from replica visibility, define a stale-read policy and describe how failover avoids split-brain. A correct answer does not claim that one consistency level is best for every request.

## Glossary

- **Primary:** The authoritative writer in a single-primary topology.
- **Replica/standby:** A node that receives and applies changes from another node.
- **Replication log:** An ordered record stream used to transfer or reconstruct data changes.
- **Synchronous replication:** A mode in which commit acknowledgement waits for a configured replica acknowledgement.
- **Asynchronous replication:** A mode where primary commit does not wait for the replica acknowledgement.
- **Replication lag:** The delay or progress gap between primary changes and replica availability.
- **Read-your-own-writes:** A guarantee that a session's reads do not hide writes it has already successfully made.

## Further Reading

- [PostgreSQL 18: High Availability, Load Balancing, and Replication](https://www.postgresql.org/docs/18/high-availability.html) — primary/standby roles and replication choices.
- [PostgreSQL 18: Warm Standby and Streaming Replication](https://www.postgresql.org/docs/18/warm-standby.html) — WAL streaming, synchronous and asynchronous behavior.
- [PostgreSQL 18: Replication Configuration](https://www.postgresql.org/docs/18/runtime-config-replication.html) — configuration details and acknowledgement settings.

## Status

- Specification: retained from the approved curriculum.
- Learner-facing manuscript: drafted; subject-matter and repository review remain.
- Publication: not published; website integration has not been performed.
