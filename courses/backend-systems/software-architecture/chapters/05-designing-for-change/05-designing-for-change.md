---
chapter_id: SOFTWARE-ARCHITECTURE-CH05
chapter_number: 5
title: "Designing for Change"
course_id: SOFTWARE-ARCHITECTURE
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Designing for Change

## Chapter Overview

Structure systems so the likely change is cheap: modularity, plug-in shapes, event-driven looseness and the boundaries that protect you.

## Why This Chapter Matters

This chapter builds directly on Making and Recording Decisions (Chapter 4). Structure systems so the likely change is cheap: modularity, plug-in shapes, event-driven looseness and the boundaries that protect you. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Design modules with contracts wide enough to use and small enough to change.
- Let behaviour vary without surgery on the core.
- Decouple producers from consumers with events — and pay the debugging price knowingly.
- Isolate external systems behind internal boundaries.

## Prerequisites

Chapter 4 (Making and Recording Decisions). Each lesson below states its own starting point.

## Chapter Concepts

1. modularity and interfaces
2. plugin and strategy shapes
3. event-driven coupling
4. boundary protection

## Lessons

1. [Modularity and Interfaces](./lessons/01-modularity-and-interfaces.md) — status: planned
2. [Plug-In and Strategy Shapes](./lessons/02-plug-in-and-strategy-shapes.md) — status: planned
3. [Event-Driven Loose Coupling](./lessons/03-event-driven-loose-coupling.md) — status: planned
4. [Boundaries That Protect](./lessons/04-boundaries-that-protect.md) — status: planned

## Practical Activities

Learners refactor their running design so one forecasted change touches exactly one module.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, design modules with contracts wide enough to use and small enough to change?
- Can you, in your own words and without notes, let behaviour vary without surgery on the core?
- Can you, in your own words and without notes, decouple producers from consumers with events — and pay the debugging price knowingly?
- Can you, in your own words and without notes, isolate external systems behind internal boundaries?

## Key Takeaways

- modularity and interfaces — taught, practised and checked in this chapter.
- plugin and strategy shapes — taught, practised and checked in this chapter.
- event-driven coupling — taught, practised and checked in this chapter.
- boundary protection — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Software Architecture, by Richards and Ford — the trade-off-first textbook.
- Building Evolutionary Architectures, by Ford, Parsons and Kua — for fitness functions.
- The C4 Model (c4model.com) — for the diagramming chapters.
- The System Design and Object-Oriented Programming courses in this repository — for the interview and class-level layers this course sits above.
