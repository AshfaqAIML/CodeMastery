---
chapter_id: COMPUTER-ARCHITECTURE-CH06
chapter_number: 6
title: "Pipelining"
course_id: COMPUTER-ARCHITECTURE
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Pipelining

## Chapter Overview

Explain the trick that made processors fast: assembly-line execution — and the hazards that try to stall it.

## Why This Chapter Matters

This chapter builds directly on Instruction Set Architectures (Chapter 5). Explain the trick that made processors fast: assembly-line execution — and the hazards that try to stall it. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain pipelining with a factory analogy and count the speed-up on a five-stage pipe.
- Classify data, control and structural hazards and explain how each is mitigated.
- Explain why processors guess branch outcomes and what a misprediction costs.
- Explain how modern CPUs run several instructions at once while preserving semantics.

## Prerequisites

Chapter 5 (Instruction Set Architectures). Each lesson below states its own starting point.

## Chapter Concepts

1. pipelining
2. hazards
3. branch prediction
4. superscalar execution

## Lessons

1. [Assembly Lines for Instructions](./lessons/01-assembly-lines-for-instructions.md) — status: planned
2. [Pipeline Hazards](./lessons/02-pipeline-hazards.md) — status: planned
3. [Branch Prediction](./lessons/03-branch-prediction.md) — status: planned
4. [Superscalar and Out-of-Order Execution](./lessons/04-superscalar-and-out-of-order-execution.md) — status: planned

## Practical Activities

Learners draw pipeline diagrams for straight-line and branching code and count cycles saved versus stalled.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain pipelining with a factory analogy and count the speed-up on a five-stage pipe?
- Can you, in your own words and without notes, classify data, control and structural hazards and explain how each is mitigated?
- Can you, in your own words and without notes, explain why processors guess branch outcomes and what a misprediction costs?
- Can you, in your own words and without notes, explain how modern CPUs run several instructions at once while preserving semantics?

## Key Takeaways

- pipelining — taught, practised and checked in this chapter.
- hazards — taught, practised and checked in this chapter.
- branch prediction — taught, practised and checked in this chapter.
- superscalar execution — taught, practised and checked in this chapter.

## Further Reading

- Computer Organization and Design (Patterson and Hennessy) — the standard beginner-to-intermediate text.
- Computer Systems: A Programmer's Perspective (Bryant and O'Hallaron) — for the memory and performance chapters.
- ARM and x86 developer documentation portals (developer.arm.com, intel.com) for ISA reference material.
- The Computer Science Foundations and Operating Systems courses in this repository for adjacent material.
