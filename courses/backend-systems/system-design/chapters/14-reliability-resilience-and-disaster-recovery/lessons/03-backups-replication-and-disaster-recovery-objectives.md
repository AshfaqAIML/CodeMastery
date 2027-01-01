---
lesson_id: SYSTEM-DESIGN-CH14-L03
title: "Backups, Replication and Disaster Recovery Objectives"
chapter_id: SYSTEM-DESIGN-CH14
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 40
order: 3
tags: "system-design,architecture,backend,scalability"
---

# Backups, Replication and Disaster Recovery Objectives

## Lesson Summary
Replication helps a service remain available when a component fails; backups help recover earlier, known-good data after deletion, corruption or compromise. Disaster recovery combines protected data, recoverable infrastructure, clear objectives and tested procedures.

## Prerequisites
Review replication and lag from Chapters 8 and 12, transactions and consistency from Chapter 13, and fault domains from Lesson 14.1.

## Learning Objectives
- Distinguish replication, backup, archive and point-in-time recovery.
- Explain why logical mistakes can propagate to replicas.
- Define and calculate recovery point objective (RPO) and recovery time objective (RTO).
- Compare backup/restore, pilot light, warm standby and active-active recovery.
- Write a restore runbook with verification and ownership.
- Identify data, configuration and operational dependencies required for recovery.

## Why This Lesson Matters
A database replica can help when a primary server fails. It may not help when an administrator accidentally deletes every order: the deletion can replicate to the standby. A backup preserves an earlier recovery point, but only a tested restore proves the business can use it. Availability and recoverability solve related but different problems.

## Replication Is Not a Backup
**Replication** copies changes from one system to another, often continuously. It can reduce downtime after a host failure and may provide read capacity. Synchronous replication waits for acknowledgement from a replica according to the database's commit policy; asynchronous replication acknowledges earlier and can leave a lag window.

Replication is not historical protection. If an authorized or malicious operation deletes data, corrupts rows or encrypts files, that change may propagate. Replicas can also share credentials, control planes and failure domains.

A **backup** is a retained copy from which data can be restored to a prior state. A **snapshot** captures a point-in-time view, subject to the storage system's consistency semantics. An **archive** preserves data for longer-term retention and compliance; it may not be optimized for fast operational restore.

Use both. Replication supports availability; isolated backups and recovery procedures protect against logical errors, operator mistakes, corruption and larger disasters.

## Backup Types and Point-in-Time Recovery
A full backup captures the selected data set. An incremental backup stores changes since a prior backup; a differential backup stores changes since the last full backup. The implementation varies by database and backup product.

**Point-in-time recovery (PITR)** restores a base backup and replays archived transaction logs or write-ahead logs until a chosen time or log position. It can recover to just before an accidental deletion, provided the base backup and all required logs are valid and available.

Example:
- A full backup completes at 02:00.
- Transaction logs are archived continuously.
- An accidental deletion occurs at 14:37.
- The operator restores the base backup in an isolated environment and replays logs up to 14:36:59.
- The restored database is checked before traffic is routed.

PITR is not instantaneous. Restore duration depends on data volume, storage throughput, log volume, database version, extensions, encryption keys and validation work. A backup catalog, retention policy and tested restore tooling are part of the design.

## Backup Integrity and Restore Verification
A backup job reporting success is not sufficient evidence of recoverability. Verification should include:
- checking backup completion and metadata;
- validating checksums or integrity information where supported;
- confirming encryption keys and credentials remain available;
- restoring into an isolated environment;
- running database consistency checks and application-level queries;
- checking row counts, critical records, constraints and application behavior;
- measuring elapsed restore time and recording failures.

Protect backup access separately from production credentials. Use immutable or deletion-protected copies where appropriate, restrict who can alter retention, encrypt data, monitor backup gaps and preserve recovery instructions outside the affected environment. The 3-2-1 principle—multiple copies, different media or systems, and at least one off-site copy—is a planning heuristic, not a substitute for threat modelling or restore testing.

## Recovery Objectives: RPO and RTO
**Recovery point objective (RPO)** is the maximum acceptable amount of data loss measured in time. If the business can lose at most 15 minutes of committed updates, the recovery design must preserve a point no older than 15 minutes at the disaster boundary.

**Recovery time objective (RTO)** is the maximum acceptable time to restore the required service after disruption. If checkout must return within 60 minutes, the full recovery path—not only server boot time—must fit inside that window.

Worked calculation:
- Last usable backup: 02:00.
- Failure: 18:00.
- No transaction-log archive: worst-case data loss can approach 16 hours.
- With archived logs every minute and verified shipping lag under two minutes, the achievable RPO may be around two minutes, subject to failure and archive assumptions.
- A 400 GB restore at a sustained 80 MB/s takes about 5,000 seconds, or 83 minutes, before log replay, validation, application startup and routing. A 60-minute RTO is not met by this restore path.

RPO is about data loss; RTO is about downtime. Both are business decisions constrained by technical capability and cost.

## Disaster-Recovery Strategies
Common strategies have increasing cost and operational complexity, with generally decreasing recovery time:

| Strategy | Normal state | Typical trade-off |
|---|---|---|
| Backup and restore | Copies retained; recovery environment provisioned when needed | Lowest running cost, usually longest RTO |
| Pilot light | Core data and minimal services maintained in recovery site | Faster than rebuilding everything; scale-out still required |
| Warm standby | Smaller but functional stack continuously running | Faster cutover; ongoing duplicate cost and drift risk |
| Multi-site active-active | Multiple sites serve live traffic | Potentially fastest recovery; complex data consistency, routing and operations |

These labels do not guarantee specific RPO or RTO. Actual performance depends on data replication, infrastructure readiness, quotas, DNS/client behavior, credentials, dependencies and tested procedures.

Regional failover also needs a **split-brain** policy. If both regions accept writes without safe coordination, they may diverge. Define which region is authoritative, how the old primary is fenced, how writes are reconciled and when failback is permitted. A failover is not complete when DNS changes; it is complete when the business workflow works and data correctness is verified.

## Worked Example: Recover Orders After Deletion and Regional Failure
Assume the order database has asynchronous cross-region replication with observed lag below 90 seconds, daily base backups, continuous transaction-log archiving to a separate protected account, a business RPO of five minutes and RTO of two hours.

For accidental deletion in the primary region, do not promote the replica blindly: the deletion may already have replicated. Restore a backup into an isolated environment, replay logs to just before deletion, validate critical orders and payment references, then decide whether to recover the whole database or selectively reconcile records.

For a full regional outage, activate the regional recovery runbook. Confirm disaster scope and authority to fail over, inspect replica/log positions, fence the old primary where possible, promote the recovery database, restore application secrets/configuration and route a controlled portion of traffic. Validate writes and reads, then increase traffic. When the old region returns, treat it as a replica until controlled resynchronization and failback are complete.

The same mechanism does not solve both incidents. Logical deletion calls for a historical recovery point; regional unavailability calls for a prepared recovery site.

## Practical Activity
Write a recovery runbook for an orders database. Include backup schedule, log archive interval, retention, RPO, RTO, key custody, isolated restore steps, validation queries, failover authority, routing changes, communications, abort conditions and evidence to capture. Estimate restore duration from data size and measured throughput.

## Common Mistakes and Misconceptions
- **Assuming replication prevents deletion.** Replication can copy the deletion. Use protected historical backups and PITR.
- **Calling an untested backup a recovery plan.** Restore, validate application behavior and measure elapsed time.
- **Setting RPO/RTO from available technology.** Start with business impact and derive the required architecture.
- **Failing over without fencing.** The old primary may return and accept writes, creating split brain.
- **Ignoring keys and configuration.** Data is not recoverable if encryption keys, network policy, secrets or application versions are unavailable.

## Knowledge Check With Answer Guidance
1. **How do RPO and RTO differ?** RPO limits acceptable data loss in time; RTO limits acceptable restoration time.
2. **What proves a backup is usable?** A successful restore plus integrity and application-level validation, measured against objectives.
3. **Why might a replica be the wrong source after deletion?** The deletion may have replicated; a historical backup and PITR are needed.
4. **A 600 GB restore runs at 100 MB/s. What is raw transfer time?** Approximately 6,000 seconds or 100 minutes, excluding replay and validation.

## Assessment and Expected Learning Outcome
Submit a recovery runbook and strategy decision. Show RPO/RTO calculations, restore-throughput estimate, recovery-site topology, data-validation steps, failover/fencing rules and a scheduled test plan. The selected design must meet stated objectives or explicitly identify the gap.

## Glossary
- **Replication:** copying changes to another system.
- **Backup:** retained copy for restoration.
- **PITR:** restore to a selected historical time or log position.
- **RPO:** maximum acceptable data-loss window.
- **RTO:** maximum acceptable restoration time.
- **Failover:** switching service to a recovery component or site.
- **Failback:** controlled return to the preferred site.
- **Immutable backup:** copy protected against modification/deletion for a defined period.

## Further Reading
- AWS Well-Architected, Plan for Disaster Recovery: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/plan-for-disaster-recovery-dr.html
- AWS Prescriptive Guidance, Define recovery strategy: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-database-disaster-recovery/defining.html
- AWS Prescriptive Guidance, Testing to achieve confidence: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-database-disaster-recovery/testing.html
- NIST SP 800-34 Rev. 1, Contingency Planning Guide: https://csrc.nist.gov/pubs/sp/800/34/r1/final

## Topic-Specific Visual
![Recovery timeline relates backup points, data loss and restore work.](../assets/svg/03-backups-replication-and-disaster-recovery-objectives.svg)

## Status
- Manuscript: in-progress; unpublished.
- Dedicated SVG: existing asset referenced; full XML/render validation outstanding.
- Technical review, relative-link validation, repository checks and preview integration remain outstanding.
