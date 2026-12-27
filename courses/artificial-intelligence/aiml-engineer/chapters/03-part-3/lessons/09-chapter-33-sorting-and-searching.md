---
lesson_id: AIML-ENGINEER-CH03-L09
title: "Sorting and Searching"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 44
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-33-sorting-and-searching"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Sorting and Searching

### Learning Objectives

By the end of this chapter you will be able to:

- Implement and analyze every major sorting algorithm from first principles

- Understand when to use each sorting algorithm based on data characteristics

- Master binary search and its most powerful variants used in real interviews

- Recognize the patterns that signal a binary search solution in disguise

- Implement non-comparison sorts that break the O(n log n) barrier

- Solve the sorting and searching interview questions asked at top companies

- Apply sorting and searching to real ML and data engineering problems

### Introduction

Sorting and searching are the most fundamental operations in computer science. Every database index, every ranked retrieval system, every nearest-neighbor search, and every efficient lookup structure is built on top of these two ideas.

For ML engineers, sorting and searching appear constantly. Feature ranking, top-k retrieval, beam search, threshold tuning, percentile computation, and model output ranking all reduce to sorting and searching problems under the hood. Understanding them deeply — not just knowing they exist, but being able to implement, analyze, and adapt them — separates engineers who understand their tools from those who just use them.

This chapter covers everything from the simplest O(n²) algorithms that teach the fundamentals, through the practical O(n log n) workhorses, to the linear-time non-comparison sorts and the deceptively powerful binary search variants that appear constantly in coding interviews.

### Why Sorting Matters in AI/ML

Before the algorithms, here is where you will encounter sorting directly in ML work:

Top-k retrieval in RAG:          Sort embedding similarities, take top k
Beam search in LLMs:             Sort candidate sequences by probability score
Feature importance ranking:      Sort feature importance scores descending
Percentile/quantile features:    Sort values, find position
Non-maximum suppression (NMS):   Sort bounding boxes by confidence score
Learning to rank (LTR):          Sort predictions to match optimal ranking
Priority queues in A* search:    Heap sort underlying structure
Bucket-based batching:           Sort sequences by length for efficient padding
Data preprocessing:              Sort by timestamp for temporal train/test split

### Simple Sorting Algorithms

These O(n²) algorithms are rarely used in production but are essential to understand. They teach the core mechanics and appear in interviews as warmup questions or as the basis for more complex variants.

### Bubble Sort

Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. Each full pass "bubbles" the largest unsorted element to its correct position.

```py
def bubble_sort(arr):
    """
    Sorts in place using bubble sort.
    Time:  O(n²) average and worst, O(n) best (already sorted with optimization)
    Space: O(1) auxiliary
    Stable: Yes
    """
    n = len(arr)

    for i in range(n):
        # After i passes, the last i elements are in place
        swapped = False  # Optimization: early exit if no swaps occurred

        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True

        if not swapped:
            # Array is already sorted — exit early
            break

    return arr


# Trace through [5, 3, 8, 1, 2]:
# Pass 1: [3,5,8,1,2] → [3,5,8,1,2] → [3,5,1,8,2] → [3,5,1,2,8]
# Pass 2: [3,5,1,2,8] → [3,1,5,2,8] → [3,1,2,5,8]
# Pass 3: [1,3,2,5,8] → [1,2,3,5,8]
# Pass 4: no swaps → done

print(bubble_sort([5, 3, 8, 1, 2]))   # [1, 2, 3, 5, 8]
```

### Selection Sort

Finds the minimum element from the unsorted portion and places it at the beginning. Repeat for the remaining unsorted portion.

```py
def selection_sort(arr):
    """
    Sorts in place by repeatedly selecting the minimum.
    Time:  O(n²) always — no early exit possible
    Space: O(1) auxiliary
    Stable: No (swapping can change relative order of equal elements)
    """
    n = len(arr)

    for i in range(n):
        # Find the minimum element in arr[i:]
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j

        # Swap it to position i
        arr[i], arr[min_idx] = arr[min_idx], arr[i]

    return arr


# Key property: makes exactly n-1 swaps — useful when swap cost is high
# (e.g. writing to flash memory where write operations are expensive)

print(selection_sort([64, 25, 12, 22, 11]))   # [11, 12, 22, 25, 64]
```

### Insertion Sort

Builds the sorted array one element at a time by inserting each new element into its correct position among the already-sorted elements.

```py
def insertion_sort(arr):
    """
    Sorts in place by building a sorted prefix.
    Time:  O(n²) average and worst, O(n) best (already sorted)
    Space: O(1) auxiliary
    Stable: Yes
    Adaptive: Yes — performs well on nearly-sorted data
    """
    for i in range(1, len(arr)):
        key = arr[i]        # Element to be inserted
        j = i - 1

        # Shift elements greater than key one position to the right
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = key    # Insert key in its correct position

    return arr


# This is why Python's TimSort uses insertion sort for small subarrays
# (typically n < 64) — it has tiny overhead and is cache-friendly

print(insertion_sort([12, 11, 13, 5, 6]))   # [5, 6, 11, 12, 13]
```

### Comparison of Simple Sorts

Algorithm       Best    Average  Worst   Space  Stable  Use When
----------------------------------------------------------------------------
Bubble Sort     O(n)    O(n²)    O(n²)   O(1)   Yes     Teaching only
Selection Sort  O(n²)   O(n²)    O(n²)   O(1)   No      Minimizing swaps
Insertion Sort  O(n)    O(n²)    O(n²)   O(1)   Yes     Small or nearly sorted

### Efficient Sorting Algorithms

### Merge Sort

Divide the array in half, recursively sort each half, then merge the two sorted halves. The merge step is where the real work happens.

```py
def merge_sort(arr):
    """
    Divide and conquer sorting.
    Time:  O(n log n) always — guaranteed
    Space: O(n) auxiliary for the merge step
    Stable: Yes
    Not in-place: requires extra memory
    """
    if len(arr) <= 1:
        return arr

    # Divide
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    # Conquer (merge)
    return merge(left, right)


def merge(left, right):
    """
    Merges two sorted arrays into one sorted array.
    Time:  O(n + m) where n, m are the lengths of left and right
    Space: O(n + m)
    """
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        # Stable sort: use <= to maintain relative order of equal elements
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    # Append remaining elements (at most one of these loops will execute)
    result.extend(left[i:])
    result.extend(right[j:])

    return result


print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
# [3, 9, 10, 27, 38, 43, 82]
```

The recursion tree for merge sort makes the complexity obvious:

Level 0 (root):  [38, 27, 43, 3, 9, 82, 10]     — 1 array,  n work to merge
Level 1:         [38, 27, 43]   [3, 9, 82, 10]   — 2 arrays, n work total
Level 2:         [38][27,43]  [3,9]  [82,10]      — 4 arrays, n work total
Level 3:         leaves                            — 7 arrays, n work total

Depth = log₂(n) levels, each doing O(n) work total → O(n log n)

### Merge Sort in ML: External Sorting

```py
def merge_sort_by_key(data, key_func):
    """
    Sort any dataset by a custom key function.
    Used for sorting training examples by sequence length
    before batching — reduces padding waste.
    """
    if len(data) <= 1:
        return data

    mid = len(data) // 2
    left = merge_sort_by_key(data[:mid], key_func)
    right = merge_sort_by_key(data[mid:], key_func)

    return merge_by_key(left, right, key_func)


def merge_by_key(left, right, key_func):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if key_func(left[i]) <= key_func(right[j]):
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result


# Sort training sequences by length for efficient batching
sequences = [
    {"text": "The cat sat.", "label": 1},
    {"text": "Machine learning models require large amounts of data.", "label": 0},
    {"text": "AI", "label": 1},
    {"text": "Deep learning.", "label": 0},
]

sorted_sequences = merge_sort_by_key(sequences, key_func=lambda x: len(x["text"]))
for s in sorted_sequences:
    print(f"Length {len(s['text']):3d}: {s['text']}")
```

### Quick Sort

Pick a pivot, partition the array so elements less than the pivot come before it and elements greater come after it, then recursively sort each partition.

```py
def quick_sort(arr, low=0, high=None):
    """
    In-place divide and conquer sorting.
    Time:  O(n log n) average, O(n²) worst case (bad pivot)
    Space: O(log n) average stack space (in-place)
    Stable: No
    Cache friendly: Yes (in-place, good locality)
    """
    if high is None:
        high = len(arr) - 1

    if low < high:
        pivot_idx = partition(arr, low, high)
        quick_sort(arr, low, pivot_idx - 1)    # Sort left of pivot
        quick_sort(arr, pivot_idx + 1, high)   # Sort right of pivot

    return arr


def partition(arr, low, high):
    """
    Lomuto partition scheme.
    Picks last element as pivot.
    Returns final position of pivot.
    """
    pivot = arr[high]
    i = low - 1    # Index of smaller element

    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]

    # Place pivot in correct position
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


print(quick_sort([10, 7, 8, 9, 1, 5]))
# [1, 5, 7, 8, 9, 10]
```

### Quick Sort with Median-of-Three Pivot

The naive quicksort degrades to O(n²) on already-sorted input if you always pick the last element as pivot. Median-of-three selects a better pivot:

```py
def median_of_three_pivot(arr, low, high):
    """
    Returns the median of arr[low], arr[mid], arr[high].
    Places the median at arr[high] for Lomuto partition.
    """
    mid = (low + high) // 2

    # Sort low, mid, high
    if arr[low] > arr[mid]:
        arr[low], arr[mid] = arr[mid], arr[low]
    if arr[low] > arr[high]:
        arr[low], arr[high] = arr[high], arr[low]
    if arr[mid] > arr[high]:
        arr[mid], arr[high] = arr[high], arr[mid]

    # arr[mid] is now the median — place it at high-1 for efficiency
    arr[mid], arr[high - 1] = arr[high - 1], arr[mid]
    return arr[high - 1]


def quick_sort_robust(arr, low=0, high=None):
    """
    Quicksort with median-of-three pivot selection.
    Falls back to insertion sort for small subarrays (like Python's TimSort).
    """
    if high is None:
        high = len(arr) - 1

    if high - low < 10:
        # Insertion sort is faster for small arrays
        for i in range(low + 1, high + 1):
            key = arr[i]
            j = i - 1
            while j >= low and arr[j] > key:
                arr[j + 1] = arr[j]
                j -= 1
            arr[j + 1] = key
        return arr

    pivot = median_of_three_pivot(arr, low, high)
    pivot_idx = partition(arr, low, high)
    quick_sort_robust(arr, low, pivot_idx - 1)
    quick_sort_robust(arr, pivot_idx + 1, high)
    return arr
```

### Heap Sort

Uses a binary heap data structure. Build a max-heap from the array, then repeatedly extract the maximum to build the sorted array in place.

```py
def heap_sort(arr):
    """
    In-place sorting using a binary max-heap.
    Time:  O(n log n) always — guaranteed, like merge sort
    Space: O(1) auxiliary — better than merge sort
    Stable: No
    Not cache-friendly: heap access pattern has poor locality
    """
    n = len(arr)

    # Step 1: Build a max-heap
    # Start from the last non-leaf node and heapify down
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Step 2: Extract elements from heap one by one
    for i in range(n - 1, 0, -1):
        # Move current root (max) to end
        arr[0], arr[i] = arr[i], arr[0]
        # Heapify the reduced heap
        heapify(arr, i, 0)

    return arr


def heapify(arr, heap_size, root_idx):
    """
    Ensures the subtree rooted at root_idx satisfies the max-heap property.
    Assumes subtrees are already valid heaps.
    Time: O(log n)
    """
    largest = root_idx
    left  = 2 * root_idx + 1
    right = 2 * root_idx + 2

    # Check if left child exists and is greater than root
    if left < heap_size and arr[left] > arr[largest]:
        largest = left

    # Check if right child exists and is greater than current largest
    if right < heap_size and arr[right] > arr[largest]:
        largest = right

    # If root is not the largest, swap and continue heapifying
    if largest != root_idx:
        arr[root_idx], arr[largest] = arr[largest], arr[root_idx]
        heapify(arr, heap_size, largest)


print(heap_sort([12, 11, 13, 5, 6, 7]))
# [5, 6, 7, 11, 12, 13]
```

### Python's Built-in Sort: TimSort

Python's sorted() and list.sort() implement TimSort — a hybrid of merge sort and insertion sort designed for real-world data.

```py
import functools

# Standard sorting
data = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
print(sorted(data))                     # Ascending (new list)
print(sorted(data, reverse=True))       # Descending

# Sort with key function — critical for ML
models = [
    {"name": "ResNet50",       "accuracy": 0.924, "params": 25_557_032},
    {"name": "EfficientNetB0", "accuracy": 0.931, "params":  5_330_564},
    {"name": "VGG16",          "accuracy": 0.916, "params": 138_357_544},
    {"name": "MobileNetV3",    "accuracy": 0.907, "params":   5_483_032},
]

# Sort by accuracy descending
by_accuracy = sorted(models, key=lambda m: m["accuracy"], reverse=True)
for m in by_accuracy:
    print(f"{m['name']:<20} accuracy={m['accuracy']:.3f}")

# Sort by multiple criteria: first by accuracy desc, then by params asc
by_accuracy_then_params = sorted(
    models,
    key=lambda m: (-m["accuracy"], m["params"])
)

# Stable sort: equal elements maintain original relative order
# This is guaranteed in Python's sort
scores = [(0.95, "modelA"), (0.87, "modelB"), (0.95, "modelC")]
sorted_scores = sorted(scores, key=lambda x: x[0], reverse=True)
# modelA and modelC are tied — their original order is preserved
# [(0.95, 'modelA'), (0.95, 'modelC'), (0.87, 'modelB')]
print(sorted_scores)
```

### Efficiency Comparison of O(n log n) Sorts

Algorithm     Time (all cases)      Space    Stable  In-Place  Use When
-------------------------------------------------------------------------------
Merge Sort    O(n log n) guaranteed O(n)     Yes     No        Need stability + guarantee
Quick Sort    O(n log n) average    O(log n) No      Yes       General purpose, cache-friendly
Heap Sort     O(n log n) guaranteed O(1)     No      Yes       O(1) space + guarantee needed
TimSort       O(n log n) average    O(n)     Yes     No        Real-world data (Python default)
              O(n) best case

### Non-Comparison Sorts

Comparison-based sorting has a proven lower bound of O(n log n). But if you know something about your data — its range, its digit structure — you can sort in O(n).

### Counting Sort

Count the occurrences of each value, then reconstruct the sorted array from the counts. Only works when values are integers in a known range.

```py
def counting_sort(arr, max_val=None):
    """
    Sorts integers in a known range.
    Time:  O(n + k) where k = range of values (max_val - min_val)
    Space: O(k) for the count array
    Stable: Yes (with care in implementation)
    Limitation: only works for non-negative integers (or mapped values)
    """
    if not arr:
        return arr

    if max_val is None:
        max_val = max(arr)

    # Step 1: Count occurrences
    count = [0] * (max_val + 1)
    for num in arr:
        count[num] += 1

    # Step 2: Compute prefix sums (cumulative counts)
    # count[i] now holds how many elements are <= i
    for i in range(1, len(count)):
        count[i] += count[i - 1]

    # Step 3: Build output array (iterate in reverse for stability)
    output = [0] * len(arr)
    for num in reversed(arr):
        output[count[num] - 1] = num
        count[num] -= 1

    return output


# Use case in ML: sorting class labels (0 to C-1) during dataset analysis
labels = [3, 1, 0, 2, 1, 3, 0, 1, 2, 3]
print(counting_sort(labels, max_val=3))
# [0, 0, 1, 1, 1, 2, 2, 3, 3, 3]

# Counting sort is the subroutine inside radix sort
```

### Radix Sort

Sort integers digit by digit from least significant to most significant, using counting sort as a stable subroutine at each digit position.

```py
def radix_sort(arr):
    """
    Sorts integers by processing one digit at a time.
    Time:  O(d × (n + b)) where d = digits, b = base (10), n = elements
           For fixed-width integers: effectively O(n)
    Space: O(n + b)
    Stable: Yes
    Limitation: non-negative integers only (without modification)
    """
    if not arr:
        return arr

    max_val = max(arr)

    # Process each digit position (1s, 10s, 100s, ...)
    exp = 1
    while max_val // exp > 0:
        arr = counting_sort_by_digit(arr, exp)
        exp *= 10

    return arr


def counting_sort_by_digit(arr, exp):
    """Stable sort based on the digit at position exp"""
    n = len(arr)
    output = [0] * n
    count = [0] * 10  # Base 10: digits 0-9

    # Count occurrences of each digit
    for num in arr:
        digit = (num // exp) % 10
        count[digit] += 1

    # Prefix sums
    for i in range(1, 10):
        count[i] += count[i - 1]

    # Build output (reverse for stability)
    for num in reversed(arr):
        digit = (num // exp) % 10
        output[count[digit] - 1] = num
        count[digit] -= 1

    return output


data = [170, 45, 75, 90, 802, 24, 2, 66]
print(radix_sort(data))
# [2, 24, 45, 66, 75, 90, 170, 802]

# Real use case: sorting embedding IDs or token IDs — large n, bounded range
```

### Bucket Sort

Divide the input into buckets based on value ranges, sort each bucket individually (usually with insertion sort), then concatenate.

```py
def bucket_sort(arr, num_buckets=10):
    """
    Sorts floating point numbers uniformly distributed in [0, 1).
    Time:  O(n) average when input is uniformly distributed
           O(n²) worst case if all elements fall into one bucket
    Space: O(n + k) where k = number of buckets
    Stable: Yes (if inner sort is stable)
    Best for: uniformly distributed floats
    """
    if not arr:
        return arr

    # Normalize to [0, 1) if needed
    min_val = min(arr)
    max_val = max(arr)
    value_range = max_val - min_val

    if value_range == 0:
        return arr

    # Create buckets
    buckets = [[] for _ in range(num_buckets)]

    # Place each element in its bucket
    for num in arr:
        # Map to bucket index
        normalized = (num - min_val) / value_range
        bucket_idx = min(int(normalized * num_buckets), num_buckets - 1)
        buckets[bucket_idx].append(num)

    # Sort each bucket and concatenate
    result = []
    for bucket in buckets:
        result.extend(sorted(bucket))  # Insertion sort better for small buckets

    return result


# Use case in ML: sorting softmax probabilities (always in [0, 1])
probabilities = [0.87, 0.12, 0.95, 0.43, 0.67, 0.03, 0.78, 0.55]
print(bucket_sort(probabilities))
# [0.03, 0.12, 0.43, 0.55, 0.67, 0.78, 0.87, 0.95]
```

### Binary Search

Binary search finds a target in a sorted array in O(log n) time by repeatedly halving the search space. It is one of the most important algorithms to master for interviews — not just because of the basic implementation, but because of its many powerful variants.

### Basic Binary Search

```py
def binary_search(arr, target):
    """
    Finds target in sorted array arr.
    Returns index of target, or -1 if not found.
    Time:  O(log n)
    Space: O(1)
    """
    left, right = 0, len(arr) - 1

    while left <= right:
        # Use (left + right) // 2 carefully:
        # In languages with integer overflow (Java, C++), this can overflow
        # Safer: mid = left + (right - left) // 2
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1   # Target is in right half
        else:
            right = mid - 1  # Target is in left half

    return -1   # Target not found


arr = [2, 3, 4, 10, 40, 50, 70, 80]
print(binary_search(arr, 10))    # 3
print(binary_search(arr, 5))     # -1
```

### The Critical Insight: Binary Search Template

Most binary search bugs come from incorrect boundary conditions. Here is the mental model that handles all variants correctly:

Invariant: the answer is always in [left, right]
Loop condition: left <= right (for exact search), left < right (for boundary search)
Update: never let left or right stand still — always move by at least 1

left  = mid + 1  when arr[mid] < target (too small, go right)
right = mid - 1  when arr[mid] > target (too big, go left)

### Finding the Left Boundary (First Occurrence)

```py
def find_left_boundary(arr, target):
    """
    Finds the leftmost index where arr[i] == target.
    Returns -1 if target not found.
    Used for: finding first occurrence in duplicates,
              finding first element >= target (lower bound)
    Time: O(log n)
    """
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            result = mid       # Record this position
            right = mid - 1   # But keep searching LEFT for earlier occurrence
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result


arr = [1, 2, 2, 2, 3, 4, 5]
print(find_left_boundary(arr, 2))    # 1 — first occurrence of 2
print(find_left_boundary(arr, 6))    # -1
```

### Finding the Right Boundary (Last Occurrence)

```py
def find_right_boundary(arr, target):
    """
    Finds the rightmost index where arr[i] == target.
    Returns -1 if target not found.
    Time: O(log n)
    """
    left, right = 0, len(arr) - 1
    result = -1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            result = mid      # Record this position
            left = mid + 1    # But keep searching RIGHT for later occurrence
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result


arr = [1, 2, 2, 2, 3, 4, 5]
print(find_right_boundary(arr, 2))   # 3 — last occurrence of 2
```

### Count Occurrences Using Left and Right Boundaries

```py
def count_occurrences(arr, target):
    """
    Counts how many times target appears in sorted arr.
    Time: O(log n)
    """
    left  = find_left_boundary(arr, target)
    right = find_right_boundary(arr, target)

    if left == -1:
        return 0
    return right - left + 1


arr = [1, 2, 2, 2, 2, 3, 4, 5]
print(count_occurrences(arr, 2))   # 4
print(count_occurrences(arr, 6))   # 0
```

### Lower Bound and Upper Bound

These are the Python bisect module equivalents — fundamental for sorted array manipulation.

```py
def lower_bound(arr, target):
    """
    Returns the leftmost index where arr[i] >= target.
    If all elements < target, returns len(arr).
    Equivalent to: bisect.bisect_left(arr, target)
    Time: O(log n)
    """
    left, right = 0, len(arr)   # Note: right = len(arr), not len(arr)-1

    while left < right:          # Note: strict <, not <=
        mid = left + (right - left) // 2

        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid          # Note: right = mid, not mid-1

    return left


def upper_bound(arr, target):
    """
    Returns the leftmost index where arr[i] > target.
    If all elements <= target, returns len(arr).
    Equivalent to: bisect.bisect_right(arr, target)
    Time: O(log n)
    """
    left, right = 0, len(arr)

    while left < right:
        mid = left + (right - left) // 2

        if arr[mid] <= target:
            left = mid + 1
        else:
            right = mid

    return left


arr = [1, 3, 3, 5, 7, 9]
print(lower_bound(arr, 3))    # 1 — first index with value >= 3
print(upper_bound(arr, 3))    # 3 — first index with value > 3
print(upper_bound(arr, 3) - lower_bound(arr, 3))  # 2 — count of 3s

# Python's bisect module (use in practice)
import bisect
print(bisect.bisect_left(arr, 3))    # 1 — lower bound
print(bisect.bisect_right(arr, 3))   # 3 — upper bound
```

### Binary Search on Answer

This is the most powerful and interview-relevant pattern. Instead of searching for a value in an array, you binary search over the possible answer space.

The key insight: when a problem asks "find the minimum/maximum value X such that some condition is satisfied," and the condition is monotone (once true, always true; or once false, always false), you can binary search on X directly.

```py
def can_place_flowers(positions, n_flowers, min_distance):
    """
    Helper: can we place n_flowers in given positions
    such that every pair is at least min_distance apart?
    """
    count = 1
    last_pos = positions[0]

    for i in range(1, len(positions)):
        if positions[i] - last_pos >= min_distance:
            count += 1
            last_pos = positions[i]
            if count >= n_flowers:
                return True

    return count >= n_flowers


def min_distance_between_flowers(positions, n_flowers):
    """
    Aggressive Cows / Flower Placement problem.
    Given positions on a number line, place n_flowers
    such that the minimum distance between any two flowers is maximized.

    Binary search on the answer: the minimum distance.
    Time: O(n log n) — sort + O(log(max_dist)) binary searches × O(n) check
    """
    positions.sort()
    low  = 1
    high = positions[-1] - positions[0]
    result = 0

    while low <= high:
        mid = low + (high - low) // 2

        if can_place_flowers(positions, n_flowers, min_distance=mid):
            result = mid      # This distance works, try larger
            low = mid + 1
        else:
            high = mid - 1    # Too large, try smaller

    return result


positions = [1, 2, 8, 4, 9]
print(min_distance_between_flowers(positions, n_flowers=3))
# 3 — place flowers at positions 1, 4, 9
 def minimum_days_to_make_bouquets(bloom_days, m_bouquets, k_flowers_each):
    """
    LeetCode 1482 — classic binary search on answer problem.

    Each flower blooms on bloom_days[i].
    To make a bouquet you need k adjacent bloomed flowers.
    We need m bouquets.
    Find the minimum number of days to wait.

    Monotone condition: if we can make m bouquets after d days,
    we can also make them after d+1 days (more flowers bloom).
    → Binary search on d.
    """
    def can_make_bouquets(days_waited):
        bouquets = 0
        consecutive = 0
        for bloom in bloom_days:
            if bloom <= days_waited:
                consecutive += 1
                if consecutive == k_flowers_each:
                    bouquets += 1
                    consecutive = 0
            else:
                consecutive = 0
        return bouquets >= m_bouquets

    if m * k_flowers_each > len(bloom_days):
        return -1  # Impossible

    low, high = min(bloom_days), max(bloom_days)
    result = -1

    while low <= high:
        mid = low + (high - low) // 2
        if can_make_bouquets(mid):
            result = mid
            high = mid - 1   # Try fewer days
        else:
            low = mid + 1    # Need more days

    return result


bloom_days = [1, 10, 3, 10, 2]
print(minimum_days_to_make_bouquets(bloom_days, m_bouquets=3, k_flowers_each=1))
# 3
```

### Binary Search on a Rotated Sorted Array

A classic interview question that tests whether you can apply binary search to a non-standard sorted structure.

```py
def search_rotated(arr, target):
    """
    Searches for target in a sorted array that has been rotated
    at some unknown pivot point.
    Example: [4, 5, 6, 7, 0, 1, 2] — rotated from [0, 1, 2, 4, 5, 6, 7]

    Key insight: even in a rotated array, at least one half
    of the current window is always sorted.
    Time: O(log n)
    """
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if arr[mid] == target:
            return mid

        # Determine which half is sorted
        if arr[left] <= arr[mid]:
            # Left half [left..mid] is sorted
            if arr[left] <= target < arr[mid]:
                # Target is in the sorted left half
                right = mid - 1
            else:
                # Target is in the right half (possibly rotated)
                left = mid + 1
        else:
            # Right half [mid..right] is sorted
            if arr[mid] < target <= arr[right]:
                # Target is in the sorted right half
                left = mid + 1
            else:
                # Target is in the left half (possibly rotated)
                right = mid - 1

    return -1


print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))   # 4
print(search_rotated([4, 5, 6, 7, 0, 1, 2], 3))   # -1
print(search_rotated([1], 0))                       # -1
```

### Finding Peak Element

```py
def find_peak_element(arr):
    """
    A peak element is an element greater than its neighbors.
    Find any peak element in O(log n).

    Key insight: if arr[mid] < arr[mid+1], there must be a peak
    in the right half (values are increasing, so they must
    eventually turn around or reach the end — both are peaks).
    Time: O(log n)
    """
    left, right = 0, len(arr) - 1

    while left < right:
        mid = left + (right - left) // 2

        if arr[mid] < arr[mid + 1]:
            # Slope going up — peak is to the right
            left = mid + 1
        else:
            # Slope going down — peak is to the left (or at mid)
            right = mid

    return left   # left == right, this is the peak index


arr = [1, 2, 3, 1]
print(arr[find_peak_element(arr)])   # 3
arr = [1, 2, 1, 3, 5, 6, 4]
print(arr[find_peak_element(arr)])   # 6 (or 2 — any peak is valid)
```

### Sorting and Searching in ML Contexts

### Top-K Elements Without Full Sort

```py
import heapq

def top_k_scores(model_scores, k):
    """
    Find the k highest scores without sorting all n scores.
    Used in: RAG retrieval, beam search, recommendation systems.
    Time: O(n log k) — much faster than O(n log n) when k << n
    Space: O(k)
    """
    # heapq.nlargest uses a min-heap of size k
    return heapq.nlargest(k, model_scores)


def top_k_with_indices(scores, k):
    """
    Returns top-k scores AND their original indices.
    Critical for: mapping retrieved embeddings back to documents.
    """
    indexed = list(enumerate(scores))
    top_k = heapq.nlargest(k, indexed, key=lambda x: x[1])
    return top_k   # List of (original_index, score) tuples


scores = [0.82, 0.91, 0.67, 0.95, 0.78, 0.88, 0.73, 0.99]
print(top_k_scores(scores, k=3))               # [0.99, 0.95, 0.91]
print(top_k_with_indices(scores, k=3))         # [(7, 0.99), (3, 0.95), (1, 0.91)]
```

### Binary Search for Threshold Tuning

```py
def find_optimal_threshold(sorted_scores, labels, target_precision):
    """
    Binary search for the classification threshold that achieves
    a target precision level.
    Used in: calibration, production deployment threshold setting.

    Assumes: as threshold increases, precision increases (monotone property)
    Time: O(n log n) — sort + O(log n) binary searches × O(n) metric compute
    """
    n = len(sorted_scores)

    def compute_precision(threshold):
        tp = sum(1 for score, label in zip(sorted_scores, labels)
                 if score >= threshold and label == 1)
        fp = sum(1 for score, label in zip(sorted_scores, labels)
                 if score >= threshold and label == 0)
        return tp / (tp + fp) if (tp + fp) > 0 else 1.0

    # Binary search over threshold values
    low, high = 0, len(sorted_scores) - 1
    best_threshold = sorted_scores[-1]

    while low <= high:
        mid = (low + high) // 2
        threshold = sorted_scores[mid]
        precision = compute_precision(threshold)

        if precision >= target_precision:
            best_threshold = threshold
            high = mid - 1   # Try lower threshold (more recall)
        else:
            low = mid + 1    # Need higher threshold (more precision)

    return best_threshold


scores = sorted([0.3, 0.6, 0.75, 0.82, 0.91, 0.95])
labels = [0, 0, 1, 1, 1, 1]
threshold = find_optimal_threshold(scores, labels, target_precision=0.90)
print(f"Optimal threshold for 90% precision: {threshold}")
```

### Non-Maximum Suppression (NMS) — Sorting in Object Detection

```py
def non_maximum_suppression(boxes, scores, iou_threshold=0.5):
    """
    NMS: removes redundant overlapping bounding boxes.
    Step 1: Sort boxes by confidence score (descending)
    Step 2: Greedily keep highest confidence box
    Step 3: Remove all boxes with high IoU overlap with kept box
    Step 4: Repeat until no boxes remain

    Time: O(n² log n) — sort + pairwise IoU comparisons
    Used in: YOLO, Faster R-CNN, all object detection models
    """
    if not boxes:
        return []

    # Sort by score descending
    order = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)

    kept = []

    while order:
        # Always keep the highest confidence box
        best_idx = order[0]
        kept.append(best_idx)
        order = order[1:]

        if not order:
            break

        # Compute IoU of best box with all remaining boxes
        remaining = []
        for idx in order:
            iou = compute_iou(boxes[best_idx], boxes[idx])
            if iou <= iou_threshold:
                remaining.append(idx)   # Keep — low overlap

        order = remaining   # Remove high-overlap boxes

    return kept


def compute_iou(box_a, box_b):
    """Compute Intersection over Union for two [x1, y1, x2, y2] boxes"""
    x1 = max(box_a[0], box_b[0])
    y1 = max(box_a[1], box_b[1])
    x2 = min(box_a[2], box_b[2])
    y2 = min(box_a[3], box_b[3])

    intersection = max(0, x2 - x1) * max(0, y2 - y1)
    area_a = (box_a[2]-box_a[0]) * (box_a[3]-box_a[1])
    area_b = (box_b[2]-box_b[0]) * (box_b[3]-box_b[1])
    union = area_a + area_b - intersection

    return intersection / union if union > 0 else 0.0
```

### Common Mistakes

### Off-by-One in Binary Search

```py
# WRONG: causes infinite loop when left + 1 == right
def broken_binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:              # Bug: should be left <= right for exact search
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid               # Bug: should be mid + 1, causes infinite loop
        else:
            right = mid              # Bug: should be mid - 1

# CORRECT
def correct_binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

### Sorting Stability Confusion

# When you sort by one key and need secondary ordering preserved,
# stability matters

# Python's sort IS stable — safe to sort multiple times
rankings = [("Alice", 95), ("Bob", 87), ("Charlie", 95), ("Diana", 87)]

# Sort by score descending — Alice and Charlie both have 95
# Stable sort preserves: Alice before Charlie (original order)
by_score = sorted(rankings, key=lambda x: x[1], reverse=True)
print(by_score)
# [('Alice', 95), ('Charlie', 95), ('Bob', 87), ('Diana', 87)]
# Alice comes before Charlie — original relative order preserved

### Modifying Array During Binary Search

# NEVER modify the array during binary search
# The sorted property must hold throughout the search
# Always sort first, then search

### Interview Questions

### Beginner Level

What is the time complexity of binary search and why?

O(log n). At each step binary search eliminates half the remaining search space. Starting with n elements, after one step we have n/2, after two steps n/4, and so on. After k steps we have n/2ᵏ elements. When n/2ᵏ = 1, we have k = log₂(n) steps. The logarithm base does not matter in Big-O notation, so it is O(log n).

Why is merge sort preferred over quicksort when stability is required?

Merge sort is stable because the merge step preserves the original relative order of equal elements — it always takes from the left subarray when elements are equal. Quicksort is not stable because the partition step can move equal elements past each other during swaps. When sorting records by a secondary key after a primary key sort (like sorting by name within the same age group), a stable sort preserves the previous ordering.

What is the difference between sorted() and list.sort() in Python?

sorted() returns a new sorted list and leaves the original unchanged. list.sort() sorts the list in place and returns None. Both use TimSort and are O(n log n). Use sorted() when you need the original list intact or are sorting an iterable that is not a list. Use .sort() when you want in-place sorting and the space saving of not creating a new list.

### Intermediate Level

When would you use counting sort over merge sort?

Counting sort is O(n + k) where k is the range of values, so it beats merge sort's O(n log n) when k is small relative to n. Use counting sort when: values are non-negative integers, the range k is bounded (ideally k ≤ n), and stability is required. Classic use cases include sorting student grades (0–100), sorting character frequencies, and as a subroutine inside radix sort. If k is much larger than n (e.g. sorting 100 values from a range of 1 to 1,000,000), counting sort wastes too much memory and merge sort is better.

How do you apply binary search when the array is not explicitly given?

Binary search on answer: instead of searching for a value in an array, define the search space as the range of possible answers and binary search over it. The key requirement is that the feasibility condition is monotone — if a value X works, either all values above X work (find minimum) or all values below X work (find maximum). This applies to problems like "minimum speed to finish tasks," "minimum days to complete work," "maximum minimum distance," and many optimization problems.

What is the worst case for quicksort and how is it avoided?

The worst case for quicksort is O(n²) and occurs when the pivot is always the smallest or largest element — for example, on an already-sorted array with naive last-element pivot selection. This creates n partitions of size 0 and n-1 instead of n/2 and n/2. It is avoided by: (1) random pivot selection — pick a random element as pivot, making worst case extremely unlikely; (2) median-of-three — use the median of the first, middle, and last elements, which handles sorted and reverse-sorted inputs; (3) three-way partitioning (Dutch National Flag) — handles inputs with many duplicate values by creating three partitions: less than, equal to, and greater than the pivot.

### Advanced Level

Explain how TimSort achieves O(n) best case on sorted input

TimSort detects natural runs — contiguous sequences that are already sorted (ascending) or reverse-sorted (descending, which it flips). If the entire input is one sorted run, TimSort detects this in a single linear scan and returns immediately — O(n). For partially sorted input, it identifies multiple runs, merges them using merge sort's O(n log n) merge step, but starts with fewer, larger runs than a naive merge sort would, giving practical speedup. The minimum run length (called minrun, typically 32–64) is chosen so that insertion sort on small runs is faster than recursive splitting.

How would you find the kth smallest element in an unsorted array in O(n) average time?

Use the QuickSelect algorithm — a variant of quicksort that only recurses into one partition instead of two. Partition around a pivot. If the pivot lands at index k, return it. If k is in the left partition, recurse left only. If k is in the right partition, recurse right only. Average case is O(n) because we expect to eliminate half the elements per step (geometric series: n + n/2 + n/4 + ... = 2n). Worst case is O(n²) with bad pivots, solved by median-of-medians for guaranteed O(n) worst case.

### Practical Exercises

Exercise 1: Implement merge sort that sorts a list of dictionaries by a given key. Test it on a list of model evaluation results sorted by f1_score descending.

Exercise 2: Given a sorted array, write a function using binary search that returns the number of elements in the range [lo, hi] inclusive. Use lower bound and upper bound functions.

Exercise 3: Implement the binary search on answer pattern to solve: given n tasks with durations and k workers, find the minimum number of days needed if each worker completes tasks in contiguous blocks.

Exercise 4: Write a function that takes a list of document similarity scores (floats between 0 and 1) and returns the top-k documents using a heap. Compare its runtime to sorting the full list.

Exercise 5: Given a rotated sorted array that may contain duplicates, write a binary search to find whether a target exists. Explain why duplicates make this harder than without them.

### Mini Project: ML Model Selection Engine

```py
# model_selection_engine.py
# Demonstrates sorting and searching applied to ML model management

import heapq
import bisect
import time
import random

class ModelRegistry:
    """
    A searchable, sortable registry of ML model evaluation results.
    Demonstrates sorting and binary search in a realistic ML context.
    """

    def __init__(self):
        self.models = []
        self._sorted_by_accuracy = []  # Maintained sorted list for binary search
        self._is_sorted = False

    def register_model(self, name, accuracy, f1, latency_ms, params_millions):
        model = {
            "name":           name,
            "accuracy":       accuracy,
            "f1":             f1,
            "latency_ms":     latency_ms,
            "params_millions":params_millions,
            "score":          self._composite_score(accuracy, f1, latency_ms)
        }
        self.models.append(model)
        bisect.insort(
            self._sorted_by_accuracy,
            (accuracy, name)    # Keep sorted list updated
        )
        self._is_sorted = False

    def _composite_score(self, accuracy, f1, latency_ms):
        """Composite score: balance accuracy, F1, and speed"""
        speed_score = 1.0 / (1.0 + latency_ms / 100.0)
        return 0.4 * accuracy + 0.4 * f1 + 0.2 * speed_score

    def top_k_models(self, k, metric="score"):
        """
        Returns top-k models by given metric.
        Time: O(n log k) using a heap
        """
        return heapq.nlargest(
            k,
            self.models,
            key=lambda m: m[metric]
        )

    def models_above_threshold(self, accuracy_threshold):
        """
        Returns all models with accuracy >= threshold.
        Uses binary search on the sorted accuracy list — O(log n + result_size)
        rather than O(n) linear scan.
        """
        # Find leftmost position where accuracy >= threshold
        idx = bisect.bisect_left(
            self._sorted_by_accuracy,
            (accuracy_threshold, "")
        )
        qualifying_names = {
            name for acc, name in self._sorted_by_accuracy[idx:]
        }
        return [m for m in self.models if m["name"] in qualifying_names]

    def find_pareto_optimal(self):
        """
        Finds Pareto-optimal models: no other model is strictly better
        on both accuracy AND latency.
        A model is dominated if another model has higher accuracy AND lower latency.
        Time: O(n log n) — sort by accuracy, then linear scan
        """
        # Sort by accuracy descending
        sorted_models = sorted(
            self.models,
            key=lambda m: (-m["accuracy"], m["latency_ms"])
        )

        pareto = []
        min_latency_seen = float("inf")

        for model in sorted_models:
            # This model is Pareto-optimal if it has lower latency
            # than any higher-accuracy model seen so far
            if model["latency_ms"] < min_latency_seen:
                pareto.append(model)
                min_latency_seen = model["latency_ms"]

        return pareto

    def rank_models(self, metric="score"):
        """Sort and rank all models by given metric"""
        ranked = sorted(self.models, key=lambda m: m[metric], reverse=True)
        return [(i + 1, m) for i, m in enumerate(ranked)]

    def binary_search_by_accuracy(self, target_accuracy):
        """
        Binary search for a model with exact accuracy match.
        Uses the maintained sorted accuracy list.
        Time: O(log n)
        """
        idx = bisect.bisect_left(
            self._sorted_by_accuracy,
            (target_accuracy, "")
        )
        if idx < len(self._sorted_by_accuracy):
            acc, name = self._sorted_by_accuracy[idx]
            if abs(acc - target_accuracy) < 1e-6:
                return next((m for m in self.models if m["name"] == name), None)
        return None

    def print_leaderboard(self, top_n=5, metric="score"):
        print(f"\n{'='*70}")
        print(f"  MODEL LEADERBOARD  (ranked by {metric})")
        print(f"{'='*70}")
        print(f"{'Rank':<6} {'Model':<22} {'Accuracy':<10} {'F1':<8} "
              f"{'Latency':<10} {'Score':<8}")
        print("-" * 70)
        for rank, model in self.rank_models(metric)[:top_n]:
            print(f"{rank:<6} {model['name']:<22} {model['accuracy']:<10.4f} "
                  f"{model['f1']:<8.4f} {model['latency_ms']:<10.1f} "
                  f"{model['score']:<8.4f}")


def main():
    registry = ModelRegistry()

    # Register a variety of models
    models_data = [
        ("BERT-base",       0.924, 0.918, 45.2,  110.0),
        ("DistilBERT",      0.901, 0.896, 22.1,   66.0),
        ("RoBERTa-large",   0.941, 0.938, 89.5,  355.0),
        ("ALBERT-base",     0.912, 0.908, 31.4,   12.0),
        ("DeBERTa-v3",      0.952, 0.949, 112.3,  86.0),
        ("MiniLM-L6",       0.883, 0.879,  8.7,   23.0),
        ("XLNet-base",      0.928, 0.924, 67.8,  117.0),
        ("Electra-small",   0.895, 0.890, 14.2,   14.0),
        ("Longformer-base", 0.919, 0.915, 78.9,  149.0),
        ("BERT-large",      0.937, 0.933, 143.2,  340.0),
    ]

    for name, acc, f1, latency, params in models_data:
        registry.register_model(name, acc, f1, latency, params)

    # Leaderboard
    registry.print_leaderboard(top_n=5, metric="score")

    # Top-k by pure accuracy
    print("\n--- Top 3 by Accuracy ---")
    for m in registry.top_k_models(k=3, metric="accuracy"):
        print(f"  {m['name']:<22} accuracy={m['accuracy']:.4f}")

    # Binary search: models above threshold
    print("\n--- Models with accuracy >= 0.92 ---")
    qualifying = registry.models_above_threshold(0.92)
    for m in sorted(qualifying, key=lambda x: x["accuracy"], reverse=True):
        print(f"  {m['name']:<22} accuracy={m['accuracy']:.4f}")

    # Pareto optimal frontier
    print("\n--- Pareto-Optimal Models (accuracy vs latency) ---")
    print("  (No other model beats these on BOTH accuracy AND speed)")
    pareto = registry.find_pareto_optimal()
    for m in sorted(pareto, key=lambda x: x["accuracy"], reverse=True):
        print(f"  {m['name']:<22} "
              f"accuracy={m['accuracy']:.4f}  "
              f"latency={m['latency_ms']:6.1f}ms")

    # Demonstrate search performance
    print("\n--- Search Performance Comparison ---")
    n_searches = 10000
    threshold = 0.92

    start = time.perf_counter()
    for _ in range(n_searches):
        [m for m in registry.models if m["accuracy"] >= threshold]
    linear_time = time.perf_counter() - start

    start = time.perf_counter()
    for _ in range(n_searches):
        registry.models_above_threshold(threshold)
    binary_time = time.perf_counter() - start

    print(f"  Linear scan:    {linear_time*1000:.2f}ms for {n_searches} searches")
    print(f"  Binary search:  {binary_time*1000:.2f}ms for {n_searches} searches")
    print(f"  Speedup:        {linear_time/binary_time:.1f}×")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Simple sorts (bubble, selection, insertion) are O(n²) — insertion sort is uniquely valuable for small or nearly-sorted arrays and is used inside TimSort and quicksort for small subarrays

- Merge sort guarantees O(n log n) with a stable sort, at the cost of O(n) extra space — ideal when stability and guaranteed performance matter

- Quicksort is O(n log n) average and O(1) extra space — cache-friendly and fast in practice, but O(n²) worst case without pivot randomization

- Heap sort guarantees O(n log n) and uses O(1) space — but poor cache behavior makes it slower in practice than quicksort despite identical asymptotic complexity

- Non-comparison sorts (counting, radix, bucket) achieve O(n) by exploiting structure in the data — they only work within specific constraints

- Binary search is O(log n) — master all variants: exact search, left boundary, right boundary, lower bound, upper bound, and search on answer

- Binary search on answer solves optimization problems where the feasibility condition is monotone — the pattern appears constantly in interviews

- bisect.bisect_left and bisect.bisect_right are production-quality binary search implementations — use them in real code

- Top-k retrieval with heapq.nlargest is O(n log k) — significantly faster than full sort when k is much smaller than n

- NMS in object detection, beam search in LLMs, and threshold tuning in classification all reduce to sorting and searching problems

### Cheat Sheet

```py
# Python sort (TimSort) — O(n log n)
sorted(arr)                              # New sorted list
arr.sort()                               # In-place, returns None
sorted(data, key=lambda x: x["score"])  # Sort by key
sorted(data, key=lambda x: -x["score"]) # Descending via negation
sorted(data, key=lambda x: (x["a"], -x["b"]))  # Multi-key

# Binary search (bisect module)
import bisect
bisect.bisect_left(arr, x)   # Leftmost index where arr[i] >= x (lower bound)
bisect.bisect_right(arr, x)  # Leftmost index where arr[i] > x  (upper bound)
bisect.insort(arr, x)        # Insert x maintaining sorted order — O(n)

# Binary search template (exact)
left, right = 0, len(arr) - 1
while left <= right:
    mid = left + (right - left) // 2
    if arr[mid] == target: return mid
    elif arr[mid] < target: left = mid + 1
    else: right = mid - 1

# Left boundary template
result = -1
while left <= right:
    mid = left + (right - left) // 2
    if arr[mid] == target: result = mid; right = mid - 1
    elif arr[mid] < target: left = mid + 1
    else: right = mid - 1

# Binary search on answer template
low, high = min_possible_answer, max_possible_answer
result = -1
while low <= high:
    mid = (low + high) // 2
    if feasible(mid):
        result = mid
        high = mid - 1   # Find minimum (flip for maximum)
    else:
        low = mid + 1

# Top-k (faster than full sort when k << n)
import heapq
heapq.nlargest(k, arr)                   # O(n log k)
heapq.nsmallest(k, arr)                  # O(n log k)
heapq.nlargest(k, data, key=lambda x: x["score"])

# Complexity summary
# Bubble/Selection/Insertion: O(n²) — only for small n or nearly sorted
# Merge Sort:  O(n log n) guaranteed, O(n) space, stable
# Quick Sort:  O(n log n) average, O(log n) space, unstable
# Heap Sort:   O(n log n) guaranteed, O(1) space, unstable
# Counting:    O(n + k),  integers only
# Radix:       O(d × n),  integers only
# Binary Search: O(log n) — array must be sorted
```

### Revision Notes

- Insertion sort best case O(n) — use it for small n or nearly sorted arrays (< 64 elements is typical threshold in production sorts)

- Merge sort is the only O(n log n) sort that is also stable — important when sort order for equal elements must be preserved

- Quicksort worst case O(n²) happens on sorted input with bad pivot — always use random pivot or median-of-three in production

- Heap sort is rarely used directly — its cache-unfriendly access pattern makes it slower than quicksort despite same complexity

- Counting sort requires O(k) space — impractical when the value range k >> n

- Binary search requires a sorted input — the cost to sort first (O(n log n)) pays off if you make many (O(log n)) searches

- bisect_left returns the leftmost valid insertion point — equivalent to lower bound (first index ≥ target)

- bisect_right returns rightmost valid insertion point — equivalent to upper bound (first index > target)

- Binary search on answer: define feasibility function, verify it is monotone, set search bounds to answer range

- heapq.nlargest(k, arr) is O(n log k) — use it instead of sorted(arr)[-k:] which is O(n log n) when k << n

### Further Reading

- Introduction to Algorithms (CLRS) — Chapters 6, 7, 8: heap sort, quicksort, linear-time sorting

- Algorithm Design Manual (Skiena) — Chapter 4: sorting and searching

- Python's TimSort explanation (original design document): https://svn.python.org/projects/python/trunk/Objects/listsort.txt

- Binary Search by template (LeetCode discuss): https://leetcode.com/discuss/general-discussion/786126

- Competitive Programmer's Handbook — Chapter 3: sorting

### Assignment

You are building the retrieval layer for a production RAG system. Implement the following pipeline entirely using sorting and searching concepts from this chapter.

The system has:

- A corpus of 100,000 documents, each with a pre-computed embedding similarity score against a query

- A latency budget: retrieval must return results in under 10ms

- A quality target: returned documents must have similarity score ≥ 0.75

- A diversity requirement: no two returned documents should come from the same source domain

Implement four functions:

- fast_top_k(scores, documents, k) — Return top-k documents by similarity score in O(n log k) time. Do not sort the entire corpus.

- filter_by_threshold(sorted_scores, sorted_docs, threshold) — Using binary search on the pre-sorted similarity scores, return all documents above a threshold in O(log n + result_size) time.

- diverse_top_k(scores, documents, k, domain_key) — Return top-k documents such that at most one document per domain is included. Use a sorting-based greedy approach.

- benchmark_retrieval(corpus_size) — Generate a synthetic corpus of corpus_size documents with random scores, run all three retrieval methods, and print a timing comparison table showing how each method scales from n=1,000 to n=100,000.

Checkpoint

Current position: Part 5 → Chapter 34 Complete

Part 5: Data Structures and Algorithms is now complete.

Next: Part 6 → Chapter 35: Introduction to Machine Learning

Type Continue to proceed to Chapter 35.

