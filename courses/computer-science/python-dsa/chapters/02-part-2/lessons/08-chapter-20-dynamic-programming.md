---
lesson_id: PYTHON-DSA-CH02-L08
title: "Dynamic Programming"
chapter_id: PYTHON-DSA-CH02
course_id: PYTHON-DSA
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "python-dsa"
original_slug: "chapter-20-dynamic-programming"
---

**Summary.** Many computational problems involve solving complex tasks by breaking them into smaller overlapping subproblems. A powerful technique used to solve such problems efficiently is called Dynamic Programming (DP). Dynamic programming is an algorithm design…
**Prerequisites.** None recorded.

---

# Dynamic Programming

## Introduction

Many computational problems involve solving complex tasks by breaking them into smaller overlapping subproblems. A powerful technique used to solve such problems efficiently is called Dynamic Programming (DP).

Dynamic programming is an algorithm design technique used when:

problems can be broken into smaller subproblems

subproblems overlap

results of subproblems can be reused

Instead of solving the same subproblem repeatedly, dynamic programming stores the result of each subproblem and reuses it later.

This significantly improves efficiency.

Dynamic programming is widely used in problems such as:

shortest path algorithms

resource optimization

sequence alignment in bioinformatics

machine learning algorithms

financial optimization problems

Classic dynamic programming problems include:

Fibonacci sequence optimization

Knapsack problem

Longest common subsequence

Matrix chain multiplication

In this chapter we will study:

dynamic programming principles

memoization

tabulation

classic DP problems such as Fibonacci, knapsack, and LCS

## Intuition Behind Dynamic Programming

Consider the Fibonacci sequence.

### Definition:

### F(n) = F(n-1) + F(n-2)

### Example:

### F(5) = F(4) + F(3)

### If we compute Fibonacci using recursion:

F(5)├── F(4)│ ├── F(3)│ │ ├── F(2)│ │ └── F(1)│ └── F(2)└── F(3) ├── F(2) └── F(1)

Notice that F(3) and F(2) are calculated multiple times.

Dynamic programming avoids this repeated work by storing computed results.

## Problem the Concept Solves

Recursive solutions often lead to exponential time complexity.

### Example:

### Recursive Fibonacci:

### Time Complexity = O(2ⁿ)

This becomes extremely slow for large values of n.

Dynamic programming reduces complexity by storing results.

### Optimized complexity:

### O(n)

Thus dynamic programming improves performance significantly.

## Core Theory

Dynamic programming relies on two key properties.

## Overlapping Subproblems

A problem has overlapping subproblems if the same subproblems are solved multiple times.

### Example:

In Fibonacci recursion, F(3) is computed repeatedly.

## Optimal Substructure

A problem has optimal substructure if an optimal solution can be constructed from optimal solutions of its subproblems.

### Example:

Shortest path problems.

### If the shortest path from A to C passes through B, then:

### Shortest(A → B)+Shortest(B → C)

forms the shortest path.

## Approaches to Dynamic Programming

There are two main approaches.

## Memoization (Top-Down Approach)

Memoization uses recursion but stores results of subproblems in a cache.

### Example:

```py
def fibonacci(n, memo={}): if n in memo: return memo[n] if n <= 1: return n memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo) return memo[n]print(fibonacci(10))
```

Memoization avoids repeated computations.

## Tabulation (Bottom-Up Approach)

Tabulation builds the solution iteratively starting from the smallest subproblem.

### Example:

```py
def fibonacci(n): dp = [0]*(n+1) dp[1] = 1 for i in range(2, n+1): dp[i] = dp[i-1] + dp[i-2] return dp[n]print(fibonacci(10))
```

Tabulation often uses arrays or tables to store results.

## Fibonacci Optimization

### Example:

### F(0) = 0F(1) = 1F(2) = 1F(3) = 2F(4) = 3F(5) = 5

### DP table:

### n: 0 1 2 3 4 5dp: 0 1 1 2 3 5

## Knapsack Problem

The 0/1 Knapsack Problem is a classic dynamic programming problem.

### Problem:

Given items with weights and values, determine the maximum value that can be carried in a knapsack with limited capacity.

### Example:

### Knapsack capacity:

### 5

### Goal:

Maximize value.

## DP Table Approach

### We build a table:

### dp[i][w]

### Where:

### i = number of itemsw = capacity

## Python Implementation

```py
def knapsack(weights, values, capacity): n = len(weights) dp = [[0]*(capacity+1) for _ in range(n+1)] for i in range(1, n+1): for w in range(capacity+1): if weights[i-1] <= w: dp[i][w] = max( values[i-1] + dp[i-1][w-weights[i-1]], dp[i-1][w] ) else: dp[i][w] = dp[i-1][w] return dp[n][capacity]weights = [1,2,3]values = [6,10,12]print(knapsack(weights, values, 5))
```

## Longest Common Subsequence (LCS)

Given two sequences, find the longest subsequence present in both sequences.

### Example:

### String 1: ABCDGHString 2: AEDFHR

### Longest common subsequence:

### ADH

## DP Table Visualization

A B C D G H 0 0 0 0 0 0 0A 0 1 1 1 1 1 1E 0 1 1 1 1 1 1D 0 1 1 1 2 2 2F 0 1 1 1 2 2 2H 0 1 1 1 2 2 3R 0 1 1 1 2 2 3

## Python Implementation

```py
def lcs(X, Y): m = len(X) n = len(Y) dp = [[0]*(n+1) for _ in range(m+1)] for i in range(1, m+1): for j in range(1, n+1): if X[i-1] == Y[j-1]: dp[i][j] = dp[i-1][j-1] + 1 else: dp[i][j] = max(dp[i-1][j], dp[i][j-1]) return dp[m][n]print(lcs("ABCDGH","AEDFHR"))
```

## Time Complexity

Dynamic programming significantly reduces complexity.

### Example:

## Real-World Applications

Dynamic programming is widely used.

## Bioinformatics

DNA sequence alignment.

## Finance

Optimal investment strategies.

## Machine Learning

Optimization algorithms.

## Network Routing

Shortest path computations.

## Common Mistakes Beginners Make

### Not identifying overlapping subproblems

DP only works when subproblems repeat.

### Confusing greedy with dynamic programming

Greedy makes local choices, DP evaluates all possibilities.

### Incorrect DP table construction

DP states must represent subproblems correctly.

## Interview Tips

Dynamic programming is one of the most frequently tested topics in coding interviews.

### Common DP problems include:

- Fibonacci optimization

- knapsack problem

- longest common subsequence

- longest increasing subsequence

- coin change

### Interviewers expect candidates to:

- identify DP patterns

- define correct DP state

- write efficient solutions.

## Exercises

## Conceptual Questions

- What is dynamic programming?

- What are overlapping subproblems?

- What is optimal substructure?

- What is the difference between memoization and tabulation?

- Why is dynamic programming more efficient than recursion?

## Coding Exercises

- Implement Fibonacci using dynamic programming.

- Solve the 0/1 knapsack problem.

- Implement longest common subsequence.

## Interview Problems

- Coin change problem.

- Longest increasing subsequence.

- Minimum path sum in grid.

## Summary

Dynamic programming is one of the most powerful algorithm design techniques used in solving complex optimization problems in modern computing.

## Key Takeaways (recorded)

- Key concepts from this chapter:
- Dynamic programming solves problems with overlapping subproblems efficiently.
- It stores intermediate results to avoid recomputation.
- Two main approaches are memoization (top-down) and tabulation (bottom-up).
- Classic problems include Fibonacci, knapsack, and longest common subsequence.
- Dynamic programming significantly improves performance compared to naive recursion.

