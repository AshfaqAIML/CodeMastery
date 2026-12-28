---
chapter_id: DBMS-CH06
chapter_number: 6
title: "Indexing, Properly"
course_id: DBMS
status: completed
difficulty: "beginner"
order: 6
---

# Chapter 6 — Indexing, Properly

## Chapter Overview

Take the published preview into the engine: B-tree structure, index design and the writes that indexes tax.

## Why This Chapter Matters

This chapter builds directly on How Queries Execute (Chapter 5). Take the published preview into the engine: B-tree structure, index design and the writes that indexes tax. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain an index as a sorted structure pointing back to rows.
- Explain why balanced trees keep lookups logarithmic and inserts safe.
- Design multi-column and covering indexes for real queries.
- Quantify the write and storage costs and stop over-indexing.

## Prerequisites

Chapter 5 (How Queries Execute). Each lesson below states its own starting point.

## Chapter Concepts

1. index structure
2. B-trees
3. composite and covering indexes
4. write costs

## Lessons

1. [What an Index Is, Physically](./lessons/01-what-an-index-is-physically.md) — status: completed
2. [B-Trees, the Workhorse](./lessons/02-b-trees-the-workhorse.md) — status: completed
3. [Composite and Covering Indexes](./lessons/03-composite-and-covering-indexes.md) — status: completed
4. [When Indexes Hurt](./lessons/04-when-indexes-hurt.md) — status: completed

## Practical Activities

Learners design indexes for a real query workload, then measure the write slowdown they introduced.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain an index as a sorted structure pointing back to rows?
- Can you, in your own words and without notes, explain why balanced trees keep lookups logarithmic and inserts safe?
- Can you, in your own words and without notes, design multi-column and covering indexes for real queries?
- Can you, in your own words and without notes, quantify the write and storage costs and stop over-indexing?

## Key Takeaways

- Index structure — the separate index relation, key entries and TIDs pointing to heap row versions are introduced and practised in Lesson 1.
- B-trees — introduced and practised in Lesson 2, including lookup navigation, range scans, fan-out and page splits.
- Composite and covering indexes — covered in Lesson 3: leading-key order, equality and range patterns, skip scan, INCLUDE payload, index-only scans and visibility-map checks.
- Write costs — covered in Lesson 4: storage, write overhead, HOT updates, usage statistics, overlapping indexes, vacuuming, reindexing and safe removal.

## Further Reading

- Database System Concepts, by Silberschatz, Korth and Sudarshan — the standard reference text.
- Use the Index, Luke (use-the-index-luke.com) — free, excellent on indexes and query plans.
- PostgreSQL official documentation (postgresql.org/docs) — the open-source reference the course uses hands-on.
- The SQL course in this domain for the query-language skills this course builds on.
