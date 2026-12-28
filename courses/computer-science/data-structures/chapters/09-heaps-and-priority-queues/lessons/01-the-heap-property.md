---
lesson_id: DATA-STRUCTURES-CH09-L01
title: "The Heap Property"
chapter_id: DATA-STRUCTURES-CH09
course_id: DATA-STRUCTURES
status: completed
order: 1
---

# The Heap Property

## Why this matters

Imagine a hospital reception desk. Staff do not always help people in the order they arrived: a patient who needs urgent attention may be seen first. The desk needs a reliable way to identify the most urgent item without sorting every patient again and again. A **heap** is a data structure designed for exactly this kind of repeated “give me the highest-priority item” task.

A heap is not the same thing as a binary search tree. A search tree keeps values ordered across left and right branches. A heap keeps only a parent-child priority rule, which is enough to expose the smallest or largest value at the top.

## Learning objectives

By the end, you can:
- State the heap property and distinguish a min-heap from a max-heap.
- Explain the complete-binary-tree shape rule.
- Map a heap stored in an array to its parent and children.
- Explain what a heap does not guarantee.

## Prerequisites

You should know the basic idea of a binary tree and array indexing. A **binary tree** is a tree in which each node has at most two children.

## The heap property

A **heap property** is a local rule between each parent and its children.

- In a **min-heap**, every parent is less than or equal to each child. Therefore, the minimum value is at the root.
- In a **max-heap**, every parent is greater than or equal to each child. Therefore, the maximum value is at the root.

The **root** is the topmost node. Think of a min-heap as a stack of trays where the lightest tray must be above the heavier trays directly beneath it. The rule applies along each parent-child connection; it does not require every item on one level to be sorted from left to right.

For example, this is a valid min-heap:

![A min-heap with 2 at the root, children 5 and 7, and leaves 9, 11, 8 and 10.](./01-min-heap-shape.svg)

The root is 2, and every parent is no greater than its children. Notice that 5 may appear before 7 and 11 may appear after 9; a heap does not promise a globally sorted traversal.

### A second example

Consider the values 3, 6, 4, 10, 8, 9. A valid min-heap arrangement is:

- Root: 3
- Children: 6 and 4
- Children of 6: 10 and 8
- Children of 4: 9

Check each edge: 3 ≤ 6, 3 ≤ 4, 6 ≤ 10, 6 ≤ 8, and 4 ≤ 9. The rule holds. If the left child of 6 were changed to 1, the heap would be invalid because 6 would be larger than its child.

## Why the shape must be complete

A **complete binary tree** has every level full except possibly the last, and the last level is filled from left to right with no gaps. This shape is important because it allows a heap to be stored compactly in an ordinary array.

![Complete binary tree positions filled level by level from left to right.](./02-complete-tree-array.svg)

With zero-based indexing, for a node at index i:
- Parent: floor((i - 1) / 2), when i is greater than 0.
- Left child: 2i + 1, if that index exists.
- Right child: 2i + 2, if that index exists.

For the array [2, 5, 7, 9, 11, 8, 10]:
- Index 0 contains 2. Its children are at indices 1 and 2: 5 and 7.
- Index 1 contains 5. Its children are at indices 3 and 4: 9 and 11.
- Index 2 contains 7. Its children are at indices 5 and 6: 8 and 10.
- Index 4 contains 11. Its parent is at index 1, containing 5.

These formulas follow directly from the level-by-level layout. They avoid storing explicit pointers between nodes.

## What a heap does not guarantee

A heap is excellent when the question is “what is the current minimum or maximum?” It is not designed to answer “is 42 anywhere in this structure?” quickly. Searching for an arbitrary value may require checking many nodes, so it is O(n) in the worst case.

A heap also does not keep all values in sorted order. Only the parent-child priority condition is guaranteed. If you need efficient arbitrary-key lookup or ordered range queries, a balanced search tree or hash table may be more appropriate.

## Complexity preview

For a binary heap with n items:
- Read the root: O(1).
- Search for an arbitrary value: O(n) worst case.
- Height: O(log n), because the tree is complete.
- Insert and remove the root: O(log n), which the next lesson will explain.

The logarithmic height is the key: moving from one level to another reduces the remaining number of possible positions by roughly half.

## Practical exercise

1. Decide whether [1, 4, 3, 9, 7, 5] is a min-heap. Check every parent-child edge.
2. Is [1, 2, 3, 4, 0] a min-heap? Identify the first violated edge.
3. For array [4, 8, 6, 12, 10, 9], write the children of index 1 and the parent of index 5.
4. Explain why a heap is not a good choice for finding an arbitrary value.

### Answer guidance

1. Yes. The parent-child comparisons are 1≤4, 1≤3, 4≤9, 4≤7 and 3≤5.
2. No. Index 1 contains 2 and its right child at index 4 contains 0, so 2≤0 is false.
3. Index 1 has children at 3 and 4: 12 and 10. Index 5 has parent at floor(4/2)=2, containing 6.
4. The root is easy to access, but an arbitrary value can be anywhere. Heap order does not narrow the search to one branch.

## Common mistakes

- **Mistake:** Assuming every level is sorted. **Correction:** Only each parent-child relationship is constrained.
- **Mistake:** Calling any binary tree a heap. **Correction:** A binary heap must also have complete shape.
- **Mistake:** Assuming the root is always the maximum. **Correction:** That is true for a max-heap; a min-heap exposes the minimum.
- **Mistake:** Using heap order to justify binary-search-style lookup. **Correction:** The sibling subtrees are not globally ordered.

## Summary

A binary heap combines a complete-tree shape with a parent-child priority rule. The root exposes the minimum in a min-heap or maximum in a max-heap. Its complete shape makes array storage natural and keeps its height logarithmic, but it does not sort all elements or provide fast arbitrary lookup.

## Key terminology

- **Heap:** A complete binary tree obeying a parent-child priority rule.
- **Min-heap:** A heap whose root is a minimum value.
- **Max-heap:** A heap whose root is a maximum value.
- **Heap property:** The required comparison between every parent and its children.
- **Root:** The topmost node.
- **Complete binary tree:** A tree filled level by level, left to right, with no gaps before the final node.
- **Height:** The number of edges on a longest downward path from the root to a leaf.
- **Leaf:** A node with no children.

## Knowledge assessment

1. State the min-heap and max-heap properties.
2. Why does a binary heap have logarithmic height?
3. Give the child-index formulas for zero-based array storage.
4. What is the worst-case cost of searching for an arbitrary value, and why?
5. Draw a valid max-heap containing 20, 12, 18, 4, 9, 15 and 7.

## Further reading

- Open Data Structures, priority queues and binary heaps: https://opendatastructures.org/
- CLRS, Introduction to Algorithms, chapter on heapsort.
- Mark Allen Weiss, Data Structures and Algorithm Analysis, priority queue chapter.
