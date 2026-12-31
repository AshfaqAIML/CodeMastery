---
chapter_id: DBMS-CH21
chapter_number: 21
title: "Capstone Project"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 720
order: 21
---

# Chapter 21 — Capstone Project

## Chapter Overview

Design, implement, secure, operate and defend a complete database for a realistic application using relational, transactional and operational skills.

## Why This Chapter Matters

Design, implement, secure, operate and defend a complete database for a realistic application using relational, transactional and operational skills. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

720 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Convert a written domain brief into requirements, ER diagrams and a justified relational schema.
- Implement keys, constraints, migrations and realistic sample data.
- Build a representative workload and validate transaction behaviour.
- Apply roles, connection management, backup and monitoring controls.
- Tune the workload using plans and measurements, then defend design trade-offs.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. requirements and data modelling
2. schema implementation and constraints
3. workload and transaction testing
4. security and operational readiness
5. performance evidence and design defence

## Lesson Architecture

### Lesson 21.1 — Model a Real Domain

**Summary:** Turn a written brief into a domain model, relationship diagram, candidate keys and an initial normalised schema.

**Objectives:**
- Explain model a real domain using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Requirements reveal entities, events and business rules
- The grain defines what one row represents
- Keys and cardinality express identity and relationship rules

**Teaching sequence:**
1. Begin with the practical problem that model a real domain is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Model a training centre with learners, instructors, course runs, enrolments, payments and certificates; define each table's row meaning.

**Practical exercise:** Submit a requirements table, ER diagram, proposed relations, key choices and assumptions for stakeholder confirmation.

**Common mistakes:** Memorising the name of model a real domain without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of model a real domain without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain model a real domain, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-capstone-requirements-to-data-model.svg` — The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema.

### Lesson 21.2 — Build the Schema and Enforce Integrity

**Summary:** Implement the approved schema using versioned DDL, keys, constraints and an initial migration.

**Objectives:**
- Explain build the schema and enforce integrity using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- DDL creates database objects and rules
- Constraints encode business invariants at the data boundary
- Migration ordering respects dependencies

**Teaching sequence:**
1. Begin with the practical problem that build the schema and enforce integrity is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Implement Learner, Course, CourseRun and Enrolment with keys, fee and status constraints, creating objects in dependency order.

**Practical exercise:** Commit schema and migration files; provide one successful insert and one rejected insert for every important invariant.

**Common mistakes:** Memorising the name of build the schema and enforce integrity without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of build the schema and enforce integrity without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain build the schema and enforce integrity, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-capstone-schema-integrity.svg` — The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests.

### Lesson 21.3 — Load Data and Implement the Workload

**Summary:** Load representative data and implement core reads and writes with transaction boundaries and automated checks.

**Objectives:**
- Explain load data and implement the workload using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Parent rows load before dependent rows
- Reproducible seed data enables repeatable tests
- Business operations should use transaction boundaries that match their invariants

**Teaching sequence:**
1. Begin with the practical problem that load data and implement the workload is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An enrolment transaction checks seat availability, creates an enrolment and updates the seat count without allowing two concurrent sessions to reserve the final seat.

**Practical exercise:** Load reproducible data, run workload scripts and provide evidence for success, invalid operations and rollback.

**Common mistakes:** Memorising the name of load data and implement the workload without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of load data and implement the workload without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain load data and implement the workload, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-capstone-data-load-workload.svg` — Deterministic data generation, dependency-ordered loading and integrity checks precede the representative application workload.

### Lesson 21.4 — Secure and Operate the Database

**Summary:** Create application roles, protect sensitive data, control connections, verify backups and monitor operational health.

**Objectives:**
- Explain secure and operate the database using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Object ownership differs from application privileges
- Least-privilege roles separate writing and reporting capabilities
- A backup is proven only by a verified restore

**Teaching sequence:**
1. Begin with the practical problem that secure and operate the database is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** The application role can create orders but cannot alter tables; reporting can read an approved view; migrations use a separate owner role.

**Practical exercise:** Submit grants, a permission test matrix, backup and restore evidence, and a short operational health report.

**Common mistakes:** Memorising the name of secure and operate the database without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of secure and operate the database without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain secure and operate the database, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-capstone-security-operations.svg` — The deployment identifies the schema owner, restricted application and reporting roles, protected backup destination and monitoring evidence.

### Lesson 21.5 — Tune and Defend the Design

**Summary:** Measure the stated workload, inspect query plans, create only justified indexes and defend the final architecture with evidence.

**Objectives:**
- Explain tune and defend the design using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A baseline captures the initial workload performance
- Query plans reveal operators and estimated work
- Index decisions trade read speed against write and storage costs

**Teaching sequence:**
1. Begin with the practical problem that tune and defend the design is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A composite index improves enrolment lookups but increases insert cost; the report explains whether the workload justifies it.

**Practical exercise:** Submit schema and migrations, tests, access matrix, restore proof, query plans, benchmark table and design defence.

**Common mistakes:** Memorising the name of tune and defend the design without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of tune and defend the design without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain tune and defend the design, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/05-capstone-performance-defence.svg` — Baseline and tuned plans are compared alongside read benefit, write cost, storage cost and the decision to keep or revert.

## Practical Activities

Deliver a working training-centre or order-management database with schema scripts, migrations, sample data, workload queries, role tests, backup verification and a measured performance report.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Model a Real Domain | 01-capstone-requirements-to-data-model.svg | The project moves from business statements to entities, a relationship diagram, key decisions and a validated initial schema. |
| Build the Schema and Enforce Integrity | 02-capstone-schema-integrity.svg | The diagram maps relations to DDL, keys and constraints, followed by migration execution and invalid-data rejection tests. |
| Load Data and Implement the Workload | 03-capstone-data-load-workload.svg | Deterministic data generation, dependency-ordered loading and integrity checks precede the representative application workload. |
| Secure and Operate the Database | 04-capstone-security-operations.svg | The deployment identifies the schema owner, restricted application and reporting roles, protected backup destination and monitoring evidence. |
| Tune and Defend the Design | 05-capstone-performance-defence.svg | Baseline and tuned plans are compared alongside read benefit, write cost, storage cost and the decision to keep or revert. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
