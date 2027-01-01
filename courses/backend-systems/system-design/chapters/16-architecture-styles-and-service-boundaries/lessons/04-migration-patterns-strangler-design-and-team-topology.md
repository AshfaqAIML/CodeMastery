---
lesson_id: SYSTEM-DESIGN-CH16-L04
title: "Migration Patterns, Strangler Design and Team Topology"
chapter_id: SYSTEM-DESIGN-CH16
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 4
tags: "system-design,architecture,backend,scalability"
---

# Migration Patterns, Strangler Design and Team Topology

## Lesson Summary

Architecture migration is a controlled change to a running system, not a rewrite followed by a hopeful launch. This lesson uses a legacy notification module as the worked example and plans an incremental extraction through a routing seam, data backfill, compatibility period and measured cutover. It also connects module and service ownership to team boundaries, including the influence described by Conway's Law.

## Prerequisites

You should understand architecture styles from Lesson 16.1, data ownership from Lesson 16.2, service contracts from Lesson 16.3, and schema evolution/expand-contract from Chapter 6. Familiarity with queues and operational recovery helps, but the lesson defines the migration terms and explains the risks of dual-running old and new paths.

## Learning Objectives

By the end of this lesson, you should be able to:
- explain the strangler pattern and identify a safe routing seam;
- plan compatibility, backfill, reconciliation and cutover for a data-owning component;
- apply expand-contract to schema and API changes across independently deployed versions;
- define rollback conditions and evidence for each migration stage;
- evaluate how team ownership and communication topology affect service boundaries.

## Concept Coverage and Teaching Notes

### Modernisation is a sequence of reversible decisions

Replacing a mature application is risky because it contains years of business rules, data, integrations and operational knowledge. A rewrite attempts to recreate all of that before users can receive value. It also delays learning: teams discover hidden behaviours late, when migration has become expensive.

An incremental migration keeps the existing system working while new capabilities are introduced behind controlled boundaries. The **strangler fig pattern** is a migration approach in which a new system gradually takes over selected responsibilities from a legacy application. A routing seam directs each request or capability to the old or new implementation. As coverage moves, the legacy surface shrinks until it can be retired.

A seam may be an API gateway, reverse proxy, facade, feature flag, application router or explicit module interface. Choose the narrowest seam that can route safely and be observed. The new implementation should initially handle one well-understood capability, not an arbitrary technical layer.

## Choose a migration slice

A good first slice has:
- a clear business capability and owner;
- limited dependencies on legacy internals;
- observable inputs and outputs;
- a way to compare old and new behaviour;
- manageable data ownership;
- a rollback or traffic-switching plan.

Notifications are often a reasonable candidate because the monolith can emit a durable notification request and a new worker can own delivery. Reporting may also be a candidate if it can consume approved events or a read replica. Checkout and ledger logic are riskier first candidates because correctness and transactional invariants are central.

Before extracting, map dependencies. Identify which code calls the capability, which tables it reads/writes, scheduled jobs, reports, admin tools, external integrations and failure/retry behaviour. A code-level class boundary is not enough if multiple processes write the same tables.

## Routing seam and strangler workflow

A practical migration can follow these steps:

1. **Baseline:** measure current behaviour, latency, errors, throughput, cost and business outcomes. Capture representative test cases.
2. **Define ownership:** document the capability boundary, data owner, API/event contract and operational owner.
3. **Build the new path:** implement the new capability behind a stable interface. Keep the legacy path available.
4. **Shadow or compare:** where safe, send a copy of eligible inputs to the new implementation without allowing it to create external side effects. Compare results and log differences.
5. **Canary:** route a small, controlled share of real traffic to the new path. Monitor business correctness, latency, error rate and resource use.
6. **Expand:** increase traffic in measured steps after thresholds are met.
7. **Retire:** stop old writes and jobs, verify no remaining consumers, archive required records and remove obsolete code only after a defined observation period.

Shadow mode requires care. A second payment or email send is not a harmless comparison. The shadow implementation should be read-only, use a fake provider or suppress side effects. A canary should be reversible and should not split ownership of a record unpredictably.

## Data migration and backfill

Data migration is often harder than moving code. A **backfill** populates a new store or projection with historical records. Define source of truth, selection criteria, transformations, identity mapping, ordering, deletion handling, validation and restartability.

A robust migration plan includes:
- a repeatable extraction query or change stream;
- deterministic transformations with versioned logic;
- idempotent writes so a batch can safely rerun;
- checkpoints and progress metrics;
- counts, checksums and business-level reconciliation;
- a plan for updates occurring while the backfill runs;
- handling of deletes and late-arriving changes;
- a cutover condition and rollback strategy.

One common sequence is snapshot plus change capture. First take a consistent snapshot at a known position. Load historical data into the new store. Then replay changes after that position. Continue until lag is small and validation passes. At cutover, briefly coordinate writes or use a well-defined change-log position so no update is lost. Exact mechanics depend on database and replication support.

Avoid uncontrolled dual writes where the old and new stores are updated independently by application code. One write may succeed while the other fails, leaving inconsistent records. Prefer a single authoritative writer and an outbox/change-data-capture pipeline. If temporary dual writing is unavoidable, make it time-limited, observable, idempotent and accompanied by reconciliation.

## Expand-contract schema changes

The **expand-contract** pattern enables compatible schema evolution across versions that overlap during deployment.

- **Expand:** add the new column/table/field or endpoint without removing the old one. Make the change safe for the current version.
- **Migrate:** deploy code that can read old and new forms as needed; backfill historical data; verify consistency.
- **Switch:** move reads and writes to the new representation under controlled rollout.
- **Contract:** only after all consumers have moved, remove the old field, table or contract.

For example, a notification service changes recipient_address to destination. First add destination as optional. Deploy readers that understand both. Backfill destination from recipient_address. Deploy writers that populate destination. Verify all consumers use it. Then remove recipient_address in a later release. Do not combine schema deletion and code rollout into one risky step.

## Conway's Law and team topology

Conway's Law is the observation that system designs tend to reflect the communication structures of the organizations that build them. If every change requires coordination across UI, database and infrastructure teams, the architecture may mirror those technical silos. A team organized around a business capability can often own its interface, data, deployment and operations more coherently.

This does not mean the org chart mechanically determines the architecture. Teams should be designed intentionally around domain boundaries and cognitive load. A **stream-aligned team** owns a continuous flow of value for a business domain. A **platform team** provides reusable internal capabilities that reduce cognitive load. An **enabling team** helps other teams gain skills or adopt practices. A **complicated-subsystem team** owns a specialist area requiring deep expertise. These patterns are useful vocabulary, not rigid boxes.

A service boundary that requires five teams to coordinate every change is not truly autonomous. Conversely, splitting a team for every tiny service creates excessive handoffs. Align ownership to coherent capabilities and keep platform abstractions self-service where possible.

## Worked Example

A legacy commerce monolith currently creates email and SMS notifications directly after order changes. The team wants an independently scalable notification capability. First, identify all notification triggers, templates, consent rules, delivery providers, retry behaviour and audit requirements. The monolith remains the source of business decisions; it writes a NotificationRequested record to its outbox in the same transaction as the order change.

The new notification worker consumes the event, checks the stable event ID for duplicates, resolves recipient preferences through an explicit contract, selects a template and calls the provider. It records attempt state and emits NotificationDelivered or NotificationFailed. Initially, the team can shadow-validate rendering without sending messages. Then it routes a small subset of non-critical notifications to the new worker, compares delivery outcomes, and gradually increases traffic.

The cutover must prevent both systems from sending the same message. Define one owner for each notification category and an explicit switch point. Keep an audit trail and a way to replay failed events. If the new service fails, messages remain queued and can be retried; the order workflow need not block on email delivery.

## Practical Activity

Create a staged migration plan for a reporting capability. Identify source tables/events, consumers, data classification, new owner, backfill method, change-capture mechanism, validation rules, canary stages, rollback trigger, and retirement criteria. Include a timeline with explicit go/no-go gates and name the team responsible for each step.

## Common Mistakes and Misconceptions

- **Rewrite everything first.** This postpones value and concentrates migration risk. Prefer small, reversible slices.
- **Dual-write indefinitely.** Two independent sources of truth drift. Make dual-write temporary and reconcile continuously.
- **Shadow traffic can always be duplicated.** Side effects such as charges and emails must be suppressed or simulated.
- **A successful row count proves migration correctness.** Counts do not detect wrong mappings, missing relationships or incorrect business meaning. Validate aggregates and sampled records too.
- **Cutover means DNS changed.** Routing is only one part; data ownership, write authority, jobs and consumers must also move.
- **Conway's Law means reorganize every team.** Use it as a design observation; change team boundaries when it reduces coordination and supports ownership.

## Knowledge Check With Answer Guidance

1. **What makes strangler migration incremental?** Requests or capabilities move through a controlled seam in stages while the old system remains available.
2. **Why is data cutover difficult?** Writes continue during backfill, and updates/deletes must be captured and reconciled without loss or duplication.
3. **Why use expand-contract?** Old and new application versions can coexist while schema changes are introduced and adopted safely.
4. **Why avoid indefinite dual-write?** Independent writes can partially fail and create divergent sources of truth.
5. **How does team topology affect architecture?** Communication and ownership structures influence coupling, deployment coordination and service boundaries.

## Assessment and Expected Learning Outcome

Submit a migration decision record and staged plan for reporting or notifications. Include baseline metrics, seam, data ownership, backfill and change capture, compatibility stages, canary/rollback, operational ownership and decommission conditions.

**Rubric:** slice selection and risk 20%; routing and rollout 20%; data migration correctness 25%; expand-contract and rollback 20%; team ownership 15%.

## Glossary

- **Strangler fig pattern:** incremental replacement of legacy capabilities through controlled routing.
- **Routing seam:** boundary that directs requests to old or new implementation.
- **Backfill:** loading historical data into a new store or projection.
- **Change data capture (CDC):** recording and propagating database changes.
- **Canary release:** gradual rollout to a small portion of traffic.
- **Shadow traffic:** copied requests used to compare behaviour without serving the real response.
- **Expand-contract:** compatible schema change sequence of add, migrate, switch and remove.
- **Dual write:** application writes to two stores independently.
- **Conway's Law:** system structure tends to reflect organizational communication structures.
- **Stream-aligned team:** team responsible for a continuous business value stream.

## Further Reading

- [AWS Prescriptive Guidance: Strangler fig pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html)
- [AWS: Decomposing monoliths into microservices](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/overview.html)
- [Microsoft: Domain analysis and Conway's Law](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis)
- [Martin Fowler: Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html)
- [Martin Fowler: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html)

## Topic-Specific Visual

![Migration Patterns, Strangler Design and Team Topology.](../assets/svg/04-migration-patterns-strangler-design-and-team-topology.svg)

**Figure 16.4:** Migration Patterns, Strangler Design and Team Topology — dedicated visual supplied with the chapter specification.

## Status

- Specification: in-progress.
- Learner-facing manuscript: drafted; awaiting subject-matter and technical review.
- Publication: false.
- Website integration and live verification: not performed.
