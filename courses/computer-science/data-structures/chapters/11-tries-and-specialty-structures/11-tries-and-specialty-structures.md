---
chapter_id: DATA-STRUCTURES-CH11
chapter_number: 11
title: "Tries and Specialty Structures"
course_id: DATA-STRUCTURES
status: completed
difficulty: "intermediate"
order: 11
---

# Chapter 11 — Tries and Specialty Structures

## Chapter overview

Not every problem is best solved by a general-purpose list, tree or graph. Some workloads benefit from structures designed for one specific question: a trie for shared string prefixes, a Bloom filter for compact approximate membership tests, and union-find for rapidly maintaining groups as connections are added.

## Why this chapter matters

Search suggestions, large-scale data services and connectivity systems often need specialised operations. These structures demonstrate an important engineering lesson: choose a structure around the questions the application asks, while understanding its limitations and error model.

## Learning objectives

By the end of this chapter, learners can:
- Store strings in a trie and answer exact and prefix queries.
- Explain how Bloom filters use bits and hash functions to trade exactness for memory efficiency.
- Distinguish false positives from false negatives and identify suitable Bloom-filter use cases.
- Implement union-find with path compression and union by size.
- Apply disjoint sets to incremental undirected connectivity problems and state what DSU cannot do.

## Prerequisites

Chapter 10 — Graphs. Learners should understand trees, hash functions, arrays, parent links and connected components. Each lesson introduces its own specialised vocabulary before relying on it.

## Lessons

1. [Prefix Trees (Tries)](./lessons/01-prefix-trees-tries.md) — completed
2. [Bloom Filters and Membership Sketches](./lessons/02-bloom-filters-and-membership-sketches.md) — completed
3. [Union-Find (Disjoint Sets)](./lessons/03-union-find-disjoint-sets.md) — completed

## Practical activities

- Implement a trie autocomplete for a small dictionary. Include exact-word search, prefix checks and suggestions. Test shared prefixes and deletion edge cases.
- Implement an educational Bloom filter. Insert known items, test absent items, record false positives, and explain why a positive result needs verification.
- Implement disjoint sets with path compression and union by size. Process an edge list and report the number of connected components after each successful merge.

## Chapter knowledge check

- Explain why a trie shares nodes for common prefixes and why it needs an end-of-word marker.
- Distinguish exact search from prefix existence.
- Describe the bit-array and hash-position process in a Bloom filter.
- Explain the false-positive guarantee and why basic Bloom filters do not support safe deletion.
- Trace find and union operations on a small disjoint-set forest.
- Explain how path compression and union by size improve DSU.
- Identify a connectivity task that suits DSU and a shortest-path task that does not.

## Key terminology

Trie, prefix, root, child, end-of-word marker, subtree, Bloom filter, bit array, hash function, false positive, false negative, membership sketch, counting Bloom filter, disjoint sets, union-find, DSU, representative, parent pointer, path compression, union by size, forest, connected component, inverse Ackermann function.

## Visual assets

Three original SVG diagrams are stored beside the lesson manuscripts and embedded with descriptive alt text and relative Markdown paths. They illustrate shared trie prefixes, Bloom-filter bit positions and union-find parent forests.

## Further reading

- Open Data Structures: https://opendatastructures.org/
- CP-Algorithms, Disjoint Set Union: https://cp-algorithms.com/data_structures/disjoint_set_union.html
- Princeton Algorithms, Union-Find: https://algs4.cs.princeton.edu/15uf/
- Redis probabilistic data structures: https://redis.io/docs/latest/develop/data-types/probabilistic/
- Stanford CS166: https://web.stanford.edu/class/cs166/

## Status

All three learner-facing lesson manuscripts are complete. The chapter is marked completed. The overall course website remains marked Coming Soon until content is deliberately published through the deployment pipeline.
