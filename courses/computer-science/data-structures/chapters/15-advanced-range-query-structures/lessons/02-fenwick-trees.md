---
lesson_id: DATA-STRUCTURES-CH15-L02
title: "Fenwick Trees: Fast Prefix Sums with Point Updates"
chapter_id: DATA-STRUCTURES-CH15
course_id: DATA-STRUCTURES
status: completed
order: 2
difficulty: advanced
estimated_minutes: 35
---

# Fenwick Trees: Fast Prefix Sums with Point Updates

## Why this matters

A prefix-sum array answers range sums quickly, but a change to one original value can force many cumulative totals to be recalculated. A **Fenwick tree**, also called a **Binary Indexed Tree**, keeps partial sums in a compact array. It can update one value and answer a prefix sum in O(log n) time.

The main idea is straightforward: each internal entry remembers the sum of a carefully chosen block of positions. A query combines a few blocks rather than scanning the whole prefix. An update changes only the blocks that include the updated position.

## Learning objectives

- Explain the purpose of a Fenwick tree.
- Convert a zero-based application index into the tree's one-based internal index.
- Explain the lowbit operation i & -i.
- Trace the positions visited by an update and a prefix query.
- Implement point addition, prefix sums and half-open range sums in Python.
- Test empty ranges, first positions, final positions and repeated updates.

## Prerequisites

You should understand arrays, prefix sums and binary representation. You do not need to know bitwise arithmetic deeply; this lesson explains the one operation the implementation uses.

## The block idea

A Fenwick tree uses one-based internal positions. The value stored at position i represents a block of length lowbit(i), ending at i. The expression lowbit(i) is calculated with:

~~~python
lowbit = i & -i
~~~

In binary arithmetic, a positive integer and its two's-complement negative have a bit pattern that allows this expression to isolate the rightmost set bit. For example, lowbit(12) is 4 because 12 is binary 1100 and its rightmost set bit represents 4. The corresponding tree entry covers four positions ending at internal index 12: positions 9 through 12.

![Each Fenwick entry stores a block whose length is the value of its lowest set bit.](./03-fenwick-blocks.svg)

The blocks overlap in a planned way. A prefix query starts at its final one-based position, adds the block stored there, then moves left by lowbit(i). It repeats until it reaches zero. An update starts at the changed position, updates every block that contains it, then moves right by lowbit(i). Both journeys visit logarithmically many positions.

## Implement the Fenwick tree

The public methods use zero-based array indexes, which match normal Python lists. Only the internal storage uses one-based indexes.

~~~python
class FenwickTree:
    def __init__(self, values):
        self.n = len(values)
        self.tree = [0] * (self.n + 1)
        for index, value in enumerate(values):
            self.add(index, value)

    def add(self, index, delta):
        if not 0 <= index < self.n:
            raise IndexError("index out of range")
        i = index + 1
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def prefix_sum(self, end):
        if not 0 <= end <= self.n:
            raise IndexError("end out of range")
        total = 0
        i = end
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def range_sum(self, left, right):
        if not 0 <= left <= right <= self.n:
            raise ValueError("invalid range")
        return self.prefix_sum(right) - self.prefix_sum(left)


values = [3, 2, 7, 1, 4]
bit = FenwickTree(values)
print(bit.prefix_sum(4))       # 13
print(bit.range_sum(1, 4))      # 10
bit.add(2, 5)                   # value at index 2 increases by 5
print(bit.range_sum(1, 4))      # 15
~~~

The constructor adds each original value. This teaching version takes O(n log n) time to build. A specialised linear-time construction is possible, but it is better to understand updates and queries first. The internal tree uses O(n) space.

The add method receives a **delta**, which is the amount by which a value changes. If a value changes from 7 to 12, the caller adds +5. If it changes from 12 to 4, the caller adds −8. The tree stores sums; it does not store the original values separately.

## Trace an update

For an update at application index 3, the internal position is 4. The update visits positions 4, 8, 16 and continues while the position is within the tree. Each visited block includes the original position. The update adds the same delta to every such block.

![An update at zero-based index 3 converts to internal index 4 and follows the containing-block path.](./04-fenwick-update-path.svg)

The expression i += i & -i moves to the next larger stored block that contains the updated position. It may look unusual at first, so trace the values on paper rather than memorising the line.

## Trace a prefix query

For prefix_sum(5), the method wants the total of original positions [0, 5). It starts internally at 5. If lowbit(5) is 1, it adds the block at 5 and moves to 4. It then adds the block at 4 and moves to 0. The blocks are disjoint and together cover the requested prefix.

Notice the difference between the two movements:

| Operation | Starting point | Movement |
|---|---|---|
| Point update | index + 1 | Add lowbit |
| Prefix query | end | Subtract lowbit |

This is why the same compact array supports both directions.

## Complexity and design limits

| Operation | Time | Explanation |
|---|---:|---|
| Point addition | O(log n) | Updates a logarithmic number of blocks |
| Prefix sum | O(log n) | Combines a logarithmic number of blocks |
| Range sum | O(log n) | Uses two prefix sums |
| Storage | O(n) | One internal entry per position plus an unused zero slot |
| This constructor | O(n log n) | Adds each value individually |

This Fenwick tree is particularly useful for point additions and prefix sums. It is less flexible than a segment tree for arbitrary range updates or unusual aggregate operations. The standard sum version also relies on subtraction to turn two prefix totals into a range total.

## Practical exercises

1. Create a Fenwick tree for [2, 5, 1, 4, 3].
2. Check that prefix_sum(0) is zero.
3. Check that range_sum(1, 4) is 10.
4. Add +6 to index 0 and check that the total sum changes by 6.
5. Add −2 to index 3 and compare every prefix result with a direct running sum.
6. Draw the internal update positions when the changed zero-based index is 5.

### Answer guidance

The initial prefix totals are 0, 2, 7, 8, 12 and 15. The range [1, 4) is 5 + 1 + 4 = 10. An addition at index 0 changes every prefix that ends after index 0, but the internal tree updates only its logarithmic set of containing blocks. The exact update path depends on n and the one-based starting position.

## Common mistakes

- Forgetting to convert the public zero-based index to one-based internal indexing.
- Using index + 1 in one method but forgetting the conversion in another.
- Passing a new value instead of a delta to add.
- Using prefix_sum(right) minus prefix_sum(left) with an inclusive right boundary.
- Calling add with index equal to n.
- Forgetting that this implementation supports sums, not every possible aggregate.

## Summary

A Fenwick tree stores overlapping partial-sum blocks in a one-based array. The lowbit operation identifies each block's length. Point additions and prefix queries each visit O(log n) internal positions; a half-open range sum is the difference of two prefix sums. Careful index conversion and delta handling are essential.

## Key terminology

- **Fenwick tree:** a compact tree-like array structure for prefix aggregates, commonly sums.
- **Binary Indexed Tree:** another name for a Fenwick tree.
- **Lowbit:** the value of the rightmost set bit in a positive integer.
- **Delta:** the amount added to or subtracted from a stored value.
- **Prefix query:** a query over all positions before an exclusive endpoint.
- **One-based indexing:** numbering positions starting at 1 rather than 0.

## Knowledge assessment

1. Why does a Fenwick tree use one-based internal indexing?
2. What does lowbit(12) return?
3. Which direction does an update move through internal indexes?
4. Which direction does a prefix query move?
5. Why is range_sum(left, right) calculated using two prefix queries?
6. What is the time complexity of a point addition?
7. What does the add method's delta parameter mean?
8. Name two edge cases that should be tested.

## Further reading

- CP-Algorithms, Fenwick Tree: https://cp-algorithms.com/data_structures/fenwick.html
- Fenwick, P. M. (1994), “A new data structure for cumulative frequency tables,” Software: Practice and Experience, 24(3), 327–336.
