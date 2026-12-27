---
chapter_id: BIG-DATA-CH06
chapter_number: 6
title: "Streaming at Scale"
course_id: BIG-DATA
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Streaming at Scale

## Chapter Overview

Handle data that never stops: event streams, the log abstraction and the processing patterns built on them.

## Why This Chapter Matters

This chapter builds directly on Working with Spark, Practically (Chapter 5). Handle data that never stops: event streams, the log abstraction and the processing patterns built on them. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain unbounded data and the design questions it raises.
- Explain the append-only log abstraction brokers provide.
- Explain tumbling, sliding and session windows with arrival-order surprises.
- Explain at-least-once versus exactly-once and what each really costs.

## Prerequisites

Chapter 5 (Working with Spark, Practically). Each lesson below states its own starting point.

## Chapter Concepts

1. event streams
2. the log abstraction
3. windowing
4. delivery guarantees

## Lessons

1. [Why Streaming Changes Things](./lessons/01-why-streaming-changes-things.md) — status: planned
2. [Event Streams and the Log](./lessons/02-event-streams-and-the-log.md) — status: planned
3. [Windowing, Gently](./lessons/03-windowing-gently.md) — status: planned
4. [Delivery Guarantees, Honestly](./lessons/04-delivery-guarantees-honestly.md) — status: planned

## Practical Activities

Learners run a small streaming job over a live feed and watch windowed counts update in real time.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain unbounded data and the design questions it raises?
- Can you, in your own words and without notes, explain the append-only log abstraction brokers provide?
- Can you, in your own words and without notes, explain tumbling, sliding and session windows with arrival-order surprises?
- Can you, in your own words and without notes, explain at-least-once versus exactly-once and what each really costs?

## Key Takeaways

- event streams — taught, practised and checked in this chapter.
- the log abstraction — taught, practised and checked in this chapter.
- windowing — taught, practised and checked in this chapter.
- delivery guarantees — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
