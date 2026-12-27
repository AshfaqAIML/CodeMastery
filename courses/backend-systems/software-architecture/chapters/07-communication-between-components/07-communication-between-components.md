---
chapter_id: SOFTWARE-ARCHITECTURE-CH07
chapter_number: 7
title: "Communication between Components"
course_id: SOFTWARE-ARCHITECTURE
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Communication between Components

## Chapter Overview

Choose how the parts talk: in-process calls, synchronous HTTP or RPC, asynchronous messaging — with contracts that survive change.

## Why This Chapter Matters

This chapter builds directly on Data Architecture (Chapter 6). Choose how the parts talk: in-process calls, synchronous HTTP or RPC, asynchronous messaging — with contracts that survive change. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Call across modules cleanly inside one process.
- Use request-response between services with its coupling costs.
- Decouple with messages, queues and events where timing allows.
- Publish interfaces that evolve without breaking their consumers.

## Prerequisites

Chapter 6 (Data Architecture). Each lesson below states its own starting point.

## Chapter Concepts

1. in-process boundaries
2. REST and RPC
3. async messaging
4. contracts and versioning

## Lessons

1. [In-Process Boundaries](./lessons/01-in-process-boundaries.md) — status: planned
2. [Synchronous over HTTP and RPC](./lessons/02-synchronous-over-http-and-rpc.md) — status: planned
3. [Asynchronous Messaging](./lessons/03-asynchronous-messaging.md) — status: planned
4. [Contracts and Versioning](./lessons/04-contracts-and-versioning.md) — status: planned

## Practical Activities

Learners design one interaction three ways and measure coupling, latency and failure behaviour for each.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, call across modules cleanly inside one process?
- Can you, in your own words and without notes, use request-response between services with its coupling costs?
- Can you, in your own words and without notes, decouple with messages, queues and events where timing allows?
- Can you, in your own words and without notes, publish interfaces that evolve without breaking their consumers?

## Key Takeaways

- in-process boundaries — taught, practised and checked in this chapter.
- REST and RPC — taught, practised and checked in this chapter.
- async messaging — taught, practised and checked in this chapter.
- contracts and versioning — taught, practised and checked in this chapter.

## Further Reading

- Fundamentals of Software Architecture, by Richards and Ford — the trade-off-first textbook.
- Building Evolutionary Architectures, by Ford, Parsons and Kua — for fitness functions.
- The C4 Model (c4model.com) — for the diagramming chapters.
- The System Design and Object-Oriented Programming courses in this repository — for the interview and class-level layers this course sits above.
