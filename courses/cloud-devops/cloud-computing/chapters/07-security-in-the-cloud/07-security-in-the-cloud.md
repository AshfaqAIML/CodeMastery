---
chapter_id: CLOUD-COMPUTING-CH07
chapter_number: 7
title: "Security in the Cloud"
course_id: CLOUD-COMPUTING
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Security in the Cloud

## Chapter Overview

Apply the shared-responsibility split properly: identity-first security, secrets management and the compliance basics.

## Why This Chapter Matters

This chapter builds directly on Serving Traffic and Load (Chapter 6). Apply the shared-responsibility split properly: identity-first security, secrets management and the compliance basics. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Draw the line between what the provider secures and what you must.
- Prefer roles and short-lived credentials over long-lived keys.
- Store and rotate secrets in a managed vault, never in files or images.
- Explain audits and certifications and why they affect architecture.

## Prerequisites

Chapter 6 (Serving Traffic and Load). Each lesson below states its own starting point.

## Chapter Concepts

1. shared responsibility
2. identity-first security
3. secrets management
4. compliance basics

## Lessons

1. [The Shared Responsibility Model](./lessons/01-the-shared-responsibility-model.md) — status: planned
2. [Identity-First Security](./lessons/02-identity-first-security.md) — status: planned
3. [Secrets Management](./lessons/03-secrets-management.md) — status: planned
4. [Compliance, Briefly](./lessons/04-compliance-briefly.md) — status: planned

## Practical Activities

Learners audit a deliberately insecure deployment with a provider security tool and fix the five worst findings.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, draw the line between what the provider secures and what you must?
- Can you, in your own words and without notes, prefer roles and short-lived credentials over long-lived keys?
- Can you, in your own words and without notes, store and rotate secrets in a managed vault, never in files or images?
- Can you, in your own words and without notes, explain audits and certifications and why they affect architecture?

## Key Takeaways

- shared responsibility — taught, practised and checked in this chapter.
- identity-first security — taught, practised and checked in this chapter.
- secrets management — taught, practised and checked in this chapter.
- compliance basics — taught, practised and checked in this chapter.

## Further Reading

- AWS Well-Architected Framework (docs.aws.amazon.com/wellarchitected) — provider-neutral in spirit and freely readable.
- Google Cloud Architecture Framework and Azure Well-Architected documentation — the sibling frameworks worth skimming.
- The official documentation of your chosen provider's core services — the hands-on reference.
- The DevOps course in this domain for the pipeline and operations layers that run on top of this foundation.
