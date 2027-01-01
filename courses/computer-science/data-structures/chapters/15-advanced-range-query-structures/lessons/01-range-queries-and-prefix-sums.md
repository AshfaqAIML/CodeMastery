---
lesson_id: DATA-STRUCTURES-CH15-L01
title: "Range Queries: From Prefix Sums to Updateable Queries"
chapter_id: DATA-STRUCTURES-CH15
course_id: DATA-STRUCTURES
status: completed
order: 1
difficulty: advanced
estimated_minutes: 30
---

# Range Queries: From Prefix Sums to Updateable Queries

## Why this matters

Imagine a shop that records the number of items sold each day. The owner may ask, “How many items were sold from Monday through Thursday?” A weather service may ask for the lowest temperature during a selected period. A monitoring system may ask how many errors occurred between two event positions. Each question concerns a continuous part of an ordered collection.

A **range query** requests information about a continuous interval. Range-query structures matter when a system answers the same kind of request many times. Recalculating every answer from scratch wastes work, especially when the collection is large.

This lesson introduces range boundaries, direct scans and prefix sums. It also establishes the main design question for the chapter: how often does the data change compared with how often queries are asked?

## Learning objectives

- Explain what a range query is and identify its left and right boundaries.
- Distinguish static data from data that receives updates.
- Calculate a range sum by scanning selected values.
- Build prefix sums and answer a static range-sum query in constant time.
- Explain why point updates can make a prefix-sum array expensive to maintain.
- Select a sensible first approach after examining a query and update workload.

## Prerequisites

You should understand arrays, indexes, loops and the idea that O(n) work grows with the number of elements. Chapter 3 introduced array indexing; Chapter 2 introduced complexity.

## What exactly is a range?

Consider this array:

~~~python
daily_sales = [4, 2, 7, 1, 3, 6, 5, 8]
~~~

The values are stored at indexes 0 through 7. A request for indexes 2, 3, 4 and 5 describes the interval from index 2 up to, but not including, index 6. We write it as [2, 6). The left boundary is included; the right boundary is excluded.

![The half-open interval from index 2 up to index 6 selects four adjacent values.](./01-range-query-window.svg)

Half-open intervals are common in programming because their length is calculated by subtracting boundaries: 6 − 2 = 4. They also make adjacent ranges easy to join. [0, 3) followed by [3, 6) has no gap and no repeated position.

Some textbooks use inclusive intervals such as [2, 5]. Both conventions are valid. The important rule is to state the convention and use it consistently. The Python implementations in this chapter use half-open intervals [left, right).

A range query can ask for different answers:
- **Sum:** add all values in the interval.
- **Minimum or maximum:** find the smallest or largest value.
- **Count:** count values satisfying a condition, provided the structure stores a suitable summary.
- **Greatest common divisor:** find the largest number that divides every value in the range.
- **Custom aggregate:** combine information according to a rule that can be applied consistently.

The requested operation matters. A structure that works well for sums may not work in exactly the same way for minimums or custom operations.

## Start with the direct method

The simplest solution checks every value in the requested interval.

~~~python
def range_sum(values, left, right):
    if not 0 <= left <= right <= len(values):
        raise ValueError("invalid range")
    total = 0
    for index in range(left, right):
        total += values[index]
    return total

sales = [4, 2, 7, 1, 3, 6, 5, 8]
print(range_sum(sales, 2, 6))  # 17
~~~

The answer is 7 + 1 + 3 + 6 = 17. The function is easy to read and difficult to get wrong. Its time complexity is O(k), where k is the number of selected values. In the largest case, k can be n, so the worst-case query cost is O(n). Extra space is O(1).

This method remains a good choice when the array is small or only a few queries are expected. A faster data structure is not automatically better. Extra preprocessing, memory and implementation complexity should solve a real workload problem.

## Prefix sums: pay once, answer sums quickly

Suppose the values do not change after loading, but many range-sum queries are expected. We can prepare a second array called a **prefix-sum array**.

Define prefix[0] as zero. Each next entry is the previous total plus the next value:

~~~python
def build_prefix_sums(values):
    prefix = [0]
    for value in values:
        prefix.append(prefix[-1] + value)
    return prefix

def query_prefix_sum(prefix, left, right):
    if not 0 <= left <= right < len(prefix):
        raise ValueError("invalid range")
    return prefix[right] - prefix[left]

sales = [4, 2, 7, 1, 3, 6, 5, 8]
prefix = build_prefix_sums(sales)
print(prefix)                         # [0, 4, 6, 13, 14, 17, 23, 28, 36]
print(query_prefix_sum(prefix, 2, 6)) # 17
~~~

The prefix entry at position i stores the sum of original values before i. Therefore, the sum of [left, right) is the total before right minus the total before left. The values before left cancel out.

![Prefix sums turn a range sum into the difference between two cumulative totals.](./02-prefix-sums-and-updates.svg)

Building the prefix array takes O(n) time and O(n) additional space. Each query takes O(1) time because it performs two array reads and one subtraction. This is excellent when the original values are static.

## What changes when a value changes?

Suppose the value at index 2 changes from 7 to 10. The prefix totals at positions 3, 4, 5 and every later position must also increase by 3. A single point update can therefore require O(n) changes in the prefix array.

This creates a workload decision:

| Workload | Reasonable first choice |
|---|---|
| Small array, very few queries | Direct scan |
| Static values, many sum queries | Prefix sums |
| Point updates and prefix or range sums | Fenwick tree |
| Flexible range aggregates and point updates | Segment tree |
| Range updates and range queries | Segment tree with lazy propagation |
| Static minimum or maximum queries | Sparse table |

A **workload** describes what a system does repeatedly: which operations occur, how often they occur, how much data exists and whether the data changes. Choosing a data structure means designing for this workload rather than choosing the most advanced option by name.

## Worked workload comparison

Assume a report contains one million event values and asks ten million range sums. If the values never change, prefix sums are attractive: one O(n) preparation pass, then O(1) per query.

Now imagine a live dashboard where values are corrected continuously and each correction is followed by queries. Prefix sums require updating a long suffix. A Fenwick tree can update one position and maintain prefix totals in O(log n) time. If the dashboard also needs different aggregates or interval updates, a segment tree may be a better fit.

There is no universal winner. A data structure is a set of operations with costs and rules. The right choice follows from those operations and costs.

## Practical exercise

Use the array [5, 1, 4, 2, 8, 3].

1. Calculate the sum of [1, 4) by hand.
2. Write a direct range-sum function using half-open boundaries.
3. Build a prefix-sum array and answer the same query.
4. Change the value at index 2 from 4 to 10. Which prefix entries must change?
5. Describe one workload where prefix sums are better than a Fenwick tree.

### Answer guidance

The sum of [1, 4) is 1 + 4 + 2 = 7. The prefix array is [0, 5, 6, 10, 12, 20, 23]. The query is prefix[4] − prefix[1] = 12 − 5 = 7. After changing index 2 by +6, prefix positions 3 through the final entry must increase by 6. Prefix sums are often preferable when the source array is static because they are simpler and answer each sum query in O(1).

## Common mistakes

- Treating the right boundary of [left, right) as included.
- Forgetting that a prefix array has one extra entry.
- Subtracting prefix[left] from the wrong endpoint.
- Using prefix sums for frequently updated data without accounting for update cost.
- Assuming a complicated tree is always faster or more appropriate.
- Comparing implementations that use different interval conventions.

## Summary

A range query asks about a continuous section of an ordered collection. A direct scan is simple but may take O(n). Prefix sums use O(n) preprocessing and memory to answer static range-sum queries in O(1), but a point update can change many prefix entries. Before choosing a specialised structure, identify the query type, update pattern, data size and required response time.

## Key terminology

- **Range:** a continuous interval of positions in a collection.
- **Range query:** a request to calculate an aggregate over a range.
- **Half-open interval:** an interval that includes its left boundary and excludes its right boundary.
- **Prefix sum:** a cumulative total of all values before a particular position.
- **Static data:** data that is not changed after its initial preparation.
- **Point update:** a change to one position.
- **Workload:** the mix and frequency of operations expected in a system.

## Knowledge assessment

1. What does the interval [2, 6) include?
2. Why does a half-open interval make its length easy to calculate?
3. What is the worst-case time complexity of a direct range-sum scan?
4. Why does a prefix-sum query use subtraction?
5. Why is prefix-sum construction O(n)?
6. What happens to prefix entries after a point update?
7. Give one workload where direct scanning is reasonable.
8. Which structures should you investigate when point updates are frequent?

## Further reading

- CP-Algorithms, Prefix Sums: https://cp-algorithms.com/dynamic_programming/intro-to-dp.html
- Open Data Structures: https://opendatastructures.org/
