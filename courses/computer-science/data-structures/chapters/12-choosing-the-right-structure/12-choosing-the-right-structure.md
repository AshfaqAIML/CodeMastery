---
chapter_id: DATA-STRUCTURES-CH12
chapter_number: 12
title: "Choosing the Right Structure"
course_id: DATA-STRUCTURES
status: completed
difficulty: "intermediate"
order: 12
---

# Chapter 12 — Choosing the Right Structure

## Chapter overview

This chapter turns knowledge of individual data structures into engineering judgement. Learners analyse workloads, compare time and memory costs, read library contracts and design practical combinations for real systems.

## Why this chapter matters

There is no universally fastest data structure. A sound choice depends on the operations a program performs, their frequency, data size, ordering and exactness requirements, memory limits and the guarantees of the implementation being used.

## Learning objectives

By the end of this chapter, learners can:
- Translate an operation mix into a shortlist of suitable structures.
- Compare time-space trade-offs with concrete calculations.
- Read library documentation for complexity, ordering, invalidation and behaviour guarantees.
- Choose and defend structures for caches, leaderboards, loggers and social feeds.
- Explain when multiple structures should be combined and how their consistency is maintained.

## Prerequisites

Chapter 11 — Tries and Specialty Structures. Learners should recognise the structures covered in earlier chapters and understand their main operations and complexity.

## Lessons

1. [Matching Structure to Operation](./lessons/01-matching-structure-to-operation.md) — completed
2. [Time-Space Trade-offs](./lessons/02-time-space-trade-offs.md) — completed
3. [Reading Library Documentation](./lessons/03-reading-library-documentation.md) — completed
4. [Case Studies in Structure Choice](./lessons/04-case-studies-in-structure-choice.md) — completed

## Practical work

Work through four design problems:
- Describe a workload and select structures based on operation frequency.
- Compare repeated scans with precomputed indexes or cached results.
- Inspect official Python and C++ documentation and record operation guarantees.
- Design a small library catalogue or feed using coordinated indexes, and explain how updates keep them consistent.

For each design, document assumptions, dominant operations, complexity, memory cost, limitations and the conditions that would justify a different choice.

## Chapter knowledge check

1. Why is workload analysis more useful than asking which structure is fastest?
2. When can building a hash set repay its construction and memory cost?
3. What is the time-space trade-off in prefix sums?
4. Explain average, worst-case and amortised complexity.
5. What does iterator invalidation mean?
6. Why does an LRU cache combine a hash map with a doubly linked list?
7. When might sorting a leaderboard on demand be better than maintaining an ordered structure?
8. What consistency problem can appear when an application maintains multiple indexes?

## Key terminology

Workload, operation analysis, dominant operation, constraint, time-space trade-off, precomputation, prefix sum, cache, index, cache invalidation, memory overhead, library contract, iterator, invalidation, average-case complexity, worst-case complexity, amortised complexity, LRU, eviction, backpressure, deduplication, index consistency, invariant.

## Visual assets

Five original SVG diagrams are stored beside the lesson manuscripts and embedded directly with descriptive alt text and portable relative paths.

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- Python built-in types: https://docs.python.org/3/library/stdtypes.html
- C++ standard containers: https://en.cppreference.com/w/cpp/container
- Redis data structures: https://redis.io/docs/latest/develop/data-types/

## Status

All four learner-facing lesson manuscripts are complete. The chapter is marked completed. The overall course website remains marked Coming Soon until content is deliberately published through the deployment pipeline.
