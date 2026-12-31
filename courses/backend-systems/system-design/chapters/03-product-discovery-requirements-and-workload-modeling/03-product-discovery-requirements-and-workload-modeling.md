---
chapter_id: SYSTEM-DESIGN-CH03
chapter_number: 3
title: "Product Discovery, Requirements and Workload Modeling"
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Beginner"
estimated_minutes: 210
order: 3
---

# Chapter 3 — Product Discovery, Requirements and Workload Modeling

## Chapter Overview

Turn ambiguous product requests into designable problems through actors, workflows, functional behavior, quality constraints, assumptions and scope.

## Why This Chapter Matters

Weak designs solve imagined problems. Requirements clarify success and prevent overbuilding or missing critical constraints.

## Course Connection and Prerequisites

Builds on Chapter 2. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Elicit requirements from scenarios.
- Write testable functional and measurable non-functional requirements.
- Identify actors, constraints and assumptions.
- Prioritise and validate requirements.

## Lesson Index and Concept Coverage

### Lesson 1 — Frame the Problem and Identify Stakeholders

Move from a one-line request to a bounded problem statement grounded in user and business outcomes.

**Concepts:** stakeholders and roles; problem statement and success measure; user journey and use case; system boundary and dependencies.

**Worked example:** Turn “build a food delivery app” into a bounded first release for customer, restaurant and courier.

**Practical activity:** Produce a stakeholder map and primary user journey for appointment booking.

**Misconceptions to address:** Confuse requested feature with underlying problem.; Ignore external providers.

### Lesson 2 — Functional Requirements, Workflows and Business Rules

Specify observable behavior through capabilities, states, valid transitions and business invariants.

**Concepts:** functional requirement and use case; workflow and state transition; business rule and invariant; acceptance criteria.

**Worked example:** Specify booking creation, confirmation, rescheduling and cancellation with payment rules.

**Practical activity:** Write ticket-reservation acceptance criteria including final-seat race.

**Misconceptions to address:** Describe only happy path.; Leave state transitions vague.

### Lesson 3 — Non-Functional Requirements and Service Objectives

Turn vague quality terms into measurable constraints that influence design.

**Concepts:** latency and availability targets; SLI, SLO and SLA concepts; data sensitivity and retention; recovery requirements.

**Worked example:** Define p95 latency and availability objectives for search, checkout and notification.

**Practical activity:** Create NFR table for student-results portal and explain targets.

**Misconceptions to address:** Use averages alone.; Defer security/privacy.

### Lesson 4 — Assumptions, Scope, Priorities and Requirement Validation

Make uncertainty visible, choose an MVP boundary and validate assumptions with stakeholders.

**Concepts:** assumption and risk register; MVP and prioritisation; constraints and dependencies; traceability and validation.

**Worked example:** Prioritise an MVP for a local marketplace while deferring recommendation features.

**Practical activity:** Create assumption register and must/should/could/won't scope.

**Misconceptions to address:** Treat assumptions as facts.; Expand scope without revising estimates.

## Practical Project

Create an appointment-booking requirements brief with actors, workflows, SLOs and open questions.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Frame the Problem and Identify Stakeholders | 1 | [01-frame-the-problem-and-identify-stakeholders.svg](./assets/svg/01-frame-the-problem-and-identify-stakeholders.svg) | Discovery funnel from product brief through stakeholder needs and journeys to a bounded problem. |
| Functional Requirements, Workflows and Business Rules | 2 | [02-functional-requirements-workflows-and-business-rules.svg](./assets/svg/02-functional-requirements-workflows-and-business-rules.svg) | Reservation state machine showing valid transitions and rejected states. |
| Non-Functional Requirements and Service Objectives | 3 | [03-non-functional-requirements-and-service-objectives.svg](./assets/svg/03-non-functional-requirements-and-service-objectives.svg) | Quality-attribute matrix of measurable service targets. |
| Assumptions, Scope, Priorities and Requirement Validation | 4 | [04-assumptions-scope-priorities-and-requirement-validation.svg](./assets/svg/04-assumptions-scope-priorities-and-requirement-validation.svg) | Validation sequence from facts and assumptions to agreed scope. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
