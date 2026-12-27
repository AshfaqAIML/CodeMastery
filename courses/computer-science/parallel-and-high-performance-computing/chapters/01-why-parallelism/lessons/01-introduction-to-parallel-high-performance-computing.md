---
lesson_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH01-L01
title: "Introduction to Parallel & High-Performance Computing"
chapter_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING-CH01
course_id: PARALLEL-AND-HIGH-PERFORMANCE-COMPUTING
status: published
published: true
difficulty: "beginner"
estimated_minutes: 15
order: 1
tags: "hpc,parallel,gpu,performance,beginner,introduction"
original_slug: "introduction-to-parallel-and-high-performance-computing"
---

**Summary.** What HPC is, the parallelism paradigms, and why it powers modern AI.
**Prerequisites.** Comfort with a systems language (C/C++ or Rust).; Basic understanding of computer architecture.

---

# Introduction to Parallel & High-Performance Computing

## What Is Parallel & High-Performance Computing?

Parallel & High-Performance Computing (HPC) is the discipline of using many compute resources — multiple CPU cores, SIMD units, GPUs, or whole clusters — to solve problems faster than a single machine could. It is what makes weather forecasts, drug discovery, scientific simulations, and modern AI training possible.

Parallelism comes in several flavors: task parallelism (different operations at once), data parallelism (same operation on different data), pipeline parallelism (stages of a computation overlapped), and model parallelism (splitting one model across devices). Each comes with challenges around coordination, memory, and communication.

## Why It Matters

Single-core performance plateaued years ago; future speed-ups come from parallelism. AI training in particular is now bounded by how well you can parallelize across thousands of GPUs. HPC skills transfer directly to ML engineering, scientific computing, and performance engineering.

## What You Will Learn

- Parallelism paradigms: threads, SIMD, GPU, distributed.
- Concurrency primitives and the cost of coordination.
- Memory hierarchies and how to use them.
- GPU programming fundamentals (CUDA concepts).
- Performance measurement and profiling.

## Key Takeaways

- HPC uses many resources to solve problems faster.
- Data parallelism and task parallelism are the two main flavors.
- Memory hierarchy and communication dominate performance.
- GPU programming powers modern AI training.

## Next Steps

In the next tutorial, you will parallelize a numerical workload across CPU cores, then port a small kernel to the GPU and compare performance.

---

### Recorded Learning Objectives

- Define parallel and high-performance computing.
- Distinguish task, data, pipeline, and model parallelism.
- Describe the memory hierarchy and its impact on performance.
- Identify GPU programming as central to modern ML.
- Recognise the role of profiling in HPC work.

### Recorded Key Takeaways

- HPC uses many resources to solve problems faster.
- Data parallelism and task parallelism are the two main flavors.
- Memory hierarchy and communication dominate performance.
- GPU programming powers modern AI training.

### Recorded Self-Assessment

- I can define HPC.
- I can distinguish task parallelism from data parallelism.
- I can describe why the memory hierarchy matters for performance.
- I can explain why GPUs are used for ML training.

> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
