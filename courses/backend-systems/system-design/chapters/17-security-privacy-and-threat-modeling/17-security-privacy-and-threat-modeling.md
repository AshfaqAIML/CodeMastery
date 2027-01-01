---
chapter_id: SYSTEM-DESIGN-CH17
chapter_number: 17
title: "Security, Privacy and Threat Modeling"
course_id: SYSTEM-DESIGN
status: in-progress
published: false
difficulty: "Intermediate"
estimated_minutes: 270
order: 17
---

# Chapter 17 — Security, Privacy and Threat Modeling

## Chapter Overview

Make security architectural through assets, trust boundaries, threats, identity, authorization, secrets, encryption, privacy and abuse controls.

## Why This Chapter Matters

Security failures often arise from missing boundaries or unsafe assumptions rather than code defects alone.

## Course Connection and Prerequisites

Builds on Chapter 16. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Perform lightweight threat modelling.
- Distinguish authentication and authorization.
- Design data/secret/privacy controls.
- Identify attack surfaces.

## Lesson Index and Concept Coverage

### Lesson 1 — Security Goals, Assets, Trust Boundaries and Threat Modeling

Identify valuable assets, possible attackers and trust changes before selecting controls.

**Concepts:** confidentiality/integrity/availability; assets and threat actors; trust boundary and attack surface; threat prioritisation.

**Worked example:** Threat-model public file upload with private documents and share links.

**Practical activity:** Create threat register for multi-tenant project app.

**Misconceptions to address:** Start from tools not assets.; Trust internal network automatically.

### Lesson 2 — Authentication, Authorization, Sessions and Tokens

Explain how identity is established and permissions enforced per operation.

**Concepts:** identity and authentication factors; session lifecycle/cookies; opaque token and JWT; RBAC, ABAC and ownership.

**Worked example:** Authorize document only for owner or approved collaborator.

**Practical activity:** Build authorization matrix for tenant roles and API clients.

**Misconceptions to address:** Treat valid token as resource permission.; Check only in UI.

### Lesson 3 — Encryption, Secrets and Privacy by Design

Protect data with suitable cryptography and explicit lifecycle decisions.

**Concepts:** encryption at transit/rest; password hashing and key management; secret manager and rotation; classification, minimisation, retention.

**Worked example:** Protect password, document and payment token using distinct methods.

**Practical activity:** Create data-classification and secret-rotation plan.

**Misconceptions to address:** Encrypt passwords reversibly.; Commit secrets in code.

### Lesson 4 — API Abuse, Web Threats and Secure Service Communication

Recognise common web/API attack paths and layered mitigations.

**Concepts:** injection and untrusted input; IDOR, XSS and CSRF; SSRF and outbound restrictions; service identity and abuse limits.

**Worked example:** Review document preview that fetches arbitrary URLs and returns data.

**Practical activity:** Create security checklist for file-sharing API.

**Misconceptions to address:** Rely on WAF alone.; Allow arbitrary server-side fetch.

## Practical Project

Threat-model a multi-tenant file service including access, encryption, audit and abuse.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Security Goals, Assets, Trust Boundaries and Threat Modeling | 1 | [01-security-goals-assets-trust-boundaries-and-threat-modeling.svg](./assets/svg/01-security-goals-assets-trust-boundaries-and-threat-modeling.svg) | Threat-modelling flow from assets to actors, boundaries, threats and mitigations. |
| Authentication, Authorization, Sessions and Tokens | 2 | [02-authentication-authorization-sessions-and-tokens.svg](./assets/svg/02-authentication-authorization-sessions-and-tokens.svg) | Identity verification is separated from resource authorization. |
| Encryption, Secrets and Privacy by Design | 3 | [03-encryption-secrets-and-privacy-by-design.svg](./assets/svg/03-encryption-secrets-and-privacy-by-design.svg) | Protection layers from classification through identity/key management to lifecycle. |
| API Abuse, Web Threats and Secure Service Communication | 4 | [04-api-abuse-web-threats-and-secure-service-communication.svg](./assets/svg/04-api-abuse-web-threats-and-secure-service-communication.svg) | Security topology from untrusted ingress through policy to protected data. |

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
- Subject-matter review, Markdown/link validation, full SVG XML/render inspection, repository checks and preview integration remain outstanding.
- No deployment seed, course JSON or live-site publication was changed.
