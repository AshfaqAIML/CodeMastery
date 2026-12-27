---
lesson_id: PYTHON-DSA-CH03-L06
title: "Real Interview Practice Problems"
chapter_id: PYTHON-DSA-CH03
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 6
tags: "python-dsa"
original_slug: "chapter-30-real-interview-practice-problems"
---

**Summary.** After learning data structures, algorithms, and problem-solving techniques, the most important step toward becoming job-ready is practice. Coding interviews often test the ability to: recognize algorithm patterns apply data structures correctly optimize…
**Prerequisites.** None recorded.

---

# Real Interview Practice Problems

## Introduction

After learning data structures, algorithms, and problem-solving techniques, the most important step toward becoming job-ready is practice.

Coding interviews often test the ability to:

recognize algorithm patterns

apply data structures correctly

optimize brute-force solutions

write clean and efficient code

Practicing real interview questions helps improve:

algorithmic thinking

coding speed

debugging ability

confidence during interviews

This chapter contains a collection of interview-style problems covering the major topics learned in this book:

arrays

strings

linked lists

trees

graphs

dynamic programming

These problems resemble those asked in technical interviews at companies such as Amazon, Google, Microsoft, Meta, and Apple.

## Array Problems

## Problem 1 — Two Sum

Given an array of integers and a target value, return the indices of two numbers whose sum equals the target.

### Example:

### Input:nums = [2,7,11,15]target = 9Output:[0,1]

### Python Solution:

```py
def two_sum(nums, target): hashmap = {} for i, num in enumerate(nums): complement = target - num if complement in hashmap: return [hashmap[complement], i] hashmap[num] = i
```

### Time Complexity:

### O(n)

## Problem 2 — Maximum Subarray

Find the contiguous subarray with the largest sum.

### Example:

### Input:[-2,1,-3,4,-1,2,1,-5,4]Output:6

### Subarray:

### [4,-1,2,1]

### Python Solution (Kadane’s Algorithm):

```py
def max_subarray(nums): current_sum = nums[0] max_sum = nums[0] for num in nums[1:]: current_sum = max(num, current_sum + num) max_sum = max(max_sum, current_sum) return max_sum
```

## Problem 3 — Rotate Array

Rotate an array to the right by k steps.

### Example:

### Input:[1,2,3,4,5,6,7], k = 3Output:[5,6,7,1,2,3,4]

### Python Solution:

```py
def rotate_array(nums, k): k = k % len(nums) nums[:] = nums[-k:] + nums[:-k]
```

## String Problems

## Problem 4 — Longest Substring Without Repeating Characters

### Example:

### Input:"abcabcbb"Output:3

### Longest substring:

### "abc"

### Python Solution:

```py
def longest_substring(s): char_set = set() left = 0 max_length = 0 for right in range(len(s)): while s[right] in char_set: char_set.remove(s[left]) left += 1 char_set.add(s[right]) max_length = max(max_length, right-left+1) return max_length
```

## Problem 5 — Valid Palindrome

Determine if a string is a palindrome.

### Example:

### Input:"racecar"Output:True

### Python Solution:

```py
def is_palindrome(s): left = 0 right = len(s) - 1 while left < right: if s[left] != s[right]: return False left += 1 right -= 1 return True
```

## Linked List Problems

## Problem 6 — Reverse Linked List

Reverse a singly linked list.

### Example:

### → 2 → 3 → 4Result:4 → 3 → 2 → 1

### Python Solution:

```py
def reverse_list(head): prev = None current = head while current: next_node = current.next current.next = prev prev = current current = next_node return prev
```

## Problem 7 — Detect Cycle in Linked List

Determine whether a linked list contains a cycle.

### Python Solution:

```py
def has_cycle(head): slow = head fast = head while fast and fast.next: slow = slow.next fast = fast.next.next if slow == fast: return True return False
```

## Tree Problems

## Problem 8 — Maximum Depth of Binary Tree

### Example tree:

### / \ 9 20 / \ 15 7

### Output:

### 3

### Python Solution:

```py
def max_depth(root): if not root: return 0 left = max_depth(root.left) right = max_depth(root.right) return 1 + max(left, right)
```

## Graph Problems

## Problem 9 — Number of Islands

Given a grid of land (1) and water (0), count the number of islands.

### Example:

### 1 0 01 0 0 10 0 1 1

### Output:

### 3

### Python Solution:

```py
def num_islands(grid): rows = len(grid) cols = len(grid[0]) def dfs(r,c): if r<0 or c<0 or r>=rows or c>=cols or grid[r][c]=='0': return grid[r][c]='0' dfs(r+1,c) dfs(r-1,c) dfs(r,c+1) dfs(r,c-1) count = 0 for r in range(rows): for c in range(cols): if grid[r][c]=='1': dfs(r,c) count+=1 return count
```

## Dynamic Programming Problems

## Problem 10 — Climbing Stairs

You can climb 1 or 2 steps at a time.

Find the number of ways to reach step n.

### Example:

### Input: 4Output: 5

### Python Solution:

```py
def climb_stairs(n): if n <= 2: return n a = 1 b = 2 for i in range(3,n+1): c = a + b a = b b = c return b
```

## Additional Interview Problem Categories

To master coding interviews, candidates should practice problems from these categories.

### Arrays

- Two Sum

- Product of Array Except Self

- Maximum Subarray

### Strings

- Longest substring without repeating characters

- Valid anagram

- Minimum window substring

### Linked Lists

- Reverse linked list

- Merge two sorted lists

- Detect cycle

### Trees

- Binary tree traversal

- Lowest common ancestor

- Balanced binary tree

### Graphs

- Number of islands

- Course schedule

- Graph traversal

### Dynamic Programming

- Fibonacci optimization

- Coin change

- Longest increasing subsequence

## Interview Preparation Tips

### To prepare effectively for coding interviews:

- Practice solving problems daily.

- Learn common algorithm patterns.

- Analyze time and space complexity.

- Practice writing clean code.

- Simulate interview conditions.

Platforms such as LeetCode, HackerRank, and Codeforces provide excellent practice problems.

## Summary

Regular practice with real interview questions is essential for becoming a job-ready software engineer and succeeding in technical interviews.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Coding interviews test algorithmic thinking and problem-solving ability.
- Practicing real interview problems builds confidence and coding skills.
- Important topics include arrays, strings, linked lists, trees, graphs, and dynamic programming.
- Candidates should practice analyzing problems, writing efficient solutions, and explaining complexity.

