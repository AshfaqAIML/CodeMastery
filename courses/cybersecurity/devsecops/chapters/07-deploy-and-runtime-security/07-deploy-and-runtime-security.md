---
chapter_id: DEVSECOPS-CH07
chapter_number: 7
title: "Deploy and Runtime Security"
course_id: DEVSECOPS
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Deploy and Runtime Security

## Chapter Overview

Keep security at the last mile: deployment gates, least-privilege workloads and runtime protections.

## Why This Chapter Matters

This chapter builds directly on Containers and Infrastructure Security (Chapter 6). Keep security at the last mile: deployment gates, least-privilege workloads and runtime protections. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Make security checks a pass/fail condition of every deployment.
- Grant identities, filesystems and networks only what the workload needs.
- Explain what modern runtime defence adds beyond build-time checks.
- Constrain blast radius with default-deny connectivity.

## Prerequisites

Chapter 6 (Containers and Infrastructure Security). Each lesson below states its own starting point.

## Chapter Concepts

1. deployment gates
2. least-privilege workloads
3. runtime protection
4. network policy

## Lessons

1. [Security Gates in Promotion](./lessons/01-security-gates-in-promotion.md) — status: planned
2. [Least-Privilege Workloads](./lessons/02-least-privilege-workloads.md) — status: planned
3. [Runtime Protections](./lessons/03-runtime-protections.md) — status: planned
4. [Network Policy for Workloads](./lessons/04-network-policy-for-workloads.md) — status: planned

## Practical Activities

Learners add a security gate to promotion and strip a workload's permissions to the minimum that still works.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, make security checks a pass/fail condition of every deployment?
- Can you, in your own words and without notes, grant identities, filesystems and networks only what the workload needs?
- Can you, in your own words and without notes, explain what modern runtime defence adds beyond build-time checks?
- Can you, in your own words and without notes, constrain blast radius with default-deny connectivity?

## Key Takeaways

- deployment gates — taught, practised and checked in this chapter.
- least-privilege workloads — taught, practised and checked in this chapter.
- runtime protection — taught, practised and checked in this chapter.
- network policy — taught, practised and checked in this chapter.

## Further Reading

- The DevSecOps sections of the OWASP DevSecOps Guideline (owasp.org) — practical, free.
- Practical Cloud Security, by Chris Dotson — for the cloud-control perspective.
- The DevOps and Cybersecurity courses in this repository — the two halves this course joins.
- NIST's Secure Software Development Framework publications (csrc.nist.gov) — the standards grounding.
