---
lesson_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01-L11
title: "Hashing"
chapter_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN-CH01
course_id: ADVANCED-BACKEND-AND-SYSTEM-DESIGN
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 11
tags: "advanced-backend-and-system-design"
original_slug: "chapter-11-hashing"
---

**Summary.** Hashing is one of the most powerful and frequently used concepts in backend development.
**Prerequisites.** None recorded.

---

# Hashing

### (Hash Maps, Sets, Collision Handling, LRU Cache, Backend Use Cases)

## Introduction (Why This Matters in Backend)

Hashing is one of the most powerful and frequently used concepts in backend development.

### 🔹 Where Hashing is Used?

- Caching (Redis)

- Databases (Indexing)

- Authentication (tokens)

- Fast lookups

### 🔹 Interview Reality:

### Many problems can be optimized using:

### 👉 Hash Maps

### 🔹 Example Problem:

### Find duplicate in array

### ❌ Brute force → O(n²)

### ✅ Hashing → O(n)

### 👉 If you master hashing:

- You write efficient code

- You optimize performance

- You solve interview questions easily

## Core Concepts

## What is Hashing?

### Hashing = mapping data → index

### 🔹 Example:

### "Ali" → hash → 5

### 🔹 Purpose:

- Fast lookup

- Efficient storage

## Hash Map (Dictionary)

### 🔹 What is Hash Map?

### Key → Value store

### Example:

```text
user = { "name": "Ali", "age": 25}
```

### 🔹 Operations:

### Backend Insight:

- Used everywhere

## Hash Set

### 🔹 What is Set?

### Stores unique values

### Example:

```text
s = {1, 2, 3}
```

### 🔹 Use:

- Remove duplicates

- Membership check

## Collision Handling

### 🔹 What is Collision?

### Two keys → same hash

### Example:

### "Ali" → 5 "Sara" → 5

### 🔹 Solutions:

### Chaining

### Store multiple values

### Open Addressing

### Find another slot

### Backend Insight:

- Handled internally in Python

## Common Hashing Patterns

### 🔹 1. Frequency Count

### from collections import CounterCounter([1,2,2,3])

### 🔹 2. Two Sum Problem

```py
def two_sum(arr, target): seen = {} for num in arr: if target - num in seen: return True seen[num] = True
```

### 🔹 3. Duplicate Detection

```py
def has_duplicate(arr): return len(arr) != len(set(arr))
```

## LRU Cache (Very Important)

### 🔹 What is LRU Cache?

### Least Recently Used cache

### 👉 Removes least used item

### Example:

### Capacity = 2

### Put A, Put B → Cache full Access A Put C → Remove B

### 🔹 Implementation:

from collections import OrderedDictclass LRUCache: def __init__(self, capacity): self.cache = OrderedDict() self.capacity = capacity def get(self, key): if key not in self.cache: return -1 self.cache.move_to_end(key) return self.cache[key] def put(self, key, value): if key in self.cache: self.cache.move_to_end(key) self.cache[key] = value if len(self.cache) > self.capacity: self.cache.popitem(last=False)

### Backend Insight:

- Used in Redis

- Used in caching systems

## Hashing vs Array

## Real Backend Use Cases

### 🔹 Caching:

### cache[user_id] = data

### 🔹 Authentication:

### token_map[token] = user

### 🔹 Counting Requests:

### requests[user] += 1

### 🔹 Database Indexing:

### Uses hashing internally

## Real-World Examples

### Example 1: Frequency Count

### Counter("hello")

### Example 2: Duplicate Check

### set(arr)

### Example 3: Cache

### cache[key] = value

### Example 4: LRU Cache

### LRUCache(2)

## Code Examples (Important Patterns)

### Pattern 1: Hash Map

### dict()

### Pattern 2: Set

### set()

### Pattern 3: Counter

### Counter()

### Pattern 4: LRU

### OrderedDict()

## Common Mistakes

### ❌ Not using hash map

### ❌ Ignoring collisions

### ❌ Using brute force

### ❌ Not understanding LRU

### ❌ Confusing set vs list

## Interview Questions with Answers

### Q1: What is hashing?

### Mapping key to index

### Q2: What is hash map?

### Key-value store

### Q3: What is collision?

### Same hash index

### Q4: How to handle collision?

### Chaining

### Q5: What is LRU cache?

### Remove least used item

### Q6: Why hashing is fast?

### O(1) operations

### Q7: Hash map vs set?

### Key-value vs unique values

### Q8: Backend use of hashing?

### Caching, indexing

## Summary (Quick Revision)

- Hashing = fast lookup

- Use:

- dict

- set

- Patterns:

- frequency count

- two sum

- LRU cache = important

### 👉 Master hashing =

### ✔ Efficient backend code

### ✔ Fast problem solving

### ✔ Interview success 🚀

### (Hash Maps, Sets, Collision Handling, LRU Cache, Backend Use Cases)

## Introduction (Why This Matters in Backend)

Hashing is one of the most powerful and frequently used concepts in backend development.

### 🔹 Where Hashing is Used?

- Caching (Redis)

- Databases (Indexing)

- Authentication (tokens)

- Fast lookups

### 🔹 Interview Reality:

### Many problems can be optimized using:

### 👉 Hash Maps

### 🔹 Example Problem:

### Find duplicate in array

### ❌ Brute force → O(n²)

### ✅ Hashing → O(n)

### 👉 If you master hashing:

- You write efficient code

- You optimize performance

- You solve interview questions easily

## Core Concepts

## What is Hashing?

### Hashing = mapping data → index

### 🔹 Example:

### "Ali" → hash → 5

### 🔹 Purpose:

- Fast lookup

- Efficient storage

## Hash Map (Dictionary)

### 🔹 What is Hash Map?

### Key → Value store

### Example:

```text
user = { "name": "Ali", "age": 25}
```

### 🔹 Operations:

### Backend Insight:

- Used everywhere

## Hash Set

### 🔹 What is Set?

### Stores unique values

### Example:

```text
s = {1, 2, 3}
```

### 🔹 Use:

- Remove duplicates

- Membership check

## Collision Handling

### 🔹 What is Collision?

### Two keys → same hash

### Example:

### "Ali" → 5 "Sara" → 5

### 🔹 Solutions:

### Chaining

### Store multiple values

### Open Addressing

### Find another slot

### Backend Insight:

- Handled internally in Python

## Common Hashing Patterns

### 🔹 1. Frequency Count

### from collections import CounterCounter([1,2,2,3])

### 🔹 2. Two Sum Problem

```py
def two_sum(arr, target): seen = {} for num in arr: if target - num in seen: return True seen[num] = True
```

### 🔹 3. Duplicate Detection

```py
def has_duplicate(arr): return len(arr) != len(set(arr))
```

## LRU Cache (Very Important)

### 🔹 What is LRU Cache?

### Least Recently Used cache

### 👉 Removes least used item

### Example:

### Capacity = 2

### Put A, Put B → Cache full Access A Put C → Remove B

### 🔹 Implementation:

from collections import OrderedDictclass LRUCache: def __init__(self, capacity): self.cache = OrderedDict() self.capacity = capacity def get(self, key): if key not in self.cache: return -1 self.cache.move_to_end(key) return self.cache[key] def put(self, key, value): if key in self.cache: self.cache.move_to_end(key) self.cache[key] = value if len(self.cache) > self.capacity: self.cache.popitem(last=False)

### Backend Insight:

- Used in Redis

- Used in caching systems

## Hashing vs Array

## Real Backend Use Cases

### 🔹 Caching:

### cache[user_id] = data

### 🔹 Authentication:

### token_map[token] = user

### 🔹 Counting Requests:

### requests[user] += 1

### 🔹 Database Indexing:

### Uses hashing internally

## Real-World Examples

### Example 1: Frequency Count

### Counter("hello")

### Example 2: Duplicate Check

### set(arr)

### Example 3: Cache

### cache[key] = value

### Example 4: LRU Cache

### LRUCache(2)

## Code Examples (Important Patterns)

### Pattern 1: Hash Map

### dict()

### Pattern 2: Set

### set()

### Pattern 3: Counter

### Counter()

### Pattern 4: LRU

### OrderedDict()

## Common Mistakes

### ❌ Not using hash map

### ❌ Ignoring collisions

### ❌ Using brute force

### ❌ Not understanding LRU

### ❌ Confusing set vs list

## Interview Questions with Answers

### Q1: What is hashing?

### Mapping key to index

### Q2: What is hash map?

### Key-value store

### Q3: What is collision?

### Same hash index

### Q4: How to handle collision?

### Chaining

### Q5: What is LRU cache?

### Remove least used item

### Q6: Why hashing is fast?

### O(1) operations

### Q7: Hash map vs set?

### Key-value vs unique values

### Q8: Backend use of hashing?

### Caching, indexing

## Summary (Quick Revision)

- Hashing = fast lookup

- Use:

- dict

- set

- Patterns:

- frequency count

- two sum

- LRU cache = important

### 👉 Master hashing =

### ✔ Efficient backend code

### ✔ Fast problem solving

### ✔ Interview success 🚀

