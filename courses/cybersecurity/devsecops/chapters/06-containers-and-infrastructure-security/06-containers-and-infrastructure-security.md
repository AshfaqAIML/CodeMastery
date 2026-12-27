---
chapter_id: DEVSECOPS-CH06
chapter_number: 6
title: "Containers and Infrastructure Security"
course_id: DEVSECOPS
status: planned
difficulty: "intermediate"
order: 6
---

# Chapter 6 — Containers and Infrastructure Security

## Chapter Overview

Secure the artefact and its foundation: hardened images, IaC checks and supply-chain integrity for what you deploy.

## Why This Chapter Matters

This chapter builds directly on Testing the Running Thing (Chapter 5). Secure the artefact and its foundation: hardened images, IaC checks and supply-chain integrity for what you deploy. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Ship minimal images with no known vulnerabilities and no root.
- Catch insecure cloud configuration before it is applied.
- Sign artefacts, pin dependencies and verify what you deploy.
- Prove what was built, from what, by whom.

## Prerequisites

Chapter 5 (Testing the Running Thing). Each lesson below states its own starting point.

## Chapter Concepts

1. image scanning and hardening
2. IaC misconfiguration checks
3. supply-chain integrity
4. provenance

## Lessons

1. [Image Scanning and Hardening](./lessons/01-image-scanning-and-hardening.md) — status: planned
2. [Infrastructure-as-Code Checks](./lessons/02-infrastructure-as-code-checks.md) — status: planned
3. [Supply-Chain Integrity](./lessons/03-supply-chain-integrity.md) — status: planned
4. [Provenance and Traceability](./lessons/04-provenance-and-traceability.md) — status: planned

## Practical Activities

Learners scan and shrink a container image, then wire IaC policy checks that fail the build on violation.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, ship minimal images with no known vulnerabilities and no root?
- Can you, in your own words and without notes, catch insecure cloud configuration before it is applied?
- Can you, in your own words and without notes, sign artefacts, pin dependencies and verify what you deploy?
- Can you, in your own words and without notes, prove what was built, from what, by whom?

## Key Takeaways

- image scanning and hardening — taught, practised and checked in this chapter.
- IaC misconfiguration checks — taught, practised and checked in this chapter.
- supply-chain integrity — taught, practised and checked in this chapter.
- provenance — taught, practised and checked in this chapter.

## Further Reading

- The DevSecOps sections of the OWASP DevSecOps Guideline (owasp.org) — practical, free.
- Practical Cloud Security, by Chris Dotson — for the cloud-control perspective.
- The DevOps and Cybersecurity courses in this repository — the two halves this course joins.
- NIST's Secure Software Development Framework publications (csrc.nist.gov) — the standards grounding.
