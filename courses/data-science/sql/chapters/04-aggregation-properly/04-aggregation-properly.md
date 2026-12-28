---
chapter_id: SQL-CH04
chapter_number: 4
title: "Aggregation, Properly"
course_id: SQL
status: completed
difficulty: "beginner"
order: 4
---

# Chapter 4 — Aggregation, Properly

## Chapter Overview

Turn the published GROUP BY preview into analytical power: the core aggregates, grouping discipline and filtering groups.

## Why This Chapter Matters

This chapter builds directly on Joining Tables, Properly (Chapter 3). Turn the published GROUP BY preview into analytical power: the core aggregates, grouping discipline and filtering groups. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Count, sum, average, min and max with correct NULL behaviour.
- Group correctly and explain what each output row represents.
- Filter aggregated results and choose WHERE versus HAVING deliberately.
- Spot the classic errors: hidden grouping, mixed grain and silent NULLs.

## Prerequisites

Chapter 3 (Joining Tables, Properly). Each lesson below states its own starting point.

## Chapter Concepts

1. aggregate functions
2. GROUP BY
3. HAVING
4. aggregation pitfalls

## Lessons

1. [The Five Core Aggregates](./lessons/01-the-five-core-aggregates.md) — **completed**
2. [GROUP BY Deep Dive](./lessons/02-group-by-deep-dive.md) — **completed**
3. [HAVING: Filtering Groups](./lessons/03-having-filtering-groups.md) — **completed**
4. [Aggregation Pitfalls](./lessons/04-aggregation-pitfalls.md) — **completed**


## Completion Status

All four planned lessons are now complete as learner-facing manuscripts. The chapter covers the five core aggregate functions, grouping at a clearly defined result grain, filtering groups with HAVING, and safeguards against fan-out, NULL-counting errors, and mixed-grain totals. Chapter 4 is complete as course content; this does not publish the full SQL course or change its live website status.

## Practical Activities

Learners answer five summary questions, including one with a deliberately tempting wrong answer.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, count, sum, average, min and max with correct NULL behaviour?
- Can you, in your own words and without notes, group correctly and explain what each output row represents?
- Can you, in your own words and without notes, filter aggregated results and choose WHERE versus HAVING deliberately?
- Can you, in your own words and without notes, spot the classic errors: hidden grouping, mixed grain and silent NULLs?

## Key Takeaways

- aggregate functions — taught, practised and checked in this chapter.
- GROUP BY — taught, practised and checked in this chapter.
- HAVING — taught, practised and checked in this chapter.
- aggregation pitfalls — taught, practised and checked in this chapter.

## Further Reading

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
