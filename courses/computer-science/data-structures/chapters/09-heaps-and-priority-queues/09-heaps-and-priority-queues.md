---
chapter_id: DATA-STRUCTURES-CH09
chapter_number: 9
title: "Heaps and Priority Queues"
course_id: DATA-STRUCTURES
status: completed
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Heaps and Priority Queues

## Chapter purpose

Learn the structure that answers “what is the most important item right now?” efficiently. A binary heap combines a complete-tree shape with a parent-child priority rule, making it useful for priority queues, scheduling, top-k selection and heapsort.

## Learning outcomes

By the end of this chapter, learners can:
- Explain min-heaps, max-heaps, complete binary trees and array index relationships.
- Implement insertion with sift-up and root extraction with sift-down.
- Build a heap in O(n) time and implement heapsort in O(n log n) time.
- Apply priority queues to scheduling and top-k problems, including tie-breaking.

## Prerequisites

Chapter 8 — Binary Search Trees and Balancing. Learners should recognise binary-tree vocabulary, array indexing and logarithmic height.

## Lessons

1. [The Heap Property](./lessons/01-the-heap-property.md) — completed
2. [Insert and Extract Operations](./lessons/02-insert-and-extract-operations.md) — completed
3. [Building a Heap and Heapsort](./lessons/03-building-a-heap-and-heapsort.md) — completed
4. [Priority Queues in Practice](./lessons/04-priority-queues-in-practice.md) — completed

## Practical project

Implement a binary min-heap over an array. Test insertion, peek and extraction, including empty and one-item cases. Extend it into a task scheduler with stable tie-breaking, then use a size-k heap to find the largest k values in a data set.

## Chapter review

- Draw a valid min-heap and max-heap and explain why neither is globally sorted.
- Derive the zero-based parent and child index formulas.
- Trace insertion and extract-min, showing every swap.
- Explain why bottom-up build-heap is O(n).
- Trace heapsort and identify its active heap and sorted suffix.
- Explain why a size-k min-heap is useful for finding the k largest values.

## Key terminology

Heap, min-heap, max-heap, heap property, complete binary tree, sift-up, sift-down, build-heap, heapsort, active heap, priority queue, abstract data type, tie-breaker, top-k, stable sort.

## Visual assets

Eight original SVG diagrams are stored beside the lesson manuscripts and embedded with descriptive alt text and relative Markdown paths. They illustrate heap shape, array indexing, sift-up, sift-down, bottom-up construction, heapsort, scheduling and top-k selection.

## Status

All four learner-facing lesson manuscripts are complete. The chapter is marked completed. The overall course website remains marked Coming Soon until content is deliberately published through the deployment pipeline.
