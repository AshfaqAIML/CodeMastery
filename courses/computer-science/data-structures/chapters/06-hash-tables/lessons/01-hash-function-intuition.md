---
lesson_id: DATA-STRUCTURES-CH06-L01
title: "Hash Function Intuition"
chapter_id: DATA-STRUCTURES-CH06
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 65
order: 1
---

# Hash Function Intuition

## Why lookup needs a shortcut

Imagine a library with thousands of books. Searching every shelf one by one works, but a catalogue that sends you directly to a likely shelf is faster. A **hash table** uses a similar idea: a **hash function** transforms a key into a number that helps choose where to store or find its value.

A hash table does not magically guarantee constant time. It aims for average O(1) lookup when keys are distributed well and the table is kept at a suitable load. Poor hashing or many collisions can make operations much slower.

## Learning objectives

- Explain a hash table, key, value, hash function and bucket.
- Convert a hash value into a valid table index.
- Explain determinism, distribution and collisions.
- Understand why equal keys must hash equally.
- Test a simple hash function without confusing it with a secure cryptographic hash.

## From key to bucket

A **key** identifies an entry; its associated **value** is the information stored for that key. A **bucket** is a position in the table. The hash function computes a hash code, then an index calculation maps that code into the table's range.

![A key is transformed into a hash code and then a valid bucket index.](./01-key-to-bucket.svg)

For a table with capacity m, a simple index rule is:

\[
index = hash(key) \bmod m
\]

For example, if the hash code is 47 and capacity is 10, the index is 7. The remainder operation keeps the index between 0 and 9.

## What makes a useful hash function?

1. **Deterministic:** the same key must produce the same hash during the table's operation.
2. **Consistent with equality:** if two keys compare equal, they must have equal hashes.
3. **Good distribution:** different keys should spread across buckets rather than crowding a few.
4. **Efficient:** hashing should not cost more than the lookup it is meant to accelerate.
5. **Stable key behaviour:** a key must not change in a way that changes its hash while stored.

Different keys may produce the same hash or index. This is a **collision**, not necessarily a bug. Collision-handling strategies are the subject of the next lesson.

## A deliberately simple string hash

The following educational function adds character codes. It is deterministic but weak: anagrams such as "ab" and "ba" have the same total.

~~~python
def simple_hash(text):
    total = 0
    for character in text:
        total += ord(character)
    return total

def bucket_index(text, capacity):
    if capacity <= 0:
        raise ValueError("capacity must be positive")
    return simple_hash(text) % capacity

print(simple_hash("cat"))
print(bucket_index("cat", 11))
assert simple_hash("ab") == simple_hash("ba")
~~~

The example intentionally demonstrates a weakness. A real hash function should mix character positions and values much more effectively. Never use this teaching function for security, passwords or production hash tables.

## Python's built-in hash

Python provides hash(value) for objects that are hashable. Its output is suitable for in-process hash-based collections, not as a persistent identifier. Hashes of strings are normally randomised between separate Python processes. Do not save a Python string hash to a database and expect it to remain the same after restarting the program.

~~~python
print(hash("data structures"))
print(hash(42))
~~~

A **hashable** object has a hash value that remains stable during its lifetime and supports equality comparison. Immutable values such as integers and strings are commonly hashable. A mutable list is not hashable because its contents can change.

## Worked example

Use capacity 7 and the teaching hash that adds character codes.

- "a" has code 97, so its index is 97 mod 7 = 6.
- "b" has code 98, so its index is 98 mod 7 = 0.
- "h" has code 104, so its index is 104 mod 7 = 6.

The keys "a" and "h" land in the same bucket. That is a collision. The table needs a strategy to keep both entries.

## Complexity perspective

Hash computation costs O(k) for a key containing k characters. Once a bucket is known, the expected lookup cost can be O(1) under good distribution and controlled load. Worst-case lookup can be O(n) if n keys gather in one bucket or one probe chain.

| Operation | Expected | Worst case |
|---|---:|---:|
| Compute hash of fixed-size key | O(1) | O(1) |
| Hash a string of length k | O(k) | O(k) |
| Table lookup | O(1) | O(n) |
| Table insertion | O(1) amortised | O(n) or more during resize |

## Exercises

1. For capacity 8, calculate the bucket for hash codes 19, 24 and 31.
2. Explain why a deterministic hash is important.
3. Give an example of two different keys that collide under the simple sum hash.
4. Why should a Python string hash not be used as a permanent database ID?
5. Explain the relationship between equality and hashing.
6. Write a function that reports the bucket index for a list of strings.

**Answer guidance:** The indices in Exercise 1 are 3, 0 and 7. "ab" and "ba" collide under the simple sum function. Equal keys must always have equal hashes; unequal keys are allowed to collide.

## Common mistakes

- Assuming different keys always have different hashes.
- Treating a hash code as a final table index without range reduction.
- Assuming average O(1) is a worst-case guarantee.
- Using mutable keys whose hash can change after insertion.
- Using Python's built-in hash as a persistent ID or cryptographic digest.
- Believing a simple sum of character codes is a production-quality hash.

## Summary and terminology

A hash function turns a key into a number used to select a bucket. A good hash function is deterministic, consistent with equality, efficient and well distributed. Collisions are inevitable in finite tables and must be handled.

| Term | Meaning |
|---|---|
| Hash table | Structure that stores key-value entries using computed locations |
| Key / value | Identifier / associated data |
| Hash function | Function that maps a key to a hash code |
| Hash code | Number produced by the hash function |
| Bucket | Table position that can hold one or more entries |
| Collision | Two keys map to the same hash or bucket |
| Hashable | Object with stable hashing and equality behaviour |

## Knowledge check

1. What does a hash function produce?
2. How does modulo help produce a table index?
3. Can two different keys have the same hash?
4. What must be true when two keys compare equal?
5. Why can a poorly distributed hash function make lookup slow?
6. Why is Python hash("text") not a persistent identifier?

## Further reading

- Python data model — hashing: https://docs.python.org/3/reference/datamodel.html#object.__hash__
- Python built-in hash: https://docs.python.org/3/library/functions.html#hash
- Open Data Structures: https://opendatastructures.org/
