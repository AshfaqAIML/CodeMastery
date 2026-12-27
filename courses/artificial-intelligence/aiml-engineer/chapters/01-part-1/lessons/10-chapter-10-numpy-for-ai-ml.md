---
lesson_id: AIML-ENGINEER-CH01-L10
title: "NumPy for AI/ML"
chapter_id: AIML-ENGINEER-CH01
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 36
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-10-numpy-for-ai-ml"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# NumPy for AI/ML

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why NumPy arrays outperform Python lists for numerical computing

- Create, index, slice, and reshape arrays confidently

- Apply broadcasting rules to write vectorized, loop-free code

- Perform linear algebra operations fundamental to ML algorithms

- Use NumPy's statistical functions for data analysis

- Write performant NumPy code following vectorization best practices

- Apply NumPy directly to ML preprocessing tasks

### Introduction

NumPy is the foundation of the entire Python AI/ML ecosystem. PyTorch tensors, TensorFlow tensors, Pandas DataFrames, and Scikit-learn — all either wrap NumPy arrays or mirror its API design. Every gradient computation, every matrix multiplication, every batch of training data ultimately touches NumPy-style array operations.

The single most important shift this chapter will give you is moving from loop-based thinking to vectorized thinking. A beginner writes a for loop to add two lists element-wise. An ML engineer writes a + b and lets NumPy's compiled C code handle the loop, executing 50-100x faster.

### Arrays vs Python Lists

```py
import numpy as np
import sys
import time

# Why NumPy arrays instead of lists?

# 1. Memory efficiency — fixed type, contiguous memory block
python_list = list(range(1000))
numpy_array = np.arange(1000)

print(f"List memory:  {sys.getsizeof(python_list) + sum(sys.getsizeof(i) for i in python_list[:10])*100} bytes (approx)")
print(f"Array memory: {numpy_array.nbytes} bytes")

# 2. Speed — vectorized C operations vs Python loop overhead
size = 1_000_000
list_a = list(range(size))
list_b = list(range(size))
array_a = np.arange(size)
array_b = np.arange(size)

start = time.perf_counter()
list_result = [a + b for a, b in zip(list_a, list_b)]
list_time = time.perf_counter() - start

start = time.perf_counter()
array_result = array_a + array_b
array_time = time.perf_counter() - start

print(f"\nList comprehension: {list_time:.4f}s")
print(f"NumPy vectorized:   {array_time:.4f}s")
print(f"Speedup: {list_time/array_time:.0f}x faster")
```

### Why NumPy Is Faster

Python List                    NumPy Array
─────────────────              ─────────────────
[obj_ref, obj_ref, ...]        [4][8][2][9][1]...
   ↓        ↓                  Contiguous memory block
  int      int                 Fixed dtype (e.g., int64)
 object   object                
                                
- Each element is a full       - Elements stored directly
  Python object (28+ bytes        as raw bytes (8 bytes
  overhead per int!)              for int64)
- Pointer indirection          - No pointer indirection
- Type checking each op        - Type known once, checked
- Pure Python loop overhead       at array creation
                                - Operations run in compiled
                                  C/Fortran loops (SIMD)

### Creating Arrays

```py
import numpy as np

# From Python lists
a = np.array([1, 2, 3, 4, 5])
b = np.array([1.0, 2.0, 3.0])              # float64 dtype
c = np.array([[1, 2, 3], [4, 5, 6]])       # 2D array (matrix)
d = np.array([1, 2, 3], dtype=np.float32)  # Explicit dtype

print(a.dtype)    # int64 (platform dependent)
print(b.dtype)    # float64
print(c.shape)    # (2, 3) — 2 rows, 3 columns
print(c.ndim)     # 2 — number of dimensions

# Common array creation functions
zeros = np.zeros((3, 4))           # 3x4 array of zeros
ones = np.ones((2, 3))             # 2x3 array of ones
full = np.full((2, 2), 7)          # 2x2 array filled with 7
identity = np.eye(4)               # 4x4 identity matrix
empty = np.empty((2, 2))           # Uninitialized (fast but garbage values)

# Range-based creation
arange_arr = np.arange(0, 10, 2)           # [0, 2, 4, 6, 8]
linspace_arr = np.linspace(0, 1, 5)        # [0, 0.25, 0.5, 0.75, 1.0] — 5 evenly spaced points
logspace_arr = np.logspace(0, 3, 4)        # [1, 10, 100, 1000]

# Random arrays (essential for ML weight initialization)
rng = np.random.default_rng(seed=42)       # Modern random generator (preferred)

uniform = rng.random((3, 3))               # Uniform [0, 1)
normal = rng.normal(0, 1, size=(3, 3))     # Standard normal distribution
randint = rng.integers(0, 100, size=10)    # Random integers
choice = rng.choice([1, 2, 3, 4, 5], size=3, replace=False)  # Random sample
shuffled = rng.permutation(10)             # Shuffled array

print(f"\nNormal distribution sample:\n{normal}")

# Like-functions — match shape/dtype of existing array
template = np.array([[1, 2], [3, 4]])
zeros_like = np.zeros_like(template)
ones_like = np.ones_like(template)

# Identity matrix and diagonal
diag_matrix = np.diag([1, 2, 3])           # Diagonal matrix from vector
diag_values = np.diag(np.array([[1,2],[3,4]]))  # Extract diagonal from matrix
```

### Data Types (dtype)

```py
# NumPy dtypes are critical for memory and precision control

int_arr = np.array([1, 2, 3], dtype=np.int32)      # 32-bit integer
float_arr = np.array([1, 2, 3], dtype=np.float64)  # 64-bit float (default)
float32_arr = np.array([1, 2, 3], dtype=np.float32) # 32-bit float (common in DL)
bool_arr = np.array([True, False], dtype=np.bool_)

# Memory comparison
print(f"float64: {np.zeros(1000, dtype=np.float64).nbytes} bytes")
print(f"float32: {np.zeros(1000, dtype=np.float32).nbytes} bytes")
print(f"float16: {np.zeros(1000, dtype=np.float16).nbytes} bytes")

# Type conversion
arr = np.array([1.7, 2.3, 3.9])
int_converted = arr.astype(np.int32)       # Truncates: [1, 2, 3]
print(int_converted)

# Why dtype matters in deep learning:
# float32 is standard for training (good precision/speed tradeoff)
# float16/bfloat16 used for mixed-precision training (2x memory savings)
# int8 used for quantized inference (4x memory savings, faster inference)
```

### Indexing, Slicing, and Fancy Indexing

```py
arr = np.array([10, 20, 30, 40, 50, 60, 70, 80, 90])

# Basic indexing (same as Python lists)
print(arr[0])       # 10
print(arr[-1])      # 90
print(arr[2:5])     # [30, 40, 50]
print(arr[::2])     # [10, 30, 50, 70, 90]
print(arr[::-1])    # Reversed

# 2D indexing
matrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

print(matrix[0, 0])       # 1 — row 0, col 0
print(matrix[1, 2])       # 6 — row 1, col 2
print(matrix[1])          # [4, 5, 6] — entire row 1
print(matrix[:, 1])       # [2, 5, 8] — entire column 1
print(matrix[0:2, 1:3])   # [[2, 3], [5, 6]] — submatrix

# Slicing returns a VIEW, not a copy!
sub = matrix[0:2, 0:2]
sub[0, 0] = 999
print(matrix[0, 0])   # 999 — original was modified!

# To get an independent copy
sub_copy = matrix[0:2, 0:2].copy()


# ── Boolean Indexing (Masking) — CRITICAL for ML ──────────────────────────
data = np.array([12, -5, 8, -3, 20, -1, 15, 0])

mask = data > 0
print(mask)                  # [True, False, True, False, True, False, True, False]
print(data[mask])             # [12, 8, 20, 15] — only positive values

# Common pattern: filtering and modifying in place
data[data < 0] = 0            # Replace all negative values with 0
print(data)                   # [12, 0, 8, 0, 20, 0, 15, 0]

# Combining conditions
scores = np.array([45, 78, 92, 34, 67, 88, 23, 95])
mask = (scores >= 60) & (scores < 90)    # Use & and | for arrays, NOT 'and'/'or'
print(scores[mask])                       # [78, 67, 88]

# np.where — vectorized conditional
labels = np.where(scores >= 60, 1, 0)
print(labels)   # [0, 1, 1, 0, 1, 1, 0, 1]

grades = np.where(scores >= 90, "A",
          np.where(scores >= 70, "B",
          np.where(scores >= 50, "C", "F")))
print(grades)


# ── Fancy Indexing — index with arrays of indices ─────────────────────────
arr = np.array([10, 20, 30, 40, 50])
indices = np.array([0, 2, 4])
print(arr[indices])           # [10, 30, 50]

# Fancy indexing creates a COPY (unlike basic slicing)
fancy = arr[[0, 2, 4]]
fancy[0] = 999
print(arr[0])    # 10 — original unchanged

# 2D fancy indexing — select specific rows
matrix = np.array([[1,2,3],[4,5,6],[7,8,9],[10,11,12]])
row_indices = np.array([0, 2, 3])
print(matrix[row_indices])    # rows 0, 2, 3

# argmax/argmin — get index of max/min (essential for classification)
predictions = np.array([0.1, 0.7, 0.05, 0.15])
predicted_class = np.argmax(predictions)
print(f"Predicted class: {predicted_class}")  # 1 (highest probability)

batch_predictions = np.array([
    [0.1, 0.7, 0.2],
    [0.8, 0.1, 0.1],
    [0.2, 0.3, 0.5]
])
predicted_classes = np.argmax(batch_predictions, axis=1)
print(f"Batch predictions: {predicted_classes}")   # [1, 0, 2]
```

### Array Operations and Broadcasting

### Element-wise Operations

a = np.array([1, 2, 3, 4])
b = np.array([10, 20, 30, 40])

print(a + b)      # [11, 22, 33, 44]
print(a - b)      # [-9, -18, -27, -36]
print(a * b)      # [10, 40, 90, 160]
print(a / b)      # [0.1, 0.1, 0.1, 0.1]
print(a ** 2)     # [1, 4, 9, 16]
print(b % a)      # [0, 0, 0, 0]

# Comparison operations return boolean arrays
print(a > 2)       # [False, False, True, True]
print(a == b/10)   # [True, True, True, True]

# Universal functions (ufuncs) — applied element-wise
print(np.sqrt(a))      # Square root
print(np.exp(a))       # e^x — used in softmax, sigmoid
print(np.log(a))       # Natural log — used in cross-entropy loss
print(np.abs([-1, 2, -3]))
print(np.sin(a))
print(np.clip(a, 2, 3))  # Clip values to [2, 3] range: [2, 2, 3, 3]

### Broadcasting — The Most Important NumPy Concept

Broadcasting allows NumPy to perform operations on arrays of different shapes without explicit loops or copies.

```py
# Rule: dimensions are compared from RIGHT to LEFT
# Two dimensions are compatible when:
# 1. They are equal, OR
# 2. One of them is 1

# Example 1: Scalar broadcasting (simplest case)
arr = np.array([1, 2, 3, 4])
result = arr * 2          # Scalar broadcasts to every element
print(result)             # [2, 4, 6, 8]

# Example 2: Vector + Matrix broadcasting
matrix = np.array([[1, 2, 3],
                   [4, 5, 6],
                   [7, 8, 9]])
vector = np.array([10, 20, 30])

result = matrix + vector
print(result)
# [[11, 22, 33],
#  [14, 25, 36],
#  [17, 28, 39]]
# vector (shape (3,)) is broadcast across each row of matrix (shape (3,3))


# Example 3: Column vector broadcasting
column = np.array([[100], [200], [300]])   # Shape (3, 1)
result = matrix + column
print(result)
# [[101, 102, 103],
#  [204, 205, 206],
#  [307, 308, 309]]


# Broadcasting shape compatibility visualization:
# matrix:  (3, 3)
# vector:  (   3)  → treated as (1, 3) → broadcasts to (3, 3)
# column:  (3, 1)  → broadcasts to (3, 3)

# Checking shape compatibility
def check_broadcastable(shape1, shape2):
    """Visualize broadcasting compatibility"""
    s1 = list(reversed(shape1))
    s2 = list(reversed(shape2))
    max_len = max(len(s1), len(s2))
    s1 += [1] * (max_len - len(s1))
    s2 += [1] * (max_len - len(s2))
    
    compatible = all(a == b or a == 1 or b == 1 for a, b in zip(s1, s2))
    result_shape = tuple(reversed([max(a, b) for a, b in zip(s1, s2)]))
    
    print(f"Shape {shape1} vs {shape2}: "
          f"{'✓ compatible' if compatible else '✗ incompatible'}, "
          f"result shape: {result_shape if compatible else 'N/A'}")

check_broadcastable((3, 3), (3,))      # Compatible
check_broadcastable((3, 3), (3, 1))    # Compatible
check_broadcastable((3, 4), (3,))      # Incompatible!
check_broadcastable((5, 1, 3), (1, 4, 3))  # Compatible


# ── Real ML Application: Feature Normalization ───────────────────────────
# Normalize each feature column without any explicit loop
data = np.array([
    [170, 65, 25],     # height, weight, age
    [180, 80, 30],
    [165, 55, 22],
    [175, 70, 28]
], dtype=np.float64)

mean = data.mean(axis=0)    # Mean of each column: shape (3,)
std = data.std(axis=0)      # Std of each column: shape (3,)

print(f"Mean: {mean}")
print(f"Std:  {std}")

normalized = (data - mean) / std    # Broadcasting handles this elegantly!
print(f"\nNormalized:\n{normalized}")
print(f"\nNew mean (should be ~0): {normalized.mean(axis=0)}")
print(f"New std (should be ~1):  {normalized.std(axis=0)}")
```

### Aggregation Functions and Axes

```py
matrix = np.array([[1, 2, 3],
                   [4, 5, 6],
                   [7, 8, 9]])

# Without axis — aggregates over ENTIRE array
print(matrix.sum())     # 45
print(matrix.mean())    # 5.0
print(matrix.max())     # 9
print(matrix.min())     # 1
print(matrix.std())     # Standard deviation of all elements

# axis=0 — aggregate DOWN columns (result has shape of one row)
print(matrix.sum(axis=0))    # [12, 15, 18] — column sums
print(matrix.mean(axis=0))   # [4, 5, 6] — column means

# axis=1 — aggregate ACROSS rows (result has shape of one column)
print(matrix.sum(axis=1))    # [6, 15, 24] — row sums
print(matrix.mean(axis=1))   # [2, 5, 8] — row means

# Visualizing axis direction:
#           axis=0 (down)
#              ↓  ↓  ↓
#  axis=1 →  [ 1  2  3 ]
#  axis=1 →  [ 4  5  6 ]
#  axis=1 →  [ 7  8  9 ]

# keepdims — preserve dimensions for broadcasting
row_sums = matrix.sum(axis=1, keepdims=True)
print(row_sums.shape)    # (3, 1) instead of (3,)
print(matrix / row_sums) # Now broadcasts correctly for row normalization


# ── Real ML Application: Softmax Implementation ──────────────────────────
def softmax(x, axis=-1):
    """
    Numerically stable softmax — fundamental to classification models.
    Subtracting the max prevents overflow with large values.
    """
    x_max = np.max(x, axis=axis, keepdims=True)
    exp_x = np.exp(x - x_max)        # Subtract max for numerical stability
    return exp_x / np.sum(exp_x, axis=axis, keepdims=True)

logits = np.array([
    [2.0, 1.0, 0.1],
    [1.0, 3.0, 0.5],
    [0.1, 0.2, 5.0]
])

probabilities = softmax(logits, axis=1)
print(f"Probabilities:\n{probabilities}")
print(f"Row sums (should all be 1.0): {probabilities.sum(axis=1)}")
```

### Linear Algebra with NumPy

```py
# Matrix multiplication — fundamental to neural networks

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# Element-wise multiplication (Hadamard product)
print(A * B)
# [[5, 12], [21, 32]]

# Matrix multiplication (dot product)
print(A @ B)            # Preferred modern syntax
print(np.dot(A, B))     # Equivalent
print(np.matmul(A, B))  # Equivalent
# [[19, 22], [43, 50]]

# Vector dot product
v1 = np.array([1, 2, 3])
v2 = np.array([4, 5, 6])
print(v1 @ v2)           # 32 (1*4 + 2*5 + 3*6)
print(np.dot(v1, v2))    # Same result

# Matrix-vector multiplication (linear layer forward pass!)
weights = np.array([[0.5, -0.3], [0.2, 0.8], [-0.1, 0.4]])  # (3, 2)
inputs = np.array([1.0, 2.0])                                # (2,)
output = weights @ inputs                                    # (3,)
print(f"Linear layer output: {output}")

# Transpose
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.T)              # Shape (3, 2)
print(M.transpose())    # Same

# Determinant and inverse
square = np.array([[4, 7], [2, 6]])
print(f"Determinant: {np.linalg.det(square)}")
print(f"Inverse:\n{np.linalg.inv(square)}")

# Verify: A @ A_inv = Identity
identity_check = square @ np.linalg.inv(square)
print(f"A @ A_inv:\n{np.round(identity_check, 10)}")

# Eigenvalues and eigenvectors (used in PCA)
eigenvalues, eigenvectors = np.linalg.eig(square)
print(f"Eigenvalues: {eigenvalues}")
print(f"Eigenvectors:\n{eigenvectors}")

# Singular Value Decomposition (used in PCA, recommender systems, LoRA)
matrix = np.array([[1, 2], [3, 4], [5, 6]])
U, S, Vt = np.linalg.svd(matrix)
print(f"U shape: {U.shape}, S shape: {S.shape}, Vt shape: {Vt.shape}")

# Norms (vector length) — used in regularization, gradient clipping
vector = np.array([3, 4])
print(f"L2 norm: {np.linalg.norm(vector)}")           # 5.0 (Euclidean)
print(f"L1 norm: {np.linalg.norm(vector, ord=1)}")    # 7.0 (Manhattan)

# Solving linear systems: Ax = b
A = np.array([[3, 1], [1, 2]])
b = np.array([9, 8])
x = np.linalg.solve(A, b)
print(f"Solution: {x}")
print(f"Verification: {A @ x}")   # Should equal b


# ── Real ML Application: Cosine Similarity ──────────────────────────────
def cosine_similarity_matrix(embeddings: np.ndarray) -> np.ndarray:
    """
    Compute pairwise cosine similarity for a batch of embeddings.
    Fundamental operation in semantic search and RAG systems.
    """
    # Normalize each row to unit length
    norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
    normalized = embeddings / norms
    
    # Cosine similarity = dot product of normalized vectors
    similarity_matrix = normalized @ normalized.T
    return similarity_matrix

embeddings = np.array([
    [1.0, 2.0, 3.0],
    [2.0, 4.0, 6.0],    # Same direction as row 0 — similarity = 1.0
    [-1.0, -2.0, -3.0], # Opposite direction — similarity = -1.0
    [1.0, 0.0, 0.0]
])

sim_matrix = cosine_similarity_matrix(embeddings)
print(f"Similarity matrix:\n{np.round(sim_matrix, 3)}")
```

### Reshaping, Stacking, Splitting

```py
arr = np.arange(12)
print(arr)   # [0, 1, 2, ..., 11]

# Reshape — change shape without changing data
matrix = arr.reshape(3, 4)
print(matrix)
# [[ 0,  1,  2,  3],
#  [ 4,  5,  6,  7],
#  [ 8,  9, 10, 11]]

# -1 lets NumPy infer that dimension
auto_reshape = arr.reshape(4, -1)    # NumPy computes: 12/4 = 3 columns
print(auto_reshape.shape)            # (4, 3)

# Flatten back to 1D
flat = matrix.flatten()      # Always returns a copy
flat2 = matrix.ravel()       # Returns a view when possible (faster)

# Common deep learning reshape: flatten image batch for a dense layer
batch_images = np.random.rand(32, 28, 28)   # 32 images, 28x28 pixels
flattened_batch = batch_images.reshape(32, -1)   # (32, 784)
print(f"Original: {batch_images.shape} → Flattened: {flattened_batch.shape}")

# Adding/removing dimensions
vector = np.array([1, 2, 3])
print(vector.shape)                    # (3,)

row_vector = vector[np.newaxis, :]     # or vector.reshape(1, -1)
print(row_vector.shape)                # (1, 3)

col_vector = vector[:, np.newaxis]     # or vector.reshape(-1, 1)
print(col_vector.shape)                # (3, 1)

expanded = np.expand_dims(vector, axis=0)
print(expanded.shape)                  # (1, 3)

squeezed = np.squeeze(row_vector)      # Remove dimensions of size 1
print(squeezed.shape)                  # (3,)


# ── Stacking arrays ────────────────────────────────────────────────────────
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print(np.vstack([a, b]))      # Vertical stack: [[1,2,3],[4,5,6]] shape (2,3)
print(np.hstack([a, b]))      # Horizontal stack: [1,2,3,4,5,6] shape (6,)
print(np.stack([a, b]))       # New axis stack: shape (2,3)
print(np.stack([a, b], axis=1))  # shape (3,2)

# concatenate — general-purpose joining
m1 = np.array([[1, 2], [3, 4]])
m2 = np.array([[5, 6], [7, 8]])
print(np.concatenate([m1, m2], axis=0))   # Stack rows: shape (4,2)
print(np.concatenate([m1, m2], axis=1))   # Stack columns: shape (2,4)

# Real use case: combining batches
batch1 = np.random.rand(16, 10)   # 16 samples, 10 features
batch2 = np.random.rand(8, 10)    # 8 samples, 10 features
combined = np.concatenate([batch1, batch2], axis=0)
print(f"Combined batch shape: {combined.shape}")   # (24, 10)


# ── Splitting arrays ───────────────────────────────────────────────────────
data = np.arange(20)

splits = np.split(data, 4)              # Split into 4 equal parts
print([s.shape for s in splits])        # [(5,), (5,), (5,), (5,)]

train, val, test = np.split(data, [14, 17])  # Split at indices 14, 17
print(f"Train: {train.shape}, Val: {val.shape}, Test: {test.shape}")

# array_split allows unequal splits
uneven_splits = np.array_split(np.arange(10), 3)
print([s.shape for s in uneven_splits])   # [(4,), (3,), (3,)]
```

### Statistical Operations

```py
data = np.array([23, 45, 12, 67, 34, 89, 21, 56, 78, 43])

# Central tendency
print(f"Mean:   {data.mean():.2f}")
print(f"Median: {np.median(data):.2f}")

# Mode requires scipy.stats or manual computation
values, counts = np.unique(data, return_counts=True)
mode = values[np.argmax(counts)]
print(f"Mode:   {mode}")

# Spread
print(f"Std Dev:  {data.std():.4f}")
print(f"Variance: {data.var():.4f}")
print(f"Range:    {data.max() - data.min()}")

# Percentiles and quartiles — critical for understanding distributions
print(f"25th percentile (Q1): {np.percentile(data, 25):.2f}")
print(f"50th percentile (Q2): {np.percentile(data, 50):.2f}")
print(f"75th percentile (Q3): {np.percentile(data, 75):.2f}")
print(f"IQR: {np.percentile(data, 75) - np.percentile(data, 25):.2f}")

# Correlation between variables
heights = np.array([170, 165, 180, 175, 160, 185, 172])
weights = np.array([65, 58, 80, 75, 55, 90, 68])

correlation_matrix = np.corrcoef(heights, weights)
print(f"Correlation:\n{correlation_matrix}")
print(f"Correlation coefficient: {correlation_matrix[0,1]:.4f}")

# Covariance
cov_matrix = np.cov(heights, weights)
print(f"Covariance:\n{cov_matrix}")

# Histogram — essential for understanding data distributions
hist, bin_edges = np.histogram(data, bins=5)
print(f"Histogram counts: {hist}")
print(f"Bin edges: {bin_edges}")


# ── Outlier Detection with NumPy ──────────────────────────────────────────
def detect_outliers_zscore(data: np.ndarray, threshold: float = 3.0) -> np.ndarray:
    """Detect outliers using z-score method"""
    mean = data.mean()
    std = data.std()
    z_scores = np.abs((data - mean) / std)
    return z_scores > threshold


def detect_outliers_iqr(data: np.ndarray) -> np.ndarray:
    """Detect outliers using IQR method — more robust to extreme values"""
    q1 = np.percentile(data, 25)
    q3 = np.percentile(data, 75)
    iqr = q3 - q1
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr
    return (data < lower_bound) | (data > upper_bound)


sample_data = np.array([23, 24, 22, 25, 21, 24, 150, 23, 22, -80, 24])

zscore_outliers = detect_outliers_zscore(sample_data)
iqr_outliers = detect_outliers_iqr(sample_data)

print(f"\nData: {sample_data}")
print(f"Z-score outliers: {sample_data[zscore_outliers]}")
print(f"IQR outliers:     {sample_data[iqr_outliers]}")
```

### NumPy for ML Preprocessing

```py
# ── Min-Max Scaling ────────────────────────────────────────────────────────
def min_max_scale(data: np.ndarray,
                  feature_range: tuple = (0, 1)) -> np.ndarray:
    """Scale features to a given range"""
    data_min = data.min(axis=0)
    data_max = data.max(axis=0)
    data_range = data_max - data_min
    data_range[data_range == 0] = 1   # Avoid division by zero
    
    scaled = (data - data_min) / data_range
    min_val, max_val = feature_range
    return scaled * (max_val - min_val) + min_val


# ── Standardization (Z-score normalization) ───────────────────────────────
def standardize(data: np.ndarray) -> tuple:
    """Standardize features to mean=0, std=1"""
    mean = data.mean(axis=0)
    std = data.std(axis=0)
    std[std == 0] = 1   # Avoid division by zero
    return (data - mean) / std, mean, std


# ── One-Hot Encoding ───────────────────────────────────────────────────────
def one_hot_encode(labels: np.ndarray, num_classes: int = None) -> np.ndarray:
    """
    Convert integer labels to one-hot encoded vectors.
    Fundamental for classification with cross-entropy loss.
    """
    if num_classes is None:
        num_classes = labels.max() + 1
    
    one_hot = np.zeros((len(labels), num_classes))
    one_hot[np.arange(len(labels)), labels] = 1
    return one_hot


labels = np.array([0, 2, 1, 0, 3, 2])
encoded = one_hot_encode(labels, num_classes=4)
print(f"Labels: {labels}")
print(f"One-hot encoded:\n{encoded}")


# ── Train/Test Split (manual implementation) ──────────────────────────────
def train_test_split_numpy(X: np.ndarray, y: np.ndarray,
                            test_size: float = 0.2,
                            random_state: int = 42) -> tuple:
    """Manual implementation of train/test split"""
    rng = np.random.default_rng(random_state)
    n_samples = len(X)
    
    indices = rng.permutation(n_samples)
    n_test = int(n_samples * test_size)
    
    test_indices = indices[:n_test]
    train_indices = indices[n_test:]
    
    return (X[train_indices], X[test_indices],
            y[train_indices], y[test_indices])


# ── Batch Generation ───────────────────────────────────────────────────────
def create_minibatches(X: np.ndarray, y: np.ndarray,
                       batch_size: int = 32,
                       shuffle: bool = True,
                       seed: int = None):
    """Generate minibatches for training — memory efficient using views"""
    n_samples = len(X)
    indices = np.arange(n_samples)
    
    if shuffle:
        rng = np.random.default_rng(seed)
        rng.shuffle(indices)
    
    for start in range(0, n_samples, batch_size):
        batch_indices = indices[start:start + batch_size]
        yield X[batch_indices], y[batch_indices]


# ── Complete Preprocessing Demo ───────────────────────────────────────────
# Generate synthetic dataset
rng = np.random.default_rng(42)
n_samples = 200
n_features = 4

X = rng.normal(loc=[50, 100, 25, 1000],
               scale=[10, 30, 5, 200],
               size=(n_samples, n_features))
y = rng.integers(0, 3, size=n_samples)   # 3 classes

print("Original data sample:")
print(X[:3])
print(f"\nFeature means: {X.mean(axis=0)}")
print(f"Feature stds:  {X.std(axis=0)}")

# Standardize
X_scaled, train_mean, train_std = standardize(X)
print(f"\nScaled data sample:")
print(X_scaled[:3])
print(f"Scaled means (should be ~0): {X_scaled.mean(axis=0)}")
print(f"Scaled stds (should be ~1):  {X_scaled.std(axis=0)}")

# Train/test split
X_train, X_test, y_train, y_test = train_test_split_numpy(
    X_scaled, y, test_size=0.2
)
print(f"\nTrain: {X_train.shape}, Test: {X_test.shape}")

# One-hot encode labels
y_train_onehot = one_hot_encode(y_train, num_classes=3)
print(f"One-hot labels shape: {y_train_onehot.shape}")

# Generate batches
print("\nMinibatches:")
for batch_num, (X_batch, y_batch) in enumerate(
    create_minibatches(X_train, y_train, batch_size=32, seed=42), 1
):
    print(f"  Batch {batch_num}: X{X_batch.shape}, y{y_batch.shape}")
```

### Vectorization Best Practices

```py
import time

# ── ALWAYS prefer vectorized operations over loops ────────────────────────

n = 1_000_000
data = np.random.rand(n)

# SLOW — explicit Python loop
def relu_loop(x):
    result = np.empty_like(x)
    for i in range(len(x)):
        result[i] = max(0, x[i])
    return result

# FAST — vectorized
def relu_vectorized(x):
    return np.maximum(0, x)

start = time.perf_counter()
result_loop = relu_loop(data[:10000])   # Smaller sample for the slow version
loop_time = time.perf_counter() - start

start = time.perf_counter()
result_vec = relu_vectorized(data)
vec_time = time.perf_counter() - start

print(f"Loop (10K elements):       {loop_time:.4f}s")
print(f"Vectorized (1M elements):  {vec_time:.4f}s")


# ── np.vectorize for custom functions (still slower than true vectorization) ──
def custom_activation(x):
    if x > 0:
        return x
    elif x > -1:
        return x * 0.5
    else:
        return -0.5

# np.vectorize wraps the function but does NOT make it fast
# It is a convenience tool, not a performance tool
vectorized_fn = np.vectorize(custom_activation)

# TRUE vectorization using NumPy operations directly (much faster)
def fast_custom_activation(x):
    return np.where(x > 0, x,
            np.where(x > -1, x * 0.5, -0.5))


# ── Avoid unnecessary array copies ────────────────────────────────────────
arr = np.arange(1_000_000)

# Creates a new array each time (wasteful in a loop)
def slow_cumulative_sum(arr):
    result = np.array([])
    for x in arr[:1000]:
        result = np.append(result, result[-1] + x if len(result) > 0 else x)
    return result

# Use built-in cumulative functions instead
fast_result = np.cumsum(arr)


# ── In-place operations save memory ───────────────────────────────────────
large_array = np.random.rand(1000, 1000)

# Creates a new array
result_new = large_array * 2

# Modifies in place — no new memory allocated
large_array *= 2          # Equivalent to large_array = large_array * 2 but in-place
large_array += 1
np.multiply(large_array, 2, out=large_array)  # Explicit in-place with out=


# ── Use appropriate dtype to save memory ──────────────────────────────────
# For large datasets, dtype choice matters significantly
large_float64 = np.zeros(10_000_000, dtype=np.float64)
large_float32 = np.zeros(10_000_000, dtype=np.float32)

print(f"float64: {large_float64.nbytes / 1024**2:.1f} MB")
print(f"float32: {large_float32.nbytes / 1024**2:.1f} MB")
```

### Common Mistakes

### Confusing Views and Copies

arr = np.array([1, 2, 3, 4, 5])

# Slicing creates a VIEW (shares memory)
view = arr[1:4]
view[0] = 999
print(arr)   # [1, 999, 3, 4, 5] — original modified!

# Fancy indexing creates a COPY
copy = arr[[1, 2, 3]]
copy[0] = 999
print(arr)   # Unaffected

# Always use .copy() when you need independence
safe_copy = arr[1:4].copy()

### Using Python and/or with Arrays

a = np.array([True, False, True])
b = np.array([True, True, False])

# WRONG — raises ValueError
# if a and b:   # ValueError: truth value of array is ambiguous

# CORRECT — use & and | for element-wise, or .any()/.all() for single bool
print(a & b)        # Element-wise AND
print(a | b)        # Element-wise OR
print((a & b).all())  # True only if ALL elements match

### Integer Division Surprise

```py
arr = np.array([1, 2, 3], dtype=np.int32)
result = arr / 2          # Always returns float in NumPy (like Python 3)
print(result.dtype)        # float64
print(result)               # [0.5, 1.0, 1.5]

# For integer division
result_int = arr // 2
print(result_int)           # [0, 1, 1]
```

### Forgetting axis Direction

matrix = np.array([[1, 2, 3], [4, 5, 6]])

# Common confusion: which axis sums what?
print(matrix.sum(axis=0))   # [5, 7, 9]  — sums DOWN each column
print(matrix.sum(axis=1))   # [6, 15]    — sums ACROSS each row

# Mnemonic: axis=0 "collapses" rows (vertical), axis=1 "collapses" columns (horizontal)

### Interview Questions

### Beginner Level

Why are NumPy arrays faster than Python lists for numerical operations?

NumPy arrays store elements in a contiguous block of memory with a single fixed data type, while Python lists store pointers to individually allocated Python objects scattered in memory. NumPy operations are implemented in compiled C code and use SIMD (Single Instruction, Multiple Data) instructions to process multiple elements per CPU cycle. Python list operations require a Python-level loop with per-element type checking and pointer dereferencing, which carries significant interpreter overhead.

What is broadcasting in NumPy?

Broadcasting is NumPy's mechanism for performing operations between arrays of different shapes without explicitly copying data. Two dimensions are compatible if they are equal or if one of them is 1. NumPy compares shapes from right to left, and the smaller array is conceptually "stretched" to match the larger one without actually duplicating memory. This allows expressions like matrix + vector to work cleanly and efficiently.

What is the difference between np.array.reshape() and np.array.flatten()?

reshape() changes the shape of an array while returning a view (when possible) that shares the same underlying data. flatten() always returns a 1D copy of the array — modifying the flattened array never affects the original. ravel() is similar to flatten() but returns a view when possible, making it faster but with the same aliasing caveat as reshape().

### Intermediate Level

Explain the difference between a NumPy view and a copy. Which operations produce each?

A view shares the same underlying memory buffer as the original array — modifying a view modifies the original. A copy is an independent array with its own memory. Basic slicing (arr[1:4]) and reshape() typically produce views. Fancy indexing (arr[[1,3,5]]), boolean masking (arr[arr > 0]), and explicit .copy() always produce copies. This distinction matters for both correctness (unintended mutation) and performance (views are free, copies cost memory and time).

How would you implement a numerically stable softmax function and why is numerical stability important?

Numerically stable softmax subtracts the maximum value from all logits before exponentiating: exp(x - max(x)) / sum(exp(x - max(x))). This is mathematically equivalent to the standard softmax but prevents overflow. Without this trick, large logit values (e.g., 1000) would cause exp(1000) to overflow to infinity, producing NaN results. Since softmax is shift-invariant (softmax(x) == softmax(x - c) for any constant c), subtracting the max changes nothing mathematically while keeping all exponentials in a safe numerical range.

What is the time and space complexity of matrix multiplication, and how does NumPy optimize it?

Standard matrix multiplication of an (m×n) matrix by an (n×p) matrix has time complexity O(m×n×p) and produces an output of space complexity O(m×p). NumPy delegates matrix multiplication to optimized BLAS (Basic Linear Algebra Subprograms) libraries like OpenBLAS or Intel MKL, which use cache-aware blocking, SIMD vectorization, and multi-threading to achieve performance far beyond a naive triple-nested loop, often approaching the hardware's theoretical FLOP limits.

### Advanced Level

How does NumPy's memory layout (C-order vs Fortran-order) affect performance, and when does it matter?

NumPy arrays can be stored in row-major (C-order) or column-major (Fortran-order) layout, controlling which elements are contiguous in memory. Operations that iterate along the contiguous axis are faster due to better cache locality. For C-order arrays (NumPy's default), row-wise operations (axis=1 aggregations) are typically faster than column-wise operations because consecutive elements in a row are adjacent in memory. This matters when writing performance-critical preprocessing code on very large arrays — you can check layout with arr.flags['C_CONTIGUOUS'] and convert with np.ascontiguousarray() when passing data to libraries that require specific memory layouts (like certain BLAS routines).

### Practical Exercises

Exercise 1: Implement a function batch_cosine_similarity(query, corpus) where query is a 1D embedding vector and corpus is a 2D array of embeddings. Return similarity scores for the query against every row in the corpus, using only vectorized NumPy operations (no loops).

Exercise 2: Write a sliding_window_view(arr, window_size) function that returns all overlapping windows of a 1D array without using loops. Verify it works for time series feature engineering.

Exercise 3: Implement min-max normalization, z-score standardization, and robust scaling (using median and IQR) as three separate functions, then write a function that benchmarks all three on a dataset with outliers and reports which produces the smallest range.

Exercise 4: Implement a vectorized confusion matrix function confusion_matrix(y_true, y_pred, num_classes) that returns an n×n matrix using only NumPy indexing operations (no explicit Python loops over samples).

Exercise 5: Write a mini_batch_kmeans_step(X, centroids) function that, given data points and current centroids, assigns each point to its nearest centroid and recomputes centroids — entirely vectorized using broadcasting (no loops over individual points).

### Mini Project: NumPy-Only Neural Network Layer

```py
# numpy_neural_layer.py
# A complete feedforward neural network implemented with pure NumPy
# Demonstrates: broadcasting, vectorization, linear algebra, statistics

import numpy as np
from typing import List, Tuple


class DenseLayer:
    """
    Fully connected (dense) layer implemented with pure NumPy.
    Forward and backward pass use only vectorized operations.
    """
    
    def __init__(self, input_size: int, output_size: int,
                 activation: str = "relu", seed: int = None):
        rng = np.random.default_rng(seed)
        
        # He initialization — appropriate for ReLU networks
        self.weights = rng.normal(
            0, np.sqrt(2.0 / input_size),
            size=(input_size, output_size)
        )
        self.bias = np.zeros(output_size)
        self.activation_name = activation
        
        # Cache for backward pass
        self._input = None
        self._z = None
        self._output = None
        
        # Gradients
        self.dW = None
        self.db = None
    
    def _activate(self, z: np.ndarray) -> np.ndarray:
        """Apply activation function — fully vectorized"""
        if self.activation_name == "relu":
            return np.maximum(0, z)
        elif self.activation_name == "sigmoid":
            return 1 / (1 + np.exp(-np.clip(z, -500, 500)))
        elif self.activation_name == "tanh":
            return np.tanh(z)
        elif self.activation_name == "softmax":
            z_max = np.max(z, axis=1, keepdims=True)
            exp_z = np.exp(z - z_max)
            return exp_z / np.sum(exp_z, axis=1, keepdims=True)
        elif self.activation_name == "linear":
            return z
        else:
            raise ValueError(f"Unknown activation: {self.activation_name}")
    
    def _activation_derivative(self, z: np.ndarray) -> np.ndarray:
        """Derivative of activation function w.r.t. its input"""
        if self.activation_name == "relu":
            return (z > 0).astype(np.float64)
        elif self.activation_name == "sigmoid":
            s = self._activate(z)
            return s * (1 - s)
        elif self.activation_name == "tanh":
            t = self._activate(z)
            return 1 - t ** 2
        elif self.activation_name == "linear":
            return np.ones_like(z)
        else:
            raise ValueError(f"No derivative for: {self.activation_name}")
    
    def forward(self, X: np.ndarray) -> np.ndarray:
        """
        Forward pass: Z = X @ W + b, output = activation(Z)
        X shape: (batch_size, input_size)
        Output shape: (batch_size, output_size)
        """
        self._input = X
        self._z = X @ self.weights + self.bias    # Broadcasting handles bias addition
        self._output = self._activate(self._z)
        return self._output
    
    def backward(self, grad_output: np.ndarray) -> np.ndarray:
        """
        Backward pass: compute gradients w.r.t. weights, bias, and input.
        Returns gradient w.r.t. this layer's input (to pass to previous layer).
        """
        batch_size = self._input.shape[0]
        
        # Gradient of loss w.r.t. z (pre-activation)
        if self.activation_name == "softmax":
            # Special case: combined with cross-entropy, simplifies to grad_output
            grad_z = grad_output
        else:
            grad_z = grad_output * self._activation_derivative(self._z)
        
        # Gradients w.r.t. weights and bias (averaged over batch)
        self.dW = self._input.T @ grad_z / batch_size
        self.db = np.sum(grad_z, axis=0) / batch_size
        
        # Gradient w.r.t. input (to propagate to previous layer)
        grad_input = grad_z @ self.weights.T
        return grad_input
    
    def update(self, learning_rate: float) -> None:
        """Update weights using computed gradients"""
        self.weights -= learning_rate * self.dW
        self.bias -= learning_rate * self.db
    
    def __repr__(self) -> str:
        return (f"DenseLayer({self.weights.shape[0]} → "
                f"{self.weights.shape[1]}, "
                f"activation='{self.activation_name}')")


class NeuralNetwork:
    """A complete feedforward neural network using only NumPy"""
    
    def __init__(self, layer_sizes: List[int],
                 activations: List[str],
                 seed: int = 42):
        assert len(layer_sizes) - 1 == len(activations), \
            "Number of activations must equal number of layers"
        
        self.layers = [
            DenseLayer(layer_sizes[i], layer_sizes[i+1],
                      activation=activations[i], seed=seed + i)
            for i in range(len(layer_sizes) - 1)
        ]
        self.loss_history = []
    
    def forward(self, X: np.ndarray) -> np.ndarray:
        """Forward pass through all layers"""
        output = X
        for layer in self.layers:
            output = layer.forward(output)
        return output
    
    def backward(self, grad_loss: np.ndarray) -> None:
        """Backward pass through all layers (reverse order)"""
        grad = grad_loss
        for layer in reversed(self.layers):
            grad = layer.backward(grad)
    
    def update(self, learning_rate: float) -> None:
        """Update all layer weights"""
        for layer in self.layers:
            layer.update(learning_rate)
    
    def compute_loss(self, y_pred: np.ndarray,
                     y_true: np.ndarray) -> Tuple[float, np.ndarray]:
        """
        Cross-entropy loss with gradient.
        Assumes y_true is one-hot encoded and y_pred is softmax output.
        """
        eps = 1e-12
        batch_size = y_true.shape[0]
        
        # Cross-entropy loss (vectorized, no loops)
        loss = -np.sum(y_true * np.log(y_pred + eps)) / batch_size
        
        # Gradient of cross-entropy + softmax combined (elegant simplification)
        grad = (y_pred - y_true) / batch_size
        
        return loss, grad
    
    def train_step(self, X: np.ndarray, y: np.ndarray,
                   learning_rate: float = 0.01) -> float:
        """Single training step: forward, loss, backward, update"""
        y_pred = self.forward(X)
        loss, grad = self.compute_loss(y_pred, y)
        self.backward(grad)
        self.update(learning_rate)
        self.loss_history.append(loss)
        return loss
    
    def predict(self, X: np.ndarray) -> np.ndarray:
        """Predict class labels"""
        probabilities = self.forward(X)
        return np.argmax(probabilities, axis=1)
    
    def accuracy(self, X: np.ndarray, y_labels: np.ndarray) -> float:
        """Compute accuracy on data with integer labels"""
        predictions = self.predict(X)
        return np.mean(predictions == y_labels)
    
    def __repr__(self) -> str:
        layer_str = "\n  ".join(repr(layer) for layer in self.layers)
        return f"NeuralNetwork(\n  {layer_str}\n)"


def one_hot_encode(labels: np.ndarray, num_classes: int) -> np.ndarray:
    one_hot = np.zeros((len(labels), num_classes))
    one_hot[np.arange(len(labels)), labels] = 1
    return one_hot


def generate_spiral_dataset(n_samples_per_class: int = 100,
                            num_classes: int = 3,
                            seed: int = 42) -> Tuple[np.ndarray, np.ndarray]:
    """
    Generate a classic spiral dataset — a nonlinear classification
    problem that requires a neural network (not solvable linearly).
    """
    rng = np.random.default_rng(seed)
    
    X = np.zeros((n_samples_per_class * num_classes, 2))
    y = np.zeros(n_samples_per_class * num_classes, dtype=int)
    
    for class_idx in range(num_classes):
        idx_range = range(n_samples_per_class * class_idx,
                          n_samples_per_class * (class_idx + 1))
        r = np.linspace(0.0, 1, n_samples_per_class)
        t = (np.linspace(class_idx * 4, (class_idx + 1) * 4,
                         n_samples_per_class)
             + rng.normal(0, 0.2, n_samples_per_class))
        
        X[idx_range] = np.column_stack([r * np.sin(t), r * np.cos(t)])
        y[idx_range] = class_idx
    
    return X, y


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    
    print("=" * 60)
    print("  NUMPY NEURAL NETWORK DEMO")
    print("=" * 60)
    
    # Generate dataset
    X, y_labels = generate_spiral_dataset(n_samples_per_class=100,
                                          num_classes=3)
    
    print(f"\nDataset: X{X.shape}, y{y_labels.shape}")
    print(f"Classes: {np.unique(y_labels)}")
    
    # Normalize features
    X_mean = X.mean(axis=0)
    X_std = X.std(axis=0)
    X_normalized = (X - X_mean) / X_std
    
    # One-hot encode labels
    y_onehot = one_hot_encode(y_labels, num_classes=3)
    
    # Train/test split
    rng = np.random.default_rng(42)
    n_samples = len(X)
    indices = rng.permutation(n_samples)
    split = int(0.8 * n_samples)
    
    train_idx, test_idx = indices[:split], indices[split:]
    X_train, X_test = X_normalized[train_idx], X_normalized[test_idx]
    y_train, y_test = y_onehot[train_idx], y_onehot[test_idx]
    y_train_labels = y_labels[train_idx]
    y_test_labels = y_labels[test_idx]
    
    print(f"\nTrain: {X_train.shape}, Test: {X_test.shape}")
    
    # Build network: 2 inputs → 16 hidden → 16 hidden → 3 outputs
    network = NeuralNetwork(
        layer_sizes=[2, 16, 16, 3],
        activations=["relu", "relu", "softmax"],
        seed=42
    )
    
    print(f"\n{network}")
    
    # Training loop
    print("\nTraining:")
    epochs = 200
    batch_size = 32
    learning_rate = 0.5
    
    for epoch in range(1, epochs + 1):
        # Shuffle each epoch
        epoch_rng = np.random.default_rng(epoch)
        perm = epoch_rng.permutation(len(X_train))
        X_shuffled = X_train[perm]
        y_shuffled = y_train[perm]
        
        epoch_losses = []
        for start in range(0, len(X_train), batch_size):
            X_batch = X_shuffled[start:start + batch_size]
            y_batch = y_shuffled[start:start + batch_size]
            
            loss = network.train_step(X_batch, y_batch, learning_rate)
            epoch_losses.append(loss)
        
        if epoch % 20 == 0:
            avg_loss = np.mean(epoch_losses)
            train_acc = network.accuracy(X_train, y_train_labels)
            test_acc = network.accuracy(X_test, y_test_labels)
            print(f"  Epoch {epoch:3d}/{epochs} | "
                  f"Loss: {avg_loss:.4f} | "
                  f"Train Acc: {train_acc:.4f} | "
                  f"Test Acc: {test_acc:.4f}")
    
    # Final evaluation
    final_train_acc = network.accuracy(X_train, y_train_labels)
    final_test_acc = network.accuracy(X_test, y_test_labels)
    
    print(f"\nFinal Results:")
    print(f"  Train Accuracy: {final_train_acc:.4f}")
    print(f"  Test Accuracy:  {final_test_acc:.4f}")
    
    # Confusion matrix using vectorized NumPy
    predictions = network.predict(X_test)
    num_classes = 3
    confusion = np.zeros((num_classes, num_classes), dtype=int)
    np.add.at(confusion, (y_test_labels, predictions), 1)
    
    print(f"\nConfusion Matrix:")
    print(f"{'':>10}", end="")
    for c in range(num_classes):
        print(f"Pred{c:>4}", end="")
    print()
    for true_class in range(num_classes):
        print(f"True{true_class:>5}", end="")
        for pred_class in range(num_classes):
            print(f"{confusion[true_class, pred_class]:>8}", end="")
        print()
    
    # Per-class metrics using vectorized operations
    print(f"\nPer-class metrics:")
    for c in range(num_classes):
        tp = confusion[c, c]
        fp = confusion[:, c].sum() - tp
        fn = confusion[c, :].sum() - tp
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0
        f1 = 2 * precision * recall / (precision + recall) if (precision + recall) > 0 else 0
        print(f"  Class {c}: Precision={precision:.3f}, "
              f"Recall={recall:.3f}, F1={f1:.3f}")
```

### Chapter Summary

- NumPy arrays use contiguous memory and fixed dtypes, enabling vectorized C-level operations that are 10-100x faster than Python loops

- Broadcasting allows operations between different-shaped arrays by comparing dimensions right-to-left — equal or 1 means compatible

- Basic slicing returns views (shared memory); fancy indexing and boolean masking return copies

- axis=0 aggregates down columns; axis=1 aggregates across rows — use keepdims=True to preserve broadcasting compatibility

- Matrix multiplication uses @ or np.matmul(); element-wise multiplication uses * — these are fundamentally different operations

- Use &/| for element-wise boolean array operations, never Python's and/or

- np.where() is the vectorized equivalent of if/else for arrays

- Always prefer vectorized NumPy operations over explicit Python loops — np.vectorize() is a convenience tool, not a performance tool

- dtype choice (float32 vs float64) significantly impacts memory usage in large-scale ML systems

- Core preprocessing operations (normalization, one-hot encoding, train/test split, batching) can all be implemented efficiently with pure NumPy

### Cheat Sheet

```py
import numpy as np

# Creation
np.array([1,2,3])
np.zeros((3,4)) / np.ones((3,4)) / np.full((2,2), 7)
np.arange(0,10,2) / np.linspace(0,1,5)
np.random.default_rng(seed).normal(0,1,(3,3))

# Indexing
arr[1:4]              # Slice (view)
arr[[0,2,4]]          # Fancy index (copy)
arr[arr > 0]          # Boolean mask (copy)
np.where(cond, a, b)  # Vectorized if/else

# Shape
arr.reshape(3,4) / arr.flatten() / arr.ravel()
arr[:, np.newaxis]    # Add dimension
np.squeeze(arr)       # Remove size-1 dims

# Math (element-wise)
a + b, a - b, a * b, a / b, a ** 2
np.sqrt(a), np.exp(a), np.log(a), np.abs(a)

# Linear algebra
A @ B                 # Matrix multiply
A.T                   # Transpose
np.linalg.inv(A)      # Inverse
np.linalg.det(A)      # Determinant
np.linalg.norm(v)     # Vector norm
np.linalg.eig(A)      # Eigenvalues/vectors
np.linalg.svd(A)      # SVD

# Aggregation
arr.sum(axis=0)       # Column sums
arr.mean(axis=1)      # Row means
arr.max() / arr.min() / arr.std() / arr.var()
np.argmax(arr, axis=1)
np.percentile(arr, 75)

# Combining/Splitting
np.concatenate([a,b], axis=0)
np.vstack([a,b]) / np.hstack([a,b])
np.split(arr, n)
```

### Revision Notes

- NumPy speed comes from: contiguous memory, fixed dtype, compiled C loops, SIMD

- Broadcasting rule: compare shapes right-to-left, dims compatible if equal or 1

- View vs copy: slicing = view, fancy/boolean indexing = copy, always .copy() when in doubt

- axis=0 = down columns (collapses rows), axis=1 = across rows (collapses columns)

- @ = matrix multiplication, * = element-wise — never confuse them

- &/| for array booleans, never and/or (raises ValueError on arrays)

- np.where(cond, a, b) = vectorized ternary operator

- Numerically stable softmax: always subtract max before exp()

- float32 for deep learning (memory/speed), float64 for precision-critical math

- np.random.default_rng(seed) is the modern, preferred random API over np.random.seed()

### Further Reading

- NumPy Official Docs: https://numpy.org/doc/stable/

- NumPy Broadcasting Guide: https://numpy.org/doc/stable/user/basics.broadcasting.html

- 100 NumPy Exercises: https://github.com/rougier/numpy-100

- Real Python — NumPy: https://realpython.com/numpy-tutorial/

- NumPy for MATLAB Users: https://numpy.org/doc/stable/user/numpy-for-matlab-users.html

### Assignment

Build a Complete NumPy-Based Image Processing Toolkit:

- load_image_as_array(path) — load an image as a NumPy array using PIL, return shape (H, W, 3)

- to_grayscale(image) — convert RGB to grayscale using the weighted formula 0.299*R + 0.587*G + 0.114*B, fully vectorized

- normalize_image(image) — scale pixel values from [0, 255] to [0, 1] or to [-1, 1]

- apply_convolution(image, kernel) — implement 2D convolution using only NumPy (no loops over every pixel — use stride tricks or np.lib.stride_tricks.sliding_window_view)

- batch_resize(images, target_size) — resize a batch of images using vectorized interpolation

- compute_histogram_equalization(image) — implement histogram equalization for contrast enhancement

- augment_batch(images, flip_prob=0.5, rotate_prob=0.3) — apply random vectorized augmentations to a batch

- Benchmark each function against a naive nested-loop implementation and report speedup

