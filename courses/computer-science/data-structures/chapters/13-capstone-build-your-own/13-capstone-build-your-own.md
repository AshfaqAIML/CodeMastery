---
chapter_id: DATA-STRUCTURES-CH13
chapter_number: 13
title: "Capstone: Build Your Own"
course_id: DATA-STRUCTURES
status: completed
difficulty: "advanced"
order: 13
---

# Chapter 13 — Capstone: Build Your Own

## Chapter overview

This capstone asks learners to demonstrate that they understand data structures beyond their names and library interfaces. They implement a dynamic array and a hash map, test the structures against important edge cases, and benchmark them against Python's built-in list and dictionary.

## Why this chapter matters

Using a library is important, but understanding the machinery beneath it helps developers reason about performance, correctness and design trade-offs. Building small implementations from scratch makes concepts such as capacity, resizing, hashing, collisions, load factor, invariants and amortised analysis concrete.

## Learning objectives

By the end of this chapter, learners can:
- Implement a tested dynamic array with correct growth behaviour.
- Implement a tested hash map using separate chaining and a documented load-factor policy.
- Explain average and worst-case operation costs.
- Benchmark custom implementations against built-in equivalents.
- Produce an honest comparison report supported by reproducible measurements.

## Prerequisites

Chapter 12 — Choosing the Right Structure. Learners should understand arrays, lists, hashing, complexity, testing and basic Python classes.

## Lessons

1. [Build a Dynamic Array Library](./lessons/01-build-a-dynamic-array-library.md) — completed
2. [Build a Hash Map from Scratch](./lessons/02-build-a-hash-map-from-scratch.md) — completed
3. [Benchmark and Compare Your Structures](./lessons/03-benchmark-and-compare-your-structures.md) — completed

## Practical capstone deliverables

Create a small project directory containing:
- A Python module with the DynamicArray and HashMap implementations.
- A test file covering normal behaviour, boundary cases, resizing and deliberate collisions.
- Benchmark scripts comparing equivalent operations with Python list and dict.
- A report containing the environment, input sizes, repetitions, measured results, interpretation and limitations.

The custom implementations are educational exercises. For ordinary application code, prefer mature standard-library containers unless there is a well-supported reason not to.

## Chapter knowledge check

1. Explain the difference between size and capacity in a dynamic array.
2. Why does geometric growth make append amortised O(1)?
3. Which operations in the teaching dynamic array are O(1), and which require O(n)?
4. What is a hash collision?
5. How does separate chaining preserve distinct keys that map to the same bucket?
6. What does load factor measure?
7. Why must a hash map redistribute entries after resizing?
8. Why are hash map operations average O(1) but worst-case O(n)?
9. What makes a benchmark fair?
10. Why must a benchmark report include machine and runtime details?
11. Why might the built-in Python containers outperform the teaching implementations?
12. Why should a learner avoid inventing performance numbers?

## Key takeaways

- A dynamic array maintains a distinction between logical size and allocated capacity.
- Geometric growth reduces the average cost of repeated appends.
- A hash map needs a collision strategy; separate chaining is one understandable option.
- Load factor helps control average chain length and informs resizing.
- Benchmarks must compare equivalent workloads and verify correctness.
- Big-O and measurements answer different questions and should be used together.

## Visual assets

Five original SVG diagrams are stored beside the lesson manuscripts and embedded directly with descriptive alt text and portable relative paths.

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python list and dictionary types: https://docs.python.org/3/library/stdtypes.html
- Python hash support: https://docs.python.org/3/reference/datamodel.html#object.__hash__
- C++ vector: https://en.cppreference.com/w/cpp/container/vector
- C++ unordered_map: https://en.cppreference.com/w/cpp/container/unordered_map
- Python timeit: https://docs.python.org/3/library/timeit.html

## Status

All three learner-facing lesson manuscripts are complete. The chapter is marked completed. The overall course website remains marked Coming Soon until content is deliberately published through the deployment pipeline.
