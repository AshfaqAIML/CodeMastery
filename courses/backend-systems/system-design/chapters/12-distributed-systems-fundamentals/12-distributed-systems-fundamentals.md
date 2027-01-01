---
chapter_id: SYSTEM-DESIGN-CH12
chapter_number: 12
title: "Distributed Systems Fundamentals"
course_id: SYSTEM-DESIGN
status: planned
published: false
difficulty: "Intermediate"
estimated_minutes: 270
order: 12
---

# Chapter 12 — Distributed Systems Fundamentals

## Chapter Overview

Introduce independent node failure, network uncertainty, time, ordering, replication and coordination.

## Why This Chapter Matters

Distributed components lack perfect shared memory/clock; designers must reason about uncertainty.

## Course Connection and Prerequisites

Builds on Chapter 11. Any specialist term needed from earlier material is identified and briefly recapped in its lesson.

## Learning Objectives

- Explain partial failure.
- Distinguish timeout, delay and partition.
- Describe causality, leader and quorum.
- Explain CAP accurately.

## Lesson Index and Concept Coverage

### Lesson 1 — Nodes, Networks and Partial Failure

Explain why multi-node systems can be partly healthy and why remote calls differ from local ones.

**Concepts:** independent nodes and links; latency/loss/partition; failure detection; retry ambiguity.

**Worked example:** Payment request times out after processor accepted the charge.

**Practical activity:** Draw three-node system and annotate outcomes when one link fails.

**Misconceptions to address:** Treat timeout as cancellation.; Assume remote state instantly visible.

### Lesson 2 — Replication, Availability and Consistency Models

Explain replicated state and guarantees users observe when reads reach different nodes.

**Concepts:** replica and replication lag; read-your-writes/monotonic reads; strong versus eventual consistency; availability when degraded.

**Worked example:** Compare consistency needs of a social feed and account balance.

**Practical activity:** Create consistency table for four product features.

**Misconceptions to address:** Treat eventual as no consistency.; Ignore session guarantees.

### Lesson 3 — Time, Ordering, Causality and Leader Coordination

Explain clock disagreement and how systems reason about order, leadership and agreement.

**Concepts:** clock skew and monotonic time; happens-before/logical clocks; leader election and leases; quorum purpose.

**Worked example:** Order events across two data centres without trusting wall clocks.

**Practical activity:** Annotate events as causal, concurrent or unknown.

**Misconceptions to address:** Sort only by timestamps.; Treat consensus as replication.

### Lesson 4 — Network Partitions, CAP and Quorum Reasoning

Connect partition trade-offs to decisions for replicated data.

**Concepts:** partition condition; consistency and availability; read/write quorum overlap; degraded mode and recovery.

**Worked example:** Choose partition behavior for shopping cart and account balance.

**Practical activity:** Write partition decision record for regional profile service.

**Misconceptions to address:** Treat CAP as permanent choice of two.; Assume quorum solves every conflict.

## Practical Project

Annotate replicated service across three nodes during delay, partition, loss and recovery.

## Chapter Assessment

Learners must demonstrate conceptual accuracy, explain the relevant request/data/control flow, make assumptions visible, identify failure paths and justify their practical artefact.

## Topic-Specific Visual Asset Index

| Topic | Lesson | SVG Filename | Visual Purpose |
|---|---|---|---|
| Nodes, Networks and Partial Failure | 1 | [01-nodes-networks-and-partial-failure.svg](./assets/svg/01-nodes-networks-and-partial-failure.svg) | A broken network path isolates some running nodes while others remain available. |
| Replication, Availability and Consistency Models | 2 | [02-replication-availability-and-consistency-models.svg](./assets/svg/02-replication-availability-and-consistency-models.svg) | Comparison of consistency guarantees and user-visible behavior. |
| Time, Ordering, Causality and Leader Coordination | 3 | [03-time-ordering-causality-and-leader-coordination.svg](./assets/svg/03-time-ordering-causality-and-leader-coordination.svg) | Distributed timeline distinguishing local order, causality and concurrent events. |
| Network Partitions, CAP and Quorum Reasoning | 4 | [04-network-partitions-cap-and-quorum-reasoning.svg](./assets/svg/04-network-partitions-cap-and-quorum-reasoning.svg) | Decision matrix showing rejection or potentially stale reads during a network split. |

## Chapter Completion Requirements

- All four learner-facing lesson manuscripts are complete and reviewed.
- Every lesson includes detailed concepts, worked examples, activities, misconceptions, knowledge checks and answer guidance.
- Every SVG is original, relevant, accessible, responsive and referenced from the correct lesson.
- All relative links, IDs and examples pass validation.
- The chapter assessment demonstrates the stated learning objectives.
- Keep status `planned` until all work is complete; use `published` only after website verification.
