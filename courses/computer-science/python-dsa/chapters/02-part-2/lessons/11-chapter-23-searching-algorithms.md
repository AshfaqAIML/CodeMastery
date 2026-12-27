---
lesson_id: PYTHON-DSA-CH02-L11
title: "Searching Algorithms"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 11
tags: "python-dsa"
original_slug: "chapter-23-searching-algorithms"
---

**Summary.** Searching is one of the most fundamental operations in computer science. Many applications require locating specific data within a collection of elements. Examples include: searching a contact in a phone directory finding a product in an online store…
**Prerequisites.** None recorded.

---

# Searching Algorithms

## Introduction

Searching is one of the most fundamental operations in computer science. Many applications require locating specific data within a collection of elements.

Examples include:

searching a contact in a phone directory

finding a product in an online store

retrieving a record from a database

searching words in a dictionary

Searching algorithms determine whether an element exists in a data structure and where it is located.

Different searching algorithms are used depending on how the data is organized.

In this chapter we will study three important searching algorithms:

Linear Search

Binary Search

Interpolation Search

Understanding these algorithms is important for both algorithm design and technical interviews.

## Intuition Behind Searching

Suppose we want to find a number in a list.

### Example:

### [4, 8, 15, 16, 23, 42]

If the list is unsorted, we must check elements one by one.

However, if the list is sorted, we can apply smarter strategies such as binary search, which divides the search space repeatedly.

Thus, the structure of the data strongly affects the efficiency of searching algorithms.

## Problem the Concept Solves

Suppose we have a list containing millions of elements.

If we search sequentially every time, the process becomes slow.

### Example:

### 1,000,000 elements

Searching sequentially might require checking every element.

### Time complexity:

### O(n)

Efficient searching algorithms reduce the number of comparisons dramatically.

### For example:

### Binary search requires:

### O(log n)

This improvement is extremely important in large-scale applications.

## Linear Search

Linear search is the simplest searching algorithm.

It checks each element of the list sequentially until the target element is found.

## Algorithm Steps

- Start from the first element.

- Compare each element with the target.

- If match found → return index.

- If end of list reached → element not found.

## Example

### Array:

### [5, 9, 2, 7, 6]

### Search for:

### 7

### Process:

### → no 9 → no 2 → no 7 → found

## Python Implementation

```py
def linear_search(arr, target): for i in range(len(arr)): if arr[i] == target: return i return -1arr = [5,9,2,7,6]print(linear_search(arr,7))
```

## Time Complexity

## Binary Search

Binary search is a highly efficient algorithm used to search in sorted arrays.

Instead of scanning elements sequentially, binary search repeatedly divides the search space in half.

## Algorithm Steps

- Find the middle element.

- If target equals middle → return index.

- If target < middle → search left half.

- If target > middle → search right half.

- Repeat until element found or range becomes empty.

## Visualization

### Example array:

### [2, 5, 8, 12, 16, 23, 38]

### Search for:

### 16

### Steps:

Middle = 1216 > 12 → search rightMiddle = 2316 < 23 → search leftMiddle = 16 → found

## Python Implementation

```py
def binary_search(arr, target): left = 0 right = len(arr) - 1 while left <= right: mid = (left + right) // 2 if arr[mid] == target: return mid elif arr[mid] < target: left = mid + 1 else: right = mid - 1 return -1
```

## Time Complexity

### Binary search complexity:

### O(log n)

### Example comparisons needed:

Binary search is therefore extremely efficient.

## Recursive Binary Search

Binary search can also be implemented using recursion.

## Python Implementation

```py
def binary_search_recursive(arr, target, left, right): if left > right: return -1 mid = (left + right) // 2 if arr[mid] == target: return mid elif arr[mid] < target: return binary_search_recursive(arr, target, mid+1, right) else: return binary_search_recursive(arr, target, left, mid-1)
```

## Interpolation Search

Interpolation search improves binary search when data is uniformly distributed.

Instead of checking the middle element, it estimates the likely position of the target.

### Example formula:

### pos = low + ((target - arr[low]) * (high - low) / (arr[high] - arr[low]))

This technique works similarly to searching in a dictionary, where you estimate where a word might appear.

## Example

### Array:

### [10, 20, 30, 40, 50, 60]

### Searching for:

### 50

Interpolation predicts an index close to the target rather than starting at the exact middle.

## Python Implementation

```py
def interpolation_search(arr, target): low = 0 high = len(arr) - 1 while low <= high and target >= arr[low] and target <= arr[high]: pos = low + int(((target - arr[low]) * (high - low)) / (arr[high] - arr[low])) if arr[pos] == target: return pos if arr[pos] < target: low = pos + 1 else: high = pos - 1 return -1
```

## Algorithm Comparison

## Visualization

### Binary search tree view:

### Search Range[2 5 8 12 16 23 38]Step 1 → 12 Step 2 → 23 Step 3 → 16

## Real-World Applications

Searching algorithms are used in many systems.

## Databases

Efficient record retrieval.

## Search Engines

Finding indexed documents.

## Operating Systems

Locating files in directory structures.

## Online Stores

Searching products in large catalogs.

## Common Mistakes Beginners Make

### Using binary search on unsorted arrays

Binary search requires sorted data.

### Incorrect midpoint calculation

Incorrect formula may cause infinite loops.

### Off-by-one errors

Loop conditions must be handled carefully.

## Interview Tips

Searching algorithms frequently appear in coding interviews.

### Common interview problems include:

- binary search implementation

- search in rotated sorted array

- find first and last occurrence of element

- peak element in array

### Candidates should practice:

- iterative binary search

- recursive binary search

- boundary condition handling

## Exercises

## Conceptual Questions

- What is searching in data structures?

- What is the difference between linear search and binary search?

- Why must binary search use sorted data?

- What is interpolation search?

- When is interpolation search useful?

## Coding Exercises

- Implement linear search.

- Implement binary search.

- Implement interpolation search.

## Interview Problems

- Search in rotated sorted array.

- Find first occurrence of element.

- Find peak element.

## Summary

Efficient searching algorithms are essential for building fast and scalable software systems.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Searching algorithms locate elements in a collection of data.
- Linear search checks elements sequentially.
- Binary search divides the search space repeatedly and requires sorted data.
- Interpolation search estimates the target location for faster searching in uniformly distributed arrays.
- Binary search is widely used because of its O(log n) efficiency.

