---
chapter_id: ALGORITHMS-CH06
chapter_number: 6
title: "Two Pointers and Sliding Windows"
course_id: ALGORITHMS
status: planned
difficulty: "beginner"
order: 6
---

# Chapter 6 — Two Pointers and Sliding Windows

## Chapter Overview

Teach the linear-scan patterns that replace nested loops, using order in the data to avoid redundant work.

## Why This Chapter Matters

This chapter builds directly on Binary Search and Its Variants (Chapter 5). Teach the linear-scan patterns that replace nested loops, using order in the data to avoid redundant work. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Solve pair-sum and merge problems with two moving indices instead of nested loops.
- Maintain a window over an array and update its state incrementally as it slides.
- Choose between fixed-size and grow-shrink windows and implement both.
- Solve the longest-substring and min-window families of problems end to end.

## Prerequisites

Chapter 5 (Binary Search and Its Variants). Each lesson below states its own starting point.

## Chapter Concepts

1. two pointers
2. sliding window
3. invariants on ranges
4. merging sequences

## Lessons

1. [The Two-Pointer Pattern](./lessons/01-the-two-pointer-pattern.md) — status: planned
2. [Sliding Window Fundamentals](./lessons/02-sliding-window-fundamentals.md) — status: planned
3. [Fixed versus Dynamic Windows](./lessons/03-fixed-versus-dynamic-windows.md) — status: planned
4. [Classic Window Problems](./lessons/04-classic-window-problems.md) — status: planned

## Practical Activities

Learners rewrite four nested-loop solutions as single-pass two-pointer or window solutions and verify identical outputs.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, solve pair-sum and merge problems with two moving indices instead of nested loops?
- Can you, in your own words and without notes, maintain a window over an array and update its state incrementally as it slides?
- Can you, in your own words and without notes, choose between fixed-size and grow-shrink windows and implement both?
- Can you, in your own words and without notes, solve the longest-substring and min-window families of problems end to end?

## Key Takeaways

- two pointers — taught, practised and checked in this chapter.
- sliding window — taught, practised and checked in this chapter.
- invariants on ranges — taught, practised and checked in this chapter.
- merging sequences — taught, practised and checked in this chapter.

## Further Reading

- Introduction to Algorithms (CLRS, 4th edition), MIT Press — the canonical reference text.
- Algorithms, 4th edition, by Sedgewick and Wayne (algs4.cs.princeton.edu) — code-first companion material.
- Problem Sets and lecture notes from MIT OpenCourseWare 6.006 Introduction to Algorithms (ocw.mit.edu).
- The Algorithms course manuscripts in this repository's computer-science domain for worked examples.
