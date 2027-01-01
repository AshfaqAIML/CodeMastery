---
lesson_id: SYSTEM-DESIGN-CH06-L04
title: "Schema Evolution, Ownership and Data Lifecycle"
chapter_id: SYSTEM-DESIGN-CH06
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 40
order: 4
tags: "system-design,schema-migration,data-ownership,lifecycle"
---

# Schema Evolution, Ownership and Data Lifecycle

## Lesson Summary

A data model is not finished when the first schema is deployed. Applications evolve while older versions continue to run, derived copies multiply, and data moves from active use to archive or deletion. This lesson introduces expand-contract migration, backfill, source-of-truth ownership, retention and deletion.

## Why This Lesson Matters

A schema change can break an older application that is still serving requests. A copied search document may outlive the canonical customer record. A backup may contain data that an application has deleted. Production data therefore needs a lifecycle plan, not only a table definition.

## Prerequisites

- Lesson 6.1: entities, keys and ownership.
- Lesson 6.2: primary and derived stores.
- Lesson 6.3: constraints, transactions and invariants.
- Chapter 5: compatibility and API evolution.

## Learning Objectives

By the end, you should be able to:
- explain expand-contract migrations and why they are staged;
- plan schema compatibility, backfills and verification;
- identify the source of truth and manage derived copies;
- define retention, archival and deletion requirements;
- write a safe migration and audit-event retention runbook.

## Schema Evolution Is a Compatibility Problem

A database schema is a contract between stored data and the application versions that read or write it. During a rolling deployment, old and new application versions may run simultaneously. A schema change that is safe for the new code can still break old code.

A breaking migration such as renaming a column immediately can cause old application instances to fail. A safer migration is staged so that both versions can operate during the transition.

## Expand-Contract Migration

The **expand-contract** pattern separates a risky change into compatible phases:

1. **Expand:** add the new column, table or representation without removing the old one.
2. **Deploy compatible code:** release code that can read both forms and write the new form safely. Old code must continue to work.
3. **Backfill:** populate existing records in controlled batches.
4. **Verify:** compare row counts, null rates, checksums or business invariants and inspect exceptions.
5. **Cut over:** make the new representation authoritative after coverage is proven.
6. **Contract:** after old application versions and consumers are retired, remove the old column or path.

The exact order of reads and writes depends on the type of change. For a new optional field, readers may use a documented fallback. For a rename, both fields may be temporarily maintained. Do not assume a single migration script can safely perform every phase in one deployment.

## Backfill Is a Data Migration, Not Just an UPDATE

A **backfill** fills new fields for rows that existed before the new schema was introduced. Backfills should be restartable and observable. Use bounded batches, record progress, avoid locking huge tables for a long time and make the operation safe to rerun.

Plan for:
- source data that is missing or ambiguous;
- concurrent writes while the backfill runs;
- throttling so the migration does not overwhelm production;
- idempotent batch updates;
- retries and checkpointing;
- validation after completion;
- a rollback or forward-fix strategy.

A backfill must not invent business meaning. If old records lack a fact that cannot be reliably inferred, mark it unknown or require user correction rather than guessing.

## Worked Example: Add a Timezone Field While Old and New Apps Run

Assume an appointment system previously stored a local appointment time without a timezone identifier. The new design requires an IANA timezone such as `Asia/Kolkata` so future display and scheduling are unambiguous.

A safe approach:

**Expand:** add a nullable `time_zone` column. Do not immediately mark it NOT NULL because old application versions do not send it.

**Compatible deployment:** release code that writes the timezone for new and edited records when known. The read path uses the new field when present. For legacy rows, it may use a previously collected user or clinic timezone only when that value is trustworthy and the conversion semantics are defined. Otherwise it surfaces an "unknown timezone" state and requests correction.

**Backfill:** process existing rows in batches. Populate values only from an authoritative source such as a clinic configuration associated with the appointment's intended local-time meaning. Track rows that cannot be safely inferred.

**Verify:** compare total appointment rows with populated, valid and unresolved timezone counts. Review daylight-saving transitions and ambiguous or nonexistent local times in the supported regions. Confirm that conversion preserves the intended appointment instant or the intended wall-clock time according to the original business rule.

**Cut over:** once compatible clients are deployed and unresolved records are handled, make timezone mandatory for new appointments. Add a constraint only after existing data satisfies the rule and all writers are compatible.

**Contract:** remove obsolete fallback behavior only after older application instances are retired and the support window ends.

A dangerous alternative is to assume every old appointment belongs to the server's current timezone. That may silently shift appointment times for people in other regions. Unknown is better than false precision.

## Source of Truth and Derived Data

A **source of truth** is the authoritative owner of a fact. A customer profile database may own the canonical email and account status. A search index, analytics warehouse, cache or reporting table may contain copies derived from that source.

Derived copies exist for good reasons: fast search, low-latency reads, analytics or integration. But each copy introduces synchronization delay, stale-data behavior and deletion responsibilities. Document:
- which system owns each field;
- how a change reaches derived systems;
- acceptable propagation delay;
- how consumers handle missing or duplicate events;
- how to rebuild a copy from the source;
- how deletion and correction propagate.

A search result should not be allowed to override the canonical product record. If the index claims a product is available but the inventory source says zero stock, the authoritative inventory rule wins.

## Data Lifecycle: Active, Infrequent, Archived and Deleted

Data often moves through stages:
- **Active:** used frequently by product workflows.
- **Infrequent:** retained but rarely accessed.
- **Archived:** moved to lower-cost or separately controlled storage with slower access or different operational properties.
- **Expired/deleted:** removed when the retention period and applicable requirements allow.

Object storage lifecycle policies can transition objects between storage classes or expire them. But the application's metadata, search index, analytics copy, replicas, exports and backups may have independent lifecycles. A transition of the object bytes alone does not complete a business retention policy.

A retention policy should specify data category, purpose, owner, retention trigger, retention period, archive requirements, deletion process, legal or operational holds, access restrictions and evidence of completion. The required duration depends on business and legal obligations; do not invent a universal number.

## Retention and Deletion Are Not the Same as Hiding

Setting `deleted_at` or hiding a profile from the UI is often a soft-delete state. It may be useful for recovery and business workflows, but the data still exists. A complete deletion process must consider:
- canonical records and child records;
- object files and file versions;
- caches and search indexes;
- analytics exports and data lakes;
- replicas and backups under their documented expiry rules;
- downstream processors and third-party integrations.

Some records may need limited retention for fraud investigation, accounting or legal holds. That does not justify keeping every field indefinitely. Minimize data, restrict access to retained copies, document the reason and define when the hold ends. Where only aggregate analysis is needed, consider whether properly de-identified or aggregated data can meet the purpose, while recognizing that re-identification risk must be assessed.

Deletion workflows need an audit trail that proves the request was processed without unnecessarily retaining the sensitive content that was supposed to be deleted. Store request identifiers, completion states and system acknowledgements rather than copying deleted personal data into the audit record.

## Practical Activity: Migration Runbook and Audit-Event Retention

Write a runbook to add a required `timezone` field while old and new application versions are running. Include expand, compatible deployment, backfill batches, validation, cutover, rollback/forward-fix and contract steps. Then define an audit-event retention policy: event categories, owner, purpose, access, retention trigger, archive format, expiry process and legal-hold handling.

**Expected artefact:** a migration checklist plus a retention/deletion table. Identify every derived copy that must be updated or removed.

## Common Mistakes and Misconceptions

- **Renaming a field before old code retires:** older instances can fail immediately. Use a compatible transition and remove the old field only after consumers are gone.
- **Backfilling with guessed values:** wrong data can be worse than missing data. Track unknown or ambiguous rows and resolve them explicitly.
- **Ignoring derived copies during deletion:** the canonical row may disappear while search, analytics or object copies remain. Maintain a complete data inventory.
- **Treating soft delete as erasure:** the data still exists. Separate recovery behavior from actual retention and deletion requirements.
- **Keeping data forever "just in case":** retention creates security, privacy and cost exposure. Define purpose and expiry.
- **Adding a constraint before the data is ready:** existing rows or old writers may violate it. Validate coverage and compatibility before tightening the schema.

## Knowledge Check

1. Why is expand-contract safer than renaming a field in one deployment?
2. What should a backfill do with a row whose correct timezone cannot be inferred?
3. How is a search index different from a source of truth?
4. Why does deleting a database row not necessarily delete all copies?
5. What information belongs in a retention policy?

**Answer guidance:** Expand-contract keeps old and new code compatible during transition. Ambiguous values remain unknown or are corrected from an authoritative source. A search index is usually a derived representation. Copies may exist in caches, exports, object storage and backups. A retention policy records data category, purpose, owner, trigger, period, archive, deletion and hold behavior.

## Assessment and Expected Learning Outcome

You should be able to explain a staged schema migration, design a safe and restartable backfill, distinguish authoritative data from projections and identify the complete lifecycle of a data category. Your runbook should make compatibility, validation and rollback decisions explicit.

## Glossary

- **Schema evolution:** Changing the structure or meaning of stored data over time.
- **Expand-contract:** A staged migration that adds compatible structure before removing old structure.
- **Backfill:** Populating or transforming existing records after a schema change.
- **Source of truth:** The authoritative system responsible for a fact.
- **Derived data:** A copy or projection generated from an authoritative source.
- **Retention:** The defined period and conditions for keeping data.
- **Archive:** Moving data to a separately managed storage tier or system.
- **Soft delete:** Marking data as deleted without physically removing it.
- **Legal hold:** A controlled restriction that pauses ordinary deletion for a defined obligation.

## Further Reading

- PostgreSQL — ALTER TABLE: https://www.postgresql.org/docs/current/sql-altertable.html
- MongoDB — Modify Your Data Model: https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/modify-schema/
- Amazon S3 — Lifecycle Management: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
- Amazon S3 — What Is Amazon S3 and Object Versioning: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html

## Topic-Specific Visual

![Schema Evolution, Ownership and Data Lifecycle: expand, compatible deploy, backfill, verify, cutover and contract phases lead to managed active, archive and deletion states.](../assets/svg/04-schema-evolution-ownership-and-data-lifecycle.svg)

**Figure 6.4:** Safe migration stages and data lifecycle obligations must be planned together.

## Status

- Manuscript: `in-progress`.
- Publication: `published: false`.
- Review, automated validation, SVG rendering and website integration remain outstanding.
