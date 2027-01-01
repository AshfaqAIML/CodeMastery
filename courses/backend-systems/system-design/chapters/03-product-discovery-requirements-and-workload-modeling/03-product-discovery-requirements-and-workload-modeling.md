---
chapter_id: SYSTEM-DESIGN-CH03
chapter_number: 3
title: "Product Discovery, Requirements and Workload Modeling"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 210
order: 3
---

# Chapter 3 — Product Discovery, Requirements and Workload Modeling

## Chapter Overview

Turn ambiguous product requests into designable problems through stakeholders, workflows, functional behavior, measurable quality constraints, workload characteristics, assumptions and scope.

## Why This Chapter Matters

Weak designs solve imagined problems. Requirements clarify success and prevent overbuilding or missing critical constraints. The system designer must understand both the intended behavior and the quality with which that behavior must be delivered.

## Course Connection and Prerequisites

Builds on Chapter 2. Learners should understand request/response behavior, network dependencies and basic service boundaries. Earlier concepts are briefly recapped where needed.

## Learning Objectives

- Elicit requirements from scenarios and stakeholder evidence.
- Write testable functional requirements and business rules.
- Model workflows, states, transitions and acceptance criteria.
- Write measurable non-functional requirements and service objectives.
- Identify workload shape, data sensitivity, retention and recovery needs.
- Record assumptions, constraints and dependencies.
- Prioritise a coherent MVP and validate requirements.

## Lesson Index

| Lesson | Title | Core coverage | Status |
|---|---|---|---|
| 1 | Frame the Problem and Identify Stakeholders | Stakeholders, actors, problem statements, success measures, journeys, use cases, system boundaries and dependencies | in-progress |
| 2 | Functional Requirements, Workflows and Business Rules | Functional requirements, workflow, states, transitions, business rules, invariants and acceptance criteria | in-progress |
| 3 | Non-Functional Requirements and Service Objectives | Latency, availability, SLI/SLO/SLA, workload characteristics, data privacy/retention and recovery objectives | in-progress |
| 4 | Assumptions, Scope, Priorities and Requirement Validation | Facts and assumptions, risk register, MVP, MoSCoW, constraints, dependencies, traceability and validation | in-progress |

## Practical Project

Create an appointment-booking requirements brief with:
- stakeholder and actor map;
- user journeys and use cases;
- functional requirements, workflow and business rules;
- measurable NFRs with SLI/SLO definitions;
- workload profile and critical periods;
- data sensitivity and retention expectations;
- RTO and RPO;
- assumption/risk register;
- MVP scope and open questions;
- traceability from requirements to acceptance criteria and evidence.

## Chapter Assessment

Learners must show that each requirement has a clear actor or purpose, observable behavior or measurable quality, known assumptions and explicit failure conditions. The brief must distinguish facts from assumptions and justify why some features are in or out of scope.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Frame the Problem and Identify Stakeholders | 1 | [01-frame-the-problem-and-identify-stakeholders.svg](./assets/svg/01-frame-the-problem-and-identify-stakeholders.svg) | Discovery from the vague brief through stakeholders, journeys, boundaries and measurable outcome. |
| Functional Requirements, Workflows and Business Rules | 2 | [02-functional-requirements-workflows-and-business-rules.svg](./assets/svg/02-functional-requirements-workflows-and-business-rules.svg) | Appointment reservation lifecycle, valid transitions and business invariant. |
| Non-Functional Requirements and Service Objectives | 3 | [03-non-functional-requirements-and-service-objectives.svg](./assets/svg/03-non-functional-requirements-and-service-objectives.svg) | Search, checkout and notification have different quality measures; SLI/SLO/SLA distinction. |
| Assumptions, Scope, Priorities and Requirement Validation | 4 | [04-assumptions-scope-priorities-and-requirement-validation.svg](./assets/svg/04-assumptions-scope-priorities-and-requirement-validation.svg) | Uncertainty register, validation, prioritised MVP and evidence traceability. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter requirements brief demonstrates the stated learning objectives.
- Keep status at in-progress until review and validation are complete; use completed only after checks pass and published only after website verification.

## Status

The four learner-facing manuscripts and topic-specific SVGs have been drafted. This chapter remains unpublished and requires subject-matter review, XML/rendered SVG inspection, Markdown/frontmatter/link validation, repository checks and course-preview verification.
