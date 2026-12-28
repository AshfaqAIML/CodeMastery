---
chapter_id: SQL-CH09
chapter_number: 9
title: "Analytical SQL"
course_id: SQL
status: completed
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Analytical SQL

## Chapter Overview

Unlock the reporting power: window functions, date logic, cohort and funnel patterns on real data.

## Why This Chapter Matters

This chapter builds directly on Views, Indexes and Query Plans (Chapter 8). It moves from query structure and performance into analytical questions that appear in business reporting: rankings, running totals, time-based summaries, customer retention, and product conversion. Learners practise not only writing the SQL but also defining the metric so that the result has a clear meaning.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Rank, offset and aggregate over windows without collapsing rows.
- Handle dates, intervals and time zones predictably.
- Group users by signup period and measure their return behaviour.
- Count step-by-step progression through a product flow.

## Prerequisites

Chapter 8 (Views, Indexes and Query Plans). Learners should know joins, aggregations, CTEs, date/time types, views, indexes, and basic query-plan reading.

## Chapter Concepts

1. window functions
2. dates and times
3. cohort analysis
4. funnel queries

## Lessons

1. [Window Functions, Properly](./lessons/01-window-functions-properly.md) — **completed**
2. [Dates and Times without Fear](./lessons/02-dates-and-times-without-fear.md) — **completed**
3. [Cohort Analysis](./lessons/03-cohort-analysis.md) — **completed**
4. [Funnel Queries](./lessons/04-funnel-queries.md) — **completed**

## Completion Status

All four lessons are complete as learner-facing manuscripts. The chapter covers window partitions and frames, ranking and offset functions, date/time arithmetic, explicit time-zone conversions, half-open reporting ranges, cohort retention, and sequential funnel conversion. An original SVG explains how partitioned window calculations preserve detail rows. The exercises use disposable PostgreSQL tables and illustrative event data. Chapter 9 is complete as course content; this does not publish the SQL course or change its website status.

## Practical Activities

Learners build a customer order history and calculate rankings, previous-order comparisons, running totals, and moving averages. They then create a local-time monthly report, construct a cohort retention matrix with a reporting cutoff, and write a sequential signup-to-purchase funnel with a seven-day conversion window.

## Knowledge Check

A learner has mastered this chapter when they can:
- Explain how window functions preserve detail rows while calculating across related rows.
- Select date/time types and boundaries that match the reporting question.
- Define a cohort and calculate distinct-user retention against the original cohort size.
- Build a funnel that enforces event order, a defined time window, and a clear denominator.

## Key Takeaways

- Window functions add analytical calculations without collapsing detail rows.
- Time-zone and calendar choices are part of the metric definition.
- Standard cohort retention uses the original cohort size as its denominator.
- Sequential funnels require events to happen in order and within a defined completion window.

## Further Reading

- [PostgreSQL Documentation: Tutorial — Window Functions](https://www.postgresql.org/docs/current/tutorial-window.html)
- [PostgreSQL Documentation: Window Functions Reference](https://www.postgresql.org/docs/current/functions-window.html)
- [PostgreSQL Documentation: Date/Time Functions and Operators](https://www.postgresql.org/docs/current/functions-datetime.html)
- [PostgreSQL Documentation: WITH Queries](https://www.postgresql.org/docs/current/queries-with.html)
- The DBMS and Data Engineering courses in this domain for deeper storage, event-pipeline, and analytics architecture topics.
