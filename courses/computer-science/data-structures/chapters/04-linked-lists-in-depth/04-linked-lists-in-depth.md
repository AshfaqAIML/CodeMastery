---
chapter_id: DATA-STRUCTURES-CH04
chapter_number: 4
title: "Linked Lists in Depth"
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
order: 4
---

# Chapter 4 — Linked Lists in Depth

## Chapter Overview

This chapter studies linked structures: collections made from separate nodes connected by references. Learners build singly and doubly linked lists, trace pointer updates, practise reversal and slow/fast algorithms, use sentinels to simplify boundaries, and make evidence-based choices between lists, arrays and deques.

## Why This Chapter Matters

Arrays provide direct indexed access, but insertion near the beginning or middle may require shifting many elements. Linked lists take a different approach: each node stores links to neighbouring nodes, so local insertion and removal can change references instead of moving a suffix. This flexibility comes with trade-offs—extra memory, sequential access and potentially weaker cache locality. Understanding both sides prevents simplistic claims such as “linked lists are always faster for insertion.”

## Learning Objectives

By the end of this chapter, learners should be able to:

- Implement traversal, search, insertion and deletion in a singly linked list and trace every reference update.
- Explain head, tail, null, node identity and the condition behind O(1) insertion.
- Implement a doubly linked list and preserve forward/backward invariants.
- Reverse a singly linked list and find its middle using slow and fast references.
- Detect a cycle and locate its entry using Floyd's algorithm.
- Use dummy-head and circular sentinels to simplify boundary handling.
- Test empty, singleton, duplicate, missing-value and boundary cases.
- Compare arrays, linked lists and deques using workload, complexity, memory and locality.

## Prerequisites

Chapter 3 — Arrays and Dynamic Arrays. Learners should understand Big-O, references at a conceptual level, traversal, and basic Python. C++ examples introduce pointers and manual memory ownership carefully.

## Chapter Concepts

- Nodes, references, pointers, head, tail and null.
- Singly linked lists and forward traversal.
- Insert, delete, search and indexed access.
- Doubly linked lists and reciprocal links.
- Pointer reversal, slow/fast pointers and cycle detection.
- Dummy-head and circular sentinel nodes.
- Structural invariants and edge-case testing.
- Array/list/deque trade-offs, cache locality and workload analysis.

## Lessons

1. [Singly Linked Lists from Scratch](./lessons/01-singly-linked-lists-from-scratch.md) — **completed**
2. [Doubly Linked Lists](./lessons/02-doubly-linked-lists.md) — **completed**
3. [List Algorithms: Reversal, Middle and Cycles](./lessons/03-list-algorithms-reversal-middle-and-cycles.md) — **completed**
4. [Sentinels and Edge Cases](./lessons/04-sentinels-and-edge-cases.md) — **completed**
5. [When Lists Win](./lessons/05-when-lists-win.md) — **completed**

## Practical Activities

1. Implement a singly linked list with append, prepend, search, insertion after a known value and deletion.
2. Trace every reference change on paper before running the code.
3. Implement a doubly linked list and verify forward and backward traversal.
4. Reverse a list in place and test empty, singleton, odd and even lengths.
5. Create a cycle deliberately, detect it and find its entry.
6. Implement a dummy-head list and check its invariants after each mutation.
7. Compare a dynamic array, linked list and deque for realistic workloads.

## Chapter Knowledge Check

A learner has mastered this chapter when they can:

- Draw a singly linked node and explain what null means.
- Explain why a linked list has O(n) indexed access.
- State when insertion after a node is O(1), and include search cost when the node must first be found.
- Correctly update head and tail when inserting or deleting boundary nodes.
- Explain the four-link update for insertion into a doubly linked list.
- Verify reciprocal next/prev invariants.
- Reverse a list without losing the unprocessed suffix.
- Explain which middle is returned for an even-length list.
- Detect a cycle by node identity and locate its entry.
- Explain the purpose of a sentinel and the correct traversal stopping condition.
- Choose between array, linked list and deque based on the full operation mix.

## Key Takeaways

- A linked list is a chain of nodes connected by references; nodes need not be adjacent in memory.
- Singly linked nodes point forward; doubly linked nodes point both forward and backward.
- Prepending and insertion after a known node are O(1); finding a position by value is generally O(n).
- A tail reference makes append O(1), but it does not make search O(1).
- A doubly linked list can unlink a known node in O(1), at the cost of another link per node.
- Reversal uses previous, current and following; slow/fast pointers support middle and cycle algorithms.
- Sentinels simplify boundary logic but do not remove the need for invariants and tests.
- Arrays are usually stronger for indexed access and scans; deques often suit operations at both ends.
- A complexity claim must state its assumptions and include the cost of locating a node.

## Further Reading

- Pat Morin, *Open Data Structures*: https://opendatastructures.org/
- C++ std::list: https://en.cppreference.com/w/cpp/container/list
- C++ std::forward_list: https://en.cppreference.com/w/cpp/container/forward_list
- Python collections.deque: https://docs.python.org/3/library/collections.html#collections.deque
- Mark Allen Weiss, *Data Structures and Algorithm Analysis*.
- CLRS, *Introduction to Algorithms*, linked-list and pointer-based data structure sections.
