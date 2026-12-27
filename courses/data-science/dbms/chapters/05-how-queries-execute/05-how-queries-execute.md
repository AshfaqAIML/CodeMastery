---
chapter_id: DBMS-CH05
chapter_number: 5
title: "How Queries Execute"
course_id: DBMS
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — How Queries Execute

## Chapter Overview

Follow a query through the engine: parse, plan, execute — and read the plan the way professionals tune with.

## Why This Chapter Matters

This chapter builds directly on Normalisation, Properly (Chapter 4). Follow a query through the engine: parse, plan, execute — and read the plan the way professionals tune with. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Follow one SQL statement through parsing, planning and execution.
- Explain scans, joins and sorts as the engine's building blocks.
- Interpret EXPLAIN output and find the expensive step.
- Apply the standard tuning moves and measure each one.

## Prerequisites

Chapter 4 (Normalisation, Properly). Each lesson below states its own starting point.

## Chapter Concepts

1. parse and plan
2. operators
3. query plans
4. tuning basics

## Lessons

1. [How a Query Gets Executed](./lessons/01-how-a-query-gets-executed.md) — status: planned
2. [The Operators That Do the Work](./lessons/02-the-operators-that-do-the-work.md) — status: planned
3. [Reading Query Plans](./lessons/03-reading-query-plans.md) — status: planned
4. [Making Queries Faster](./lessons/04-making-queries-faster.md) — status: planned

## Practical Activities

Learners read real EXPLAIN output for five queries and predict which is slowest before timing them.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, follow one SQL statement through parsing, planning and execution?
- Can you, in your own words and without notes, explain scans, joins and sorts as the engine's building blocks?
- Can you, in your own words and without notes, interpret EXPLAIN output and find the expensive step?
- Can you, in your own words and without notes, apply the standard tuning moves and measure each one?

## Key Takeaways

- parse and plan — taught, practised and checked in this chapter.
- operators — taught, practised and checked in this chapter.
- query plans — taught, practised and checked in this chapter.
- tuning basics — taught, practised and checked in this chapter.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
