---
chapter_id: DBMS-CH16
chapter_number: 16
title: "Concurrency Control and Serializability"
course_id: DBMS
status: planned
difficulty: "advanced"
estimated_minutes: 300
order: 16
---

# Chapter 16 — Concurrency Control and Serializability

## Chapter Overview

Formalise concurrent transaction behaviour so learners can reason about schedules, serial equivalence and advanced concurrency strategies beyond individual isolation-level examples.

## Why This Chapter Matters

Formalise concurrent transaction behaviour so learners can reason about schedules, serial equivalence and advanced concurrency strategies beyond individual isolation-level examples. This chapter builds on previous database knowledge and prepares learners for later professional practice and the capstone.

## Estimated Learning Time

300 minutes including guided study, examples, practical tasks and assessment.

## Learning Objectives

- Represent interleaved operations as schedules and identify conflicts.
- Build a precedence graph and test conflict serializability.
- Explain predicate conflicts, serializable snapshot isolation and retries.
- Compare pessimistic and optimistic concurrency control.

## Prerequisites

Complete the preceding chapters in sequence; relevant concepts are reviewed before use.

## Chapter Concepts

1. transaction schedules and conflicts
2. conflict serializability and precedence graphs
3. predicate locking and SSI
4. optimistic concurrency and retries

## Lesson Architecture

### Lesson 16.1 — Schedules, Conflicts and Anomalies

**Summary:** Represent transactions as ordered read and write operations and identify interleavings that affect correctness.

**Objectives:**
- Explain schedules, conflicts and anomalies using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A schedule orders operations from multiple transactions
- Conflicts occur when different transactions access the same data with at least one write
- A serial schedule provides a correctness reference

**Teaching sequence:**
1. Begin with the practical problem that schedules, conflicts and anomalies is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Two warehouse transactions both read stock=1 before either writes stock=0; show why two orders may reserve one item.

**Practical exercise:** Create schedules for bank transfers and stock reservations; mark conflicts and explain possible final states.

**Common mistakes:** Memorising the name of schedules, conflicts and anomalies without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of schedules, conflicts and anomalies without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain schedules, conflicts and anomalies, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/01-concurrent-transaction-schedules.svg` — Separate transaction lanes show operation order on the same inventory item and how conflicting writes alter the outcome.

### Lesson 16.2 — Conflict Serializability and Precedence Graphs

**Summary:** Build a precedence graph from conflicting operations and use cycles to decide whether a schedule is conflict-serializable.

**Objectives:**
- Explain conflict serializability and precedence graphs using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A directed edge Ti → Tj requires Ti to precede Tj
- Acyclic precedence graphs admit a serial order
- A directed cycle proves the schedule is not conflict-serializable

**Teaching sequence:**
1. Begin with the practical problem that conflict serializability and precedence graphs is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** A schedule creates T1→T2 on one item and T2→T1 on another; the cycle proves it is not conflict-serializable.

**Practical exercise:** Complete precedence graphs for four schedules and write a serial order for every acyclic graph.

**Common mistakes:** Memorising the name of conflict serializability and precedence graphs without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of conflict serializability and precedence graphs without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain conflict serializability and precedence graphs, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/02-precedence-graph-cycle.svg` — Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence.

### Lesson 16.3 — Predicate Conflicts and Serializable Snapshot Isolation

**Summary:** Explain why row-level locks may not protect range-based business rules and how serializable systems detect dangerous dependency patterns.

**Objectives:**
- Explain predicate conflicts and serializable snapshot isolation using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- A predicate describes a set of rows, including rows not yet present
- A phantom enters a previously evaluated predicate result
- Serializable Snapshot Isolation tracks dangerous dependencies and may abort a transaction

**Teaching sequence:**
1. Begin with the practical problem that predicate conflicts and serializable snapshot isolation is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** Two doctors each see no appointment in a time slot and then both insert one; explain why locking only returned rows is insufficient.

**Practical exercise:** Reproduce a write-skew or overlapping-booking scenario under a practice DBMS and document a serializable retry.

**Common mistakes:** Memorising the name of predicate conflicts and serializable snapshot isolation without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of predicate conflicts and serializable snapshot isolation without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain predicate conflicts and serializable snapshot isolation, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/03-predicate-conflict-and-ssi.svg` — Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern.

### Lesson 16.4 — Optimistic Concurrency, Retries and Idempotency

**Summary:** Compare optimistic and pessimistic concurrency approaches and design retry-safe operations that do not duplicate external effects.

**Objectives:**
- Explain optimistic concurrency, retries and idempotency using correct terminology and a plain-language example.
- Trace the mechanism or decision process involved and identify its important assumptions.
- Apply the concept to a new database scenario and justify the chosen approach.

**Concepts:**
- Version columns detect stale client updates
- Conditional updates compare the expected version at write time
- Idempotency keys make retries safe for repeated commands

**Teaching sequence:**
1. Begin with the practical problem that optimistic concurrency, retries and idempotency is intended to solve.
2. Define each new term and distinguish it from the nearest related concept.
3. Trace the mechanism step by step using the lesson's diagram and a small example.
4. Work through the example, showing intermediate states and the result.
5. Compare a safe approach with a common incorrect or inefficient approach.
6. Complete the practical exercise and explain the reasoning behind the result.

**Worked example:** An operator edits stock version 12 while another transaction commits version 13; the stale update changes no row and forces a reload.

**Practical exercise:** Implement version-checked updates with two concurrent editors and add an idempotency key to a payment-like command.

**Common mistakes:** Memorising the name of optimistic concurrency, retries and idempotency without understanding the condition under which it applies.; Applying the technique without checking its integrity, concurrency or operational trade-offs.; Treating a product-specific implementation detail as a rule that every DBMS must follow.

**Assessment:** Explain the central rule of optimistic concurrency, retries and idempotency without looking at the lesson.; Apply the rule to a changed scenario and show the intermediate reasoning.; Identify one failure mode and describe how you would test for it.

**Expected outcome:** The learner can explain optimistic concurrency, retries and idempotency, apply it to a realistic example, and recognise the main trade-off or failure mode.

**SVG:** `assets/svg/04-optimistic-concurrency-retry.svg` — A client reads a version, attempts a conditional write, checks whether one row changed and either commits or reloads with fresh state.

## Practical Activities

Analyse inventory and booking schedules, classify them as serializable or not, and write a safe retry path for serialization failure.

## Chapter Assessment

Assess every lesson objective through concept checks, worked scenarios, practical execution and an explanation of the chosen design or operational trade-off.

## Expected Competencies

Learners can explain the chapter concepts, perform the practical task, identify a failure mode and defend their database choices.

## Visual Asset Index

| Lesson | SVG filename | Visual purpose |
|---|---|---|
| Schedules, Conflicts and Anomalies | 01-concurrent-transaction-schedules.svg | Separate transaction lanes show operation order on the same inventory item and how conflicting writes alter the outcome. |
| Conflict Serializability and Precedence Graphs | 02-precedence-graph-cycle.svg | Transactions are nodes and conflict order is directed edges; the displayed cycle makes the schedule non-serializable by conflict equivalence. |
| Predicate Conflicts and Serializable Snapshot Isolation | 03-predicate-conflict-and-ssi.svg | Two sessions evaluate the same time-range predicate then insert overlapping bookings; a dependency detector identifies the dangerous pattern. |
| Optimistic Concurrency, Retries and Idempotency | 04-optimistic-concurrency-retry.svg | A client reads a version, attempts a conditional write, checks whether one row changed and either commits or reloads with fresh state. |

## Further Reading

- Database System Concepts — Silberschatz, Korth and Sudarshan.
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
