---
chapter_id: BIG-DATA-CH03
chapter_number: 3
title: "The Distributed Filesystem Era"
course_id: BIG-DATA
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — The Distributed Filesystem Era

## Chapter Overview

Understand the foundational architecture the ecosystem grew from, and what replaced it and why.

## Why This Chapter Matters

This chapter builds directly on Distributed Thinking (Chapter 2). Understand the foundational architecture the ecosystem grew from, and what replaced it and why. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain splitting and replicating files across unreliable machines.
- Explain block size, replication factor and the placement rules' intent.
- Explain what the first distributed filesystem enabled and what it could not do.
- Explain the object-store shift and where distributed filesystems still live.

## Prerequisites

Chapter 2 (Distributed Thinking). Each lesson below states its own starting point.

## Chapter Concepts

1. distributed filesystems
2. HDFS concepts
3. block replication
4. the ecosystem story

## Lessons

1. [Files across a Cluster](./lessons/01-files-across-a-cluster.md) — status: planned
2. [Blocks, Replicas and Placement](./lessons/02-blocks-replicas-and-placement.md) — status: planned
3. [Why the Ecosystem Grew](./lessons/03-why-the-ecosystem-grew.md) — status: planned
4. [What Replaced It and Why](./lessons/04-what-replaced-it-and-why.md) — status: planned

## Practical Activities

Learners draw an HDFS-style cluster on paper with block placement, then delete a node and recompute what survives.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain splitting and replicating files across unreliable machines?
- Can you, in your own words and without notes, explain block size, replication factor and the placement rules' intent?
- Can you, in your own words and without notes, explain what the first distributed filesystem enabled and what it could not do?
- Can you, in your own words and without notes, explain the object-store shift and where distributed filesystems still live?

## Key Takeaways

- distributed filesystems — taught, practised and checked in this chapter.
- HDFS concepts — taught, practised and checked in this chapter.
- block replication — taught, practised and checked in this chapter.
- the ecosystem story — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
