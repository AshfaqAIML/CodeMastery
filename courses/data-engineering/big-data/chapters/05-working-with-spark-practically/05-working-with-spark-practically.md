---
chapter_id: BIG-DATA-CH05
chapter_number: 5
title: "Working with Spark, Practically"
course_id: BIG-DATA
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Working with Spark, Practically

## Chapter Overview

Go from running jobs to shaping them: the structured APIs, SQL over big data, and the tuning moves that matter.

## Why This Chapter Matters

This chapter builds directly on Processing Frameworks (Chapter 4). Go from running jobs to shaping them: the structured APIs, SQL over big data, and the tuning moves that matter. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Filter, join and aggregate with the DataFrame API against real files.
- Run the SQL course's patterns at cluster scale and read the generated plan.
- Apply partitioning, caching and broadcast joins with measured effects.
- Diagnose one straggler partition and fix the imbalance.

## Prerequisites

Chapter 4 (Processing Frameworks). Each lesson below states its own starting point.

## Chapter Concepts

1. structured APIs
2. SQL on big data
3. tuning basics
4. skew

## Lessons

1. [The Structured APIs](./lessons/01-the-structured-apis.md) — status: planned
2. [SQL over Big Data](./lessons/02-sql-over-big-data.md) — status: planned
3. [Tuning Basics](./lessons/03-tuning-basics.md) — status: planned
4. [Skew and Troubleshooting](./lessons/04-skew-and-troubleshooting.md) — status: planned

## Practical Activities

Learners tune one deliberately slow job and document the reasoning behind each improvement.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, filter, join and aggregate with the DataFrame API against real files?
- Can you, in your own words and without notes, run the SQL course's patterns at cluster scale and read the generated plan?
- Can you, in your own words and without notes, apply partitioning, caching and broadcast joins with measured effects?
- Can you, in your own words and without notes, diagnose one straggler partition and fix the imbalance?

## Key Takeaways

- structured APIs — taught, practised and checked in this chapter.
- SQL on big data — taught, practised and checked in this chapter.
- tuning basics — taught, practised and checked in this chapter.
- skew — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
