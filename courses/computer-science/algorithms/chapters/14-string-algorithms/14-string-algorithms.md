---
chapter_id: ALGORITHMS-CH14
chapter_number: 14
title: "String Algorithms"
course_id: ALGORITHMS
status: planned
difficulty: "intermediate"
order: 14
---

# Chapter 14 — String Algorithms

## Chapter Overview

Introduce the specialized techniques for text: matching patterns, prefix tables, and prefix trees.

## Why This Chapter Matters

This chapter builds directly on Graphs II: Shortest Paths, MSTs and Ordering (Chapter 13). Introduce the specialized techniques for text: matching patterns, prefix tables, and prefix trees. Later chapters assume everything taught here.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Treat text as data and count the cost of the obvious ways to search it.
- Implement naive substring search and measure exactly why it is slow on bad inputs.
- Build and use the KMP prefix table to match patterns in linear time.
- Store strings in a trie and answer prefix queries a hash table cannot.

## Prerequisites

Chapter 13 (Graphs II: Shortest Paths, MSTs and Ordering). Each lesson below states its own starting point.

## Chapter Concepts

1. pattern matching
2. KMP and prefix tables
3. tries
4. string hashing

## Lessons

1. [Strings as Algorithmic Objects](./lessons/01-strings-as-algorithmic-objects.md) — status: planned
2. [Naive Matching and Its Cost](./lessons/02-naive-matching-and-its-cost.md) — status: planned
3. [KMP: Never Go Backwards](./lessons/03-kmp-never-go-backwards.md) — status: planned
4. [Prefix Trees (Tries)](./lessons/04-prefix-trees-tries.md) — status: planned

## Practical Activities

Learners implement naive matching, then KMP on the same input, and build a small trie used as a search autocomplete.

## Knowledge Check

A learner has mastered this chapter when they can:
- Can you, in your own words and without notes, treat text as data and count the cost of the obvious ways to search it?
- Can you, in your own words and without notes, implement naive substring search and measure exactly why it is slow on bad inputs?
- Can you, in your own words and without notes, build and use the KMP prefix table to match patterns in linear time?
- Can you, in your own words and without notes, store strings in a trie and answer prefix queries a hash table cannot?

## Key Takeaways

- pattern matching — taught, practised and checked in this chapter.
- KMP and prefix tables — taught, practised and checked in this chapter.
- tries — taught, practised and checked in this chapter.
- string hashing — taught, practised and checked in this chapter.

## Further Reading

- Introduction to Algorithms (CLRS, 4th edition), MIT Press — the canonical reference text.
- Algorithms, 4th edition, by Sedgewick and Wayne (algs4.cs.princeton.edu) — code-first companion material.
- Problem Sets and lecture notes from MIT OpenCourseWare 6.006 Introduction to Algorithms (ocw.mit.edu).
- The Algorithms course manuscripts in this repository's computer-science domain for worked examples.
