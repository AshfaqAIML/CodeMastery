---
chapter_id: SQL-CH05
chapter_number: 5
title: "Subqueries and CTEs"
course_id: SQL
status: completed
difficulty: "beginner"
order: 5
---

# Chapter 5 — Subqueries and CTEs

## Chapter Overview

Break complex questions into steps a human can read: subqueries, correlated queries and the WITH clauses professionals live in.

## Why This Chapter Matters

This chapter builds directly on Aggregation, Properly (Chapter 4). Break complex questions into steps a human can read: subqueries, correlated queries and the WITH clauses professionals live in. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Use a query inside a query and know what shape it must return.
- Reference the outer row inside a subquery and read its per-row evaluation.
- Name each step with WITH and turn monsters into pipelines.
- Choose between the two forms on clarity and cost, with reasons.

## Prerequisites

Chapter 4 (Aggregation, Properly). Each lesson below states its own starting point.

## Chapter Concepts

1. scalar and list subqueries
2. correlated subqueries
3. common table expressions

## Lessons

1. [Subquery Fundamentals](./lessons/01-subquery-fundamentals.md) — **completed**
2. [Correlated Subqueries](./lessons/02-correlated-subqueries.md) — **completed**
3. [CTEs for Readable Queries](./lessons/03-ctes-for-readable-queries.md) — **completed**
4. [Subqueries versus Joins](./lessons/04-subqueries-versus-joins.md) — **completed**


## Completion Status

All four planned lessons are now complete as learner-facing manuscripts. The chapter covers scalar and list subqueries, correlated EXISTS and NOT EXISTS patterns, named CTE pipelines, and choosing between joins and subqueries based on result shape and clarity. Chapter 5 is complete as course content; this does not publish the full SQL course or change its live website status.

## Practical Activities

Learners rewrite three nested-monster queries as readable CTE pipelines and peer-review them.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, use a query inside a query and know what shape it must return?
- Can you, in your own words and without notes, reference the outer row inside a subquery and read its per-row evaluation?
- Can you, in your own words and without notes, name each step with WITH and turn monsters into pipelines?
- Can you, in your own words and without notes, choose between the two forms on clarity and cost, with reasons?

## Key Takeaways

- scalar and list subqueries — taught, practised and checked in this chapter.
- correlated subqueries — taught, practised and checked in this chapter.
- common table expressions — taught, practised and checked in this chapter.

## Further Reading

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
