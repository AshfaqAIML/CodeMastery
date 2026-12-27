---
lesson_id: ALGORITHMS-CH01-L05
title: "Dynamic Programming"
chapter_id: ALGORITHMS-CH01
course_id: ALGORITHMS
status: published
published: true
difficulty: "advanced"
estimated_minutes: 24
order: 5
tags: "dp,memoization,recursion,knapsack"
original_slug: "dynamic-programming"
---

**Summary.** Optimising recursive problems via memoisation.
**Prerequisites.** None recorded.

---

# Dynamic Programming

Dynamic programming (DP) solves problems by breaking them into overlapping subproblems and storing results to avoid recomputation.

## When to Use DP

1. **Optimal substructure** — the optimal solution contains optimal solutions to subproblems.
2. **Overlapping subproblems** — the same subproblems recur.

## Example: Fibonacci

Naive recursion — exponential:

```python
def fib(n):
    if n < 2: return n
    return fib(n-1) + fib(n-2)  # O(2^n)
```

Memoised — O(n):

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2: return n
    return fib(n-1) + fib(n-2)
```

Bottom-up — O(n), O(1) space:

```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

## Example: 0/1 Knapsack

```python
def knapsack(weights, values, capacity):
    n = len(weights)
    dp = [[0]*(capacity+1) for _ in range(n+1)]
    for i in range(1, n+1):
        for c in range(capacity+1):
            if weights[i-1] <= c:
                dp[i][c] = max(dp[i-1][c], dp[i-1][c-weights[i-1]] + values[i-1])
            else:
                dp[i][c] = dp[i-1][c]
    return dp[n][capacity]
```

## Approaches

- **Top-down with memoisation** — recursion + cache.
- **Bottom-up tabulation** — iterative, fills a table.

## Key Takeaways

- DP trades space for time — store subproblem results.
- Identify the recurrence first, then choose top-down or bottom-up.
- Always ask: "what is the smallest version of this problem?"

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
