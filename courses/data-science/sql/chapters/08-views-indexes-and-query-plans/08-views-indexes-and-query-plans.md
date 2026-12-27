---
chapter_id: SQL-CH08
chapter_number: 8
title: "Views, Indexes and Query Plans"
course_id: SQL
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Views, Indexes and Query Plans

## Chapter Overview

See what the engine sees: views that simplify, indexes that speed, and the query plan that tells the truth.

## Why This Chapter Matters

This chapter builds directly on Designing Tables in Practice (Chapter 7). See what the engine sees: views that simplify, indexes that speed, and the query plan that tells the truth. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Save common queries as views and keep logic out of applications.
- Compare plans with and without an index and read the difference.
- Interpret EXPLAIN output and find the slow step yourself.
- Trade read speed against write cost and stop indexing everything.

## Prerequisites

Chapter 7 (Designing Tables in Practice). Each lesson below states its own starting point.

## Chapter Concepts

1. views
2. indexes in action
3. query plans
4. when indexes hurt

## Lessons

1. [Views: Named, Saved Queries](./lessons/01-views-named-saved-queries.md) — status: planned
2. [What an Index Does to Your Query](./lessons/02-what-an-index-does-to-your-query.md) — status: planned
3. [Reading a Query Plan](./lessons/03-reading-a-query-plan.md) — status: planned
4. [When Indexes Hurt](./lessons/04-when-indexes-hurt.md) — status: planned

## Practical Activities

Learners create a view, add an index to a slow query, and prove the speed-up in the plan before and after.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, save common queries as views and keep logic out of applications?
- Can you, in your own words and without notes, compare plans with and without an index and read the difference?
- Can you, in your own words and without notes, interpret EXPLAIN output and find the slow step yourself?
- Can you, in your own words and without notes, trade read speed against write cost and stop indexing everything?

## Key Takeaways

- views — taught, practised and checked in this chapter.
- indexes in action — taught, practised and checked in this chapter.
- query plans — taught, practised and checked in this chapter.
- when indexes hurt — taught, practised and checked in this chapter.

## Further Reading

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
