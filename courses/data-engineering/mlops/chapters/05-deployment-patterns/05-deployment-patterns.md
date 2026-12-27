---
chapter_id: MLOPS-CH05
chapter_number: 5
title: "Deployment Patterns"
course_id: MLOPS
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Deployment Patterns

## Chapter Overview

Ship models like software: serving options, batch versus online, and progressive rollouts with real rollbacks.

## Why This Chapter Matters

This chapter builds directly on Training Pipelines (Chapter 4). Ship models like software: serving options, batch versus online, and progressive rollouts with real rollbacks. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Compare embedded, service and batch scoring with latency and cost.
- Match the serving mode to how fresh a prediction must be.
- Prove a new model on real traffic before it owns the traffic.
- Design rollback so a bad model is a five-minute fix, not a crisis.

## Prerequisites

Chapter 4 (Training Pipelines). Each lesson below states its own starting point.

## Chapter Concepts

1. serving options
2. batch vs online
3. canary and shadow
4. rollbacks

## Lessons

1. [Ways to Serve a Model](./lessons/01-ways-to-serve-a-model.md) — status: planned
2. [Batch versus Online Decisions](./lessons/02-batch-versus-online-decisions.md) — status: planned
3. [Canary and Shadow Deployments](./lessons/03-canary-and-shadow-deployments.md) — status: planned
4. [Rolling a Model Back](./lessons/04-rolling-a-model-back.md) — status: planned

## Practical Activities

Learners deploy their model behind an endpoint, shadow it against the old rule-based system, then canary 5% of traffic.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, compare embedded, service and batch scoring with latency and cost?
- Can you, in your own words and without notes, match the serving mode to how fresh a prediction must be?
- Can you, in your own words and without notes, prove a new model on real traffic before it owns the traffic?
- Can you, in your own words and without notes, design rollback so a bad model is a five-minute fix, not a crisis?

## Key Takeaways

- serving options — taught, practised and checked in this chapter.
- batch vs online — taught, practised and checked in this chapter.
- canary and shadow — taught, practised and checked in this chapter.
- rollbacks — taught, practised and checked in this chapter.

## Further Reading

- Machine Learning Engineering, by Andriy Burkov — a practical, compact reference.
- Designing Machine Learning Systems, by Chip Huyen — the production-ML book.
- Google's Rules of Machine Learning (developers.google.com/machine-learning/guides/rules-of-ml) — free, field-tested guidance.
- MLflow documentation (mlflow.org) for tracking and pipeline hands-on work.
