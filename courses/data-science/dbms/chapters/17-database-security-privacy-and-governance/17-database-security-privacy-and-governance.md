---
chapter_id: DBMS-CH17
chapter_number: 17
title: "Database Security, Privacy and Governance"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 240
order: 17
---

# Chapter 17 — Database Security, Privacy and Governance

## Chapter Overview

Extend role management into a practical security model covering data sensitivity, secure transport, row-level isolation, audit evidence and responsible data lifecycle controls.

## Why This Chapter Matters

Extend role management into a practical security model covering data sensitivity, secure transport, row-level isolation, audit evidence and responsible data lifecycle controls. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Create a database threat model and classify sensitive data.
- Explain authentication, authorization, encryption in transit and encryption at rest.
- Apply row-level security and tenant isolation without bypassing policies accidentally.
- Define retention, masking, audit and deletion controls for sensitive information.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. data classification and threat modelling
2. credentials and encryption
3. row-level and column-level security
4. privacy, retention and governance

## Lesson Architecture

### Lesson 17.1 — Threat Modelling and Data Classification

**Summary:** Identify database assets, actors, trust boundaries and threats, then classify data by confidentiality and business impact.

**Objectives:**
- Explain threat modelling and data classification using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A threat model maps assets, actors, boundaries and abuse paths
- Data classification determines required handling controls
- Preventive and detective controls produce different evidence

**Teaching sequence:**
1. Begin with the practical problem that threat modelling and data classification is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A support analyst needs customer contact details but must not see authentication tokens or full payment credentials.

**Practical exercise:** Produce a threat model for a multi-tenant support database with assets, actors, abuse cases and mitigations.

**Common mistakes:** Memorising the name of threat modelling and data classification without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of threat modelling and data classification without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain threat modelling and data classification, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-database-threat-and-data-classification.svg` — Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary.

### Lesson 17.2 — Authentication, Secrets and Encryption

**Summary:** Explain credential handling and database transport security, and distinguish encryption in transit from encryption at rest.

**Objectives:**
- Explain authentication, secrets and encryption using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- TLS protects data in transit between client and server
- Storage encryption protects database files or media
- Secret management controls credential creation, access, rotation and revocation

**Teaching sequence:**
1. Begin with the practical problem that authentication, secrets and encryption is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A production API reads a password from a secret store, validates the server certificate and connects with a role that cannot alter schemas.

**Practical exercise:** Write a deployment checklist for TLS verification, credential storage, rotation, revocation and least-privilege roles.

**Common mistakes:** Memorising the name of authentication, secrets and encryption without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of authentication, secrets and encryption without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain authentication, secrets and encryption, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-database-security-layers.svg` — The stack shows identity and secret controls, encrypted transport, database authorization, protected storage and monitored audit evidence.

### Lesson 17.3 — Row-Level Security and Tenant Isolation

**Summary:** Apply row-level policies and controlled views to isolate tenants, and test policy behaviour under the real application role.

**Objectives:**
- Explain row-level security and tenant isolation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Row-level policies filter or validate rows
- Tenant identity must come from a trusted server-side context
- Owners and bypass roles may behave differently from restricted application roles

**Teaching sequence:**
1. Begin with the practical problem that row-level security and tenant isolation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Tenant A requests an order belonging to Tenant B; the policy returns no row and rejects attempts to move records across tenants.

**Practical exercise:** Build a two-tenant test and prove neither tenant can read or modify the other's records.

**Common mistakes:** Memorising the name of row-level security and tenant isolation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of row-level security and tenant isolation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain row-level security and tenant isolation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-row-level-tenant-isolation.svg` — Two tenant sessions query one physical table; a policy exposes only rows matching the trusted tenant context.

### Lesson 17.4 — Privacy, Retention and Audit Governance

**Summary:** Define purpose, retention, access review and deletion controls for personal data while preserving required operational evidence.

**Objectives:**
- Explain privacy, retention and audit governance using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Data minimisation limits collection and retention to a stated purpose
- Retention schedules cover source tables, logs, exports and derived copies
- Lineage identifies where sensitive data has been copied

**Teaching sequence:**
1. Begin with the practical problem that privacy, retention and audit governance is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A customer requests account closure; access is disabled and data is removed or anonymised under policy without retaining unnecessary personal content in logs.

**Practical exercise:** Create a data inventory and retention matrix for five customer fields, including backups and analytics exports.

**Common mistakes:** Memorising the name of privacy, retention and audit governance without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of privacy, retention and audit governance without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain privacy, retention and audit governance, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-data-privacy-retention-lifecycle.svg` — Data is collected for a stated purpose, restricted to authorized use, reviewed against retention rules and deleted or anonymised under policy.

## Practical Activities

Design database security controls for a multi-tenant support system and test that one tenant cannot read another tenant's rows.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Threat Modelling and Data Classification | 01-database-threat-and-data-classification.svg | Assets of different sensitivity map to access, encryption, audit and retention controls across the database trust boundary. |
| Authentication, Secrets and Encryption | 02-database-security-layers.svg | The stack shows identity and secret controls, encrypted transport, database authorization, protected storage and monitored audit evidence. |
| Row-Level Security and Tenant Isolation | 03-row-level-tenant-isolation.svg | Two tenant sessions query one physical table; a policy exposes only rows matching the trusted tenant context. |
| Privacy, Retention and Audit Governance | 04-data-privacy-retention-lifecycle.svg | Data is collected for a stated purpose, restricted to authorized use, reviewed against retention rules and deleted or anonymised under policy. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
