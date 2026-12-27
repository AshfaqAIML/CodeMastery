---
chapter_id: EMBEDDED-SYSTEMS-AND-IOT-CH07
chapter_number: 7
title: "Talking Between Chips"
course_id: EMBEDDED-SYSTEMS-AND-IOT
status: planned
difficulty: "intermediate"
order: 7
---

# Chapter 7 — Talking Between Chips

## Chapter Overview

Unlock the protocols every circuit board speaks: why serial exists, and how UART, I2C and SPI really behave.

## Why This Chapter Matters

This chapter builds directly on Actuators: How Devices Act (Chapter 6). Unlock the protocols every circuit board speaks: why serial exists, and how UART, I2C and SPI really behave. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain how chips share few wires by agreeing on timing and format.
- Send and receive text between two boards over UART and debug mismatches.
- Connect devices over both shared-bus protocols and compare their trade-offs.
- Diagnose a silent bus using address scans, pull-ups and a logic analyser.

## Prerequisites

Chapter 6 (Actuators: How Devices Act). Each lesson below states its own starting point.

## Chapter Concepts

1. serial communication
2. UART
3. I2C and SPI
4. bus debugging

## Lessons

1. [Why Serial Communication Exists](./lessons/01-why-serial-communication-exists.md) — status: planned
2. [UART in Practice](./lessons/02-uart-in-practice.md) — status: planned
3. [I2C and SPI](./lessons/03-i2c-and-spi.md) — status: planned
4. [Debugging a Bus](./lessons/04-debugging-a-bus.md) — status: planned

## Practical Activities

Learners wire an I2C sensor, scan the bus, read its registers and debug a missing device with a logic trace.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, explain how chips share few wires by agreeing on timing and format?
- Can you, in your own words and without notes, send and receive text between two boards over UART and debug mismatches?
- Can you, in your own words and without notes, connect devices over both shared-bus protocols and compare their trade-offs?
- Can you, in your own words and without notes, diagnose a silent bus using address scans, pull-ups and a logic analyser?

## Key Takeaways

- serial communication — taught, practised and checked in this chapter.
- UART — taught, practised and checked in this chapter.
- I2C and SPI — taught, practised and checked in this chapter.
- bus debugging — taught, practised and checked in this chapter.

## Further Reading

- The Arduino official documentation and built-in tutorials (arduino.cc) — practical, beginner-friendly reference.
- Barr Group's Embedded C Coding Standard (barrgroup.com) — professional embedded coding practice.
- RP2040 and ESP32 official datasheets and programming guides — for real-device reference material.
- The C Programming course in this repository — the language this course uses throughout.
