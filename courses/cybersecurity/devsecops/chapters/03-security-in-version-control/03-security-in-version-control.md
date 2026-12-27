---
chapter_id: DEVSECOPS-CH03
chapter_number: 3
title: "Security in Version Control"
course_id: DEVSECOPS
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Security in Version Control

## Chapter Overview

Stop the cheapest attacks first: no secrets in code, machine-enforced hygiene at commit and security-aware review.

## Why This Chapter Matters

This chapter builds directly on Security by Design (Chapter 2). Stop the cheapest attacks first: no secrets in code, machine-enforced hygiene at commit and security-aware review. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Prevent committed secrets with scanning, hooks and managed vaults.
- Automate hygiene so mistakes bounce before review.
- Add a security lens to reviews with a short checklist.
- Evaluate libraries for health before depending on them.

## Prerequisites

Chapter 2 (Security by Design). Each lesson below states its own starting point.

## Chapter Concepts

1. secrets hygiene
2. pre-commit checks
3. security review
4. dependency choices

## Lessons

1. [Secrets Never in Code](./lessons/01-secrets-never-in-code.md) — status: planned
2. [Pre-commit and Server-side Checks](./lessons/02-pre-commit-and-server-side-checks.md) — status: planned
3. [Code Review for Security](./lessons/03-code-review-for-security.md) — status: planned
4. [Choosing Dependencies Wisely](./lessons/04-choosing-dependencies-wisely.md) — status: planned

## Practical Activities

Learners plant a fake secret, watch the pipeline catch it, then implement prevention and rotation.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, prevent committed secrets with scanning, hooks and managed vaults?
- Can you, in your own words and without notes, automate hygiene so mistakes bounce before review?
- Can you, in your own words and without notes, add a security lens to reviews with a short checklist?
- Can you, in your own words and without notes, evaluate libraries for health before depending on them?

## Key Takeaways

- secrets hygiene — taught, practised and checked in this chapter.
- pre-commit checks — taught, practised and checked in this chapter.
- security review — taught, practised and checked in this chapter.
- dependency choices — taught, practised and checked in this chapter.

## Further Reading

- The DevSecOps sections of the OWASP DevSecOps Guideline (owasp.org) — practical, free.
- Practical Cloud Security, by Chris Dotson — for the cloud-control perspective.
- The DevOps and Cybersecurity courses in this repository — the two halves this course joins.
- NIST's Secure Software Development Framework publications (csrc.nist.gov) — the standards grounding.
