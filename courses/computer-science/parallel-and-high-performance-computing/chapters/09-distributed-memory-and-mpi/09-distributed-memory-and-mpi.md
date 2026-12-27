---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH09
chapter_number: 9
title: "Distributed Memory and MPI"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Distributed Memory and MPI

## Chapter Overview

Cross the border from one computer to many: message passing, collective operations and the program shapes that survive clusters.

## Why This Chapter Matters

This chapter builds directly on Measuring Performance (Chapter 8). Cross the border from one computer to many: message passing, collective operations and the program shapes that survive clusters. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Contrast distributed memory with shared memory and explain why networks change everything.
- Exchange messages between ranks and manage matching tags and order.
- Broadcast, scatter and gather data across ranks with collectives.
- Structure an SPMD program so ranks stay balanced and communication stays small.

## Prerequisites

Chapter 8 (Measuring Performance). Each lesson below states its own starting point.

## Chapter Concepts

1. message passing
2. send and receive
3. collectives
4. SPMD design

## Lessons

1. [Many Computers, One Problem](./lessons/01-many-computers-one-problem.md) — status: planned
2. [MPI: Send and Receive](./lessons/02-mpi-send-and-receive.md) — status: planned
3. [Collective Operations](./lessons/03-collective-operations.md) — status: planned
4. [Designing MPI Programs](./lessons/04-designing-mpi-programs.md) — status: planned

## Practical Activities

Learners write and run two small MPI programs: a ping-pong exchange and a distributed sum.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, contrast distributed memory with shared memory and explain why networks change everything?
- Can you, in your own words and without notes, exchange messages between ranks and manage matching tags and order?
- Can you, in your own words and without notes, broadcast, scatter and gather data across ranks with collectives?
- Can you, in your own words and without notes, structure an SPMD program so ranks stay balanced and communication stays small?

## Key Takeaways

- message passing — taught, practised and checked in this chapter.
- send and receive — taught, practised and checked in this chapter.
- collectives — taught, practised and checked in this chapter.
- SPMD design — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
