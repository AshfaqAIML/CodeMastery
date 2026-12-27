---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L09
title: "Top Python Interview Questions"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "python-backend-foundation"
original_slug: "chapter-9-top-python-interview-questions"
---

**Summary.** In backend interviews, companies don’t just test coding—they test your deep understanding of Python internals.
**Prerequisites.** None recorded.

---

# Top Python Interview Questions

### (GIL, Generators vs Iterators, Memory Management)

## Introduction (Why This Matters in Backend)

In backend interviews, companies don’t just test coding—they test your deep understanding of Python internals.

### Common topics:

- GIL (Global Interpreter Lock)

- Generators & Iterators

- Memory management

### 👉 These topics are:

- Frequently asked in interviews

- Critical for writing efficient backend code

- Important for performance optimization

### Real Backend Impact:

- Poor memory handling → crashes

- Wrong use of generators → slow APIs

- Misunderstanding GIL → wrong concurrency decisions

### 👉 If you master this:

- You stand out in interviews

- You write optimized code

- You understand how Python works internally

## Core Concepts

## GIL (Global Interpreter Lock)

### 🔹 What is GIL?

GIL is a lock that allows only one thread to execute Python bytecode at a time.

### Simple Explanation:

### Even if you create multiple threads:

### 👉 Only one thread runs at a time in Python

### Example:

```py
import threadingdef task(): for _ in range(1000000): passt1 = threading.Thread(target=task)t2 = threading.Thread(target=task)t1.start()t2.start()
```

### 👉 Threads do NOT run truly in parallel (CPU-bound tasks)

### Why GIL Exists?

- Simplifies memory management

- Prevents race conditions

- Makes Python easier to implement

### 🔥 Important Distinction:

### Backend Insight:

- Use async for I/O tasks

- Use multiprocessing for CPU-heavy tasks

## Iterators (Core Concept)

### 🔹 What is an Iterator?

### An iterator is an object that:

- Returns elements one by one

- Uses __iter__() and __next__()

### Example:

### nums = [1, 2, 3]it = iter(nums)print(next(it)) # 1print(next(it)) # 2

### Key Idea:

- Data is accessed sequentially

- No need to store all data at once

### Backend Use:

- Streaming data

- Processing large datasets

## Generators (Memory Efficient)

### 🔹 What is Generator?

A generator is a function that yields values one at a time.

### Example:

```py
def count(n): for i in range(n): yield igen = count(3)print(next(gen)) # 0print(next(gen)) # 1
```

### Key Difference from Function:

- Uses yield instead of return

- Maintains state between calls

### Memory Advantage:

### List:

### nums = [i for i in range(1000000)]

### Generator:

### nums = (i for i in range(1000000))

### 👉 Generator uses much less memory

### Backend Use Cases:

- Streaming APIs

- Reading large files

- Lazy evaluation

## Generator vs Iterator

## Memory Management in Python

### 🔹 How Python Manages Memory?

### Python uses:

- Reference counting

- Garbage collection

### Reference Counting:

### Each object has a reference count

### a = [1, 2]b = a

### 👉 Reference count increases

### When count = 0:

### 👉 Object is deleted

### Garbage Collection:

### Handles:

- Cyclic references

```py
import gcgc.collect()
```

### Backend Insight:

- Avoid memory leaks

- Clean unused objects

- Use generators for large data

## Memory Optimization Techniques

### Use Generators Instead of Lists

### (i for i in range(1000000))

### Avoid Unnecessary Copies

### b = a # reference, not copy

### Use Built-in Functions

- Faster

- Optimized

### Use slots (Advanced)

```py
class User: __slots__ = ["name", "age"]
```

### 👉 Reduces memory usage

## Real-World Examples

### Example 1: File Streaming

```py
def read_file(file): for line in file: yield line
```

### Example 2: Large Data Processing

```py
def process_data(): for i in range(1000000): yield i * 2
```

### Example 3: API Pagination

```py
def get_pages(): for i in range(5): yield f"Page {i}"
```

### Example 4: Memory Efficient Loop

### for num in (i for i in range(1000)): print(num)

## Code Examples (Important Patterns)

### Pattern 1: Custom Iterator

```py
class Counter: def __init__(self, n): self.n = n self.i = 0 def __iter__(self): return self def __next__(self): if self.i < self.n: self.i += 1 return self.i raise StopIteration
```

### Pattern 2: Generator Pipeline

```py
def square(nums): for n in nums: yield n * n
```

### Pattern 3: Lazy Evaluation

### nums = (i*i for i in range(10))

### Pattern 4: Memory Safe Processing

```py
def process(stream): for item in stream: yield item
```

## Common Mistakes

### ❌ Thinking threads run in parallel (GIL issue)

### ❌ Using list instead of generator for large data

### ❌ Not understanding yield vs return

### ❌ Memory leaks due to references

### ❌ Not using lazy evaluation

## Interview Questions with Answers

### Q1: What is GIL?

### Lock that allows only one thread to execute Python code at a time

### Q2: Does GIL affect all programs?

### Only CPU-bound programs

### Q3: What is iterator?

### Object that returns elements one by one

### Q4: What is generator?

### Function that yields values lazily

### Q5: Difference between list and generator?

- List → stores all values

- Generator → generates on demand

### Q6: What is yield?

### Keyword that returns value and pauses function

### Q7: How Python manages memory?

- Reference counting

- Garbage collection

### Q8: When to use generator?

- Large data

- Streaming

- Memory optimization

## Summary (Quick Revision)

- GIL → one thread at a time

- Use:

- async → I/O tasks

- multiprocessing → CPU tasks

- Iterator → sequential access

- Generator → memory efficient

- yield → pauses function

- Python memory:

- reference counting

- garbage collection

- Optimize using:

- generators

- lazy evaluation

