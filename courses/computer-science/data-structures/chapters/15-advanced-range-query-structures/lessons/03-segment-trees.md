---
lesson_id: DATA-STRUCTURES-CH15-L03
title: "Segment Trees: Building a Queryable Hierarchy"
chapter_id: DATA-STRUCTURES-CH15
course_id: DATA-STRUCTURES
status: completed
order: 3
difficulty: advanced
estimated_minutes: 40
---

# Segment Trees: Building a Queryable Hierarchy

## Why this matters

A Fenwick tree is excellent for sums, but some problems need a more flexible structure. A monitoring service may need the minimum value in any interval. A scheduling tool may need the maximum priority within a time range. A segment tree stores summaries of intervals in a hierarchy, so it can support many associative range operations and point updates in O(log n) time.

A **segment tree** is a binary tree in which each node represents an interval. A parent combines the summaries of its child intervals. Leaves represent individual array positions; internal nodes represent larger ranges.

## Learning objectives

- Explain how segment-tree nodes represent intervals.
- Understand why the number of levels grows logarithmically.
- Build an iterative segment tree for range-sum queries.
- Implement point assignment and half-open range queries.
- Explain the combine operation and identity value.
- Validate tree results against a direct implementation.

## Prerequisites

You should understand arrays, binary trees, interval boundaries and Big-O notation. Earlier tree chapters introduced parent-child relationships and the use of arrays to store tree nodes.

## The hierarchy of intervals

For an array of eight values, the root can represent [0, 8). Its left child represents [0, 4), and its right child represents [4, 8). Each interval splits again until every leaf represents one position.

![A segment tree stores a summary for each interval in a hierarchy above the original array.](./05-segment-tree-interval-hierarchy.svg)

For a sum tree, the value of a parent is the sum of its two children. For a minimum tree, the parent stores the smaller child value. The tree does not store every possible interval separately. It stores a structured collection of larger and smaller intervals that can be combined to cover a requested range.

If the original length is not a power of two, an iterative implementation can round the leaf capacity up to the next power of two. Unused leaves receive the identity value. For sum, the identity is 0 because adding zero does not change a total. For minimum, a suitable identity is positive infinity.

## Build an iterative sum tree

This implementation uses a flat array. The leaves begin at index size, where size is the next power of two at least as large as the number of input values. A parent at index p has children 2p and 2p + 1.

~~~python
class SegmentTree:
    def __init__(self, values):
        self.n = len(values)
        self.size = 1
        while self.size < self.n:
            self.size *= 2
        self.tree = [0] * (2 * self.size)
        for index, value in enumerate(values):
            self.tree[self.size + index] = value
        for node in range(self.size - 1, 0, -1):
            self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def update(self, index, value):
        if not 0 <= index < self.n:
            raise IndexError("index out of range")
        node = self.size + index
        self.tree[node] = value
        node //= 2
        while node >= 1:
            self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]
            node //= 2

    def query_sum(self, left, right):
        if not 0 <= left <= right <= self.n:
            raise ValueError("invalid range")
        left += self.size
        right += self.size
        result = 0
        while left < right:
            if left % 2 == 1:
                result += self.tree[left]
                left += 1
            if right % 2 == 1:
                right -= 1
                result += self.tree[right]
            left //= 2
            right //= 2
        return result


values = [5, 1, 4, 2, 8, 3]
tree = SegmentTree(values)
print(tree.query_sum(1, 5))  # 15
tree.update(2, 10)
print(tree.query_sum(1, 5))  # 21
~~~

The tree is built from leaves upward. Each parent is calculated only after its children are ready. Building takes O(n) time when the backing size is proportional to n. A point update changes one leaf and recomputes its ancestors, so it takes O(log n).

## How a range query is covered

A query may not exactly match one stored interval. The algorithm chooses a small set of non-overlapping tree nodes whose intervals together make up the requested range. These are called **canonical covering nodes**.

![A requested half-open interval is decomposed into a small set of stored segment-tree intervals.](./06-segment-tree-query-cover.svg)

In the iterative implementation, left and right walk upward through the tree. When the left boundary is a right child, its entire interval belongs to the query and can be included immediately. When the right boundary is a right edge, the node just before it is included. The boundaries then move to their parents. This process avoids scanning each leaf.

The implementation uses half-open intervals. An empty interval such as [3, 3) returns zero for a sum query. The identity value makes this behaviour natural.

## Associativity and identity

A segment tree can store more than sums. The operation that combines a left summary and a right summary should be **associative**: changing the grouping must not change the result. Addition and minimum satisfy this property.

An identity value leaves the other value unchanged when combined. Zero is the identity for sum; positive infinity is the identity for minimum; negative infinity is the identity for maximum.

For operations where order matters, preserve the left-to-right order of the pieces. Associativity does not mean the operation must be commutative. For example, concatenating text is associative but order matters.

## Complexity

| Operation | Time | Reason |
|---|---:|---|
| Build | O(n) | Fill leaves and combine parents |
| Point assignment | O(log n) | Recompute one root-to-leaf path |
| Range query | O(log n) | Combine a logarithmic number of nodes |
| Storage | O(n) | The backing tree has fewer than 4n slots |

A recursive implementation is also common. It explicitly checks whether a node has no overlap, full coverage or partial overlap. The iterative version is compact, while the recursive version is often easier to extend with lazy propagation.

## Practical exercises

1. Build a sum tree for [2, 4, 6, 8, 10].
2. Verify the query [1, 4) against a direct sum.
3. Change index 2 to 1 and query the same interval again.
4. Adapt the combine operation to minimum, using positive infinity for unused leaves.
5. Write tests for an empty interval, a single-element interval and the full array.

### Answer guidance

The initial sum over [1, 4) is 4 + 6 + 8 = 18. After index 2 becomes 1, it is 4 + 1 + 8 = 13. For a minimum tree, every parent stores min(left_child, right_child), and unused leaves should not incorrectly lower the answer.

## Common mistakes

- Forgetting to fill unused leaves with the operation's identity.
- Updating a leaf but failing to recompute every ancestor.
- Mixing inclusive and half-open boundaries.
- Returning the wrong identity for an empty range.
- Assuming every operation can be combined in any order.
- Testing only a full-range query, which can hide boundary errors.

## Summary

A segment tree stores summaries of intervals in a binary hierarchy. It supports O(log n) point updates and range queries for associative operations such as sum, minimum, maximum and greatest common divisor. The combine operation, identity value and interval convention define the tree's behaviour.

## Key terminology

- **Segment tree:** a hierarchical structure that stores summaries of array intervals.
- **Node interval:** the section of the original array represented by a node.
- **Leaf:** a node representing one original position.
- **Canonical cover:** a set of stored intervals that exactly covers a query range.
- **Associative operation:** an operation whose result does not depend on grouping.
- **Identity value:** a value that leaves another value unchanged when combined.
- **Point assignment:** replacing the value at one array position.

## Knowledge assessment

1. What interval does the root represent in an eight-element tree?
2. Why are unused leaves filled with an identity value?
3. Why does a point update touch only O(log n) nodes?
4. What does a canonical cover represent?
5. Why must the combine operation be associative?
6. Give the identity values for sum and minimum.
7. Can a segment tree support string concatenation? Explain the ordering requirement.
8. Why should the implementation be tested against a direct solution?

## Further reading

- CP-Algorithms, Segment Tree: https://cp-algorithms.com/data_structures/segment_tree.html
- Open Data Structures: https://opendatastructures.org/
