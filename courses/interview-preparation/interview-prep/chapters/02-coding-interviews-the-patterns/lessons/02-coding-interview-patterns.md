---
lesson_id: INTERVIEW-PREP-CH02-L02
title: "Coding Interview Patterns"
chapter_id: INTERVIEW-PREP-CH02
course_id: INTERVIEW-PREP
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 22
order: 2
tags: "interview,patterns,two-pointers,sliding-window,dp"
original_slug: "coding-interview-patterns"
---

**Summary.** The 15 patterns that solve most problems.
**Prerequisites.** None recorded.

---

# Coding Interview Patterns

Most coding interview problems reduce to a small set of recurring patterns. Recognising the pattern is half the battle.

## 1. Two Pointers

Use two indices moving toward each other or in the same direction.

```python
def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target: return [left, right]
        elif s < target: left += 1
        else: right -= 1
```

When to use: sorted array, palindromes, pair/triplet sums.

## 2. Sliding Window

Maintain a window over a sequence; expand/contract to optimise.

```python
def max_subarray_sum(arr, k):
    window_sum = sum(arr[:k])
    best = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i-k]
        best = max(best, window_sum)
    return best
```

When to use: contiguous subarray/substring problems.

## 3. Fast & Slow Pointers

Two pointers moving at different speeds — detects cycles.

```python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False
```

## 4. Merge Intervals

Sort by start, then merge overlapping ranges.

## 5. Cyclic Sort

Place each number in its correct index for "1 to N" problems.

## 6. In-place Reversal of a LinkedList

Reverse sections of a linked list in place.

## 7. BFS

Level-by-level traversal using a queue — shortest path in unweighted graphs.

## 8. DFS

Depth-first traversal (recursion or stack) — connected components, paths.

## 9. Two Heaps

Use a max-heap for the lower half and min-heap for the upper half — median of a stream.

## 10. Subsets / Backtracking

Generate all combinations/permutations.

## 11. Binary Search

```python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1
```

## 12. Topological Sort

Ordering with dependencies (course schedule, build order).

## 13. Top K Elements

Heap to find the k largest/smallest/frequent.

## 14. DP

Overlapping subproblems + optimal substructure.

## 15. Graph Traversals

BFS/DFS, Dijkstra, Union-Find.

## The Meta-Strategy

1. Clarify the problem and constraints.
2. Work through examples by hand.
3. Identify the pattern.
4. Sketch the approach in pseudocode.
5. Code carefully.
6. Test with examples and edge cases.
7. Discuss complexity.

## Key Takeaways

- Most interview problems fit one of ~15 patterns.
- Recognising the pattern early saves precious time.
- Always communicate your thought process — interviewers care how you think.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
