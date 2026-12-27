---
chapter_id: DISTRIBUTED-SYSTEMS-CH03
chapter_number: 3
title: "Time and Order"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "beginner"
order: 3
---

# Chapter 3 — Time and Order

## Chapter Overview

Tame the clock problem: why physical clocks disagree, what logical clocks do about it and why ordering matters at all.

## Why This Chapter Matters

This chapter builds directly on Communication between Machines (Chapter 2). Tame the clock problem: why physical clocks disagree, what logical clocks do about it and why ordering matters at all. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain skew, drift and NTP's limits in plain language.
- Count events instead of seconds and order without wall-clock time.
- Explain happened-before and why it matters for correctness.
- Explain which orderings a system can honestly promise.

## Prerequisites

Chapter 2 (Communication between Machines). Each lesson below states its own starting point.

## Chapter Concepts

1. clock skew
2. logical clocks
3. causality
4. ordering guarantees

## Lessons

1. [Why Machine Clocks Cannot Be Trusted](./lessons/01-why-machine-clocks-cannot-be-trusted.md) — status: planned
2. [Logical Clocks](./lessons/02-logical-clocks.md) — status: planned
3. [Causality: What Happened Because of What](./lessons/03-causality-what-happened-because-of-what.md) — status: planned
4. [Total versus Partial Order](./lessons/04-total-versus-partial-order.md) — status: planned

## Practical Activities

Learners reconstruct a chat conversation from three machines' logs with wrong clocks and fix it with a logical clock.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you explain skew, drift and NTP's limits in plain language?
- Can you, in your own words and without notes, count events instead of seconds and order without wall-clock time?
- Can you, in your own words and without notes, explain happened-before and why it matters for correctness?
- Can you, in your own words and without notes, explain which orderings a system can honestly promise?

## Key Takeaways

- clock skew — taught, practised and checked in this chapter.
- logical clocks — taught, practised and checked in this chapter.
- causality — taught, practised and checked in this chapter.
- ordering guarantees — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
