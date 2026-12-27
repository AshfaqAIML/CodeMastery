---
lesson_id: ALGORITHMS-CH01-L02
title: "Big-O Notation"
chapter_id: ALGORITHMS-CH01
course_id: ALGORITHMS
status: published
published: true
difficulty: "beginner"
estimated_minutes: 14
order: 2
tags: "big-o,complexity,analysis"
original_slug: "big-o-notation"
---

**Summary.** How we describe algorithm efficiency.
**Prerequisites.** None recorded.

---

# Big-O Notation

Big-O describes how an algorithm's runtime or memory grows as the input size **n** grows. It is an **upper bound** on growth (ignoring constants and lower-order terms).

## Common Complexities

| Complexity | Name       | Example |
|------------|------------|---------|
| O(1)       | Constant   | Array index access |
| O(log n)   | Logarithmic | Binary search |
| O(n)       | Linear     | Single loop over input |
| O(n log n) | Linearithmic | Merge sort, heap sort |
| O(n²)      | Quadratic  | Nested loops, bubble sort |
| O(2ⁿ)      | Exponential | Naive recursion (Fibonacci) |
| O(n!)      | Factorial  | Permutations |

## Analysing Code

```python
def example(arr):
    total = 0                       # O(1)
    for x in arr:                   # O(n)
        total += x                  # O(1) inside loop
    for i in range(len(arr)):       # O(n)
        for j in range(len(arr)):   # O(n)
            if arr[i] == arr[j]:    # O(1)
                total += 1
    return total                    # Overall: O(n²) dominates
```

We keep only the **dominant** term and drop constants.

## Space Complexity

Same idea, but for memory. A recursive Fibonacci uses O(n) stack space; an iterative version uses O(1).

## Key Takeaways

- Big-O describes **growth**, not exact runtime.
- Always look at the dominant term.
- Optimising constant factors matters in practice but does not change Big-O.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
