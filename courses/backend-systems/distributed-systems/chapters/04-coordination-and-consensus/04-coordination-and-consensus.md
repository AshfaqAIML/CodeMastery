---
chapter_id: DISTRIBUTED-SYSTEMS-CH04
chapter_number: 4
title: "Coordination and Consensus"
course_id: DISTRIBUTED-SYSTEMS
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Coordination and Consensus

## Chapter Overview

Solve the hardest problem in the field — agreeing despite failures — with the leader idea and Raft's approach.

## Why This Chapter Matters

This chapter builds directly on Time and Order (Chapter 3). Solve the hardest problem in the field — agreeing despite failures — with the leader idea and Raft's approach. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain why perfect agreement over an unreliable channel is impossible.
- Explain electing a coordinator and surviving its loss.
- Explain what majority agreement achieves and what it costs.
- Walk Raft's terms and log replication at a conceptual level.

## Prerequisites

Chapter 3 (Time and Order). Each lesson below states its own starting point.

## Chapter Concepts

1. the coordination problem
2. leaders and elections
3. consensus intuitively
4. Raft's idea

## Lessons

1. [The Two Generals Problem](./lessons/01-the-two-generals-problem.md) — status: planned
2. [Leaders and Elections](./lessons/02-leaders-and-elections.md) — status: planned
3. [Consensus, Intuitively](./lessons/03-consensus-intuitively.md) — status: planned
4. [Raft's Idea, Gently](./lessons/04-rafts-idea-gently.md) — status: planned

## Practical Activities

Learners run a five-person leader election with scripted node crashes and log the round's outcomes.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain why perfect agreement over an unreliable channel is impossible?
- Can you, in your own words and without notes, explain electing a coordinator and surviving its loss?
- Can you, in your own words and without notes, explain what majority agreement achieves and what it costs?
- Can you, in your own words and without notes, walk Raft's terms and log replication at a conceptual level?

## Key Takeaways

- the coordination problem — taught, practised and checked in this chapter.
- leaders and elections — taught, practised and checked in this chapter.
- consensus intuitively — taught, practised and checked in this chapter.
- Raft's idea — taught, practised and checked in this chapter.

## Further Reading

- Designing Data-Intensive Applications, by Martin Kleppmann — the modern practitioner's text.
- Martin Kleppmann's 'Please Stop Calling Databases CP or AP' essay and related talks — for consistency clarity.
- The Raft paper's published visualisations (raft.github.io) — the gentlest strong-consensus introduction.
- The Distributed Systems lecture notes by Lindsey Kuper (where publicly available) for academic depth.
