---
chapter_id: DISTRIBUTED-SYSTEMS-CH09
chapter_number: 9
title: "Distributed Transactions"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Distributed Transactions

## Chapter Overview

Handle multi-step work across boundaries: two-phase commit, sagas and the design decision to avoid distributing at all.

## Why This Chapter Matters

This chapter builds directly on Fault Tolerance in Practice (Chapter 8). Handle multi-step work across boundaries: two-phase commit, sagas and the design decision to avoid distributing at all. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain atomic commit and the blocking failure it can cause.
- Design multi-step business flows that recover by undoing.
- Build correct-enough flows from messages and idempotence.
- Apply the strongest pattern: keep it in one transactional place.

## Prerequisites

Chapter 8 (Fault Tolerance in Practice). Each lesson below states its own starting point.

## Chapter Concepts

1. two-phase commit
2. sagas and compensation
3. eventual transactions
4. avoiding distribution

## Lessons

1. [Two-Phase Commit and Its Costs](./lessons/01-two-phase-commit-and-its-costs.md) — status: planned
2. [Sagas: Sequences with Compensation](./lessons/02-sagas-sequences-with-compensation.md) — status: planned
3. [Eventual, Application-Level Transactions](./lessons/03-eventual-application-level-transactions.md) — status: planned
4. [When Not to Distribute](./lessons/04-when-not-to-distribute.md) — status: planned

## Practical Activities

Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain atomic commit and the blocking failure it can cause?
- Can you, in your own words and without notes, design multi-step business flows that recover by undoing?
- Can you, in your own words and without notes, build correct-enough flows from messages and idempotence?
- Can you, in your own words and without notes, apply the strongest pattern: keep it in one transactional place?

## Key Takeaways

- two-phase commit — taught, practised and checked in this chapter.
- sagas and compensation — taught, practised and checked in this chapter.
- eventual transactions — taught, practised and checked in this chapter.
- avoiding distribution — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
