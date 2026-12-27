---
chapter_id: C-PROGRAMMING-CH06
chapter_number: 6
title: "The Build Process and the Preprocessor"
course_id: C-PROGRAMMING
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — The Build Process and the Preprocessor

## Chapter Overview

Open the black box: what gcc actually does in its four stages, and how macros and headers shape every C project.

## Why This Chapter Matters

This chapter builds directly on Files and Input/Output (Chapter 5). Open the black box: what gcc actually does in its four stages, and how macros and headers shape every C project. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Walk a program through preprocessing, compilation, assembly and linking and name each output.
- Write object and function macros and explain their dangers with a broken example.
- Split a program across files with headers and include guards that compile cleanly.
- Use #ifdef to build one program for two platforms and explain when it becomes abuse.

## Prerequisites

Chapter 5 (Files and Input/Output). Each lesson below states its own starting point.

## Chapter Concepts

1. preprocess, compile, assemble, link
2. macros
3. header files
4. include guards
5. conditional compilation

## Lessons

1. [From Source to Executable](./lessons/01-from-source-to-executable.md) — status: planned
2. [Macros and #define](./lessons/02-macros-and-define.md) — status: planned
3. [Header Files and Modular Programs](./lessons/03-header-files-and-modular-programs.md) — status: planned
4. [Conditional Compilation](./lessons/04-conditional-compilation.md) — status: planned

## Practical Activities

Learners run the build stages one at a time and inspect the outputs, then split a program into multiple .c and .h files.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, walk a program through preprocessing, compilation, assembly and linking and name each output?
- Can you, in your own words and without notes, write object and function macros and explain their dangers with a broken example?
- Can you, in your own words and without notes, split a program across files with headers and include guards that compile cleanly?
- Can you, in your own words and without notes, use #ifdef to build one program for two platforms and explain when it becomes abuse?

## Key Takeaways

- preprocess, compile, assemble, link — taught, practised and checked in this chapter.
- macros — taught, practised and checked in this chapter.
- header files — taught, practised and checked in this chapter.
- include guards — taught, practised and checked in this chapter.

## Further Reading

- The C Programming Language, 2nd edition, by Kernighan and Ritchie — the classic text.
- cppreference.com (C section) — accurate, current reference for the standard library.
- GCC online documentation (gcc.gnu.org/onlinedocs) — compiler flags, warnings and extensions.
- Beej's Guide to C Programming (beej.us) — a friendly, practical beginner tutorial.
