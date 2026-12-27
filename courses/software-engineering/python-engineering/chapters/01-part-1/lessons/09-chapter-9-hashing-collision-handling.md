---
lesson_id: PYTHON-ENGINEERING-CH01-L09
title: "Hashing & Collision Handling"
chapter_id: PYTHON-ENGINEERING-CH01
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 9
tags: "python-mastery"
original_slug: "chapter-9-hashing-collision-handling"
---

**Summary.** Hashing is a technique used to store and retrieve data very quickly using a special function called a hash function.
**Prerequisites.** None recorded.

---

# Hashing & Collision Handling

## Concept Explanation

Hashing is a technique used to store and retrieve data very quickly using a special function called a hash function.

Instead of searching through data sequentially, hashing allows us to directly compute where the data should be stored.

### Hashing is used in many systems such as:

- Databases

- Password storage

- Caching systems

- Indexing systems

- Python dictionaries and sets

The main idea of hashing is to convert a key into a fixed index position using a hash function.

## Real-World Analogy

Imagine a library locker system.

Each student is given a locker number based on their ID.

### Example:

### Student ID → Locker Number

The system automatically determines the locker location.

### → Locker 51042 → Locker 21087 → Locker 7

The rule used to determine the locker is similar to a hash function.

## Hash Table

A Hash Table is a data structure that stores key-value pairs.

It uses a hash function to convert keys into array indexes.

### Structure:

### Index Value0 None1 None2 Apple3 None4 Banana5 Orange

When we insert a value, the hash function decides where to place it.

## Hash Function

A hash function converts a key into an index.

### Example hash function:

### index = key % table_size

### Example:

### table size = 10key = 23index = 23 % 10 = 3

So the element is stored at index 3.

## Hashing Example

### Keys:

### 152535

### Hash function:

### index = key % 10

### Results:

### % 10 = 525 % 10 = 535 % 10 = 5

All elements map to the same location.

This leads to a collision.

## What is Collision?

A collision occurs when two different keys produce the same hash index.

### Example:

### key1 = 15key2 = 25key3 = 35

### All map to:

### index = 5

Collision is unavoidable because the number of possible keys is much larger than the number of table indexes.

## Collision Handling Techniques

There are two main ways to resolve collisions.

- Separate Chaining

- Open Addressing

## Separate Chaining

In separate chaining, each hash table index stores a linked list of elements.

### Example:

### Index 5[15] → [25] → [35]

Instead of replacing values, we chain them together.

### Diagram:

### Hash Table0 →1 →2 →3 →4 →5 → 15 → 25 → 356 →7 →8 →9 →

This method uses linked lists to store multiple values.

## Separate Chaining Implementation

### Example in Python:

```py
class HashTable: def __init__(self, size): self.size = size self.table = [[] for _ in range(size)] def hash_function(self, key): return key % self.size def insert(self, key): index = self.hash_function(key) self.table[index].append(key)
```

### Example usage:

### ht = HashTable(10)ht.insert(15)ht.insert(25)ht.insert(35)print(ht.table)

## Open Addressing

Open addressing stores values directly inside the table.

When a collision occurs, the algorithm searches for another empty slot.

### Common techniques include:

- Linear probing

- Quadratic probing

- Double hashing

## Linear Probing

In linear probing, if a position is occupied, the algorithm checks the next index.

### Example:

### index = (hash + i) % table_size

### Example:

### Insert 15 → index 5Insert 25 → index 5 (occupied)Try index 6

### Result:

### Index 5 → 15Index 6 → 25

## Quadratic Probing

Instead of moving linearly, the algorithm moves in square jumps.

### Formula:

### index = (hash + i²) % table_size

### Example jumps:

### +1+4+9+16

This reduces clustering.

## Double Hashing

Double hashing uses two hash functions.

### Formula:

### index = (hash1(key) + i * hash2(key)) % table_size

This technique distributes elements more evenly across the table.

## Hashing in Python

Python dictionaries internally use hash tables.

### Example:

```py
data = { "name": "Alice", "age": 25}print(data["name"])
```

### Access time:

### O(1)

Similarly, sets also use hashing.

## Time Complexity

### Worst case (many collisions):

### O(n)

But good hash functions minimize this.

## Applications of Hashing

Hashing is widely used in real systems.

### Examples include:

### Password storage

### password → hash → stored in database

### Caching systems

### Example:

### RedisMemcached

### Databases

Indexes use hashing to speed up queries.

### Compilers

Symbol tables use hash tables.

## Common Mistakes

### Poor hash function

Bad hash functions create too many collisions.

### Example:

### hash(key) = 1

All keys go to same index.

### Small table size

Too many elements in small table cause clustering.

### Solution:

### resize hash table

### Ignoring collision handling

Every hash table implementation must handle collisions.

## Interview Traps

### Interviewers often ask:

- Implement a hash table

- Detect collisions

- Explain dictionary internals

- Design an LRU cache

- Explain hashing complexity

### Example question:

### Why is dictionary lookup O(1)?

### Expected answer:

Because keys are mapped directly to indexes using hashing.

## Practice Questions

- Implement a hash table using arrays.

- Implement collision handling using chaining.

- Implement linear probing.

- Explain how Python dictionaries work.

- Design a simple caching system using hashing.

## Mini Project

### URL Shortener System

Services like bit.ly use hashing to generate short links.

### Example:

```py
Original URLhttps://example.com/blog/python-tutorial
```

### Hash result:

### aB12X

### Short link:

### bit.ly/aB12X

The system stores the mapping in a hash table.

## Key Takeaways

Hashing converts keys into indexes for fast access.

### Key components:

- Hash function

- Hash table

- Collision handling

### Collision resolution methods include:

### Separate chainingLinear probingQuadratic probingDouble hashing

Hashing is one of the most important techniques in computer science because it allows constant-time data access, which powers modern systems like databases, caches, and programming language dictionaries.

## Summary

Hashing is a technique used to store and retrieve data quickly by converting a key into an index using a hash function. The index determines where the value should be stored in a hash table.

A hash table is a data structure that stores key–value pairs and allows very fast operations such as insertion, deletion, and search. Instead of scanning all elements, the hash function directly calculates the position where the data should be stored.

This function converts the key into a valid position in the table.

One important issue in hashing is collision. A collision occurs when two different keys produce the same index value in the hash table.

All three values map to the same location, creating a collision.

Separate Chaining stores multiple elements in the same index using a linked list.

Open Addressing finds another empty location in the table when a collision occurs. Common open addressing methods include linear probing, quadratic probing, and double hashing.

Python’s dictionary and set data structures are implemented using hash tables, which is why lookup operations are usually O(1) on average.

Hashing is widely used in many real-world systems such as databases, password storage, caching systems, symbol tables in compilers, and URL shorteners.

Although hashing provides very fast performance, its efficiency depends on having a good hash function and proper collision handling. Poor hashing strategies can lead to many collisions and reduce performance.

Understanding hashing is important because it enables constant-time data access, which is critical for building efficient software systems and solving many programming interview problems.

