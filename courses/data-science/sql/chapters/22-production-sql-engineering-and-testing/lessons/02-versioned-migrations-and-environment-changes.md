---
lesson_id: SQL-CH22-L02
chapter_id: SQL-CH22
course_id: SQL
title: "Versioned Migrations and Environment Changes"
status: completed
difficulty: intermediate
estimated_minutes: 105
order: 2
tags: [sql, postgresql, migrations, schema, deployment, data-backfill]
---

# Versioned Migrations and Environment Changes

## Lesson purpose

A production database changes as an application changes. A new feature may need a column, a new relationship, a constraint, an index, or a different way to store information. The difficult part is not writing one `ALTER TABLE` statement. The difficult part is making the change traceable, repeatable, testable, and safe across development, staging, and production.

A **database migration** is a controlled change to a database structure or data, recorded as part of the application's history. In this lesson, you will learn how to organise migrations, apply them consistently, plan safe changes to live tables, and respond when a deployment does not go as expected.

The examples use PostgreSQL. Migration tools differ, but the engineering principles are widely applicable.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why database changes should be version-controlled.
- Organise ordered migration files and understand a migration history table.
- Write transactional schema migrations and recognise operations that need special handling.
- Plan changes using the expand-and-contract approach.
- Separate schema changes from large data backfills.
- Promote the same migration history through development, testing, staging, and production.
- Test migrations, plan recovery, and avoid unsafe manual edits.

## Prerequisites

Learners should understand table design, constraints, transactions, and basic database changes. Chapters on DDL and transaction safety provide the necessary foundation.

## Why database changes need a history

Imagine one developer adds a `phone_number` column directly to a local database. Another developer adds a similar column with a different type. Production has neither change. The application code may now work on one machine and fail on another.

Versioned migrations solve the coordination problem. Each change is stored as a file in source control, reviewed like application code, and applied in a known order.

A migration history gives the team answers to important questions:

- Which changes should have been applied?
- Which changes have already run in this database?
- Did a migration fail part-way through?
- Which version of the schema belongs with this application release?
- Can the team reproduce a clean database for tests?

A migration is not simply a SQL backup. It is a sequence of intentional changes that takes a known earlier state toward a later state.\n\n![Ordered migration files and recorded versions](../assets/05-migration-history-and-version-order.svg)

## Organising migration files

Use a predictable, sortable naming convention. A timestamp prefix or a monotonically increasing version both work:

```text
migrations/
  20261231_001_create_customer_table.sql
  20261231_002_create_sales_order_table.sql
  20270102_001_add_customer_status.sql
  20270103_001_create_order_customer_index.sql
```

A migration should have one clear purpose. Avoid editing an already-applied migration to change production history. Once a migration has been applied in a shared environment, treat it as immutable. Add a new corrective migration instead.

A migration runner or framework usually maintains a **migration history table**. It records which versions have been applied and may also store checksums, execution time, timestamps, and success or failure information. Let the chosen tool manage its own ledger format; do not invent a second competing history table without a clear reason.

### What a migration history does not prove

A successful ledger entry is evidence that the migration runner recorded success. It is not a substitute for checking that the resulting schema and data meet the intended business rules. Operational mistakes, manual changes, or an incorrectly designed script can still create drift.

Use schema inspection and application-level checks as part of deployment verification.

## A first transactional migration

Suppose the application needs a new customer status. The allowed values are `active`, `suspended`, and `closed`.

A straightforward PostgreSQL migration for a small table might be:

```sql
-- 20270102_001_add_customer_status.sql

BEGIN;

ALTER TABLE customer
    ADD COLUMN status text NOT NULL DEFAULT 'active';

ALTER TABLE customer
    ADD CONSTRAINT customer_status_allowed_ck
    CHECK (status IN ('active', 'suspended', 'closed'));

COMMIT;
```

The transaction groups the statements into one unit: if an error occurs before commit, PostgreSQL can roll back the transactional changes. This does not mean every database operation in every system is transactional, nor does it mean a transaction makes a risky schema change invisible to users. Locks can still block other work while the migration runs.

For a large, busy table, a safer rollout may use several compatible stages instead of adding a fully constrained column in one deployment.

## The expand-and-contract approach

A deployment often contains two independently changing things: the database schema and the application code. The old application may still be running while the new schema is being installed. Rolling back the application does not automatically roll back the schema.

The **expand-and-contract** approach reduces that mismatch by separating a change into compatible stages.

### Expand: add without breaking old code

Add the new column in a way that old application versions can continue to run. For example:

```sql
ALTER TABLE customer
    ADD COLUMN status text;
```

At this stage, existing rows may contain `NULL`. New code must not assume every row has a value yet.

A constraint can be added and validated as a separate step where appropriate. PostgreSQL supports adding certain check and foreign-key constraints as `NOT VALID`, then validating existing rows later:

```sql
ALTER TABLE customer
    ADD CONSTRAINT customer_status_allowed_ck
    CHECK (status IN ('active', 'suspended', 'closed'))
    NOT VALID;

ALTER TABLE customer
    VALIDATE CONSTRAINT customer_status_allowed_ck;
```

A `NOT VALID` check constraint is enforced for new or changed rows even while existing rows have not yet been checked. Validation scans existing data and can be scheduled as a deliberate operation.

### Migrate: backfill existing rows

A **backfill** fills or transforms existing data to meet the new model.

For a small table, a single update may be reasonable:

```sql
UPDATE customer
SET status = 'active'
WHERE status IS NULL;
```

For a large table, updating every row in one transaction may create a long-running transaction, substantial write-ahead log volume, lock contention, replication lag, and a large rollback cost. Use a controlled batch process instead. A batch can select a limited set of rows by a stable key, update them, commit, and repeat until no qualifying rows remain.

Illustrative batch shape:

```sql
WITH batch AS (
    SELECT customer_id
    FROM customer
    WHERE status IS NULL
    ORDER BY customer_id
    LIMIT 500
    FOR UPDATE SKIP LOCKED
)
UPDATE customer
SET status = 'active'
WHERE customer_id IN (SELECT customer_id FROM batch);
```

This statement can be run repeatedly by a worker until the remaining count reaches zero. Production backfills need monitoring, bounded batch sizes, retry handling, and a clear completion check. Avoid starting many workers without understanding how they interact.

### Switch: make the new application use the new field

Deploy application code that can read and write the new representation. During a transition, it may need to support both old and new fields or formats. Monitor errors and compare old and new values where a dual-write strategy is used.

Dual writes can themselves create inconsistency if one write succeeds and the other fails. Use a transactional boundary where both changes are in the same database transaction, or choose a robust reconciliation strategy when separate systems are involved.

### Contract: remove the old structure

Only after all deployed application versions no longer depend on the old representation should the team remove obsolete columns, constraints, or compatibility code.

A destructive cleanup should be a separate, reviewed migration. Confirm backups, dependencies, reports, exports, scheduled jobs, and older application instances before dropping anything.

![Expand, migrate, switch, and contract rollout](../assets/06-expand-migrate-contract.svg)

## Transactional and non-transactional operations

Many PostgreSQL schema changes can run inside a transaction block. This is valuable because a failed migration can roll back its transactional work.

However, some commands cannot run inside a transaction block. A familiar example is:

```sql
CREATE INDEX CONCURRENTLY sales_order_created_idx
    ON sales_order (created_at);
```

PostgreSQL does not allow `CREATE INDEX CONCURRENTLY` inside an explicit transaction block. It is designed to reduce the write blocking associated with a normal index build, but it still has operational costs and can take time. A failed concurrent build can leave an invalid index that needs inspection and cleanup.

Therefore, some migration systems need a setting or separate migration file that runs this operation outside their normal transaction wrapper. Do not put it inside a generic `BEGIN` / `COMMIT` script and assume it will work.

Before choosing an operation, check the PostgreSQL documentation for its transaction restrictions, lock behaviour, and version-specific details.

## Schema migrations and data migrations

A schema migration changes the structure: tables, columns, types, constraints, indexes, or views.

A data migration changes stored values: filling a new column, converting an old code to a new code, or repairing historical records.

These concerns may be related, but they have different risk profiles. Schema changes are often short statements that acquire specific locks. A data transformation may affect millions of rows and should be planned around batch size, runtime, logging volume, replicas, and recovery.

Keep large backfills out of a deployment's critical path when possible. Make them observable and resumable. Record how the team will know the work is complete, such as a remaining-row count or reconciliation query.

Example reconciliation:

```sql
SELECT COUNT(*) AS customers_missing_status
FROM customer
WHERE status IS NULL;
```

A zero count is useful evidence for this specific condition. It does not prove that every possible business rule has been satisfied.

## Managing development, test, staging, and production

A reliable deployment process promotes the same versioned migration files through each environment.

| Environment | Main purpose |
|---|---|
| Development | Build and iterate on the change |
| Automated test | Verify migration behaviour and application compatibility |
| Staging | Exercise deployment steps against production-like conditions |
| Production | Apply the reviewed release with monitoring and recovery controls |

Do not manually make a schema change in production and then hope to reproduce it later in development. That creates **schema drift**: environments no longer represent the same migration history.

A disciplined workflow looks like this:

1. Create the migration locally.
2. Apply it to a clean database and to a copy of the previous schema state.
3. Run automated tests and inspect the resulting schema.
4. Review the SQL for locks, table scans, data loss, and compatibility.
5. Apply the same migration artifact in staging.
6. Deploy using a controlled production process.
7. Verify the schema, application health, and any backfill.
8. Record the release and any follow-up action.

For application deployments with multiple instances, coordinate who is allowed to run migrations. Two application instances should not independently race to apply the same migration unless the tool and deployment architecture explicitly provide safe locking.

## Rollback, roll-forward, and recovery

A rollback is not always the safest response to a failed release.

For a purely additive change, a rollback might remove the added column or constraint. But once the application has written data into the new structure, dropping it may destroy information. Reversing a data transformation may be impossible if the original values were overwritten.

Distinguish three recovery ideas:

- **Transaction rollback:** undo uncommitted work in a transaction.
- **Migration down script:** an explicitly written reverse operation, if the change is genuinely reversible.
- **Roll-forward fix:** a new migration that corrects the problem while preserving valid data.

A deployment plan should specify the recovery path before the change starts. For high-risk changes, verify backup availability and restore procedures; a backup that has never been tested is not a complete recovery plan. PostgreSQL point-in-time recovery may be part of an organisation's recovery strategy, but it requires correct base backups and archived WAL configuration.

Do not write a down migration that silently drops data merely to make the version number go backwards. Sometimes the safest response is to repair forward.\n\n![Migration risk assessment and recovery choices](../assets/08-migration-risk-and-recovery.svg)

## Migration review checklist

Before approving a migration, ask:

- Does it have a unique, ordered version and one clear purpose?
- Has it already been applied anywhere shared? If so, is this a new migration rather than an edit?
- Can it run safely with the old application version?
- Which locks can it take, and how long might they be held?
- Does it scan or rewrite a large table?
- Can a large backfill be batched and resumed?
- Does it preserve valid data?
- Can it run in the intended transaction mode?
- Is the same artifact tested in a clean database and an upgraded database?
- Is the rollback or roll-forward plan explicit?
- How will the team verify success after deployment?

![Migration review and promotion path](../assets/07-migration-promotion-pipeline.svg)

## Practical lab: introduce customer status safely

Use the sample `customer` table from Lesson 1. Your task is to add a status that defaults to `active` for existing and new customers.

### Part A — Prepare the migration

Write a migration that adds a nullable `status` column. Add a check constraint that allows only `active`, `suspended`, or `closed`. Use a clearly named constraint.

### Part B — Backfill and validate

Populate rows where `status IS NULL`. Run a query that counts remaining null values. Test that an invalid status is rejected.

### Part C — Enforce the final rule

After verifying that no null values remain, plan how to make the column `NOT NULL`. Check the lock and validation behaviour for your PostgreSQL version and environment. Do not apply the final constraint blindly to a busy production table.

### Part D — Test environment consistency

Apply your migration sequence to a clean development database. Then restore or prepare a database at the earlier schema version and apply the same sequence. Compare the resulting table definition and constraints.

### Part E — Write a deployment note

Document the migration version, intended result, expected runtime, lock risk, validation query, monitoring signals, and recovery plan. A future teammate should be able to understand the release without asking you what it does.

## Knowledge check

**1. Why should an applied migration generally be treated as immutable?**

Changing it can make environments with different migration histories diverge. A new corrective migration preserves an auditable sequence.

**2. What is a schema migration history table used for?**

It records which migration versions the migration system has applied, often with checksums and execution metadata.

**3. Why might a large backfill be split into batches?**

To limit transaction duration, lock pressure, log volume, replication lag, and the cost of retrying or rolling back.

**4. What is the purpose of expand-and-contract?**

It allows old and new application versions to coexist safely while a schema transition takes place in stages.

**5. Can `CREATE INDEX CONCURRENTLY` run inside a PostgreSQL transaction block?**

No. It must be run outside an explicit transaction block.

**6. Is a down migration always the safest recovery option?**

No. It may destroy newly written data. A roll-forward correction or restore procedure may be safer.

## Lesson takeaways

- Versioned migrations make database changes reviewable and reproducible.
- A migration runner's history table tracks applied versions but does not replace verification.
- Treat migrations already used in shared environments as immutable.
- Use transactions when supported, and identify commands that require special execution.
- Plan live changes for application compatibility, locking, backfills, and data integrity.
- Separate schema work from large data transformations when their operational risks differ.
- Promote the same migration files through environments; do not rely on undocumented manual changes.
- Choose recovery based on data safety, not merely on reversing a version number.
\n\n## Further reading\n\n- [PostgreSQL ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html) — schema changes and supported operations.\n- [PostgreSQL CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) — ordinary and concurrent index creation.\n- [PostgreSQL explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) — table and row lock behaviour.\n- [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — enforcing data rules.\n