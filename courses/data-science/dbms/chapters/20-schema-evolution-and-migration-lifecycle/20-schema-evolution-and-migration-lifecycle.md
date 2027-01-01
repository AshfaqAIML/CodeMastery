---
chapter_id: DBMS-CH20
chapter_number: 20
title: "Schema Evolution and Migration Lifecycle"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 240
order: 20
---

# Chapter 20 — Schema Evolution and Migration Lifecycle

## Chapter Overview

Teach safe database change as a versioned production process, including compatibility, data backfills, migration testing and deployment sequencing.

## Why This Chapter Matters

Teach safe database change as a versioned production process, including compatibility, data backfills, migration testing and deployment sequencing. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Represent schema changes as versioned and reviewable migration files.
- Use expand-migrate-contract for rolling application deployments.
- Test migrations against realistic data and measure lock and rewrite risks.
- Choose rollback or roll-forward procedures and detect schema drift.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. migration versioning and ordering
2. expand-migrate-contract
3. backfills and compatibility
4. migration tests and production release controls

## Lesson Architecture

### Lesson 20.1 — Versioned Schema Migrations

**Summary:** Explain why schema changes need ordering, review and repeatability, and build a migration history for a small application.

**Objectives:**
- Explain versioned schema migrations using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A migration records a versioned schema or data change
- A migration history table records applied versions
- Schema drift occurs when actual and expected structures diverge

**Teaching sequence:**
1. Begin with the practical problem that versioned schema migrations is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Add preferred_name to Customer using a migration and confirm a new environment reaches the same schema by applying the full history.

**Practical exercise:** Write two ordered migrations, apply them to clean and populated databases and compare the resulting schema.

**Common mistakes:** Memorising the name of versioned schema migrations without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of versioned schema migrations without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain versioned schema migrations, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-versioned-migration-history.svg` — Ordered migration files are applied to a database and a history table records every successful version.

### Lesson 20.2 — Expand-Migrate-Contract and Backfills

**Summary:** Use compatibility-first schema changes so old and new application versions can coexist while data is copied or transformed.

**Objectives:**
- Explain expand-migrate-contract and backfills using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Expand adds the new representation without deleting the old one
- Backfills populate new fields in bounded, resumable batches
- Contract removes old fields only after all consumers migrate

**Teaching sequence:**
1. Begin with the practical problem that expand-migrate-contract and backfills is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Replace full_name with given_name and family_name while two application versions are serving traffic.

**Practical exercise:** Write an expand-migrate-contract plan with deployment order, backfill checkpoints, validation queries and drop criteria.

**Common mistakes:** Memorising the name of expand-migrate-contract and backfills without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of expand-migrate-contract and backfills without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain expand-migrate-contract and backfills, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-expand-migrate-contract.svg` — The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation.

### Lesson 20.3 — Migration Testing, Rollback and Roll-Forward

**Summary:** Test schema changes on representative data, examine lock and rewrite risks, and plan recovery that does not rely on wishful reversal.

**Objectives:**
- Explain migration testing, rollback and roll-forward using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Tests must include populated and empty schemas
- DDL may take locks or rewrite large tables
- Roll-forward may be safer when new data cannot be reversed

**Teaching sequence:**
1. Begin with the practical problem that migration testing, rollback and roll-forward is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Adding a NOT NULL field to a large table requires a staged backfill and validation rather than assuming the DDL is instantaneous.

**Practical exercise:** Create migration tests for clean, populated, interrupted and post-migration states; document recovery options.

**Common mistakes:** Memorising the name of migration testing, rollback and roll-forward without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of migration testing, rollback and roll-forward without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain migration testing, rollback and roll-forward, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-migration-validation-and-recovery.svg` — Validation checks schema state, representative data, lock impact, failure handling and post-change invariants.

### Lesson 20.4 — Zero-Downtime Releases and Schema Governance

**Summary:** Coordinate application releases, feature flags, compatibility windows and schema deprecation so changes remain controlled.

**Objectives:**
- Explain zero-downtime releases and schema governance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Rolling deployments run old and new application versions together
- Feature flags control transition behaviour
- Schema owners define compatibility, monitoring and removal criteria

**Teaching sequence:**
1. Begin with the practical problem that zero-downtime releases and schema governance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A new service version writes a new address structure while an older version is still serving requests; both remain compatible until rollout completes.

**Practical exercise:** Create a release plan with deployment order, feature flags, monitoring signals, owner and legacy-column removal criteria.

**Common mistakes:** Memorising the name of zero-downtime releases and schema governance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of zero-downtime releases and schema governance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain zero-downtime releases and schema governance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-zero-downtime-schema-release.svg` — The sequence shows expansion, compatible deployment, adoption monitoring and delayed removal until every consumer has migrated.

## Practical Activities

Plan a production-safe change that replaces a legacy customer field while old and new application versions run concurrently.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Versioned Schema Migrations | 01-versioned-migration-history.svg | Ordered migration files are applied to a database and a history table records every successful version. |
| Expand-Migrate-Contract and Backfills | 02-expand-migrate-contract.svg | The process adds a new field, supports old and new code, backfills and validates data, then removes the legacy representation. |
| Migration Testing, Rollback and Roll-Forward | 03-migration-validation-and-recovery.svg | Validation checks schema state, representative data, lock impact, failure handling and post-change invariants. |
| Zero-Downtime Releases and Schema Governance | 04-zero-downtime-schema-release.svg | The sequence shows expansion, compatible deployment, adoption monitoring and delayed removal until every consumer has migrated. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
