---
chapter_id: DISTRIBUTED-SYSTEMS-CH05
chapter_number: 5
title: "Replication"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Replication

## Chapter Overview

Copy data for safety and speed: leader-based replication, the multi-leader and leaderless families, and read consistency.

## Why This Chapter Matters

This chapter builds directly on Coordination and Consensus (Chapter 4). Copy data for safety and speed: leader-based replication, the multi-leader and leaderless families, and read consistency. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain availability, latency and read scaling as replication's payoffs.
- Explain a single writer with followers and its failure handling.
- Compare the alternatives and their write-conflict costs.
- Explain read-your-writes and monotonic reads in plain language.

## Prerequisites

Chapter 4 (Coordination and Consensus). Each lesson below states its own starting point.

## Chapter Concepts

1. why replicate
2. leader-based replication
3. multi-leader and leaderless
4. read consistency

## Lessons

1. [Why Replicate](./lessons/01-why-replicate.md) — status: planned
2. [Leader-Based Replication](./lessons/02-leader-based-replication.md) — status: planned
3. [Multi-Leader and Leaderless](./lessons/03-multi-leader-and-leaderless.md) — status: planned
4. [Reading from Replicas Consistently](./lessons/04-reading-from-replicas-consistently.md) — status: planned

## Practical Activities

Learners simulate replication lag between a primary and two replicas and observe stale reads, then fix the policy.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain availability, latency and read scaling as replication's payoffs?
- Can you, in your own words and without notes, explain a single writer with followers and its failure handling?
- Can you, in your own words and without notes, compare the alternatives and their write-conflict costs?
- Can you explain read-your-writes and monotonic reads in plain language?

## Key Takeaways

- why replicate — taught, practised and checked in this chapter.
- leader-based replication — taught, practised and checked in this chapter.
- multi-leader and leaderless — taught, practised and checked in this chapter.
- read consistency — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
