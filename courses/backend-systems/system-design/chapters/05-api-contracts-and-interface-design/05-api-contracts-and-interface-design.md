---
chapter_id: SYSTEM-DESIGN-CH05
chapter_number: 5
title: "API Contracts and Interface Design"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Beginner–Intermediate"
estimated_minutes: 240
order: 5
---

# Chapter 5 — API Contracts and Interface Design

## Chapter Overview

Design predictable, secure and evolvable interfaces. Model resources, HTTP semantics, retries, pagination, versioning and API styles.

## Why This Chapter Matters

APIs shape client behavior, caching, security, deployment independence and internal freedom to change.

## Course Connection and Prerequisites

Builds on Chapter 4. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Design resource-oriented contracts.
- Use HTTP semantics and idempotency.
- Choose pagination, filtering and versioning.
- Select API styles for workload.

## Lesson Index and Concept Coverage

### Lesson 1 — Resources, Endpoints and API Boundaries

Translate business resources into stable interface contracts without exposing implementation details.

**Concepts:** resource nouns and endpoint paths; collection versus item operations; request/response schema; API boundary.

**Worked example:** Design task, user and project endpoints for team task API.

**Practical activity:** Write API spec for create/list/update/delete task.

**Misconceptions to address:** Expose internal fields.; Combine unrelated capabilities.

### Lesson 2 — HTTP Semantics, Idempotency and Error Design

Choose methods/errors that match operation semantics and make retries safe.

**Concepts:** safe and idempotent methods; status codes and domain errors; validation error schema; idempotency key and replay.

**Worked example:** Design payment-intent creation so retry cannot create duplicate charge.

**Practical activity:** Specify checkout error and retry rules.

**Misconceptions to address:** Assume POST retry-safe.; Generate new key for each retry.

### Lesson 3 — Pagination, Filtering, Versioning and Contract Evolution

Design bounded collection APIs and evolve contracts without breaking existing clients.

**Concepts:** offset and cursor pagination; stable ordering and continuation tokens; filters and page-size limits; compatibility and deprecation.

**Worked example:** Design a feed API with stable pagination while new posts arrive.

**Practical activity:** Plan a field addition across older mobile app versions.

**Misconceptions to address:** Return unbounded collection.; Remove fields without migration window.

### Lesson 4 — API Styles, Webhooks and Traffic Protection

Compare interaction styles and specify rate limits and secure callback delivery.

**Concepts:** REST, RPC, GraphQL and gRPC; WebSockets, SSE and webhooks; rate-limit algorithms and quotas; webhook signing and deduplication.

**Worked example:** Choose polling, WebSockets or webhook for order status.

**Practical activity:** Design partner API quotas and signed webhook contract.

**Misconceptions to address:** Assume webhooks deliver once.; Rate-limit only by shared IP.

## Practical Project

Design versioned task-service contract including validation, pagination, authorization, idempotency and errors.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Resources, Endpoints and API Boundaries | 1 | [01-resources-endpoints-and-api-boundaries.svg](./assets/svg/01-resources-endpoints-and-api-boundaries.svg) | API contract layers from client needs through resources to implementation. |
| HTTP Semantics, Idempotency and Error Design | 2 | [02-http-semantics-idempotency-and-error-design.svg](./assets/svg/02-http-semantics-idempotency-and-error-design.svg) | Idempotent-write flow with key validation and replayed result. |
| Pagination, Filtering, Versioning and Contract Evolution | 3 | [03-pagination-filtering-versioning-and-contract-evolution.svg](./assets/svg/03-pagination-filtering-versioning-and-contract-evolution.svg) | Contract evolution through additive changes, client migration and safe deprecation. |
| API Styles, Webhooks and Traffic Protection | 4 | [04-api-styles-webhooks-and-traffic-protection.svg](./assets/svg/04-api-styles-webhooks-and-traffic-protection.svg) | Comparison of API interaction patterns by direction and workload. |

## Manuscript Production Status

- Four full learner-facing manuscripts authored and marked `in-progress` (`published: false`).
- Four topic-specific SVGs refreshed and embedded in their matching lessons.
- Draft word counts: Lesson 1 1,699; Lesson 2 1,743; Lesson 3 1,699; Lesson 4 1,783.
- Technical review, XML parsing/rendering, repository validation and website integration remain outstanding.

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
