---
chapter_id: SYSTEM-DESIGN-CH22
chapter_number: 22
title: "Architecture Review, System Design Interviews and Capstone"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Advanced"
estimated_minutes: 360
order: 22
---

# Chapter 22 — Architecture Review, System Design Interviews and Capstone

## Chapter Overview

Consolidate professional method: clarify, estimate, model APIs/data, draw architecture, investigate bottlenecks, handle failure/security/operations and communicate trade-offs.

## Why This Chapter Matters

Professional readiness requires sound architecture and ability to explain, review and evolve decisions under constraints.

## Course Connection and Prerequisites

Builds on Chapter 21. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Run time-boxed design discussions.
- Review architecture across quality dimensions.
- Deliver complete capstone package.
- Identify post-launch validation needs.

## Lesson Index and Concept Coverage

### Lesson 1 — A Repeatable System Design Interview and Discovery Method

**Status:** in-progress — complete learner-facing manuscript drafted; unpublished.

Teach a repeatable 45-minute collaborative method: clarify product scope and assumptions; define functional and quality requirements; estimate average and peak workload; model APIs and data invariants; draw context, containers and request paths; select a deep dive by impact, likelihood, uncertainty and irreversibility; explain recommendations, alternatives, downside, mitigation and validation; finish with a concise synthesis.

**Worked example:** Run a 45-minute URL-shortener design using 10 million new links/month and 100 million redirects/day, then adapt to 10× redirect traffic and zero-RPO survival of a primary-region loss.

**Practical activity:** Complete timed practice, produce discovery notes, workload estimates, API/data models, architecture paths, deep-dive analysis and a self-scored review.

**Misconceptions to address:** Jump to tools before requirements.; Draw boxes without request paths.

### Lesson 2 — Architecture Review, Risks and Decision Documentation

**Status:** in-progress — complete learner-facing manuscript drafted; unpublished.

Review architecture across correctness/data integrity, scale/performance, reliability/recovery, security/privacy, operations/observability, cost and evolution. Covers evidence collection, critical-user-journey review, dependency graphs, synchronous failure chains, shared-resource coupling, findings versus assumptions, severity and likelihood, risk registers, accepted-risk governance, option comparison, ADRs and measurable validation plans.

**Worked example:** Review a marketplace proposal with a shared database, synchronous checkout fan-out and weak observability. Identify risks in data ownership, downstream availability, idempotency, recovery evidence and tenant isolation without assuming that a shared database is automatically wrong.

**Practical activity:** Produce an evidence-backed architecture review with prioritised findings, ADR, risk register, named owners, accepted risks and validation actions.

**Misconceptions to address:** Review aesthetics not behavior.; Raise concern without evidence.

### Lesson 3 — Capstone: Design a Complete Multi-Tenant Product

**Status:** in-progress — complete learner-facing capstone manuscript drafted; unpublished.

Convert a multi-tenant collaboration workspace brief into an end-to-end, evidence-ready architecture. The design separates user identity, tenant and membership; establishes trusted tenant context; compares pooled, schema-per-tenant, database-per-tenant and hybrid isolation; models tenant-owned data and same-tenant relationships; sizes request, concurrency and storage workloads; and defines APIs, modules, synchronous/asynchronous paths, security, SLOs, cost, lifecycle and recovery.

**Worked example:** A collaboration workspace for an assumed 2,000 tenants, 80,000 provisioned members and 20,000 daily active members. The learner estimates 2 million API requests/day and approximately 185 requests/second at an illustrative 8× peak factor, then evaluates tenant skew and large-customer imports.

**Practical activity:** Produce requirements and assumptions, context/container diagrams, tenant-aware data model, API contracts, request sequences, capacity estimate, threat model, SLOs, cost model, at least two ADRs, a risk register and a validation plan.

**Misconceptions to address:** Treat tenant ID as permission; rely on UI filters or UUIDs; ignore cache/object/queue/search isolation; assume average-tenant capacity is enough; split into microservices without a reason.

### Lesson 4 — Final Assessment, Portfolio Presentation and Professional Readiness

**Status:** in-progress — complete learner-facing final assessment and portfolio-readiness manuscript drafted; unpublished.

Evaluate independent system-design competence through a structured rubric, timed scenario, panel defence and revision exercise. The assessment checks problem framing, workload, data correctness, APIs, architecture boundaries, scalability, reliability, security, operations, cost and communication. Critical correctness and safety failures are treated as gates rather than compensated by presentation quality.

**Worked example:** Design a reserved-seat ticketing and flash-sale platform with 12,000 tickets and 250,000 expected visitors in ten minutes. Calculate traffic and concurrency, protect the inventory invariant, handle unknown payment outcomes, then respond to changed regional RPO/RTO and cost requirements.

**Practical activity:** Complete an independent design pack, defend consistency/failover/cost decisions, revise from reviewer feedback and publish an honest portfolio README with diagrams, calculations, ADRs, evidence levels and unresolved risks.

**Misconceptions to address:** Claim readiness from a diagram or score alone; hide unresolved risks; present a plan as a test result; claim production experience from a prototype; optimise for technology fashion instead of requirements.

## Practical Project

Design a multi-tenant marketplace/collaboration platform with requirements, capacity, API/data, architecture, SLO, security, cost and ADR.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| A Repeatable System Design Interview and Discovery Method | 1 | [01-a-repeatable-system-design-interview-and-discovery-method.svg](./assets/svg/01-a-repeatable-system-design-interview-and-discovery-method.svg) | A timed sequence from clarification through deep dive and review. |
| Architecture Review, Risks and Decision Documentation | 2 | [02-architecture-review-risks-and-decision-documentation.svg](./assets/svg/02-architecture-review-risks-and-decision-documentation.svg) | Architecture review across correctness, scale, reliability, security, operations and cost. |
| Capstone: Design a Complete Multi-Tenant Product | 3 | [03-capstone-design-a-complete-multi-tenant-product.svg](./assets/svg/03-capstone-design-a-complete-multi-tenant-product.svg) | Capstone flow linking requirements and workload to architecture and controls. |
| Final Assessment, Portfolio Presentation and Professional Readiness | 4 | [04-final-assessment-portfolio-presentation-and-professional-readiness.svg](./assets/svg/04-final-assessment-portfolio-presentation-and-professional-readiness.svg) | Readiness loop from concept mastery through independent design, review and revision. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `in-progress` while manuscripts, review or validation remain outstanding; use `completed` only after the chapter review criteria pass and `published` only after website verification.
