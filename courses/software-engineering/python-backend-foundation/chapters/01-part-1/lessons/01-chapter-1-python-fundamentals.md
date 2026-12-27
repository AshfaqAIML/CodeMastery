---
lesson_id: PYTHON-BACKEND-FOUNDATION-CH01-L01
title: "Python Fundamentals"
chapter_id: PYTHON-BACKEND-FOUNDATION-CH01
course_id: PYTHON-BACKEND-FOUNDATION
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "python-backend-foundation"
original_slug: "chapter-1-python-fundamentals"
---

**Summary.** Backend systems are designed to process, store, and transfer data efficiently. Every request that hits your server (API call, database query, authentication check) involves data structures and memory operations.
**Prerequisites.** None recorded.

---

# Python Fundamentals

### Data Types, Mutability, Comprehensions & Memory Model

## Introduction (Why This Matters in Backend)

Backend systems are designed to process, store, and transfer data efficiently. Every request that hits your server (API call, database query, authentication check) involves data structures and memory operations.

### In real backend workflows:

- Client sends JSON → Python converts it into dict

- Database returns rows → stored as list of dicts

- Caching systems → depend on immutable keys (tuples, strings)

- High-traffic systems → require efficient memory handling

### 👉 This means:

- Choosing the wrong data type = slow system

- Not understanding mutability = unexpected bugs

- Ignoring memory behavior = hard-to-debug issues

### 👉 Interview Perspective:

- Almost every Python backend interview includes:

- Data types

- Mutability

- Memory model

- Comprehensions

This chapter builds your mental model of how Python actually works.

## Core Concepts

## Python Data Types (In-Depth Theory + Practice)

### Python is a dynamically typed, high-level language, meaning:

- You don’t declare variable types explicitly

- Types are determined at runtime

### Example:

### x = 10 # intx = "Ali" # now string

👉 Python stores everything as objects, not raw values.

### 🔹 List (Dynamic Array Structure)

A list is a resizable array of references to objects.

### Internal Working:

- Python lists do NOT store actual values

- They store pointers (references) to objects

- When list grows → Python allocates extra memory (over-allocation strategy)

### Example:

### numbers = [1, 2, 3]

### Memory concept:

### numbers → [ref → 1, ref → 2, ref → 3]

### Advanced Properties:

- Supports heterogeneous data

### data = [1, "Ali", 3.5, True]

- Supports slicing

```py
print(data[1:3])
```

- Supports negative indexing

```py
print(data[-1]) # last element
```

### Performance Insight:

- Append → O(1) (amortized)

- Insert at beginning → O(n)

### Backend Insight:

- Large lists → expensive operations

- Prefer generators for large data

### 🔹 Tuple (Immutable Data Container)

A tuple is an immutable sequence.

### Internal Behavior:

- Stored as fixed-size object

- No resizing → memory efficient

- Faster iteration than list

### Important Concept: Hashability

### Tuples can be used as dictionary keys because:

- They are immutable

- Their hash value does not change

```py
location = {(10, 20): "Office"}
```

### Nested Tuple:

### t = (1, [2, 3])

### 👉 Tuple is immutable, but inner list is mutable

### 👉 This is a common interview trap

### 🔹 Set (Hash-Based Collection)

A set is implemented using a hash table, similar to dictionary keys.

### Internal Mechanism:

- Each element → hashed

- Stored in bucket

- No order guarantee

### Example:

```py
s = {1, 2, 3}
```

### Important Properties:

- No duplicates

- Fast membership testing

### Mathematical Operations:

```py
a = {1, 2, 3}b = {2, 3, 4}print(a & b) # intersectionprint(a | b) # union
```

### Backend Insight:

- Useful for:

- Removing duplicates

- Permission checking

- Comparing datasets

### 🔹 Dictionary (Hash Map)

A dictionary is a mapping between keys and values, implemented using hashing.

### Internal Mechanism:

- Key → hash function

- Hash → memory index

- Value stored at that location

### Example:

```py
user = {"id": 1, "name": "Ali"}
```

### Important Properties:

- Keys must be immutable

- Values can be anything

### Collision Handling:

- If two keys have same hash → Python resolves internally

### Ordered Nature:

- Python 3.7+ → preserves insertion order

### Backend Insight:

- Dict is the most used structure

- Represents:

- JSON

- API payloads

- Database records

## Mutability vs Immutability (Deep Conceptual Understanding)

### 🔹 What is Mutability?

### Mutability means:

### 👉 Whether an object can change without changing its identity

### Example:

lst = [1, 2]id_before = id(lst)lst.append(3)id_after = id(lst)print(id_before == id_after) # True

### 👉 Same object modified

### 🔹 What is Immutability?

x = 10id_before = id(x)x = x + 5id_after = id(x)print(id_before == id_after) # False

### 👉 New object created

### 🔥 Why Python Uses Both?

- Mutable → flexibility

- Immutable → safety + performance

### 🔹 String Immutability

### s = "hello"s = s + " world"

### 👉 New string created (old not modified)

### 🔹 Benefits of Immutability:

- Thread-safe

- Can be hashed

- Safe in caching systems

### 🔹 Mutable Pitfalls (Important)

```py
a = [[1, 2]] * 3a[0][0] = 100print(a)
```

### 👉 Output: [[100, 2], [100, 2], [100, 2]]

### 👉 All inner lists share same reference

## List Comprehensions (Advanced Theory)

List comprehensions are based on functional programming concepts.

### Concept:

### Instead of writing loops, we express:

### 👉 “What we want” instead of “How to do it”

### Syntax Breakdown:

### [expression for item in iterable if condition]

### Execution Steps:

- Iterate over iterable

- Apply condition

- Apply transformation

- Store in new list

### Example:

### nums = [1, 2, 3, 4]result = [x*x for x in nums if x % 2 == 0]

### Performance Insight:

- Faster than loops (optimized internally)

- But avoid overly complex comprehensions

### Nested Comprehension (Advanced):

### matrix = [[1, 2], [3, 4]]flat = [num for row in matrix for num in row]

### Backend Insight:

- Used in:

- Data cleaning

- Response formatting

- Filtering

## Dictionary Comprehension (Deep Understanding)

### Concept:

### Used to create dictionaries dynamically

### Syntax:

```py
{key: value for item in iterable if condition}
```

### Example:

```py
nums = [1, 2, 3]square_map = {x: x*x for x in nums}
```

### Advanced Use:

```py
users = ["Ali", "Sara"]user_dict = {name: len(name) for name in users}
```

### Backend Use:

- Mapping IDs to objects

- Creating lookup tables

- Transforming API data

## Python Memory Model (Very Important Theory)

### 🔹 Everything is an Object

### In Python:

- Numbers → objects

- Strings → objects

- Lists → objects

### 🔹 Names vs Objects

### a = 10

### 👉 a is NOT the value

### 👉 a is a reference (label) pointing to object 10

### 🔹 Multiple References

### a = [1, 2]b = a

### 👉 Both point to same object

### 🔹 Object Identity

```py
print(id(a))
```

### 👉 Returns memory address

### 🔹 Garbage Collection

### Python automatically deletes objects when:

- No references remain

### 🔹 Reference Counting

Each object tracks how many references point to it.

### 🔹 Function Argument Passing

### Python uses:

### 👉 Pass-by-object-reference

```py
def update(x): x.append(10)data = [1, 2]update(data)
```

### 👉 Original list changes

### 🔹 Immutable Case:

```py
def update(x): x = x + 10a = 5update(a)print(a) # unchanged
```

### 🔥 Backend Insight:

- Mutable objects → can cause side effects

- Immutable → safer for APIs and caching

## Real-World Examples

### API Transformation

```py
users = [{"name": "Ali"}, {"name": "Sara"}]names = [u["name"] for u in users]
```

### Deduplication

### ids = [1, 2, 2, 3]unique = list(set(ids))

### Lookup Optimization

```py
users = {1: "Ali", 2: "Sara"}print(users.get(1))
```

## Code Patterns

### Counting

```py
words = ["a", "b", "a"]count = {}for w in words: count[w] = count.get(w, 0) + 1
```

### Flatten

### flat = [x for row in matrix for x in row]

## Common Mistakes

- Using list instead of set for lookup

- Mutable default arguments

- Confusing copy with reference

- Nested mutable objects inside tuple

- Overusing complex comprehensions

## Interview Questions with Answers

### Q: Why are dict and set fast?

### 👉 Because of hashing (O(1) operations)

### Q: What is Python memory model?

### 👉 Objects + references

### Q: Difference between == and is?

### 👉 == → value

### 👉 is → identity

### Q: Why tuple as key?

### 👉 Immutable + hashable

## Summary (Quick Revision)

- Python uses objects and references

- List → dynamic, mutable

- Tuple → immutable, hashable

- Set → unique, fast lookup

- Dict → key-value, core backend structure

- Mutable → same object changes

- Immutable → new object created

- Comprehensions → efficient data transformation

- Memory model:

- Variables → references

- Objects → stored in memory

