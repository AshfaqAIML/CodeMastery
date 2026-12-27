---
chapter_id: DATA-ENGINEERING-CH05
chapter_number: 5
title: "Streaming, Gently"
course_id: DATA-ENGINEERING
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Streaming, Gently

## Chapter Overview

Meet the always-on pipeline: event streams, windowed processing and the delivery guarantees to promise honestly.

## Why This Chapter Matters

This chapter builds directly on Batch Pipelines (Chapter 4). Meet the always-on pipeline: event streams, windowed processing and the delivery guarantees to promise honestly. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Justify the operational cost of streaming with a real latency requirement.
- Publish and consume events through a broker with the log model.
- Aggregate unbounded data and reason about late arrivals.
- State the guarantees the pipeline actually provides.

## Prerequisites

Chapter 4 (Batch Pipelines). Each lesson below states its own starting point.

## Chapter Concepts

1. stream processing
2. windows
3. watermarks
4. delivery guarantees

## Lessons

1. [Why and When to Stream](./lessons/01-why-and-when-to-stream.md) — status: planned
2. [Event Streams in Practice](./lessons/02-event-streams-in-practice.md) — status: planned
3. [Windows and Watermarks](./lessons/03-windows-and-watermarks.md) — status: planned
4. [Promising Delivery Honestly](./lessons/04-promising-delivery-honestly.md) — status: planned

## Practical Activities

Learners add a streaming side-branch that keeps a dashboard table within one minute of reality.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, justify the operational cost of streaming with a real latency requirement?
- Can you, in your own words and without notes, publish and consume events through a broker with the log model?
- Can you, in your own words and without notes, aggregate unbounded data and reason about late arrivals?
- Can you, in your own words and without notes, state the guarantees the pipeline actually provides?

## Key Takeaways

- stream processing — taught, practised and checked in this chapter.
- windows — taught, practised and checked in this chapter.
- watermarks — taught, practised and checked in this chapter.
- delivery guarantees — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Data Engineering, by Reis and Housley — the pipeline-lifecycle book.
- The Data Engineering Cookbook (github.com/andkret/Cookbook) — a free, community-maintained learning map.
- dbt documentation (getdbt.com) for the transformation-layer material.
- The Big Data course in this domain for the distributed-processing depth this course points to.
