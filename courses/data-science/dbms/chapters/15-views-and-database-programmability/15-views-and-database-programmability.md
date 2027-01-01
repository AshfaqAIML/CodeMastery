---
chapter_id: DBMS-CH15
chapter_number: 15
title: "Views and Database Programmability"
course_id: DBMS
status: planned
difficulty: "intermediate"
estimated_minutes: 240
order: 15
---

# Chapter 15 — Views and Database Programmability

## Chapter Overview

Understand how database objects expose stable interfaces, encapsulate repeated logic and maintain derived results without turning the database into an unstructured application layer.

## Why This Chapter Matters

Understand how database objects expose stable interfaces, encapsulate repeated logic and maintain derived results without turning the database into an unstructured application layer. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

240 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Create and explain views as named relational interfaces.
- Distinguish ordinary views from materialized views and define refresh strategies.
- Compare functions, procedures and triggers, including transaction implications.
- Choose which rules belong in database objects and which belong in application services.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. views and updatability
2. materialized views and refresh
3. functions and procedures
4. triggers and generated values
5. database/application responsibility boundaries

## Lesson Architecture

### Lesson 15.1 — Views as Stable Interfaces

**Summary:** Create a view that presents a useful subset or join of base tables and explain its benefits and limits.

**Objectives:**
- Explain views as stable interfaces using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A view is a named query, not necessarily stored result data
- Views can expose a narrow interface and hide unused columns
- Some simple views are updatable; grouped or joined views may not be

**Teaching sequence:**
1. Begin with the practical problem that views as stable interfaces is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Create support_order_summary with order number, customer name, date and status while excluding internal fraud notes.

**Practical exercise:** Build support and reporting views; prove a role can read its view without direct access to every base-table field.

**Common mistakes:** Memorising the name of views as stable interfaces without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of views as stable interfaces without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain views as stable interfaces, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-view-abstraction.svg` — Application roles query a named view; the DBMS plans the view over underlying relations and exposes only selected data.

### Lesson 15.2 — Materialized Views and Refresh Strategies

**Summary:** Explain how materialized views store derived results and choose refresh schedules or incremental maintenance based on freshness and workload.

**Objectives:**
- Explain materialized views and refresh strategies using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Materialized views store query results and need refresh
- Staleness measures the gap between stored results and source data
- Refresh frequency trades freshness against write and compute cost

**Teaching sequence:**
1. Begin with the practical problem that materialized views and refresh strategies is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A sales dashboard can tolerate five-minute delay in totals, but inventory availability cannot rely on stale data.

**Practical exercise:** Choose refresh policies for three reporting requirements and measure refresh on a generated dataset.

**Common mistakes:** Memorising the name of materialized views and refresh strategies without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of materialized views and refresh strategies without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain materialized views and refresh strategies, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-materialized-view-refresh-cycle.svg` — Source tables change; a refresh updates the stored result and validation checks that it meets the freshness target.

### Lesson 15.3 — Functions, Procedures and Triggers

**Summary:** Compare database functions, procedures and triggers and trace when each runs relative to a statement or transaction.

**Objectives:**
- Explain functions, procedures and triggers using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Functions return values or rows when called
- Procedures execute a sequence of operations
- Triggers run automatically on configured table events as part of statement processing

**Teaching sequence:**
1. Begin with the practical problem that functions, procedures and triggers is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A trigger records a status-change audit event, while a function returns a calculated order total to its caller.

**Practical exercise:** Create one function and one small trigger in a practice schema; test success, failure, rollback and repeat invocation.

**Common mistakes:** Memorising the name of functions, procedures and triggers without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of functions, procedures and triggers without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain functions, procedures and triggers, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-functions-procedures-triggers.svg` — A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction.

### Lesson 15.4 — Sequences, Generated Values and Logic Boundaries

**Summary:** Use sequences and generated columns appropriately and decide which rules belong in database logic versus application services.

**Objectives:**
- Explain sequences, generated values and logic boundaries using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Sequences generate concurrent identifiers but are not normally gapless
- Generated columns compute values from other row fields under DBMS rules
- Data invariants belong near the data; external orchestration belongs at a service boundary

**Teaching sequence:**
1. Begin with the practical problem that sequences, generated values and logic boundaries is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An order_id uses an identity generator, a line_total is derived from quantity and price, and sending an email remains an application workflow.

**Practical exercise:** Classify ten application rules and implement an identity column plus one generated expression.

**Common mistakes:** Memorising the name of sequences, generated values and logic boundaries without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of sequences, generated values and logic boundaries without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain sequences, generated values and logic boundaries, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-database-vs-application-logic.svg` — The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration.

## Practical Activities

Build a reporting view, refresh a materialized summary and use a trigger or procedure only where the business rule benefits from database-side enforcement.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Views as Stable Interfaces | 01-view-abstraction.svg | Application roles query a named view; the DBMS plans the view over underlying relations and exposes only selected data. |
| Materialized Views and Refresh Strategies | 02-materialized-view-refresh-cycle.svg | Source tables change; a refresh updates the stored result and validation checks that it meets the freshness target. |
| Functions, Procedures and Triggers | 03-functions-procedures-triggers.svg | A caller invokes a function or procedure directly; a trigger is attached to a table event and runs within the triggering transaction. |
| Sequences, Generated Values and Logic Boundaries | 04-database-vs-application-logic.svg | The diagram separates durable constraints and data operations from user interaction, external messaging and workflow orchestration. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
