---
chapter_id: DATA-STRUCTURES-CH03
chapter_number: 3
title: "Arrays and Dynamic Arrays"
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
order: 3
---

# Chapter 3 — Arrays and Dynamic Arrays

## Chapter Overview

This chapter develops a practical understanding of arrays from memory positions through multidimensional layouts, resizable storage, problem-solving patterns and structure selection. Learners move from calculating a single element's address to implementing a dynamic array and defending a data-structure choice against alternatives.

## Why This Chapter Matters

Arrays are among the most widely used building blocks in software. Lists, image buffers, matrices, strings, game boards and many library structures rely on array-like storage. A learner who understands indexing, shifting, resizing and memory locality can reason about both code correctness and performance.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain zero-based index arithmetic and calculate element addresses under stated memory-layout assumptions.
- Distinguish valid indices, length and capacity, and explain the cost of access, traversal, insertion and deletion.
- Contrast rectangular and jagged arrays, calculate row-major offsets and traverse each representation correctly.
- Implement a dynamic array with append, indexed access, update, insertion, deletion and capacity growth.
- Explain why geometric growth provides O(1) amortised append while one resize may cost O(n).
- Solve array problems using a running best, two pointers and prefix sums, with correctness reasoning.
- Analyse time and extra-space complexity and identify edge cases.
- Explain cache locality and select an array-based structure when its operation mix and memory behaviour make it appropriate.

## Prerequisites

Chapter 2 — Complexity Foundations. Learners should understand Big-O, amortised analysis, contiguous storage, memory addresses and basic Python programming. C++ examples are included for comparison, but the core exercises can be completed in Python.

## Chapter Concepts

- Zero-based indexing and address arithmetic.
- Array access, update, traversal, insertion and deletion.
- Rectangular, jagged and multidimensional layouts.
- Row-major order and linear offsets.
- Dynamic-array length, capacity, growth and resizing.
- Amortised append and shifting during insertion.
- Running-best scans, two-pointer reversal and prefix sums.
- Cache locality, workload analysis and structure selection.

## Lessons

1. [Array Mechanics and Indexing](./lessons/01-array-mechanics-and-indexing.md) — **completed**
2. [Multidimensional and Jagged Arrays](./lessons/02-multidimensional-and-jagged-arrays.md) — **completed**
3. [Dynamic Arrays and Resizing](./lessons/03-dynamic-arrays-and-resizing.md) — **completed**
4. [Array Problem Walkthrough](./lessons/04-array-problem-walkthrough.md) — **completed**
5. [When Arrays Win](./lessons/05-when-arrays-win.md) — **completed**

## Practical Activities

Learners complete a small array laboratory:

1. Calculate addresses for selected indices using a stated base address and element size.
2. Trace insertion and deletion shifts by hand.
3. Traverse a rectangular matrix and a jagged collection.
4. Implement a dynamic array from scratch and test repeated capacity growth.
5. Compare a direct range-sum loop with prefix-sum queries.
6. Implement an in-place reversal and a running-maximum scan.
7. Choose structures for six realistic workloads and justify each choice.
8. Explain one way memory locality can affect measured performance.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Calculate a zero-based array element's address from the base address, index and element size.
- Explain why an array of length n has valid indices from 0 through n - 1.
- Explain why insertion at the beginning may require O(n) shifts.
- Calculate a row-major offset for a rectangular matrix.
- Traverse jagged rows without assuming equal lengths.
- Distinguish dynamic-array length from capacity.
- Explain the difference between worst-case append and amortised append.
- Implement and test a dynamic array with growth doubling.
- Explain why insertion shifts from right to left.
- Solve maximum-search, in-place-reversal and static range-sum problems.
- Explain the prefix-sum range formula and its trade-off.
- Choose between an array, dynamic array, jagged array, linked list and deque based on workload.

## Key Takeaways

- An index identifies a position; it is not the same thing as a value.
- In the classic contiguous model, address(i) = base + i × element size.
- Array access and update by known index are O(1); traversal and unsorted search are O(n).
- Insertion and deletion near the beginning can be O(n) because elements shift.
- Rectangular arrays have equal row lengths; jagged collections allow different lengths.
- Row-major offset for row r and column c is r × number of columns + c, under row-major contiguous-layout assumptions.
- A dynamic array separates logical length from allocated capacity.
- Geometric growth makes append O(1) amortised, even though an individual resize may cost O(n).
- Prefix sums make static range-sum queries O(1) after O(n) preprocessing and storage.
- Arrays often benefit from direct indexing and locality, but no structure is universally best.

## Further Reading

- Mark Allen Weiss, *Data Structures and Algorithm Analysis*.
- Pat Morin, *Open Data Structures*: https://opendatastructures.org/
- Python list and sequence documentation: https://docs.python.org/3/tutorial/datastructures.html
- C++ std::vector reference: https://en.cppreference.com/w/cpp/container/vector
- NumPy array fundamentals: https://numpy.org/doc/stable/user/basics.html
- Ulrich Drepper, *What Every Programmer Should Know About Memory*: https://people.freebsd.org/~lstewart/articles/cpumemory.pdf


## Visual Learning Lab

This chapter now includes fifteen original lesson-specific SVG diagrams (three per lesson), embedded directly in the five learner-facing Markdown files with relative asset paths. Open the [interactive Arrays in Depth 3D lab](./arrays-3d-lab.html) to experiment with indexed reads and updates, insertion and deletion shifts, append and pop, search, traversal, length versus capacity, geometric resizing, and row-major matrix offsets. The 3D view uses Three.js from a public CDN and therefore needs an internet connection; the static SVG diagrams and all lesson explanations remain available without it. The visual memory model is conceptual and does not claim to display physical RAM.
