---
chapter_id: DBMS-CH04
chapter_number: 4
title: "Normalisation, Properly"
course_id: DBMS
status: completed
difficulty: "beginner"
order: 4
---

# Chapter 4 — Normalisation, Properly

## Chapter Overview

Take the published preview to working skill: the normal forms by example, and the deliberate decision to denormalise.

## Why This Chapter Matters

This chapter builds directly on Relational Modelling (Chapter 3). Take the published preview to working skill: the normal forms by example, and the deliberate decision to denormalise. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Reproduce insert, update and delete anomalies in a redundant table.
- Apply each normal form with everyday examples and clear rules.
- Trade integrity for read speed on purpose, with the costs written down.
- Verify the normalised design against the anomaly checklist.

## Prerequisites

Chapter 3 (Relational Modelling). Each lesson below states its own starting point.

## Chapter Concepts

1. redundancy and anomalies
2. 1NF to 3NF
3. denormalisation

## Lessons

1. [Why Redundancy Hurts](./lessons/01-why-redundancy-hurts.md) — status: completed
2. [First to Third Normal Form](./lessons/02-first-to-third-normal-form.md) — status: completed
3. [Denormalisation, Deliberately](./lessons/03-denormalisation-deliberately.md) — status: completed
4. [Anomalies You Now Avoid](./lessons/04-anomalies-you-now-avoid.md) — status: completed

## Practical Activities

Learners normalise a messy table through the forms step by step, then justify one deliberate denormalisation.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, reproduce insert, update and delete anomalies in a redundant table?
- Can you, in your own words and without notes, apply each normal form with everyday examples and clear rules?
- Can you, in your own words and without notes, trade integrity for read speed on purpose, with the costs written down?
- Can you, in your own words and without notes, verify the normalised design against the anomaly checklist?

## Key Takeaways

- Data redundancy can create update, insertion and deletion anomalies when separate facts are stored together.
- Separating learner, course, instructor, course-run and enrolment facts gives each a more suitable place in the schema.
- First, Second and Third Normal Form are covered in Lessons 1 and 2; deliberate denormalisation, including materialized summaries and freshness controls, is covered in Lesson 3; and the schema audit checklist in Lesson 4 brings the chapter together.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
