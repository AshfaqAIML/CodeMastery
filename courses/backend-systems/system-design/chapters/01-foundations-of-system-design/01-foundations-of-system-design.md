---
chapter_id: SYSTEM-DESIGN-CH01
chapter_number: 1
title: "Foundations of System Design and Systems Thinking"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner"
estimated_minutes: 210
order: 1
---

# Chapter 1 — Foundations of System Design and Systems Thinking

## Chapter Overview

Define software systems, boundaries, actors, components, interfaces and quality attributes. Move from a familiar product need to responsibility maps and architecture views.

## Why This Chapter Matters

Technology choices have no meaning until the problem, system boundary, responsibilities and operating constraints are understood.

## Course Connection and Prerequisites

This is the opening chapter; no prior subject knowledge is required.

## Learning Objectives

- Define system, subsystem, component, service, interface and architecture.
- Decompose a product into responsibilities and trace a request.
- Distinguish functional requirements from quality attributes.
- Explain architecture as decisions and constraints, not just boxes.

## Lesson Index and Concept Coverage

### Lesson 1 — What Is a Software System and Why Design It?

Introduce system design through a familiar product problem; define boundaries and the difference between writing a function and designing a dependable product.

**Concepts:** system boundary and context; actors, clients, servers and external dependencies; requirements versus implementation choices; reliability, performance, security and maintainability.

**Worked example:** Compare a local todo script with a multi-user task application and identify new coordination, security and availability needs.

**Practical activity:** Write a context statement for a library-booking app, including inclusions and exclusions.

**Misconceptions to address:** Treat the visible app as the entire system.; Choose technology before understanding the problem.

### Lesson 2 — Decomposing a Product into Components and Responsibilities

Assign coherent responsibilities to components while exposing dependencies and avoiding accidental coupling.

**Concepts:** component and subsystem; separation of concerns; cohesion and coupling; responsibility and data ownership.

**Worked example:** Decompose a course-registration product into identity, catalogue, enrolment, payment and notification capabilities.

**Practical activity:** Create a component map for a booking app and state what each component owns.

**Misconceptions to address:** Create one service per noun without justification.; Allow multiple components to own the same critical data.

### Lesson 3 — Architecture Views, Interfaces and Communication Paths

Use context, container, component and deployment views to answer specific architecture questions.

**Concepts:** system context and container views; component and deployment views; interfaces and contracts; request versus event flow.

**Worked example:** Draw context and container views for an online learning platform and trace lesson-progress updates.

**Practical activity:** Produce a stakeholder context view and technical component view of the same system.

**Misconceptions to address:** Use one diagram for every concern.; Draw unlabelled arrows.

### Lesson 4 — Quality Attributes and Architectural Trade-offs

Balance measurable qualities and justify a conditional choice from explicit workload constraints.

**Concepts:** availability, latency and throughput; consistency and durability; security and operability; trade-offs and architecture decision records.

**Worked example:** Compare strong read-after-write behavior with geographically local reads for a collaborative document service.

**Practical activity:** Write an ADR choosing a consistency approach for a notes app.

**Misconceptions to address:** Treat all qualities equally.; Record decisions without assumptions.

## Practical Project

Create context and container views for a task-management product; annotate responsibilities, interfaces, data owners and failure paths.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| What Is a Software System and Why Design It? | 1 | [01-what-is-a-software-system-and-why-design-it.svg](./assets/svg/01-what-is-a-software-system-and-why-design-it.svg) | A framing path from user goal through boundary definition and components to dependable outcome. |
| Decomposing a Product into Components and Responsibilities | 2 | [02-decomposing-a-product-into-components-and-responsibilities.svg](./assets/svg/02-decomposing-a-product-into-components-and-responsibilities.svg) | A layered decomposition of interface, domain responsibilities, owned data and external dependencies. |
| Architecture Views, Interfaces and Communication Paths | 3 | [03-architecture-views-interfaces-and-communication-paths.svg](./assets/svg/03-architecture-views-interfaces-and-communication-paths.svg) | A labelled request path across browser, API, domain component, data interface and external service. |
| Quality Attributes and Architectural Trade-offs | 4 | [04-quality-attributes-and-architectural-trade-offs.svg](./assets/svg/04-quality-attributes-and-architectural-trade-offs.svg) | A trade-off matrix relating user impact and quality targets to competing options. |

## Current Progress

- [x] Four learner-facing lesson manuscripts drafted.
- [x] Existing lesson-specific SVG assets linked from the manuscripts.
- [ ] Subject-matter review and technical edit.
- [ ] XML parsing and rendered visual inspection of the four SVGs.
- [ ] Repository-wide Markdown/frontmatter validation and preview integration.

**Chapter status:** `in-progress`. The manuscripts are authored drafts; they are not published.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
