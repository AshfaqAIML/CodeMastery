---
lesson_id: PYTHON-DSA-CH02-L10
title: "Sliding Window and Two Pointers"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 10
tags: "python-dsa"
original_slug: "chapter-22-sliding-window-and-two-pointers"
---

**Summary.** Many algorithm problems involve processing arrays or strings efficiently. A common challenge is to analyze subarrays or substrings while minimizing unnecessary computations. Two powerful techniques used to solve such problems efficiently are: Sliding Window…
**Prerequisites.** None recorded.

---

# Sliding Window and Two Pointers

## Introduction

Many algorithm problems involve processing arrays or strings efficiently. A common challenge is to analyze subarrays or substrings while minimizing unnecessary computations.

Two powerful techniques used to solve such problems efficiently are:

Sliding Window

Two Pointers

These techniques allow us to reduce the time complexity of many problems from O(n²) to O(n).

They are widely used in problems involving:

subarrays and substrings

searching pairs of numbers

finding maximum or minimum values in ranges

string processing

sequence analysis

Examples of problems solved using these techniques include:

longest substring without repeating characters

maximum sum subarray

pair sum in sorted arrays

removing duplicates from sorted arrays

Sliding window and two-pointer techniques are extremely common in technical interviews and competitive programming.

## Intuition Behind Sliding Window

Suppose we want to calculate the sum of every subarray of size 3.

### Example array:

### [2, 1, 5, 1, 3, 2]

### Naive approach:

### (2+1+5)(1+5+1)(5+1+3)(1+3+2)

This requires recomputing sums repeatedly.

Instead, we move a window across the array.

### Visualization:

### Window size = 3[2, 1, 5] 1 3 2 2 [1, 5, 1] 3 2 2 1 [5, 1, 3] 2 2 1 5 [1, 3, 2]

### Instead of recalculating the sum each time, we:

- subtract the element leaving the window

- add the element entering the window

This improves efficiency.

## Problem the Concept Solves

Many problems require analyzing subarrays or substrings.

### Example problems include:

- maximum sum of subarray of size k

- longest substring without repeating characters

- smallest window containing certain characters

### Brute-force methods examine all possible subarrays:

### O(n²)

### Sliding window processes elements sequentially:

### O(n)

This leads to significant performance improvement.

## Core Theory

## Sliding Window Technique

Sliding window uses a range of elements that moves across the array.

Two main types exist.

### Fixed Window Size

Window size remains constant.

### Example:

- maximum sum subarray of size k

### Variable Window Size

Window expands or shrinks depending on conditions.

### Example:

- longest substring without repeating characters

## Example Problem — Maximum Sum Subarray of Size K

### Given:

### Array: [2,1,5,1,3,2]K = 3

### Goal:

Find the maximum sum of any subarray of size 3.

### Subarrays:

### [2,1,5] = 8[1,5,1] = 7[5,1,3] = 9[1,3,2] = 6

### Maximum sum:

### 9

## Python Implementation

```py
def max_sum_subarray(arr, k): window_sum = sum(arr[:k]) max_sum = window_sum for i in range(k, len(arr)): window_sum += arr[i] window_sum -= arr[i-k] max_sum = max(max_sum, window_sum) return max_sumarr = [2,1,5,1,3,2]print(max_sum_subarray(arr,3))
```

## Two Pointers Technique

The two pointers technique uses two indices to traverse a data structure.

These pointers typically move toward each other or move in the same direction.

### Two pointers are commonly used for:

- sorted arrays

- searching pairs

- removing duplicates

- partitioning problems

## Example — Pair Sum in Sorted Array

### Problem:

Given a sorted array, find two numbers whose sum equals a target.

### Example:

### Array = [1,2,3,4,6]Target = 6

### Solution:

### + 4 = 6

## Algorithm

- Initialize two pointers.

### left = 0right = n-1

- Check sum.

- if sum < target → move left pointer

- if sum > target → move right pointer

- if equal → solution found

## Python Implementation

```py
def pair_sum(arr, target): left = 0 right = len(arr)-1 while left < right: current = arr[left] + arr[right] if current == target: return (arr[left], arr[right]) elif current < target: left += 1 else: right -= 1 return Noneprint(pair_sum([1,2,3,4,6],6))
```

## Example — Longest Substring Without Repeating Characters

### Problem:

Find the longest substring without repeating characters.

### Example:

### Input: "abcabcbb"Output: 3

### Longest substring:

### "abc"

## Python Implementation

```py
def longest_substring(s): char_set = set() left = 0 max_length = 0 for right in range(len(s)): while s[right] in char_set: char_set.remove(s[left]) left += 1 char_set.add(s[right]) max_length = max(max_length, right-left+1) return max_lengthprint(longest_substring("abcabcbb"))
```

## Visualization

### Sliding window example:

### Array = [1,2,3,4,5]Window size = 3[1,2,3] 4 51 [2,3,4] 51 2 [3,4,5]

### Two pointer example:

### [1,2,3,4,6]Left → 1Right → 6

Move pointers depending on conditions.

## Time Complexity

Both techniques significantly reduce unnecessary computations.

## Real-World Applications

Sliding window and two pointers are widely used.

## Network Monitoring

Analyzing packet streams in real time.

## Text Processing

Finding patterns in large documents.

## Data Analytics

Analyzing time-series data.

## Bioinformatics

Analyzing DNA sequences.

## Common Mistakes Beginners Make

### Incorrect window updates

Forgetting to remove elements leaving the window.

### Infinite loops with two pointers

Improper pointer movement.

### Ignoring sorted requirement

Some two-pointer problems require sorted arrays.

## Interview Tips

Sliding window and two pointers are very common interview topics.

### Typical interview questions include:

- longest substring without repeating characters

- maximum sum subarray

- pair sum problems

- container with most water

Candidates should practice recognizing patterns that can be solved using these techniques.

## Exercises

## Conceptual Questions

- What is the sliding window technique?

- What is the two pointers technique?

- Why is sliding window more efficient than brute force?

- When should two pointers be used?

- What is the difference between fixed and variable window?

## Coding Exercises

- Find maximum sum subarray of size k.

- Find pair of numbers that sum to target.

- Remove duplicates from sorted array.

## Interview Problems

- Longest substring without repeating characters.

- Container with most water problem.

- Minimum window substring.

## Summary

Sliding window and two pointers are essential techniques for solving array and string problems efficiently in modern algorithm design.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Sliding window processes subarrays efficiently by maintaining a moving window.
- Two pointers technique uses two indices to traverse arrays or strings.
- Both techniques reduce time complexity from O(n²) to O(n) in many problems.
- Sliding window is useful for subarray and substring problems.
- Two pointers are useful for sorted arrays and pair searching problems.

