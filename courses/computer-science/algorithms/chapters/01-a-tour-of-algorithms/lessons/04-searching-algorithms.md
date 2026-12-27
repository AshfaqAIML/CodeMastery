---
lesson_id: ALGORITHMS-CH01-L04
title: "Searching Algorithms"
chapter_id: ALGORITHMS-CH01
course_id: ALGORITHMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 14
order: 4
tags: "searching,linear,binary"
original_slug: "searching-algorithms"
---

**Summary.** Linear search and binary search.
**Prerequisites.** None recorded.

---

# Searching Algorithms

## Linear Search — O(n)

```python
def linear_search(arr, target):
    for i, x in enumerate(arr):
        if x == target:
            return i
    return -1
```

Works on any iterable; no preconditions.

## Binary Search — O(log n)

Requires a **sorted** array. Repeatedly halves the search range.

```python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

## Comparing

| Algorithm      | Sorted? | Complexity |
|----------------|---------|------------|
| Linear search  | No      | O(n)       |
| Binary search  | Yes     | O(log n)   |

## Common Bug: Integer Overflow

In languages with fixed ints, `mid = (lo + hi) // 2` can overflow. Use `mid = lo + (hi - lo) // 2` instead. Python ints are arbitrary precision, so it is safe.

## Key Takeaways

- Linear search works anywhere; binary search needs sorted input.
- Binary search is exponentially faster for large n.
- Many problems reduce to binary search (search over answer space).

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
