---
chapter_id: COMPUTER-ARCHITECTURE-CH08
chapter_number: 8
title: "Storage and Input/Output"
course_id: COMPUTER-ARCHITECTURE
status: planned
difficulty: "intermediate"
order: 8
---

# Chapter 8 — Storage and Input/Output

## Chapter Overview

Complete the machine tour with the slow-but-persistent parts: drives, device communication and interrupts.

## Why This Chapter Matters

This chapter builds directly on The Memory Hierarchy in Depth (Chapter 7). Complete the machine tour with the slow-but-persistent parts: drives, device communication and interrupts. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Compare SSDs and HDDs on speed, cost and durability and explain why both persist.
- Explain port-mapped and memory-mapped I/O and read a device register's role.
- Explain how devices signal the CPU and how DMA offloads bulk transfers.
- Explain what buses do and compare USB and PCIe at a survey level.

## Prerequisites

Chapter 7 (The Memory Hierarchy in Depth). Each lesson below states its own starting point.

## Chapter Concepts

1. SSD vs HDD
2. memory-mapped I/O
3. interrupts and DMA
4. buses

## Lessons

1. [Drives and Their Trade-offs](./lessons/01-drives-and-their-trade-offs.md) — status: planned
2. [How the CPU Talks to Devices](./lessons/02-how-the-cpu-talks-to-devices.md) — status: planned
3. [Interrupts and DMA](./lessons/03-interrupts-and-dma.md) — status: planned
4. [Buses and I/O Protocols](./lessons/04-buses-and-i-o-protocols.md) — status: planned

## Practical Activities

Learners trace the journey of a saved file from the CPU to the disk and back, naming every intermediary.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, compare SSDs and HDDs on speed, cost and durability and explain why both persist?
- Can you, in your own words and without notes, explain port-mapped and memory-mapped I/O and read a device register's role?
- Can you, in your own words and without notes, explain how devices signal the CPU and how DMA offloads bulk transfers?
- Can you, in your own words and without notes, explain what buses do and compare USB and PCIe at a survey level?

## Key Takeaways

- SSD vs HDD — taught, practised and checked in this chapter.
- memory-mapped I/O — taught, practised and checked in this chapter.
- interrupts and DMA — taught, practised and checked in this chapter.
- buses — taught, practised and checked in this chapter.

## Further Reading

- Computer Organization and Design (Patterson and Hennessy) — the standard beginner-to-intermediate text.
- Computer Systems: A Programmer's Perspective (Bryant and O'Hallaron) — for the memory and performance chapters.
- ARM and x86 developer documentation portals (developer.arm.com, intel.com) for ISA reference material.
- The Computer Science Foundations and Operating Systems courses in this repository for adjacent material.
