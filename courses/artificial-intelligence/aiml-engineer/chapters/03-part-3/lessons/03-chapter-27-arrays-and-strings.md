---
lesson_id: AIML-ENGINEER-CH03-L03
title: "Arrays and Strings"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 48
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-27-arrays-and-strings"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Arrays and Strings

### Learning Objectives

By the end of this chapter you will be able to:

- Understand arrays at the memory level and why they behave the way they do

- Apply the Two Pointer technique to solve a wide class of problems efficiently

- Use the Sliding Window pattern for subarray and substring problems

- Build and query Prefix Sum arrays for range sum problems

- Manipulate strings confidently using Python's built-in methods and patterns

- Implement string searching algorithms (KMP, Rabin-Karp) from scratch

- Recognize which pattern applies to which problem in an interview setting

- Solve LeetCode-style problems with optimal time and space complexity

### Introduction

Arrays and strings are the most frequently tested topics in technical interviews at every company — from early-stage startups to FAANG. They appear in roughly 35–40% of all coding interview questions. More importantly, they are the data structures you will use every single day as an AI/ML engineer: NumPy arrays, token ID arrays, embedding vectors, text corpora, sliding windows over time series data, prefix sums for attention masking.

This chapter is structured around patterns, not problems. Once you recognize the pattern a problem belongs to, the solution follows naturally. The four patterns in this chapter — Two Pointer, Sliding Window, Prefix Sum, and String Manipulation — solve hundreds of interview problems between them.

Internalize the patterns. The problems take care of themselves.

### 28.1 Array Operations and Complexity

### Memory Layout of Arrays

Understanding arrays at the memory level makes you a better engineer and a better interviewer.

Python List (dynamic array):
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  *  │  *  │  *  │  *  │  *  │  *  │  *  │     │  ← pointers to objects
└──┼──┴──┼──┴──┼──┴──┼──┴──┼──┴──┼──┴──┼──┴─────┘
   ↓     ↓     ↓     ↓     ↓     ↓     ↓
  [0]   [1]   [2]   [3]   [4]   [5]   [6]    ← actual integer objects
                                               scattered in heap memory

NumPy Array (contiguous block):
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  0  │  1  │  2  │  3  │  4  │  5  │  6  │  ← actual values, side by side
└─────┴─────┴─────┴─────┴─────┴─────┴─────┘
  ↑ single contiguous block in memory

This is why NumPy is 10–100× faster than Python lists for numerical operations — cache locality and no pointer indirection.

```py
import numpy as np
import sys
import time

# Memory comparison
py_list = list(range(1000))
np_array = np.arange(1000)

print(f"Python list memory:  {sys.getsizeof(py_list):,} bytes")
print(f"NumPy array memory:  {np_array.nbytes:,} bytes")
# Python list: ~8,056 bytes (pointers + object overhead)
# NumPy array:  8,000 bytes (pure int64 values)

# Speed comparison
py_list = list(range(1_000_000))
np_array = np.arange(1_000_000)

# Python list sum
start = time.perf_counter()
total = sum(py_list)
py_time = time.perf_counter() - start

# NumPy sum
start = time.perf_counter()
total = np.sum(np_array)
np_time = time.perf_counter() - start

print(f"\nPython list sum: {py_time * 1000:.2f} ms")
print(f"NumPy array sum: {np_time * 1000:.2f} ms")
print(f"Speedup:         {py_time / np_time:.0f}×")
```

### Time Complexity of Array Operations

```py
Operation                        Python List     NumPy Array
─────────────────────────────────────────────────────────────
Access by index    arr[i]            O(1)            O(1)
Update by index    arr[i] = v        O(1)            O(1)
Append to end      arr.append(v)     O(1) amortized  N/A (fixed size)
Insert at index    arr.insert(i, v)  O(n)            O(n)
Delete at index    del arr[i]        O(n)            O(n)
Search (linear)    v in arr          O(n)            O(n)
Slice              arr[i:j]          O(k)            O(k)
Sort               arr.sort()        O(n log n)      O(n log n)
Length             len(arr)          O(1)            O(1)
 # Demonstrating O(n) insert — everything after index must shift
import time

sizes = [1_000, 10_000, 100_000, 1_000_000]

print(f"{'Size':>12} {'Insert at 0 (ms)':>20} {'Append (ms)':>15}")
print("-" * 50)

for n in sizes:
    arr = list(range(n))

    start = time.perf_counter()
    arr.insert(0, -1)           # O(n) — shifts all elements
    insert_time = (time.perf_counter() - start) * 1000

    arr = list(range(n))
    start = time.perf_counter()
    arr.append(-1)              # O(1) amortized — no shifting
    append_time = (time.perf_counter() - start) * 1000

    print(f"{n:>12,} {insert_time:>20.4f} {append_time:>15.6f}")
```

### Dynamic Array — How Python Lists Grow

```py
# Python lists over-allocate memory to make append O(1) amortized
# When the list runs out of space, it allocates ~1.125× more capacity

import sys

arr = []
prev_size = sys.getsizeof(arr)
print(f"{'Elements':>10} {'Memory (bytes)':>16} {'Growth':>10}")
print("-" * 40)

for i in range(20):
    arr.append(i)
    curr_size = sys.getsizeof(arr)
    growth = "↑ RESIZE" if curr_size != prev_size else ""
    print(f"{i+1:>10} {curr_size:>16} {growth}")
    prev_size = curr_size

# Output shows resizing at: 1, 5, 9, 17, 25, ... elements
# Growth factor is approximately 1.125x each time
```

### Essential Array Operations

```py
# ── Array initialization patterns ────────────────────────────────
zeros = [0] * 10                    # [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
matrix = [[0] * 3 for _ in range(3)]  # 3×3 zero matrix (CORRECT)
# WRONG: [[0]*3]*3  — all rows point to the same list!

# ── Slicing ──────────────────────────────────────────────────────
arr = [10, 20, 30, 40, 50, 60, 70]
#      0    1   2   3   4   5   6
#     -7   -6  -5  -4  -3  -2  -1

print(arr[2:5])      # [30, 40, 50]      — indices 2,3,4
print(arr[:3])       # [10, 20, 30]      — first 3
print(arr[4:])       # [50, 60, 70]      — from index 4 onwards
print(arr[-3:])      # [50, 60, 70]      — last 3
print(arr[::2])      # [10, 30, 50, 70]  — every 2nd
print(arr[::-1])     # [70, 60, 50, 40, 30, 20, 10] — reversed
print(arr[1:6:2])    # [20, 40, 60]      — start:stop:step

# ── Common array operations ───────────────────────────────────────
arr = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]

print(max(arr))            # 9
print(min(arr))            # 1
print(sum(arr))            # 39
print(sorted(arr))         # [1, 1, 2, 3, 3, 4, 5, 5, 6, 9]
print(sorted(arr, reverse=True))  # descending

arr.sort()                 # in-place sort
arr.reverse()              # in-place reverse

print(arr.count(5))        # 2 — count occurrences
print(arr.index(9))        # index of first occurrence

# ── Useful for interviews ─────────────────────────────────────────
from collections import Counter

nums = [1, 2, 2, 3, 3, 3, 4]
freq = Counter(nums)
print(freq)                     # Counter({3: 3, 2: 2, 1: 1, 4: 1})
print(freq.most_common(2))      # [(3, 3), (2, 2)]

# Flatten 2D list
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [x for row in matrix for x in row]
# or:
import itertools
flat = list(itertools.chain.from_iterable(matrix))
```

### 28.2 Two Pointer Technique

### The Core Idea

The Two Pointer technique uses two index variables that traverse an array, either from opposite ends toward the middle or in the same direction at different speeds. It reduces many O(n²) brute-force problems to O(n).

Opposite direction (converging):
[1, 2, 3, 4, 5, 6, 7, 8, 9]
 ↑                         ↑
left                      right
→ move inward based on comparison

Same direction (fast/slow):
[1, 2, 2, 3, 3, 4, 5]
 ↑
slow (write head)
       ↑
      fast (read head)
→ fast reads ahead, slow writes valid elements

### Pattern Recognition

Use Two Pointer when:

- The array is sorted (or can be sorted)

- You are looking for a pair/triplet that satisfies a condition

- You need to find a subarray or window satisfying a condition (combine with sliding window)

- You need to remove duplicates in-place

- You need to partition an array

### Template 1: Opposite Ends — Pair with Target Sum

```py
def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    """
    Given a SORTED array, find indices of two numbers that add to target.
    
    Time:  O(n)
    Space: O(1)
    
    Why it works:
    - If nums[left] + nums[right] > target → right is too large, move right left
    - If nums[left] + nums[right] < target → left is too small, move left right
    - If equal → found the pair
    """
    left, right = 0, len(nums) - 1

    while left < right:
        current_sum = nums[left] + nums[right]

        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1    # Need a larger sum — move left pointer right
        else:
            right -= 1   # Need a smaller sum — move right pointer left

    return []            # No pair found


# Test
print(two_sum_sorted([1, 2, 3, 4, 6, 8, 9], 10))  # [1, 5] → 2+8=10
print(two_sum_sorted([2, 7, 11, 15], 9))           # [0, 1] → 2+7=9
print(two_sum_sorted([1, 3, 5, 7], 100))           # []
```

### Template 2: Remove Duplicates In-Place

```py
def remove_duplicates(nums: list[int]) -> int:
    """
    Remove duplicates from sorted array in-place.
    Return the length of the deduplicated array.
    
    Pattern: slow pointer = write head, fast pointer = read head
    
    Time:  O(n)
    Space: O(1) — modifies in-place
    
    Visualization:
    [1, 1, 2, 2, 3]
     s              slow writes here
        f           fast reads this
    
    Step 1: nums[fast]=1 == nums[slow]=1 → skip, fast++
    Step 2: nums[fast]=2 != nums[slow]=1 → slow++, write, fast++
    ...
    """
    if not nums:
        return 0

    slow = 0  # write pointer

    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]

    return slow + 1  # length of deduplicated portion


nums = [1, 1, 2, 2, 2, 3, 4, 4, 5]
k = remove_duplicates(nums)
print(f"Length: {k}, Array: {nums[:k]}")
# Length: 5, Array: [1, 2, 3, 4, 5]
```

### Template 3: Three Sum (Classic Interview Problem)

```py
def three_sum(nums: list[int]) -> list[list[int]]:
    """
    Find all unique triplets that sum to zero.
    
    Strategy:
    - Sort the array
    - Fix one element (outer loop)
    - Use two pointers on the remaining subarray
    - Skip duplicates carefully
    
    Time:  O(n²)
    Space: O(1) excluding output
    
    This reduces the brute-force O(n³) to O(n²).
    """
    nums.sort()
    result = []
    n = len(nums)

    for i in range(n - 2):
        # Skip duplicate values for the fixed element
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        # If smallest possible sum > 0, no solution possible
        if nums[i] > 0:
            break

        left  = i + 1
        right = n - 1

        while left < right:
            total = nums[i] + nums[left] + nums[right]

            if total == 0:
                result.append([nums[i], nums[left], nums[right]])

                # Skip duplicates for left and right
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1

                left  += 1
                right -= 1

            elif total < 0:
                left += 1
            else:
                right -= 1

    return result


print(three_sum([-1, 0, 1, 2, -1, -4]))
# [[-1, -1, 2], [-1, 0, 1]]

print(three_sum([0, 0, 0, 0]))
# [[0, 0, 0]]

print(three_sum([1, 2, 3]))
# []
```

### Template 4: Container with Most Water

```py
def max_area(height: list[int]) -> int:
    """
    Find two lines that together with the x-axis forms a container
    that holds the most water.
    
    Key insight: always move the SHORTER wall inward.
    Moving the taller wall can only decrease or maintain width
    while the height is still bounded by the shorter wall.
    Moving the shorter wall might find a taller one.
    
    Time:  O(n)
    Space: O(1)
    """
    left, right   = 0, len(height) - 1
    max_water     = 0

    while left < right:
        width     = right - left
        h         = min(height[left], height[right])
        max_water = max(max_water, width * h)

        # Move the shorter wall — it's the bottleneck
        if height[left] <= height[right]:
            left  += 1
        else:
            right -= 1

    return max_water


print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))  # 49
print(max_area([1, 1]))                         # 1


def max_area_explained(height: list[int]) -> int:
    """Same function with step-by-step trace"""
    left, right = 0, len(height) - 1
    max_water   = 0
    step        = 0

    print(f"\n{'Step':>5} {'Left':>6} {'Right':>6} "
          f"{'h[L]':>6} {'h[R]':>6} {'Width':>7} "
          f"{'Water':>7} {'Max':>7} {'Move':>8}")
    print("-" * 65)

    while left < right:
        step  += 1
        width  = right - left
        h      = min(height[left], height[right])
        water  = width * h
        max_water = max(max_water, water)
        move   = "left→" if height[left] <= height[right] else "←right"

        print(f"{step:>5} {left:>6} {right:>6} "
              f"{height[left]:>6} {height[right]:>6} {width:>7} "
              f"{water:>7} {max_water:>7} {move:>8}")

        if height[left] <= height[right]:
            left  += 1
        else:
            right -= 1

    return max_water


max_area_explained([1, 8, 6, 2, 5, 4, 8, 3, 7])
```

### Template 5: Trapping Rainwater

```py
def trap(height: list[int]) -> int:
    """
    Calculate how much rainwater can be trapped.
    
    Key insight:
    Water at position i = min(max_left[i], max_right[i]) - height[i]
    
    Two pointer approach tracks max_left and max_right on the fly.
    
    Time:  O(n)
    Space: O(1)
    
    Visualization:
        |
    |   | |
    | | | | |   |
    | | | | | | |
    0 1 2 3 4 5 6
    
    Water trapped between walls = 6 units
    """
    if not height:
        return 0

    left, right     = 0, len(height) - 1
    max_left        = height[left]
    max_right       = height[right]
    total_water     = 0

    while left < right:
        if max_left <= max_right:
            # Left side is the bottleneck
            left += 1
            max_left = max(max_left, height[left])
            # Water above current position
            total_water += max_left - height[left]
        else:
            # Right side is the bottleneck
            right -= 1
            max_right = max(max_right, height[right])
            total_water += max_right - height[right]

    return total_water


print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))  # 6
print(trap([4, 2, 0, 3, 2, 5]))                      # 9
```

### 28.3 Sliding Window

### The Core Idea

The Sliding Window technique maintains a window (contiguous subarray or substring) of variable or fixed size and slides it across the input. It avoids recomputing the window's property from scratch each time by updating incrementally.

Fixed window of size 3:
[2, 1, 5, 1, 3, 2]
 └──┘              → window = [2,1,5],  sum=8
    └──┘           → window = [1,5,1],  sum=7
       └──┘        → window = [5,1,3],  sum=9
          └──┘     → window = [1,3,2],  sum=6

Variable window (expand right, shrink left):
[a, b, c, a, b, c, b, b]
 ↑                        ← left
 ↑                        ← right (expand until invalid)
    ← shrink left until valid again

### Pattern Recognition

Use Sliding Window when:

- The problem asks for a subarray or substring satisfying a condition

- You need maximum/minimum/count of subarrays of size k

- You need the longest/shortest subarray satisfying a constraint

- The problem mentions "contiguous"

### Template 1: Fixed Size Window — Maximum Sum Subarray of Size K

```py
def max_sum_subarray_k(nums: list[int], k: int) -> int:
    """
    Find the maximum sum of any contiguous subarray of size k.
    
    Brute force: O(n*k) — recompute each window from scratch
    Sliding window: O(n) — add new element, remove old element
    
    Key insight: window_sum[i] = window_sum[i-1] + nums[i] - nums[i-k]
    """
    if len(nums) < k:
        return -1

    # Initialize first window
    window_sum = sum(nums[:k])
    max_sum    = window_sum

    print(f"Initial window {nums[:k]}: sum = {window_sum}")

    # Slide the window
    for i in range(k, len(nums)):
        # Add rightmost element, remove leftmost element
        window_sum = window_sum + nums[i] - nums[i - k]
        max_sum    = max(max_sum, window_sum)

        window = nums[i - k + 1: i + 1]
        print(f"Window {window}: sum = {window_sum}"
              f"{'  ← new max' if window_sum == max_sum else ''}")

    return max_sum


print(f"\nMax sum: {max_sum_subarray_k([2, 1, 5, 1, 3, 2], k=3)}")
# Max sum: 9  (subarray [5,1,3])

print(f"\nMax sum: {max_sum_subarray_k([2, 3, 4, 1, 5], k=2)}")
# Max sum: 7  (subarray [3,4])
```

### Template 2: Variable Size Window — Longest Substring Without Repeating Characters

```py
def length_of_longest_substring(s: str) -> int:
    """
    Find the length of the longest substring without repeating characters.
    
    Strategy:
    - Expand right pointer to include new characters
    - When a duplicate is found, shrink from left until the
      duplicate is removed
    - Track characters in current window with a set
    
    Time:  O(n) — each character is added and removed at most once
    Space: O(min(n, alphabet_size))
    
    Example: "abcabcbb"
    Window: [a]       → len 1
    Window: [ab]      → len 2
    Window: [abc]     → len 3
    Window: [bca]     → 'a' repeated, shrink until 'a' removed
    Window: [bcab]    → ... and so on
    """
    char_set     = set()
    left         = 0
    max_length   = 0

    for right in range(len(s)):
        # Shrink window from left until no duplicate
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1

        char_set.add(s[right])
        max_length = max(max_length, right - left + 1)

    return max_length


print(length_of_longest_substring("abcabcbb"))  # 3 → "abc"
print(length_of_longest_substring("bbbbb"))     # 1 → "b"
print(length_of_longest_substring("pwwkew"))    # 3 → "wke"
print(length_of_longest_substring(""))          # 0


def length_of_longest_substring_v2(s: str) -> int:
    """
    Optimized version using a dict to store character → last seen index.
    Instead of shrinking character by character, jump the left pointer
    directly past the last occurrence of the duplicate.
    
    Time:  O(n)
    Space: O(min(n, 128))  — 128 ASCII characters
    """
    char_index = {}   # char → last seen index
    left       = 0
    max_length = 0

    for right, char in enumerate(s):
        # If char was seen and is inside current window
        if char in char_index and char_index[char] >= left:
            # Jump left past the previous occurrence
            left = char_index[char] + 1

        char_index[char] = right
        max_length = max(max_length, right - left + 1)

    return max_length


print(length_of_longest_substring_v2("abcabcbb"))  # 3
```

### Template 3: Variable Window — Minimum Window Substring

```py
from collections import Counter, defaultdict

def min_window_substring(s: str, t: str) -> str:
    """
    Find the minimum window in s that contains all characters of t.
    
    This is a classic hard-level sliding window problem.
    
    Strategy:
    - need: frequency map of characters required (from t)
    - have: count of required characters currently in window
    - Expand right until window is valid (have == len(need))
    - Shrink left to minimize window while keeping it valid
    - Track the minimum valid window seen
    
    Time:  O(|s| + |t|)
    Space: O(|s| + |t|)
    """
    if not s or not t:
        return ""

    need     = Counter(t)         # {char: required_count}
    have     = defaultdict(int)   # {char: current_count_in_window}
    required = len(need)          # number of DISTINCT chars needed
    formed   = 0                  # number of distinct chars satisfying count

    left      = 0
    min_len   = float('inf')
    min_start = 0

    for right in range(len(s)):
        # Expand: add character at right to window
        char = s[right]
        have[char] += 1

        # Check if this character now satisfies its required count
        if char in need and have[char] == need[char]:
            formed += 1

        # Shrink: try to minimize window while it remains valid
        while formed == required:
            # Update minimum window
            window_size = right - left + 1
            if window_size < min_len:
                min_len   = window_size
                min_start = left

            # Remove leftmost character from window
            left_char = s[left]
            have[left_char] -= 1

            if left_char in need and have[left_char] < need[left_char]:
                formed -= 1

            left += 1

    if min_len == float('inf'):
        return ""

    return s[min_start: min_start + min_len]


print(min_window_substring("ADOBECODEBANC", "ABC"))  # "BANC"
print(min_window_substring("a", "a"))                # "a"
print(min_window_substring("a", "aa"))               # ""
```

### Template 4: Count Subarrays with Exactly K Distinct Values

```py
def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    """
    Count subarrays with exactly k distinct integers.
    
    Key trick: exactly(k) = at_most(k) - at_most(k-1)
    This converts "exactly" to "at most" which is easier with sliding window.
    
    Time:  O(n)
    Space: O(k)
    """
    def at_most_k(nums: list[int], k: int) -> int:
        """Count subarrays with AT MOST k distinct integers"""
        count  = defaultdict(int)
        left   = 0
        result = 0

        for right in range(len(nums)):
            count[nums[right]] += 1

            # Shrink window while more than k distinct values
            while len(count) > k:
                count[nums[left]] -= 1
                if count[nums[left]] == 0:
                    del count[nums[left]]
                left += 1

            # All subarrays ending at right with left..right as window
            result += right - left + 1

        return result

    return at_most_k(nums, k) - at_most_k(nums, k - 1)


print(subarrays_with_k_distinct([1, 2, 1, 2, 3], 2))  # 7
print(subarrays_with_k_distinct([1, 2, 1, 3, 4], 3))  # 3
```

### 28.4 Prefix Sum Arrays

### The Core Idea

A prefix sum array stores cumulative sums so that range sum queries can be answered in O(1) instead of O(n).

Original:  [2,  4,  1,  3,  5,  2,  6]
Prefix:    [0,  2,  6,  7, 10, 15, 17, 23]
             ↑
             prefix[0] = 0 (sentinel value)

Range sum from index l to r (inclusive):
prefix[r+1] - prefix[l]

Example: sum from index 2 to 5
= prefix[6] - prefix[2]
= 17 - 6
= 11
Verify: 1 + 3 + 5 + 2 = 11 ✓

### Building and Querying Prefix Sums

```py
def build_prefix_sum(nums: list[int]) -> list[int]:
    """
    Build prefix sum array.
    prefix[i] = sum of nums[0..i-1]
    prefix[0] = 0 (sentinel — makes range queries cleaner)
    
    Time:  O(n)
    Space: O(n)
    """
    n      = len(nums)
    prefix = [0] * (n + 1)

    for i in range(n):
        prefix[i + 1] = prefix[i] + nums[i]

    return prefix


def range_sum(prefix: list[int], left: int, right: int) -> int:
    """
    Query sum of nums[left..right] inclusive in O(1).
    """
    return prefix[right + 1] - prefix[left]


nums   = [2, 4, 1, 3, 5, 2, 6]
prefix = build_prefix_sum(nums)

print(f"Original: {nums}")
print(f"Prefix:   {prefix}")
print()

# Multiple O(1) range queries
queries = [(0, 3), (2, 5), (1, 6), (0, 6)]
for l, r in queries:
    s = range_sum(prefix, l, r)
    print(f"Sum({l},{r}) = {s}   [verify: {sum(nums[l:r+1])}]")
```

### Problem: Subarray Sum Equals K

```py
def subarray_sum_equals_k(nums: list[int], k: int) -> int:
    """
    Count the number of subarrays that sum to exactly k.
    
    Key insight:
    If prefix[j] - prefix[i] == k, then sum(nums[i..j-1]) == k
    → prefix[j] - k == prefix[i]
    → for each j, count how many previous prefix sums equal prefix[j] - k
    
    This is a hash map problem — store frequency of prefix sums seen so far.
    
    Time:  O(n)
    Space: O(n)
    
    Works for NEGATIVE numbers too (unlike sliding window).
    """
    prefix_count = defaultdict(int)
    prefix_count[0] = 1    # Empty subarray has sum 0

    prefix_sum = 0
    count      = 0

    for num in nums:
        prefix_sum += num

        # How many subarrays ending here sum to k?
        count += prefix_count[prefix_sum - k]

        # Record current prefix sum
        prefix_count[prefix_sum] += 1

    return count


print(subarray_sum_equals_k([1, 1, 1], 2))         # 2
print(subarray_sum_equals_k([1, 2, 3], 3))          # 2  → [1,2] and [3]
print(subarray_sum_equals_k([1, -1, 1, -1], 0))     # 4
print(subarray_sum_equals_k([3, 4, 7, 2, -3, 1, 4, 2], 7))  # 4


def subarray_sum_equals_k_explained(nums: list[int], k: int) -> int:
    """Same with step-by-step trace"""
    prefix_count = defaultdict(int)
    prefix_count[0] = 1

    prefix_sum = 0
    count      = 0

    print(f"\nFinding subarrays summing to k={k} in {nums}\n")
    print(f"{'i':>4} {'num':>6} {'prefix':>8} "
          f"{'prefix-k':>10} {'found':>7} {'total':>7}")
    print("-" * 50)

    for i, num in enumerate(nums):
        prefix_sum += num
        need        = prefix_sum - k
        found       = prefix_count[need]
        count      += found

        print(f"{i:>4} {num:>6} {prefix_sum:>8} "
              f"{need:>10} {found:>7} {count:>7}")

        prefix_count[prefix_sum] += 1

    return count


subarray_sum_equals_k_explained([1, 2, 3, -1, 2], 3)
```

### Problem: 2D Prefix Sum (Matrix)

```py
def build_2d_prefix(matrix: list[list[int]]) -> list[list[int]]:
    """
    Build 2D prefix sum for O(1) rectangle sum queries.
    
    prefix[i][j] = sum of all elements in matrix[0..i-1][0..j-1]
    
    Inclusion-Exclusion:
    prefix[i][j] = matrix[i-1][j-1]
                 + prefix[i-1][j]
                 + prefix[i][j-1]
                 - prefix[i-1][j-1]    ← subtract double-counted region
    
    Time:  O(m*n) to build
    Space: O(m*n)
    """
    m      = len(matrix)
    n      = len(matrix[0])
    prefix = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            prefix[i][j] = (matrix[i-1][j-1]
                           + prefix[i-1][j]
                           + prefix[i][j-1]
                           - prefix[i-1][j-1])

    return prefix


def sum_region(prefix, r1, c1, r2, c2):
    """
    Sum of elements in rectangle from (r1,c1) to (r2,c2) inclusive.
    
    Inclusion-Exclusion:
    sum = prefix[r2+1][c2+1]
        - prefix[r1][c2+1]
        - prefix[r2+1][c1]
        + prefix[r1][c1]
    """
    return (prefix[r2+1][c2+1]
          - prefix[r1][c2+1]
          - prefix[r2+1][c1]
          + prefix[r1][c1])


matrix = [
    [3, 0, 1, 4, 2],
    [5, 6, 3, 2, 1],
    [1, 2, 0, 1, 5],
    [4, 1, 0, 1, 7],
    [1, 0, 3, 0, 5]
]

prefix = build_2d_prefix(matrix)
print(sum_region(prefix, 2, 1, 4, 3))  # 8
print(sum_region(prefix, 1, 1, 2, 2))  # 11
print(sum_region(prefix, 1, 2, 2, 4))  # 12
```

### ML Application: Sliding Window Attention Mask

```py
import numpy as np

def create_attention_prefix_sums(token_counts: list[int],
                                  max_context: int) -> dict:
    """
    Real ML application: given token counts per document,
    determine which documents fit in a sliding context window.
    
    Uses prefix sums to answer "which documents fit in the next
    max_context tokens starting at position i?" in O(1).
    
    Common in RAG systems and long-context LLM preprocessing.
    """
    prefix = build_prefix_sum(token_counts)
    n      = len(token_counts)

    fits_in_context = {}

    for start in range(n):
        # Binary search for the farthest end that fits
        lo, hi, best_end = start, n - 1, start

        while lo <= hi:
            mid = (lo + hi) // 2
            window_tokens = range_sum(prefix, start, mid)

            if window_tokens <= max_context:
                best_end = mid
                lo = mid + 1
            else:
                hi = mid - 1

        fits_in_context[start] = {
            'end':    best_end,
            'tokens': range_sum(prefix, start, best_end),
            'docs':   best_end - start + 1
        }

    return fits_in_context


# Documents with these token counts
token_counts = [150, 320, 80, 410, 200, 90, 300, 250, 180, 440]
max_context  = 800

result = create_attention_prefix_sums(token_counts, max_context)
print(f"Max context window: {max_context} tokens\n")
print(f"{'Start Doc':>10} {'End Doc':>9} {'Tokens':>8} {'Docs':>6}")
print("-" * 38)
for start, info in result.items():
    print(f"{start:>10} {info['end']:>9} "
          f"{info['tokens']:>8} {info['docs']:>6}")
```

### 28.5 String Manipulation

### String as an Array

In Python, strings are immutable sequences. All string algorithms conceptually treat strings as character arrays.

# String indexing and slicing — same as arrays
s = "Hello, AI World!"

print(s[0])        # H
print(s[-1])       # !
print(s[7:9])      # AI
print(s[::-1])     # !dlroW IA ,olleH

# Strings are immutable — cannot assign to index
# s[0] = 'h'  → TypeError

# To build a string efficiently, use a list then join
# BAD:  result = ""
#       for c in chars: result += c   → O(n²) due to new string each time
# GOOD:
chars  = ['H', 'e', 'l', 'l', 'o']
result = ''.join(chars)               # O(n)

# Character operations
print(ord('A'))       # 65  — ASCII value
print(chr(65))        # 'A' — character from ASCII value
print(ord('a') - ord('A'))  # 32 — difference between upper/lower

# Check character type
print('A'.isupper())  # True
print('a'.islower())  # True
print('5'.isdigit())  # True
print('a'.isalpha())  # True
print(' '.isspace())  # True
print('a5'.isalnum()) # True

### Essential String Methods for Interviews

s = "  Hello, World! Hello, Python!  "

# Cleaning
print(s.strip())              # remove leading/trailing whitespace
print(s.lstrip())             # left strip only
print(s.rstrip())             # right strip only

# Case
print(s.strip().lower())      # hello, world! hello, python!
print(s.strip().upper())      # HELLO, WORLD! HELLO, PYTHON!
print(s.strip().title())      # Hello, World! Hello, Python!

# Searching
s = "Hello, World!"
print(s.find("World"))        # 7  — index of first occurrence (-1 if not found)
print(s.index("World"))       # 7  — same but raises ValueError if not found
print(s.count("l"))           # 3  — count non-overlapping occurrences
print(s.startswith("Hello"))  # True
print(s.endswith("!"))        # True
print("World" in s)           # True

# Splitting and joining
words = "one two three four five".split()
print(words)                  # ['one', 'two', 'three', 'four', 'five']
csv   = "a,b,c,d".split(",")
print(csv)                    # ['a', 'b', 'c', 'd']
print(",".join(words[:3]))    # 'one,two,three'
print(" ".join(reversed(words)))  # 'five four three two one'

# Replacing
s = "aabbaabb"
print(s.replace("aa", "X"))       # XbbXbb
print(s.replace("aa", "X", 1))    # Xbbaabb  — replace only first occurrence

# Padding and alignment
print("42".zfill(5))          # 00042
print("hi".ljust(10, '-'))    # hi--------
print("hi".rjust(10, '-'))    # --------hi
print("hi".center(10, '-'))   # ----hi----

### Classic String Interview Problems

```py
def is_palindrome(s: str) -> bool:
    """
    Check if a string is a palindrome (reads same forwards and backwards).
    Ignore non-alphanumeric characters and case.
    
    Time:  O(n)
    Space: O(1)
    """
    left, right = 0, len(s) - 1

    while left < right:
        # Skip non-alphanumeric from left
        while left < right and not s[left].isalnum():
            left += 1

        # Skip non-alphanumeric from right
        while left < right and not s[right].isalnum():
            right -= 1

        if s[left].lower() != s[right].lower():
            return False

        left  += 1
        right -= 1

    return True


print(is_palindrome("A man, a plan, a canal: Panama"))  # True
print(is_palindrome("race a car"))                       # False
print(is_palindrome(" "))                                # True


def is_anagram(s: str, t: str) -> bool:
    """
    Check if t is an anagram of s (same characters, different order).
    
    Three approaches:
    1. Sort both strings: O(n log n), O(1) space
    2. Counter comparison: O(n), O(1) space (bounded alphabet)
    3. Single array (26 chars): O(n), O(1) space
    """
    if len(s) != len(t):
        return False

    # Approach 3: single frequency array for lowercase letters
    count = [0] * 26

    for c in s:
        count[ord(c) - ord('a')] += 1
    for c in t:
        count[ord(c) - ord('a')] -= 1

    return all(c == 0 for c in count)


print(is_anagram("anagram", "nagaram"))  # True
print(is_anagram("rat", "car"))          # False


def group_anagrams(strs: list[str]) -> list[list[str]]:
    """
    Group strings that are anagrams of each other.
    
    Key: sorted string is the canonical form of any anagram group.
    "eat", "tea", "ate" all sort to "aet" → same group.
    
    Time:  O(n * k log k) where k = average string length
    Space: O(n * k)
    """
    groups = defaultdict(list)

    for s in strs:
        key = tuple(sorted(s))    # canonical form
        groups[key].append(s)

    return list(groups.values())


print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]


def longest_palindromic_substring(s: str) -> str:
    """
    Find the longest palindromic substring using expand-around-center.
    
    For each character (and each pair of adjacent characters),
    expand outward as long as the palindrome holds.
    
    Time:  O(n²)
    Space: O(1)
    
    There is an O(n) solution (Manacher's algorithm) but O(n²)
    is expected in most interviews.
    """
    def expand(left: int, right: int) -> str:
        """Expand around center (left, right)"""
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left  -= 1
            right += 1
        return s[left + 1: right]

    result = ""

    for i in range(len(s)):
        # Odd length palindromes (single center)
        odd  = expand(i, i)
        # Even length palindromes (double center)
        even = expand(i, i + 1)

        # Keep the longest
        if len(odd)  > len(result):
            result = odd
        if len(even) > len(result):
            result = even

    return result


print(longest_palindromic_substring("babad"))    # "bab" or "aba"
print(longest_palindromic_substring("cbbd"))     # "bb"
print(longest_palindromic_substring("racecar"))  # "racecar"
```

### 28.6 String Searching Algorithms

### Naive String Search

```py
def naive_search(text: str, pattern: str) -> list[int]:
    """
    Find all occurrences of pattern in text.
    
    Brute force: try every position.
    
    Time:  O(n * m) where n = |text|, m = |pattern|
    Space: O(1)
    """
    n, m    = len(text), len(pattern)
    indices = []

    for i in range(n - m + 1):
        if text[i: i + m] == pattern:
            indices.append(i)

    return indices


print(naive_search("AABAACAADAABAABA", "AABA"))  # [0, 9, 12]
print(naive_search("hello world", "llo"))         # [2]
```

### KMP (Knuth-Morris-Pratt) Algorithm

```py
def build_lps(pattern: str) -> list[int]:
    """
    Build the Longest Proper Prefix which is also Suffix (LPS) array.
    
    lps[i] = length of longest proper prefix of pattern[0..i]
             that is also a suffix.
    
    This is the key to KMP — it tells us how far to shift
    the pattern without rechecking characters we already matched.
    
    Example: pattern = "AABAAB"
    lps = [0, 1, 0, 1, 2, 3]
    
    pattern[0] = 'A' → no proper prefix → lps[0] = 0
    pattern[1] = 'A' → "A" is prefix and suffix of "AA" → lps[1] = 1
    pattern[2] = 'B' → no match → lps[2] = 0
    pattern[3] = 'A' → "A" is prefix and suffix of "AABA" → lps[3] = 1
    pattern[4] = 'A' → "AA" is prefix and suffix of "AABAA" → lps[4] = 2
    pattern[5] = 'B' → "AAB" is prefix and suffix of "AABAAB" → lps[5] = 3
    
    Time:  O(m)
    Space: O(m)
    """
    m   = len(pattern)
    lps = [0] * m
    length = 0    # length of previous longest prefix suffix
    i      = 1

    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i]  = length
            i       += 1
        else:
            if length != 0:
                # Don't increment i — try shorter prefix
                length = lps[length - 1]
            else:
                lps[i] = 0
                i      += 1

    return lps


def kmp_search(text: str, pattern: str) -> list[int]:
    """
    KMP string search algorithm.
    
    Uses the LPS array to avoid redundant comparisons.
    When a mismatch occurs after j matches, we don't restart
    from scratch — we use lps[j-1] to know the next valid
    position to compare.
    
    Time:  O(n + m) — linear!
    Space: O(m)     — LPS array
    
    vs Naive: O(n*m)
    
    KMP is used in:
    - Text editors (Ctrl+F search)
    - DNA sequence matching
    - Network intrusion detection
    - Tokenizer pattern matching
    """
    n, m    = len(text), len(pattern)
    lps     = build_lps(pattern)
    indices = []
    i, j    = 0, 0    # i = text pointer, j = pattern pointer

    while i < n:
        if text[i] == pattern[j]:
            i += 1
            j += 1

        if j == m:
            # Full match found at index i - j
            indices.append(i - j)
            j = lps[j - 1]    # use LPS to continue searching

        elif i < n and text[i] != pattern[j]:
            if j != 0:
                j = lps[j - 1]    # shift pattern using LPS
            else:
                i += 1

    return indices


# Test
text    = "AABAACAADAABAABA"
pattern = "AABA"
lps     = build_lps(pattern)
print(f"Pattern: {pattern}")
print(f"LPS:     {lps}")
print(f"Matches: {kmp_search(text, pattern)}")  # [0, 9, 12]
print(f"Verify:  {naive_search(text, pattern)}")

# Larger test
text    = "abcabcababd"
pattern = "abcab"
print(f"\nPattern: {pattern}")
print(f"Matches: {kmp_search(text, pattern)}")   # [0, 3]
```

### Rabin-Karp Algorithm (Rolling Hash)

```py
def rabin_karp(text: str, pattern: str) -> list[int]:
    """
    Rabin-Karp uses hashing for O(1) window comparisons.
    A rolling hash updates in O(1) as the window slides.
    
    Hash formula:
    hash = (c0 * BASE^(m-1) + c1 * BASE^(m-2) + ... + c_{m-1}) % MOD
    
    Rolling update:
    new_hash = (old_hash - old_char * BASE^(m-1)) * BASE + new_char
    
    Average Time:  O(n + m)
    Worst Case:    O(n * m) — hash collisions require char-by-char verify
    Space:         O(1)
    
    Best use case: multiple pattern search (search for k patterns
    simultaneously — each O(n), so O(n*k) total vs O(n*m*k) naive)
    """
    n, m    = len(text), len(pattern)
    BASE    = 256
    MOD     = 10**9 + 7
    indices = []

    if m > n:
        return indices

    # Precompute BASE^(m-1) % MOD
    h = pow(BASE, m - 1, MOD)

    # Compute initial hashes
    pat_hash  = 0
    text_hash = 0

    for i in range(m):
        pat_hash  = (BASE * pat_hash  + ord(pattern[i])) % MOD
        text_hash = (BASE * text_hash + ord(text[i]))    % MOD

    # Slide the window
    for i in range(n - m + 1):
        if pat_hash == text_hash:
            # Hash match — verify character by character (avoid false positives)
            if text[i: i + m] == pattern:
                indices.append(i)

        if i < n - m:
            # Roll the hash: remove leftmost, add rightmost
            text_hash = (BASE * (text_hash - ord(text[i]) * h)
                        + ord(text[i + m])) % MOD
            # Ensure non-negative
            if text_hash < 0:
                text_hash += MOD

    return indices


text    = "GEEKS FOR GEEKS"
pattern = "GEEKS"
print(f"Pattern: '{pattern}'")
print(f"Rabin-Karp matches: {rabin_karp(text, pattern)}")   # [0, 10]
print(f"KMP matches:        {kmp_search(text, pattern)}")

# Comparison
print("\n--- Algorithm Comparison ---")
print(f"{'Algorithm':<15} {'Time':>10} {'Space':>8} {'Best For'}")
print("-" * 60)
print(f"{'Naive':<15} {'O(n*m)':>10} {'O(1)':>8} Small inputs")
print(f"{'KMP':<15} {'O(n+m)':>10} {'O(m)':>8} Single pattern")
print(f"{'Rabin-Karp':<15} {'O(n+m) avg':>10} {'O(1)':>8} Multiple patterns")
```

### 28.7 LeetCode-Style Practice Problems

### Problem Set with Solutions

```py
# ── Problem 1: Best Time to Buy and Sell Stock ───────────────────
def max_profit(prices: list[int]) -> int:
    """
    One transaction allowed. Find max profit.
    
    Pattern: sliding window minimum (track min price seen so far)
    
    Time:  O(n)
    Space: O(1)
    """
    min_price  = float('inf')
    max_profit = 0

    for price in prices:
        min_price  = min(min_price, price)
        max_profit = max(max_profit, price - min_price)

    return max_profit

print(max_profit([7, 1, 5, 3, 6, 4]))  # 5  (buy at 1, sell at 6)
print(max_profit([7, 6, 4, 3, 1]))     # 0  (prices only decrease)


# ── Problem 2: Product of Array Except Self ──────────────────────
def product_except_self(nums: list[int]) -> list[int]:
    """
    Return array where output[i] = product of all nums except nums[i].
    No division allowed. O(1) extra space.
    
    Strategy: prefix products from left × suffix products from right
    
    Time:  O(n)
    Space: O(1) excluding output
    """
    n      = len(nums)
    result = [1] * n

    # Pass 1: result[i] = product of all elements to the LEFT of i
    prefix = 1
    for i in range(n):
        result[i] = prefix
        prefix   *= nums[i]

    # Pass 2: multiply by product of all elements to the RIGHT of i
    suffix = 1
    for i in range(n - 1, -1, -1):
        result[i] *= suffix
        suffix    *= nums[i]

    return result

print(product_except_self([1, 2, 3, 4]))    # [24, 12, 8, 6]
print(product_except_self([-1, 1, 0, -3, 3]))  # [0, 0, 9, 0, 0]


# ── Problem 3: Valid Parentheses (String + Stack preview) ─────────
def is_valid_parentheses(s: str) -> bool:
    """
    Check if the string of brackets is valid.
    
    Uses a stack — each opening bracket pushed, each closing
    bracket must match the most recent opening bracket.
    
    Time:  O(n)
    Space: O(n)
    """
    stack   = []
    mapping = {')': '(', '}': '{', ']': '['}

    for char in s:
        if char in mapping:
            # Closing bracket
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            # Opening bracket
            stack.append(char)

    return not stack    # Stack must be empty for valid input

print(is_valid_parentheses("()[]{}"))    # True
print(is_valid_parentheses("([)]"))      # False
print(is_valid_parentheses("{[]}"))      # True


# ── Problem 4: Rotate Array ──────────────────────────────────────
def rotate(nums: list[int], k: int) -> None:
    """
    Rotate array right by k steps, in-place.
    
    Elegant trick: reverse three times.
    
    Example: [1,2,3,4,5,6,7], k=3
    Step 1: reverse all    → [7,6,5,4,3,2,1]
    Step 2: reverse [0:k]  → [5,6,7,4,3,2,1]
    Step 3: reverse [k:]   → [5,6,7,1,2,3,4]  ✓
    
    Time:  O(n)
    Space: O(1)
    """
    n  = len(nums)
    k %= n    # Handle k > n

    def reverse(left, right):
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left  += 1
            right -= 1

    reverse(0, n - 1)    # Reverse entire array
    reverse(0, k - 1)    # Reverse first k elements
    reverse(k, n - 1)    # Reverse remaining elements

nums = [1, 2, 3, 4, 5, 6, 7]
rotate(nums, 3)
print(nums)  # [5, 6, 7, 1, 2, 3, 4]


# ── Problem 5: Encode and Decode Strings ─────────────────────────
def encode(strs: list[str]) -> str:
    """
    Encode list of strings to single string.
    
    Format: length#string for each word
    Example: ["hello","world"] → "5#hello5#world"
    
    This is length-prefix encoding — used in network protocols
    and serialization systems.
    """
    return ''.join(f"{len(s)}#{s}" for s in strs)


def decode(s: str) -> list[str]:
    """
    Decode the encoded string back to list.
    """
    result = []
    i      = 0

    while i < len(s):
        j = s.index('#', i)          # Find delimiter
        length = int(s[i:j])         # Read length
        result.append(s[j+1: j+1+length])  # Extract string
        i = j + 1 + length           # Move past this word

    return result


original = ["hello", "world", "foo", "bar"]
encoded  = encode(original)
decoded  = decode(encoded)
print(f"Original: {original}")
print(f"Encoded:  {encoded}")
print(f"Decoded:  {decoded}")
print(f"Match:    {original == decoded}")
```

### Common Mistakes

Using in for lookup in a list when you should use a set.

# WRONG — O(n) lookup each time → O(n²) total
def has_duplicate_slow(nums):
    seen = []
    for num in nums:
        if num in seen:    # O(n) each iteration
            return True
        seen.append(num)
    return False

# CORRECT — O(1) lookup → O(n) total
def has_duplicate_fast(nums):
    seen = set()
    for num in nums:
        if num in seen:    # O(1) each iteration
            return True
        seen.add(num)
    return False

Slicing inside a loop — creates O(n) copies each time.

# WRONG — text[i:i+m] creates a new string each iteration
for i in range(n):
    if text[i:i+m] == pattern:   # O(m) comparison + O(m) allocation
        ...

# BETTER — use two pointers or string hashing
# Use KMP or Rabin-Karp for O(n+m) total

Off-by-one in sliding window.

# Fixed window of size k, checking last element
for i in range(n):        # WRONG — window goes out of bounds
    window = nums[i:i+k]

for i in range(n - k + 1):  # CORRECT — last valid start is n-k
    window = nums[i:i+k]

Not handling edge cases: empty input, k > n, all same elements.

```py
def max_sum_subarray_k(nums, k):
    # Always add guards at the top
    if not nums or k <= 0 or k > len(nums):
        return 0
    ...
```

Mutating a string in a loop.

# WRONG — strings are immutable, += creates O(n) new string each time
result = ""
for char in "hello":
    result += char.upper()    # O(n²) total

# CORRECT
result = ''.join(char.upper() for char in "hello")  # O(n)

### Interview Questions

### Beginner Level

What is the time complexity of accessing an element in a Python list by index?

O(1). Python lists are dynamic arrays that store pointers to objects. Since pointers are fixed size and stored contiguously, computing the address of index i is a simple arithmetic operation: base_address + i * pointer_size. This is true regardless of list size.

When should you use a set instead of a list for a "seen" check?

Always, when order does not matter. Python list uses linear search (in operator is O(n)). Python set uses a hash table (in operator is O(1) average). If you are checking membership inside a loop over n elements, a list gives O(n²) total while a set gives O(n) total. This is one of the most common interview optimizations.

What is the Two Pointer technique and when do you apply it?

Two Pointer uses two index variables moving through an array, either from opposite ends converging inward or at different speeds in the same direction. You apply it when: the array is sorted and you are looking for a pair satisfying a condition, you need to remove duplicates in-place, you need to partition an array, or you are looking for a subarray satisfying a constraint. It typically converts O(n²) brute-force solutions to O(n).

### Intermediate Level

How does the Sliding Window technique differ from Two Pointers?

Both use two pointers, but sliding window specifically maintains a contiguous subarray or substring between those pointers as a "window." Two Pointer is more general — the pointers do not necessarily maintain a contiguous window between them. Sliding window is specifically for problems asking about contiguous subarrays/substrings. When the window is fixed-size, you add one element on the right and remove one on the left each step. When variable-size, you expand right until invalid and shrink left until valid again.

Explain how prefix sums enable O(1) range queries.

A prefix sum array P where P[i] stores the cumulative sum of all elements from index 0 to i-1. To query the sum of elements from index l to r, we compute P[r+1] - P[l]. This is O(1) because both lookups are array accesses. Without prefix sums, each range query would require O(k) time to sum k elements. The tradeoff is O(n) preprocessing time and O(n) extra space.

What is the LPS array in KMP and what problem does it solve?

LPS (Longest Proper Prefix which is also Suffix) stores, for each position i in the pattern, the length of the longest proper prefix of pattern[0..i] that is also a suffix. When a mismatch occurs during matching after j characters have matched, instead of restarting from zero, KMP uses lps[j-1] to jump the pattern pointer to the position after the longest prefix-suffix match. This prevents redundant comparisons, giving O(n+m) time vs O(n*m) for naive search.

### Advanced Level

How would you find the longest substring containing at most k distinct characters? What is the time complexity?

Use a variable-size sliding window with a frequency hashmap. Expand right, adding each character to the map. When the map size exceeds k distinct characters, shrink from the left, decrementing counts and removing characters with zero count. Track the maximum window size seen when the map has at most k entries. Time complexity is O(n) because each character is added and removed at most once. Space is O(k) for the frequency map.

You are processing a stream of tokens for an LLM context window. How would you efficiently determine, at each new token, whether the last W tokens contain a specific pattern?

Use a rolling hash (Rabin-Karp style). Maintain a deque of the last W tokens and compute a rolling hash of the current window. When a new token arrives, update the hash in O(1) by removing the oldest token's contribution and adding the new token's. Compare against a precomputed hash of the target pattern. On a hash match, verify character by character to handle collisions. Total time O(1) per token amortized. This is essentially what some tokenizer implementations use for special token detection in streaming inference.

### Practical Exercises

Exercise 1: Write find_all_anagrams(s, p) — given string s and pattern p, return the start indices of all anagram substrings of s that match p. Use a sliding window with frequency arrays. Example: s="cbaebabacd", p="abc" → [0, 6].

Exercise 2: Write longest_subarray_with_sum_at_most_k(nums, k) where nums can contain negative numbers. Discuss why a simple sliding window fails and what approach works instead.

Exercise 3: Implement zigzag_conversion(s, numRows) — convert a string written in zigzag pattern across numRows rows back to the original. Example: "PAYPALISHIRING" with 3 rows → "PAHNAPLSIIGYIR".

Exercise 4: Write minimum_size_subarray_sum(target, nums) — find the minimum length of a subarray whose sum is at least target. Use O(n) sliding window. What happens if all elements are positive vs if negatives are allowed?

Exercise 5: Implement count_nice_subarrays(nums, k) — count subarrays containing exactly k odd numbers. Use the exactly(k) = at_most(k) - at_most(k-1) trick and implement both the at-most helper and the final function.

### Mini Project: Text Search Engine with Multiple Algorithms

```py
# text_search_engine.py
# A mini search engine that benchmarks naive, KMP, and Rabin-Karp
# on real-world-scale text. Relevant to NLP preprocessing in ML.

import time
import random
import string
from collections import defaultdict


class TextSearchEngine:
    """
    A simple multi-algorithm text search engine.
    Demonstrates all string searching techniques from this chapter.
    """

    def __init__(self, text: str):
        self.text = text
        self.n    = len(text)
        self._build_index()

    def _build_index(self):
        """
        Build a simple inverted index for fast keyword lookup.
        Maps word → list of positions.
        Used in: search engines, NLP token position lookup.
        """
        self.index    = defaultdict(list)
        i             = 0
        current_word  = []
        word_start    = 0

        for i, char in enumerate(self.text):
            if char.isalnum():
                if not current_word:
                    word_start = i
                current_word.append(char.lower())
            else:
                if current_word:
                    word = ''.join(current_word)
                    self.index[word].append(word_start)
                    current_word = []

        if current_word:
            self.index[''.join(current_word)].append(word_start)

    def search_naive(self, pattern: str) -> list[int]:
        n, m    = self.n, len(pattern)
        results = []
        for i in range(n - m + 1):
            if self.text[i: i + m] == pattern:
                results.append(i)
        return results

    def search_kmp(self, pattern: str) -> list[int]:
        return kmp_search(self.text, pattern)

    def search_rabin_karp(self, pattern: str) -> list[int]:
        return rabin_karp(self.text, pattern)

    def search_index(self, word: str) -> list[int]:
        """O(1) lookup using prebuilt index"""
        return self.index.get(word.lower(), [])

    def benchmark(self, patterns: list[str], runs: int = 3):
        """
        Benchmark all search algorithms on given patterns.
        """
        print(f"\n{'='*65}")
        print(f"TEXT SEARCH ENGINE BENCHMARK")
        print(f"Text length: {self.n:,} characters")
        print(f"Patterns to search: {len(patterns)}")
        print(f"{'='*65}\n")

        algorithms = [
            ("Naive",       self.search_naive),
            ("KMP",         self.search_kmp),
            ("Rabin-Karp",  self.search_rabin_karp),
        ]

        for pattern in patterns:
            print(f"Pattern: '{pattern}' (len={len(pattern)})")
            print(f"{'Algorithm':<15} {'Time (ms)':>12} "
                  f"{'Matches':>10} {'Correct':>10}")
            print("-" * 52)

            reference = None

            for name, func in algorithms:
                times = []
                result = []
                for _ in range(runs):
                    start  = time.perf_counter()
                    result = func(pattern)
                    times.append(time.perf_counter() - start)

                avg_ms = (sum(times) / runs) * 1000

                if reference is None:
                    reference = set(result)
                    correct   = "✓ (reference)"
                else:
                    correct = "✓" if set(result) == reference else "✗ MISMATCH"

                print(f"{name:<15} {avg_ms:>12.4f} "
                      f"{len(result):>10} {correct:>10}")

            print()

    def context_snippet(self, pattern: str, window: int = 40) -> None:
        """Show context around each match — like a real search engine"""
        positions = self.search_kmp(pattern)

        if not positions:
            print(f"No matches for '{pattern}'")
            return

        print(f"\nFound {len(positions)} matches for '{pattern}':\n")

        for i, pos in enumerate(positions[:5]):   # Show first 5
            start = max(0, pos - window)
            end   = min(self.n, pos + len(pattern) + window)
            snippet = self.text[start:end].replace('\n', ' ')

            # Highlight the match position
            rel_pos   = pos - start
            before    = snippet[:rel_pos]
            match_str = snippet[rel_pos: rel_pos + len(pattern)]
            after     = snippet[rel_pos + len(pattern):]

            print(f"  Match {i+1} at position {pos:,}:")
            print(f"  ...{before}[{match_str}]{after}...")
            print()


def generate_test_corpus(size: int = 100_000) -> str:
    """Generate realistic English-like text corpus"""
    words = [
        "machine", "learning", "neural", "network", "training",
        "model", "data", "feature", "algorithm", "gradient",
        "descent", "optimization", "transformer", "attention",
        "embedding", "vector", "matrix", "tensor", "batch",
        "epoch", "loss", "accuracy", "precision", "recall",
        "the", "a", "is", "in", "of", "and", "to", "for",
        "deep", "learning", "artificial", "intelligence", "python"
    ]

    corpus = []
    while len(' '.join(corpus)) < size:
        corpus.append(random.choice(words))

    return ' '.join(corpus)


# ── Main ─────────────────────────────────────────────────────────
random.seed(42)
corpus = generate_test_corpus(200_000)

engine   = TextSearchEngine(corpus)
patterns = ["machine learning", "neural network",
            "gradient descent", "deep learning",
            "transformer attention"]

engine.benchmark(patterns, runs=5)
engine.context_snippet("machine learning", window=30)

# Index lookup comparison
print("\n--- Inverted Index Lookup ---")
for word in ["learning", "neural", "gradient", "transformer"]:
    positions = engine.search_index(word)
    print(f"'{word}': {len(positions):,} occurrences "
          f"(first 5: {positions[:5]})")
```

### Chapter Summary

- Arrays are contiguous memory blocks at the hardware level — O(1) access, O(n) insert/delete at arbitrary positions

- Python lists are dynamic arrays of pointers — they over-allocate capacity to make append O(1) amortized

- NumPy arrays store values directly (not pointers), giving cache-friendly 10–100× speedups over Python lists for numerical work

- Two Pointer reduces O(n²) pair-search problems to O(n) by moving two indices intelligently — converging for sorted arrays, fast/slow for in-place modification

- Sliding Window maintains a contiguous window that expands right and shrinks left, giving O(n) solutions for subarray/substring problems

- Fixed window: add right element, remove left element, update in O(1). Variable window: expand until invalid, shrink until valid

- Prefix Sum enables O(1) range sum queries after O(n) preprocessing — critical for interval problems and attention masking

- The subarray sum = k pattern uses a hashmap of prefix sum frequencies for O(n) solution, even with negative numbers

- Strings are immutable sequences — always use ''.join(list) to build strings in loops, never +=

- Naive search is O(n*m). KMP achieves O(n+m) using the LPS array. Rabin-Karp achieves O(n+m) average using rolling hash

- Pattern recognition is the key skill: sorted array + pair condition → Two Pointer; contiguous subarray constraint → Sliding Window; range sum query → Prefix Sum

### Cheat Sheet

# ── Array Operations ──────────────────────────────────────────────
arr.append(x)              # O(1) amortized
arr.insert(i, x)           # O(n)
arr.pop()                  # O(1)
arr.pop(i)                 # O(n)
arr[i]                     # O(1)
x in arr                   # O(n) — use set for O(1)
arr.sort()                 # O(n log n) in-place
sorted(arr)                # O(n log n) returns new list
arr[::-1]                  # reverse — O(n)

# ── Two Pointer Templates ─────────────────────────────────────────
left, right = 0, len(arr) - 1   # Opposite ends
while left < right:
    if condition: left += 1
    else: right -= 1

slow = 0                         # Fast/Slow (in-place)
for fast in range(len(arr)):
    if valid(arr[fast]):
        arr[slow] = arr[fast]; slow += 1

# ── Sliding Window Templates ──────────────────────────────────────
# Fixed window size k:
window = sum(arr[:k])
for i in range(k, len(arr)):
    window += arr[i] - arr[i - k]

# Variable window:
left = 0
for right in range(len(arr)):
    # expand: add arr[right]
    while invalid(window):
        # shrink: remove arr[left]; left += 1
    # update answer: right - left + 1

# ── Prefix Sum ────────────────────────────────────────────────────
prefix = [0] * (n + 1)
for i in range(n): prefix[i+1] = prefix[i] + arr[i]
range_sum = prefix[r+1] - prefix[l]  # O(1) query

# Subarray sum == k:
prefix_count = defaultdict(int); prefix_count[0] = 1
prefix_sum = 0
for num in nums:
    prefix_sum += num
    count += prefix_count[prefix_sum - k]
    prefix_count[prefix_sum] += 1

# ── String Operations ─────────────────────────────────────────────
''.join(char_list)         # Build string O(n)
s.split()                  # Split on whitespace
s.strip()                  # Remove leading/trailing whitespace
s.lower() / s.upper()      # Case conversion
s.find(p)                  # Index of p (-1 if not found)
s.count(p)                 # Count non-overlapping occurrences
sorted(s) == sorted(t)     # Anagram check
s[::-1] == s               # Palindrome check

# ── String Search Complexity ──────────────────────────────────────
# Naive:       O(n*m)
# KMP:         O(n+m)   — single pattern, LPS preprocessing
# Rabin-Karp:  O(n+m)   — rolling hash, good for multiple patterns

### Revision Notes

- Python list: dynamic array of pointers, O(1) append amortized, O(n) insert/delete

- NumPy: contiguous raw values in memory, no pointer indirection → cache friendly

- Two Pointer: opposite ends for sorted pair problems; fast/slow for in-place modification

- Three Sum: sort first, fix one element, two-pointer on the rest, skip duplicates carefully

- Sliding Window fixed: window = window + nums[right] - nums[left], left = right - k

- Sliding Window variable: expand right until invalid, shrink left until valid, update max/min

- Prefix sum: P[r+1] - P[l] for range sum; subarray sum=k uses prefix count hashmap

- exactly(k) = at_most(k) - at_most(k-1) converts exact-count to sliding window

- KMP LPS: lps[i] = length of longest proper prefix of pattern[0..i] that is also suffix

- Rolling hash update: h = (BASE * (h - old * pow(BASE, m-1)) + new) % MOD

- String building: always list + ''.join(), never += in a loop

- Immutable strings — all "modifications" create new objects

### Further Reading

- LeetCode Patterns: https://leetcode.com/explore/

- NeetCode Roadmap: https://neetcode.io/roadmap — structured Two Pointer & Sliding Window problems

- KMP Visualization: https://www.cs.usfca.edu/~galles/visualization/KMP.html

- CP-Algorithms String Hashing: https://cp-algorithms.com/string/string-hashing.html

- Python Official Docs — Sequence Types: https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range

### Assignment

Build a Streaming Token Analyzer for an LLM preprocessing pipeline:

Given a stream of tokens (list of integers representing token IDs), implement a class StreamingTokenAnalyzer with the following methods:

- add_token(token_id) — process one token at a time

- max_sum_window(k) — return the maximum sum of any contiguous window of size k seen so far, in O(1)

- count_pattern(pattern) — count occurrences of a token sub-sequence in the entire stream seen so far, in O(n) using KMP adapted for integer sequences

- unique_in_last_k(k) — return the count of unique token IDs in the last k tokens, maintained in O(1) per update using a sliding window with a frequency map

- prefix_sum_range(l, r) — return the sum of token IDs from index l to r inclusive, in O(1)

Test with a stream of 10,000 random token IDs in the range [0, 50000].

CHECKPOINT: Current Position: Part 5 → Chapter 28 Complete Next: Part 5 → Chapter 29: Linked Lists

Type "Continue" to proceed to Chapter 29.

