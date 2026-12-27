---
chapter_id: COMPUTER-ARCHITECTURE-CH07
chapter_number: 7
title: "The Memory Hierarchy in Depth"
course_id: COMPUTER-ARCHITECTURE
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — The Memory Hierarchy in Depth

## Chapter Overview

Return to the published Memory Hierarchy lesson's promise: understand caches and virtual memory well enough to write code that benefits from them.

## Why This Chapter Matters

This chapter builds directly on Pipelining (Chapter 6). Return to the published Memory Hierarchy lesson's promise: understand caches and virtual memory well enough to write code that benefits from them. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Quantify the speed gap between CPU and RAM and explain why the hierarchy exists.
- Explain cache lines, hits, misses and locality with everyday analogies.
- Explain direct, set-associative and fully associative mapping at a conceptual level.
- Explain how address translation protects programs and how the TLB keeps it fast.

## Prerequisites

Chapter 6 (Pipelining). Each lesson below states its own starting point.

## Chapter Concepts

1. latency gaps
2. cache lines
3. cache mapping and replacement
4. virtual memory and TLB

## Lessons

1. [Why Memory Is Slow: The Processor Gap](./lessons/01-why-memory-is-slow-the-processor-gap.md) — status: planned
2. [Caches: Fast Memory Beside the CPU](./lessons/02-caches-fast-memory-beside-the-cpu.md) — status: planned
3. [Cache Mapping and Replacement](./lessons/03-cache-mapping-and-replacement.md) — status: planned
4. [Virtual Memory and the TLB](./lessons/04-virtual-memory-and-the-tlb.md) — status: planned

## Practical Activities

Learners run two versions of the same program — row-major and column-major — and explain the measured gap with cache-line reasoning.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, quantify the speed gap between CPU and RAM and explain why the hierarchy exists?
- Can you, in your own words and without notes, explain cache lines, hits, misses and locality with everyday analogies?
- Can you, in your own words and without notes, explain direct, set-associative and fully associative mapping at a conceptual level?
- Can you, in your own words and without notes, explain how address translation protects programs and how the TLB keeps it fast?

## Key Takeaways

- latency gaps — taught, practised and checked in this chapter.
- cache lines — taught, practised and checked in this chapter.
- cache mapping and replacement — taught, practised and checked in this chapter.
- virtual memory and TLB — taught, practised and checked in this chapter.

## Further Reading

- Computer Organization and Design (Patterson and Hennessy) — the standard beginner-to-intermediate text.
- Computer Systems: A Programmer's Perspective (Bryant and O'Hallaron) — for the memory and performance chapters.
- ARM and x86 developer documentation portals (developer.arm.com, intel.com) for ISA reference material.
- The Computer Science Foundations and Operating Systems courses in this repository for adjacent material.
