---
chapter_id: SQL-CH08
chapter_number: 8
title: "Views, Indexes and Query Plans"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Views, Indexes and Query Plans

## Chapter Overview

See what the engine sees: views that simplify, indexes that speed, and the query plan that tells the truth.

## Why This Chapter Matters

This chapter builds directly on Designing Tables in Practice (Chapter 7). It introduces reusable database views, the access paths provided by indexes, and the execution plans PostgreSQL chooses for real queries. It also teaches why indexes have costs and why tuning must be based on evidence rather than guesswork.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Save common queries as views and keep logic out of applications.
- Compare plans with and without an index and read the difference.
- Interpret EXPLAIN output and find the slow step yourself.
- Trade read speed against write cost and stop indexing everything.

## Prerequisites

Chapter 7 (Designing Tables in Practice). Learners should know SELECT, JOIN, aggregation, data types, keys, and constraints.

## Chapter Concepts

1. views
2. indexes in action
3. query plans
4. when indexes hurt

## Lessons

1. [Views: Named, Saved Queries](./lessons/01-views-named-saved-queries.md) — **completed**
2. [What an Index Does to Your Query](./lessons/02-what-an-index-does-to-your-query.md) — **completed**
3. [Reading a Query Plan](./lessons/03-reading-a-query-plan.md) — **completed**
4. [When Indexes Hurt](./lessons/04-when-indexes-hurt.md) — **completed**

## Completion Status

All four lessons are complete as learner-facing manuscripts. The chapter covers ordinary and materialized views, index scans and sequential scans, B-tree and composite indexes, EXPLAIN and EXPLAIN ANALYZE, estimated and measured plan information, and the read/write/storage trade-offs of index design. One original SVG explains the parent-child structure of a PostgreSQL query plan. Chapter 8 is complete as course content; this does not publish the SQL course or change its website status.

## Practical Activities

Learners create an ordinary view and a materialized view, compare their freshness behaviour, add an index to a selective lookup, and inspect plans before and after. They read estimated and actual plan output, inspect buffer information, and write a short recommendation that considers both read benefits and write costs.

## Knowledge Check

A learner has mastered this chapter when they can:
- Explain the difference between an ordinary and materialized view.
- Compare plans with and without an index and read the difference.
- Interpret EXPLAIN output and distinguish estimates from measured execution.
- Explain the costs of indexes and propose a measured indexing decision.

## Key Takeaways

- Ordinary views store query definitions; materialized views store results that must be refreshed.
- Indexes create alternative access paths, but the planner may prefer a sequential scan.
- EXPLAIN shows the plan; EXPLAIN ANALYZE executes the statement and measures it.
- Indexes consume storage and add work to data changes, so keep only those justified by workload evidence.

## Further Reading

- [PostgreSQL Documentation: CREATE VIEW](https://www.postgresql.org/docs/current/sql-createview.html)
- [PostgreSQL Documentation: Indexes](https://www.postgresql.org/docs/current/indexes.html)
- [PostgreSQL Documentation: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [PostgreSQL Documentation: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)
- The DBMS course in this domain for deeper storage, planner, and execution internals.
