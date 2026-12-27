# Distributed Systems — Chapter Outline

> Course ID `DISTRIBUTED-SYSTEMS` · domain `backend-systems` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master distributed systems: consistency, availability, partition tolerance, replication, consensus, and the patterns behind databases, queues, and cloud platforms. Computers working together across a network. The course is designed as a complete beginner-to-competency journey: What Distributed Systems Are → Communication between Machines → Time and Order → Coordination and Consensus → Replication → Partitioning Data → Consistency Models → Fault Tolerance in Practice → Distributed Transactions → Building Blocks You Will Meet → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain why distributed systems exist and what they trade for scale: the fallacies and the coordination problem.
- Apply the core mechanisms: messaging with retries and idempotence, logical clocks, replication and partitioning.
- Compare consistency models and consensus approaches and choose them deliberately for a workload.
- Design a small distributed application and reason about its failure modes before they happen.

## Complete Chapter Index

### Chapter 1 — What Distributed Systems Are

- **Directory:** `chapters/01-what-distributed-systems-are`
- **Purpose:** Define the field by its problem — coordinating computers that fail independently — and name the famous fallacies early.
- **Learning objectives:**
  - Explain what a distributed system is and why the field exists.
  - Explain scale, latency and fault tolerance as the honest reasons.
  - Explain the network-is-reliable family of assumptions and their consequences.
  - Explain what happens when one part works while another silently does not.
- **Concepts:** why distribute; the fallacies; partial failure.
- **Lessons:**
  - 1. Introduction to Distributed Systems *(published)*
  - 2. Why Distribute at All *(planned)*
  - 3. The Eight Fallacies, Famously *(planned)*
  - 4. Partial Failure: The Defining Problem *(planned)*
- **Practical work:** Learners attempt a two-person task over a flaky 'network' (notes passed with deliberate delays) and catalogue every failure.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what a distributed system is and why the field exists?

### Chapter 2 — Communication between Machines

- **Directory:** `chapters/02-communication-between-machines`
- **Purpose:** Master the unit of all distributed thought: the message — with its timeouts, retries and idempotence discipline.
- **Learning objectives:**
  - Model everything as messages between nodes.
  - Use the core patterns and know their failure shapes.
  - Decide how long to wait and what to do when the answer never comes.
  - Design operations that are safe to receive twice.
- **Concepts:** messages; request-reply patterns; timeouts and retries; idempotence.
- **Lessons:**
  - 1. The Message as the Unit of Thought *(planned)*
  - 2. Request-Reply and Its Variants *(planned)*
  - 3. Timeouts and Retries *(planned)*
  - 4. Idempotence: Surviving Duplicates *(planned)*
- **Practical work:** Learners build a two-process message exchange, then kill the responder mid-flight and handle it correctly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Distributed Systems Are)
- **Expected competencies:** Can you, in your own words and without notes, model everything as messages between nodes?

### Chapter 3 — Time and Order

- **Directory:** `chapters/03-time-and-order`
- **Purpose:** Tame the clock problem: why physical clocks disagree, what logical clocks do about it and why ordering matters at all.
- **Learning objectives:**
  - Explain skew, drift and NTP's limits in plain language.
  - Count events instead of seconds and order without wall-clock time.
  - Explain happened-before and why it matters for correctness.
  - Explain which orderings a system can honestly promise.
- **Concepts:** clock skew; logical clocks; causality; ordering guarantees.
- **Lessons:**
  - 1. Why Machine Clocks Cannot Be Trusted *(planned)*
  - 2. Logical Clocks *(planned)*
  - 3. Causality: What Happened Because of What *(planned)*
  - 4. Total versus Partial Order *(planned)*
- **Practical work:** Learners reconstruct a chat conversation from three machines' logs with wrong clocks and fix it with a logical clock.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Communication between Machines)
- **Expected competencies:** Can you explain skew, drift and NTP's limits in plain language?

### Chapter 4 — Coordination and Consensus

- **Directory:** `chapters/04-coordination-and-consensus`
- **Purpose:** Solve the hardest problem in the field — agreeing despite failures — with the leader idea and Raft's approach.
- **Learning objectives:**
  - Explain why perfect agreement over an unreliable channel is impossible.
  - Explain electing a coordinator and surviving its loss.
  - Explain what majority agreement achieves and what it costs.
  - Walk Raft's terms and log replication at a conceptual level.
- **Concepts:** the coordination problem; leaders and elections; consensus intuitively; Raft's idea.
- **Lessons:**
  - 1. The Two Generals Problem *(planned)*
  - 2. Leaders and Elections *(planned)*
  - 3. Consensus, Intuitively *(planned)*
  - 4. Raft's Idea, Gently *(planned)*
- **Practical work:** Learners run a five-person leader election with scripted node crashes and log the round's outcomes.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Time and Order)
- **Expected competencies:** Can you, in your own words and without notes, explain why perfect agreement over an unreliable channel is impossible?

### Chapter 5 — Replication

- **Directory:** `chapters/05-replication`
- **Purpose:** Copy data for safety and speed: leader-based replication, the multi-leader and leaderless families, and read consistency.
- **Learning objectives:**
  - Explain availability, latency and read scaling as replication's payoffs.
  - Explain a single writer with followers and its failure handling.
  - Compare the alternatives and their write-conflict costs.
  - Explain read-your-writes and monotonic reads in plain language.
- **Concepts:** why replicate; leader-based replication; multi-leader and leaderless; read consistency.
- **Lessons:**
  - 1. Why Replicate *(planned)*
  - 2. Leader-Based Replication *(planned)*
  - 3. Multi-Leader and Leaderless *(planned)*
  - 4. Reading from Replicas Consistently *(planned)*
- **Practical work:** Learners simulate replication lag between a primary and two replicas and observe stale reads, then fix the policy.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Coordination and Consensus)
- **Expected competencies:** Can you, in your own words and without notes, explain availability, latency and read scaling as replication's payoffs?

### Chapter 6 — Partitioning Data

- **Directory:** `chapters/06-partitioning-data`
- **Purpose:** Split data across machines on purpose: range and hash strategies, rebalancing and the hotspot problem.
- **Learning objectives:**
  - Explain scaling writes and storage beyond one machine.
  - Compare the strategies and their access-pattern strengths.
  - Move partitions between nodes while serving traffic.
  - Diagnose one key receiving all traffic and spread it honestly.
- **Concepts:** partitioning strategies; rebalancing; hotspots and skew.
- **Lessons:**
  - 1. Why Partition *(planned)*
  - 2. Range and Hash Partitioning *(planned)*
  - 3. Rebalancing without Downtime *(planned)*
  - 4. Hotspots and Skew *(planned)*
- **Practical work:** Learners place a million fake keys with both strategies, then add a node and plan the rebalance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Replication)
- **Expected competencies:** Can you, in your own words and without notes, explain scaling writes and storage beyond one machine?

### Chapter 7 — Consistency Models

- **Directory:** `chapters/07-consistency-models`
- **Purpose:** Name what clients can actually observe: from linearizability to eventual consistency, chosen per feature not per fashion.
- **Learning objectives:**
  - Order the models from strongest to loosest with examples.
  - Explain the strongest model's feel and its coordination price.
  - Explain what converges, what it costs and where it is wrong.
  - Mix models inside one system, chosen by what each operation means.
- **Concepts:** consistency spectrum; linearizability, gently; eventual consistency; client-visible guarantees.
- **Lessons:**
  - 1. The Consistency Spectrum *(planned)*
  - 2. Linearizability, Gently *(planned)*
  - 3. Eventual Consistency, Honestly *(planned)*
  - 4. Choosing Per Feature *(planned)*
- **Practical work:** Learners classify six real product features by the consistency each honestly needs and defend the classification.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Partitioning Data)
- **Expected competencies:** Can you, in your own words and without notes, order the models from strongest to loosest with examples?

### Chapter 8 — Fault Tolerance in Practice

- **Directory:** `chapters/08-fault-tolerance-in-practice`
- **Purpose:** Design for the failures that matter: failure detection, quorums, gossip and a brief map of the Byzantine frontier.
- **Learning objectives:**
  - Explain heartbeats, timeouts and the suspicion problem.
  - Explain reading and writing through majorities with overlap.
  - Explain how large clusters track who is alive.
  - Explain lying nodes and why most systems ignore the problem.
- **Concepts:** failure detection; quorums; gossip; Byzantine failures, briefly.
- **Lessons:**
  - 1. Detecting Failure Is Harder Than It Looks *(planned)*
  - 2. Quorums: Majority Rules *(planned)*
  - 3. Gossip and Membership *(planned)*
  - 4. Byzantine Failures, Briefly *(planned)*
- **Practical work:** Learners run a quorum write-read exercise with three of five nodes down and observe what still works.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Consistency Models)
- **Expected competencies:** Can you, in your own words and without notes, explain heartbeats, timeouts and the suspicion problem?

### Chapter 9 — Distributed Transactions

- **Directory:** `chapters/09-distributed-transactions`
- **Purpose:** Handle multi-step work across boundaries: two-phase commit, sagas and the design decision to avoid distributing at all.
- **Learning objectives:**
  - Explain atomic commit and the blocking failure it can cause.
  - Design multi-step business flows that recover by undoing.
  - Build correct-enough flows from messages and idempotence.
  - Apply the strongest pattern: keep it in one transactional place.
- **Concepts:** two-phase commit; sagas and compensation; eventual transactions; avoiding distribution.
- **Lessons:**
  - 1. Two-Phase Commit and Its Costs *(planned)*
  - 2. Sagas: Sequences with Compensation *(planned)*
  - 3. Eventual, Application-Level Transactions *(planned)*
  - 4. When Not to Distribute *(planned)*
- **Practical work:** Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Fault Tolerance in Practice)
- **Expected competencies:** Can you, in your own words and without notes, explain atomic commit and the blocking failure it can cause?

### Chapter 10 — Building Blocks You Will Meet

- **Directory:** `chapters/10-building-blocks-you-will-meet`
- **Purpose:** Meet the real-world manifestations of the course's ideas: brokers, distributed stores, coordination services and stream platforms.
- **Learning objectives:**
  - Explain broker guarantees and delivery semantics.
  - Explain how the famous KV systems use replication and partitioning.
  - Explain what systems like the classic coordination services actually provide.
  - Explain the log abstraction behind stream platforms.
- **Concepts:** message brokers; distributed key-value stores; coordination services; stream platforms.
- **Lessons:**
  - 1. Message Brokers *(planned)*
  - 2. Distributed Key-Value Stores *(planned)*
  - 3. Coordination Services *(planned)*
  - 4. Stream Platforms *(planned)*
- **Practical work:** Learners map four popular real systems onto the course's concepts and present the mapping.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Distributed Transactions)
- **Expected competencies:** Can you, in your own words and without notes, explain broker guarantees and delivery semantics?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Design and simulate a small distributed key-value store with replication and partitioning, then break it on purpose.
- **Learning objectives:**
  - Specify partitioning, replication and client guarantees on paper.
  - Implement the design and script the failures it must survive.
  - Write the design document with every decision and its trade-offs.
- **Concepts:** system design; simulation; failure testing.
- **Lessons:**
  - 1. Design the Store *(planned)*
  - 2. Simulate and Break It *(planned)*
  - 3. The Design Document *(planned)*
- **Practical work:** Learners implement a simulated multi-node store and run a scripted failure gauntlet with a written post-mortem.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Building Blocks You Will Meet)
- **Expected competencies:** Can you, in your own words and without notes, specify partitioning, replication and client guarantees on paper?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to the Big Data, System Design or MLOps material that builds on this course.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue to Big Data, System Design or platform work with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Distributed Systems Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and defend their capstone's design document.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Distributed Systems Are
  ↓ 2. Communication between Machines
  ↓ 3. Time and Order
  ↓ 4. Coordination and Consensus
  ↓ 5. Replication
  ↓ 6. Partitioning Data
  ↓ 7. Consistency Models
  ↓ 8. Fault Tolerance in Practice
  ↓ 9. Distributed Transactions
  ↓ 10. Building Blocks You Will Meet
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners attempt a two-person task over a flaky 'network' (notes passed with deliberate delays) and catalogue every failure.
- Chapter 2: Learners build a two-process message exchange, then kill the responder mid-flight and handle it correctly.
- Chapter 3: Learners reconstruct a chat conversation from three machines' logs with wrong clocks and fix it with a logical clock.
- Chapter 4: Learners run a five-person leader election with scripted node crashes and log the round's outcomes.
- Chapter 5: Learners simulate replication lag between a primary and two replicas and observe stale reads, then fix the policy.
- Chapter 6: Learners place a million fake keys with both strategies, then add a node and plan the rebalance.
- Chapter 7: Learners classify six real product features by the consistency each honestly needs and defend the classification.
- Chapter 8: Learners run a quorum write-read exercise with three of five nodes down and observe what still works.
- Chapter 9: Learners implement a saga for a two-service order flow and watch the compensation path fire on a scripted failure.
- Chapter 10: Learners map four popular real systems onto the course's concepts and present the mapping.
- Chapter 11: Learners implement a simulated multi-node store and run a scripted failure gauntlet with a written post-mortem.
- Chapter 12: Learners complete the consolidated assessment and defend their capstone's design document.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Distributed Systems terminology (for example: why distribute, the fallacies, partial failure, messages, request-reply patterns, timeouts and retries, idempotence, clock skew) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches distributed-systems concepts with small runnable examples. Interview-style system design belongs to the System Design course; big-data processing platforms belong to the Big Data course; this course owns the underlying theory and mechanisms.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
