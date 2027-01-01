---
chapter_id: SYSTEM-DESIGN-CH16
chapter_number: 16
title: "Architecture Styles and Service Boundaries"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate–Advanced"
estimated_minutes: 270
order: 16
---

# Chapter 16 — Architecture Styles and Service Boundaries

## Chapter Overview

Compare monoliths, modular monoliths, service-oriented and microservice architectures. Identify bounded contexts, ownership, contracts and migration paths.

## Why This Chapter Matters

Architecture affects deployment, teams, data ownership, failure boundaries and operations.

## Course Connection and Prerequisites

Builds on Chapter 15. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Compare architecture styles.
- Identify domain boundaries and data owners.
- Design service communication/contracts.
- Plan incremental migration.

## Lesson Index and Concept Coverage

### Lesson 1 — Monoliths, Modular Monoliths and Microservices

Compare deployment, modularity and operational costs rather than follow fashion.

**Concepts:** monolith deployable; modular monolith and contracts; microservice autonomy; operational and communication overhead.

**Worked example:** Evaluate startup backend against large marketplace with separate teams.

**Practical activity:** Recommend architecture for three-engineer team and modest traffic.

**Misconceptions to address:** Call monolith bad.; Split by table/screen.

### Lesson 2 — Bounded Contexts, Domain Boundaries and Data Ownership

Use business language and lifecycle differences to find boundaries and avoid shared DB coupling.

**Concepts:** bounded context and language; aggregate/ownership boundary; database-per-service; cross-context read needs.

**Worked example:** Separate identity, billing account and delivery recipient concepts.

**Practical activity:** Map university contexts and ownership for enrolment/payment.

**Misconceptions to address:** Treat noun as universal entity.; Share tables to avoid APIs.

### Lesson 3 — Inter-Service Communication and Contract Governance

Design service collaboration around latency, coupling, retry and compatibility.

**Concepts:** request/response and RPC; events and async collaboration; timeouts/dependency graph; consumer compatibility.

**Worked example:** Coordinate order, payment and shipping during checkout.

**Practical activity:** Create contract plan for inventory events consumed by search/analytics.

**Misconceptions to address:** Build long sync chains.; Publish raw DB rows.

### Lesson 4 — Migration Patterns, Strangler Design and Team Topology

Show how architecture evolves and why boundaries must support software and team ownership.

**Concepts:** strangler and routing seam; data migration/backfill; expand-contract; Conway's Law.

**Worked example:** Extract notifications from legacy monolith without delivery interruption.

**Practical activity:** Create staged reporting migration plan.

**Misconceptions to address:** Rewrite everything first.; Dual-write indefinitely.

## Practical Project

Review a growing commerce backend and recommend modularisation or extraction only when justified.

## Production Status

Four learner-facing manuscripts remain in-progress and unpublished. The opening summaries, prerequisites and learning objectives have been revised to identify the specific dependency and design decisions for each lesson: deployment/module boundaries; domain language and data ownership; inter-service interaction and contract evolution; and incremental migration/cutover. Technical review, exhaustive link validation, SVG XML/render checks, repository validation and preview integration remain outstanding.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Monoliths, Modular Monoliths and Microservices | 1 | [01-monoliths-modular-monoliths-and-microservices.svg](./assets/svg/01-monoliths-modular-monoliths-and-microservices.svg) | Comparison across deployment, modularity, autonomy and overhead. |
| Bounded Contexts, Domain Boundaries and Data Ownership | 2 | [02-bounded-contexts-domain-boundaries-and-data-ownership.svg](./assets/svg/02-bounded-contexts-domain-boundaries-and-data-ownership.svg) | Context map separates overloaded domain concepts into independently owned areas. |
| Inter-Service Communication and Contract Governance | 3 | [03-inter-service-communication-and-contract-governance.svg](./assets/svg/03-inter-service-communication-and-contract-governance.svg) | Hybrid sequence with synchronous decisions and async event propagation. |
| Migration Patterns, Strangler Design and Team Topology | 4 | [04-migration-patterns-strangler-design-and-team-topology.svg](./assets/svg/04-migration-patterns-strangler-design-and-team-topology.svg) | Incremental migration from legacy component through verified new path. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
