---
lesson_id: DATA-STRUCTURES-CH02-L01
title: "Measuring Work: Big-O for Structures"
chapter_id: DATA-STRUCTURES-CH02
course_id: DATA-STRUCTURES
status: completed
difficulty: "beginner"
estimated_minutes: 30
order: 1
tags: "big-o,time-complexity,operation-analysis"
---

**Summary.** Big-O describes how an operation's work grows as input size grows. It helps compare designs without relying on one computer's stopwatch.

**Prerequisites.** Chapter 1 — A Tour of Data Structures. You should know access, search, insert, delete, update and traverse.

# Measuring Work: Big-O for Structures

## Why measuring work matters

Imagine two shops serving customers. Both can serve one person quickly. But what happens when there are 10 customers? What about 10,000? A useful comparison explains how the amount of work changes as the queue becomes larger.

Data structures need the same kind of comparison. **Big-O notation** describes an upper bound on how the work or memory required by an operation grows as the input size increases. It helps us compare designs without tying our conclusions to one laptop, language or timing test.

## What is input size?

For a data structure, input size often means the number of stored items. We usually call this number n.

- A list of 10 values has n = 10.
- A list of 1,000 values has n = 1,000.
- A list of one million values has n = 1,000,000.

The exact value matters less than how the work changes when n changes.

## Count work before using a formula

Consider this Python example:

~~~python
marks = [72, 85, 91, 68, 77]

for mark in marks:
    print(mark)
~~~

The loop visits every mark once. With 5 marks, it performs 5 visits. With 100 marks, it performs 100 visits. With n marks, it performs n visits.

This is **linear growth**, described as O(n), spoken as “order n”.

Now consider:

~~~python
marks = [72, 85, 91, 68, 77]
print(marks[2])
~~~

A normal array-like structure can reach a known position directly. The amount of work does not grow with the number of items in the same way that a full scan does. This is **constant growth**, described as O(1), spoken as “order one”.

O(1) does not mean exactly one machine instruction or one second. It means the operation's work stays bounded by a constant amount as n grows, under the usual model.

## Common growth patterns

| Big-O | Name | Plain-language pattern | Typical example |
|---|---|---|---|
| O(1) | Constant | Work stays bounded as n grows | Access an array item by index |
| O(log n) | Logarithmic | Each step reduces the remaining problem by a fixed fraction | Binary search in sorted data |
| O(n) | Linear | Work grows in proportion to the number of items | Visit every item once |
| O(n log n) | Linearithmic | Linear work repeats across logarithmically many levels | Efficient comparison sorting |
| O(n²) | Quadratic | Work can grow like n multiplied by n | Compare every pair in a simple nested loop |
| O(2ⁿ) | Exponential | Each extra input item can roughly double the work | Directly examine all subsets |

These are common patterns, not guarantees about every algorithm with a similar name. Identify the operation and its assumptions.

![Conceptual comparison of constant, logarithmic, linear, n log n and quadratic growth as input size increases.](./01-big-o-growth-patterns.svg)

## Understanding logarithmic growth

Imagine a guessing game. A secret number is among 1,024 possibilities. After each guess, you learn whether the secret number is higher or lower.

If you always guess the middle of the remaining range, each answer removes about half the possibilities:

- Start with 1,024 possibilities.
- After one comparison, about 512 remain.
- After two, about 256 remain.
- After three, about 128 remain.

The number of steps grows logarithmically because the remaining range is repeatedly halved. Binary search uses this idea, but it requires sorted data and efficient access to the middle.

## How Big-O simplifies a formula

Suppose an operation performs roughly 3n + 7 units of work. For very large n, the term that grows with n matters much more than the fixed 7. The constant multiplier 3 changes the exact amount of work, but not the growth pattern. We describe it as O(n).

Another operation might perform 4n² + 2n + 10 units of work. For large n, the squared term grows much faster than the linear and fixed terms, so we describe the growth as O(n²).

This simplification is useful for understanding growth. Constants can still matter in real programs, especially when two solutions have similar growth.

## Big-O is an upper-bound description

Big-O formally describes an asymptotic upper bound: beyond a sufficiently large input, the function does not grow faster than a constant multiple of the stated function.

In beginner conversations, O(n) is often used to describe a linear-time operation. Remember that Big-O itself is an upper bound, not an exact running time.

You may also see:

- **Theta (Θ):** a tight asymptotic bound when growth is both upper- and lower-bounded by the same rate.
- **Omega (Ω):** an asymptotic lower bound.

This course usually uses Big-O in operation tables, while stating whether a claim is best-case, average-case, worst-case or amortised.

## Best, average and worst cases

The cost of an operation can depend on the data. Consider searching for a value in an unsorted list.

~~~python
def contains(values, target):
    for value in values:
        if value == target:
            return True
    return False
~~~

- **Best case:** the value is first. One comparison is enough: O(1).
- **Worst case:** the value is last or absent. The program may inspect all n items: O(n).
- **Average case:** the expected checks depend on assumptions about where the target is and how inputs are distributed. If the target is equally likely to be at any position and is present, the expected number of checks is about (n + 1) / 2, which grows as O(n).

When reading a complexity claim, ask which case is being described.

## Costs of familiar data-structure operations

These are typical costs for common implementations. Conditions matter.

| Structure and operation | Typical cost | Important condition |
|---|---:|---|
| Array access by index | O(1) | A valid index is known |
| Search in an unsorted array | O(n) | May inspect every item |
| Dynamic-array append | O(1) amortised | Occasional resizing is included across a sequence |
| Insert at the front of an array | O(n) | Later items must shift |
| Linked-list access by position | O(n) | Follow links from the head |
| Insert after a known linked-list node | O(1) | The node is already known |
| Stack push/pop | O(1) | Standard array-backed or linked implementation |
| Queue enqueue/dequeue | O(1) | Use a suitable queue implementation |
| Balanced search-tree lookup | O(log n) | Tree remains balanced |
| Unbalanced search-tree lookup | O(n) worst case | Tree may become a chain |

A linked-list insertion being O(1) does not mean finding the insertion point is O(1). If you must walk through the list first, that search can take O(n).

## Worked example: find a student

A school has n student IDs.

**Option A — Search an unsorted list.** Check IDs one by one until the correct one is found. In the worst case, inspect n IDs: O(n).

**Option B — Search a sorted array with binary search.** Compare with the middle ID and discard half the remaining range each time: O(log n).

For a large sorted collection, O(log n) grows much more slowly than O(n). But Option B requires sorted data and efficient middle access. If the school inserts records often, maintaining sorted order also has a cost.

The best choice depends on the full workload, not one operation in isolation.

## Common mistakes

- **Thinking O(1) means one second.** It describes growth, not fixed duration.
- **Ignoring input size.** Complexity describes what happens as n changes.
- **Calling every nested loop O(n²).** Loop bounds matter; count how often the body actually runs.
- **Forgetting assumptions.** Binary search needs sorted data; balanced-tree bounds assume the tree stays balanced.
- **Confusing cases.** State whether you mean best, average or worst case.
- **Ignoring maintenance.** Keeping data sorted or balanced may require work.
- **Treating Big-O as a stopwatch result.** It predicts growth; benchmarking is a separate activity.

## Practical exercise

Identify a likely growth pattern and explain your reasoning.

1. Read one known position in an array.
2. Visit all n items exactly once.
3. Search an unsorted collection that may not contain the target.
4. Search a sorted array by repeatedly halving the remaining range.
5. Compare every item with every other item in a simple pair-checking routine.
6. Insert an item at the front of an array-like sequence containing n items.

**Stretch task:** Write a Python function that counts comparisons in a linear search. Try a target at the beginning, at the end and absent from the list.

## Answer guidance

1. O(1), because the index identifies a direct position.
2. O(n), because every item is visited once.
3. O(n) worst case, because every item may need to be checked.
4. O(log n), because the search range is repeatedly halved.
5. O(n²) when every pair among n items is considered.
6. O(n), because existing items must shift.

A suitable stretch solution:

~~~python
def linear_search_count(values, target):
    comparisons = 0

    for value in values:
        comparisons += 1
        if value == target:
            return True, comparisons

    return False, comparisons


numbers = [10, 20, 30, 40, 50]
print(linear_search_count(numbers, 10))  # (True, 1)
print(linear_search_count(numbers, 50))  # (True, 5)
print(linear_search_count(numbers, 99))  # (False, 5)
~~~

## Summary

Big-O describes how work or memory grows as input size grows. Learn O(1), O(log n), O(n), O(n log n), O(n²) and O(2ⁿ). Identify the operation, its assumptions and whether the cost is best-case, average-case, worst-case or amortised. Big-O makes structural comparisons possible, but it does not replace benchmarking.

## Key terminology

| Term | Beginner-friendly meaning |
|---|---|
| Input size (n) | The amount of data being handled |
| Big-O | A mathematical upper-bound description of how work grows |
| Time complexity | How the amount of work grows with input size |
| Space complexity | How extra memory grows with input size |
| Constant time | Work that stays bounded as input grows |
| Linear time | Work that grows in proportion to input size |
| Logarithmic time | Work that grows with repeated reductions of the remaining problem |
| Worst case | The most work an allowed input of that size can cause |
| Average case | Expected work under stated assumptions |
| Amortised cost | Average cost per operation across a sequence |
| Asymptotic | Describing growth for sufficiently large inputs |
| Tight bound | A growth description matching both upper and lower bounds |

## Knowledge check

1. What does n usually represent when analysing a data structure?
2. Why is accessing an array item by a known index usually O(1)?
3. Why is searching an unsorted list O(n) in the worst case?
4. What condition must be true before binary search can be used correctly?
5. Explain O(n) versus O(n²) in plain language.
6. Why should a complexity statement name its assumptions and case?
7. Does O(1) mean an operation always takes exactly one instruction?

## Further reading

- Pat Morin, *Open Data Structures*: https://opendatastructures.org/
- MIT OpenCourseWare, Introduction to Algorithms: https://ocw.mit.edu/
- Mark Allen Weiss, *Data Structures and Algorithm Analysis*.

## Visual Learning Lab

![Conceptual curves compare constant, logarithmic, linear and quadratic growth as input size increases.](./01-growth-curves.svg)

![A nested loop repeats n operations for each of n outer iterations, producing n squared work.](./01-operation-counting.svg)

![Best-case, average-case and worst-case analysis describe different input-dependent amounts of work.](./01-case-analysis.svg)

**Explore in 3D:** [Open the Complexity Foundations 3D Lab](../complexity-3d-lab.html#growth). Change input size and highlight individual growth curves. The graph is normalised to compare curve shapes, not exact instruction counts.
