---
chapter_id: SYSTEM-DESIGN-CH06
chapter_number: 6
title: "Data Modeling and Storage Architecture"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 240
order: 6
---

# Chapter 6 — Data Modeling and Storage Architecture

## Chapter Overview

Design data around domain meaning, ownership, access patterns and integrity. Compare major data-store families.

## Why This Chapter Matters

Data shape and query patterns determine storage, consistency rules and future scaling options.

## Course Connection and Prerequisites

Builds on Chapter 5. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Model entities and relationships.
- Choose storage by access pattern.
- Define integrity/transaction boundaries.
- Plan schema evolution and lifecycle.

## Lesson Index and Concept Coverage

### Lesson 1 — Domain Entities, Relationships and Identifiers

Translate business concepts into a coherent model with stable identity and explicit relationships.

**Concepts:** entities and value objects; primary and foreign keys; relationship cardinality; normalisation and ownership.

**Worked example:** Model users, teams, memberships, tasks and labels.

**Practical activity:** Draw ER diagram for clinic appointments and explain keys.

**Misconceptions to address:** Use email as permanent ID.; Store many-to-many in comma-separated text.

### Lesson 2 — Choose the Right Data Store for the Access Pattern

Compare store families against query shape, consistency, relationships, scale and operations.

**Concepts:** relational and document databases; key-value and wide-column; graph and search index; object and time-series storage.

**Worked example:** Choose stores for orders, cart sessions, search, images and device metrics.

**Practical activity:** Build a storage-selection matrix for marketplace data.

**Misconceptions to address:** Choose NoSQL just for scale.; Treat search index as truth.

### Lesson 3 — Data Integrity, Transactions and Invariants

Explain how constraints/transactions protect facts under failure and concurrency.

**Concepts:** unique, not-null and foreign-key constraints; ACID properties; transaction boundary and rollback; lost update.

**Worked example:** Protect final-ticket inventory from two customers buying simultaneously.

**Practical activity:** Design a bank transfer transaction and explain rollback.

**Misconceptions to address:** Enforce invariants only in UI.; Assume transaction solves distributed failure.

### Lesson 4 — Schema Evolution, Ownership and Data Lifecycle

Plan compatible schema changes and define retention, archival and deletion.

**Concepts:** expand-contract migration; schema compatibility and backfill; source of truth and derived data; retention and deletion.

**Worked example:** Add required timezone field while old/new application versions run.

**Practical activity:** Write migration runbook and retention policy for audit events.

**Misconceptions to address:** Rename field before old code retires.; Forget derived copies during deletion.

## Practical Project

Model multi-tenant booking data and justify stores for transactions, search and documents.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Domain Entities, Relationships and Identifiers | 1 | [01-domain-entities-relationships-and-identifiers.svg](./assets/svg/01-domain-entities-relationships-and-identifiers.svg) | Domain concepts transformed into entities, relationships, keys and constraints. |
| Choose the Right Data Store for the Access Pattern | 2 | [02-choose-the-right-data-store-for-the-access-pattern.svg](./assets/svg/02-choose-the-right-data-store-for-the-access-pattern.svg) | Storage selection matrix mapping data shape and access patterns to store families. |
| Data Integrity, Transactions and Invariants | 3 | [03-data-integrity-transactions-and-invariants.svg](./assets/svg/03-data-integrity-transactions-and-invariants.svg) | Transaction path showing validation, atomic commit and conflict rejection. |
| Schema Evolution, Ownership and Data Lifecycle | 4 | [04-schema-evolution-ownership-and-data-lifecycle.svg](./assets/svg/04-schema-evolution-ownership-and-data-lifecycle.svg) | Schema migration timeline with compatibility, backfill, cutover and retirement. |

## Manuscript Production Status

- Four full learner-facing manuscripts authored and marked `in-progress` (`published: false`).
- Four dedicated topic-specific SVGs embedded in the matching lessons.
- Draft word counts: Lesson 1 2,039; Lesson 2 2,282; Lesson 3 1,937; Lesson 4 1,902.
- Technical review, XML parsing/rendering, repository validation and website integration remain outstanding.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
