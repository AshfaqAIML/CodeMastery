---
chapter_id: SOFTWARE-ARCHITECTURE-CH08
chapter_number: 8
title: "Cross-Cutting Concerns"
course_id: SOFTWARE-ARCHITECTURE
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Cross-Cutting Concerns

## Chapter Overview

Design the features that cut across every component: observability, security, performance and the failure-first mindset.

## Why This Chapter Matters

This chapter builds directly on Communication between Components (Chapter 7). Design the features that cut across every component: observability, security, performance and the failure-first mindset. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Bake logging, metrics and tracing into the architecture rather than bolt them on.
- Design trust boundaries, identities and authorisation points up front.
- Reason about load, bottlenecks and scaling moves before the incident.
- Design failure modes, fallbacks and graceful degradation deliberately.

## Prerequisites

Chapter 7 (Communication between Components). Each lesson below states its own starting point.

## Chapter Concepts

1. observability
2. security architecture
3. performance and scalability
4. failure-first design

## Lessons

1. [Observability by Design](./lessons/01-observability-by-design.md) — status: planned
2. [Security Architecture](./lessons/02-security-architecture.md) — status: planned
3. [Performance and Scalability](./lessons/03-performance-and-scalability.md) — status: planned
4. [Failure as a First-Class Concern](./lessons/04-failure-as-a-first-class-concern.md) — status: planned

## Practical Activities

Learners audit their running design for each cross-cutting concern and design one fix per gap.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, bake logging, metrics and tracing into the architecture rather than bolt them on?
- Can you, in your own words and without notes, design trust boundaries, identities and authorisation points up front?
- Can you, in your own words and without notes, reason about load, bottlenecks and scaling moves before the incident?
- Can you, in your own words and without notes, design failure modes, fallbacks and graceful degradation deliberately?

## Key Takeaways

- observability — taught, practised and checked in this chapter.
- security architecture — taught, practised and checked in this chapter.
- performance and scalability — taught, practised and checked in this chapter.
- failure-first design — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Software Architecture, by Richards and Ford — the trade-off-first textbook.
- Building Evolutionary Architectures, by Ford, Parsons and Kua — for fitness functions.
- The C4 Model (c4model.com) — for the diagramming chapters.
- The System Design and Object-Oriented Programming courses in this repository — for the interview and class-level layers this course sits above.
