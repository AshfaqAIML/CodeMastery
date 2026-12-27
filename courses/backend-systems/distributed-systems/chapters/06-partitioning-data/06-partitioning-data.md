---
chapter_id: DISTRIBUTED-SYSTEMS-CH06
chapter_number: 6
title: "Partitioning Data"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Partitioning Data

## Chapter Overview

Split data across machines on purpose: range and hash strategies, rebalancing and the hotspot problem.

## Why This Chapter Matters

This chapter builds directly on Replication (Chapter 5). Split data across machines on purpose: range and hash strategies, rebalancing and the hotspot problem. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain scaling writes and storage beyond one machine.
- Compare the strategies and their access-pattern strengths.
- Move partitions between nodes while serving traffic.
- Diagnose one key receiving all traffic and spread it honestly.

## Prerequisites

Chapter 5 (Replication). Each lesson below states its own starting point.

## Chapter Concepts

1. partitioning strategies
2. rebalancing
3. hotspots and skew

## Lessons

1. [Why Partition](./lessons/01-why-partition.md) — status: planned
2. [Range and Hash Partitioning](./lessons/02-range-and-hash-partitioning.md) — status: planned
3. [Rebalancing without Downtime](./lessons/03-rebalancing-without-downtime.md) — status: planned
4. [Hotspots and Skew](./lessons/04-hotspots-and-skew.md) — status: planned

## Practical Activities

Learners place a million fake keys with both strategies, then add a node and plan the rebalance.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain scaling writes and storage beyond one machine?
- Can you, in your own words and without notes, compare the strategies and their access-pattern strengths?
- Can you, in your own words and without notes, move partitions between nodes while serving traffic?
- Can you, in your own words and without notes, diagnose one key receiving all traffic and spread it honestly?

## Key Takeaways

- partitioning strategies — taught, practised and checked in this chapter.
- rebalancing — taught, practised and checked in this chapter.
- hotspots and skew — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
