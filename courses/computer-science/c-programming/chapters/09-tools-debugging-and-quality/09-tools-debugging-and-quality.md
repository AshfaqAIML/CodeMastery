---
chapter_id: C-PROGRAMMING-CH09
chapter_number: 9
title: "Tools, Debugging and Quality"
course_id: C-PROGRAMMING
status: planned
difficulty: "intermediate"
order: 9
---

# Chapter 9 — Tools, Debugging and Quality

## Chapter Overview

Make bugs findable: compiler warnings, a real debugger, a memory-leak detector and a build tool — the professional C workflow.

## Why This Chapter Matters

This chapter builds directly on Advanced C (Chapter 8). Make bugs findable: compiler warnings, a real debugger, a memory-leak detector and a build tool — the professional C workflow. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Compile with -Wall -Wextra and fix every warning until the build is silent.
- Set breakpoints, step, inspect variables and pinpoint a crash with GDB.
- Run a program under Valgrind, interpret its report and fix every leak.
- Write a Makefile that rebuilds only what changed and automate the full build.

## Prerequisites

Chapter 8 (Advanced C). Each lesson below states its own starting point.

## Chapter Concepts

1. warning flags
2. GDB basics
3. Valgrind
4. Make

## Lessons

1. [Compiler Warnings and Flags](./lessons/01-compiler-warnings-and-flags.md) — status: planned
2. [Debugging with GDB](./lessons/02-debugging-with-gdb.md) — status: planned
3. [Finding Leaks with Valgrind](./lessons/03-finding-leaks-with-valgrind.md) — status: planned
4. [Building with Make](./lessons/04-building-with-make.md) — status: planned

## Practical Activities

Learners debug three deliberately broken programs using only GDB, then prove their fixes with Valgrind.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, compile with -Wall -Wextra and fix every warning until the build is silent?
- Can you, in your own words and without notes, set breakpoints, step, inspect variables and pinpoint a crash with GDB?
- Can you, in your own words and without notes, run a program under Valgrind, interpret its report and fix every leak?
- Can you, in your own words and without notes, write a Makefile that rebuilds only what changed and automate the full build?

## Key Takeaways

- warning flags — taught, practised and checked in this chapter.
- GDB basics — taught, practised and checked in this chapter.
- Valgrind — taught, practised and checked in this chapter.
- Make — taught, practised and checked in this chapter.

## Further Reading

- The C Programming Language, 2nd edition, by Kernighan and Ritchie — the classic text.
- cppreference.com (C section) — accurate, current reference for the standard library.
- GCC online documentation (gcc.gnu.org/onlinedocs) — compiler flags, warnings and extensions.
- Beej's Guide to C Programming (beej.us) — a friendly, practical beginner tutorial.
