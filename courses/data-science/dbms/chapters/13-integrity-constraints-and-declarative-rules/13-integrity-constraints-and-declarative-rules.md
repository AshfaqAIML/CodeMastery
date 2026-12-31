---
chapter_id: DBMS-CH13
chapter_number: 13
title: "Integrity Constraints and Declarative Rules"
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 240
order: 13
---

# Chapter 13 — Integrity Constraints and Declarative Rules

## Chapter Overview

Turn business rules into database-enforced constraints so invalid states are rejected even when several applications or users write to the same data.

## Why This Chapter Matters

Turn business rules into database-enforced constraints so invalid states are rejected even when several applications or users write to the same data. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Choose suitable data types, NOT NULL, DEFAULT, CHECK and generated-column rules.
- Design primary and unique constraints that represent candidate business keys.
- Configure foreign-key actions and understand deferred checks.
- Test schema invariants and evolve constraints safely.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. domain and nullability rules
2. unique and primary-key constraints
3. foreign keys and referential actions
4. constraint validation and invariant testing

## Lesson Architecture

### Lesson 13.1 — Domain, Nullability and Check Constraints

**Summary:** Define valid attribute values using types, NOT NULL, DEFAULT, CHECK and generated expressions.

**Objectives:**
- Explain domain, nullability and check constraints using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Types constrain the shape of values
- NOT NULL expresses mandatory presence
- CHECK expresses row predicates; DEFAULT applies when a value is omitted

**Teaching sequence:**
1. Begin with the practical problem that domain, nullability and check constraints is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An order line requires quantity greater than zero; delivery date may be unknown but cannot precede the order date.

**Practical exercise:** Write a table definition with positive quantity, non-negative amount and controlled status; test boundary values.

**Common mistakes:** Memorising the name of domain, nullability and check constraints without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of domain, nullability and check constraints without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain domain, nullability and check constraints, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-domain-and-check-constraints.svg` — Incoming values pass through type and nullability checks, then CHECK validation before being stored.

### Lesson 13.2 — Primary, Unique and Candidate-Key Constraints

**Summary:** Translate natural and surrogate identifiers into PRIMARY KEY, UNIQUE and composite constraints.

**Objectives:**
- Explain primary, unique and candidate-key constraints using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Candidate keys are minimal unique attribute sets
- A primary key is the selected row identifier
- Alternate and composite uniqueness must be enforced during concurrent writes

**Teaching sequence:**
1. Begin with the practical problem that primary, unique and candidate-key constraints is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Customer has a generated customer_id, while email must be unique when present; Enrolment is unique by learner_id plus course_run_id.

**Practical exercise:** Design Customer and Enrolment tables with primary and alternate unique constraints; demonstrate a concurrent duplicate attempt.

**Common mistakes:** Memorising the name of primary, unique and candidate-key constraints without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of primary, unique and candidate-key constraints without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain primary, unique and candidate-key constraints, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-primary-and-unique-constraints.svg` — The table highlights a generated primary key, a unique alternate identifier and a composite key across two attributes.

### Lesson 13.3 — Foreign Keys and Referential Actions

**Summary:** Define parent-child relationships and select RESTRICT, CASCADE, SET NULL or SET DEFAULT deliberately.

**Objectives:**
- Explain foreign keys and referential actions using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Foreign keys protect relationships between rows
- Referential actions define the response to a parent-key change
- Deferrable constraints can be checked at transaction end

**Teaching sequence:**
1. Begin with the practical problem that foreign keys and referential actions is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Deleting a draft order may cascade to draft lines, while historical invoices should normally restrict or follow an explicit lifecycle policy.

**Practical exercise:** Create a parent-child schema and test each referential action in a disposable database.

**Common mistakes:** Memorising the name of foreign keys and referential actions without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of foreign keys and referential actions without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain foreign keys and referential actions, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-foreign-key-referential-actions.svg` — One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes.

### Lesson 13.4 — Business Invariants and Constraint Testing

**Summary:** Translate multi-field business rules into constraints or transactional logic and test their behaviour under concurrent access.

**Objectives:**
- Explain business invariants and constraint testing using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- An invariant is a condition that every committed state must satisfy
- Row checks differ from cross-row and time-range rules
- Concurrency-safe tests are needed for unique and exclusion constraints

**Teaching sequence:**
1. Begin with the practical problem that business invariants and constraint testing is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A room cannot have overlapping confirmed reservations; compare an application-only check with a database exclusion constraint over time ranges.

**Practical exercise:** Create an invariants table with rule, scope, enforcement mechanism and a failing test for every rule.

**Common mistakes:** Memorising the name of business invariants and constraint testing without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of business invariants and constraint testing without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain business invariants and constraint testing, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-schema-invariant-test-pipeline.svg` — A business statement becomes a predicate, an enforcement mechanism, and valid, invalid and concurrent test cases.

## Practical Activities

Build an order schema whose constraints reject invalid quantities, duplicate invoice numbers, orphan order lines and impossible states.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Domain, Nullability and Check Constraints | 01-domain-and-check-constraints.svg | Incoming values pass through type and nullability checks, then CHECK validation before being stored. |
| Primary, Unique and Candidate-Key Constraints | 02-primary-and-unique-constraints.svg | The table highlights a generated primary key, a unique alternate identifier and a composite key across two attributes. |
| Foreign Keys and Referential Actions | 03-foreign-key-referential-actions.svg | One parent row connects to several dependent rows; different policies block, cascade or clear references when the parent changes. |
| Business Invariants and Constraint Testing | 04-schema-invariant-test-pipeline.svg | A business statement becomes a predicate, an enforcement mechanism, and valid, invalid and concurrent test cases. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
