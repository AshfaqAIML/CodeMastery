---
lesson_id: DATA-STRUCTURES-CH09-L03
title: "Building a Heap and Heapsort"
chapter_id: DATA-STRUCTURES-CH09
course_id: DATA-STRUCTURES
status: completed
order: 3
---

# Building a Heap and Heapsort

## Why this matters

The previous lesson showed how to insert one value at a time. But what if a file already contains one million values and you want to turn all of them into a heap? Repeated insertion works, but there is a faster method: build the heap from the bottom upward.

Once a heap exists, it can also produce a sorted array using **heapsort**, a comparison-based sorting algorithm with O(n log n) worst-case time and O(1) auxiliary array space.

## Learning objectives

- Build a valid min-heap or max-heap from an unsorted array.
- Explain why bottom-up build-heap takes O(n), not O(n log n).
- Trace heapsort and explain its in-place array arrangement.
- State heapsort's time, space and stability properties.

## Two ways to build a heap

Suppose the input is [9, 4, 7, 1, 0, 3, 2].

**Repeated insertion:** Start with an empty heap and insert each value. Each insertion may take O(log n), giving O(n log n) as a simple upper bound for n insertions.

**Bottom-up construction:** Treat the input as a complete binary tree. Leaves already satisfy the heap property because they have no children. Start at the last parent and sift each parent down, moving toward the root.

The last parent in a zero-based array of length n is floor(n/2)−1. Every index after it is a leaf.

![Bottom-up build-heap processes internal nodes from the last parent back to the root.](./05-bottom-up-build-heap.svg)

## Worked min-heap construction

Input: [9, 4, 7, 1, 0, 3, 2]

- n = 7. Last parent index = floor(7/2)−1 = 2.
- Index 2 has value 7 and children 3 and 2. Swap with 2: [9, 4, 2, 1, 0, 3, 7].
- Index 1 has value 4 and children 1 and 0. Swap with 0: [9, 0, 2, 1, 4, 3, 7].
- Index 0 has value 9 and children 0 and 2. Swap with 0: [0, 9, 2, 1, 4, 3, 7].
- The value 9 now has children 1 and 4. Swap with 1: [0, 1, 2, 9, 4, 3, 7].

Result: [0, 1, 2, 9, 4, 3, 7]. Every parent is no greater than its children.

## Why build-heap is O(n)

It is tempting to say there are about n/2 parents and each sift-down costs O(log n), so construction is O(n log n). That bound is safe but loose.

Most nodes are near the bottom and can move only a small distance:
- About half the nodes are leaves and require no sift-down.
- About one quarter are one level above leaves and can move at most one level.
- About one eighth can move at most two levels.
- Only a tiny fraction are near the root and can move many levels.

The total work is proportional to:

~~~text
n/4 * 1 + n/8 * 2 + n/16 * 3 + ...
~~~

This weighted sum is bounded by a constant times n. Therefore, bottom-up build-heap is O(n). The important insight is that not every node can travel the full height.

## Heapsort using a max-heap

To sort an array in ascending order, heapsort commonly uses a max-heap:

1. Build a max-heap. The largest value is at index 0.
2. Swap the root with the final value in the active heap.
3. Reduce the active heap size by one. The maximum is now fixed in its final sorted position.
4. Sift the new root down within the active heap.
5. Repeat until only one active item remains.

![Heapsort repeatedly moves the maximum to the sorted suffix.](./06-heapsort-phases.svg)

Example input: [4, 10, 3, 5, 1].

One valid max-heap is [10, 5, 3, 4, 1].
- Swap 10 with the final active value 1; sift down the root. The fixed suffix begins with 10.
- Repeat: move the next maximum 5 to the end of the active region.
- Continue until the active region has one value.

Final ascending order: [1, 3, 4, 5, 10].

## Python implementation

~~~python
def sift_down_max(values, size, root):
    while True:
        left = 2 * root + 1
        right = left + 1
        largest = root

        if left < size and values[left] > values[largest]:
            largest = left
        if right < size and values[right] > values[largest]:
            largest = right

        if largest == root:
            return

        values[root], values[largest] = values[largest], values[root]
        root = largest


def build_max_heap(values):
    size = len(values)
    for root in range(size // 2 - 1, -1, -1):
        sift_down_max(values, size, root)
    return values


def heapsort(values):
    build_max_heap(values)
    for end in range(len(values) - 1, 0, -1):
        values[0], values[end] = values[end], values[0]
        sift_down_max(values, end, 0)
    return values


numbers = [4, 10, 3, 5, 1]
print(heapsort(numbers))  # [1, 3, 4, 5, 10]
~~~

This implementation changes the supplied list in place. If the caller needs the original order preserved, pass a copy such as numbers.copy().

## Complexity and properties

| Stage or property | Cost |
|---|---:|
| Bottom-up build-heap | O(n) |
| Each root repair during sorting | O(log n) |
| Number of extraction placements | O(n) |
| Total heapsort time | O(n log n) |
| Auxiliary space for iterative in-place version | O(1) |

Heapsort is **not stable**: equal values may change their relative order. It is useful when predictable O(n log n) worst-case time and in-place sorting matter. In practice, other sorting algorithms may be faster on typical inputs because of cache behaviour and implementation optimisations.

## Practical exercise

1. Build a min-heap from [8, 3, 6, 1, 5, 2] using bottom-up construction. Show each processed parent.
2. Explain why starting at the last parent is sufficient.
3. Change the Python implementation to sort descending.
4. Test an empty list, a one-item list, duplicates and already sorted input.

### Answer guidance

1. Start at index 2, then 1, then 0. At each position compare the parent with its existing children and swap with the smallest child until valid.
2. Leaves cannot violate the heap property. Processing parents from the bottom upward ensures each child's subtree is already a heap before its parent is repaired.
3. Build a min-heap and move each minimum to the end, or reverse the ascending result. The former is the direct heap-based approach.
4. Expected results: empty remains empty; one item remains unchanged; duplicates remain present; sorted input remains sorted after heapsort.

## Common mistakes

- Starting at the root and moving downward during build-heap. Bottom-up construction starts at the last parent.
- Claiming O(n log n) for bottom-up build-heap without recognising the tighter O(n) bound.
- Sifting outside the active heap during heapsort. The sorted suffix must never be touched again.
- Confusing a max-heap's internal order with a sorted array.
- Claiming heapsort is stable. It is not.

## Summary

Bottom-up build-heap starts at the last parent and repairs subtrees toward the root in O(n) time. Heapsort builds a max-heap, repeatedly places the maximum at the end of the active region, and restores the heap. It runs in O(n log n) worst-case time and can sort in place, but it is not stable.

## Key terminology

- **Build-heap:** Convert an array into a valid heap.
- **Bottom-up construction:** Repair parent nodes from the last parent toward the root.
- **Heapsort:** Sort by repeatedly extracting the root of a heap.
- **Active heap:** The portion of the array still participating in heap operations.
- **Sorted suffix:** The final array region whose values are already in their final positions.
- **Stable sort:** A sort that preserves the original relative order of equal-key items.
- **In-place:** An algorithm that uses only a small, constant amount of extra working storage.

## Knowledge assessment

1. What is the last parent index for an array of length n?
2. Why is bottom-up build-heap O(n)?
3. Which heap type is convenient for ascending heapsort?
4. Why must sift-down receive the active heap size?
5. Is heapsort stable? Is its worst-case time O(n log n)?

## Further reading

- Open Data Structures: https://opendatastructures.org/
- Python sorting techniques: https://docs.python.org/3/howto/sorting.html
- CLRS, Introduction to Algorithms, heapsort chapter.
