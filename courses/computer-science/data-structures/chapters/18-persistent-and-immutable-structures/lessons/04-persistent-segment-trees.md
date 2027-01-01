---
lesson_id: DATA-STRUCTURES-CH18-L04
title: "Persistent Segment Trees"
chapter_id: DATA-STRUCTURES-CH18
course_id: DATA-STRUCTURES
status: completed
order: 4
difficulty: advanced
estimated_minutes: 55
---

# Persistent Segment Trees

## Why this matters

A segment tree answers range queries such as “What is the sum from position 2 through position 8?” It also supports point updates. A normal segment tree updates nodes along one root-to-leaf path. A persistent segment tree performs the same update without changing the previous root. This allows the program to ask range questions about an old array version and a newer array version at the same time.

The technique combines Chapter 15's segment-tree structure with Chapter 18's path copying.

![A persistent segment-tree update creates replacement nodes along one leaf path and reuses sibling branches.](./07-persistent-segment-tree-update.svg)

## Learning objectives

- Explain how a segment tree represents interval aggregates.
- Build an immutable segment tree for range sums.
- Update one position with path copying while retaining the old root.
- Query historical versions and estimate update allocation.

## Review: an ordinary segment tree

A segment tree divides an array interval into smaller intervals. The root represents the complete array range. Each internal node represents a parent interval and has left and right children for its halves. A node stores an aggregate, such as the sum of its interval.

For an array of n elements, a standard segment tree uses O(n) nodes. A range-sum query visits only O(log n) boundary paths plus fully covered subtrees. A point update changes the leaf at one index and recomputes the aggregate of every ancestor on the path to the root.

The persistent version changes how the update is implemented. Rather than editing an existing node, it creates a replacement node for each interval on the path. At each level, the untouched child is reused. The result is a new root that describes the updated array, while the old root still describes the original array.

## Immutable node definition

Every node stores the sum of its represented interval and references to its children. A leaf represents one array element. The implementation below uses half-open intervals [left, right), meaning the left endpoint is included and the right endpoint is excluded. Half-open ranges make the segment lengths easy to calculate and avoid ambiguity when dividing adjacent intervals.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class SegmentNode:
    total: int
    left: "SegmentNode | None" = None
    right: "SegmentNode | None" = None


def build(values, lo, hi):
    if hi - lo == 1:
        return SegmentNode(values[lo])

    mid = (lo + hi) // 2
    left_node = build(values, lo, mid)
    right_node = build(values, mid, hi)
    return SegmentNode(
        left_node.total + right_node.total,
        left_node,
        right_node,
    )
```

Call build with values, 0, len(values) for a non-empty list. The implementation assumes that the supplied interval is valid and contains at least one value. A production wrapper should reject an empty input and validate query boundaries before calling the recursive functions.

## Persistent point update

To update position index, follow the child interval that contains the index. At the leaf, return a new node containing the replacement value. While recursion unwinds, construct a new parent whose changed child is the returned node and whose other child is the old, shared reference.

```python
def update(node, lo, hi, index, value):
    if hi - lo == 1:
        return SegmentNode(value)

    mid = (lo + hi) // 2
    if index < mid:
        new_left = update(node.left, lo, mid, index, value)
        return SegmentNode(
            new_left.total + node.right.total,
            new_left,
            node.right,
        )

    new_right = update(node.right, mid, hi, index, value)
    return SegmentNode(
        node.left.total + new_right.total,
        node.left,
        new_right,
    )
```

The function does not assign to an existing node's children or total. It constructs new values. If there are n array items, the tree height is O(log n), so one point update creates O(log n) new nodes. The rest of the old tree is shared. The new root is a new version.

## Historical range query

A sum query asks for the aggregate of a half-open interval [query_left, query_right). A node that is completely outside the query contributes zero. A node completely inside contributes its stored sum immediately. A partially overlapping node asks its children for their parts and adds the results.

```python
def query(node, lo, hi, query_left, query_right):
    if query_right <= lo or hi <= query_left:
        return 0

    if query_left <= lo and hi <= query_right:
        return node.total

    mid = (lo + hi) // 2
    return (
        query(node.left, lo, mid, query_left, query_right)
        + query(node.right, mid, hi, query_left, query_right)
    )


values = [2, 1, 3, 4, 5]
root0 = build(values, 0, len(values))
root1 = update(root0, 0, len(values), 2, 10)

assert query(root0, 0, 5, 1, 4) == 8
assert query(root1, 0, 5, 1, 4) == 15
assert query(root0, 0, 5, 0, 5) == 15
assert query(root1, 0, 5, 0, 5) == 22
```

The original version still stores the value 3 at index 2, so its sum over [1, 4) is 1 + 3 + 4 = 8. The updated version stores 10 at that position, so the same query returns 1 + 10 + 4 = 15. Both results are obtained from their respective roots without rebuilding either tree.

![Range queries begin at the selected historical root and return that version's aggregate.](./08-historical-range-query.svg)

## Complexity and allocation

Building the initial tree takes O(n) time and O(n) nodes. A point update creates O(log n) nodes because only one root-to-leaf path is replaced. A range-sum query is O(log n) for a standard segment-tree interval query. The exact number of visited nodes depends on the interval boundaries, but it remains logarithmic for this structure.

If m updates are performed and every version root is retained, the total node count is O(n + m log n). The original tree is shared across later versions except where an update creates replacements. This can be far smaller than storing a separate O(n)-node tree for each version.

This implementation is a pedagogical point-update tree. It does not include lazy propagation for range updates. Persistent lazy segment trees are possible, but their tags and child references must also be handled immutably. That design requires additional care and is not necessary for the historical point-update example here.

## Validation cases

A good test checks all roots after every update. Include the first and last array positions, a one-element range, the full range, overlapping ranges and invalid boundaries. The range convention must remain half-open throughout: [0, 5) covers five values, while [2, 2) is empty and should return zero in a validated wrapper.

The update function assumes index lies within [lo, hi). Validate that at the public interface. Similarly, ensure that 0 ≤ query_left ≤ query_right ≤ n. Without validation, invalid indexes may silently take a wrong branch or cause a recursion error.

## Common mistakes

- Mutating an existing segment-tree node during update.
- Returning a new child but forgetting to recompute its parent aggregate.
- Accidentally sharing a child that was changed in place.
- Mixing inclusive and half-open interval conventions.
- Querying the latest root when the task asks about an earlier version.
- Claiming O(log n) update allocation for a range update with unhandled lazy tags.

## Exercises with answer guidance

1. A tree contains 1,024 values. About how many nodes does a point update create? **Guidance:** about one new node per level on the root-to-leaf path, roughly 11 nodes depending on the exact counting convention.
2. Why can root0 and root1 answer different sums over the same interval? **Guidance:** each root identifies a different array version.
3. What happens to the untouched right subtree when an update changes a leaf in the left subtree? **Guidance:** the new parent reuses the old right subtree reference.
4. Why use half-open intervals? **Guidance:** lengths are right minus left, adjacent intervals meet without overlapping endpoints, and empty ranges are easy to express.

## Knowledge check

- What does the root of a persistent segment tree represent? **Answer:** the aggregate and structure for one complete array version.
- How many nodes does a point update create? **Answer:** O(log n), one new node per affected interval along the path.
- Can an older root still answer a range query after later updates? **Answer:** yes, because no node reachable from the old root was changed.

## Summary

A persistent segment tree keeps old range-query states by copying only the nodes on the updated root-to-leaf path. Untouched child subtrees are shared. Each root represents an array version, so historical queries can be answered directly. Clear interval conventions and old-root correctness tests are essential.

## Key terminology

- **Segment tree:** a tree that stores aggregates over intervals of an array.
- **Half-open interval:** a range that includes its left boundary and excludes its right boundary.
- **Aggregate:** a summary such as sum, minimum or maximum.
- **Point update:** replacing the value at one array index.
- **Historical query:** querying a prior version rather than only the latest state.
- **Path copying:** creating new nodes for the changed root-to-leaf path.
- **Version root:** the root reference that identifies one persistent tree version.
- **Lazy propagation:** a technique for postponing range updates in a segment tree.

## Further reading

- CP-Algorithms, “Persistent Segment Tree”: https://cp-algorithms.com/data_structures/segment_tree.html
- Driscoll et al., “Making Data Structures Persistent,” 1989.
- Okasaki, Purely Functional Data Structures, 1998.
