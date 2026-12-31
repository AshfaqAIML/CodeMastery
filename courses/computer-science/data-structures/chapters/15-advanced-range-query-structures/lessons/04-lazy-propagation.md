---
lesson_id: DATA-STRUCTURES-CH15-L04
title: "Lazy Propagation: Efficient Range Updates"
chapter_id: DATA-STRUCTURES-CH15
course_id: DATA-STRUCTURES
status: completed
order: 4
difficulty: advanced
estimated_minutes: 45
---

# Lazy Propagation: Efficient Range Updates

## Why this matters

A normal segment tree can update one position efficiently. Imagine a system that increases every value in a selected interval by 3. Updating each position separately may require O(k log n) work for an interval containing k values. **Lazy propagation** allows a segment tree to record an update at a node that completely covers the requested interval and postpone sending that update to its children until it is needed.

The word “lazy” does not mean the result is approximate or that updates are skipped. The tree maintains correct summaries. It delays some work while preserving enough information to answer later queries.

## Learning objectives

- Explain the difference between point updates and range updates.
- Distinguish no-overlap, full-cover and partial-overlap cases.
- Explain how a lazy tag represents an update not yet passed to child nodes.
- Implement range addition and range-sum queries for half-open intervals.
- Explain why a full-cover addition changes a node sum by delta multiplied by interval length.
- Test overlapping and nested updates, not only isolated updates.

## Prerequisites

You should understand recursive tree traversal and the segment-tree interval hierarchy from the previous lesson. This lesson uses range addition and range sum, a clear example of lazy propagation.

## The pending-update idea

Suppose a node represents interval [0, 8) and a query adds 3 to every value in that interval. Instead of visiting all eight leaves, the tree can update the node's sum by 3 × 8 and store a pending tag of +3. That tag means: “Every element represented by this interval has received an additional 3, but the child summaries have not yet been updated.”

![A parent stores a pending plus-three update; its children receive the tag only when the search descends.](./07-lazy-tags-and-push.svg)

If a later query needs only [2, 4), the tree cannot answer it from the parent alone. It must descend. Before visiting a child, it **pushes** the pending tag to both children. Each child receives the correct increase for its own interval length, and its pending tag is updated too. The parent tag is then cleared because its work has been transferred.

## Three overlap cases

For a node interval [start, end) and requested interval [left, right), there are three cases:

1. **No overlap:** the intervals do not share any positions. Return without changing the node.
2. **Full cover:** the query interval includes the node's entire interval. Apply the update to this node and store a lazy tag.
3. **Partial overlap:** only part of the node is covered. Push any pending tag, recurse into the children, then recompute the parent summary.

![Range update recursion checks no overlap, full cover and partial overlap before changing summaries.](./08-range-update-decision-flow.svg)

The same overlap reasoning is used for queries. A no-overlap node contributes the identity value (zero for sum). A fully covered node can return its stored summary. A partially covered node pushes tags if needed, queries both children and combines their answers.

## A complete range-add, range-sum implementation

The following implementation stores sums in tree and pending additions in lazy. Each node represents the interval [start, end). The tree is allocated with 4n slots, a safe size for this recursive representation.

~~~python
class LazySegmentTree:
    def __init__(self, values):
        if not values:
            raise ValueError("values must not be empty")
        self.n = len(values)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self._build(1, 0, self.n, values)

    def _build(self, node, start, end, values):
        if end - start == 1:
            self.tree[node] = values[start]
            return
        mid = (start + end) // 2
        self._build(node * 2, start, mid, values)
        self._build(node * 2 + 1, mid, end, values)
        self.tree[node] = self.tree[node * 2] + self.tree[node * 2 + 1]

    def _apply(self, node, start, end, delta):
        self.tree[node] += delta * (end - start)
        self.lazy[node] += delta

    def _push(self, node, start, end):
        if self.lazy[node] == 0 or end - start == 1:
            return
        mid = (start + end) // 2
        delta = self.lazy[node]
        self._apply(node * 2, start, mid, delta)
        self._apply(node * 2 + 1, mid, end, delta)
        self.lazy[node] = 0

    def range_add(self, left, right, delta):
        if not 0 <= left <= right <= self.n:
            raise ValueError("invalid range")
        if left == right:
            return
        self._add(1, 0, self.n, left, right, delta)

    def _add(self, node, start, end, left, right, delta):
        if right <= start or end <= left:
            return
        if left <= start and end <= right:
            self._apply(node, start, end, delta)
            return
        self._push(node, start, end)
        mid = (start + end) // 2
        self._add(node * 2, start, mid, left, right, delta)
        self._add(node * 2 + 1, mid, end, left, right, delta)
        self.tree[node] = self.tree[node * 2] + self.tree[node * 2 + 1]

    def range_sum(self, left, right):
        if not 0 <= left <= right <= self.n:
            raise ValueError("invalid range")
        if left == right:
            return 0
        return self._sum(1, 0, self.n, left, right)

    def _sum(self, node, start, end, left, right):
        if right <= start or end <= left:
            return 0
        if left <= start and end <= right:
            return self.tree[node]
        self._push(node, start, end)
        mid = (start + end) // 2
        return (
            self._sum(node * 2, start, mid, left, right)
            + self._sum(node * 2 + 1, mid, end, left, right)
        )


values = [1, 2, 3, 4, 5]
tree = LazySegmentTree(values)
print(tree.range_sum(1, 4))  # 9
tree.range_add(1, 4, 10)
print(tree.range_sum(0, 5))  # 45
print(tree.range_sum(1, 4))  # 39
~~~

The example first sums positions 1, 2 and 3: 2 + 3 + 4 = 9. It then adds 10 to those positions, changing the logical array to [1, 12, 13, 14, 5]. The total is now 45, and the updated interval sums to 39.

## Why the formula uses interval length

If every element in an interval receives delta, the interval's sum changes by delta multiplied by the number of elements. For a node representing [start, end), the length is end − start. Therefore:

~~~text
new_sum = old_sum + delta × (end - start)
~~~

The lazy tag stores the pending per-element delta, not the total change to the node's sum. Keeping these meanings separate prevents a frequent implementation bug.

When an update partially overlaps a node, the implementation pushes the tag before descending. It then recomputes the node's sum from its children. The parent's summary must always agree with the values represented by its interval.

## Complexity and limitations

A range addition and a range-sum query each take O(log n) time for this segment-tree structure. A build takes O(n) time and storage is O(n). These bounds assume standard recursive partitioning and this range-add/range-sum combination.

Lazy propagation is not one formula that works unchanged for every operation. The tag must describe how an update transforms a node's stored summary, and pending tags must combine correctly when updates overlap. Range assignment, range addition, minimum queries and more complex combinations require carefully designed tag rules.

## Practical exercises

1. Start with [2, 0, 1, 3, 4, 2].
2. Add 5 to [1, 5), then query the full sum.
3. Add −2 to [3, 6), then query [2, 5).
4. Add 7 to the empty interval [4, 4) and confirm that nothing changes.
5. Compare each result with a normal Python list updated by a loop.

### Answer guidance

After the first update the array is [2, 5, 6, 8, 9, 2] and its total is 32. After the second update it is [2, 5, 6, 6, 7, 0]. The sum of [2, 5) is 6 + 6 + 7 = 19. The empty-range update changes no value.

## Common mistakes

- Updating a node's sum by delta instead of delta times interval length.
- Forgetting to record the lazy tag after applying a full-cover update.
- Descending into children before pushing an existing pending tag.
- Forgetting to recompute the parent after a partial update.
- Treating a pending tag as a total sum change instead of a per-element change.
- Failing to test overlapping and nested ranges.

## Summary

Lazy propagation improves a segment tree for range updates by storing pending work at fully covered nodes. A node's summary is updated immediately, while its children receive the change only when a later operation descends. Correctness depends on overlap checks, interval lengths, tag composition and recomputing parent summaries.

## Key terminology

- **Range update:** a change applied to every value in a selected interval.
- **Lazy tag:** information representing an update not yet passed to child nodes.
- **Push:** transfer a pending tag from a node to its children.
- **Full cover:** the query interval contains the complete node interval.
- **Partial overlap:** the query interval intersects only part of a node interval.
- **No overlap:** the query and node intervals do not intersect.
- **Invariant:** a condition that must remain true after every operation.

## Knowledge assessment

1. Why can a full-cover range addition be applied without visiting every leaf?
2. What does the lazy tag represent?
3. Why is the sum update multiplied by interval length?
4. When must a pending tag be pushed?
5. What should a no-overlap range-sum call return?
6. Why must the parent be recomputed after a partial update?
7. What is the difference between a lazy tag and the total change to a node's sum?
8. Why are overlapping-update tests important?

## Further reading

- CP-Algorithms, Segment Tree and Lazy Propagation: https://cp-algorithms.com/data_structures/segment_tree.html
