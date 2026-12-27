---
chapter_id: BIG-DATA-CH02
chapter_number: 2
title: "Distributed Thinking"
course_id: BIG-DATA
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Distributed Thinking

## Chapter Overview

Install the mental model everything else rests on: split the data, move compute to it, and assume parts fail.

## Why This Chapter Matters

This chapter builds directly on What Big Data Is (Chapter 1). Install the mental model everything else rests on: split the data, move compute to it, and assume parts fail. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain the disk, memory and failure walls single machines hit.
- Split data across machines evenly and predict the skew problems.
- Explain why clusters ship the program to the data instead.
- Explain replication, re-execution and the default of surviving lost machines.

## Prerequisites

Chapter 1 (What Big Data Is). Each lesson below states its own starting point.

## Chapter Concepts

1. partitioning
2. data locality
3. shuffle cost
4. fault tolerance

## Lessons

1. [One Machine's Limits](./lessons/01-one-machines-limits.md) — status: planned
2. [Partitioning: The First Move](./lessons/02-partitioning-the-first-move.md) — status: planned
3. [Moving Compute, Not Data](./lessons/03-moving-compute-not-data.md) — status: planned
4. [Assume Failure: Fault Tolerance](./lessons/04-assume-failure-fault-tolerance.md) — status: planned

## Practical Activities

Learners plan a word-count by hand across three fake machines and mark every network transfer in the plan.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain the disk, memory and failure walls single machines hit?
- Can you, in your own words and without notes, split data across machines evenly and predict the skew problems?
- Can you, in your own words and without notes, explain why clusters ship the program to the data instead?
- Can you, in your own words and without notes, explain replication, re-execution and the default of surviving lost machines?

## Key Takeaways

- partitioning — taught, practised and checked in this chapter.
- data locality — taught, practised and checked in this chapter.
- shuffle cost — taught, practised and checked in this chapter.
- fault tolerance — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
