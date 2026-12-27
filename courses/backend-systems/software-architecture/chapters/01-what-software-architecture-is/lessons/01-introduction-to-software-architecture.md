---
lesson_id: SOFTWARE-ARCHITECTURE-CH01-L01
title: "Introduction to Software Architecture"
chapter_id: SOFTWARE-ARCHITECTURE-CH01
course_id: SOFTWARE-ARCHITECTURE
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 1
tags: "software-architecture,microservices,monolith,beginner,introduction"
original_slug: "introduction-to-software-architecture"
---

**Summary.** What software architecture is and why tradeoffs dominate it.
**Prerequisites.** Experience building at least one non-trivial application.

---

# Introduction to Software Architecture

## What Is Software Architecture?

Software architecture is the high-level structure of a system — the major components, their responsibilities, and the relationships between them. Where code design deals with classes and functions, architecture deals with services, modules, boundaries, and the tradeoffs that constrain a system for years.

Common architectural styles include monoliths, layered architecture, hexagonal (ports and adapters), microservices, and event-driven systems. Each makes different tradeoffs around complexity, deployability, scalability, and team autonomy. There is no "best" architecture — only architecture suited to a context.

## Why It Matters

Architectural decisions are expensive to reverse. A monolith that grew without structure becomes a "big ball of mud"; an over-eager microservices split creates operational chaos. Good architecture matches the organization, the team structure, and the system's actual constraints — and evolves as those change.

## What You Will Learn

- Major architectural styles and their tradeoffs.
- Coupling, cohesion, and bounded contexts.
- Communication patterns: sync, async, events.
- Architectural fitness functions and evolutionary architecture.
- Documenting architecture (C4 model, ADRs).

## Key Takeaways

- Architecture is the high-level structure and tradeoffs of a system.
- Monolith vs microservices is a tradeoff, not a moral choice.
- Conway's Law ties architecture to organization structure.
- Architectures must evolve as systems and teams grow.

## Next Steps

In the next tutorial, you will take a feature and design it three ways — as a layered monolith, a hexagonal design, and a small service — comparing the tradeoffs of each.

---

### Recorded Learning Objectives

- Define software architecture and its scope.
- Compare monolith, layered, hexagonal, and microservices styles.
- Describe coupling, cohesion, and bounded contexts.
- Explain Conway's Law and its implications.
- Recognise architecture as an evolving, contextual discipline.

### Recorded Key Takeaways

- Architecture is the high-level structure and tradeoffs of a system.
- Monolith vs microservices is a tradeoff, not a moral choice.
- Conway's Law ties architecture to organization structure.
- Architectures must evolve as systems and teams grow.

### Recorded Self-Assessment

- I can define software architecture in one sentence.
- I can compare two architectural styles and their tradeoffs.
- I can describe coupling and cohesion.
- I can explain Conway's Law.

> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
