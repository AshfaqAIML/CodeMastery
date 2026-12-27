---
lesson_id: PYTHON-DSA-CH02-L02
title: "Hash Tables"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 2
tags: "python-dsa"
original_slug: "chapter-14-hash-tables"
---

**Summary.** A hash table is a data structure used to store data in key–value pairs and allows extremely fast data retrieval. Hash tables are designed to provide constant-time average performance for insertion, deletion, and search operations. Hash tables are widely used…
**Prerequisites.** None recorded.

---

# Hash Tables

## Introduction

A hash table is a data structure used to store data in key–value pairs and allows extremely fast data retrieval. Hash tables are designed to provide constant-time average performance for insertion, deletion, and search operations.

Hash tables are widely used in many software systems such as:

databases

caches

compilers

dictionaries and maps

symbol tables

For example, when you search for a contact in your phone by name, the system must quickly locate the associated phone number. Hash tables enable such fast lookups.

In this chapter, we will learn:

the concept of hashing

hash functions

collision resolution techniques

chaining

open addressing

practical problems solved using hashing

Hash tables are extremely important in both real-world software development and technical interviews.

## Intuition Behind Hash Tables

Imagine a library with thousands of books.

Instead of searching every shelf, the library may assign each book a unique catalog number that directly points to its storage location.

### Example:

### Book Title → Location Code

If we know the code, we can immediately find the book.

Hash tables work in a similar way.

A hash function converts a key into an index where the value is stored.

### Example:

### Key → Hash Function → Index

### Example mapping:

### "apple" → 3"banana" → 7"grape" → 2

This index determines where the data is stored in memory.

## Problem the Concept Solves

### Suppose we store data in an array:

### ["Alice", "Bob", "Charlie", "David"]

To find "Charlie", we must scan each element.

### Worst-case time complexity:

### O(n)

With hashing, we compute the index directly.

### Example:

### hash("Charlie") → index 5

Now we access the value instantly.

### Average search time becomes:

### O(1)

This makes hash tables extremely efficient for large datasets.

## Core Theory

## Hash Function

A hash function converts a key into an index in the hash table.

### Example:

### hash(key) → index

### Example function:

### index = key % table_size

### Example:

### key = 25table size = 10index = 25 % 10 = 5

Thus the value is stored at index 5.

### A good hash function should:

- distribute keys uniformly

- minimize collisions

- be fast to compute

## Hash Table Structure

A hash table typically consists of an array of buckets.

### Example:

### Index Value0 —1 —2 apple3 banana4 —5 orange

Each index stores data associated with a key.

## Collisions

A collision occurs when two different keys produce the same hash index.

### Example:

### hash("apple") → 5hash("grape") → 5

Both map to the same index.

Collisions must be handled properly.

Two common techniques exist.

## Collision Resolution — Chaining

In separate chaining, each table index stores a linked list of elements.

### Example:

### Index Values0 —1 —2 apple → grape3 banana

If multiple keys map to the same index, they are stored in a linked list.

### Advantages:

- simple implementation

- flexible storage

### Disadvantages:

- additional memory overhead

## Collision Resolution — Open Addressing

In open addressing, elements are stored directly in the table.

If a collision occurs, the algorithm searches for another empty slot.

Several probing techniques exist.

## Linear Probing

Search sequentially for the next empty slot.

### Example:

### index = hash(key)if occupied: index + 1

### Example:

### Index Value3 apple4 banana5 grape

## Quadratic Probing

Search using quadratic intervals.

### Example:

### index + 1²index + 2²index + 3²

## Double Hashing

Uses two hash functions.

### Example:

### index = h1(key) + i*h2(key)

Double hashing reduces clustering.

## Python Implementation

Python provides built-in hash tables through dictionaries.

### Example:

```py
data = {}data["apple"] = 10data["banana"] = 20data["orange"] = 15print(data["banana"])
```

### Output:

### 20

Dictionary operations use hashing internally.

## Visualization

### Example hash table:

### Index Data0 —1 apple2 —3 banana → mango4 —5 orange

Here index 3 contains a chain due to collision.

## Time Complexity

Worst case occurs when many collisions occur.

## Example Problems

## Two Sum Problem

### Given:

### nums = [2,7,11,15]target = 9

### Output:

### [0,1]

Using a hash table allows solving this in O(n) time.

## Frequency Counting

Count occurrences of elements.

### Example:

### Input:banana

### Output:

### b:1a:3n:2

Hash tables make counting efficient.

## Real-World Applications

Hash tables are widely used in computing systems.

## Databases

Hash indexing enables fast record retrieval.

## Caching Systems

Systems like Redis use hashing to store data quickly.

## Compilers

Symbol tables store variable names and attributes.

## Password Storage

Passwords are stored using hash functions for security.

## Common Mistakes Beginners Make

### Poor hash function

This leads to many collisions.

### Ignoring load factor

A high load factor reduces performance.

### Incorrect collision handling

Improper collision handling may cause data loss.

## Interview Tips

Hashing appears frequently in coding interviews.

### Common problems include:

- two sum

- longest substring without repeating characters

- group anagrams

- top k frequent elements

Interviewers expect candidates to recognize problems that can be solved using hash maps or sets.

## Exercises

## Conceptual Questions

- What is hashing?

- What is a hash function?

- What causes collisions in a hash table?

- What is separate chaining?

- What is open addressing?

## Coding Exercises

- Implement a hash table using chaining.

- Implement frequency counting using hashing.

- Implement a simple dictionary.

## Interview Problems

- Solve the Two Sum problem.

- Find the first non-repeating character in a string.

- Group anagrams using hashing.

## Summary

Hash tables are among the most powerful data structures for building high-performance software systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- A hash table stores data in key–value pairs.
- A hash function converts keys into array indices.
- Hash tables provide O(1) average-time operations.
- Collisions occur when multiple keys map to the same index.
- Collision resolution techniques include chaining and open addressing.
- Hash tables are widely used in databases, caching systems, and compilers.

