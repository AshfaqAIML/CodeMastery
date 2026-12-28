---
chapter_id: DATA-STRUCTURES-CH06
chapter_number: 6
title: "Hash Tables"
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
order: 6
---

# Chapter 6 — Hash Tables

## Chapter Overview

Hash tables organise information so a program can find a value by its key without scanning every item. This chapter explains how keys become bucket positions, why collisions occur, how chaining and probing resolve them, and why resizing controls table occupancy. It then connects maps, sets and multisets to practical engineering systems.

## Why This Chapter Matters

Hash-backed collections are among the most frequently used tools in everyday programming. They support caches, indexes, symbol tables, frequency counters, deduplication and fast membership checks. Understanding their internal behaviour helps learners select the right structure, reason about average and worst-case performance, and avoid subtle key-design and security mistakes.

## Learning Objectives

By the end of this chapter, learners should be able to:
- Explain hash functions, keys, values, buckets, collisions and hashability.
- Calculate table indices and explain the requirements of a useful hash function.
- Implement separate chaining and linear probing, including correct deletion.
- Explain load factor, resizing, rehashing and amortised insertion cost.
- Distinguish maps, sets and multisets and choose among them for common tasks.
- Identify hash-table applications and recognise when another structure is more suitable.
- Explain why hash codes are not cryptographic hashes or permanent identifiers.

## Prerequisites

Chapter 5 (Stacks and Queues in Depth), dynamic arrays, linked lists, basic functions, loops, equality and simple Big-O analysis. All new terminology is introduced in plain language.

## Chapter Concepts

- Hash functions and table-index calculation.
- Determinism, distribution, equality and hashability.
- Collisions, separate chaining and open addressing.
- Linear probing, tombstones and clustering.
- Load factor, resizing, rehashing and amortised cost.
- Maps, sets, multisets and frequency counting.
- Caches, database indexes, compiler symbol tables and deduplication.
- Key design, adversarial inputs and structure selection.

## Lessons

1. [Hash Function Intuition](./lessons/01-hash-function-intuition.md) — **completed**
2. [Collisions: Chaining versus Probing](./lessons/02-collisions-chaining-versus-probing.md) — **completed**
3. [Load Factor and Resizing](./lessons/03-load-factor-and-resizing.md) — **completed**
4. [Maps, Sets and Multisets](./lessons/04-maps-sets-and-multisets.md) — **completed**
5. [Hash Tables in the Wild](./lessons/05-hash-tables-in-the-wild.md) — **completed**

## Practical Activities

1. Implement a chained map and force collisions with a deliberately weak hash function.
2. Implement linear probing with EMPTY and DELETED states; test deletion through a probe chain.
3. Add resizing to a chained map and measure how load factor changes.
4. Compare a dictionary, set and Counter on a real dataset.
5. Design a composite cache key and explain which request fields it must contain.
6. Compare exact-key lookup with a sorted structure for range queries.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:
- Explain how a key becomes a bucket index.
- State the equality/hash consistency rule.
- Explain why collisions are unavoidable.
- Trace a chained lookup and a linear-probing search.
- Explain why a tombstone cannot be treated as a never-used empty slot.
- Calculate load factor and describe when a resize occurs.
- Explain why resizing requires rehashing.
- Distinguish worst-case insertion from amortised insertion cost.
- Select map, set or multiset for a practical requirement.
- Identify when a hash table is not the best structure.

## Key Takeaways

- Hash tables provide expected O(1) exact-key operations when hashing and occupancy are well controlled; worst-case operations can be O(n).
- Equal keys must have equal hashes, while different keys may collide.
- Chaining stores colliding entries in a bucket collection; open addressing searches other slots.
- Tombstones preserve probe paths after deletion.
- Load factor describes occupancy; resizing rebuilds the table using the new capacity.
- Maps associate keys with values, sets track unique membership, and multisets track counts.
- Key design is part of application correctness, not just a low-level implementation detail.
- Hash codes are not cryptographic digests and should not be treated as permanent identifiers.

## Further Reading

- Python data model — hashing: https://docs.python.org/3/reference/datamodel.html#object.__hash__
- Python dictionaries: https://docs.python.org/3/library/stdtypes.html#mapping-types-dict
- Python collections.Counter: https://docs.python.org/3/library/collections.html#collections.Counter
- C++ unordered_map: https://en.cppreference.com/w/cpp/container/unordered_map
- PostgreSQL index types: https://www.postgresql.org/docs/current/indexes-types.html
- Open Data Structures: https://opendatastructures.org/
