---
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH11
chapter_number: 11
title: "HPC in Practice"
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: planned
difficulty: "intermediate"
order: 11
---

# Chapter 11 — HPC in Practice

## Chapter Overview

See how real high-performance work runs: clusters, queues, schedulers, storage and reproducible reporting.

## Why This Chapter Matters

This chapter builds directly on GPU Computing (Chapter 10). See how real high-performance work runs: clusters, queues, schedulers, storage and reproducible reporting. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how shared supercomputers allocate work fairly.
- Tour simulation, weather and molecular workloads and their parallel shapes.
- Explain why writing results can become the bottleneck.
- Report performance honestly with the run conditions attached.

## Prerequisites

Chapter 10 (GPU Computing). Each lesson below states its own starting point.

## Chapter Concepts

1. clusters and schedulers
2. scientific workloads
3. I/O at scale
4. reproducibility

## Lessons

1. [Clusters, Queues and Schedulers](./lessons/01-clusters-queues-and-schedulers.md) — status: planned
2. [Typical Scientific Workloads](./lessons/02-typical-scientific-workloads.md) — status: planned
3. [Storage and I/O at Scale](./lessons/03-storage-and-i-o-at-scale.md) — status: planned
4. [Reproducible Results and Reporting](./lessons/04-reproducible-results-and-reporting.md) — status: planned

## Practical Activities

Learners write a job script for a made-up scheduler, estimate a run's core-hours and produce a results report.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how shared supercomputers allocate work fairly?
- Can you, in your own words and without notes, tour simulation, weather and molecular workloads and their parallel shapes?
- Can you, in your own words and without notes, explain why writing results can become the bottleneck?
- Can you, in your own words and without notes, report performance honestly with the run conditions attached?

## Key Takeaways

- clusters and schedulers — taught, practised and checked in this chapter.
- scientific workloads — taught, practised and checked in this chapter.
- I/O at scale — taught, practised and checked in this chapter.
- reproducibility — taught, practised and checked in this chapter.

## Further Reading

- The Art of Multiprocessor Programming (Herlihy and Shavit) — the concurrency theory companion.
- The Little Book of Semaphores (greenteapress.com) — free, practical concurrency exercises.
- Blaise Barney's Lawrence Livermore HPC tutorials (hpc.llnl.gov) — the classic free MPI and HPC introductions.
- CUDA C++ Programming Guide (docs.nvidia.com) — for the GPU chapter's conceptual grounding.
