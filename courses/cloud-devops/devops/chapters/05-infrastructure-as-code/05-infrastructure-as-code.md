---
chapter_id: DEVOPS-CH05
chapter_number: 5
title: "Infrastructure as Code"
course_id: DEVOPS
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Infrastructure as Code

## Chapter Overview

Stop hand-building servers: declare infrastructure, keep state, and make drift impossible to ignore.

## Why This Chapter Matters

This chapter builds directly on Continuous Delivery and Deployment (Chapter 4). Stop hand-building servers: declare infrastructure, keep state, and make drift impossible to ignore. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain hand-built servers' fragility and the reproducibility alternative.
- Describe the desired state and let tooling reconcile it.
- Plan, apply and review infrastructure changes like code.
- Manage state carefully and detect unmanaged change.

## Prerequisites

Chapter 4 (Continuous Delivery and Deployment). Each lesson below states its own starting point.

## Chapter Concepts

1. declarative infrastructure
2. Terraform-style workflows
3. state
4. drift

## Lessons

1. [Why Snowflakes Melt](./lessons/01-why-snowflakes-melt.md) — status: planned
2. [Declarative Infrastructure](./lessons/02-declarative-infrastructure.md) — status: planned
3. [Terraform-Style Workflows](./lessons/03-terraform-style-workflows.md) — status: planned
4. [State and Drift](./lessons/04-state-and-drift.md) — status: planned

## Practical Activities

Learners define a small environment in code, apply it, break it by hand, and let drift detection catch the change.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain hand-built servers' fragility and the reproducibility alternative?
- Can you, in your own words and without notes, describe the desired state and let tooling reconcile it?
- Can you, in your own words and without notes, plan, apply and review infrastructure changes like code?
- Can you, in your own words and without notes, manage state carefully and detect unmanaged change?

## Key Takeaways

- declarative infrastructure — taught, practised and checked in this chapter.
- Terraform-style workflows — taught, practised and checked in this chapter.
- state — taught, practised and checked in this chapter.
- drift — taught, practised and checked in this chapter.

## Further Reading

- The Phoenix Project, by Kim, Behr and Spafford — the culture story in novel form.
- The DevOps Handbook, by Kim, Humble and others — the practices in detail.
- Google's SRE Book (sre.google/books) — free online, for the operations chapters.
- The Git course in this repository for version-control depth and the Cloud Computing course for the infrastructure layer.
