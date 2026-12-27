---
lesson_id: AIML-ENGINEER-CH04-L09
title: "Support Vector Machines (SVM)"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 46
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-45-support-vector-machines-svm"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Support Vector Machines (SVM)

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the geometric intuition behind SVMs and maximum margin classification

- Derive the SVM optimization objective mathematically

- Explain the soft margin and the role of the C parameter

- Understand the kernel trick and how it enables non-linear classification

- Implement SVM from scratch using gradient descent

- Use scikit-learn's SVM implementation for classification and regression

- Tune SVM hyperparameters effectively

- Know exactly when to use SVM and when to prefer other algorithms

- Answer every SVM interview question with depth and precision

### Introduction

Support Vector Machines are one of the most elegant and mathematically rigorous algorithms in machine learning. Before deep learning dominated, SVMs were the state of the art for image classification, text categorization, bioinformatics, and nearly every structured prediction task. Understanding them deeply still matters in 2026 for three reasons.

First, SVMs remain competitive on small to medium datasets where neural networks overfit without massive regularization effort. Second, the mathematical ideas behind SVMs — margin maximization, duality, kernel methods — appear throughout modern ML theory and in the foundation of neural network generalization theory. Third, every serious ML interview tests SVM understanding because it reveals whether a candidate can reason about geometry, optimization, and statistics simultaneously.

This chapter builds SVMs from geometric intuition to mathematical derivation to practical implementation, giving you both the theoretical depth for interviews and the practical knowledge for production use.

### The Classification Problem

Before introducing SVMs, establish the problem clearly. Given a training dataset of labeled points:

```py
{(x₁, y₁), (x₂, y₂), ..., (xₙ, yₙ)}

where xᵢ ∈ ℝᵈ  (d-dimensional feature vector)
      yᵢ ∈ {-1, +1}  (binary class label)
```

The goal is to find a decision boundary — a hyperplane in d-dimensional space — that correctly separates the two classes and generalizes well to unseen data.

For two-dimensional data this is a line. For three dimensions it is a plane. For d dimensions it is a hyperplane defined by:

w·x + b = 0

where w ∈ ℝᵈ  is the normal vector (perpendicular to the hyperplane)
      b ∈ ℝ    is the bias (shifts the hyperplane)

A point x is classified as:

- Class +1 if w·x + b > 0

- Class -1 if w·x + b < 0

### The Maximal Margin Classifier

### Why Maximum Margin?

Given two linearly separable classes, infinitely many hyperplanes correctly separate them. Which one should we choose?

```py
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs, make_moons, make_circles
from sklearn.svm import SVC, SVR, LinearSVC
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.model_selection import GridSearchCV, cross_val_score
from sklearn.metrics import classification_report
import warnings
warnings.filterwarnings("ignore")

# Visualize the infinite-separating-hyperplanes problem
np.random.seed(42)
X_sep, y_sep = make_blobs(n_samples=40, centers=2,
                            cluster_std=0.8, random_state=42)
y_sep = 2 * y_sep - 1   # Convert to {-1, +1}

print("The core question of linear classification:")
print("Infinitely many hyperplanes separate two linearly separable classes.")
print("Which one generalizes best to new data?")
print()
print("SVM's answer: The one with MAXIMUM MARGIN from both classes.")
print("Intuition: The further the boundary is from all training points,")
print("the more robust it is to small perturbations in new data.")
```

The SVM answer is geometrically compelling: choose the hyperplane that maximizes the margin — the distance from the decision boundary to the nearest training points on either side.

The nearest training points to the decision boundary are called support vectors. They are the only training points that matter — all other points could be removed and the solution would not change. This is what makes SVMs memory-efficient and robust.

### Geometric Margin

For a hyperplane w·x + b = 0, the signed distance from a point xᵢ to the hyperplane is:

γᵢ = yᵢ(w·xᵢ + b) / ||w||

where ||w|| = √(w₁² + w₂² + ... + wᵈ²) is the L2 norm of w

The margin is twice the minimum signed distance across all training points:

Margin = 2 / ||w||

(derived by setting the canonical margin: yᵢ(w·xᵢ + b) ≥ 1 for all i)

### The Hard Margin SVM Optimization Problem

Maximizing the margin is equivalent to minimizing ||w||. With the canonical constraint that no point falls within the margin:

Minimize:    (1/2) ||w||²          (equivalent to maximizing margin = 2/||w||)
Subject to:  yᵢ(w·xᵢ + b) ≥ 1    for all i = 1, ..., n

This is a convex quadratic programming problem with linear constraints. It has a unique global optimum — no local minima, which is a major theoretical advantage over neural networks.

```py
def visualize_svm_margin(X, y, title="SVM Maximum Margin"):
    """
    Train a hard-margin SVM and visualize the decision boundary,
    margin bands, and support vectors.
    """
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    # C=1e6 approximates hard margin (very high penalty for violations)
    svm = SVC(kernel="linear", C=1e6)
    svm.fit(X_scaled, y)

    # Decision boundary parameters
    w = svm.coef_[0]
    b = svm.intercept_[0]
    margin = 2 / np.linalg.norm(w)

    print(f"\n{title}")
    print(f"  Weight vector w:     {w.round(4)}")
    print(f"  Bias b:              {b:.4f}")
    print(f"  ||w|| (norm):        {np.linalg.norm(w):.4f}")
    print(f"  Margin (2/||w||):    {margin:.4f}")
    print(f"  Support vectors:     {svm.n_support_} (per class)")
    print(f"  Total support vec:   {svm.support_vectors_.shape[0]}")

    return svm, w, b, margin, scaler


svm_model, w, b, margin, scaler = visualize_svm_margin(X_sep, y_sep)
```

### The Soft Margin SVM

### Why Hard Margin Fails in Practice

The hard margin SVM requires the data to be perfectly linearly separable — a condition almost never met in real data. Even if classes are fundamentally separable, a single outlier or mislabeled point makes the problem infeasible.

# Demonstrate hard margin failure with overlapping data
np.random.seed(42)
X_overlap, y_overlap = make_blobs(n_samples=80, centers=2,
                                   cluster_std=2.0, random_state=0)
y_overlap = 2 * y_overlap - 1

print("Hard Margin SVM on overlapping data:")
print("  With cluster_std=2.0, classes overlap — hard margin fails.")
print("  Solution: Allow some violations with a penalty → Soft Margin SVM")

### Introducing Slack Variables

The soft margin SVM introduces slack variables ξᵢ ≥ 0 for each training point. A slack variable measures how much a point violates the margin:

ξᵢ = 0         → point is correctly classified outside the margin (no violation)
0 < ξᵢ ≤ 1     → point is inside the margin but correctly classified
ξᵢ > 1         → point is misclassified

### The Soft Margin Optimization Problem

Minimize:    (1/2)||w||² + C × Σᵢ ξᵢ
Subject to:  yᵢ(w·xᵢ + b) ≥ 1 - ξᵢ    for all i
             ξᵢ ≥ 0                       for all i

Where C > 0 is the regularization hyperparameter

This is the most important equation in SVM theory. It balances two competing objectives:

- Maximize margin (minimize ||w||²) → better generalization

- Minimize violations (minimize Σξᵢ) → fit the training data

The parameter C controls this tradeoff.

### Understanding the C Parameter

```py
def demonstrate_C_effect(X, y):
    """
    Show how C controls the bias-variance tradeoff in SVM.

    Small C  → Large margin, more violations allowed (high bias, low variance)
               Underfits — prioritizes generalization over training accuracy
               Many support vectors

    Large C  → Small margin, few violations allowed (low bias, high variance)
               Overfits — prioritizes training accuracy over generalization
               Few support vectors (pushes toward hard margin)
    """
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    C_values = [0.001, 0.1, 1.0, 10.0, 1000.0]

    print("Effect of C Parameter on SVM:")
    print("=" * 65)
    print(f"{'C Value':<12} {'Train Acc':<12} {'Val Acc':<12} "
          f"{'Support Vecs':<15} {'Margin Width'}")
    print("-" * 65)

    from sklearn.model_selection import train_test_split
    X_train, X_val, y_train, y_val = train_test_split(
        X_scaled, y, test_size=0.3, random_state=42
    )

    for C in C_values:
        svm = SVC(kernel="linear", C=C)
        svm.fit(X_train, y_train)

        train_acc = svm.score(X_train, y_train)
        val_acc   = svm.score(X_val, y_val)
        n_sv      = svm.support_vectors_.shape[0]
        w_norm    = np.linalg.norm(svm.coef_[0])
        margin    = 2 / w_norm if w_norm > 0 else float('inf')

        bias_var = ""
        if C <= 0.01:
            bias_var = "← High Bias (underfit)"
        elif C >= 100:
            bias_var = "← High Variance (overfit)"
        elif 0.1 <= C <= 10:
            bias_var = "← Balanced region"

        print(f"{C:<12} {train_acc:<12.4f} {val_acc:<12.4f} "
              f"{n_sv:<15} {margin:.4f}  {bias_var}")

    print(f"\nKey insight:")
    print(f"  C → 0:   Soft margin → maximize margin → underfits")
    print(f"  C → ∞:   Hard margin → minimize violations → overfits")
    print(f"  Optimal C found via cross-validation")


demonstrate_C_effect(X_overlap, y_overlap)
```

### The Hinge Loss Interpretation

The soft margin SVM can be understood through its loss function — hinge loss:

L(xᵢ, yᵢ) = max(0, 1 - yᵢ(w·xᵢ + b))

Hinge loss is:
  0    when point is correctly classified with margin ≥ 1
  > 0  when point violates the margin

The full SVM objective in terms of hinge loss:

Minimize: λ||w||² + (1/n) Σᵢ max(0, 1 - yᵢ(w·xᵢ + b))
            ↑                    ↑
     Regularizer           Hinge Loss
     (controls margin)     (penalizes violations)

where λ = 1/(2Cn)

This connects SVM to logistic regression — both minimize a loss plus a regularizer. The difference is the loss function: hinge loss vs logistic loss.

### From-Scratch SVM Implementation

```py
class LinearSVM:
    """
    Linear SVM implemented from scratch using subgradient descent.
    Minimizes the primal SVM objective:
        (1/2)||w||² + C × Σ max(0, 1 - yᵢ(w·xᵢ + b))

    This is the primal formulation — practical for large datasets.
    The dual formulation (via Lagrange multipliers) is more common
    in theoretical treatments and small-dataset implementations.

    Time:  O(n × epochs × d) for n samples, d features
    Space: O(d) for weight vector
    """

    def __init__(self, C: float = 1.0,
                 learning_rate: float = 0.001,
                 n_epochs: int = 1000,
                 batch_size: int = None):
        self.C = C
        self.learning_rate = learning_rate
        self.n_epochs = n_epochs
        self.batch_size = batch_size
        self.w = None
        self.b = None
        self.loss_history = []

    def _hinge_loss(self, X: np.ndarray, y: np.ndarray) -> float:
        """Compute total SVM loss: regularizer + hinge loss."""
        margins = y * (X @ self.w + self.b)
        hinge   = np.maximum(0, 1 - margins)
        reg     = 0.5 * np.dot(self.w, self.w)
        return reg + self.C * hinge.mean()

    def _compute_gradient(self, X: np.ndarray,
                           y: np.ndarray) -> tuple:
        """
        Compute subgradient of SVM loss w.r.t. w and b.

        For each sample:
        - If yᵢ(w·xᵢ + b) ≥ 1: margin satisfied → gradient from regularizer only
          ∂L/∂w = w
          ∂L/∂b = 0

        - If yᵢ(w·xᵢ + b) < 1: margin violated → gradient includes hinge
          ∂L/∂w = w - C × yᵢ × xᵢ
          ∂L/∂b = -C × yᵢ
        """
        n = X.shape[0]
        margins = y * (X @ self.w + self.b)

        # Mask: True where margin is violated
        violated = margins < 1

        # Gradient of regularizer
        dw = self.w.copy()
        db = 0.0

        # Gradient of hinge loss (subgradient)
        if violated.any():
            dw -= (self.C / n) * (y[violated] @ X[violated])
            db -= (self.C / n) * y[violated].sum()

        return dw, db

    def fit(self, X: np.ndarray, y: np.ndarray,
            verbose: bool = True) -> 'LinearSVM':
        """
        Train SVM using subgradient descent with optional mini-batching.

        Args:
            X: Feature matrix (n_samples, n_features)
            y: Labels in {-1, +1}
            verbose: Print training progress
        """
        n, d = X.shape
        # Initialize weights to zero
        self.w = np.zeros(d)
        self.b = 0.0

        batch_size = self.batch_size or n   # Full-batch by default

        if verbose:
            print(f"Training LinearSVM:")
            print(f"  C={self.C}, lr={self.learning_rate}, "
                  f"epochs={self.n_epochs}")

        for epoch in range(self.n_epochs):
            # Shuffle data each epoch (for mini-batch SGD)
            idx = np.random.permutation(n)
            X_shuffled = X[idx]
            y_shuffled = y[idx]

            # Mini-batch updates
            for start in range(0, n, batch_size):
                X_batch = X_shuffled[start:start + batch_size]
                y_batch = y_shuffled[start:start + batch_size]

                dw, db = self._compute_gradient(X_batch, y_batch)

                # Learning rate schedule: decay over time
                lr = self.learning_rate / (1 + 0.001 * epoch)

                self.w -= lr * dw
                self.b -= lr * db

            # Track loss every 100 epochs
            if epoch % 100 == 0:
                loss = self._hinge_loss(X, y)
                self.loss_history.append(loss)
                if verbose:
                    train_acc = self.score(X, y)
                    n_sv = self._count_support_vectors(X, y)
                    print(f"  Epoch {epoch:4d} | Loss: {loss:.4f} | "
                          f"Acc: {train_acc:.4f} | Support Vec: {n_sv}")

        return self

    def _count_support_vectors(self, X: np.ndarray,
                                y: np.ndarray) -> int:
        """Count points within or on the margin boundary."""
        margins = y * (X @ self.w + self.b)
        return (margins <= 1 + 1e-6).sum()

    def decision_function(self, X: np.ndarray) -> np.ndarray:
        """Raw decision scores (signed distance from hyperplane)."""
        return X @ self.w + self.b

    def predict(self, X: np.ndarray) -> np.ndarray:
        """Predict class labels {-1, +1}."""
        return np.sign(self.decision_function(X))

    def score(self, X: np.ndarray, y: np.ndarray) -> float:
        """Classification accuracy."""
        return (self.predict(X) == y).mean()

    def margin_width(self) -> float:
        """Geometric margin = 2 / ||w||."""
        w_norm = np.linalg.norm(self.w)
        return 2 / w_norm if w_norm > 0 else float('inf')


# ─── Train and Test ────────────────────────────────────────────

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Use linearly separable data
X_lin, y_lin = make_blobs(n_samples=200, centers=2,
                            cluster_std=1.2, random_state=42)
y_lin = 2 * y_lin - 1   # {0,1} → {-1,+1}

scaler = StandardScaler()
X_lin_scaled = scaler.fit_transform(X_lin)

X_tr, X_te, y_tr, y_te = train_test_split(
    X_lin_scaled, y_lin, test_size=0.2, random_state=42
)

# Train from-scratch SVM
custom_svm = LinearSVM(C=1.0, learning_rate=0.01, n_epochs=500)
custom_svm.fit(X_tr, y_tr, verbose=True)

print(f"\nFrom-Scratch SVM Results:")
print(f"  Train Accuracy: {custom_svm.score(X_tr, y_tr):.4f}")
print(f"  Test Accuracy:  {custom_svm.score(X_te, y_te):.4f}")
print(f"  Margin Width:   {custom_svm.margin_width():.4f}")

# Compare with sklearn SVM
sk_svm = SVC(kernel="linear", C=1.0)
sk_svm.fit(X_tr, y_tr)
print(f"\nScikit-learn SVM (reference):")
print(f"  Train Accuracy: {sk_svm.score(X_tr, y_tr):.4f}")
print(f"  Test Accuracy:  {sk_svm.score(X_te, y_te):.4f}")
print(f"  Support Vectors: {sk_svm.n_support_}")
```

### The Kernel Trick

### The Problem with Non-Linear Data

Linear SVMs fail when the decision boundary needs to be curved. Real data — images, text, biological sequences — almost never has a linear structure.

```py
# Data that is NOT linearly separable
X_moon, y_moon = make_moons(n_samples=300, noise=0.15, random_state=42)
y_moon = 2 * y_moon - 1

X_circ, y_circ = make_circles(n_samples=300, noise=0.1,
                               factor=0.5, random_state=42)
y_circ = 2 * y_circ - 1

# Linear SVM fails on this data
lin_svm = Pipeline([
    ("scaler", StandardScaler()),
    ("svm", SVC(kernel="linear", C=1.0))
])
lin_svm.fit(X_moon, y_moon)
print(f"Linear SVM on moons:   {lin_svm.score(X_moon, y_moon):.4f}")

# The solution: map to higher dimensions where linear separation exists
```

### The Feature Map Approach

One solution is to explicitly map data to a higher-dimensional space where linear separation becomes possible:

```py
def polynomial_feature_map(X: np.ndarray, degree: int = 2) -> np.ndarray:
    """
    Explicitly map 2D data to higher dimensions using polynomial features.

    For degree=2 on (x₁, x₂):
    φ(x) = [1, x₁, x₂, x₁², x₁x₂, x₂²]

    A linear boundary in this 6D space corresponds to a
    quadratic (conic) boundary in the original 2D space.
    """
    from sklearn.preprocessing import PolynomialFeatures
    poly = PolynomialFeatures(degree=degree, include_bias=True)
    return poly.fit_transform(X)


# XOR problem: not linearly separable in 2D, separable after feature map
X_xor = np.array([[1, 1], [1, -1], [-1, 1], [-1, -1],
                   [0.8, 0.8], [-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8]])
y_xor = np.array([1, -1, -1, 1, 1, 1, -1, -1])

# Not linearly separable in 2D
lin_svm_xor = SVC(kernel="linear", C=100)
lin_svm_xor.fit(X_xor, y_xor)
print(f"\nXOR Problem:")
print(f"  Linear SVM:     {lin_svm_xor.score(X_xor, y_xor):.4f} (should fail)")

# After polynomial feature map — linearly separable in higher D
X_xor_mapped = polynomial_feature_map(X_xor, degree=2)
lin_svm_mapped = SVC(kernel="linear", C=100)
lin_svm_mapped.fit(X_xor_mapped, y_xor)
print(f"  After degree-2 map: {lin_svm_mapped.score(X_xor_mapped, y_xor):.4f}")
```

### The Kernel Trick — The Key Insight

Explicit feature mapping is computationally expensive. If the feature map φ(x) takes d-dimensional data to D-dimensional space, computing the dot product φ(xᵢ)·φ(xⱼ) takes O(D) time. For high or infinite dimensions, this is infeasible.

The kernel trick exploits the fact that in the SVM dual formulation, the data only ever appears as inner products φ(xᵢ)·φ(xⱼ). A kernel function K(xᵢ, xⱼ) computes this inner product in the transformed space without explicitly computing φ(x):

K(xᵢ, xⱼ) = φ(xᵢ) · φ(xⱼ)

Computed directly in original space — O(d) time
instead of mapping to D dimensions — O(D) time

This is Mercer's theorem in practice: any positive semi-definite function is a valid kernel, and corresponds to an inner product in some (possibly infinite-dimensional) feature space.

```py
def demonstrate_kernels():
    """
    Demonstrate the four standard SVM kernels.
    Each encodes a different notion of similarity between points.
    """

    kernels = {
        "Linear": {
            "formula": "K(x, z) = x·z",
            "description": "Inner product in original space",
            "feature_space": "Same as input (d dimensions)",
            "parameters": "None",
            "use_when": "Data is approximately linearly separable, very high-dimensional (text)",
            "avoid_when": "Non-linear relationships dominate"
        },
        "Polynomial": {
            "formula": "K(x, z) = (γ × x·z + r)^d",
            "description": "All polynomial combinations up to degree d",
            "feature_space": "O(n^d) dimensions",
            "parameters": "degree d, γ (gamma), r (coef0)",
            "use_when": "Polynomial relationships between features (NLP, image)",
            "avoid_when": "High degree → numerical instability"
        },
        "RBF (Gaussian)": {
            "formula": "K(x, z) = exp(-γ||x - z||²)",
            "description": "Gaussian similarity — decreases with distance",
            "feature_space": "Infinite dimensions (Gaussian RKHS)",
            "parameters": "γ (gamma) — controls kernel width",
            "use_when": "DEFAULT CHOICE. Works well when no prior knowledge",
            "avoid_when": "Very high-dimensional data (linear often better for text)"
        },
        "Sigmoid": {
            "formula": "K(x, z) = tanh(γ × x·z + r)",
            "description": "Neural network activation-like similarity",
            "feature_space": "Not always a valid Mercer kernel",
            "parameters": "γ (gamma), r (coef0)",
            "use_when": "Rarely — mostly historical interest",
            "avoid_when": "Usually prefer RBF or polynomial"
        }
    }

    print("SVM Kernel Functions Reference:")
    print("=" * 65)
    for kernel_name, info in kernels.items():
        print(f"\n  {kernel_name} Kernel")
        for key, val in info.items():
            print(f"    {key:<18}: {val}")

    return kernels

kernel_guide = demonstrate_kernels()
```

### The RBF Kernel and the Gamma Parameter

```py
def demonstrate_gamma_effect():
    """
    The gamma parameter controls the RBF kernel width:

    K(x, z) = exp(-γ||x - z||²)

    Small γ → Wide kernel → Points far apart still considered similar
             → Smooth, global decision boundary → underfits (high bias)
             → Each support vector influences a large region

    Large γ → Narrow kernel → Only very close points considered similar
             → Complex, local decision boundary → overfits (high variance)
             → Each support vector influences only a tiny region
    """
    X_m, y_m = make_moons(n_samples=200, noise=0.2, random_state=42)
    y_m = 2 * y_m - 1

    from sklearn.model_selection import train_test_split
    X_tr, X_te, y_tr, y_te = train_test_split(
        X_m, y_m, test_size=0.3, random_state=42
    )
    scaler = StandardScaler()
    X_tr_s = scaler.fit_transform(X_tr)
    X_te_s = scaler.transform(X_te)

    gamma_values = [0.01, 0.1, 1.0, 10.0, 100.0]

    print("Effect of Gamma on RBF SVM:")
    print("=" * 65)
    print(f"{'Gamma':<10} {'Train Acc':<12} {'Test Acc':<12} "
          f"{'Support Vecs':<15} {'Diagnosis'}")
    print("-" * 65)

    for gamma in gamma_values:
        svm = SVC(kernel="rbf", C=1.0, gamma=gamma)
        svm.fit(X_tr_s, y_tr)

        train_acc = svm.score(X_tr_s, y_tr)
        test_acc  = svm.score(X_te_s, y_te)
        n_sv      = svm.support_vectors_.shape[0]
        gap       = train_acc - test_acc

        if gap > 0.1:
            diagnosis = "Overfitting (high variance)"
        elif train_acc < 0.80:
            diagnosis = "Underfitting (high bias)"
        else:
            diagnosis = "Good fit"

        print(f"{gamma:<10} {train_acc:<12.4f} {test_acc:<12.4f} "
              f"{n_sv:<15} {diagnosis}")

    print(f"\nγ = 'scale' (sklearn default): 1/(n_features × X.var())")
    print(f"γ = 'auto':                    1/n_features")
    print(f"Always tune gamma alongside C using cross-validation")

demonstrate_gamma_effect()
```

### Scikit-learn SVM Implementation

### Classification with SVC

```py
from sklearn.svm import SVC
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.datasets import load_breast_cancer
from sklearn.metrics import classification_report, roc_auc_score
import numpy as np

# Load real dataset
data = load_breast_cancer()
X_bc, y_bc = data.data, data.target

X_tr, X_te, y_tr, y_te = train_test_split(
    X_bc, y_bc, test_size=0.2, random_state=42, stratify=y_bc
)

print("Dataset: Breast Cancer Wisconsin")
print(f"  Samples: {X_bc.shape[0]}, Features: {X_bc.shape[1]}")
print(f"  Train: {len(X_tr)}, Test: {len(X_te)}")
print(f"  Classes: {data.target_names}")


def train_svm_pipeline(kernel: str = "rbf",
                        C: float = 1.0,
                        gamma: str = "scale",
                        degree: int = 3) -> Pipeline:
    """
    Build a complete SVM pipeline with preprocessing.
    StandardScaler is MANDATORY for SVM —
    SVM is sensitive to feature scale because distances matter.
    """
    svm_params = {"kernel": kernel, "C": C, "probability": True, "random_state": 42}

    if kernel == "rbf":
        svm_params["gamma"] = gamma
    elif kernel == "poly":
        svm_params["gamma"] = gamma
        svm_params["degree"] = degree
        svm_params["coef0"] = 1.0

    return Pipeline([
        ("scaler", StandardScaler()),
        ("svm",   SVC(**svm_params))
    ])


# Compare kernels
print("\nKernel Comparison on Breast Cancer:")
print("=" * 55)
print(f"{'Kernel':<20} {'Train Acc':<12} {'Test Acc':<12} {'AUC-ROC'}")
print("-" * 55)

kernels_to_compare = [
    ("linear",  {"C": 1.0}),
    ("rbf",     {"C": 1.0, "gamma": "scale"}),
    ("poly",    {"C": 1.0, "gamma": "scale", "degree": 3}),
    ("sigmoid", {"C": 0.1, "gamma": "scale"}),
]

best_pipeline = None
best_test_acc = 0

for kernel_name, params in kernels_to_compare:
    pipeline = train_svm_pipeline(kernel=kernel_name, **params)
    pipeline.fit(X_tr, y_tr)

    train_acc = pipeline.score(X_tr, y_tr)
    test_acc  = pipeline.score(X_te, y_te)
    y_prob    = pipeline.predict_proba(X_te)[:, 1]
    auc       = roc_auc_score(y_te, y_prob)

    print(f"{kernel_name:<20} {train_acc:<12.4f} {test_acc:<12.4f} {auc:.4f}")

    if test_acc > best_test_acc:
        best_test_acc = test_acc
        best_pipeline = pipeline
        best_kernel = kernel_name
```

### Hyperparameter Tuning with GridSearchCV

```py
def tune_svm_hyperparameters(X_train, y_train) -> GridSearchCV:
    """
    Comprehensive hyperparameter search for SVM.

    Key hyperparameters:
    - C:     Regularization (1e-3 to 1e3, log scale)
    - gamma: RBF width ('scale', 'auto', or float — log scale)
    - kernel: Function type

    IMPORTANT: Always search C and gamma together on a grid,
    not independently — they interact strongly.
    """

    pipeline = Pipeline([
        ("scaler", StandardScaler()),
        ("svm",    SVC(probability=True, random_state=42))
    ])

    param_grid = [
        # Linear kernel — only tune C
        {
            "svm__kernel": ["linear"],
            "svm__C": [0.001, 0.01, 0.1, 1, 10, 100]
        },
        # RBF kernel — tune C and gamma jointly
        {
            "svm__kernel": ["rbf"],
            "svm__C":     [0.1, 1, 10, 100],
            "svm__gamma": ["scale", "auto", 0.001, 0.01, 0.1, 1.0]
        },
        # Polynomial kernel
        {
            "svm__kernel": ["poly"],
            "svm__C":      [0.1, 1, 10],
            "svm__degree": [2, 3, 4],
            "svm__gamma":  ["scale", 0.01, 0.1]
        }
    ]

    grid_search = GridSearchCV(
        pipeline,
        param_grid,
        cv=5,
        scoring="roc_auc",
        n_jobs=-1,
        verbose=1,
        refit=True
    )

    print("Running hyperparameter search...")
    grid_search.fit(X_train, y_train)

    print(f"\nBest Parameters:  {grid_search.best_params_}")
    print(f"Best CV AUC-ROC:  {grid_search.best_score_:.4f}")

    return grid_search


grid_result = tune_svm_hyperparameters(X_tr, y_tr)
best_tuned_svm = grid_result.best_estimator_

y_pred_tuned = best_tuned_svm.predict(X_te)
y_prob_tuned = best_tuned_svm.predict_proba(X_te)[:, 1]

print(f"\nTuned SVM on Test Set:")
print(classification_report(y_te, y_pred_tuned,
                             target_names=data.target_names))
print(f"AUC-ROC: {roc_auc_score(y_te, y_prob_tuned):.4f}")
```

### LinearSVC for Large Datasets

```py
from sklearn.svm import LinearSVC
from sklearn.calibration import CalibratedClassifierCV

def compare_svc_vs_linearsvc(X_train, y_train, X_test, y_test):
    """
    SVC vs LinearSVC comparison.

    SVC(kernel='linear'):
    - Uses the kernel formulation (solves dual problem)
    - Complexity: O(n² to n³) in training samples n
    - Better for small/medium datasets (n < 10,000)
    - Supports probability=True natively

    LinearSVC:
    - Solves primal problem directly using liblinear
    - Complexity: O(n × d) — much faster for large n
    - Better for large datasets (n > 10,000) and text classification
    - No probability output by default (needs CalibratedClassifierCV)
    - More regularization options (L1 and L2)
    """
    import time

    # Standard SVC
    t0 = time.time()
    svc = Pipeline([
        ("scaler", StandardScaler()),
        ("svm", SVC(kernel="linear", C=1.0))
    ])
    svc.fit(X_train, y_train)
    svc_time = time.time() - t0
    svc_acc  = svc.score(X_test, y_test)

    # LinearSVC (faster)
    t0 = time.time()
    linear_svc = Pipeline([
        ("scaler", StandardScaler()),
        ("svm", LinearSVC(C=1.0, max_iter=5000, random_state=42))
    ])
    linear_svc.fit(X_train, y_train)
    lsvc_time = time.time() - t0
    lsvc_acc  = linear_svc.score(X_test, y_test)

    print("SVC vs LinearSVC Comparison:")
    print(f"  {'Model':<20} {'Test Acc':<12} {'Train Time'}")
    print(f"  {'SVC(linear)':<20} {svc_acc:<12.4f} {svc_time:.4f}s")
    print(f"  {'LinearSVC':<20} {lsvc_acc:<12.4f} {lsvc_time:.4f}s")
    print(f"\n  LinearSVC speedup: {svc_time/lsvc_time:.1f}x faster")
    print(f"\n  For n > 10,000 or text classification → use LinearSVC")
    print(f"  For n < 10,000 with non-linear kernel → use SVC(kernel='rbf')")

compare_svc_vs_linearsvc(X_tr, y_tr, X_te, y_te)
```

### Support Vector Regression (SVR)

SVM extends naturally to regression through the ε-insensitive loss (epsilon-insensitive tube):

L_ε(y, ŷ) = max(0, |y - ŷ| - ε)

Points within ε of the true value incur zero loss.
Only points outside the ε-tube contribute to the loss.

This creates a regression "tube" of width 2ε around the predictions. Points inside the tube are ignored — only the support vectors (outside the tube) define the regression line.

```py
from sklearn.svm import SVR
from sklearn.datasets import make_regression
from sklearn.metrics import mean_absolute_error, r2_score

# Generate regression data with some outliers
np.random.seed(42)
X_reg, y_reg = make_regression(n_samples=300, n_features=5,
                                 noise=20, random_state=42)

# Add outliers to test SVR robustness
outlier_idx = np.random.choice(300, 20)
y_reg[outlier_idx] += np.random.choice([-300, 300], 20)

X_r_tr, X_r_te, y_r_tr, y_r_te = train_test_split(
    X_reg, y_reg, test_size=0.2, random_state=42
)


def demonstrate_svr():
    """
    Compare SVR configurations.

    SVR hyperparameters:
    - kernel: Same as SVC (linear, rbf, poly)
    - C:      Same as SVC — controls penalty outside ε-tube
    - ε (epsilon): Width of the insensitive tube
                   Larger ε → wider tube → fewer support vectors → smoother
                   Smaller ε → narrower tube → more support vectors → tighter fit
    - gamma:  Same as SVC for RBF kernel
    """
    from sklearn.linear_model import Ridge

    models = {
        "Ridge Regression (baseline)": Pipeline([
            ("scaler", StandardScaler()),
            ("model",  Ridge(alpha=1.0))
        ]),
        "SVR (linear, ε=0.1)": Pipeline([
            ("scaler", StandardScaler()),
            ("model",  SVR(kernel="linear", C=1.0, epsilon=0.1))
        ]),
        "SVR (rbf, ε=0.1)": Pipeline([
            ("scaler", StandardScaler()),
            ("model",  SVR(kernel="rbf", C=10.0, gamma="scale", epsilon=0.1))
        ]),
        "SVR (rbf, ε=1.0)": Pipeline([
            ("scaler", StandardScaler()),
            ("model",  SVR(kernel="rbf", C=10.0, gamma="scale", epsilon=1.0))
        ]),
        "SVR (rbf, ε=10.0)": Pipeline([
            ("scaler", StandardScaler()),
            ("model",  SVR(kernel="rbf", C=10.0, gamma="scale", epsilon=10.0))
        ]),
    }

    print("SVR Comparison (data has outliers):")
    print("=" * 65)
    print(f"{'Model':<35} {'Test MAE':<12} {'Test R²':<12} {'Robustness'}")
    print("-" * 65)

    for name, pipeline in models.items():
        pipeline.fit(X_r_tr, y_r_tr)
        y_pred = pipeline.predict(X_r_te)

        mae = mean_absolute_error(y_r_te, y_pred)
        r2  = r2_score(y_r_te, y_pred)

        robustness = "High" if mae < 25 else "Medium" if mae < 50 else "Low"
        print(f"{name:<35} {mae:<12.2f} {r2:<12.4f} {robustness}")

    print(f"\nKey insight: SVR ignores points inside the ε-tube.")
    print(f"Large ε → more points ignored → more robust to outliers")
    print(f"Small ε → tight fit → sensitive to outliers")

demonstrate_svr()
```

### Multi-class SVM

SVM is inherently binary. Multi-class extension uses two standard strategies:

```py
from sklearn.multiclass import OneVsRestClassifier, OneVsOneClassifier
from sklearn.datasets import load_iris

iris = load_iris()
X_iris, y_iris = iris.data, iris.target

X_i_tr, X_i_te, y_i_tr, y_i_te = train_test_split(
    X_iris, y_iris, test_size=0.2, random_state=42, stratify=y_iris
)


def compare_multiclass_strategies():
    """
    Two strategies for multi-class SVM:

    One-vs-Rest (OvR):
    - Train K binary classifiers (K = number of classes)
    - Classifier k: class k vs all other classes
    - Predict: class with highest confidence score
    - Number of models: K
    - Faster to train

    One-vs-One (OvO):
    - Train K(K-1)/2 binary classifiers
    - Classifier (i,j): class i vs class j
    - Predict: majority vote across all pairwise classifiers
    - Number of models: K(K-1)/2
    - More accurate for SVM (pairwise problems are simpler)
    - Default in sklearn's SVC for multiclass
    """
    base_svm = SVC(kernel="rbf", C=10.0, gamma="scale",
                   probability=True, random_state=42)

    strategies = {
        "SVC (OvO — sklearn default)": Pipeline([
            ("scaler", StandardScaler()),
            ("svm", SVC(kernel="rbf", C=10.0, gamma="scale",
                        decision_function_shape="ovr", probability=True))
        ]),
        "One-vs-Rest (OvR)": Pipeline([
            ("scaler", StandardScaler()),
            ("svm", OneVsRestClassifier(
                SVC(kernel="rbf", C=10.0, gamma="scale")))
        ]),
        "One-vs-One (OvO)": Pipeline([
            ("scaler", StandardScaler()),
            ("svm", OneVsOneClassifier(
                SVC(kernel="rbf", C=10.0, gamma="scale")))
        ]),
    }

    print("Multi-class SVM Strategies on Iris:")
    print("=" * 55)
    print(f"{'Strategy':<35} {'Train Acc':<12} {'Test Acc'}")
    print("-" * 55)

    for name, pipeline in strategies.items():
        pipeline.fit(X_i_tr, y_i_tr)
        train_acc = pipeline.score(X_i_tr, y_i_tr)
        test_acc  = pipeline.score(X_i_te, y_i_te)
        print(f"{name:<35} {train_acc:<12.4f} {test_acc:.4f}")

    print(f"\n  OvO trains {3*2//2} classifiers for 3 classes")
    print(f"  OvR trains {3} classifiers for 3 classes")
    print(f"  OvO is sklearn's default (more accurate for SVM)")

compare_multiclass_strategies()
```

### SVM in the Context of Other Algorithms

```py
def comprehensive_algorithm_comparison():
    """
    Compare SVM against other major classifiers on breast cancer data.
    Shows exactly where SVM fits in the algorithm landscape.
    """
    from sklearn.linear_model import LogisticRegression
    from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
    from sklearn.neighbors import KNeighborsClassifier
    from sklearn.naive_bayes import GaussianNB

    algorithms = {
        "Logistic Regression":    Pipeline([("s", StandardScaler()),
                                            ("m", LogisticRegression(C=1.0, max_iter=1000))]),
        "SVM (Linear)":           Pipeline([("s", StandardScaler()),
                                            ("m", SVC(kernel="linear", C=1.0, probability=True))]),
        "SVM (RBF)":              Pipeline([("s", StandardScaler()),
                                            ("m", SVC(kernel="rbf", C=10.0, gamma="scale", probability=True))]),
        "Random Forest":          Pipeline([("s", StandardScaler()),
                                            ("m", RandomForestClassifier(n_estimators=100, random_state=42))]),
        "Gradient Boosting":      Pipeline([("s", StandardScaler()),
                                            ("m", GradientBoostingClassifier(n_estimators=100, random_state=42))]),
        "KNN":                    Pipeline([("s", StandardScaler()),
                                            ("m", KNeighborsClassifier(n_neighbors=5))]),
        "Naive Bayes":            Pipeline([("s", StandardScaler()),
                                            ("m", GaussianNB())]),
    }

    from sklearn.model_selection import StratifiedKFold, cross_validate

    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

    print("Algorithm Comparison on Breast Cancer (5-fold CV):")
    print("=" * 65)
    print(f"{'Algorithm':<25} {'AUC-ROC':<14} {'F1-Score':<14} {'Accuracy'}")
    print("-" * 65)

    for name, pipeline in algorithms.items():
        cv_res = cross_validate(
            pipeline, X_bc, y_bc, cv=skf,
            scoring={"auc": "roc_auc",
                     "f1":  "f1_weighted",
                     "acc": "accuracy"},
            n_jobs=-1
        )
        auc = cv_res["test_auc"].mean()
        f1  = cv_res["test_f1"].mean()
        acc = cv_res["test_acc"].mean()

        print(f"{name:<25} {auc:<14.4f} {f1:<14.4f} {acc:.4f}")

    print(f"\nSVM strengths relative to alternatives:")
    print(f"  vs Logistic Regression: Handles non-linear boundaries via kernels")
    print(f"  vs Random Forest:       Better in high-dimensional, small-n settings")
    print(f"  vs KNN:                 Not affected by curse of dimensionality")
    print(f"  vs Neural Networks:     Unique global optimum, works with small data")
    print(f"\nSVM weaknesses:")
    print(f"  Slow on n > 100,000 (use LinearSVC for large n)")
    print(f"  No native probability output (needs Platt scaling)")
    print(f"  Feature scaling mandatory")
    print(f"  Black box (no feature importances like Random Forest)")

comprehensive_algorithm_comparison()
```

### When to Use SVM

```py
SVM_DECISION_GUIDE = {
    "Use SVM when": {
        "Small to medium dataset": {
            "condition": "n < 10,000 samples",
            "reason": "SVM's O(n²-n³) training is manageable, often outperforms"
        },
        "High-dimensional features": {
            "condition": "d >> n  (more features than samples)",
            "reason": "SVM works well in high-D spaces; use linear kernel for text"
        },
        "Clear margin of separation": {
            "condition": "Classes are somewhat separable",
            "reason": "SVM explicitly maximizes this margin"
        },
        "No large training set available": {
            "condition": "n < 1,000 labeled examples",
            "reason": "Neural networks need much more data; SVM is effective with less"
        },
        "Text classification": {
            "condition": "TF-IDF features, LinearSVC",
            "reason": "Proven strong baseline for NLP before transformers"
        },
        "Bioinformatics": {
            "condition": "Gene expression, protein classification",
            "reason": "Many successful applications with specialized kernels"
        }
    },
    "Avoid SVM when": {
        "Very large dataset": {
            "condition": "n > 100,000",
            "reason": "Kernel SVM training is O(n²-n³) — use LinearSVC or XGBoost"
        },
        "Need feature importances": {
            "condition": "Business requires explanations",
            "reason": "SVM has no direct feature importances; use Random Forest"
        },
        "Noisy labels": {
            "condition": "Labels are unreliable",
            "reason": "SVM is sensitive to mislabeled support vectors"
        },
        "Multi-class with many classes": {
            "condition": "K > 10 classes",
            "reason": "OvO requires K(K-1)/2 models — expensive; use neural networks"
        },
        "Online learning required": {
            "condition": "Model must update incrementally",
            "reason": "SVM requires full retraining; use SGDClassifier instead"
        },
        "Native probabilities needed": {
            "condition": "Need calibrated probability outputs",
            "reason": "SVM needs Platt scaling post-hoc; use Logistic Regression"
        }
    }
}

print("SVM Usage Decision Guide:")
for category, conditions in SVM_DECISION_GUIDE.items():
    print(f"\n{category}:")
    for condition_name, info in conditions.items():
        print(f"  {condition_name}:")
        print(f"    When:   {info['condition']}")
        print(f"    Reason: {info['reason']}")
```

### The SVM Dual Problem — Mathematical Depth

For completeness and interview preparation, here is the dual formulation that underlies kernel SVM.

```py
def explain_svm_duality():
    """
    The SVM Primal vs Dual formulation.

    PRIMAL PROBLEM:
    Minimize:    (1/2)||w||² + C Σ ξᵢ
    Subject to:  yᵢ(w·xᵢ + b) ≥ 1 - ξᵢ,  ξᵢ ≥ 0

    DUAL PROBLEM (via Lagrange multipliers αᵢ ≥ 0):
    Maximize:    Σᵢ αᵢ - (1/2) Σᵢ Σⱼ αᵢαⱼyᵢyⱼ(xᵢ·xⱼ)
    Subject to:  0 ≤ αᵢ ≤ C,    Σᵢ αᵢyᵢ = 0

    KEY INSIGHT: The dual depends on data ONLY through inner products xᵢ·xⱼ
    Replace xᵢ·xⱼ with K(xᵢ, xⱼ) → KERNEL SVM without explicit φ(x)

    At the solution (KKT conditions):
    - αᵢ = 0:         Point correctly classified outside margin (not a support vector)
    - 0 < αᵢ < C:     Point on the margin boundary (support vector, ξᵢ = 0)
    - αᵢ = C:         Point violates margin (ξᵢ > 0, support vector)

    PREDICTION with dual:
    f(x) = Σᵢ αᵢyᵢK(xᵢ, x) + b
           ↑ Sum over ALL support vectors (αᵢ > 0)
           Non-support vectors contribute nothing
    """

    dual_insights = {
        "Sparsity": "Only support vectors (αᵢ > 0) appear in the prediction formula",
        "Kernel replacement": "Replace xᵢ·xⱼ with K(xᵢ,xⱼ) in dual → non-linear SVM",
        "Complexity": "Prediction cost = O(n_sv × d) not O(n × d)",
        "C interpretation": "C bounds the dual variables: 0 ≤ αᵢ ≤ C",
        "Hard margin": "Hard margin = C→∞, no upper bound on αᵢ"
    }

    print("SVM Dual Formulation Key Insights:")
    for insight, explanation in dual_insights.items():
        print(f"  {insight:<25}: {explanation}")

explain_svm_duality()
```

### Common Mistakes

### Not Scaling Features

# WRONG — SVM performance degrades catastrophically without scaling
# Feature with range [0, 10000] dominates distance computation
svm_unscaled = SVC(kernel="rbf", C=1.0)
svm_unscaled.fit(X_tr, y_tr)   # Features on very different scales

# CORRECT — always scale before SVM
pipeline = Pipeline([
    ("scaler", StandardScaler()),   # MANDATORY
    ("svm",    SVC(kernel="rbf", C=1.0))
])
pipeline.fit(X_tr, y_tr)

### Tuning C and Gamma Independently

```py
# WRONG — C and gamma interact strongly; independent tuning misses the optimum
for C in [0.1, 1, 10]:
    best_gamma_for_this_C = None   # This ignores C-gamma interaction

# CORRECT — grid search over both simultaneously
param_grid = {
    "svm__C":     [0.1, 1, 10, 100],
    "svm__gamma": ["scale", 0.01, 0.1, 1.0]
}
# C and gamma jointly define the effective model complexity
```

### Using SVC for Very Large Datasets

# WRONG — SVC on n=500,000 will run for hours
svc = SVC(kernel="rbf")
svc.fit(X_large, y_large)   # O(n²) to O(n³) — impractical!

# CORRECT options for large datasets:
from sklearn.svm import LinearSVC
linear_svc = LinearSVC(C=1.0, max_iter=10000)   # O(n × d)

# Or use SGD approximation of SVM:
from sklearn.linear_model import SGDClassifier
sgd_svm = SGDClassifier(loss="hinge", penalty="l2", alpha=0.001)
# SGDClassifier with loss='hinge' approximates LinearSVC

### Requesting Probabilities Without Knowing the Cost

# SVC(probability=True) uses Platt scaling internally
# This requires an extra 5-fold CV during training — 5x slower!
# And it can change support vectors slightly

# WRONG — enabling probability=True when you only need class labels
svm = SVC(kernel="rbf", C=1.0, probability=True)   # 5x slower, unnecessary

# CORRECT — only enable if you actually need probabilities
svm = SVC(kernel="rbf", C=1.0, probability=False)  # Fast, default
y_pred = svm.predict(X_te)   # Just class labels, no probabilities needed

### Interview Questions

### Beginner Level

What is a Support Vector Machine and what does "support vector" mean?

An SVM is a supervised learning algorithm that finds the optimal hyperplane — a linear decision boundary — that maximally separates two classes in feature space. The "support vectors" are the training points that lie closest to the decision boundary, on the margin boundaries. They are the only points that define the solution — all other training points are irrelevant to the final model. If you removed a non-support-vector from the training set, the decision boundary would not change. This sparsity gives SVMs a theoretical elegance and practical robustness.

What is the margin in an SVM and why do we maximize it?

The margin is the perpendicular distance from the decision hyperplane to the nearest training points on each side. For a hyperplane w·x + b = 0, the margin equals 2/||w||. We maximize it because a larger margin provides more "breathing room" between the classes — small perturbations in new test points are less likely to cross the boundary and cause misclassification. Maximizing the margin corresponds to minimizing ||w||², which is a convex quadratic programming problem with a unique global optimum. The margin maximization principle gives SVMs strong theoretical generalization guarantees through the theory of VC dimension.

What is the difference between hard margin and soft margin SVM?

Hard margin SVM requires the data to be perfectly linearly separable — it finds a hyperplane that correctly classifies every training point with no violations. This fails on any real dataset with overlapping classes or outliers. Soft margin SVM introduces slack variables ξᵢ ≥ 0 that allow points to violate the margin. The objective becomes: minimize (1/2)||w||² + C × Σξᵢ. The parameter C controls the tradeoff — large C penalizes violations heavily (approaches hard margin, may overfit), small C allows more violations (wider margin, may underfit).

### Intermediate Level

Explain the kernel trick. Why is it computationally more efficient than explicit feature mapping?

The kernel trick exploits the fact that in the SVM dual formulation, input data appears only as inner products xᵢ·xⱼ. A kernel function K(xᵢ, xⱼ) computes the inner product in a transformed feature space φ(xᵢ)·φ(xⱼ) without explicitly computing φ(x). For example, the RBF kernel K(x,z) = exp(-γ||x-z||²) corresponds to an inner product in an infinite-dimensional feature space, but computing it requires only O(d) time — the same as the original dot product. If we explicitly mapped data to this infinite-dimensional space, computation would be impossible. The kernel trick allows us to work implicitly in arbitrarily high-dimensional spaces at the cost of only an O(d) kernel evaluation per pair.

What does the gamma parameter control in the RBF kernel and how does it affect bias-variance?

Gamma controls the width of the Gaussian kernel: K(x,z) = exp(-γ||x-z||²). Geometrically, gamma determines how far the influence of a single training example reaches. With small gamma, the Gaussian is wide — points far apart are still considered similar, the kernel is smooth, and the decision boundary is globally influenced by many points. This leads to a smoother, simpler boundary (high bias, low variance — tends to underfit). With large gamma, the Gaussian is narrow — only very nearby points are considered similar, each training point influences only a tiny neighborhood. This leads to a complex, locally varying boundary (low bias, high variance — tends to overfit). In practice, always tune gamma and C together using cross-validation, as they interact strongly — a large C allows more complex boundaries while large gamma makes each boundary locally complex.

How does SVR differ from SVC? What is the ε-insensitive tube?

SVR (Support Vector Regression) extends SVM to regression by using the ε-insensitive loss function instead of hinge loss. The ε-insensitive tube is a corridor of width 2ε around the regression function — any prediction within ε of the true value incurs zero loss. Only points outside the tube — the support vectors — contribute to the training objective. The SVR optimization finds the flattest function (minimum ||w||) that keeps most training points within the ε-tube, with penalty C for points that fall outside. This makes SVR inherently robust to small errors and outliers — points within ε are completely ignored. The tradeoff: larger ε means more points are ignored (smoother regression, potentially high bias), smaller ε means tighter fit (potentially high variance).

### Advanced Level

Explain the SVM dual formulation and why it enables kernel methods.

The SVM primal problem minimizes ||w||² + C Σξᵢ subject to margin constraints. Applying Lagrangian duality with multipliers αᵢ for each constraint and invoking the KKT conditions gives the dual problem: maximize Σαᵢ - (1/2)ΣᵢΣⱼ αᵢαⱼyᵢyⱼ(xᵢ·xⱼ) subject to 0 ≤ αᵢ ≤ C and Σαᵢyᵢ = 0. The critical observation is that the dual depends on input data exclusively through the inner products xᵢ·xⱼ. Replacing xᵢ·xⱼ with any valid kernel function K(xᵢ,xⱼ) — one satisfying Mercer's theorem (positive semi-definite) — implicitly performs the optimization in a reproducing kernel Hilbert space without ever computing the feature map φ(x). The prediction formula becomes f(x) = Σᵢ αᵢyᵢK(xᵢ,x) + b, summing only over support vectors (αᵢ > 0). The dual also explains why C bounds αᵢ — it is the maximum influence any single training point can have on the solution.

Compare the computational complexity of SVM with Random Forest and neural networks. When is each preferred?

SVM training with kernel methods is O(n²d) to O(n³) — quadratic to cubic in the number of samples — making it impractical for n > 100,000. Prediction is O(n_sv × d) where n_sv is the number of support vectors. Random Forest training is O(n × d × log(n) × T) where T is the number of trees — roughly linear in samples and very parallelizable. Neural network training is O(n × epochs × d × hidden_units) but highly optimizable with GPU acceleration. The practical selection guide: for n < 10,000 with complex boundaries, SVM with RBF kernel is a strong choice because of its unique global optimum and theoretical guarantees. For n > 10,000 tabular data, Random Forest or XGBoost typically win on speed and accuracy. For n > 100,000 or unstructured data (images, text, audio), neural networks dominate because they scale linearly with data and can learn hierarchical representations that SVMs cannot.

### Practical Exercises

Exercise 1: Implement the kernel function K(x, z) = (x·z + 1)² for a degree-2 polynomial kernel from scratch. Show explicitly that it computes the same value as φ(x)·φ(z) where φ maps (x₁, x₂) to (1, √2·x₁, √2·x₂, x₁², √2·x₁x₂, x₂²).

Exercise 2: On the make_moons dataset, train SVMs with linear, RBF, and polynomial kernels. Plot the decision boundaries for each. Write a paragraph explaining why the boundaries look the way they do for each kernel.

Exercise 3: Using the breast cancer dataset, perform a proper nested cross-validation: outer 5-fold for performance estimation, inner 3-fold GridSearchCV for C and gamma tuning. Report the unbiased estimate of AUC-ROC.

Exercise 4: Compare LinearSVC and SVC(kernel='linear') on the 20 Newsgroups text dataset using TF-IDF features. Compare training time and accuracy. At what dataset size does LinearSVC become significantly faster?

Exercise 5: Implement a from-scratch version of SVR with the ε-insensitive loss using subgradient descent. Test on a sine wave with noise. Compare to sklearn's SVR.

### Mini Project: SVM-Powered Text Classifier

```py
# svm_text_classifier.py
# Demonstrates SVM for text classification — one of its strongest use cases
# Uses TF-IDF features with LinearSVC — the classic combination
# Includes full pipeline, evaluation, error analysis, and deployment-ready code

import numpy as np
import pandas as pd
from sklearn.datasets import fetch_20newsgroups
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC, SVC
from sklearn.calibration import CalibratedClassifierCV
from sklearn.model_selection import (
    train_test_split, cross_val_score,
    GridSearchCV, StratifiedKFold
)
from sklearn.metrics import (
    classification_report, confusion_matrix,
    accuracy_score, f1_score
)
from sklearn.preprocessing import LabelEncoder
import warnings
warnings.filterwarnings("ignore")


def load_news_data(categories=None, n_samples_per_class=500):
    """
    Load 20 Newsgroups dataset.
    Uses a subset for demonstration speed.
    """
    if categories is None:
        categories = [
            "sci.med",
            "sci.space",
            "comp.graphics",
            "talk.politics.misc"
        ]

    train = fetch_20newsgroups(
        subset="train",
        categories=categories,
        remove=("headers", "footers", "quotes"),
        random_state=42
    )
    test = fetch_20newsgroups(
        subset="test",
        categories=categories,
        remove=("headers", "footers", "quotes"),
        random_state=42
    )

    print(f"Loaded {len(train.data)} train and {len(test.data)} test documents")
    print(f"Categories: {categories}")

    return train, test


def build_text_svm_pipeline(C: float = 1.0,
                              max_features: int = 50_000,
                              ngram_range: tuple = (1, 2),
                              use_probabilities: bool = True) -> Pipeline:
    """
    Production-ready SVM text classification pipeline.

    Why LinearSVC for text?
    1. Text TF-IDF features are inherently high-dimensional (50k+ features)
    2. Text data is approximately linearly separable in TF-IDF space
    3. LinearSVC is O(n × d) — much faster than kernel SVC for large d
    4. Linear kernel is interpretable — top features per class are informative

    Pipeline stages:
    1. TfidfVectorizer: text → sparse TF-IDF matrix
    2. LinearSVC: fast linear SVM on sparse features
    3. CalibratedClassifierCV: add probability output via Platt scaling
    """
    base_svm = LinearSVC(
        C=C,
        max_iter=10000,
        random_state=42,
        class_weight="balanced"   # Handle class imbalance
    )

    if use_probabilities:
        # Wrap with calibration to get probability outputs
        calibrated_svm = CalibratedClassifierCV(
            base_svm, cv=3, method="sigmoid"
        )
        clf = calibrated_svm
    else:
        clf = base_svm

    return Pipeline([
        ("tfidf", TfidfVectorizer(
            max_features=max_features,
            ngram_range=ngram_range,    # Unigrams + bigrams
            sublinear_tf=True,          # Apply log(tf) — helps long docs
            min_df=2,                   # Ignore terms appearing in < 2 docs
            strip_accents="unicode",
            analyzer="word",
            token_pattern=r"\b[a-zA-Z][a-zA-Z]+\b"  # Only alphabetic tokens
        )),
        ("clf", clf)
    ])


def train_and_evaluate(train_data, test_data,
                        pipeline: Pipeline) -> dict:
    """Full train + evaluation cycle."""
    # Train
    pipeline.fit(train_data.data, train_data.target)

    # Predict
    y_pred = pipeline.predict(test_data.data)
    y_true = test_data.target

    # Metrics
    accuracy = accuracy_score(y_true, y_pred)
    f1_macro = f1_score(y_true, y_pred, average="macro")

    print(f"\nTest Results:")
    print(f"  Accuracy:   {accuracy:.4f}")
    print(f"  F1 (macro): {f1_macro:.4f}")
    print(f"\nDetailed Report:")
    print(classification_report(
        y_true, y_pred,
        target_names=test_data.target_names
    ))

    return {"accuracy": accuracy, "f1_macro": f1_macro,
            "y_pred": y_pred, "y_true": y_true}


def get_top_features_per_class(pipeline: Pipeline,
                                 class_names: list,
                                 n_top: int = 15) -> None:
    """
    Extract the most discriminative features (words) per class.
    Only works with linear SVM — coef_ gives feature weights directly.

    This is one reason LinearSVC is preferred for text:
    you can explain WHY a document was classified as a given category.
    """
    # Extract LinearSVC from pipeline
    # (may be wrapped in CalibratedClassifierCV)
    clf = pipeline.named_steps["clf"]
    if hasattr(clf, "calibrated_classifiers_"):
        # Extract from calibrated wrapper
        linear_svc = clf.calibrated_classifiers_[0].estimator
    else:
        linear_svc = clf

    if not hasattr(linear_svc, "coef_"):
        print("Feature extraction not available for this classifier type")
        return

    vectorizer = pipeline.named_steps["tfidf"]
    feature_names = vectorizer.get_feature_names_out()
    coef = linear_svc.coef_

    print(f"\nTop {n_top} Most Discriminative Features Per Class:")
    print("=" * 65)

    for i, class_name in enumerate(class_names):
        top_indices = np.argsort(coef[i])[-n_top:][::-1]
        top_features = [(feature_names[j], round(coef[i][j], 4))
                        for j in top_indices]

        print(f"\n  {class_name}:")
        for feature, weight in top_features[:10]:
            bar = "█" * int(weight * 8)
            print(f"    {feature:<20} {weight:>7.4f}  {bar}")


def analyze_errors(pipeline: Pipeline,
                    test_data,
                    results: dict,
                    n_examples: int = 3) -> None:
    """Show misclassified examples for error analysis."""
    y_true = results["y_true"]
    y_pred = results["y_pred"]

    error_mask = y_true != y_pred
    error_indices = np.where(error_mask)[0]

    if len(error_indices) == 0:
        print("No errors on test set!")
        return

    print(f"\nError Analysis ({error_mask.sum()} total errors):")
    print("=" * 65)

    shown = 0
    for idx in error_indices[:n_examples * 3]:
        true_label = test_data.target_names[y_true[idx]]
        pred_label = test_data.target_names[y_pred[idx]]

        if shown >= n_examples:
            break

        text_snippet = test_data.data[idx][:200].replace("\n", " ").strip()
        print(f"\n  Example {shown + 1}:")
        print(f"    True:      {true_label}")
        print(f"    Predicted: {pred_label}")
        print(f"    Text:      '{text_snippet}...'")
        shown += 1


def tune_svm_for_text(train_data) -> GridSearchCV:
    """
    Hyperparameter search for text SVM.
    C is the most critical parameter for LinearSVC on text.
    """
    pipeline = Pipeline([
        ("tfidf", TfidfVectorizer(
            max_features=30_000, ngram_range=(1, 2),
            sublinear_tf=True, min_df=2
        )),
        ("clf", LinearSVC(max_iter=10000, random_state=42))
    ])

    param_grid = {
        "tfidf__max_features": [20_000, 50_000],
        "tfidf__ngram_range":  [(1, 1), (1, 2)],
        "clf__C":              [0.01, 0.1, 1.0, 10.0]
    }

    grid_search = GridSearchCV(
        pipeline,
        param_grid,
        cv=StratifiedKFold(n_splits=3, shuffle=True, random_state=42),
        scoring="f1_macro",
        n_jobs=-1,
        verbose=0
    )

    print("Tuning SVM hyperparameters for text classification...")
    grid_search.fit(train_data.data, train_data.target)

    print(f"Best Parameters: {grid_search.best_params_}")
    print(f"Best CV F1:      {grid_search.best_score_:.4f}")

    return grid_search


def predict_new_document(pipeline: Pipeline,
                          document: str,
                          class_names: list) -> dict:
    """
    Classify a single new document — deployment-ready inference.
    """
    pred_class_idx = pipeline.predict([document])[0]
    pred_class = class_names[pred_class_idx]

    result = {"document": document[:100] + "...",
               "predicted_class": pred_class,
               "class_index": pred_class_idx}

    # Get probabilities if available
    if hasattr(pipeline, "predict_proba"):
        try:
            probs = pipeline.predict_proba([document])[0]
            result["confidence"] = round(float(probs[pred_class_idx]), 4)
            result["all_probabilities"] = {
                class_names[i]: round(float(p), 4)
                for i, p in enumerate(probs)
            }
        except Exception:
            pass

    return result


def main():
    print("=" * 65)
    print("  SVM TEXT CLASSIFICATION PIPELINE")
    print("=" * 65)

    # Load data
    train_data, test_data = load_news_data()

    # Build and train default pipeline
    print("\n[1] Training default pipeline (LinearSVC + TF-IDF)...")
    pipeline = build_text_svm_pipeline(
        C=1.0, max_features=50_000,
        ngram_range=(1, 2), use_probabilities=True
    )
    results = train_and_evaluate(train_data, test_data, pipeline)

    # Feature analysis
    print("\n[2] Feature importance analysis:")
    get_top_features_per_class(pipeline, test_data.target_names)

    # Error analysis
    print("\n[3] Error analysis:")
    analyze_errors(pipeline, test_data, results)

    # Hyperparameter tuning
    print("\n[4] Hyperparameter tuning:")
    grid_result = tune_svm_for_text(train_data)
    best_pipeline = grid_result.best_estimator_

    print("\n[5] Final tuned model evaluation:")
    final_results = train_and_evaluate(train_data, test_data, best_pipeline)

    # Inference demo
    print("\n[6] Inference on new documents:")
    test_docs = [
        "NASA scientists discovered a new exoplanet orbiting a distant star",
        "The patient was prescribed antibiotics for the bacterial infection",
        "The GPU acceleration dramatically improved the rendering pipeline",
        "The senator voted against the proposed healthcare legislation"
    ]

    for doc in test_docs:
        result = predict_new_document(
            best_pipeline, doc, test_data.target_names
        )
        print(f"\n  Input: '{doc}'")
        print(f"  → {result['predicted_class']}", end="")
        if "confidence" in result:
            print(f" (confidence: {result['confidence']:.3f})", end="")
        print()

    print("\n" + "="*65)
    print("  Pipeline complete.")
    print("  Recommendation: For production, deploy best_pipeline")
    print("  via joblib.dump() and serve with FastAPI.")
    print("="*65)


if __name__ == "__main__":
    main()
```

### Chapter Summary

- An SVM finds the hyperplane that maximally separates two classes — the maximum margin classifier. The margin is 2/||w|| and is defined by the support vectors — the nearest training points to the boundary

- Hard margin SVM requires perfect linear separability. Soft margin SVM introduces slack variables ξᵢ and the regularization parameter C: large C = small margin, tight fit (high variance); small C = large margin, more violations allowed (high bias)

- The kernel trick allows SVM to operate in high or infinite-dimensional feature spaces without explicit feature mapping, by replacing inner products xᵢ·xⱼ with a kernel function K(xᵢ, xⱼ)

- The four standard kernels are: Linear (K = x·z), Polynomial (K = (γx·z + r)^d), RBF/Gaussian (K = exp(-γ||x-z||²)), and Sigmoid. RBF is the default choice — start here

- Gamma controls RBF kernel width: small gamma = smooth global boundary (underfit); large gamma = complex local boundary (overfit). Always tune C and gamma jointly

- SVC is for small-to-medium datasets (n < 10,000). LinearSVC is for large datasets and text (O(n × d) training). SVR extends SVM to regression via ε-insensitive loss

- SVM excels on high-dimensional data, small datasets, and text classification. Avoid it for n > 100,000 (use LinearSVC instead), when feature importances are needed, or when online learning is required

- Feature scaling is mandatory for SVM — distance-based algorithm is severely affected by scale differences

### Cheat Sheet

```py
# SVM Classification
from sklearn.svm import SVC, LinearSVC
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# ALWAYS scale features before SVM
pipeline = Pipeline([
    ("scaler", StandardScaler()),          # MANDATORY
    ("svm", SVC(kernel="rbf",             # rbf is default choice
                C=1.0,                     # Regularization: try [0.1, 1, 10, 100]
                gamma="scale",             # Kernel width: try ['scale','auto', floats]
                probability=False,         # True = 5x slower, only if needed
                class_weight="balanced"))  # For imbalanced data
])

# Linear kernel — high-d data, text
SVC(kernel="linear", C=1.0)

# Polynomial kernel
SVC(kernel="poly", degree=3, C=1.0, gamma="scale", coef0=1.0)

# LinearSVC — large datasets, text (much faster)
from sklearn.svm import LinearSVC
LinearSVC(C=1.0, max_iter=10000)

# SVR — regression
from sklearn.svm import SVR
SVR(kernel="rbf", C=1.0, epsilon=0.1, gamma="scale")

# Hyperparameter tuning
param_grid = [
    {"svm__kernel": ["linear"], "svm__C": [0.01, 0.1, 1, 10, 100]},
    {"svm__kernel": ["rbf"],    "svm__C": [0.1, 1, 10, 100],
                                 "svm__gamma": ["scale", 0.001, 0.01, 0.1]}
]

# C parameter
# Small C → large margin, more violations, underfits
# Large C → small margin, few violations, overfits

# Gamma parameter (RBF)
# Small γ → wide kernel, smooth boundary, underfits
# Large γ → narrow kernel, complex boundary, overfits

# Kernel selection
# Linear:  text, high-d, linearly separable
# RBF:     default — try first when no prior knowledge
# Poly:    known polynomial relationships
```

### Revision Notes

- SVM = maximum margin classifier — finds the hyperplane with greatest distance from both classes

- Support vectors = points closest to boundary — they alone define the solution

- Hard margin → perfect separability required. Soft margin → allows violations via slack ξᵢ and C

- C tradeoff: large C = tight (overfit), small C = loose (underfit)

- Kernel trick: replace xᵢ·xⱼ with K(xᵢ,xⱼ) — implicit infinite-dimensional mapping

- RBF kernel: K(x,z) = exp(-γ||x-z||²). Gamma = width. Small γ = smooth, large γ = complex

- Dual formulation: only inner products appear → kernel replacement is valid (Mercer's theorem)

- LinearSVC = O(n×d) → use for text, large datasets. SVC = O(n² to n³) → small/medium data

- SVR: ε-insensitive tube — points inside ignored, only support vectors define regression

- Feature scaling MANDATORY — SVM uses distances, unscaled features distort geometry

### Further Reading

- The Nature of Statistical Learning Theory — Vapnik (SVM inventor): foundational text

- A Practical Guide to SVM Classification — Hsu et al. (LIBSVM team): https://www.csie.ntu.edu.tw/~cjlin/papers/guide/guide.pdf

- Sklearn SVM Documentation: https://scikit-learn.org/stable/modules/svm.html

- CS229 SVM Notes — Andrew Ng: https://cs229.stanford.edu/notes2022fall/cs229-notes3.pdf

- Kernel Methods for Pattern Analysis — Shawe-Taylor & Cristianini: advanced kernel theory

### Assignment

Build a complete SVM-based anomaly detection system for credit card fraud:

- Download the Credit Card Fraud Detection dataset from Kaggle (highly imbalanced — 0.17% fraud)

- Implement One-Class SVM (sklearn's OneClassSVM) trained only on legitimate transactions — it learns the normal boundary and flags anything outside as anomalous

- Compare One-Class SVM against a standard binary SVC(kernel='rbf', class_weight='balanced') trained on both classes

- Tune gamma and nu (for One-Class SVM) or C and gamma (for binary SVC) using cross-validation

- Evaluate both using AUC-PR (appropriate for extreme imbalance), precision, recall at multiple thresholds

- Find the optimal threshold for each model that minimizes total business cost: $500 per missed fraud, $10 per false alarm

- Write a 200-word analysis: which approach is better for this problem and why?

CHECKPOINT: Current Position: Part 7 → Chapter 46 Complete Next: Part 7 → Chapter 47: Unsupervised Learning — Clustering

Type "Continue" to proceed to Chapter 47.

