---
chapter_id: BIG-DATA-CH07
chapter_number: 7
title: "Storage for Big Data"
course_id: BIG-DATA
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Storage for Big Data

## Chapter Overview

Choose and use the formats and tables that make petabyte-scale querying sane: columnar files and partitioned tables.

## Why This Chapter Matters

This chapter builds directly on Streaming at Scale (Chapter 6). Choose and use the formats and tables that make petabyte-scale querying sane: columnar files and partitioned tables. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain column layout and predicate pushdown with a row-column comparison.
- Choose compression, partition columns and file sizes with reasons.
- Lay out a table so time-range queries read only what they need.
- Explain schema and partition metadata that let engines skip files.

## Prerequisites

Chapter 6 (Streaming at Scale). Each lesson below states its own starting point.

## Chapter Concepts

1. columnar formats
2. Parquet
3. partitioned tables
4. table metadata

## Lessons

1. [Columnar Formats and Why They Win](./lessons/01-columnar-formats-and-why-they-win.md) — status: planned
2. [Parquet in Practice](./lessons/02-parquet-in-practice.md) — status: planned
3. [Partitioned Tables](./lessons/03-partitioned-tables.md) — status: planned
4. [Metadata and Catalogues](./lessons/04-metadata-and-catalogues.md) — status: planned

## Practical Activities

Learners convert a year of CSV logs into partitioned Parquet and measure the query speed-up themselves.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain column layout and predicate pushdown with a row-column comparison?
- Can you, in your own words and without notes, choose compression, partition columns and file sizes with reasons?
- Can you, in your own words and without notes, lay out a table so time-range queries read only what they need?
- Can you, in your own words and without notes, explain schema and partition metadata that let engines skip files?

## Key Takeaways

- columnar formats — taught, practised and checked in this chapter.
- Parquet — taught, practised and checked in this chapter.
- partitioned tables — taught, practised and checked in this chapter.
- table metadata — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
