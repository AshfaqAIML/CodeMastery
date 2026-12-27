---
chapter_id: EMBEDDED-SYSTEMS-AND-IOT-CH10
chapter_number: 10
title: "Power and Security"
course_id: EMBEDDED-SYSTEMS-AND-IOT
status: planned
difficulty: "intermediate"
order: 10
---

# Chapter 10 — Power and Security

## Chapter Overview

Face the two constraints that decide whether a device ships: running on a battery for months, and surviving a hostile internet.

## Why This Chapter Matters

This chapter builds directly on The Cloud Side of IoT (Chapter 9). Face the two constraints that decide whether a device ships: running on a battery for months, and surviving a hostile internet. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Estimate battery life from a current draw budget.
- Cut average power with sleep modes and sensible wake schedules.
- Apply the minimum security baseline: secrets, TLS and no open debug ports.
- Explain over-the-air updates and why rollback matters.

## Prerequisites

Chapter 9 (The Cloud Side of IoT). Each lesson below states its own starting point.

## Chapter Concepts

1. power budgets
2. sleep modes
3. device security
4. firmware updates

## Lessons

1. [Batteries and Power Budgets](./lessons/01-batteries-and-power-budgets.md) — status: planned
2. [Sleep and Duty Cycles](./lessons/02-sleep-and-duty-cycles.md) — status: planned
3. [Securing a Small Device](./lessons/03-securing-a-small-device.md) — status: planned
4. [Updating Firmware in the Field](./lessons/04-updating-firmware-in-the-field.md) — status: planned

## Practical Activities

Learners measure a board's current in active and sleep modes and estimate battery life for a duty cycle.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, estimate battery life from a current draw budget?
- Can you, in your own words and without notes, cut average power with sleep modes and sensible wake schedules?
- Can you, in your own words and without notes, apply the minimum security baseline: secrets, TLS and no open debug ports?
- Can you, in your own words and without notes, explain over-the-air updates and why rollback matters?

## Key Takeaways

- power budgets — taught, practised and checked in this chapter.
- sleep modes — taught, practised and checked in this chapter.
- device security — taught, practised and checked in this chapter.
- firmware updates — taught, practised and checked in this chapter.

## Further Reading

- The Arduino official documentation and built-in tutorials (arduino.cc) — practical, beginner-friendly reference.
- Barr Group's Embedded C Coding Standard (barrgroup.com) — professional embedded coding practice.
- RP2040 and ESP32 official datasheets and programming guides — for real-device reference material.
- The C Programming course in this repository — the language this course uses throughout.
