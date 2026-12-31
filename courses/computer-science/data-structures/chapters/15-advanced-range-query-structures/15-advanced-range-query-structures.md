---
chapter_id: DATA-STRUCTURES-CH15
chapter_number: 15
title: "Advanced Range-Query Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: advanced
order: 15
---

# Chapter 15 — Advanced Range-Query Structures

## Chapter overview

A range query asks a question about a continuous section of data: the sum of sales during a selected period, the minimum temperature in a window, or the number of events recorded between two positions. This chapter develops structures that answer these questions efficiently when data is large or changes over time. Learners progress from prefix sums to Fenwick trees, segment trees, lazy propagation and sparse tables. The central skill is selecting a structure from the workload: static or changing data, point or range updates, and the required aggregate.

## Why this chapter matters

A loop can answer a range query, but it may inspect thousands or millions of values for every request. Prefix sums make static sum queries fast, but updates can make them expensive. Fenwick trees and segment trees maintain partial summaries so an update or query touches a logarithmic number of positions. Lazy propagation supports whole-range updates without immediately visiting every element. Sparse tables trade preprocessing and memory for fast queries on static data. These techniques appear in analytics, scheduling, monitoring and search systems.

## Learning objectives

By the end of this chapter, learners can:
- Define a range query with precise boundaries and distinguish inclusive from half-open intervals.
- Explain static data, point updates and range updates.
- Build prefix sums and answer static range sums in O(1) after O(n) preprocessing.
- Explain why point updates are expensive for prefix-sum arrays.
- Implement a Fenwick tree for point additions and prefix or range sums.
- Implement a segment tree for associative range aggregation and point assignment.
- Explain combine operations and identity values.
- Implement range addition and range-sum queries with lazy propagation.
- Build a sparse table for static minimum queries and explain idempotence.
- Select a structure by comparing preprocessing, query, update and memory costs.

## Prerequisites

Learners should understand arrays, loops, functions, recursion, zero-based indexing and Big-O notation. Earlier chapters on arrays, trees and complexity provide the foundations. This chapter explains every new indexing convention before using it.

## Lessons

1. [Range Queries: From Prefix Sums to Updateable Queries](./lessons/01-range-queries-and-prefix-sums.md) — completed
2. [Fenwick Trees: Fast Prefix Sums with Point Updates](./lessons/02-fenwick-trees.md) — completed
3. [Segment Trees: Building a Queryable Hierarchy](./lessons/03-segment-trees.md) — completed
4. [Lazy Propagation: Efficient Range Updates](./lessons/04-lazy-propagation.md) — completed
5. [Sparse Tables and Choosing a Range-Query Structure](./lessons/05-sparse-tables-and-selection.md) — completed

## Practical activities

- Implement prefix sums and compare repeated scans with precomputed queries.
- Build a Fenwick tree and trace its update and query paths.
- Implement an iterative segment tree and compare answers with direct calculations.
- Extend a segment tree with lazy range addition; test overlapping, nested and disjoint updates.
- Build a sparse table for range minimum queries and explain why overlap does not directly produce sums.
- Write a decision note for immutable analytics, frequent point changes and frequent range changes.

## Assessment design

Every lesson contains a worked example, an implementation or tracing exercise, common-mistake guidance and a knowledge check. The chapter assessment asks learners to implement one structure, test boundary conditions, state complexity and defend the selected structure for a real workload. Compare answers with a brute-force reference on small arrays.

## Chapter knowledge check

A learner has completed this chapter when they can translate a natural-language request into a precise interval; explain prefix-sum update limitations; trace Fenwick updates and queries; explain segment-tree intervals; distinguish no-overlap, full-cover and partial-overlap cases; explain lazy-tag pushing; explain sparse-table idempotence; and compare structures by query, update, preprocessing and memory costs.

## Visual assets

Ten original SVG diagrams are embedded beside the lessons. Each lesson has two distinct diagrams: one for its concept or internal representation and one for an operation, trade-off or decision process. Diagrams are responsive, accessible and independent of JavaScript.

## Further reading

- CP-Algorithms, Fenwick Tree: https://cp-algorithms.com/data_structures/fenwick.html
- CP-Algorithms, Segment Tree: https://cp-algorithms.com/data_structures/segment_tree.html
- CP-Algorithms, Sparse Table: https://cp-algorithms.com/data_structures/sparse-table.html
- Open Data Structures: https://opendatastructures.org/

## Status

All five learner-facing lessons and ten original SVG diagrams are authored for this chapter. The chapter is marked completed. Chapter 16 is now authored and registered. Chapters 17–20 remain planned until their manuscripts and assets are completed and validated.
