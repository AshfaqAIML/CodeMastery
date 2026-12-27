---
chapter_id: C-PROGRAMMING-CH05
chapter_number: 5
title: "Files and Input/Output"
course_id: C-PROGRAMMING
status: planned
difficulty: "beginner"
order: 5
---

# Chapter 5 — Files and Input/Output

## Chapter Overview

Make programs that remember: reading and writing files, both text and binary, with honest error handling.

## Why This Chapter Matters

This chapter builds directly on Structures, Unions and Enumerations (Chapter 4). Make programs that remember: reading and writing files, both text and binary, with honest error handling. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Open, use and close files with FILE pointers and explain why closing matters.
- Read and write text files line by line and character by character.
- Write and read fixed-size records with binary mode and fseek positioning.
- Check every I/O return value and report failures with errno and perror.

## Prerequisites

Chapter 4 (Structures, Unions and Enumerations). Each lesson below states its own starting point.

## Chapter Concepts

1. FILE pointers
2. text vs binary mode
3. random access with fseek
4. error handling

## Lessons

1. [Files and Streams](./lessons/01-files-and-streams.md) — status: planned
2. [Reading and Writing Text Files](./lessons/02-reading-and-writing-text-files.md) — status: planned
3. [Binary Files and Random Access](./lessons/03-binary-files-and-random-access.md) — status: planned
4. [Checking and Handling Errors](./lessons/04-checking-and-handling-errors.md) — status: planned

## Practical Activities

Learners write a command-line note-taking tool that persists its data across runs, then corrupt the file deliberately and recover.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, open, use and close files with FILE pointers and explain why closing matters?
- Can you, in your own words and without notes, read and write text files line by line and character by character?
- Can you, in your own words and without notes, write and read fixed-size records with binary mode and fseek positioning?
- Can you, in your own words and without notes, check every I/O return value and report failures with errno and perror?

## Key Takeaways

- FILE pointers — taught, practised and checked in this chapter.
- text vs binary mode — taught, practised and checked in this chapter.
- random access with fseek — taught, practised and checked in this chapter.
- error handling — taught, practised and checked in this chapter.

## Further Reading

- The C Programming Language, 2nd edition, by Kernighan and Ritchie — the classic text.
- cppreference.com (C section) — accurate, current reference for the standard library.
- GCC online documentation (gcc.gnu.org/onlinedocs) — compiler flags, warnings and extensions.
- Beej's Guide to C Programming (beej.us) — a friendly, practical beginner tutorial.
