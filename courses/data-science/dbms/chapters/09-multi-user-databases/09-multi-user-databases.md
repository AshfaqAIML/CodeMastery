---
chapter_id: DBMS-CH09
chapter_number: 9
title: "Multi-User Databases"
course_id: DBMS
status: in-progress
difficulty: "intermediate"
estimated_minutes: 210
order: 9
---

# Chapter 9 — Multi-User Databases

## Chapter Overview

Operate a shared database safely by separating identities, capabilities and ownership, controlling connection use, and creating an evidence trail for important changes.

## Why This Chapter Matters

Operate a shared database safely by separating identities, capabilities and ownership, controlling connection use, and creating an evidence trail for important changes. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

210 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Create role groups that match application responsibilities rather than granting broad access.
- Prove least-privilege access with positive and negative permission tests.
- Explain how connection limits and pooling affect availability and transaction behaviour.
- Design an audit approach that records important actions without leaking secrets or collecting unnecessary data.

## Prerequisites

Chapters 1–8.

## Chapter Concepts

1. role membership and object privileges
2. least privilege and negative testing
3. connection pooling and exhaustion
4. audit events, log integrity and retention

## Lesson Architecture

### Lesson 9.1 — Users, Roles and Grants

**Summary:** Design access with roles and grant exactly what each job needs.

**Objectives:**
- Design access with roles and grant exactly what each job needs.

**Concepts:**
- role membership and object privileges
- least privilege and negative testing
- connection pooling and exhaustion
- audit events, log integrity and retention

**Teaching sequence:**


**Worked example:** Design access with roles and grant exactly what each job needs.

**Practical exercise:** Build a three-role application access model, test it with separate login sessions, simulate connection saturation, and inspect a structured audit trail.

**Common mistakes:** 

**Assessment:** 

**Expected outcome:** Design access with roles and grant exactly what each job needs.


### Lesson 9.2 — Least Privilege in Practice

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/02-least-privilege-in-practice.md`.

**Summary:** Restrict table, column and operation access to the minimum needed, then prove the policy with explicit allow-and-deny tests.

**Objectives:**
- Distinguish schema USAGE from table privileges.
- Grant only the table, column and operation privileges needed for a job.
- Verify effective access using both successful and failing statements.
- Explain how membership, REVOKE and default privileges affect access.

**Concepts:**
- USAGE allows a role to resolve objects in a schema but does not grant SELECT on a table.
- Column privileges can limit which fields a role can read or update.
- Default privileges apply to future objects created by a specified owner.
- Permission tests should prove both what succeeds and what must fail.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A support role may read order number, status and customer display name and update a support note, but must not read payment tokens or change invoice totals.

**Practical exercise:** Implement support and reporting roles in PostgreSQL. Submit the grants, a permission matrix and successful and failing test statements.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Which separate privileges are needed to read a table inside a schema?; Show one operation that succeeds for support and one that must fail.; How do default privileges affect a table created later?

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

 curriculum/dbms-22-chapters-visual-expansion
**SVG:** `assets/svg/02-least-privilege-permission-matrix.svg` — A five-row permission matrix shows approved order reads and support-note updates, while payment-reference reads, invoice updates and schema changes are denied where required.

### Lesson 9.3 — Connection Handling

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-connection-handling.md`.

**Summary:** Explain the cost of database sessions, identify exhaustion symptoms, and size and use a connection pool without hiding long transactions.

**Objectives:**
- Explain why active database sessions consume resources.
- Compare direct connections and pooled connections.
- Distinguish session pooling from transaction pooling.
- Diagnose connection exhaustion and idle-in-transaction sessions.

**Concepts:**
- A connection is a client session with server-side state and resource cost.
- A pool bounds database sessions and queues excess application work.
- Session, transaction and statement pooling have different state guarantees.
- Idle-in-transaction sessions can hold locks or old row versions.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** An API has six worker processes with ten request threads each. Estimate why opening sixty database sessions may be wasteful and how a bounded pool queues work.

**Practical exercise:** Configure a small pool, generate concurrent requests, observe queueing and saturation, then document safe pool and timeout settings.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/03-connection-handling.md`.

**SVG:** `assets/svg/03-connection-pool-request-flow.svg` — A bounded pool queues excess requests, runs short transactions and returns reusable connections.

### Lesson 9.4 — Auditing: Who Did What

**Manuscript status:** completed learner-facing manuscript; not yet published on the website. See `lessons/04-auditing-who-did-what.md`.

**Summary:** Choose database and application audit events, protect logs from tampering, and retain only the information needed for accountability.

**Objectives:**
- Distinguish diagnostic logging from an audit record.
- Select fields that establish actor, action, object, time and result.
- Compare application events with database logging and audit extensions.
- Define redaction, access and retention controls.

**Concepts:**
- An audit event records actor, object, action, time and result.
- Diagnostic logs and audit records have different purposes.
- Correlation identifiers link database activity to application requests.
- Redaction, access control and retention protect audit evidence.

**Teaching sequence:**
1. Introduce the practical problem this topic solves.
2. Define new terms and distinguish them from related ideas.
3. Trace the mechanism using a small, checkable example.
4. Work through the example and show intermediate states.
5. Compare the safe approach with a common mistake.
6. Complete the practical exercise and verify the result.

**Worked example:** A finance application records who exported a report, when it happened and whether it succeeded without copying report contents into the log.

**Practical exercise:** Design an audit-event schema for an order system. Provide five example events, a redaction policy and retention and access rules.

**Common mistakes:** Memorising a term without understanding its operating conditions.; Ignoring integrity, concurrency or operational trade-offs.; Treating one DBMS product's behaviour as a universal rule.

**Assessment:** Explain the central rule without looking at the lesson.; Apply it to a changed scenario and show the reasoning.; Identify one failure mode and describe how to test for it.

**Expected outcome:** The learner can explain the concept, apply it to a realistic example and identify its main trade-off or failure mode.

**SVG:** `assets/svg/04-audit-event-lifecycle.svg` — The lifecycle diagram traces authentication, structured event capture, redaction, correlation, protected storage, authorised review, retention and pipeline monitoring.

## Practical Activities

Build a three-role application access model, test it with separate login sessions, simulate connection saturation, and inspect a structured audit trail.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.
=======
1. [Users, Roles and Grants](./lessons/01-users-roles-and-grants.md) — status: completed
2. [Least Privilege in Practice](./lessons/02-least-privilege-in-practice.md) — status: completed
3. [Connection Handling](./lessons/03-connection-handling.md) — status: planned
4. [Auditing: Who Did What](./lessons/04-auditing-who-did-what.md) — status: planned

## Practical Activities

Lesson 1 introduces separate login identities, capability roles and an owner role. Lesson 2 applies least privilege through database, schema, table and column grants; tests allowed and denied actions with separate login identities; and distinguishes existing-object grants from default privileges for future objects. Lessons 3 and 4 will cover connection handling and auditing.
 main

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Users, Roles and Grants | lessons/01-users-roles-grants.svg | Existing completed lesson visual. |
| Least Privilege in Practice | 02-least-privilege-permission-matrix.svg | A five-row permission matrix shows approved order reads and support-note updates, while payment-reference reads, invoice updates and schema changes are denied where required. |
| Connection Handling | 03-connection-pool-request-flow.svg | Requests wait for a limited set of connections; a checked-out connection runs a short transaction and returns to the pool. |
| Auditing: Who Did What | 04-audit-event-lifecycle.svg | A meaningful action creates a structured event that is redacted, correlated, protected, reviewed and disposed of under a retention policy. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
