---
chapter_id: SYSTEM-DESIGN-CH20
chapter_number: 20
title: "Designing Foundational Backend Systems"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 300
order: 20
---

# Chapter 20 — Designing Foundational Backend Systems

## Chapter Overview

Apply the full design method to URL shortener, file storage, notification and interactive workflows.

## Why This Chapter Matters

Architecture becomes useful when applied end-to-end; smaller systems build confidence before high-scale cases.

## Course Connection and Prerequisites

Builds on Chapter 19. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Use repeatable design sequence.
- Design foundational services.
- Identify bottlenecks and failure modes.
- Communicate architecture and trade-offs.

## Lesson Index and Concept Coverage

### Lesson 1 — Design a URL Shortener and Paste Service

Work through identifier generation, redirects, read-heavy traffic, expiry and abuse controls.

**Concepts:** short code and collision; redirect read path/cache; expiry and ownership; abuse and analytics.

**Worked example:** Compare random identifiers with counter-derived encodings.

**Practical activity:** Produce URL-shortener architecture, API, data model and bottleneck analysis.

**Misconceptions to address:** Ignore collisions.; Block redirect on analytics.

### Lesson 2 — Design File Upload and Object Storage

Design large-file ingestion/retrieval with metadata, object storage and asynchronous processing.

**Concepts:** object storage and metadata; multipart/resumable upload; signed URL and access; scan/thumbnail processing.

**Worked example:** Design document upload with virus scanning and preview generation.

**Practical activity:** Draw upload/download sequences with failed upload and revoked access.

**Misconceptions to address:** Trust client MIME type.; Issue permanent public links.

### Lesson 3 — Design Notifications and Webhook Delivery

Design reliable messages with preferences, channel fan-out, retries and delivery status.

**Concepts:** notification intent/template; channel fan-out and preference; queue worker/provider; retry/dedup/receipt.

**Worked example:** Send order updates via email, push and SMS.

**Practical activity:** Design webhook delivery with signing, retry and history.

**Misconceptions to address:** Send inside critical transaction.; Assume provider exactly once.

### Lesson 4 — Design Chat, Polling and Reservation Workflows

Apply data consistency and real-time delivery to interactive products.

**Concepts:** message/reservation state; real-time delivery and presence; concurrency/uniqueness; reconnect/order/persistence.

**Worked example:** Design persistent group chat with reconnect.

**Practical activity:** Design poll or limited-seat reservation with safeguards.

**Misconceptions to address:** Assume WebSocket guarantees persistence.; Allow oversell.

## Practical Project

Design paste/file share with API, data, object storage, cache, abuse controls and telemetry.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Design a URL Shortener and Paste Service | 1 | [01-design-a-url-shortener-and-paste-service.svg](./assets/svg/01-design-a-url-shortener-and-paste-service.svg) | Write-time mapping creation separate from cached redirect path. |
| Design File Upload and Object Storage | 2 | [02-design-file-upload-and-object-storage.svg](./assets/svg/02-design-file-upload-and-object-storage.svg) | File lifecycle separates authorization, upload, processing and retrieval. |
| Design Notifications and Webhook Delivery | 3 | [03-design-notifications-and-webhook-delivery.svg](./assets/svg/03-design-notifications-and-webhook-delivery.svg) | Notification pipeline from event through preferences to delivery receipt. |
| Design Chat, Polling and Reservation Workflows | 4 | [04-design-chat-polling-and-reservation-workflows.svg](./assets/svg/04-design-chat-polling-and-reservation-workflows.svg) | Interaction state from user action to durable state and delivery. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.


## Manuscript Production — 2027-01-01

- Four learner-facing lesson manuscripts drafted with the required instructional sections.
- Four existing dedicated SVG assets are referenced by the corresponding lessons.
- Manuscripts remain in-progress and unpublished.
- Subject-matter review, reference/link validation, full SVG XML/render inspection, repository checks and preview integration remain outstanding.
- No deployment seed, course JSON or live-site publication was changed.
