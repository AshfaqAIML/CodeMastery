---
lesson_id: DATA-STRUCTURES-CH03-L04
title: "Array Problem Walkthrough"
chapter_id: DATA-STRUCTURES-CH03
course_id: DATA-STRUCTURES
status: completed
difficulty: beginner
estimated_minutes: 55
order: 4
---

**Summary.** Turn array questions into precise steps. Solve maximum search, in-place reversal and repeated range-sum queries with correctness reasoning and complexity analysis.

**Prerequisites.** Lessons 1–3.

# Array Problem Walkthrough

## From knowledge to problem solving

Knowing that arrays support O(1) indexed access does not automatically solve a problem. Translate the requirement into operations, choose a strategy, test a small example and explain why it works.

Ask: What is the input? What output is required? Can the array be empty? Can values be negative or repeated? May the original array change? How large can the input become?

## Problem 1 — Find the maximum and its first index

**Task:** Given a non-empty array, return the largest value and the index where it first appears.

Input: [14, 7, 31, 22, 31, 9]. Expected result: (31, 2).

### Plan

1. Treat the first value as the largest so far.
2. Store its index.
3. Visit every remaining element.
4. If a value is strictly larger, update the value and index.
5. Return the pair.

| Index | Current value | Largest so far | Largest index |
|---:|---:|---:|---:|
| 0 | 14 | 14 | 0 |
| 1 | 7 | 14 | 0 |
| 2 | 31 | 31 | 2 |
| 3 | 22 | 31 | 2 |
| 4 | 31 | 31 | 2 |
| 5 | 9 | 31 | 2 |

Use a strict greater-than comparison. Greater-than-or-equal would select the last occurrence when values repeat.

~~~python
def find_maximum(values):
    if not values:
        raise ValueError("values must not be empty")
    best_value = values[0]
    best_index = 0

    for index in range(1, len(values)):
        if values[index] > best_value:
            best_value = values[index]
            best_index = index

    return best_value, best_index

print(find_maximum([14, 7, 31, 22, 31, 9]))
# (31, 2)
~~~

**Correctness:** after each processed index, the remembered pair identifies the first occurrence of the largest value seen so far. After the final index, every value has been considered.

**Complexity:** O(n) time and O(1) extra space.

## Problem 2 — Reverse an array in place

**Task:** Reverse elements without building a second array.

Input: [3, 8, 12, 20, 25]. Output: [25, 20, 12, 8, 3].

A pointer in this lesson means an index variable marking a position. Start one index at the beginning and another at the end. Swap the values, move the left index right and the right index left. Stop when they meet or cross.

![Two index variables move inward, swapping outer values to reverse an array in place.](./07-two-pointer-reversal.svg)

| Step | Left | Right | Swap | Result |
|---:|---:|---:|---|---|
| 1 | 0 | 4 | 3 ↔ 25 | [25, 8, 12, 20, 3] |
| 2 | 1 | 3 | 8 ↔ 20 | [25, 20, 12, 8, 3] |
| Stop | 2 | 2 | Same position | Finished |

~~~python
def reverse_in_place(values):
    left = 0
    right = len(values) - 1

    while left < right:
        values[left], values[right] = values[right], values[left]
        left += 1
        right -= 1

    return values

numbers = [3, 8, 12, 20, 25]
reverse_in_place(numbers)
print(numbers)  # [25, 20, 12, 8, 3]
~~~

**Correctness:** each swap places the correct value at both mirrored positions. The indices move inward, so every pair is handled once.

**Complexity:** O(n) time, O(1) extra space. Python values[::-1] creates a new list, so it does not meet an in-place requirement.

## Problem 3 — Repeated range-sum queries

**Task:** Given daily sales, answer queries asking for the sum from index left through index right, including both endpoints.

Sales: [5, 2, 7, 3, 6]. Sum indices 1 through 3: 2 + 7 + 3 = 12.

A direct loop adds the requested range every time. With many overlapping queries, the same additions are repeated.

### Prefix sums

A **prefix sum** stores the cumulative total from the start through each position. Add an initial zero:

Values: [5, 2, 7, 3, 6]

Prefix: [0, 5, 7, 14, 17, 23]

The inclusive range sum is:

**prefix[right + 1] - prefix[left]**

For indices 1 through 3: prefix[4] - prefix[1] = 17 - 5 = 12.

![Prefix sums store cumulative totals; an inclusive range sum is obtained by subtracting the prefix before the range.](./08-prefix-sum-range-query.svg)

~~~python
def build_prefix_sums(values):
    prefix = [0]
    for value in values:
        prefix.append(prefix[-1] + value)
    return prefix


def range_sum(prefix, left, right):
    length = len(prefix) - 1
    if left < 0 or right < left or right >= length:
        raise IndexError("invalid inclusive range")
    return prefix[right + 1] - prefix[left]


sales = [5, 2, 7, 3, 6]
prefix = build_prefix_sums(sales)
print(range_sum(prefix, 1, 3))  # 12
print(range_sum(prefix, 0, 4))  # 23
print(range_sum(prefix, 2, 2))  # 7
~~~

**Why it works:** prefix[right + 1] includes everything through right. Subtracting prefix[left] removes all values before left. The remainder is exactly the requested range.

| Method | Preparation | Each query | Extra space |
|---|---:|---:|---:|
| Direct loop | O(1) | O(k) for range length k | O(1) |
| Prefix sums | O(n) | O(1) | O(n) |

Prefix sums are useful when values remain unchanged. Frequent updates make cumulative totals stale; another structure may be preferable.

## Compare the patterns

| Problem | Pattern | Time | Extra space |
|---|---|---:|---:|
| Find maximum and first index | Running best | O(n) | O(1) |
| Reverse in place | Two pointers | O(n) | O(1) |
| Static range sums | Prefix sums | O(n) build, O(1) query | O(n) |

## Practical exercise

1. Write find_minimum(values) returning the minimum and its first index. Reject empty input.
2. Modify reverse_in_place to count swaps. Test lengths 0, 1, 2 and 5.
3. Build prefix sums for [4, -2, 6, 1, -3]. Find the sum from index 1 through 4.
4. Explain why prefix sums may be inconvenient when values change after every query.
5. State time and extra-space complexity for each solution.

### Answer guidance

1. Initialise from index 0 and update only when a strictly smaller value appears: O(n) time, O(1) extra space.
2. Swap count is floor(n/2); complexity remains O(n) time and O(1) space.
3. Prefix array is [0, 4, 2, 8, 9, 6]. Range sum = prefix[5] - prefix[1] = 6 - 4 = 2.
4. An update changes cumulative totals from that position onward; rebuilding costs O(n).
5. Explain the loops and any additional arrays used.

## Common mistakes

- Reading index 0 before checking for empty input.
- Using >= when the first occurrence is required.
- Moving two-pointer indices in the wrong direction.
- Forgetting +1 for the inclusive right endpoint.
- Omitting the initial zero in prefix sums.
- Ignoring preprocessing and extra storage in complexity analysis.
- Modifying the input when the task requires preserving it.

## Summary

A running best finds a maximum in one traversal. Two pointers reverse an array in place with O(1) extra space. Prefix sums trade O(n) preprocessing and storage for O(1) static range queries. Explain correctness, analyse costs and test boundaries.

## Key terminology

| Term | Meaning |
|---|---|
| Running best | Best value found during a scan |
| In place | Modify the original structure |
| Two pointers | Two index positions moving through a sequence |
| Swap | Exchange values at two positions |
| Prefix sum | Cumulative total from the beginning |
| Range query | Question about an interval of values |
| Inclusive range | Includes both endpoint indices |
| Preprocessing | Work before answering queries |
| Invariant | Fact that remains true throughout an algorithm |

## Knowledge check

1. Why does finding a maximum require one traversal?
2. Why does reversal need about half as many swaps as elements?
3. What does the initial zero in prefix sums represent?
4. Derive the inclusive range-sum formula.
5. State prefix-sum construction time and extra space.
6. When can prefix sums become inefficient?
7. What does in-place mean?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python data structures: https://docs.python.org/3/tutorial/datastructures.html
- MIT OpenCourseWare: https://ocw.mit.edu/


## Visual Learning Lab

The following original diagrams reinforce the lesson concepts. They are embedded as portable relative SVG assets so they render in GitHub Markdown and can be resolved by the later website importer.

![Concept diagram for 04 array problem walkthrough](04-running-maximum.svg)

![Worked visual model for 04 array problem walkthrough](04-two-pointer-reversal.svg)

![Operation and layout illustration for 04 array problem walkthrough](04-prefix-sums.svg)

**Interactive experiment:** [Open the Arrays in Depth 3D lab](../arrays-3d-lab.html). A running maximum, in-place two-pointer reversal, and prefix-sum range queries. The lab uses a Three.js CDN for its 3D view; the static SVGs and lesson explanations remain available if the external library cannot load.
