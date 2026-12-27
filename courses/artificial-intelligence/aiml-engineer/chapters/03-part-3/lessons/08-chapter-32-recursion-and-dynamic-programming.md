---
lesson_id: AIML-ENGINEER-CH03-L08
title: "Recursion and Dynamic Programming"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 44
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-32-recursion-and-dynamic-programming"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Recursion and Dynamic Programming

### Learning Objectives

By the end of this chapter you will be able to:

- Understand recursion deeply, including the call stack mechanics underlying it

- Distinguish memoization from tabulation and choose appropriately between them

- Recognize and solve the classic DP problem patterns: Fibonacci, Knapsack, LCS, LIS, Coin Change

- Extend 1D DP thinking to 2D DP problems systematically

- Apply DP to tree and graph structures

- Identify when a problem has the optimal substructure and overlapping subproblems that make DP applicable

- Solve DP interview problems with a repeatable, systematic approach rather than memorized solutions

### Introduction

Dynamic Programming is widely regarded as the most intimidating topic in technical interviews — and one of the most practically important algorithmic techniques in computer science. It is also, not coincidentally, deeply connected to concepts you've already mastered: the recursive structure of backpropagation's chain rule (Chapter 18), the optimal substructure exploited by certain ML algorithms (e.g., the Viterbi algorithm in sequence models, edit distance in NLP preprocessing), and the memoization technique you saw applied to Fibonacci with @lru_cache back in Chapter 4.

This chapter demystifies DP through a single, repeatable framework applied consistently across every classic problem — rather than treating each problem as an isolated trick to memorize.

### Recursion Fundamentals and the Call Stack

```py
"""
RECURSION: a function that calls itself, with each call working on a
SMALLER version of the original problem, until reaching a BASE CASE
that can be answered directly without further recursion.

Every recursive function needs:
1. A BASE CASE (or cases) — the simplest input(s), answered directly
2. A RECURSIVE CASE — breaks the problem into smaller subproblem(s),
   combines their results

THE CALL STACK: each recursive call creates a new STACK FRAME holding
that call's local variables and where to "return to." This is why deep
recursion can cause a RecursionError (stack overflow) and why recursive
solutions use O(depth) extra space, even when no other data structure
is involved.
"""

def factorial(n: int) -> int:
    """Classic introductory recursion example, annotated with the stack"""
    if n <= 1:               # Base case
        return 1
    return n * factorial(n - 1)    # Recursive case

print(f"factorial(5) = {factorial(5)}")

"""
Call stack visualization for factorial(5):

factorial(5)
  → 5 * factorial(4)
       → 4 * factorial(3)
            → 3 * factorial(2)
                 → 2 * factorial(1)
                      → returns 1  (base case)
                 → returns 2 * 1 = 2
            → returns 3 * 2 = 6
       → returns 4 * 6 = 24
  → returns 5 * 24 = 120

Each arrow down is a NEW stack frame PUSHED. Each "returns" is a
stack frame POPPED, with its result passed back to its caller.
At the deepest point, there are 5 stack frames alive SIMULTANEOUSLY.
"""

import sys
print(f"Default Python recursion limit: {sys.getrecursionlimit()}")

def count_recursion_depth(n, current_depth=0):
    if n <= 0:
        return current_depth
    return count_recursion_depth(n - 1, current_depth + 1)

try:
    deep_result = count_recursion_depth(2000)
    print(f"Successfully recursed to depth: {deep_result}")
except RecursionError as e:
    print(f"RecursionError: {e}")
```

### Why Naive Recursion Can Be Exponentially Slow

```py
"""
THE ENTIRE MOTIVATION FOR DYNAMIC PROGRAMMING starts here. Consider
naive recursive Fibonacci:
"""

call_count = 0

def fib_naive(n: int) -> int:
    global call_count
    call_count += 1
    
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)

call_count = 0
result = fib_naive(20)
print(f"fib_naive(20) = {result}, took {call_count} function calls")

call_count = 0
result = fib_naive(30)
print(f"fib_naive(30) = {result}, took {call_count} function calls")

"""
THE PROBLEM: fib_naive(5) calls fib_naive(3) TWICE — once from
fib_naive(4)'s call, and once directly. Each of those calls fib_naive(2)
again, and so on. The SAME subproblems get recomputed over and over,
EXPONENTIALLY many times, because the recursion tree branches into
overlapping subtrees:

                    fib(5)
                 /          \\
            fib(4)            fib(3)
           /     \\           /    \\
       fib(3)   fib(2)     fib(2)  fib(1)
       /   \\    /   \\     /   \\
   fib(2) fib(1) fib(1) fib(0) fib(1) fib(0)
   /   \\
fib(1) fib(0)

Notice fib(3) appears TWICE, fib(2) appears THREE times, fib(1)
appears FIVE times — and this redundancy compounds exponentially as
n grows. fib_naive has TIME COMPLEXITY O(2^n).

THIS is exactly the problem Dynamic Programming solves: when a
recursive problem has OVERLAPPING SUBPROBLEMS (the same subproblem
needed multiple times), STORE the result the first time you compute
it, and REUSE it instead of recomputing.
"""

fig_visualization = """
This exponential blowup is why fib_naive(50) would take YEARS to
complete, despite the answer being a number with only 11 digits —
the issue is purely the REDUNDANT recomputation, not the inherent
difficulty of the problem.
"""
print(fig_visualization)
```

### The Two Necessary Conditions for Dynamic Programming

"""
A problem is a candidate for Dynamic Programming if and only if it has
BOTH of these properties:

1. OPTIMAL SUBSTRUCTURE: the optimal solution to the problem can be
   constructed from optimal solutions to its subproblems. (E.g., the
   shortest path from A to C through B is the shortest path from A to
   B, plus the shortest path from B to C — you can't do better by using
   a suboptimal sub-path.)

2. OVERLAPPING SUBPROBLEMS: the recursive solution re-solves the SAME
   subproblems multiple times (as demonstrated above with Fibonacci) —
   if every subproblem were entirely unique with no repetition, DP
   provides no advantage over plain recursion (this is the case for,
   e.g., naive divide-and-conquer algorithms like merge sort, which
   don't benefit from memoization because each subproblem is genuinely
   distinct).

IF a problem has overlapping subproblems but NOT optimal substructure
(e.g., the LONGEST PATH problem in a general graph, which is NP-hard),
DP does NOT apply cleanly — greedy/exhaustive search may be required instead.
"""

### Memoization vs Tabulation

```py
"""
Both memoization and tabulation solve the redundant recomputation
problem; they differ in DIRECTION:

MEMOIZATION (Top-Down): Start from the ORIGINAL problem, recurse
DOWNWARD toward base cases, but CACHE each subproblem's result the
first time it's computed, so repeat calls return instantly. This is
"recursion with a cache."

TABULATION (Bottom-Up): Start from the BASE CASES, iteratively BUILD
UP toward the original problem, filling a table (array) of subproblem
solutions in order, so each is computed exactly once using already-
computed earlier entries. This is "iteration with a table."
"""

# ── Memoization (Top-Down) ──────────────────────────────────────────────────

def fib_memo(n: int, cache: dict = None) -> int:
    """O(n) time, O(n) space (cache + call stack)"""
    if cache is None:
        cache = {}
    
    if n in cache:
        return cache[n]
    
    if n <= 1:
        return n
    
    result = fib_memo(n - 1, cache) + fib_memo(n - 2, cache)
    cache[n] = result
    return result

# Using Python's built-in decorator (seen back in Chapter 4) — the
# idiomatic way to memoize in Python without manually threading a cache dict
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo_decorator(n: int) -> int:
    if n <= 1:
        return n
    return fib_memo_decorator(n - 1) + fib_memo_decorator(n - 2)

print(f"fib_memo(50) = {fib_memo(50)}")
print(f"fib_memo_decorator(50) = {fib_memo_decorator(50)}")


# ── Tabulation (Bottom-Up) ───────────────────────────────────────────────────

def fib_tabulation(n: int) -> int:
    """
    O(n) time, O(n) space — but NO call stack overhead and no
    recursion depth limit, since it's purely iterative.
    """
    if n <= 1:
        return n
    
    table = [0] * (n + 1)
    table[1] = 1
    
    for i in range(2, n + 1):
        table[i] = table[i-1] + table[i-2]
    
    return table[n]

print(f"fib_tabulation(50) = {fib_tabulation(50)}")


# ── Space-Optimized Tabulation ────────────────────────────────────────────────
def fib_optimized(n: int) -> int:
    """
    O(n) time, O(1) SPACE — since Fibonacci only ever needs the
    previous TWO values, we don't need to store the entire table.
    This space optimization pattern (keeping only the last K values
    instead of a full table) applies to MANY DP problems where each
    state depends only on a fixed small window of previous states.
    """
    if n <= 1:
        return n
    
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        current = prev1 + prev2
        prev2, prev1 = prev1, current
    
    return prev1

print(f"fib_optimized(50) = {fib_optimized(50)}")


"""
COMPARISON:

                    Naive Recursion   Memoization    Tabulation    Optimized
Time complexity         O(2^n)           O(n)           O(n)          O(n)
Space complexity         O(n)*            O(n)           O(n)          O(1)
Recursion depth limit?    Yes              Yes            No            No
Computes only needed       N/A             Yes            No†           No†
  subproblems?

* call stack depth for naive recursion
† Tabulation typically computes ALL subproblems up to n, even if some
  aren't strictly needed for the final answer — memoization only
  computes subproblems actually reachable from the original call,
  which can matter for certain problems with "sparse" subproblem usage

PRACTICAL GUIDANCE: memoization is often easier to DERIVE (just take
your natural recursive solution and add a cache) — start there. Convert
to tabulation if recursion depth becomes a problem, or if you need the
absolute best performance (avoiding function call overhead).
"""
```

### Classic DP Problem 1: 0/1 Knapsack

```py
"""
PROBLEM: given items with weights and values, and a knapsack with
weight capacity W, choose a subset of items maximizing total value
without exceeding W. Each item can be taken AT MOST ONCE (the "0/1" —
binary choice — distinguishes this from the "unbounded knapsack"
variant where items can be reused).

THIS IS THE ARCHETYPAL DP PROBLEM — variants of it appear in resource
allocation, portfolio optimization, and feature selection under a
budget constraint (e.g., "which features to compute, given a latency
budget, to maximize model accuracy" is literally a knapsack problem).
"""

def knapsack_naive_recursive(weights: list, values: list, capacity: int,
                              n: int = None) -> int:
    """
    Naive recursion — exponential time O(2^n), since for each item
    we branch into "include it" or "exclude it," with NO caching.
    """
    if n is None:
        n = len(weights)
    
    if n == 0 or capacity == 0:
        return 0
    
    # If this item is too heavy, we MUST exclude it
    if weights[n-1] > capacity:
        return knapsack_naive_recursive(weights, values, capacity, n-1)
    
    # Otherwise, choose the BETTER of including or excluding this item
    include = values[n-1] + knapsack_naive_recursive(
        weights, values, capacity - weights[n-1], n-1
    )
    exclude = knapsack_naive_recursive(weights, values, capacity, n-1)
    
    return max(include, exclude)


def knapsack_memoized(weights: list, values: list, capacity: int) -> int:
    """O(n * capacity) time and space — memoization eliminates the redundancy"""
    n = len(weights)
    cache = {}
    
    def solve(i: int, remaining_capacity: int) -> int:
        if i == 0 or remaining_capacity == 0:
            return 0
        
        if (i, remaining_capacity) in cache:
            return cache[(i, remaining_capacity)]
        
        if weights[i-1] > remaining_capacity:
            result = solve(i-1, remaining_capacity)
        else:
            include = values[i-1] + solve(i-1, remaining_capacity - weights[i-1])
            exclude = solve(i-1, remaining_capacity)
            result = max(include, exclude)
        
        cache[(i, remaining_capacity)] = result
        return result
    
    return solve(n, capacity)


def knapsack_tabulation(weights: list, values: list, capacity: int) -> int:
    """
    O(n * capacity) time and space, bottom-up.
    
    dp[i][w] = the maximum value achievable using the FIRST i items,
               with a knapsack capacity of w
    
    Recurrence: dp[i][w] = max(
        dp[i-1][w],                              # exclude item i
        values[i-1] + dp[i-1][w - weights[i-1]]   # include item i (if it fits)
    )
    """
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    
    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i-1] > w:
                dp[i][w] = dp[i-1][w]    # Can't fit — must exclude
            else:
                dp[i][w] = max(
                    dp[i-1][w],
                    values[i-1] + dp[i-1][w - weights[i-1]]
                )
    
    return dp[n][capacity]


def knapsack_with_items(weights: list, values: list, capacity: int) -> tuple:
    """
    Extended version: returns not just the maximum value, but WHICH
    items achieve it — by tracing back through the completed DP table.
    This "reconstruction" step is a common interview follow-up.
    """
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    
    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i-1] > w:
                dp[i][w] = dp[i-1][w]
            else:
                dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]])
    
    # Trace back to find which items were included
    selected_items = []
    w = capacity
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i-1][w]:    # This item WAS included
            selected_items.append(i-1)
            w -= weights[i-1]
    
    return dp[n][capacity], list(reversed(selected_items))


weights = [2, 3, 4, 5]
values = [3, 4, 5, 6]
capacity = 5

print(f"Naive recursive: {knapsack_naive_recursive(weights, values, capacity)}")
print(f"Memoized: {knapsack_memoized(weights, values, capacity)}")
print(f"Tabulation: {knapsack_tabulation(weights, values, capacity)}")

max_value, items = knapsack_with_items(weights, values, capacity)
print(f"\nMax value: {max_value}, achieved with item indices: {items}")
print(f"  (weights: {[weights[i] for i in items]}, values: {[values[i] for i in items]})")
```

### Classic DP Problem 2: Longest Common Subsequence (LCS)

```py
"""
PROBLEM: given two strings, find the length (and optionally the
content) of their longest common SUBSEQUENCE — characters appearing
in the same relative order in both strings, but NOT necessarily
contiguous (unlike a "substring").

DIRECT ML/NLP RELEVANCE: this is the foundation of EDIT DISTANCE
computations used in spell-checkers, DNA sequence alignment in
bioinformatics, and diff algorithms (like `git diff`) — and a close
cousin of the algorithms used to compute BLEU/ROUGE-style overlap
metrics for evaluating text generation quality.
"""

def lcs_length_tabulation(s1: str, s2: str) -> int:
    """
    dp[i][j] = length of LCS between s1[0:i] and s2[0:j]
    
    Recurrence:
      if s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
      else:                   dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    """
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    
    return dp[m][n]


def lcs_with_string(s1: str, s2: str) -> tuple:
    """Returns both the length AND the actual LCS string, via backtracking"""
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    
    # Backtrack from dp[m][n] to reconstruct the actual subsequence
    lcs_chars = []
    i, j = m, n
    while i > 0 and j > 0:
        if s1[i-1] == s2[j-1]:
            lcs_chars.append(s1[i-1])
            i -= 1
            j -= 1
        elif dp[i-1][j] > dp[i][j-1]:
            i -= 1
        else:
            j -= 1
    
    return dp[m][n], "".join(reversed(lcs_chars))


s1, s2 = "ABCBDAB", "BDCABA"
length, lcs_string = lcs_with_string(s1, s2)
print(f"LCS of '{s1}' and '{s2}': length={length}, string='{lcs_string}'")


# ── Direct application: edit distance (Levenshtein distance) ────────────────
def edit_distance(s1: str, s2: str) -> int:
    """
    Minimum number of insertions, deletions, and substitutions to
    transform s1 into s2. Closely related to LCS, but with a slightly
    different recurrence allowing all three edit operations.
    
    USED THROUGHOUT NLP: spell-check suggestions, fuzzy string matching
    for deduplication, and evaluating sequence generation quality.
    """
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(m + 1):
        dp[i][0] = i    # Transform s1[:i] to "" requires i deletions
    for j in range(n + 1):
        dp[0][j] = j    # Transform "" to s2[:j] requires j insertions
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]    # Characters match, no edit needed
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],      # Deletion
                    dp[i][j-1],      # Insertion
                    dp[i-1][j-1]     # Substitution
                )
    
    return dp[m][n]

print(f"\nEdit distance 'kitten' → 'sitting': {edit_distance('kitten', 'sitting')}")
print(f"Edit distance 'gpt' → 'gpu': {edit_distance('gpt', 'gpu')}")
```

### Classic DP Problem 3: Longest Increasing Subsequence (LIS)

```py
"""
PROBLEM: given an array of numbers, find the length of the longest
strictly increasing subsequence (elements need not be contiguous,
but must appear in increasing order and in their original relative
positions).
"""

def lis_length_dp(nums: list) -> int:
    """
    O(n²) DP approach.
    
    dp[i] = length of the longest increasing subsequence ENDING at index i
    
    Recurrence: dp[i] = 1 + max(dp[j] for all j < i where nums[j] < nums[i])
                (or just 1, if no such j exists — the element starts its own subsequence)
    """
    if not nums:
        return 0
    
    n = len(nums)
    dp = [1] * n    # Every element is, at minimum, a subsequence of length 1 (itself)
    
    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    
    return max(dp)


def lis_length_binary_search(nums: list) -> int:
    """
    O(n log n) approach using binary search — a significant
    improvement over the O(n²) DP, important for large inputs.
    
    MAINTAINS an array `tails` where tails[k] is the SMALLEST possible
    tail value of an increasing subsequence of length k+1 found so far.
    This array is always sorted, enabling binary search for where each
    new element belongs.
    """
    import bisect
    
    tails = []
    for num in nums:
        pos = bisect.bisect_left(tails, num)
        if pos == len(tails):
            tails.append(num)
        else:
            tails[pos] = num
    
    return len(tails)


nums = [10, 9, 2, 5, 3, 7, 101, 18]
print(f"Array: {nums}")
print(f"LIS length (O(n²) DP): {lis_length_dp(nums)}")
print(f"LIS length (O(n log n)): {lis_length_binary_search(nums)}")


def lis_with_sequence(nums: list) -> tuple:
    """Returns both the LENGTH and the actual LIS, via backtracking through dp[]"""
    if not nums:
        return 0, []
    
    n = len(nums)
    dp = [1] * n
    parent = [-1] * n    # Track which previous index extends this subsequence
    
    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                parent[i] = j
    
    max_length = max(dp)
    max_index = dp.index(max_length)
    
    sequence = []
    current = max_index
    while current != -1:
        sequence.append(nums[current])
        current = parent[current]
    
    return max_length, list(reversed(sequence))

length, sequence = lis_with_sequence(nums)
print(f"\nActual LIS: {sequence} (length {length})")
```

### Classic DP Problem 4: Coin Change

```py
"""
PROBLEM (Minimum Coins): given coin denominations and a target amount,
find the MINIMUM number of coins needed to make that amount (or
determine it's impossible).

NOTE: this is the UNBOUNDED knapsack variant — each coin denomination
can be used an UNLIMITED number of times (unlike 0/1 knapsack).
"""

def coin_change_min_coins(coins: list, amount: int) -> int:
    """
    dp[a] = minimum number of coins to make amount `a`
    
    Recurrence: dp[a] = 1 + min(dp[a - coin] for each coin if a-coin >= 0)
    
    Base case: dp[0] = 0 (zero coins needed to make amount 0)
    """
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a and dp[a - coin] != float('inf'):
                dp[a] = min(dp[a], dp[a - coin] + 1)
    
    return dp[amount] if dp[amount] != float('inf') else -1


coins = [1, 5, 10, 25]
amount = 63
print(f"Minimum coins to make {amount} from {coins}: "
      f"{coin_change_min_coins(coins, amount)}")

impossible_coins = [5, 10]
impossible_amount = 3
print(f"Minimum coins to make {impossible_amount} from {impossible_coins}: "
      f"{coin_change_min_coins(impossible_coins, impossible_amount)}")


def coin_change_count_ways(coins: list, amount: int) -> int:
    """
    PROBLEM (Count Ways): how many DIFFERENT combinations of coins sum
    to the target amount? (order doesn't matter — using a 1 then a 5
    is the same combination as a 5 then a 1)
    
    dp[a] = number of ways to make amount `a`
    
    CRITICAL SUBTLETY: we iterate coins in the OUTER loop and amounts
    in the INNER loop (opposite order from min-coins) — this ensures
    each combination is counted exactly once, treating coins as if
    processed in a fixed order, rather than counting different ORDERINGS
    of the same combination as distinct (which would happen with the
    loop order reversed).
    """
    dp = [0] * (amount + 1)
    dp[0] = 1    # One way to make amount 0: use no coins
    
    for coin in coins:                  # Outer loop: coins
        for a in range(coin, amount + 1):    # Inner loop: amounts
            dp[a] += dp[a - coin]
    
    return dp[amount]

print(f"\nNumber of ways to make {amount} from {coins}: "
      f"{coin_change_count_ways(coins, amount)}")

# Demonstrating WHY loop order matters for this variant
small_coins = [1, 2]
small_amount = 3
print(f"\nWays to make {small_amount} from {small_coins}: "
      f"{coin_change_count_ways(small_coins, small_amount)}")
print("(Combinations: {1,1,1} and {1,2} — exactly 2 ways, order-independent)")
```

### 2D DP Problems

```py
"""
Many DP problems naturally have TWO changing parameters (hence a 2D
table) — we've already seen this with Knapsack (item index × remaining
capacity) and LCS (position in string 1 × position in string 2).
Here are two more canonical 2D DP problems.
"""

def unique_paths(m: int, n: int) -> int:
    """
    PROBLEM: a robot starts at the top-left of an m×n grid and can only
    move RIGHT or DOWN. How many unique paths exist to the bottom-right?
    
    dp[i][j] = number of unique paths to reach cell (i,j)
    Recurrence: dp[i][j] = dp[i-1][j] + dp[i][j-1]
                (arrived either from above, or from the left)
    """
    dp = [[1] * n for _ in range(m)]   # First row/column: only 1 path (straight line)
    
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i-1][j] + dp[i][j-1]
    
    return dp[m-1][n-1]

print(f"Unique paths in a 3x7 grid: {unique_paths(3, 7)}")


def min_path_sum(grid: list) -> int:
    """
    PROBLEM: given a grid of non-negative numbers, find a path from
    top-left to bottom-right (moving only right/down) that MINIMIZES
    the sum of numbers along the path.
    
    dp[i][j] = minimum path sum to reach cell (i,j)
    Recurrence: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
    """
    if not grid or not grid[0]:
        return 0
    
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = grid[0][0]
    
    for i in range(1, m):
        dp[i][0] = dp[i-1][0] + grid[i][0]
    for j in range(1, n):
        dp[0][j] = dp[0][j-1] + grid[0][j]
    
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])
    
    return dp[m-1][n-1]

grid = [
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1]
]
print(f"Minimum path sum: {min_path_sum(grid)}")


def longest_common_substring(s1: str, s2: str) -> str:
    """
    Contrast with LCS (subsequence): here we want the longest
    CONTIGUOUS common substring, a subtly different 2D DP recurrence.
    
    dp[i][j] = length of the longest common substring ENDING exactly
               at s1[i-1] and s2[j-1]
    
    Recurrence: if s1[i-1]==s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
                else:                 dp[i][j] = 0   (NOT max — the
                                       match must be CONTIGUOUS, so a
                                       mismatch resets the streak to zero)
    """
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    max_length = 0
    end_index = 0
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
                if dp[i][j] > max_length:
                    max_length = dp[i][j]
                    end_index = i
            else:
                dp[i][j] = 0
    
    return s1[end_index - max_length : end_index]

print(f"\nLongest common SUBSTRING of 'ABCDEFG' and 'XYCDEFZ': "
      f"'{longest_common_substring('ABCDEFG', 'XYCDEFZ')}'")
print(f"(Compare to LCS, which allows non-contiguous matches and would")
print(f" find a longer/different result)")
```

### DP on Trees and Graphs

```py
"""
DP isn't limited to 1D arrays and 2D grids — it generalizes naturally
to TREE structures, where the "subproblems" are the subtrees rooted
at each node, combined via post-order traversal (solve children
first, then combine into the parent's answer).
"""

class TreeNode:
    def __init__(self, value):
        self.value = value
        self.children = []


def max_path_sum_tree(root: TreeNode) -> int:
    """
    PROBLEM: in a tree where each node has a value, find the maximum
    sum achievable by any path from the root to ANY leaf.
    
    The DP here is implicit in the recursive structure: each node's
    answer depends on (and reuses) its children's already-computed
    answers — classic optimal substructure, computed via post-order
    recursion with memoization-by-construction (each node visited once).
    """
    if root is None:
        return 0
    
    if not root.children:
        return root.value    # Leaf node — base case
    
    best_child_path = max(max_path_sum_tree(child) for child in root.children)
    return root.value + best_child_path


# Build a sample tree
root = TreeNode(5)
child1 = TreeNode(3)
child2 = TreeNode(8)
root.children = [child1, child2]
child1.children = [TreeNode(2), TreeNode(7)]
child2.children = [TreeNode(1)]

print(f"Max root-to-leaf path sum: {max_path_sum_tree(root)}")
# Best path: 5 -> 8 -> 1 = 14, or 5 -> 3 -> 7 = 15 → should return 15


def diameter_of_tree(root: TreeNode) -> int:
    """
    PROBLEM: find the diameter of a tree — the longest path between
    ANY two nodes (not necessarily through the root).
    
    KEY DP INSIGHT: for EVERY node, the longest path THROUGH that node
    equals the sum of the two LARGEST "height" values among its
    children's subtrees. We compute this for every node while also
    computing each subtree's height, in a SINGLE post-order pass —
    avoiding the O(n²) naive approach of recomputing heights repeatedly.
    """
    diameter = [0]    # Use a mutable container to track the running max
                        # across recursive calls (closure-style state)
    
    def height(node: TreeNode) -> int:
        if node is None or not node.children:
            return 0 if node is None else 1
        
        child_heights = sorted([height(child) for child in node.children], reverse=True)
        
        # Longest path through THIS node uses its two tallest child subtrees
        top_two_sum = sum(child_heights[:2])
        diameter[0] = max(diameter[0], top_two_sum)
        
        return 1 + child_heights[0]
    
    height(root)
    return diameter[0]

print(f"Tree diameter (longest path between any two nodes): {diameter_of_tree(root)}")
```

### A Systematic Framework for Solving Any DP Problem

```py
"""
Apply this 5-STEP FRAMEWORK to ANY new DP problem you encounter:

STEP 1: DEFINE THE STATE
  What does dp[i] (or dp[i][j]) REPRESENT, in plain English?
  E.g., "dp[i] = the maximum value achievable using the first i items"

STEP 2: WRITE THE RECURRENCE RELATION
  How does dp[i] relate to SMALLER subproblems (dp[i-1], dp[i-k], etc.)?
  This is almost always the hardest step — it requires correctly
  identifying the "choice" at each step (include/exclude an item,
  match/mismatch a character, etc.)

STEP 3: IDENTIFY THE BASE CASE(S)
  What is the answer for the SMALLEST possible input (empty array,
  amount=0, empty string)?

STEP 4: DETERMINE THE ITERATION ORDER
  Make sure that when computing dp[i], every subproblem it DEPENDS ON
  has ALREADY been computed. (Usually: iterate from base cases upward.)

STEP 5: IMPLEMENT (memoization OR tabulation) AND OPTIMIZE SPACE
  Start with whichever is more natural for the recurrence (often
  memoization, since it mirrors the recursive definition directly),
  then consider whether you can reduce space (e.g., Fibonacci's O(1)
  optimization, keeping only the last few needed values).
"""

def demonstrate_framework_on_new_problem():
    """
    NEW PROBLEM (not covered above) to demonstrate the framework live:
    "House Robber" — given an array of house values, find the maximum
    sum you can rob WITHOUT robbing two ADJACENT houses (each triggers
    an alarm connecting to its immediate neighbors).
    """
    print("Applying the 5-step framework to 'House Robber':")
    print("""
    STEP 1 - STATE: dp[i] = maximum amount robbable considering houses
             0 through i (inclusive)
    
    STEP 2 - RECURRENCE: at house i, we have two choices:
             (a) SKIP house i: dp[i] = dp[i-1]
             (b) ROB house i: dp[i] = nums[i] + dp[i-2]  (must skip i-1)
             dp[i] = max(dp[i-1], nums[i] + dp[i-2])
    
    STEP 3 - BASE CASES: dp[0] = nums[0]
                          dp[1] = max(nums[0], nums[1])
    
    STEP 4 - ITERATION ORDER: left to right (i=2 to n-1), since dp[i]
             depends only on dp[i-1] and dp[i-2], both already computed
    
    STEP 5 - IMPLEMENTATION: tabulation with O(1) space optimization
             (only need the last two dp values, just like Fibonacci)
    """)
    
    def house_robber(nums: list) -> int:
        if not nums:
            return 0
        if len(nums) == 1:
            return nums[0]
        
        prev2, prev1 = nums[0], max(nums[0], nums[1])
        
        for i in range(2, len(nums)):
            current = max(prev1, nums[i] + prev2)
            prev2, prev1 = prev1, current
        
        return prev1
    
    test_houses = [2, 7, 9, 3, 1]
    print(f"House values: {test_houses}")
    print(f"Maximum robbable amount: {house_robber(test_houses)}")
    print("(Optimal: rob houses 0, 2, 4 → 2+9+1=12)")

demonstrate_framework_on_new_problem()
```

### Common Mistakes

### Forgetting Base Cases Entirely

"""
WRONG: writing only the recursive case, with no termination condition
→ infinite recursion, eventually a RecursionError.

ALWAYS write and test the base case FIRST, before the recursive logic.
"""

### Mutable Default Arguments in Recursive Memoization

```py
"""
WRONG (the Chapter 4 mutable default argument bug, reappearing here):

    def fib_memo(n, cache={}):    # DANGEROUS — cache persists across
                                    # DIFFERENT calls to fib_memo with
                                    # different initial n, in ways that
                                    # can cause subtle correctness bugs
                                    # if the function is ever supposed
                                    # to start fresh

CORRECT: use cache=None and initialize inside the function body (as
shown in this chapter's fib_memo), or use @lru_cache which handles
this correctly and explicitly.
"""
```

### Incorrect Loop Order in Tabulation

"""
As demonstrated in coin_change_count_ways, the ORDER of nested loops
can silently change what's being computed (counting combinations vs
counting permutations, in that example). Always trace through a SMALL
example by hand to verify the loop order produces the intended
semantics, not just "a number that looks plausible."
"""

### Confusing Subsequence and Substring Problems

"""
A SUBSEQUENCE allows skipping elements (order preserved, but not
necessarily contiguous). A SUBSTRING (or "subarray" for non-string
sequences) must be CONTIGUOUS. These require DIFFERENT recurrences
(compare lcs_length_tabulation's `max(dp[i-1][j], dp[i][j-1])` on
mismatch vs longest_common_substring's `dp[i][j] = 0` on mismatch) —
mixing them up is one of the most common DP interview mistakes.
"""

### Interview Questions

### Beginner Level

What two properties must a problem have for Dynamic Programming to be applicable?

The problem must exhibit optimal substructure — meaning an optimal solution to the overall problem can be constructed from optimal solutions to its subproblems — and overlapping subproblems, meaning the same subproblems recur multiple times during a naive recursive solution. If subproblems don't overlap (each is solved exactly once, as in standard divide-and-conquer algorithms like merge sort), memoization provides no speedup, since there's nothing redundant to cache.

What is the difference between memoization and tabulation?

Memoization is a top-down approach: you write the natural recursive solution and add a cache, so that when a subproblem is encountered again, its previously computed answer is returned instantly instead of being recomputed. Tabulation is a bottom-up approach: you iteratively build a table starting from the base cases, computing each subproblem's answer exactly once in an order that guarantees all its dependencies are already filled in. Memoization often mirrors the problem's natural recursive definition more directly and is easier to derive; tabulation avoids recursion's call stack overhead and depth limits.

Why does naive recursive Fibonacci take exponential time, and how does memoization fix this?

Naive recursive Fibonacci recomputes the same subproblems repeatedly — for example, computing fib(5) requires computing fib(3) twice (once via fib(4)'s call chain, once directly), and this redundancy compounds at every level, leading to roughly 2^n total function calls. Memoization caches each subproblem's result the first time it's computed; any subsequent identical call returns the cached value in O(1) instead of re-deriving it, reducing the total work to O(n) — one computation per distinct subproblem from 0 to n.

### Intermediate Level

Explain the recurrence relation for the 0/1 Knapsack problem and why the loop order (iterating items in the outer loop, capacity in the inner loop) matters when reconstructing the tabulation table.

The recurrence is dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]]) when item i fits (weight[i-1] ≤ w), and simply dp[i][w] = dp[i-1][w] otherwise — at each state, you choose the better of excluding the current item (carrying forward the best solution using only previous items) or including it (adding its value to the best solution using previous items with the now-reduced remaining capacity). Items must form the outer loop dimension specifically because each item can be used AT MOST ONCE in the 0/1 variant: by ensuring dp[i][...] only ever references dp[i-1][...] (strictly the PREVIOUS item's row, never the current row), we guarantee that including item i doesn't accidentally allow item i to be reused within the same decision step, which is exactly the bug that occurs in the unbounded knapsack variant's loop structure (where you intentionally allow reuse by referencing the SAME row).

What is the key difference between the Longest Common Subsequence and Longest Common Substring problems, both in their definitions and their DP recurrences?

A subsequence allows skipping characters while preserving relative order (not necessarily contiguous); a substring (or subarray) must be a contiguous block. This difference changes the recurrence on a MISMATCH: for LCS, a mismatch at s1[i-1] != s2[j-1] means we take the best result from either skipping a character in s1 OR skipping one in s2 — dp[i][j] = max(dp[i-1][j], dp[i][j-1]), since skipping preserves the subsequence property. For longest common substring, a mismatch BREAKS any contiguous run, so dp[i][j] = 0 — there's no "partial credit" for skipping, since contiguity would be violated. On a MATCH, both share the same extension logic: dp[i][j] = dp[i-1][j-1] + 1.

Describe how you would extend a 1D DP solution (like House Robber) to a 2D variant, using "House Robber in a circular street" (where the first and last houses are now adjacent) as an example.

In the circular variant, houses 0 and n-1 are now adjacent, meaning a solution that robs BOTH the first and last house is invalid (it would trigger the connected alarm). The key insight is to break the circular constraint into two simpler LINEAR subproblems we already know how to solve: (1) the maximum robbable amount considering houses 0 through n-2 (explicitly excluding the last house), and (2) the maximum robbable amount considering houses 1 through n-1 (explicitly excluding the first house). Running the standard linear House Robber DP on each of these two sub-arrays and taking the MAXIMUM of the two results correctly handles the circular adjacency constraint, since at least one of these two scenarios must represent a valid (non-circular-violating) optimal solution — this pattern of "reduce a harder variant to two or more calls of a simpler, already-solved sub-problem" is a common and powerful DP problem-solving technique.

### Advanced Level

Explain why the O(n log n) Longest Increasing Subsequence algorithm works, including why the tails array can be searched with binary search despite not literally containing the LIS itself.

The tails array maintains, at each index k, the SMALLEST possible value that can serve as the tail (last element) of an increasing subsequence of length k+1 found so far among the elements processed. Crucially, this array is always sorted in increasing order — this is the non-obvious invariant that makes binary search valid. Why is it always sorted? If a longer subsequence existed with a smaller tail than a shorter one, you could always truncate the longer subsequence to match the shorter one's length while keeping (or improving) its tail value, contradicting tails storing the SMALLEST tail per length — so longer subsequences must have non-decreasing tails as length increases, by construction of the algorithm's update rule. When processing a new number, binary search finds the leftmost position where this number could replace an existing tail (i.e., the first tail value greater than or equal to the new number) — replacing it with the new (smaller-or-equal) number can only IMPROVE that length's tail value (making future extensions easier), while never invalidating any already-recorded LIS of that length, since we only care about the BEST (smallest) tail for each length, not the specific sequence of elements that achieved it. If the new number is larger than ALL current tails, it extends the overall longest subsequence found so far by one. The final answer is simply the length of the tails array, even though tails itself, read directly, is not necessarily an actual valid increasing subsequence from the original array — it only correctly tracks the BEST ACHIEVABLE tail value per length, which is sufficient to determine the maximum length.

A common interview follow-up to Knapsack-style problems is "the weight capacity can be very large (e.g., 10^9), but the number of items is small (e.g., ≤ 20) — how does this change your approach?"

The standard tabulation DP for 0/1 Knapsack has time and space complexity O(n × capacity), which becomes completely infeasible when capacity is astronomically large (a table with 10^9 columns cannot be allocated). However, with only a small number of items (n ≤ 20), the TOTAL number of possible subsets is only 2^20 ≈ 1 million — small enough to enumerate directly. The revised approach uses a "meet in the middle" technique: split the items into two halves of roughly n/2 each, enumerate ALL possible subsets (and their total weight/value) within each half separately (2^(n/2) subsets per half, very manageable), sort one half's subsets by weight, and then for each subset in the other half, use binary search to find the best-value subset from the first half whose weight fits within the remaining capacity. This changes the complexity from the now-infeasible O(n × capacity) to O(2^(n/2) × n), which is dramatically more tractable when n is small but capacity is enormous — directly illustrating that the RIGHT algorithmic approach depends critically on which problem parameter is actually the binding constraint, a recurring theme in technical interviews that test whether you can adapt a known technique rather than just memorize it.

### Practical Exercises

Exercise 1: Implement the "Maximum Subarray Sum" problem (Kadane's Algorithm) using the 5-step DP framework explicitly — write out each step's reasoning in comments before implementing, then verify your solution achieves O(n) time and O(1) space.

Exercise 2: Implement "Word Break" — given a string and a dictionary of valid words, determine if the string can be segmented into a space-separated sequence of dictionary words. Solve it first with memoization, then convert to tabulation, and compare the two implementations' clarity.

Exercise 3: Extend the 0/1 Knapsack implementation in this chapter to the "Unbounded Knapsack" variant (each item can be used unlimited times), identifying precisely which single change to the recurrence/loop structure is required, and explain why.

Exercise 4: Implement "Longest Palindromic Subsequence" using a 2D DP table, then implement "Longest Palindromic Substring" using a different (but related) DP recurrence, clearly documenting how the two recurrences differ and why — directly applying the subsequence-vs-substring distinction covered in this chapter.

Exercise 5: Implement DP-based solution counting for "Number of Distinct Ways to Climb Stairs" where you can climb 1, 2, or 3 steps at a time, then generalize your solution to accept an arbitrary list of allowed step sizes, connecting this directly to the Coin Change "count ways" pattern from this chapter.

### Mini Project: DP-Powered Sequence Alignment and Similarity Engine

```py
# sequence_alignment_engine.py
# A complete toolkit applying this chapter's DP techniques to
# REAL NLP/bioinformatics-style sequence comparison problems —
# directly relevant to deduplication, fuzzy matching, and evaluation
# metrics used throughout production ML systems

from typing import List, Tuple, Dict
from dataclasses import dataclass
import time


@dataclass
class AlignmentResult:
    edit_distance: int
    similarity_score: float
    aligned_s1: str
    aligned_s2: str
    operations: List[str]


class SequenceAligner:
    """
    A complete sequence alignment engine combining edit distance,
    LCS, and alignment visualization — the exact algorithmic core
    behind spell-checkers, fuzzy deduplication systems, DNA sequence
    alignment tools, and text-generation evaluation metrics.
    """
    
    def __init__(self, insert_cost: int = 1, delete_cost: int = 1,
                 substitute_cost: int = 1):
        self.insert_cost = insert_cost
        self.delete_cost = delete_cost
        self.substitute_cost = substitute_cost
    
    def edit_distance(self, s1: str, s2: str) -> int:
        """Standard Levenshtein distance via tabulation — O(m*n) time/space"""
        m, n = len(s1), len(s2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        
        for i in range(m + 1):
            dp[i][0] = i * self.delete_cost
        for j in range(n + 1):
            dp[0][j] = j * self.insert_cost
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if s1[i-1] == s2[j-1]:
                    dp[i][j] = dp[i-1][j-1]
                else:
                    dp[i][j] = min(
                        dp[i-1][j] + self.delete_cost,
                        dp[i][j-1] + self.insert_cost,
                        dp[i-1][j-1] + self.substitute_cost
                    )
        
        return dp[m][n]
    
    def align_with_operations(self, s1: str, s2: str) -> AlignmentResult:
        """
        Full alignment with backtracking — reconstructs the EXACT
        sequence of operations (insert/delete/substitute/match) that
        achieves the minimum edit distance, and produces a visual
        alignment of both strings.
        """
        m, n = len(s1), len(s2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        
        for i in range(m + 1):
            dp[i][0] = i
        for j in range(n + 1):
            dp[0][j] = j
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if s1[i-1] == s2[j-1]:
                    dp[i][j] = dp[i-1][j-1]
                else:
                    dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+1)
        
        # Backtrack to reconstruct operations and aligned strings
        operations = []
        aligned_s1, aligned_s2 = [], []
        i, j = m, n
        
        while i > 0 or j > 0:
            if i > 0 and j > 0 and s1[i-1] == s2[j-1]:
                operations.append(f"MATCH '{s1[i-1]}'")
                aligned_s1.append(s1[i-1])
                aligned_s2.append(s2[j-1])
                i, j = i-1, j-1
            elif i > 0 and j > 0 and dp[i][j] == dp[i-1][j-1] + 1:
                operations.append(f"SUBSTITUTE '{s1[i-1]}' → '{s2[j-1]}'")
                aligned_s1.append(s1[i-1])
                aligned_s2.append(s2[j-1])
                i, j = i-1, j-1
            elif i > 0 and dp[i][j] == dp[i-1][j] + 1:
                operations.append(f"DELETE '{s1[i-1]}'")
                aligned_s1.append(s1[i-1])
                aligned_s2.append("-")
                i -= 1
            else:
                operations.append(f"INSERT '{s2[j-1]}'")
                aligned_s1.append("-")
                aligned_s2.append(s2[j-1])
                j -= 1
        
        operations.reverse()
        aligned_s1.reverse()
        aligned_s2.reverse()
        
        max_len = max(m, n)
        similarity = 1 - (dp[m][n] / max_len) if max_len > 0 else 1.0
        
        return AlignmentResult(
            edit_distance=dp[m][n],
            similarity_score=round(similarity, 4),
            aligned_s1="".join(aligned_s1),
            aligned_s2="".join(aligned_s2),
            operations=operations
        )
    
    def longest_common_subsequence(self, s1: str, s2: str) -> str:
        m, n = len(s1), len(s2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if s1[i-1] == s2[j-1]:
                    dp[i][j] = dp[i-1][j-1] + 1
                else:
                    dp[i][j] = max(dp[i-1][j], dp[i][j-1])
        
        lcs_chars = []
        i, j = m, n
        while i > 0 and j > 0:
            if s1[i-1] == s2[j-1]:
                lcs_chars.append(s1[i-1])
                i, j = i-1, j-1
            elif dp[i-1][j] > dp[i][j-1]:
                i -= 1
            else:
                j -= 1
        
        return "".join(reversed(lcs_chars))


class FuzzyDeduplicator:
    """
    Production-style application: deduplicate a list of strings (e.g.,
    customer names, product titles) that may have minor typos or
    formatting differences, using edit-distance similarity.
    """
    
    def __init__(self, similarity_threshold: float = 0.85):
        self.aligner = SequenceAligner()
        self.threshold = similarity_threshold
    
    def find_duplicate_groups(self, strings: List[str]) -> List[List[str]]:
        """
        Group strings that are likely duplicates of each other based
        on edit-distance similarity, using a simple union-find-style
        grouping (O(n²) comparisons — fine for moderate-sized lists;
        production systems use approximate methods like MinHash/LSH
        for very large datasets to avoid the quadratic comparison cost).
        """
        n = len(strings)
        groups = []
        assigned = [False] * n
        
        for i in range(n):
            if assigned[i]:
                continue
            
            current_group = [strings[i]]
            assigned[i] = True
            
            for j in range(i + 1, n):
                if assigned[j]:
                    continue
                
                similarity = self._compute_similarity(strings[i], strings[j])
                if similarity >= self.threshold:
                    current_group.append(strings[j])
                    assigned[j] = True
            
            groups.append(current_group)
        
        return groups
    
    def _compute_similarity(self, s1: str, s2: str) -> float:
        s1_norm, s2_norm = s1.lower().strip(), s2.lower().strip()
        distance = self.aligner.edit_distance(s1_norm, s2_norm)
        max_len = max(len(s1_norm), len(s2_norm))
        return 1 - (distance / max_len) if max_len > 0 else 1.0
    
    def report(self, strings: List[str]) -> None:
        groups = self.find_duplicate_groups(strings)
        duplicate_groups = [g for g in groups if len(g) > 1]
        
        print(f"\n{'='*60}")
        print(f"  FUZZY DEDUPLICATION REPORT")
        print(f"{'='*60}")
        print(f"  Total strings: {len(strings)}")
        print(f"  Unique groups found: {len(groups)}")
        print(f"  Groups with duplicates: {len(duplicate_groups)}")
        
        for idx, group in enumerate(duplicate_groups, 1):
            print(f"\n  Duplicate Group {idx}:")
            for item in group:
                print(f"    - '{item}'")


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    aligner = SequenceAligner()
    
    print("=" * 60)
    print("  SEQUENCE ALIGNMENT ENGINE DEMO")
    print("=" * 60)
    
    # Example 1: Spell-check style comparison
    word_pairs = [
        ("kitten", "sitting"),
        ("intention", "execution"),
        ("gpt", "gpu"),
        ("machine", "machine"),
    ]
    
    for w1, w2 in word_pairs:
        result = aligner.align_with_operations(w1, w2)
        print(f"\n'{w1}' vs '{w2}':")
        print(f"  Edit distance: {result.edit_distance}")
        print(f"  Similarity score: {result.similarity_score:.2%}")
        print(f"  Aligned: {result.aligned_s1}")
        print(f"           {result.aligned_s2}")
        print(f"  Operations: {result.operations}")
    
    # Example 2: LCS for diff-style comparison
    print(f"\n{'='*60}")
    print("  LCS-BASED TEXT COMPARISON")
    print(f"{'='*60}")
    
    text1 = "The quick brown fox jumps"
    text2 = "The slow brown cat jumps high"
    lcs = aligner.longest_common_subsequence(text1, text2)
    print(f"Text 1: '{text1}'")
    print(f"Text 2: '{text2}'")
    print(f"LCS: '{lcs}'")
    
    # Example 3: Fuzzy deduplication — realistic messy customer data
    print(f"\n{'='*60}")
    print("  FUZZY DEDUPLICATION ON MESSY CUSTOMER DATA")
    print(f"{'='*60}")
    
    messy_names = [
        "John Smith",
        "Jon Smith",        # Typo of above
        "Jane Doe",
        "John  Smith",       # Extra space, same person
        "Robert Johnson",
        "Jane Doee",          # Typo of "Jane Doe"
        "Robert Jonson",       # Typo of "Robert Johnson"
        "Maria Garcia",
    ]
    
    deduplicator = FuzzyDeduplicator(similarity_threshold=0.80)
    deduplicator.report(messy_names)
    
    print(f"\n{'='*60}")
    print("Every operation above — edit distance, LCS, and fuzzy")
    print("grouping — is built entirely from the DP techniques covered")
    print("in this chapter: tabulation, backtracking through a DP table,")
    print("and the subsequence/substring recurrence distinctions.")
    print(f"{'='*60}")
```

### Chapter Summary

- Recursion requires a base case and a recursive case; the call stack's depth determines space usage and recursion limits

- DP applies when a problem has BOTH optimal substructure (optimal solutions built from optimal subsolutions) AND overlapping subproblems (the same subproblem recurs, making caching worthwhile)

- Memoization (top-down, recursion + cache) and tabulation (bottom-up, iterative table-filling) both solve the same redundancy problem; memoization is often easier to derive, tabulation avoids recursion depth limits

- Knapsack, LCS, LIS, and Coin Change are the four canonical 1D/2D DP patterns — nearly every DP interview problem is a variation or combination of these

- The subsequence-vs-substring distinction changes the recurrence fundamentally: substrings reset to 0 on mismatch (contiguity required), subsequences take the max of skipping either sequence (no contiguity required)

- DP extends naturally to trees via post-order recursion, where each node's answer is computed by combining its already-solved children's answers

- The 5-step framework (define state → write recurrence → identify base cases → determine iteration order → implement and optimize space) provides a systematic, repeatable approach to ANY new DP problem, rather than requiring memorized solutions

- Edit distance and LCS directly power real production systems: spell-checkers, fuzzy deduplication, diff tools, and text-generation evaluation metrics

### Cheat Sheet

# Memoization template
from functools import lru_cache
@lru_cache(maxsize=None)
def solve(state):
    if base_case(state):
        return base_value
    return combine(solve(smaller_state1), solve(smaller_state2))

# Tabulation template
def solve(n):
    dp = [base_value] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = combine(dp[i-1], dp[i-2], ...)
    return dp[n]

# 0/1 Knapsack
dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w-weights[i-1]])  # if fits

# LCS (subsequence — allows skipping)
dp[i][j] = dp[i-1][j-1]+1 if match else max(dp[i-1][j], dp[i][j-1])

# Longest common SUBSTRING (contiguous — resets on mismatch)
dp[i][j] = dp[i-1][j-1]+1 if match else 0

# Edit distance
dp[i][j] = dp[i-1][j-1] if match else 1+min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])

# Coin change (min coins)
dp[a] = min(dp[a], dp[a-coin]+1)   for each coin

# Coin change (count ways) — coins OUTER loop, amounts INNER loop
for coin in coins:
    for a in range(coin, amount+1):
        dp[a] += dp[a-coin]

# LIS O(n²)
dp[i] = 1 + max(dp[j] for j<i if nums[j]<nums[i])

### Revision Notes

- DP requires BOTH optimal substructure AND overlapping subproblems — missing either means DP doesn't help

- Memoization = top-down + cache; Tabulation = bottom-up + table; same complexity, different style

- 0/1 Knapsack: items outer loop (prevents reuse); Unbounded Knapsack/Coin Change min-coins: can reference same row (allows reuse)

- Coin change COUNT ways: coins outer, amount inner (avoids counting permutations as distinct)

- Subsequence (LCS): max() on mismatch, allows skipping. Substring: 0 on mismatch, requires contiguity

- LIS O(n log n): tails array tracks smallest tail per length, always sorted, enables binary search

- Tree DP: post-order traversal, combine children's answers into parent's answer

- 5-step framework: state → recurrence → base cases → iteration order → implement + optimize space

- Always trace a SMALL example by hand to verify recurrence and loop order before trusting the general solution

- Space optimization: if dp[i] only depends on the last k values, keep only those k values instead of the full table

### Further Reading

- "Cracking the Coding Interview" — Dynamic Programming chapter

- NeetCode DP roadmap (free, structured, video explanations): https://neetcode.io/

- CLRS "Introduction to Algorithms" — Chapter 15: Dynamic Programming

- "Dynamic Programming for Coding Interviews" by Meenakshi & Kamal Rawat

- LeetCode Dynamic Programming tag: https://leetcode.com/tag/dynamic-programming/

### Assignment

Build a Complete DP-Based Text Similarity and Plagiarism Detection Toolkit:

- Extend the SequenceAligner class with a word-level (rather than character-level) edit distance and LCS, operating on tokenized text — useful for detecting paraphrased/restructured plagiarism rather than just character-level typos

- Implement a sliding-window approach that finds the longest common substring/subsequence between a candidate document and EACH document in a reference corpus, returning a ranked list of the most similar reference documents

- Implement space-optimized versions of both edit distance and LCS (reducing from O(m×n) to O(min(m,n)) space, since each row only depends on the previous row) and benchmark the memory savings on long documents

- Build a "plagiarism score" that combines multiple DP-based signals (LCS length ratio, edit distance similarity, longest common substring length) into a single interpretable 0-100 score, with documented reasoning for how the signals are weighted

- Test your complete toolkit on a small corpus of documents you create yourself (some original, some with light paraphrasing, some near-duplicates, some entirely unrelated), and verify the scoring correctly ranks them by similarity

- Write a short reflection connecting this assignment back to Part 9/10's NLP topics — specifically, how do modern embedding-based similarity methods (covered later in this handbook) compare to these classical DP-based string algorithms in terms of capturing SEMANTIC (not just lexical) similarity?

CHECKPOINT: Current Position: Part 5 → Chapter 33 Complete Next: Part 5 → Chapter 34: Sorting and Searching

Type "Continue" to proceed to Chapter 34, or specify another chapter/part to jump to.

