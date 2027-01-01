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

Integrate course into end-to-end architecture with workload assumptions and explicit boundaries.

**Concepts:** tenant isolation and requirements; capacity and API/data; service architecture and paths; failure/security/observability/cost.

**Worked example:** Design team workspace, marketplace, learning platform or appointment service.

**Practical activity:** Deliver diagrams, model, sequences, capacity, threat model, SLO and ADRs.

**Misconceptions to address:** Skip distinctive constraints.; Ignore tenant isolation.

### Lesson 4 — Final Assessment, Portfolio Presentation and Professional Readiness

Validate independent competence and present architecture as a reviewable portfolio artefact.

**Concepts:** design rubric and competencies; scenario assessment; portfolio documentation; revision and learning plan.

**Worked example:** Present capstone to panel challenging consistency, failover and cost.

**Practical activity:** Create portfolio brief with diagrams, ADRs and self-assessment.

**Misconceptions to address:** Claim readiness from diagram alone.; Hide unresolved risks.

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
