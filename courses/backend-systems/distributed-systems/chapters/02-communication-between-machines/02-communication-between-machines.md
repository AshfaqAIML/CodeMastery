---
chapter_id: DISTRIBUTED-SYSTEMS-CH02
chapter_number: 2
title: "Communication between Machines"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "beginner"
order: 2
---

# Chapter 2 — Communication between Machines

## Chapter Overview

Master the unit of all distributed thought: the message — with its timeouts, retries and idempotence discipline.

## Why This Chapter Matters

This chapter builds directly on What Distributed Systems Are (Chapter 1). Master the unit of all distributed thought: the message — with its timeouts, retries and idempotence discipline. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Model everything as messages between nodes.
- Use the core patterns and know their failure shapes.
- Decide how long to wait and what to do when the answer never comes.
- Design operations that are safe to receive twice.

## Prerequisites

Chapter 1 (What Distributed Systems Are). Each lesson below states its own starting point.

## Chapter Concepts

1. messages
2. request-reply patterns
3. timeouts and retries
4. idempotence

## Lessons

1. [The Message as the Unit of Thought](./lessons/01-the-message-as-the-unit-of-thought.md) — status: planned
2. [Request-Reply and Its Variants](./lessons/02-request-reply-and-its-variants.md) — status: planned
3. [Timeouts and Retries](./lessons/03-timeouts-and-retries.md) — status: planned
4. [Idempotence: Surviving Duplicates](./lessons/04-idempotence-surviving-duplicates.md) — status: planned

## Practical Activities

Learners build a two-process message exchange, then kill the responder mid-flight and handle it correctly.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, model everything as messages between nodes?
- Can you, in your own words and without notes, use the core patterns and know their failure shapes?
- Can you, in your own words and without notes, decide how long to wait and what to do when the answer never comes?
- Can you, in your own words and without notes, design operations that are safe to receive twice?

## Key Takeaways

- messages — taught, practised and checked in this chapter.
- request-reply patterns — taught, practised and checked in this chapter.
- timeouts and retries — taught, practised and checked in this chapter.
- idempotence — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
