---
lesson_id: DATA-STRUCTURES-CH03-L01
title: "Array Mechanics and Indexing"
chapter_id: DATA-STRUCTURES-CH03
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 45
order: 1
tags: "arrays,indexing,memory-address,iteration"
---

**Summary.** Understand array positions, zero-based indexing, address arithmetic, bounds, traversal, updates, insertions and deletions.

**Prerequisites.** Chapter 2 — Complexity Foundations.

# Array Mechanics and Indexing

## Why arrays matter

Imagine a row of numbered lockers. If you know a locker's number, you can go directly to it. An **array** is similar: it stores an ordered sequence and lets a program identify an element by its position, called an **index**.

Arrays are used in image buffers, tables, strings, game boards and many other structures. Understanding their strengths and costs gives you a foundation for later data-structure topics.

## What an array is

In the classic low-level model, an array stores elements in an ordered sequence, each with an index. Its elements occupy a contiguous memory block: one uninterrupted region, like seats in one row rather than chairs scattered across different rooms.

The number of stored elements is its **length**. In a conventional array of fixed-size elements, the address of an element can be calculated from the base address and index.

Different languages expose different array-like structures. A C-style array has a fixed size; C++ std::vector can grow; Python list is a dynamic array of object references. Their interfaces may look similar, but their internal representations are not identical.

## Zero-based indexing

| Index | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Score | 72 | 85 | 91 | 68 | 77 |

In zero-based indexing, the first element is at index 0. For an array of length n, valid indices are 0 through n - 1. For length 5, index 4 is valid and index 5 is outside the array.

An index is an offset: index 0 means no movement from the first element.

## Address arithmetic

**address(i) = base address + i × element size**

The base address is the location of the first element. The element size is the number of bytes occupied by one element.

Suppose the base address is 1,000, each element occupies 4 bytes, and you need index 3.

1. Offset = 3 × 4 = 12 bytes.
2. Address = 1,000 + 12 = 1,012.
3. Index 3 begins at address 1,012 in this simplified model.

![Five contiguous array elements with index labels and addresses; index three is calculated as base plus three element widths.](./01-array-index-address.svg)

This direct calculation explains why indexed access is O(1) in the usual array model. O(1) describes growth, not a promise of one machine instruction or a fixed number of nanoseconds.

## Access, update and traversal

Access reads a value at a known position. Update replaces it.

~~~python
scores = [72, 85, 91, 68, 77]
print(scores[2])       # 91
scores[2] = 95
print(scores)          # [72, 85, 95, 68, 77]
~~~

Both operations use a known index, so they are O(1) for a conventional array-like sequence.

**Traversal** means visiting elements systematically. A complete traversal of n elements is O(n).

~~~python
for index in range(len(scores)):
    print(index, scores[index])
~~~

If the index is not needed, iterate over values directly.

## Insertion and deletion require movement

Start with [10, 20, 30, 40]. Insert 15 at index 1.

1. Make room at index 1.
2. Move 40 one position right.
3. Move 30 one position right.
4. Move 20 one position right.
5. Write 15 into index 1.

The result is [10, 15, 20, 30, 40]. In the worst case, many elements move, so insertion near the beginning is O(n).

Deletion has the opposite effect. Removing an item leaves a gap, and later elements shift left to preserve consecutive positions. This is also O(n) in the worst case.

![Array insertion shifts later elements right to open a slot; deletion shifts later elements left to close a gap.](./02-array-shifting.svg)

Appending to a fixed array is possible only when a free slot exists. A dynamic array manages spare capacity and occasional resizing; Chapter 2 introduced the amortised idea, and Lesson 3 implements it.

## Bounds and safe indexing

An **out-of-bounds access** uses a position outside the valid index range. For an array of length 5, indices 0 and 4 are valid; index 5 is not.

Negative-index behaviour varies by language: Python treats -1 as the final element, while C++ vector indexing with a negative value is invalid.

~~~python
def safe_get(values, index):
    if index < 0 or index >= len(values):
        return None
    return values[index]

numbers = [12, 24, 36]
print(safe_get(numbers, 1))  # 24
print(safe_get(numbers, 3))  # None
~~~

Returning None is one possible API policy. Another design may raise an exception. Define and document the behaviour.

## Operation costs

| Operation | Typical cost | Reason |
|---|---:|---|
| Read by index | O(1) | Direct position calculation |
| Update by index | O(1) | Locate and replace |
| Traverse all elements | O(n) | Visit every element |
| Search unsorted array | O(n) | May inspect every element |
| Insert at front or middle | O(n) | Shift later elements |
| Delete at front or middle | O(n) | Shift later elements |
| Dynamic-array append | O(1) amortised | Occasional resize spread across appends |

## Python and C++ examples

~~~python
values = [10, 20, 30]
values.append(40)
values[1] = 25
print(values[0])
~~~

~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> values{10, 20, 30};
    values.push_back(40);
    values[1] = 25;
    std::cout << values[0] << '\n';
}
~~~

C++ vector stores elements contiguously and manages capacity. A CPython list stores references to Python objects in a dynamic array. Similar syntax does not mean identical internal storage.

## Practical exercise

Use [14, 28, 35, 49, 56, 63].

1. State its length and valid indices.
2. What is stored at index 3?
3. If the base address is 2,000 and each element occupies 8 bytes, calculate the address of index 4.
4. Change index 2 to 40 and show the result.
5. Insert 30 at index 2 and show the result.
6. Delete index 4 from the original array and show the result.
7. Explain why reading index 4 is O(1) but inserting at index 2 is O(n) worst case.

### Answer guidance

1. Length 6; valid indices 0–5.
2. 49.
3. 2,000 + (4 × 8) = 2,032.
4. [14, 28, 40, 49, 56, 63].
5. [14, 28, 30, 35, 49, 56, 63].
6. [14, 28, 35, 49, 63].
7. Access calculates the position directly; insertion may shift the suffix.

## Common mistakes

- Starting at index 1 in a zero-indexed language.
- Treating length as the final valid index.
- Assuming insertion is as cheap as access.
- Assuming all languages handle negative indices identically.
- Confusing a dynamic array's length with capacity.
- Applying a simplified address formula to every high-level object representation.

## Summary

An array stores an ordered sequence and identifies elements by index. In a conventional contiguous model, an element's address is calculated from the base address, index and element size. Reading and updating a known position are O(1); traversal and unsorted search are O(n); insertion and deletion near the beginning may be O(n) because elements shift.

## Key terminology

| Term | Meaning |
|---|---|
| Array | Ordered sequence accessed by position |
| Element | One stored value |
| Index | Position number identifying an element |
| Zero-based indexing | First position is numbered 0 |
| Length | Number of live elements |
| Base address | Address of the first element |
| Element size | Bytes occupied by one element |
| Offset | Distance from a starting position |
| Contiguous | Stored in one uninterrupted region |
| Traversal | Visiting elements systematically |
| Out of bounds | Referring to an invalid position |
| Capacity | Number of elements storage can hold |

## Knowledge check

1. Why does a length-n zero-indexed array end at n - 1?
2. Calculate the address of index 6 if base address is 4,000 and element size is 2 bytes.
3. Why is indexing O(1)?
4. Why can front insertion be O(n)?
5. Explain length versus capacity.
6. Why should code not assume negative indices behave the same in Python and C++?

## Further reading

- Python sequence types: https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range
- C++ std::vector: https://en.cppreference.com/w/cpp/container/vector
- Open Data Structures: https://opendatastructures.org/


## Visual Learning Lab

The following original diagrams reinforce the lesson concepts. They are embedded as portable relative SVG assets so they render in GitHub Markdown and can be resolved by the later website importer.

![Concept diagram for 01 array mechanics and indexing](01-index-address.svg)

![Worked visual model for 01 array mechanics and indexing](01-array-access-update.svg)

![Operation and layout illustration for 01 array mechanics and indexing](01-insertion-deletion-shifts.svg)

**Interactive experiment:** [Open the Arrays in Depth 3D lab](../arrays-3d-lab.html). Array addressing, direct access and the movement required for insertion or deletion. The lab uses a Three.js CDN for its 3D view; the static SVGs and lesson explanations remain available if the external library cannot load.
