---
lesson_id: AIML-ENGINEER-CH03-L02
title: "Complexity Analysis"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 31
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-26-complexity-analysis"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Complexity Analysis

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why Data Structures and Algorithms matter for AI/ML engineers in 2026

- Read and write Big-O, Big-Theta, and Big-Omega notation confidently

- Analyze the time complexity of any algorithm by inspection

- Analyze space complexity including auxiliary space and recursion stack

- Understand amortized analysis for data structures like dynamic arrays

- Recognize common complexity classes and what they mean practically

- Avoid the most common complexity mistakes in ML and data engineering code

- Answer complexity questions confidently in technical interviews

### Introduction

A common misconception among aspiring ML engineers is that Data Structures and Algorithms are only relevant for software engineering roles at FAANG companies. This is wrong in 2026.

Every company that runs ML at scale cares deeply about algorithmic efficiency. When your data preprocessing loop runs on ten million records, the difference between O(n) and O(n²) is the difference between a two-minute pipeline and a three-day job. When your RAG system retrieves from a vector database, understanding approximate nearest neighbor algorithms requires knowing why O(log n) retrieval beats O(n) brute force. When you write a tokenizer, a feature extractor, or a batch sampler, complexity analysis determines whether it scales.

Beyond the practical side, every serious ML engineering interview — at Google, Meta, Anthropic, OpenAI, Databricks, and most well-funded startups — includes a coding round that requires DSA knowledge. This part of the handbook prepares you for both realities: writing efficient ML code and passing technical interviews.

### Why DSA for AI/ML Engineers

Before diving into notation, here is how complexity appears directly in ML work:

Brute-force nearest neighbor search:   O(n × d)  per query
                                        n = dataset size, d = dimensions
                                        At n=1M, d=768: 768M operations per query
                                        That is why FAISS uses HNSW (O(log n))

Gradient descent over n parameters:    O(n) per step
                                        At n=175B (GPT-3): must use approximations

Attention mechanism (vanilla):          O(n²) in sequence length
                                        At n=128,000 tokens: 16 billion operations
                                        That is why FlashAttention and sparse attention exist

Sorting a feature matrix (n rows):      O(n log n)
                                        Decision tree splits scan every feature value

Hash map lookup (Python dict):          O(1) average
                                        Why vocabulary lookups in tokenizers are instant

Dynamic programming (sequence models):  O(n²) or O(n × m)
                                        Why edit distance and sequence alignment are feasible

Understanding complexity is not academic. It is the lens through which you understand why ML systems are built the way they are.

### Asymptotic Notation

Asymptotic notation describes how the runtime or memory usage of an algorithm grows as the input size grows toward infinity. It intentionally ignores constants and lower-order terms because those details become irrelevant at large scale.

### Big-O Notation — Upper Bound

Big-O describes the worst-case growth rate. When we say an algorithm is O(f(n)), we mean the runtime grows no faster than f(n) for large enough n.

Formally: T(n) = O(f(n)) if there exist constants c > 0 and n₀ such that T(n) ≤ c × f(n) for all n ≥ n₀.

In practice: drop constants, keep the dominant term.

```py
# O(1) — Constant time
# Runtime does not depend on input size
def get_first_element(data):
    return data[0]   # Always one operation, regardless of list size

def hash_lookup(vocab_dict, word):
    return vocab_dict.get(word, -1)  # Hash table lookup

# O(log n) — Logarithmic time
# Input is halved at each step
def binary_search(sorted_list, target):
    left, right = 0, len(sorted_list) - 1
    while left <= right:
        mid = (left + right) // 2
        if sorted_list[mid] == target:
            return mid
        elif sorted_list[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# O(n) — Linear time
# Each element processed once
def compute_mean(values):
    return sum(values) / len(values)

def find_max_loss(losses):
    max_loss = float('-inf')
    for loss in losses:           # n iterations
        if loss > max_loss:
            max_loss = loss
    return max_loss

# O(n log n) — Linearithmic time
# Divide and conquer on n elements
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])   # log n recursive levels
    right = merge_sort(arr[mid:])
    return merge(left, right)       # O(n) merge per level

# O(n²) — Quadratic time
# Nested iteration over n elements
def compute_pairwise_similarity(embeddings):
    n = len(embeddings)
    similarity_matrix = [[0.0] * n for _ in range(n)]
    for i in range(n):            # n iterations
        for j in range(n):        # n iterations each
            similarity_matrix[i][j] = dot_product(embeddings[i], embeddings[j])
    return similarity_matrix
    # At n=10,000 embeddings: 100 million dot products
    # At n=100,000: 10 billion — completely infeasible

# O(2ⁿ) — Exponential time
# Each step doubles the work
def all_subsets(elements):
    if not elements:
        return [[]]
    first = elements[0]
    rest_subsets = all_subsets(elements[1:])
    return rest_subsets + [[first] + s for s in rest_subsets]
    # n=20: 1 million subsets. n=30: 1 billion. n=40: 1 trillion.

# O(n!) — Factorial time
# Generates all permutations
def all_permutations(elements):
    if len(elements) <= 1:
        return [elements]
    perms = []
    for i, elem in enumerate(elements):
        rest = elements[:i] + elements[i+1:]
        for p in all_permutations(rest):
            perms.append([elem] + p)
    return perms
    # n=10: 3.6 million. n=15: 1.3 trillion.
```

### Big-Omega Notation — Lower Bound

Big-Omega (Ω) describes the best-case growth rate. T(n) = Ω(f(n)) means the algorithm takes at least f(n) time.

Binary search:  Ω(1)     — best case: target is at the midpoint first try
Linear search:  Ω(1)     — best case: target is the first element
Sorting:        Ω(n log n) — proven lower bound for comparison-based sorting

In interviews, Big-Omega comes up when asked about lower bounds — for example, "why can't we sort faster than O(n log n)?" Any comparison-based sort must make at least n log n comparisons to distinguish between n! possible orderings.

### Big-Theta Notation — Tight Bound

Big-Theta (Θ) means the algorithm is both O(f(n)) and Ω(f(n)) — the tight, exact growth rate.

Merge sort:       Θ(n log n) — always exactly n log n regardless of input
Linear search:    Θ(n)       — always proportional to n in the worst case
Binary search:    O(log n), Ω(1) — NOT Theta(log n) because best case differs

In most interview conversations, "O" is used loosely to mean Theta. When someone says "merge sort is O(n log n)" they typically mean it is also Ω(n log n) — i.e., it is Θ(n log n).

### Time Complexity Analysis

### How to Derive Complexity by Inspection

Follow these rules in order:

Rule 1: Simple statements are O(1)

x = 5               # O(1)
y = x + 1           # O(1)
z = arr[i]          # O(1) — array index access
d = my_dict["key"]  # O(1) average — hash lookup

Rule 2: Sequential blocks add

# O(1) + O(1) + O(n) = O(n)
x = 0               # O(1)
y = x + 1           # O(1)
for item in data:   # O(n)
    process(item)

Rule 3: Nested loops multiply

for i in range(n):          # O(n)
    for j in range(n):      # × O(n)
        do_something()      # = O(n²)

for i in range(n):          # O(n)
    for j in range(m):      # × O(m)
        do_something()      # = O(n × m)

for i in range(n):          # O(n)
    for j in range(i, n):   # × O(n/2) on average = O(n)
        do_something()      # = O(n²) — the 1/2 constant is dropped

Rule 4: Drop constants and lower-order terms

# Runtime = 3n² + 7n + 42
# Big-O = O(n²)
# The 3, 7n, and 42 disappear at large n

# Runtime = 5n log n + 2n
# Big-O = O(n log n)

Rule 5: Recursive algorithms — use the recurrence relation

```py
def merge_sort(arr):             # T(n)
    if len(arr) <= 1:
        return arr               # O(1) base case
    mid = len(arr) // 2
    left = merge_sort(arr[:mid]) # T(n/2) — left half
    right = merge_sort(arr[mid:])# T(n/2) — right half
    return merge(left, right)    # O(n)   — merge step

# Recurrence: T(n) = 2T(n/2) + O(n)
# By Master Theorem: O(n log n)
```

### Common Complexity Analysis Examples

```py
# Example 1: What is the complexity of this?
def find_duplicate(nums):
    seen = set()              # O(1) space allocated
    for num in nums:          # O(n) iterations
        if num in seen:       # O(1) set lookup
            return num
        seen.add(num)         # O(1) set insert
    return -1
# Time: O(n) — linear scan with O(1) operations per step
# Space: O(n) — worst case, all elements added to set before duplicate found

# Example 2: Tricky nested loop that is NOT O(n²)
def count_digits(n):
    count = 0
    while n > 0:        # Runs log₁₀(n) times
        count += 1
        n //= 10
    return count
# Time: O(log n) — divides by 10 each iteration

# Example 3: Common ML preprocessing pattern
def normalize_dataset(dataset):
    # Step 1: compute mean — O(n)
    mean = sum(dataset) / len(dataset)

    # Step 2: compute std — O(n)
    variance = sum((x - mean) ** 2 for x in dataset) / len(dataset)
    std = variance ** 0.5

    # Step 3: normalize — O(n)
    return [(x - mean) / std for x in dataset]

# Total: O(n) + O(n) + O(n) = O(3n) = O(n)
# Three passes over data, but still linear

# Example 4: Vocabulary building for NLP
def build_vocabulary(documents):
    vocab = {}              # dict
    for doc in documents:           # O(D) — D documents
        for word in doc.split():    # O(W) — W words per doc
            if word not in vocab:   # O(1) hash lookup
                vocab[word] = len(vocab)  # O(1)
    return vocab
# Time: O(D × W) = O(total words across all documents) = O(N) where N = total tokens
# Space: O(V) where V = vocabulary size
```

### The Master Theorem

For recurrences of the form T(n) = a × T(n/b) + O(nᶜ):

a = number of recursive subproblems
b = factor by which input is divided
c = exponent of the work done outside recursion

Case 1: log_b(a) > c  →  T(n) = O(n^log_b(a))
Case 2: log_b(a) = c  →  T(n) = O(n^c × log n)
Case 3: log_b(a) < c  →  T(n) = O(n^c)
 # Applied examples:
# Merge sort: T(n) = 2T(n/2) + O(n)
#   a=2, b=2, c=1, log_2(2)=1 = c → Case 2 → O(n log n) ✓

# Binary search: T(n) = T(n/2) + O(1)
#   a=1, b=2, c=0, log_2(1)=0 = c → Case 2 → O(log n) ✓

# Naive matrix multiply: T(n) = 8T(n/2) + O(n²)
#   a=8, b=2, c=2, log_2(8)=3 > c → Case 1 → O(n³) ✓

# Karatsuba multiply: T(n) = 3T(n/2) + O(n)
#   a=3, b=2, c=1, log_2(3)≈1.58 > c → Case 1 → O(n^1.58) 
#   (Better than O(n²) naive!)

### Space Complexity Analysis

Space complexity measures the total memory an algorithm uses as a function of input size. It includes both the input itself and any auxiliary (extra) memory created during execution.

### Types of Space

# Input space: the memory used by the input itself
# (usually not counted in auxiliary space analysis)

# Auxiliary space: extra memory allocated during the algorithm

def reverse_list(arr):
    result = arr[::-1]    # Creates a new list of size n
    return result
# Auxiliary space: O(n) — new list of same size as input

def reverse_in_place(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1
    return arr
# Auxiliary space: O(1) — only two pointers, no extra data structures

def sort_scores(scores):
    return sorted(scores)   # sorted() creates a new list
# Auxiliary space: O(n) — new sorted list

# In-place sort
scores.sort()               # Sorts in place
# Auxiliary space: O(log n) — Python's TimSort uses O(log n) stack space

### Recursion Stack Space

Every recursive call adds a frame to the call stack. This counts as space complexity.

```py
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
# Space: O(n) — n frames on the call stack before unwinding

def binary_search_recursive(arr, target, left, right):
    if left > right:
        return -1
    mid = (left + right) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)
# Space: O(log n) — log n frames on the stack (input halves each time)

def fibonacci_naive(n):
    if n <= 1:
        return n
    return fibonacci_naive(n-1) + fibonacci_naive(n-2)
# Time: O(2ⁿ) — exponential (each call spawns two more)
# Space: O(n)  — maximum depth of the recursion tree is n

def fibonacci_memoized(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci_memoized(n-1, memo) + fibonacci_memoized(n-2, memo)
    return memo[n]
# Time: O(n)  — each subproblem computed once
# Space: O(n) — memo dict + recursion stack
```

### Space Complexity in ML Contexts

# Storing a feature matrix
# n samples × d features
# Space: O(n × d)
# At n=1M, d=768: 768M floats × 4 bytes = 3GB — must use batching or sparse storage

# Attention matrix (vanilla Transformer)
# n × n matrix where n = sequence length
# Space: O(n²)
# At n=4096 tokens: 16M entries — FlashAttention solves this by not materializing it

# Vocabulary embedding table
# V × d matrix where V = vocabulary size, d = embedding dim
# Space: O(V × d)
# At V=50,000, d=768: 38.4M parameters — fine for memory

# KD-tree for nearest neighbor search
# Space: O(n) — stores n points in the tree
# But query time improves from O(n) brute force to O(log n) average

### Amortized Analysis

Amortized analysis looks at the average cost per operation over a sequence of operations, not just the worst single-case cost. This is crucial for understanding Python's list.append() and similar operations.

### Dynamic Array (Python List) Resizing

```py
# Python's list starts with some capacity
# When full, it allocates a new array of roughly 2× the size
# and copies all elements over

# Individual append worst case: O(n) — when resizing happens
# But resizing is rare! Most appends are O(1)

# Amortized analysis:
# Suppose we do n appends starting from empty
# Resizing happens at sizes: 1, 2, 4, 8, 16, ..., n
# Total copy operations: 1 + 2 + 4 + ... + n = 2n
# Cost spread over n appends: 2n / n = 2 = O(1) amortized

# This is why list.append() is said to be O(1) amortized

import sys

lst = []
prev_size = sys.getsizeof(lst)

for i in range(20):
    lst.append(i)
    current_size = sys.getsizeof(lst)
    if current_size != prev_size:
        print(f"After appending {i+1} elements: size jumped to {current_size} bytes")
        prev_size = current_size

# Output shows size jumps at irregular intervals — these are the resize events
```

### Common Amortized Complexities

Python list append:        O(1) amortized, O(n) worst case
Python list pop (from end): O(1) amortized
Python dict get/set:        O(1) amortized, O(n) worst case (hash collision)
Python set add/lookup:      O(1) amortized
Counter.update():           O(n) — n elements to count

### Complexity Classes Reference

O(1)        Constant    Hash lookup, array index, dict access
O(log n)    Logarithmic Binary search, balanced BST, HNSW ANN query
O(n)        Linear      Single pass, linear scan, mean computation
O(n log n)  Linearithmic Sorting (merge sort, heap sort), FFT
O(n²)       Quadratic   Brute-force nearest neighbor, bubble sort
O(n³)       Cubic       Naive matrix multiplication, Floyd-Warshall
O(2ⁿ)       Exponential All subsets, naive TSP
O(n!)       Factorial   All permutations, brute-force TSP

Here is how they compare at scale:The chart makes the point vividly: at n=50, O(n²) has already performed 2,500 operations while O(n log n), O(n), O(log n), and O(1) are all barely above zero in comparison. At n=1,000,000, O(n²) means 10¹² operations — completely infeasible — while O(n log n) means about 20 million — totally manageable.

### Complexity of Python Built-ins

Knowing these cold will help you write efficient code instinctively and answer interview questions about your implementation choices.

```py
# LIST operations
arr = [1, 2, 3, 4, 5]

arr[i]              # O(1)   — index access
arr.append(x)       # O(1)   — amortized
arr.pop()           # O(1)   — amortized (from end)
arr.pop(0)          # O(n)   — from front, shifts all elements
arr.insert(i, x)    # O(n)   — shifts elements after index i
x in arr            # O(n)   — linear scan
arr.sort()          # O(n log n) — TimSort
sorted(arr)         # O(n log n) — returns new list
len(arr)            # O(1)   — stored as attribute
arr.reverse()       # O(n)
arr + arr2          # O(n + m) — creates new list
arr[i:j]            # O(j-i) — creates new slice

# DICT operations
d = {"key": "value"}

d["key"]            # O(1)   — average (hash lookup)
d["key"] = val      # O(1)   — average
"key" in d          # O(1)   — average (NOT O(n) like list)
del d["key"]        # O(1)   — average
d.keys()            # O(1)   — returns a view, not a copy
d.values()          # O(1)   — returns a view
d.items()           # O(1)   — returns a view
len(d)              # O(1)

# SET operations
s = {1, 2, 3}

x in s              # O(1)   — average (THIS is why sets beat lists for membership)
s.add(x)            # O(1)   — average
s.remove(x)         # O(1)   — average
s1 | s2             # O(len(s1) + len(s2)) — union
s1 & s2             # O(min(len(s1), len(s2))) — intersection
s1 - s2             # O(len(s1)) — difference

# STRING operations
s = "hello"

s[i]                # O(1)
len(s)              # O(1)
s + t               # O(len(s) + len(t)) — creates new string
s in t              # O(len(s) * len(t)) — substring search (naive)
" ".join(lst)       # O(n)   — efficient concatenation pattern
s.split()           # O(n)
s.replace(a, b)     # O(n)
```

### Practical Impact Example

```py
# SLOW: O(n²) — using list for membership checks in a loop
def find_common_tokens_slow(doc_tokens, vocab_list):
    # vocab_list is a list — 'in' operator is O(n)
    common = []
    for token in doc_tokens:          # O(T) — T = tokens in doc
        if token in vocab_list:       # O(V) — V = vocab size
            common.append(token)
    return common
# Total: O(T × V)
# At T=1000, V=50000: 50 million operations per document

# FAST: O(n) — convert vocab to a set first
def find_common_tokens_fast(doc_tokens, vocab_set):
    # vocab_set is a set — 'in' operator is O(1) average
    return [token for token in doc_tokens if token in vocab_set]
# Total: O(T) — linear in document length
# At T=1000, V=50000: 1000 operations per document — 50,000× faster

# In real NLP pipelines this difference is the difference between
# processing 1 document per second and 50,000 per second
vocab_list = ["the", "cat", "sat"] * 10000  # 30,000 items
vocab_set = set(vocab_list)

import time

doc = "the quick brown fox sat on the mat".split()

start = time.time()
for _ in range(10000):
    find_common_tokens_slow(doc, vocab_list)
print(f"List version: {time.time() - start:.3f}s")

start = time.time()
for _ in range(10000):
    find_common_tokens_fast(doc, vocab_set)
print(f"Set version:  {time.time() - start:.3f}s")
# Set version is orders of magnitude faster
```

### Complexity in ML Algorithms

Understanding the complexity of ML algorithms helps you make informed architecture decisions.

Algorithm                   Train           Predict         Space
-----------------------------------------------------------------
Linear Regression           O(n × d)        O(d)            O(d)
Logistic Regression         O(n × d × i)    O(d)            O(d)
KNN (brute force)           O(1)            O(n × d)        O(n × d)
KNN (KD-tree)               O(n log n)      O(log n × d)    O(n × d)
Naive Bayes                 O(n × d)        O(d)            O(d × c)
Decision Tree               O(n × d × log n) O(depth)       O(n)
Random Forest (k trees)     O(k × n × d × log n) O(k × depth) O(k × n)
SVM (kernel)                O(n² to n³)     O(n_sv × d)     O(n_sv × d)
K-Means (k clusters, i iter) O(n × k × d × i) O(k × d)    O(n + k × d)
PCA                         O(n × d²)       O(d × components) O(d²)
Neural Net forward pass     O(layers × batch × weights)     O(weights)
Transformer attention       O(n² × d)       O(n² × d)       O(n²)

n = samples, d = features/dimensions, i = iterations, c = classes
n_sv = number of support vectors

### Common Mistakes

### Hidden O(n) Inside a Loop

# WRONG: concatenating to a string inside a loop
# Each += creates a new string — O(n) per step → O(n²) total
def build_prompt(tokens):
    result = ""
    for token in tokens:        # n iterations
        result += token + " "   # O(current length) each time
    return result
# Total: O(n²)

# CORRECT: build a list, join at the end — O(n) total
def build_prompt_fast(tokens):
    parts = []
    for token in tokens:
        parts.append(token)     # O(1) amortized each time
    return " ".join(parts)      # O(n) once at end
# Total: O(n)

### Using List When Set is Needed

# WRONG: O(n) lookup inside a loop → O(n²) overall
seen = []
for item in data:
    if item not in seen:    # O(n) scan of seen list
        seen.append(item)

# CORRECT: O(1) lookup inside a loop → O(n) overall
seen = set()
for item in data:
    if item not in seen:    # O(1) hash lookup
        seen.add(item)

### Not Accounting for Python Slice Costs

# WRONG: recursive function that passes slices
def sum_recursive(arr):
    if not arr:
        return 0
    return arr[0] + sum_recursive(arr[1:])  # arr[1:] creates new list — O(n)
# Total: O(n) calls × O(n) slice = O(n²)

# CORRECT: pass index instead of slicing
def sum_recursive_fast(arr, i=0):
    if i == len(arr):
        return 0
    return arr[i] + sum_recursive_fast(arr, i + 1)  # O(1) — no slice
# Total: O(n) — just the n recursive calls

### Interview Questions

### Beginner Level

What is the difference between O(n) and O(n²) in practical terms?

At n=1,000, O(n) means roughly 1,000 operations and O(n²) means 1,000,000. At n=1,000,000, O(n) means a million operations (feasible in milliseconds) and O(n²) means a trillion (would take years). The difference is qualitative at scale — an O(n²) algorithm that works fine on a 1,000-row dataset will completely fail on a 1,000,000-row dataset without architectural changes.

Why do we drop constants in Big-O notation?

Big-O describes how growth rate scales asymptotically — as n approaches infinity. A constant factor like 3 or 100 becomes irrelevant because hardware improvements, compiler optimizations, and implementation choices can change constants by large factors. What matters is the shape of the growth curve. An O(n) algorithm with a large constant will always eventually beat an O(n²) algorithm with a small constant at large enough n.

What is the time complexity of Python dict lookup and why?

Python dictionaries are implemented as hash tables. A hash table computes a hash of the key, maps it to a bucket index, and retrieves the value — all in O(1) average time. Worst case is O(n) when all keys hash to the same bucket (hash collision), but this is engineered to be extremely rare in Python's implementation.

### Intermediate Level

What is amortized analysis and how does it apply to Python list append?

Amortized analysis averages the cost of an operation over a long sequence of operations rather than taking the worst case in isolation. Python list append is O(1) amortized because although occasional resize operations cost O(n), they happen so infrequently (doubling capacity means resizes at 1, 2, 4, 8, ... elements) that the total work across n appends is O(2n) = O(n), or O(1) per append on average.

Given a function with three nested loops each running n/3 times, what is the complexity?

O(n³/27) which simplifies to O(n³). The constant 1/27 is dropped in Big-O notation. All that matters is the cubic relationship between input size and runtime.

What is the space complexity of a recursive DFS on a graph with n nodes and e edges?

The space complexity is O(n) for the recursion call stack in the worst case (a path graph where DFS goes n levels deep) plus O(n) for the visited set, giving O(n) overall. The graph itself takes O(n + e) to store but that is input space, not auxiliary space.

### Advanced Level

Why is the attention mechanism in transformers O(n²) and what approaches exist to reduce it?

For a sequence of n tokens, vanilla attention computes a similarity score between every pair of tokens, producing an n × n attention matrix. This requires O(n²) time and O(n²) space. Approaches to reduce this include sparse attention (only attend to nearby tokens and a few global tokens — O(n√n)), linear attention (approximate the softmax to avoid materializing the full matrix — O(n)), FlashAttention (compute attention in memory-efficient tiles to stay in fast SRAM — same O(n²) time but far less memory bandwidth), and Sliding Window Attention used in models like Longformer.

Explain why merge sort is preferred over quicksort in Python's sort implementation

Python uses TimSort, a hybrid of merge sort and insertion sort. Merge sort guarantees O(n log n) in all cases — worst, average, and best. Quicksort has O(n log n) average but O(n²) worst case (when the pivot is always the smallest or largest element). For a general-purpose sort in a language where the input distribution is unknown, the guaranteed worst-case bound of merge sort-based approaches is more important than quicksort's smaller constant in the average case. TimSort also exploits existing sorted runs in real data for additional practical speedup.

### Practical Exercises

Exercise 1: Analyze the time and space complexity of this function:

```py
def process(matrix):
    n = len(matrix)
    result = []
    for i in range(n):
        row_sum = sum(matrix[i])
        if row_sum > 0:
            result.append(sorted(matrix[i]))
    return result
```

Exercise 2: You need to find all duplicate elements in a list of n integers. Write two solutions — one O(n²) and one O(n) — and explain the complexity of each.

Exercise 3: A tokenizer needs to check whether each of T words in a document exists in a vocabulary V. What is the complexity difference between storing V as a list vs a set? At what scale does this difference become significant?

Exercise 4: Analyze the time complexity of building a term-document frequency matrix for a corpus of D documents, each with an average of W words, with a total vocabulary size of V.

Exercise 5: Given the recurrence T(n) = 4T(n/2) + O(n²), solve for the closed-form complexity using the Master Theorem.

### Mini Project: Complexity Profiler

Build a tool that empirically measures and plots the complexity of any function by timing it at multiple input sizes.

```py
# complexity_profiler.py
# Empirically measure and classify the complexity of any function

import time
import math
import random

def time_function(func, input_generator, sizes, repeats=3):
    """
    Times a function at multiple input sizes.
    Returns list of (size, avg_time_ms) pairs.
    """
    results = []
    for n in sizes:
        times = []
        for _ in range(repeats):
            data = input_generator(n)
            start = time.perf_counter()
            func(data)
            elapsed = time.perf_counter() - start
            times.append(elapsed * 1000)  # Convert to ms
        avg_time = sum(times) / len(times)
        results.append((n, avg_time))
        print(f"  n={n:8,d}: {avg_time:10.4f} ms")
    return results

def classify_complexity(results):
    """
    Attempts to classify complexity by fitting growth patterns.
    Compares ratios when input doubles.
    """
    if len(results) < 4:
        return "Need more data points"

    ratios = []
    for i in range(1, len(results)):
        n_prev, t_prev = results[i-1]
        n_curr, t_curr = results[i]
        if t_prev > 0 and n_prev > 0:
            input_ratio = n_curr / n_prev
            time_ratio = t_curr / t_prev
            ratios.append((input_ratio, time_ratio))

    # When input doubles, what does time do?
    # O(1):       time_ratio ≈ 1
    # O(log n):   time_ratio ≈ 1 + small constant
    # O(n):       time_ratio ≈ 2
    # O(n log n): time_ratio ≈ 2 (slightly above)
    # O(n²):      time_ratio ≈ 4
    # O(n³):      time_ratio ≈ 8

    # Look at ratios when input roughly doubles
    doubling_ratios = [tr for ir, tr in ratios if 1.8 <= ir <= 2.2]

    if not doubling_ratios:
        return "Cannot determine — need input to double between measurements"

    avg_ratio = sum(doubling_ratios) / len(doubling_ratios)

    if avg_ratio < 1.2:
        return "O(1) — Constant"
    elif avg_ratio < 1.5:
        return "O(log n) — Logarithmic"
    elif avg_ratio < 2.5:
        return "O(n) or O(n log n) — Linear or Linearithmic"
    elif avg_ratio < 5.0:
        return "O(n²) — Quadratic"
    elif avg_ratio < 10.0:
        return "O(n³) — Cubic"
    else:
        return "O(2ⁿ) or worse — Exponential"

def print_growth_table(results):
    """Prints a formatted growth analysis table"""
    print(f"\n{'n':>10} {'Time (ms)':>12} {'Ratio vs n/2':>16} {'Expected O(n)':>14} {'Expected O(n²)':>16}")
    print("-" * 72)
    for i, (n, t) in enumerate(results):
        if i == 0:
            print(f"{n:>10,} {t:>12.4f} {'—':>16} {'—':>14} {'—':>16}")
        else:
            prev_n, prev_t = results[i-1]
            actual_ratio = t / prev_t if prev_t > 0 else 0
            input_ratio = n / prev_n
            expected_linear = input_ratio
            expected_quadratic = input_ratio ** 2
            print(f"{n:>10,} {t:>12.4f} {actual_ratio:>16.2f} "
                  f"{expected_linear:>14.2f} {expected_quadratic:>16.2f}")

# ----------------------------------------------------------------
# Test algorithms with known complexities
# ----------------------------------------------------------------

# Algorithm 1: O(n) — linear sum
def linear_sum(arr):
    return sum(arr)

# Algorithm 2: O(n²) — pairwise comparison (naive duplicate check)
def quadratic_duplicates(arr):
    duplicates = []
    for i in range(len(arr)):
        for j in range(i+1, len(arr)):
            if arr[i] == arr[j]:
                duplicates.append(arr[i])
    return duplicates

# Algorithm 3: O(n log n) — sorting
def nlogn_sort(arr):
    return sorted(arr)

# Algorithm 4: O(n) — set-based duplicate check
def linear_duplicates(arr):
    seen = set()
    duplicates = set()
    for x in arr:
        if x in seen:
            duplicates.add(x)
        seen.add(x)
    return list(duplicates)

def random_array(n):
    return [random.randint(0, n) for _ in range(n)]

sizes = [100, 200, 400, 800, 1600, 3200, 6400]

print("=" * 60)
print("COMPLEXITY PROFILER")
print("=" * 60)

algorithms = [
    ("O(n) — linear sum",           linear_sum),
    ("O(n log n) — sort",           nlogn_sort),
    ("O(n) — set duplicate check",  linear_duplicates),
    ("O(n²) — naive duplicate",     quadratic_duplicates),
]

for name, func in algorithms:
    print(f"\n{'─'*60}")
    print(f"Testing: {name}")
    print(f"{'─'*60}")
    results = time_function(func, random_array, sizes)
    print_growth_table(results)
    classification = classify_complexity(results)
    print(f"\nClassified as: {classification}")

print("\n" + "=" * 60)
print("INTERPRETATION GUIDE")
print("=" * 60)
print("When input doubles, time multiplies by:")
print("  ~1.0 → O(1)       constant")
print("  ~1.1 → O(log n)   logarithmic")
print("  ~2.0 → O(n)       linear")
print("  ~2.1 → O(n log n) linearithmic")
print("  ~4.0 → O(n²)      quadratic")
print("  ~8.0 → O(n³)      cubic")
```

### Chapter Summary

- Big-O is an upper bound on growth rate — drop constants and lower-order terms, keep the dominant term

- Big-Omega is a lower bound; Big-Theta is a tight bound. In practice, O is used loosely to mean Theta in most interview conversations

- Sequential blocks add; nested loops multiply; recursion requires solving the recurrence relation

- Amortized analysis averages cost over a sequence of operations — Python list append is O(1) amortized despite occasional O(n) resize

- Space complexity includes both input storage and auxiliary memory — recursive functions add O(depth) stack frames

- The Master Theorem solves divide-and-conquer recurrences of the form T(n) = aT(n/b) + O(nᶜ)

- Python built-in complexities to memorize: list membership is O(n), set/dict membership is O(1), list append is O(1) amortized, list insert at front is O(n)

- Common ML complexity traps: O(n²) attention, O(n²) brute-force nearest neighbor, O(n²) string concatenation in loops

- Switching from list to set for membership checks is one of the highest-leverage optimizations in data pipeline code

### Cheat Sheet

# Complexity hierarchy (slowest to fastest)
# O(n!) > O(2ⁿ) > O(n³) > O(n²) > O(n log n) > O(n) > O(log n) > O(1)

# Analysis rules
# Sequential:  O(a) + O(b) = O(max(a, b))
# Nested:      O(a) × O(b) = O(a × b)
# Drop constants: O(3n) = O(n)
# Drop lower terms: O(n² + n) = O(n²)

# Master theorem: T(n) = aT(n/b) + O(n^c)
# log_b(a) > c → O(n^log_b(a))
# log_b(a) = c → O(n^c log n)
# log_b(a) < c → O(n^c)

# Python built-in complexities
# list[i]         O(1)
# list.append()   O(1) amortized
# x in list       O(n)
# x in set/dict   O(1) average
# sorted(arr)     O(n log n)
# dict[key]       O(1) average

# Space complexity
# No extra data structures → O(1) auxiliary
# Creating new list of size n → O(n) auxiliary
# Recursion depth d → O(d) stack space

# Amortized
# list.append → O(1) amortized (O(n) worst case on resize)
# dict set/get → O(1) amortized (O(n) worst case on rehash)

### Revision Notes

- O = upper bound, Ω = lower bound, Θ = tight bound. Interviews use O loosely for Θ

- Drop all constants and all but the dominant term when writing Big-O

- n represents the input size — be precise about what n means for each function

- Nested loops multiply their complexities only if both run n times — check carefully

- Recursive algorithms need recurrence relations, not just loop counting

- Python slices (arr[i:j]) cost O(j-i) — do not slice inside loops

- String concatenation in loops is O(n²) — always use "".join(parts)

- Set and dict membership checks are O(1) average — use them instead of list scans

- List pop(0) and insert(0, x) are O(n) — use collections.deque for queue operations

- The call stack counts as space — O(n) recursion = O(n) stack space

### Further Reading

- Introduction to Algorithms (CLRS) — Chapters 2 and 3: the definitive reference for complexity analysis

- Algorithm Design Manual (Skiena) — Chapter 2: excellent intuition-building companion

- Python Time Complexity Wiki: https://wiki.python.org/moin/TimeComplexity

- Big-O Cheat Sheet: https://www.bigocheatsheet.com

- MIT 6.006 Introduction to Algorithms (free on YouTube): recitation videos on complexity analysis

### Assignment

Task: You are building a data preprocessing pipeline for a large-scale NLP training run. Analyze and optimize the following pipeline:

```py
def preprocess_corpus(documents, stopwords, vocabulary):
    """
    documents:  list of D strings
    stopwords:  list of S stop words
    vocabulary: list of V valid vocabulary words
    Each document averages W words.
    """
    results = []
    for doc in documents:                    # D iterations
        words = doc.lower().split()          # O(W)
        filtered = []
        for word in words:                   # W iterations
            if word not in stopwords:        # O(S)
                if word in vocabulary:       # O(V)
                    filtered.append(word)    # O(1) amortized
        result_str = ""
        for word in filtered:               # O(W) iterations
            result_str += word + " "        # O(current length)
        results.append(result_str)
    return results
```

- Identify every performance problem and state its complexity contribution

- Calculate the total complexity of the original function in terms of D, W, S, and V

- Rewrite the function to be as efficient as possible

- State the complexity of your optimized version

- At D=100,000 documents, W=200 words, S=300 stopwords, V=50,000 vocab words: estimate how many times faster your optimized version is than the original

Checkpoint

Current position: Part 5 → Chapter 27 Complete

Next: Part 5 → Chapter 28: Arrays and Strings

Type Continue to proceed to Chapter 28.

## Part 5: Data Structures & Algorithms

