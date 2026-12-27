---
lesson_id: ALGORITHMS-CH01-L03
title: "Sorting Algorithms"
chapter_id: ALGORITHMS-CH01
course_id: ALGORITHMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 22
order: 3
tags: "sorting,bubble,insertion,merge,quick"
original_slug: "sorting-algorithms"
---

**Summary.** Bubble, insertion, merge, and quick sort.
**Prerequisites.** None recorded.

---

# Sorting Algorithms

Sorting is one of the most studied problems in computer science. Different algorithms trade off speed, memory, and simplicity.

## Bubble Sort — O(n²)

```python
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
```

Simple but slow. Only useful for tiny or nearly-sorted inputs.

## Insertion Sort — O(n²)

```python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j+1] = arr[j]
            j -= 1
        arr[j+1] = key
```

Excellent for small or nearly-sorted inputs.

## Merge Sort — O(n log n), stable

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:]); out.extend(b[j:])
    return out
```

Guaranteed O(n log n). Uses O(n) extra space.

## Quick Sort — avg O(n log n), in-place

```python
def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo < hi:
        p = partition(arr, lo, hi)
        quick_sort(arr, lo, p-1)
        quick_sort(arr, p+1, hi)

def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo
    for j in range(lo, hi):
        if arr[j] < pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    return i
```

Average O(n log n) but worst case O(n²) on bad pivots.

## Comparison

| Algorithm      | Best      | Average   | Worst     | Space    | Stable |
|----------------|-----------|-----------|-----------|----------|--------|
| Bubble sort    | O(n)      | O(n²)     | O(n²)     | O(1)     | Yes    |
| Insertion sort | O(n)      | O(n²)     | O(n²)     | O(1)     | Yes    |
| Merge sort     | O(n log n)| O(n log n)| O(n log n)| O(n)     | Yes    |
| Quick sort     | O(n log n)| O(n log n)| O(n²)     | O(log n) | No     |

## Key Takeaways

- Use merge sort when you need guaranteed O(n log n) and stability.
- Use quick sort for average-case speed and in-place operation.
- Real-world libraries use hybrid algorithms (Timsort, introsort).

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
