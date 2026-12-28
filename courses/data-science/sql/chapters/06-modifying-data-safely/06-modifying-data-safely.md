---
chapter_id: SQL-CH06
chapter_number: 6
title: "Modifying Data Safely"
course_id: SQL
status: completed
difficulty: "beginner"
order: 6
---

# Chapter 6 — Modifying Data Safely

## Chapter Overview

Move from reading to writing: inserts, updates and deletes wrapped in the habits that prevent disasters.

## Why This Chapter Matters

This chapter builds directly on Subqueries and CTEs (Chapter 5). Move from reading to writing: inserts, updates and deletes wrapped in the habits that prevent disasters. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Add rows by hand and from files without duplicates.
- Change and remove rows with WHERE discipline and preview checks.
- Wrap risky work in all-or-nothing units and see rollback work.
- Adopt the preview-then-commit workflow professionals use before any write.

## Prerequisites

Chapter 5 (Subqueries and CTEs). Each lesson below states its own starting point.

## Chapter Concepts

1. INSERT
2. UPDATE and DELETE
3. transactions in practice
4. safe-change habits

## Lessons

1. [INSERT, Single and Bulk](./lessons/01-insert-single-and-bulk.md) — **completed**
2. [UPDATE and DELETE, Safely](./lessons/02-update-and-delete-safely.md) — **completed**
3. [Transactions in Practice](./lessons/03-transactions-in-practice.md) — **completed**
4. [Safe-Change Habits](./lessons/04-safe-change-habits.md) — **completed**


## Completion Status

All four planned lessons are now complete as learner-facing manuscripts. The chapter covers single and bulk inserts, staged CSV imports, duplicate handling, safe updates and deletes, transactions and savepoints, and a preview-verify-commit workflow. Chapter 6 is complete as course content; this does not publish the full SQL course or change its live website status.

## Practical Activities

Learners perform a batch update inside a transaction, verify with a SELECT, then roll back on purpose.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, add rows by hand and from files without duplicates?
- Can you, in your own words and without notes, change and remove rows with WHERE discipline and preview checks?
- Can you, in your own words and without notes, wrap risky work in all-or-nothing units and see rollback work?
- Can you, in your own words and without notes, adopt the preview-then-commit workflow professionals use before any write?

## Key Takeaways

- INSERT — taught, practised and checked in this chapter.
- UPDATE and DELETE — taught, practised and checked in this chapter.
- transactions in practice — taught, practised and checked in this chapter.
- safe-change habits — taught, practised and checked in this chapter.

## Further Reading

- SQLBolt (sqlbolt.com) — free interactive lessons for first practice.
- PostgreSQL Tutorial (postgresqltutorial.com) — practical hands-on reference.
- SQL Antipatterns, by Bill Karwin — for the design and query pitfalls chapters.
- The DBMS course in this domain for the engine internals this course deliberately leaves out.
