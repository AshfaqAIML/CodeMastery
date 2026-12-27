---
lesson_id: PYTHON-DSA-CH02-L01
title: "Heaps and Priority Queues"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 1
tags: "python-dsa"
original_slug: "chapter-13-heaps-and-priority-queues"
---

**Summary.** A heap is a special type of tree-based data structure that satisfies the heap property. Heaps are mainly used to implement priority queues, where elements are processed based on priority rather than insertion order. In many real-world applications, tasks must…
**Prerequisites.** None recorded.

---

# Heaps and Priority Queues

## Introduction

A heap is a special type of tree-based data structure that satisfies the heap property. Heaps are mainly used to implement priority queues, where elements are processed based on priority rather than insertion order.

In many real-world applications, tasks must be executed according to priority. For example:

operating system process scheduling

event-driven simulations

network packet management

shortest path algorithms such as Dijkstra’s algorithm

In these cases, we want to efficiently retrieve the highest-priority element.

Heaps provide an efficient way to support such operations.

In this chapter we will study:

heap data structure

min heap and max heap

heap representation

heap operations

heapify process

heap sort

applications of priority queues

Heaps are also very important for technical interviews and algorithm design.

## Intuition Behind Heaps

Imagine a priority task list.

### Suppose tasks have priorities:

### Task A – Priority 1Task B – Priority 5Task C – Priority 3Task D – Priority 2

Instead of processing tasks in arrival order, we want to process highest priority first.

### Correct order:

### Task B → Task C → Task D → Task A

A heap helps us efficiently find and remove the highest priority element.

## Problem the Concept Solves

Suppose we maintain a list of numbers and repeatedly need to find the largest or smallest element.

### Example:

### [5, 2, 8, 1, 9]

### If we use a normal array:

- finding maximum requires scanning all elements

- time complexity = O(n)

### But using a heap:

- maximum or minimum can be retrieved in O(1) time

- insertion and deletion take O(log n) time

This makes heaps highly efficient for priority-based operations.

## Core Theory

## Heap Definition

A heap is a complete binary tree that satisfies the heap property.

Two main types exist.

## Max Heap

### In a max heap:

### Parent ≥ Children

### Example:

### / \ 30 40 / \ / 10 20 35

The largest element is always at the root.

## Min Heap

### In a min heap:

### Parent ≤ Children

### Example:

### / \ 8 9 / \ 15 12

The smallest element is always at the root.

## Heap Representation

Heaps are usually stored in arrays rather than linked structures.

### Example heap:

### / \ 20 30 / \ 40 50

### Array representation:

### Index: 0 1 2 3 4Value: 10 20 30 40 50

### Index relationships:

```py
Parent = (i-1) // 2Left Child = 2*i + 1Right Child = 2*i + 2
```

## Heap Operations

## Insert Operation

### Steps:

- insert element at end

- restore heap property using heapify-up

### Example:

### Insert 15

### Before 10 / \ 20 30

### After insertion:

### / \ 15 30 / 20

## Extract (Remove Root)

### Steps:

- remove root element

- replace with last element

- restore heap property using heapify-down

### Example:

### Remove 10

### Before 10 / \ 20 30

### After removal:

### / 30

## Heapify Process

Heapify restores the heap property.

### Two types:

### Heapify Up

Used after insertion.

### Heapify Down

Used after deletion.

### Example:

### Parent: 20Child: 5

Swap to maintain min heap.

## Python Implementation (Min Heap)

```py
import heapqheap = []heapq.heappush(heap, 10)heapq.heappush(heap, 5)heapq.heappush(heap, 20)print(heapq.heappop(heap))
```

### Output:

### 5

Python's heapq module implements a min heap.

## Heap Sort

Heap sort is a sorting algorithm based on heaps.

### Steps:

- build max heap

- swap root with last element

- reduce heap size

- repeat heapify

### Example:

### Input:[4, 10, 3, 5, 1]

### Sorted result:

### [1, 3, 4, 5, 10]

### Python Implementation

```py
import heapqarr = [4,10,3,5,1]heapq.heapify(arr)sorted_list = []while arr: sorted_list.append(heapq.heappop(arr))print(sorted_list)
```

## Visualization

### Example max heap:

### / \ 70 60 / \ 40 50

### Remove root:

### / \ 50 60 / 40

Heap property maintained.

## Time Complexity

## Priority Queue

A priority queue is an abstract data structure where elements are processed based on priority.

### Example:

### Priority: High → Medium → Low

Heap is the most efficient way to implement priority queues.

## Real-World Applications

## Operating Systems

CPU scheduling uses priority queues.

## Graph Algorithms

### Algorithms such as:

- Dijkstra’s shortest path

- Prim’s minimum spanning tree

use heaps.

## Event Simulation

Simulation systems schedule events by priority.

## Networking

Routers process packets based on priority.

## Common Mistakes Beginners Make

### Confusing heap with binary search tree

Heap maintains priority, not sorted order.

### Incorrect index calculations

Parent/child index formulas must be correct.

### Forgetting heapify step

Heap property must be maintained after insertion or deletion.

## Interview Tips

Heaps frequently appear in coding interviews.

### Common problems include:

- find k largest elements

- top k frequent elements

- merge k sorted lists

- median of data stream

### Candidates should understand:

- heap property

- heap operations

- priority queue implementation

## Exercises

## Conceptual Questions

- What is a heap data structure?

- What is the difference between min heap and max heap?

- Why are heaps implemented using arrays?

- What is heapify?

- What is a priority queue?

## Coding Exercises

- Implement a min heap in Python.

- Implement heap insertion operation.

- Implement heap sort.

## Interview Problems

- Find the k largest elements in an array.

- Merge k sorted arrays using heap.

- Find the median of a stream of numbers.

## Summary

Heaps are powerful data structures widely used in scheduling, graph algorithms, and large-scale systems.

## Key Takeaways (recorded)

- Key points from this chapter:
- A heap is a complete binary tree that satisfies the heap property.
- Types include min heap and max heap.
- Heaps are commonly implemented using arrays.
- Heap operations include insert, delete, and heapify.
- Heaps efficiently implement priority queues.
- Heap-based algorithms such as heap sort have O(n log n) complexity.

