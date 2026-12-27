---
lesson_id: PYTHON-ENGINEERING-CH02-L02
title: "Searching Techniques"
chapter_id: PYTHON-ENGINEERING-CH02
course_id: PYTHON-ENGINEERING
status: published
published: true
difficulty: "advanced"
estimated_minutes: 10
order: 2
tags: "python-mastery"
original_slug: "chapter-14-searching-techniques"
---

**Summary.** Searching is the process of finding a specific element inside a data structure such as a list, array, or database.
**Prerequisites.** None recorded.

---

# Searching Techniques

## Concept Explanation

Searching is the process of finding a specific element inside a data structure such as a list, array, or database.

### Example list:

### numbers = [10, 20, 30, 40, 50]

Searching for 30 means locating its position (index) in the list.

Searching algorithms are important because they determine how efficiently data can be retrieved. In large datasets, inefficient searching methods can slow down programs significantly.

### Two major searching techniques are commonly used:

- Linear Search

- Binary Search

## Real-World Analogy

Imagine finding a book in a library.

### Method 1: Check every book one by one

### Book 1Book 2Book 3Book 4

This is slow when thousands of books exist.

### Method 2: Use alphabetical ordering

Open the section where the book should be and narrow down the search quickly.

This is similar to binary search.

## Linear Search

Linear search scans elements one by one until the target element is found.

### Example list:

### [10, 20, 30, 40, 50]

### Searching for 40:

### Check 10Check 20Check 30Check 40

The algorithm stops when the value is found.

## Linear Search Algorithm

### Steps:

- Start from the first element

- Compare it with the target value

- If match found, return index

- Otherwise move to next element

- Repeat until the end of the list

## Linear Search Implementation

### Example Python code:

```py
def linear_search(arr, target): for i in range(len(arr)): if arr[i] == target: return i return -1
```

### Example usage:

### numbers = [10,20,30,40]print(linear_search(numbers, 30))

### Output:

### 2

## Linear Search Time Complexity

### Worst-case scenario:

### Target at last position

### Example:

### Search 50 in [10,20,30,40,50]

### Operations required:

### comparisons

### Time complexity:

### O(n)

Linear search works well for small datasets or unsorted data.

## Binary Search

Binary search is a much faster searching technique that works only on sorted data.

### Example sorted list:

### [10, 20, 30, 40, 50]

### Searching for 30:

### Step 1: Check middle element

### 30

Target found immediately.

Binary search repeatedly divides the search space in half.

## Binary Search Process

### Example searching for 40:

### [10,20,30,40,50]

### Step 1:

### Middle = 30Target > 30

### Search right half:

### [40,50]

### Step 2:

### Middle = 40Target found

This dramatically reduces the number of comparisons.

## Binary Search Algorithm

### Steps:

- Find the middle element

- Compare it with the target

- If equal → return index

- If target is smaller → search left half

- If target is larger → search right half

- Repeat until element found or range becomes empty

## Binary Search Implementation

### Example Python code:

```py
def binary_search(arr, target): left = 0 right = len(arr) - 1 while left <= right: mid = (left + right) // 2 if arr[mid] == target: return mid elif arr[mid] < target: left = mid + 1 else: right = mid - 1 return -1
```

### Example usage:

### numbers = [10,20,30,40,50]print(binary_search(numbers,40))

### Output:

### 3

## Binary Search Time Complexity

Binary search repeatedly divides the search space in half.

### Example comparisons:

100 elements → about 7 steps1,000 elements → about 10 steps1,000,000 elements → about 20 steps

### Time complexity:

### O(log n)

This is significantly faster than linear search for large datasets.

## Linear vs Binary Search

Binary search is preferred when data is already sorted.

## Recursive Binary Search

Binary search can also be implemented using recursion.

### Example:

```py
def binary_search(arr, target, left, right): if left > right: return -1 mid = (left + right) // 2 if arr[mid] == target: return mid elif arr[mid] < target: return binary_search(arr, target, mid+1, right) else: return binary_search(arr, target, left, mid-1)
```

Recursion repeatedly calls the function with smaller search ranges.

## Common Mistakes

### Using binary search on unsorted data

Binary search works only when the data is sorted.

### Incorrect midpoint calculation

### Correct formula:

```py
mid = (left + right) // 2
```

### Infinite loops

Improper update of left and right variables can cause infinite loops.

## Interview Questions

- What is searching in algorithms?

- What is the difference between linear search and binary search?

- What is the time complexity of binary search?

- Why must data be sorted for binary search?

- What is the worst-case complexity of linear search?

## Practice Questions

- Implement linear search in Python.

- Implement binary search.

- Find an element in a sorted list using binary search.

- Compare the performance of both algorithms.

- Modify binary search to return True/False instead of index.

## Key Takeaways

Searching algorithms allow programs to locate specific elements efficiently.

### Important techniques include:

### Linear Search → O(n)Binary Search → O(log n)

Binary search is much faster but requires sorted data, while linear search works with any dataset.

Understanding searching algorithms is essential for solving algorithmic problems, database queries, and large-scale data processing tasks.

### Summary

Searching is the process of finding a specific element in a data structure, such as a list or array. Efficient searching techniques are important because they determine how quickly data can be retrieved, especially in large datasets.

Two common searching algorithms are Linear Search and Binary Search.

## Linear Search

Linear search checks each element of a list one by one until the target value is found.

### Example list:

### numbers = [10, 20, 30, 40, 50]

Searching for 30 requires comparing each element sequentially until the match is found.

### Worst-case time complexity:

### O(n)

Linear search works on both sorted and unsorted data, but it becomes slow when the dataset is large.

## Binary Search

Binary search is a faster technique that works only on sorted data.

### Example sorted list:

### [10, 20, 30, 40, 50]

Binary search repeatedly checks the middle element and eliminates half of the remaining elements at each step.

### Process:

- Find the middle element

- Compare it with the target value

- Search the left or right half depending on the comparison

- Repeat until the element is found

### Time complexity:

### O(log n)

This makes binary search extremely efficient for large datasets.

## Comparison

## Key Idea

Searching algorithms help locate elements in data structures efficiently. Linear search is simple but slower for large datasets, while binary search is much faster but requires the data to be sorted. Understanding these techniques is essential for designing efficient algorithms and solving programming interview problems.

