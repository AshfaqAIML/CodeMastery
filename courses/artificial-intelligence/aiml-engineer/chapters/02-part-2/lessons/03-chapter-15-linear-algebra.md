---
lesson_id: AIML-ENGINEER-CH02-L03
title: "Linear Algebra"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 34
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-15-linear-algebra"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# Linear Algebra

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Understand scalars, vectors, matrices, and tensors as the building blocks of ML

- Perform and interpret core vector and matrix operations

- Compute determinants, inverses, and rank, and understand what they mean

- Understand eigenvalues, eigenvectors, and their role in PCA and beyond

- Understand Singular Value Decomposition (SVD) conceptually and practically

- Connect every linear algebra concept directly to a real ML algorithm

- Solve numerical linear algebra problems by hand and in NumPy

- Answer linear algebra interview questions with both intuition and rigor

### Introduction

Linear algebra is the mathematical language of machine learning. Every neural network forward pass is a sequence of matrix multiplications. Every embedding is a vector. Every image is a tensor. Every PCA reduction, every recommendation system, every transformer's attention mechanism is, underneath the abstractions, linear algebra.

Many engineers learn to call model.fit() without understanding what is mathematically happening inside. This chapter closes that gap — not as abstract theory, but as the direct mathematical foundation beneath the code you already write.

### Scalars, Vectors, Matrices, Tensors

### The Hierarchy of Mathematical Objects

```py
Scalar  → a single number                    5
Vector  → a 1D array of numbers               [5, 3, 8]
Matrix  → a 2D array of numbers               [[1,2],[3,4]]
Tensor  → an N-dimensional array of numbers   [[[1,2],[3,4]],[[5,6],[7,8]]]

Rank (number of dimensions):
Scalar: rank 0
Vector: rank 1
Matrix: rank 2
Tensor: rank ≥ 3
 import numpy as np

# Scalar — a single value
scalar = 5.0

# Vector — represents a point in space, a feature set, or an embedding
vector = np.array([5.0, 3.0, 8.0])
print(f"Vector shape: {vector.shape}")    # (3,)

# Matrix — represents a dataset, a weight layer, or a grayscale image
matrix = np.array([[1, 2, 3],
                   [4, 5, 6]])
print(f"Matrix shape: {matrix.shape}")    # (2, 3)

# Tensor — represents batches of images, sequences of embeddings, etc.
tensor = np.array([[[1, 2], [3, 4]],
                   [[5, 6], [7, 8]]])
print(f"Tensor shape: {tensor.shape}")    # (2, 2, 2)
```

### Where Each Object Appears in ML

```py
SCALAR  → learning rate, a single loss value, a probability
VECTOR  → a word embedding, a single data sample's features,
          a model's bias term, a gradient w.r.t. one parameter group
MATRIX  → a dataset (rows=samples, cols=features), a weight layer,
          a grayscale image, an attention score matrix
TENSOR  → a batch of RGB images (batch, channels, height, width),
          a batch of token embeddings (batch, sequence_length, hidden_dim),
          model weights across layers
 # Real example: a batch of word embeddings is a rank-3 tensor
batch_size, sequence_length, embedding_dim = 32, 50, 768
embeddings = np.random.randn(batch_size, sequence_length, embedding_dim)
print(f"Embedding batch tensor shape: {embeddings.shape}")
# This single object represents:
# 32 sentences, each with 50 tokens, each token represented by 768 numbers
```

### Vector Operations

### Vector Addition and Scalar Multiplication

```py
v1 = np.array([2, 3, 1])
v2 = np.array([1, 4, 2])

# Addition — element-wise
v_sum = v1 + v2
print(f"v1 + v2 = {v_sum}")          # [3, 7, 3]

# Subtraction
v_diff = v1 - v2
print(f"v1 - v2 = {v_diff}")          # [1, -1, -1]

# Scalar multiplication — scales the vector's magnitude
v_scaled = 2.5 * v1
print(f"2.5 * v1 = {v_scaled}")       # [5.0, 7.5, 2.5]

"""
GEOMETRIC INTUITION:
- Vector addition: place v2's tail at v1's head, the result is the
  vector from v1's tail to v2's new head ("tip-to-tail")
- Scalar multiplication: stretches (>1), shrinks (<1), or reverses
  direction (negative) the vector, without changing its line of direction
"""
```

### Dot Product

The dot product is the single most important vector operation in ML — it appears in every layer of every neural network.

```py
v1 = np.array([1, 2, 3])
v2 = np.array([4, 5, 6])

# Dot product: sum of element-wise products
dot_manual = sum(a * b for a, b in zip(v1, v2))
dot_numpy = np.dot(v1, v2)
dot_operator = v1 @ v2

print(f"Dot product: {dot_manual} = {dot_numpy} = {dot_operator}")
# 1*4 + 2*5 + 3*6 = 4 + 10 + 18 = 32

"""
GEOMETRIC MEANING:
v1 · v2 = |v1| |v2| cos(θ)

where θ is the angle between the vectors.

- Dot product > 0  → vectors point in generally the same direction (θ < 90°)
- Dot product = 0  → vectors are PERPENDICULAR/ORTHOGONAL (θ = 90°)
- Dot product < 0  → vectors point in generally opposite directions (θ > 90°)
"""

# Verifying orthogonality
v_a = np.array([1, 0])
v_b = np.array([0, 1])
print(f"Orthogonal vectors dot product: {v_a @ v_b}")   # 0
```

### Vector Norms (Magnitude/Length)

```py
v = np.array([3, 4])

# L2 norm (Euclidean length) — most common
l2_norm = np.linalg.norm(v)
l2_manual = np.sqrt(sum(x**2 for x in v))
print(f"L2 norm: {l2_norm} = {l2_manual}")   # 5.0 (3-4-5 right triangle)

# L1 norm (Manhattan distance) — sum of absolute values
l1_norm = np.linalg.norm(v, ord=1)
print(f"L1 norm: {l1_norm}")   # 7.0

# L∞ norm — maximum absolute value
linf_norm = np.linalg.norm(v, ord=np.inf)
print(f"L∞ norm: {linf_norm}")   # 4.0

"""
WHY NORMS MATTER IN ML:
- L2 norm → used in Ridge regularization, weight decay, gradient clipping
- L1 norm → used in Lasso regularization (encourages sparsity)
- Normalizing vectors to unit length (dividing by their L2 norm) is
  essential before computing cosine similarity
"""

# Unit vector (normalization)
unit_vector = v / np.linalg.norm(v)
print(f"Unit vector: {unit_vector}, magnitude: {np.linalg.norm(unit_vector)}")
```

### Cosine Similarity — The Most Used Metric in NLP/RAG

```py
def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """
    Measures the COSINE OF THE ANGLE between two vectors,
    ignoring their magnitude — only direction matters.
    Range: [-1, 1] where 1 = identical direction, -1 = opposite,
    0 = orthogonal (unrelated).
    
    This is THE metric for comparing text embeddings in RAG systems.
    """
    dot_product = np.dot(a, b)
    norm_a = np.linalg.norm(a)
    norm_b = np.linalg.norm(b)
    return dot_product / (norm_a * norm_b)

# Simulated word embeddings (toy example)
king = np.array([0.9, 0.1, 0.8, 0.2])
queen = np.array([0.85, 0.15, 0.75, 0.25])     # Similar to king
truck = np.array([0.1, 0.9, 0.05, 0.95])       # Very different

print(f"king · queen similarity: {cosine_similarity(king, queen):.4f}")
print(f"king · truck similarity: {cosine_similarity(king, truck):.4f}")

# Why cosine, not Euclidean distance, for embeddings?
# Embeddings often vary in magnitude based on factors unrelated to
# semantic meaning (e.g., word frequency). Cosine similarity normalizes
# this away, focusing purely on DIRECTION (semantic meaning) in the space.
```

### Matrix Operations

### Matrix Addition, Subtraction, Scalar Multiplication

```py
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

print(f"A + B =\n{A + B}")
print(f"A - B =\n{A - B}")
print(f"3 * A =\n{3 * A}")

# Element-wise (Hadamard) multiplication — NOT matrix multiplication
print(f"A ⊙ B (element-wise) =\n{A * B}")
```

### Matrix Multiplication

```py
A = np.array([[1, 2, 3],
             [4, 5, 6]])          # Shape (2, 3)
B = np.array([[7, 8],
             [9, 10],
             [11, 12]])           # Shape (3, 2)

"""
RULE: For A @ B to be valid, A's COLUMNS must equal B's ROWS.
(m × n) @ (n × p) = (m × p)

Here: (2×3) @ (3×2) = (2×2)
"""

C = A @ B
print(f"A @ B =\n{C}")
print(f"Result shape: {C.shape}")

# Manual computation of C[0,0] to build intuition:
# C[0,0] = (row 0 of A) · (column 0 of B)
#        = [1,2,3] · [7,9,11] = 1*7 + 2*9 + 3*11 = 7+18+33 = 58
print(f"\nManual C[0,0]: {A[0] @ B[:, 0]}")

"""
WHY THIS IS THE MOST IMPORTANT OPERATION IN DEEP LEARNING:

A single neural network layer computes:  output = input @ Weights + bias

If input is a batch of 32 samples, each with 784 features (flattened MNIST images),
and the layer has 128 neurons:

input:   (32, 784)
weights: (784, 128)
output = input @ weights → (32, 128)

Every forward pass through every layer of every network is built from
exactly this operation, repeated and composed with activation functions.
"""

batch_size, input_features, hidden_units = 32, 784, 128
input_batch = np.random.randn(batch_size, input_features)
weights = np.random.randn(input_features, hidden_units) * 0.01
bias = np.zeros(hidden_units)

layer_output = input_batch @ weights + bias    # Broadcasting handles bias
print(f"\nLayer output shape: {layer_output.shape}")   # (32, 128)
```

### Matrix Multiplication is NOT Commutative

```py
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

print(f"A @ B =\n{A @ B}")
print(f"B @ A =\n{B @ A}")
print(f"Equal? {np.array_equal(A @ B, B @ A)}")   # False!

"""
This matters in deep learning: the ORDER of matrix multiplication in a
network architecture (input @ W1 @ W2 vs W2 @ W1 @ input) produces
completely different results and must match the intended architecture exactly.
"""
```

### Transpose

```py
A = np.array([[1, 2, 3],
             [4, 5, 6]])     # Shape (2, 3)

A_T = A.T
print(f"A =\n{A}")
print(f"A^T =\n{A_T}")
print(f"A shape: {A.shape}, A^T shape: {A_T.shape}")

"""
WHY TRANSPOSE MATTERS IN ML:
- Converting between "samples as rows" and "samples as columns" conventions
- Computing X^T @ X — the basis of the normal equation in linear regression
- Self-attention: Q @ K^T computes similarity scores between all token pairs
- Gradient computations during backpropagation frequently involve transposes
  to align matrix dimensions correctly
"""

# Self-attention score computation (simplified) — uses transpose directly
seq_len, d_k = 4, 8
Q = np.random.randn(seq_len, d_k)    # Query vectors
K = np.random.randn(seq_len, d_k)    # Key vectors

attention_scores = Q @ K.T            # Shape (4, 4) — every token vs every token
print(f"\nAttention scores shape: {attention_scores.shape}")
print(attention_scores)
```

### Identity Matrix and Matrix Inverse

```py
# Identity matrix — the matrix equivalent of "1" (multiplying by it changes nothing)
I = np.eye(3)
print(f"Identity matrix:\n{I}")

A = np.array([[2, 0], [0, 2]])
print(f"A @ I =\n{A @ np.eye(2)}")   # Equals A

# Matrix inverse — the matrix equivalent of "1/x"
# A @ A_inverse = Identity

A = np.array([[4, 7], [2, 6]])
A_inv = np.linalg.inv(A)
print(f"A =\n{A}")
print(f"A^-1 =\n{A_inv}")
print(f"A @ A^-1 =\n{np.round(A @ A_inv, 10)}")   # Should be identity

"""
NOT ALL MATRICES HAVE AN INVERSE.
A matrix is INVERTIBLE (non-singular) only if its determinant is non-zero.
Singular matrices (det = 0) represent transformations that lose information
(e.g., collapse a 2D space into a line) — there's no way to "undo" them.
"""

singular_matrix = np.array([[1, 2], [2, 4]])    # Row 2 = 2 × Row 1
det = np.linalg.det(singular_matrix)
print(f"\nDeterminant of singular matrix: {det}")   # 0.0

try:
    np.linalg.inv(singular_matrix)
except np.linalg.LinAlgError as e:
    print(f"Cannot invert: {e}")

"""
WHY THIS MATTERS IN ML:
The Normal Equation for linear regression is:
    θ = (X^T X)^-1 X^T y

If X^T X is singular (happens with perfectly correlated/redundant features,
or more features than samples), this equation has NO solution — this is
exactly why regularization (Ridge regression adds λI before inverting) and
gradient descent (which doesn't require inversion) are used in practice.
"""
```

### Determinant

```py
A = np.array([[3, 8], [4, 6]])
det = np.linalg.det(A)
print(f"Determinant: {det:.4f}")    # 3*6 - 8*4 = -14

"""
GEOMETRIC MEANING:
The determinant represents how much a linear transformation
SCALES AREA (2D) or VOLUME (3D+).

det = 0   → transformation collapses space into a lower dimension
            (information is lost, matrix is singular/non-invertible)
|det| > 1 → transformation expands area/volume
|det| < 1 → transformation shrinks area/volume
det < 0   → transformation includes a "flip" (reflection)
"""

# Visualizing: a 2x2 identity has det=1 (no scaling)
print(f"Identity determinant: {np.linalg.det(np.eye(2))}")

# A matrix that doubles both dimensions scales area by 4x
scaling_matrix = np.array([[2, 0], [0, 2]])
print(f"2x scaling determinant: {np.linalg.det(scaling_matrix)}")   # 4.0
```

### Rank

```py
"""
RANK = the number of linearly independent rows (or columns) in a matrix.
It tells you the TRUE dimensionality of the information the matrix contains.
"""

full_rank = np.array([[1, 2], [3, 4]])
print(f"Full rank matrix rank: {np.linalg.matrix_rank(full_rank)}")   # 2

deficient_rank = np.array([[1, 2], [2, 4]])   # Row 2 = 2 × Row 1 (redundant)
print(f"Rank-deficient matrix rank: {np.linalg.matrix_rank(deficient_rank)}")   # 1

"""
WHY RANK MATTERS IN ML:
- Low-rank approximation is the basis of LoRA (Low-Rank Adaptation) for
  efficient LLM fine-tuning — instead of updating a full weight matrix,
  you learn a low-rank update that captures most of the useful change
  with far fewer parameters
- Feature redundancy in a dataset shows up as reduced rank in X^T X,
  signaling multicollinearity that can destabilize linear models
- SVD (covered next) is fundamentally about decomposing a matrix in
  terms of its rank structure
"""
```

### Eigenvalues and Eigenvectors

This is one of the most conceptually important topics in this chapter — eigenvectors describe directions that a transformation does not rotate, only scale.

```py
"""
DEFINITION: For a square matrix A, a vector v is an EIGENVECTOR with
EIGENVALUE λ if:

    A @ v = λ * v

In words: applying the transformation A to v produces the same vector v,
just scaled by λ. The DIRECTION doesn't change — only the magnitude.
"""

A = np.array([[4, 2],
             [1, 3]])

eigenvalues, eigenvectors = np.linalg.eig(A)
print(f"Eigenvalues: {eigenvalues}")
print(f"Eigenvectors (columns):\n{eigenvectors}")

# Verify: A @ v = λ * v for the first eigenvalue/eigenvector pair
v1 = eigenvectors[:, 0]
lambda1 = eigenvalues[0]

left_side = A @ v1
right_side = lambda1 * v1

print(f"\nA @ v1 = {left_side}")
print(f"λ1 * v1 = {right_side}")
print(f"Equal (within floating point tolerance)? {np.allclose(left_side, right_side)}")
```

### Geometric Intuition

```py
"""
Imagine A as a transformation that stretches/rotates space.
Most vectors, when transformed by A, change DIRECTION.
Eigenvectors are special — they only get STRETCHED, never rotated.

Think of stretching a rubber sheet: most points move in complicated
ways, but points along certain "axes" only slide further from or
closer to the origin — those axes are the eigenvector directions,
and how much they stretch is the eigenvalue.
"""

import matplotlib.pyplot as plt

A = np.array([[3, 1], [0, 2]])
eigenvalues, eigenvectors = np.linalg.eig(A)

# Generate points on a unit circle
theta = np.linspace(0, 2*np.pi, 100)
circle_points = np.array([np.cos(theta), np.sin(theta)])

# Transform the circle by A
transformed_points = A @ circle_points

fig, ax = plt.subplots(figsize=(7, 7))
ax.plot(circle_points[0], circle_points[1], label="Original circle", alpha=0.5)
ax.plot(transformed_points[0], transformed_points[1],
       label="Transformed by A (ellipse)", alpha=0.7)

# Plot eigenvector directions
for i in range(2):
    v = eigenvectors[:, i] * eigenvalues[i]
    ax.annotate("", xy=v, xytext=(0,0),
               arrowprops=dict(arrowstyle="->", color="red", lw=2))
    ax.text(v[0]*1.1, v[1]*1.1, f"λ={eigenvalues[i]:.2f}", color="red")

ax.set_xlim(-4, 4)
ax.set_ylim(-4, 4)
ax.axhline(0, color='gray', linewidth=0.5)
ax.axvline(0, color='gray', linewidth=0.5)
ax.set_aspect("equal")
ax.legend()
ax.set_title("Eigenvectors: Directions That Don't Rotate Under Transformation A")
plt.savefig("eigenvector_visualization.png", dpi=150)
plt.show()
```

### Eigenvalues/Eigenvectors in PCA

```py
"""
PCA (Principal Component Analysis) is the single most important practical
application of eigenvectors in classical ML.

THE CORE IDEA:
1. Compute the covariance matrix of your features
2. Find its eigenvectors — these are the PRINCIPAL COMPONENTS, the
   directions of maximum variance in your data
3. The corresponding eigenvalues tell you HOW MUCH variance each
   principal component explains
4. Project your data onto the top-k eigenvectors to reduce dimensions
   while preserving the most important information
"""

np.random.seed(42)

# Generate correlated 2D data
n_samples = 200
x = np.random.normal(0, 2, n_samples)
y = 1.5 * x + np.random.normal(0, 1, n_samples)   # y is correlated with x
data = np.column_stack([x, y])

# Step 1: Center the data (subtract the mean)
data_centered = data - data.mean(axis=0)

# Step 2: Compute the covariance matrix
cov_matrix = np.cov(data_centered.T)
print(f"Covariance matrix:\n{cov_matrix}")

# Step 3: Eigendecomposition of the covariance matrix
eigenvalues, eigenvectors = np.linalg.eig(cov_matrix)

# Sort by eigenvalue, descending (largest variance direction first)
sorted_indices = np.argsort(eigenvalues)[::-1]
eigenvalues = eigenvalues[sorted_indices]
eigenvectors = eigenvectors[:, sorted_indices]

print(f"\nEigenvalues (variance explained): {eigenvalues}")
print(f"Variance explained ratio: {eigenvalues / eigenvalues.sum()}")

# Step 4: Project data onto the first principal component (dimensionality reduction)
pc1 = eigenvectors[:, 0]
data_projected_1d = data_centered @ pc1

print(f"\nOriginal data shape: {data.shape}")
print(f"Projected (1D) data shape: {data_projected_1d.shape}")

# Visualize
fig, ax = plt.subplots(figsize=(8, 8))
ax.scatter(data_centered[:, 0], data_centered[:, 1], alpha=0.4, label="Data")

for i, (eigval, eigvec) in enumerate(zip(eigenvalues, eigenvectors.T)):
    scale = np.sqrt(eigval) * 2
    ax.annotate("", xy=eigvec*scale, xytext=(0,0),
               arrowprops=dict(arrowstyle="->", color="red" if i==0 else "orange", lw=3))
    ax.text(eigvec[0]*scale*1.1, eigvec[1]*scale*1.1,
           f"PC{i+1} ({eigenvalues[i]/eigenvalues.sum():.1%} variance)",
           fontsize=10, color="red" if i==0 else "orange")

ax.set_aspect("equal")
ax.set_title("PCA: Principal Components are Eigenvectors of the Covariance Matrix")
ax.legend()
plt.savefig("pca_eigenvectors.png", dpi=150)
plt.show()
```

### Singular Value Decomposition (SVD)

```py
"""
SVD generalizes eigendecomposition to ANY matrix (not just square ones).

Any matrix A (m × n) can be decomposed as:

    A = U @ Σ @ V^T

where:
  U   (m × m) — orthogonal matrix, columns are "left singular vectors"
  Σ   (m × n) — diagonal matrix of "singular values" (non-negative, sorted descending)
  V^T (n × n) — orthogonal matrix, rows are "right singular vectors"
"""

A = np.array([[3, 1, 1],
             [-1, 3, 1]])    # Shape (2, 3) — NOT square, eigendecomposition doesn't apply

U, S, Vt = np.linalg.svd(A)

print(f"A shape: {A.shape}")
print(f"U shape: {U.shape}")     # (2, 2)
print(f"S (singular values): {S}")
print(f"Vt shape: {Vt.shape}")   # (3, 3)

# Reconstruct A from its SVD components (need to pad S into the right shape)
Sigma = np.zeros((A.shape[0], A.shape[1]))
np.fill_diagonal(Sigma, S)
A_reconstructed = U @ Sigma @ Vt
print(f"\nReconstructed A:\n{np.round(A_reconstructed, 10)}")
print(f"Matches original? {np.allclose(A, A_reconstructed)}")


"""
WHERE SVD APPEARS IN AI/ML:

1. PCA — can be computed via SVD directly on the data matrix (more
   numerically stable than eigendecomposition of the covariance matrix)

2. Recommender systems — Matrix factorization (collaborative filtering)
   decomposes a user-item rating matrix into low-rank user and item
   factor matrices, essentially a truncated SVD

3. LoRA (Low-Rank Adaptation) for LLM fine-tuning — the core insight is
   that weight UPDATES during fine-tuning have low "intrinsic rank,"
   so they can be approximated by two small matrices (inspired directly
   by truncated SVD)

4. Image compression — keeping only the top-k singular values/vectors
   reconstructs an approximate image using far less data

5. Noise reduction — small singular values often correspond to noise;
   truncating them produces a cleaner signal
"""

# Demonstrating low-rank approximation (the LoRA/compression insight)
np.random.seed(0)
original_matrix = np.random.randn(100, 50)

U, S, Vt = np.linalg.svd(original_matrix, full_matrices=False)

print(f"\nFull matrix size: {original_matrix.size} numbers")

for k in [5, 10, 25, 50]:
    # Keep only the top k singular values/vectors
    A_approx = U[:, :k] @ np.diag(S[:k]) @ Vt[:k, :]
    
    error = np.linalg.norm(original_matrix - A_approx) / np.linalg.norm(original_matrix)
    
    # Parameters needed for the low-rank approximation
    params_full = original_matrix.size
    params_lowrank = U[:, :k].size + S[:k].size + Vt[:k, :].size
    
    print(f"k={k:3d} | reconstruction error: {error:.4f} | "
          f"params: {params_lowrank} ({params_lowrank/params_full:.1%} of full)")
```

### Linear Algebra Implementation From Scratch

```py
class Vector:
    """Pure Python vector implementation for deep understanding"""
    
    def __init__(self, components: list):
        self.components = list(components)
    
    def __add__(self, other):
        return Vector([a + b for a, b in zip(self.components, other.components)])
    
    def __sub__(self, other):
        return Vector([a - b for a, b in zip(self.components, other.components)])
    
    def __mul__(self, scalar):
        return Vector([c * scalar for c in self.components])
    
    def dot(self, other) -> float:
        return sum(a * b for a, b in zip(self.components, other.components))
    
    def norm(self) -> float:
        return sum(c**2 for c in self.components) ** 0.5
    
    def normalize(self) -> "Vector":
        n = self.norm()
        return Vector([c / n for c in self.components])
    
    def cosine_similarity(self, other) -> float:
        return self.dot(other) / (self.norm() * other.norm())
    
    def __repr__(self):
        return f"Vector({self.components})"


class Matrix:
    """Pure Python matrix implementation for deep understanding"""
    
    def __init__(self, rows: list):
        self.rows = rows
        self.n_rows = len(rows)
        self.n_cols = len(rows[0]) if rows else 0
    
    def __add__(self, other) -> "Matrix":
        result = [[self.rows[i][j] + other.rows[i][j]
                  for j in range(self.n_cols)]
                 for i in range(self.n_rows)]
        return Matrix(result)
    
    def transpose(self) -> "Matrix":
        result = [[self.rows[i][j] for i in range(self.n_rows)]
                 for j in range(self.n_cols)]
        return Matrix(result)
    
    def multiply(self, other: "Matrix") -> "Matrix":
        """Standard matrix multiplication — O(n³) naive implementation"""
        if self.n_cols != other.n_rows:
            raise ValueError(
                f"Cannot multiply {self.n_rows}x{self.n_cols} "
                f"by {other.n_rows}x{other.n_cols}"
            )
        
        result = [[0.0] * other.n_cols for _ in range(self.n_rows)]
        
        for i in range(self.n_rows):
            for j in range(other.n_cols):
                for k in range(self.n_cols):
                    result[i][j] += self.rows[i][k] * other.rows[k][j]
        
        return Matrix(result)
    
    def determinant_2x2(self) -> float:
        """Determinant for a 2x2 matrix only"""
        if self.n_rows != 2 or self.n_cols != 2:
            raise ValueError("This method only supports 2x2 matrices")
        return self.rows[0][0]*self.rows[1][1] - self.rows[0][1]*self.rows[1][0]
    
    def __repr__(self):
        return "\n".join(str(row) for row in self.rows)


# Verify against NumPy
v1 = Vector([1, 2, 3])
v2 = Vector([4, 5, 6])
print(f"Manual dot product: {v1.dot(v2)}")
print(f"NumPy dot product: {np.dot([1,2,3], [4,5,6])}")

m1 = Matrix([[1, 2], [3, 4]])
m2 = Matrix([[5, 6], [7, 8]])
print(f"\nManual matrix multiply:\n{m1.multiply(m2)}")
print(f"\nNumPy matrix multiply:\n{np.array([[1,2],[3,4]]) @ np.array([[5,6],[7,8]])}")
```

### Common Mistakes

### Confusing Element-wise and Matrix Multiplication

```py
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# These produce DIFFERENT results
print(f"Element-wise (A * B):\n{A * B}")   # Hadamard product
print(f"Matrix mult (A @ B):\n{A @ B}")    # True matrix multiplication
```

### Dimension Mismatch Errors

```py
A = np.array([[1, 2, 3]])      # Shape (1, 3)
B = np.array([[1, 2, 3]])      # Shape (1, 3)

try:
    result = A @ B    # (1,3) @ (1,3) — invalid! Inner dimensions don't match
except ValueError as e:
    print(f"Error: {e}")

# Fix: transpose one of them
result = A @ B.T      # (1,3) @ (3,1) = (1,1) — valid
print(f"Fixed: {result}")
```

### Forgetting That Matrix Multiplication Is Not Commutative

```py
A = np.array([[1, 0], [0, 0]])    # Projects onto x-axis
B = np.array([[0, 0], [0, 1]])    # Projects onto y-axis

print(f"A @ B =\n{A @ B}")    # [[0,0],[0,0]]
print(f"B @ A =\n{B @ A}")    # [[0,0],[0,0]]
# (this particular example happens to commute, but in general it does not —
#  always verify rather than assume)
```

### Interview Questions

### Beginner Level

What is the geometric meaning of the dot product?

The dot product of two vectors equals the product of their magnitudes times the cosine of the angle between them: a·b = |a||b|cos(θ). A positive dot product means the vectors point in roughly the same direction; zero means they are perpendicular (orthogonal); negative means they point in roughly opposite directions. In ML, this makes the dot product a natural measure of similarity or alignment between vectors.

Why must matrix dimensions be compatible for multiplication, and what is the rule?

For matrix multiplication A @ B to be valid, the number of columns in A must equal the number of rows in B. This is because each element of the result is computed as a dot product between a row of A and a column of B — these vectors must have the same length to take a dot product. The resulting matrix has shape (rows of A, columns of B).

What does it mean for a matrix to be singular, and why does it matter?

A singular matrix has a determinant of zero and therefore has no inverse. Geometrically, it represents a transformation that collapses space into a lower dimension, losing information irreversibly — there's no way to "undo" the transformation. In ML, this matters because certain formulas (like the closed-form solution to linear regression) require matrix inversion; if the relevant matrix is singular (often due to perfectly correlated or redundant features), the formula breaks down, which is part of why regularization and iterative methods like gradient descent are preferred in practice.

### Intermediate Level

Explain eigenvalues and eigenvectors, and connect them directly to PCA.

An eigenvector of a matrix A is a vector that, when transformed by A, only changes in magnitude (scaled by the eigenvalue) but not in direction: A @ v = λv. In PCA, you compute the covariance matrix of your features, then find its eigenvectors — these represent the directions in feature space along which the data varies the most. The eigenvalues quantify exactly how much variance lies along each direction. By keeping only the eigenvectors with the largest eigenvalues (the "principal components"), you can project high-dimensional data onto a lower-dimensional subspace while retaining as much of the original variance/information as possible.

Why is cosine similarity preferred over Euclidean distance for comparing text embeddings?

Embedding magnitude often reflects factors unrelated to semantic meaning — such as token frequency, sentence length, or training artifacts — while the direction of an embedding vector in the high-dimensional space tends to capture the actual semantic content. Cosine similarity normalizes out magnitude entirely (it only depends on the angle between vectors), making it a purer measure of semantic similarity. Euclidean distance is sensitive to magnitude, so two semantically similar texts that happen to produce embeddings of different lengths/magnitudes might appear artificially "far apart" under Euclidean distance even though their direction (meaning) is nearly identical.

What is the relationship between SVD and PCA?

PCA can be computed in two mathematically equivalent ways: (1) eigendecomposition of the covariance matrix of the (centered) data, or (2) directly via SVD of the centered data matrix itself. The right singular vectors (V) from the SVD of the data matrix correspond exactly to the eigenvectors of the covariance matrix, and the squared singular values relate directly to the eigenvalues (variance explained). SVD is generally preferred in practice because it is more numerically stable — computing the covariance matrix explicitly and then eigendecomposing it can amplify floating-point errors, especially when features have very different scales.

### Advanced Level

Explain the mathematical insight behind LoRA (Low-Rank Adaptation) for LLM fine-tuning, in terms of linear algebra.

When fine-tuning a large pretrained weight matrix W (which might be enormous, e.g., 4096×4096), the change needed to adapt it to a new task, ΔW, is empirically found to have a low "intrinsic rank" — meaning it can be well-approximated by the product of two much smaller matrices: ΔW ≈ B @ A, where B is (4096 × r) and A is (r × 4096) for some small rank r (e.g., 8 or 16). This is directly inspired by the truncated SVD insight: any matrix can be approximated by keeping only its top-r singular values/vectors, dramatically reducing the number of parameters needed (4096×r + r×4096 versus 4096×4096) while preserving most of the useful information in the update. LoRA freezes the original W and only trains the small A and B matrices, achieving fine-tuning quality close to full fine-tuning at a tiny fraction of the trainable parameters and memory cost.

### Practical Exercises

Exercise 1: By hand, compute the dot product, both vectors' L2 norms, and the cosine similarity between v1=[1,2,2] and v2=[2,1,2]. Verify your answer with NumPy.

Exercise 2: Given a 3×3 matrix of your choosing, compute its determinant, rank, and (if invertible) its inverse by hand using cofactor expansion, then verify with np.linalg.inv().

Exercise 3: Implement PCA from scratch (using only NumPy's eigendecomposition functions, not sklearn.decomposition.PCA) and apply it to reduce a synthetic 5-dimensional dataset to 2 dimensions. Plot the variance explained by each component.

Exercise 4: Implement a simple recommender system using truncated SVD: given a sparse user-item rating matrix (with many missing entries treated as 0), decompose it, reconstruct an approximation using only the top-k singular values, and use the reconstructed matrix to recommend items the user hasn't rated yet.

Exercise 5: Write a function that takes two batches of sentence embeddings and returns the full pairwise cosine similarity matrix, entirely vectorized (no loops), and use it to find the most similar sentence pair in a small corpus.

### Mini Project: Semantic Search Engine Using Pure Linear Algebra

```py
# semantic_search_linalg.py
# A complete semantic search engine built entirely from linear algebra
# primitives covered in this chapter — no external embedding/vector DB library

import numpy as np
from typing import List, Tuple, Dict
from dataclasses import dataclass


@dataclass
class SearchResult:
    text: str
    score: float
    index: int


class SimpleEmbedder:
    """
    A toy embedder using TF-IDF + random projection.
    Demonstrates that even a basic linear-algebra-based embedder
    can power real semantic search — production systems just use
    a neural network to LEARN the embedding instead.
    """
    
    def __init__(self, embedding_dim: int = 32, seed: int = 42):
        self.embedding_dim = embedding_dim
        self.vocabulary: Dict[str, int] = {}
        self.idf: np.ndarray = None
        self.rng = np.random.default_rng(seed)
        self.projection_matrix: np.ndarray = None
    
    def fit(self, documents: List[str]) -> "SimpleEmbedder":
        """Build vocabulary and IDF weights from a corpus"""
        # Build vocabulary
        all_words = set()
        for doc in documents:
            all_words.update(doc.lower().split())
        self.vocabulary = {word: idx for idx, word in enumerate(sorted(all_words))}
        
        vocab_size = len(self.vocabulary)
        
        # Compute IDF (inverse document frequency)
        doc_freq = np.zeros(vocab_size)
        for doc in documents:
            words_in_doc = set(doc.lower().split())
            for word in words_in_doc:
                doc_freq[self.vocabulary[word]] += 1
        
        n_docs = len(documents)
        self.idf = np.log(n_docs / (doc_freq + 1)) + 1
        
        # Random projection matrix — projects sparse TF-IDF vectors
        # into a dense lower-dimensional space (like a simple learned embedding)
        self.projection_matrix = self.rng.normal(
            0, 1/np.sqrt(self.embedding_dim),
            size=(vocab_size, self.embedding_dim)
        )
        
        return self
    
    def _tfidf_vector(self, text: str) -> np.ndarray:
        """Compute TF-IDF vector for a single text"""
        words = text.lower().split()
        vocab_size = len(self.vocabulary)
        tf = np.zeros(vocab_size)
        
        for word in words:
            if word in self.vocabulary:
                tf[self.vocabulary[word]] += 1
        
        if len(words) > 0:
            tf = tf / len(words)   # Normalize by document length
        
        return tf * self.idf
    
    def embed(self, text: str) -> np.ndarray:
        """Convert text to a dense embedding vector via linear projection"""
        tfidf_vec = self._tfidf_vector(text)
        # This is a MATRIX-VECTOR MULTIPLICATION — the core linear algebra operation
        dense_embedding = tfidf_vec @ self.projection_matrix
        return dense_embedding
    
    def embed_batch(self, texts: List[str]) -> np.ndarray:
        """Embed multiple texts at once — returns a matrix"""
        return np.array([self.embed(text) for text in texts])


class SemanticSearchEngine:
    """
    A complete semantic search engine.
    Demonstrates: vector normalization, matrix-vector multiplication
    for batch similarity, and top-k retrieval via sorting.
    """
    
    def __init__(self, embedder: SimpleEmbedder):
        self.embedder = embedder
        self.documents: List[str] = []
        self.embeddings: np.ndarray = None       # Shape (n_docs, embedding_dim)
        self.normalized_embeddings: np.ndarray = None
    
    def index(self, documents: List[str]) -> None:
        """Build the search index from a corpus of documents"""
        self.documents = documents
        self.embedder.fit(documents)
        self.embeddings = self.embedder.embed_batch(documents)
        
        # Pre-normalize all document embeddings to unit length
        # This makes cosine similarity reduce to a simple dot product at query time
        norms = np.linalg.norm(self.embeddings, axis=1, keepdims=True)
        norms[norms == 0] = 1   # Avoid division by zero for empty documents
        self.normalized_embeddings = self.embeddings / norms
        
        print(f"Indexed {len(documents)} documents "
              f"into {self.embedder.embedding_dim}-dimensional space")
    
    def search(self, query: str, top_k: int = 3) -> List[SearchResult]:
        """
        Search for the most semantically similar documents to a query.
        
        Core operation: a SINGLE MATRIX-VECTOR MULTIPLICATION computes
        similarity against ALL documents simultaneously.
        """
        query_embedding = self.embedder.embed(query)
        
        query_norm = np.linalg.norm(query_embedding)
        if query_norm == 0:
            return []
        normalized_query = query_embedding / query_norm
        
        # THIS LINE is the entire search algorithm:
        # matrix (n_docs, dim) @ vector (dim,) = vector (n_docs,) of similarities
        similarities = self.normalized_embeddings @ normalized_query
        
        # Get top-k indices, sorted by similarity descending
        top_indices = np.argsort(similarities)[::-1][:top_k]
        
        results = [
            SearchResult(
                text=self.documents[idx],
                score=float(similarities[idx]),
                index=int(idx)
            )
            for idx in top_indices
        ]
        
        return results
    
    def search_batch(self, queries: List[str], top_k: int = 3
                     ) -> List[List[SearchResult]]:
        """
        Search for multiple queries at once — demonstrates that batch
        similarity is a single MATRIX-MATRIX multiplication.
        """
        query_embeddings = self.embedder.embed_batch(queries)
        
        norms = np.linalg.norm(query_embeddings, axis=1, keepdims=True)
        norms[norms == 0] = 1
        normalized_queries = query_embeddings / norms
        
        # Matrix @ Matrix.T = full similarity matrix between
        # ALL queries and ALL documents in one operation
        similarity_matrix = normalized_queries @ self.normalized_embeddings.T
        # Shape: (n_queries, n_documents)
        
        all_results = []
        for i, query in enumerate(queries):
            similarities = similarity_matrix[i]
            top_indices = np.argsort(similarities)[::-1][:top_k]
            results = [
                SearchResult(
                    text=self.documents[idx],
                    score=float(similarities[idx]),
                    index=int(idx)
                )
                for idx in top_indices
            ]
            all_results.append(results)
        
        return all_results
    
    def find_duplicate_clusters(self, threshold: float = 0.95
                                ) -> List[List[int]]:
        """
        Find groups of near-duplicate documents using the
        full pairwise similarity matrix and the matrix's symmetry.
        """
        # Full pairwise similarity matrix: (n_docs, n_docs)
        similarity_matrix = self.normalized_embeddings @ self.normalized_embeddings.T
        
        n = len(self.documents)
        visited = set()
        clusters = []
        
        for i in range(n):
            if i in visited:
                continue
            
            cluster = [i]
            for j in range(i+1, n):
                if j not in visited and similarity_matrix[i, j] >= threshold:
                    cluster.append(j)
                    visited.add(j)
            
            if len(cluster) > 1:
                clusters.append(cluster)
            visited.add(i)
        
        return clusters
    
    def explained_variance_analysis(self) -> Dict:
        """
        Use SVD/PCA on the embedding matrix to understand how much
        of the variance in the document collection is captured by
        the top dimensions — useful for choosing embedding size.
        """
        centered = self.embeddings - self.embeddings.mean(axis=0)
        U, S, Vt = np.linalg.svd(centered, full_matrices=False)
        
        variance_explained = (S ** 2) / np.sum(S ** 2)
        cumulative_variance = np.cumsum(variance_explained)
        
        return {
            "singular_values": S,
            "variance_explained_per_dim": variance_explained,
            "cumulative_variance": cumulative_variance,
            "dims_for_90pct_variance": int(np.argmax(cumulative_variance >= 0.90) + 1)
        }


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    
    documents = [
        "Transformers use self-attention mechanisms for sequence modeling",
        "BERT is a bidirectional transformer model for language understanding",
        "GPT models are autoregressive transformers for text generation",
        "Convolutional neural networks excel at image classification tasks",
        "CNNs use convolutional filters to detect visual patterns in images",
        "ResNet introduced skip connections to train very deep networks",
        "Random forests combine many decision trees for robust predictions",
        "Gradient boosting builds trees sequentially to correct errors",
        "Support vector machines find optimal decision boundaries",
        "K-means clustering groups data points by minimizing within cluster variance",
        "Self attention computes weighted relationships between all tokens",
        "Image classification with deep convolutional networks achieves high accuracy",
    ]
    
    print("=" * 60)
    print("  SEMANTIC SEARCH ENGINE (Pure Linear Algebra)")
    print("=" * 60)
    
    embedder = SimpleEmbedder(embedding_dim=24, seed=42)
    engine = SemanticSearchEngine(embedder)
    engine.index(documents)
    
    # Single query search
    queries = [
        "How does attention work in neural networks?",
        "What algorithms are good for image recognition?",
        "Tree-based machine learning methods"
    ]
    
    for query in queries:
        print(f"\nQuery: '{query}'")
        print("-" * 60)
        results = engine.search(query, top_k=3)
        for rank, result in enumerate(results, 1):
            print(f"  {rank}. [{result.score:.4f}] {result.text}")
    
    # Batch search demonstration
    print(f"\n{'='*60}")
    print("  BATCH SEARCH (single matrix multiplication for all queries)")
    print(f"{'='*60}")
    batch_results = engine.search_batch(queries, top_k=2)
    for query, results in zip(queries, batch_results):
        print(f"\n'{query[:40]}...'")
        for result in results:
            print(f"  [{result.score:.4f}] {result.text[:50]}")
    
    # Variance analysis using SVD
    print(f"\n{'='*60}")
    print("  EMBEDDING SPACE VARIANCE ANALYSIS (via SVD)")
    print(f"{'='*60}")
    analysis = engine.explained_variance_analysis()
    print(f"Singular values: {np.round(analysis['singular_values'], 3)}")
    print(f"Cumulative variance explained: "
          f"{np.round(analysis['cumulative_variance'], 3)}")
    print(f"Dimensions needed for 90% variance: "
          f"{analysis['dims_for_90pct_variance']} "
          f"(out of {embedder.embedding_dim} total)")
```

### Chapter Summary

- Scalars, vectors, matrices, and tensors form a hierarchy of mathematical objects by dimensionality (rank 0, 1, 2, ≥3 respectively)

- The dot product measures alignment between vectors and underlies cosine similarity, the standard metric for comparing embeddings

- Matrix multiplication (m×n) @ (n×p) = (m×p) is the core operation of every neural network layer — order matters, it is not commutative

- A matrix's determinant indicates how it scales area/volume; zero determinant means the matrix is singular (non-invertible) and loses information

- Eigenvectors are directions a transformation only scales, never rotates; their eigenvalues quantify the scaling — this is the mathematical foundation of PCA

- SVD generalizes eigendecomposition to any matrix and underlies PCA, recommender systems, and LoRA fine-tuning

- Low-rank approximation (keeping only the largest singular values) trades a small amount of accuracy for large reductions in parameters/storage — the exact insight behind LoRA

- Batch similarity computation (comparing many queries against many documents at once) reduces to a single matrix multiplication, which is why vectorized linear algebra is foundational to efficient ML systems

### Cheat Sheet

```py
import numpy as np

# Vectors
v.dot(v2) / v @ v2          # Dot product
np.linalg.norm(v)            # L2 norm
v / np.linalg.norm(v)        # Unit vector
(a @ b) / (norm(a)*norm(b))  # Cosine similarity

# Matrices
A @ B                        # Matrix multiplication
A * B                        # Element-wise multiplication
A.T                           # Transpose
np.linalg.inv(A)             # Inverse
np.linalg.det(A)             # Determinant
np.linalg.matrix_rank(A)     # Rank

# Eigendecomposition
eigenvalues, eigenvectors = np.linalg.eig(A)
# A @ v = λ * v   for each (λ, v) pair

# SVD
U, S, Vt = np.linalg.svd(A)
# A = U @ diag(S) @ Vt
# Low-rank approx: A_k = U[:,:k] @ diag(S[:k]) @ Vt[:k,:]

# Key shape rule
# (m, n) @ (n, p) = (m, p)   — inner dimensions must match
```

### Revision Notes

- Dot product: a·b = |a||b|cos(θ) — positive=similar direction, 0=orthogonal, negative=opposite

- Matrix mult shape rule: inner dimensions must match; result takes outer dimensions

- A @ B ≠ B @ A in general — order matters

- det(A) = 0 → singular → no inverse → transformation loses information

- Eigenvector: Av = λv — direction unchanged, only scaled by λ

- PCA = eigendecomposition of the covariance matrix (or equivalently, SVD of centered data)

- SVD: A = UΣV^T — works for ANY matrix, not just square ones

- Low-rank approximation (top-k singular values) = compression with minimal information loss

- LoRA fine-tuning is directly inspired by the low-rank approximation insight from SVD

- Cosine similarity > Euclidean distance for embeddings because magnitude often carries no semantic meaning

### Further Reading

- 3Blue1Brown — Essence of Linear Algebra (YouTube series): Best visual intuition resource available, free

- MIT 18.06 Linear Algebra (Gilbert Strang), free on MIT OpenCourseWare

- NumPy Linear Algebra Docs: https://numpy.org/doc/stable/reference/routines.linalg.html

- "Mathematics for Machine Learning" (free book): https://mml-book.github.io/

- LoRA Paper (Hu et al., 2021): https://arxiv.org/abs/2106.09685

### Assignment

Build a Complete PCA-and-SVD-Based Image Compression Tool:

- Load a grayscale image as a 2D NumPy array (matrix)

- Implement SVD-based compression: decompose the image matrix, then reconstruct it using only the top-k singular values for several values of k (e.g., 5, 20, 50, 100)

- Compute and plot the compression ratio (storage needed for top-k approximation vs. original) against the reconstruction error for each k

- Compute and plot the cumulative variance explained as a function of k, and identify the "elbow point" where additional components provide diminishing returns

- Apply the same SVD-based dimensionality reduction technique to a tabular dataset (e.g., a dataset with 50+ numeric features), reduce it to 2D using PCA, and visualize the result colored by class label

- Write up a short comparison: how does the "intrinsic rank" concept from this chapter explain why both image compression and PCA work, despite being applied to very different types of data

