---
chapter_id: DISTRIBUTED-SYSTEMS-CH07
chapter_number: 7
title: "Consistency Models"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Consistency Models

## Chapter Overview

Name what clients can actually observe: from linearizability to eventual consistency, chosen per feature not per fashion.

## Why This Chapter Matters

This chapter builds directly on Partitioning Data (Chapter 6). Name what clients can actually observe: from linearizability to eventual consistency, chosen per feature not per fashion. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Order the models from strongest to loosest with examples.
- Explain the strongest model's feel and its coordination price.
- Explain what converges, what it costs and where it is wrong.
- Mix models inside one system, chosen by what each operation means.

## Prerequisites

Chapter 6 (Partitioning Data). Each lesson below states its own starting point.

## Chapter Concepts

1. consistency spectrum
2. linearizability, gently
3. eventual consistency
4. client-visible guarantees

## Lessons

1. [The Consistency Spectrum](./lessons/01-the-consistency-spectrum.md) — status: planned
2. [Linearizability, Gently](./lessons/02-linearizability-gently.md) — status: planned
3. [Eventual Consistency, Honestly](./lessons/03-eventual-consistency-honestly.md) — status: planned
4. [Choosing Per Feature](./lessons/04-choosing-per-feature.md) — status: planned

## Practical Activities

Learners classify six real product features by the consistency each honestly needs and defend the classification.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, order the models from strongest to loosest with examples?
- Can you, in your own words and without notes, explain the strongest model's feel and its coordination price?
- Can you, in your own words and without notes, explain what converges, what it costs and where it is wrong?
- Can you, in your own words and without notes, mix models inside one system, chosen by what each operation means?

## Key Takeaways

- consistency spectrum — taught, practised and checked in this chapter.
- linearizability, gently — taught, practised and checked in this chapter.
- eventual consistency — taught, practised and checked in this chapter.
- client-visible guarantees — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
