---
chapter_id: SOFTWARE-ARCHITECTURE-CH06
chapter_number: 6
title: "Data Architecture"
course_id: SOFTWARE-ARCHITECTURE
status: planned
difficulty: "intermediate"
order: 6
---

# Chapter 6 — Data Architecture

## Chapter Overview

Decide who owns which data: per-service data, the cost of shared tables, and how reporting survives the split.

## Why This Chapter Matters

This chapter builds directly on Designing for Change (Chapter 5). Decide who owns which data: per-service data, the cost of shared tables, and how reporting survives the split. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Assign each data set a single owning component.
- Explain the pattern, its integrity costs and where it is worth them.
- Explain how shared schemas silently couple independent teams.
- Design analytical data flows that do not break operational boundaries.

## Prerequisites

Chapter 5 (Designing for Change). Each lesson below states its own starting point.

## Chapter Concepts

1. data ownership
2. database per service
3. shared data costs
4. reporting patterns

## Lessons

1. [Who Owns Which Data](./lessons/01-who-owns-which-data.md) — status: planned
2. [Database-per-Service](./lessons/02-database-per-service.md) — status: planned
3. [The Cost of Shared Tables](./lessons/03-the-cost-of-shared-tables.md) — status: planned
4. [Reporting and Aggregation](./lessons/04-reporting-and-aggregation.md) — status: planned

## Practical Activities

Learners carve a monolithic database into ownership areas and design the reporting path across the split.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, assign each data set a single owning component?
- Can you, in your own words and without notes, explain the pattern, its integrity costs and where it is worth them?
- Can you, in your own words and without notes, explain how shared schemas silently couple independent teams?
- Can you, in your own words and without notes, design analytical data flows that do not break operational boundaries?

## Key Takeaways

- data ownership — taught, practised and checked in this chapter.
- database per service — taught, practised and checked in this chapter.
- shared data costs — taught, practised and checked in this chapter.
- reporting patterns — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Software Architecture, by Richards and Ford — the trade-off-first textbook.
- Building Evolutionary Architectures, by Ford, Parsons and Kua — for fitness functions.
- The C4 Model (c4model.com) — for the diagramming chapters.
- The System Design and Object-Oriented Programming courses in this repository — for the interview and class-level layers this course sits above.
