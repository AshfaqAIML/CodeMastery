---
lesson_id: DATA-STRUCTURES-CH04-L05
title: "When Lists Win"
chapter_id: DATA-STRUCTURES-CH04
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 45
order: 5
---

# When Lists Win

## The honest comparison

Linked lists are sometimes introduced as the answer to array insertion costs. That is incomplete. A linked list can insert after a node in O(1), but first finding that node may take O(n). Arrays often have better locality and less per-element overhead. Choose based on the complete workload.

## Learning objectives

- Compare arrays and linked lists by operation.
- Explain the condition behind constant-time insertion and deletion.
- Identify workloads where lists may be appropriate.
- Recognise when a deque or array is a better choice.
- Defend a choice using complexity, memory and practical constraints.

## Complexity comparison

| Operation | Dynamic array | Singly linked | Doubly linked |
|---|---:|---:|---:|
| Access by index | O(1) | O(n) | O(n) |
| Search by value | O(n) | O(n) | O(n) |
| Prepend | O(n) | O(1) | O(1) |
| Append | O(1) amortised | O(1) with tail | O(1) with tail |
| Insert after known node | O(n) shifts | O(1) | O(1) |
| Remove known node | O(n) shifts | Needs predecessor | O(1) |
| Traverse | O(n) | O(n) | O(n) |
| Link fields | None per item in classic model | One | Two |

A singly linked list can remove a node in O(1) when its predecessor is already known. A doubly linked list can unlink a known node because it stores the previous link. Neither offers O(1) search by value.

## Where lists may win

Suppose an application already holds a reference to the current node and repeatedly inserts immediately before or after it. A doubly linked list can reconnect neighbouring nodes without shifting an array suffix.

![Array insertion shifts a suffix; linked insertion changes neighbouring references.](./10-array-versus-linked-insertion.svg)

The advantage is conditional: the application must already have the node reference. Allocation cost, cache behaviour and memory overhead still matter.

## Where arrays often win

- Frequent access by numeric position.
- Large sequential scans.
- Compact storage and predictable layout.
- Append-heavy workloads supported by a dynamic array.
- Small collections where shifting a few elements is inexpensive.

## Consider a deque

A **deque** (double-ended queue) supports adding and removing at both ends. If that is the actual requirement, a deque is often preferable to implementing a linked list yourself. Python provides collections.deque; C++ provides std::deque. Their internal layouts are implementation-specific.

~~~python
from collections import deque
tasks = deque(["review", "test"])
tasks.appendleft("urgent")
tasks.append("release")
first = tasks.popleft()
last = tasks.pop()
print(first, last)
~~~

## Decision process

1. Frequent direct indexing? Prefer an array-like structure.
2. Repeated full scans? Arrays often have better locality.
3. Operations at both ends? Consider a deque.
4. Stable node references and local relinking? A linked list may fit.
5. Need to remove a known arbitrary node in constant time? A doubly linked list may help.
6. Small collection? Prefer the simplest structure unless measurement shows a bottleneck.
7. Need reference stability? Check the language container's exact guarantees.

## Benchmark fairly

A useful benchmark uses equivalent input, includes position-finding when the real workload requires it, tests several sizes, separates construction from the measured operation, repeats runs and reports a robust statistic. Big-O describes growth, not guaranteed wall-clock speed.

A linked list may follow many scattered references and suffer cache misses. An array may shift values but do so in an optimised contiguous block. Measure the actual workload rather than selecting a winner from one complexity row.

## Exercises

1. A program repeatedly reads item 500,000. Which structure is natural?
2. A scheduler adds and removes jobs at both ends. What should you consider?
3. An editor holds node references and frequently inserts next to the current node. Which structure may help?
4. Why is “linked-list insertion is O(1)” incomplete?
5. Design a fair benchmark for insertion after a known position.

**Answer guidance:** Use a dynamic array for repeated indexed access; consider a deque for both ends; consider a doubly linked list for local relinking around known nodes. A fair benchmark must state whether locating the insertion point is included.

## Common mistakes

- Choosing a linked list because it sounds more advanced.
- Ignoring search cost before insertion.
- Ignoring memory overhead and cache locality.
- Confusing a deque with a linked list.
- Assuming all language libraries use the same implementation.
- Benchmarking only one input size.

## Summary and terminology

Linked lists can win when a program already has node references and frequently performs local insertion or deletion. Arrays usually win for indexing and scans; deques often fit operations at both ends.

| Term | Meaning |
|---|---|
| Workload | Actual operations and their frequency |
| Deque | Double-ended queue |
| Stable reference | Reference remaining valid under specified modifications |
| Local insertion | Insertion near an already identified node |
| Cache miss | Requested data is absent from a cache level |
| Iterator invalidation | Modification makes an iterator/reference unusable |
| Amortised cost | Average cost over a sequence, accounting for occasional expensive work |

## Chapter knowledge check

1. Give one situation where a doubly linked list is useful.
2. Why is array indexing O(1) but linked indexing O(n)?
3. What condition makes linked insertion O(1)?
4. When might a deque be preferable?
5. Name two reasons arrays may outperform lists during traversal.
6. What must a fair insertion benchmark include?
7. Which structure suits a fixed-size grid and why?

## Further reading

- Python list and deque: https://docs.python.org/3/library/collections.html
- C++ containers: https://en.cppreference.com/w/cpp/container
- Open Data Structures: https://opendatastructures.org/
