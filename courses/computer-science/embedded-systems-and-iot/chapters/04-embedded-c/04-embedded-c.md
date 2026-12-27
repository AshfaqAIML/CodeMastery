---
chapter_id: EMBEDDED-SYSTEMS-AND-IOT-CH04
chapter_number: 4
title: "Embedded C"
course_id: EMBEDDED-SYSTEMS-AND-IOT
status: planned
difficulty: "beginner"
order: 4
---

# Chapter 4 — Embedded C

## Chapter Overview

Adapt C to the bare metal: no operating system, direct hardware registers, interrupts and honest timing.

## Why This Chapter Matters

This chapter builds directly on Meet the Microcontroller (Chapter 3). Adapt C to the bare metal: no operating system, direct hardware registers, interrupts and honest timing. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain what disappears without an OS and what the code must now own.
- Read and write GPIO registers to control pins directly.
- Explain interrupts, write a minimal handler, and state what may not run inside one.
- Replace blocking delays with non-blocking timing and explain why it matters.

## Prerequisites

Chapter 3 (Meet the Microcontroller). Each lesson below states its own starting point.

## Chapter Concepts

1. bare-metal programming
2. registers and GPIO
3. interrupts
4. timing

## Lessons

1. [Bare-Metal C: No Operating System Here](./lessons/01-bare-metal-c-no-operating-system-here.md) — status: planned
2. [Registers, Ports and Pins](./lessons/02-registers-ports-and-pins.md) — status: planned
3. [Interrupts: Reacting to the World](./lessons/03-interrupts-reacting-to-the-world.md) — status: planned
4. [Timing without delay()](./lessons/04-timing-without-delay.md) — status: planned

## Practical Activities

Learners control pins from code, blink without delay(), and react to a button press with an interrupt.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain what disappears without an OS and what the code must now own?
- Can you, in your own words and without notes, read and write GPIO registers to control pins directly?
- Can you, in your own words and without notes, explain interrupts, write a minimal handler, and state what may not run inside one?
- Can you, in your own words and without notes, replace blocking delays with non-blocking timing and explain why it matters?

## Key Takeaways

- bare-metal programming — taught, practised and checked in this chapter.
- registers and GPIO — taught, practised and checked in this chapter.
- interrupts — taught, practised and checked in this chapter.
- timing — taught, practised and checked in this chapter.

## Further Reading

- The Arduino official documentation and built-in tutorials (arduino.cc) — practical, beginner-friendly reference.
- Barr Group's Embedded C Coding Standard (barrgroup.com) — professional embedded coding practice.
- RP2040 and ESP32 official datasheets and programming guides — for real-device reference material.
- The C Programming course in this repository — the language this course uses throughout.
