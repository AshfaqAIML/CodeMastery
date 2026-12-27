---
chapter_id: DISTRIBUTED-SYSTEMS-CH08
chapter_number: 8
title: "Fault Tolerance in Practice"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Fault Tolerance in Practice

## Chapter Overview

Design for the failures that matter: failure detection, quorums, gossip and a brief map of the Byzantine frontier.

## Why This Chapter Matters

This chapter builds directly on Consistency Models (Chapter 7). Design for the failures that matter: failure detection, quorums, gossip and a brief map of the Byzantine frontier. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain heartbeats, timeouts and the suspicion problem.
- Explain reading and writing through majorities with overlap.
- Explain how large clusters track who is alive.
- Explain lying nodes and why most systems ignore the problem.

## Prerequisites

Chapter 7 (Consistency Models). Each lesson below states its own starting point.

## Chapter Concepts

1. failure detection
2. quorums
3. gossip
4. Byzantine failures, briefly

## Lessons

1. [Detecting Failure Is Harder Than It Looks](./lessons/01-detecting-failure-is-harder-than-it-looks.md) — status: planned
2. [Quorums: Majority Rules](./lessons/02-quorums-majority-rules.md) — status: planned
3. [Gossip and Membership](./lessons/03-gossip-and-membership.md) — status: planned
4. [Byzantine Failures, Briefly](./lessons/04-byzantine-failures-briefly.md) — status: planned

## Practical Activities

Learners run a quorum write-read exercise with three of five nodes down and observe what still works.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain heartbeats, timeouts and the suspicion problem?
- Can you, in your own words and without notes, explain reading and writing through majorities with overlap?
- Can you, in your own words and without notes, explain how large clusters track who is alive?
- Can you, in your own words and without notes, explain lying nodes and why most systems ignore the problem?

## Key Takeaways

- failure detection — taught, practised and checked in this chapter.
- quorums — taught, practised and checked in this chapter.
- gossip — taught, practised and checked in this chapter.
- Byzantine failures, briefly — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
