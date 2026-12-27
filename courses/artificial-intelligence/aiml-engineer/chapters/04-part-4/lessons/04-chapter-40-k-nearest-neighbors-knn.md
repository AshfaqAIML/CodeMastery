---
lesson_id: AIML-ENGINEER-CH04-L04
title: "K-Nearest Neighbors (KNN)"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 38
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-40-k-nearest-neighbors-knn"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# K-Nearest Neighbors (KNN)

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the theory and intuition behind KNN completely

- Implement KNN from scratch for both classification and regression

- Master all major distance metrics and when to use each

- Understand and address the Curse of Dimensionality

- Apply KNN professionally using scikit-learn with proper tuning

- Recognize when KNN is and is not the right choice

- Answer KNN interview questions confidently at all levels

### Introduction

K-Nearest Neighbors is one of the most intuitive algorithms in all of machine learning. Its core idea mirrors how humans naturally make decisions: to classify an unknown object, look at the most similar known objects and let them vote.

KNN is a lazy learner — it does no learning during training. Instead it memorizes the entire dataset and defers all computation to prediction time. This makes it unique among ML algorithms and gives it properties that no other model shares.

Despite its simplicity, KNN is surprisingly powerful and still used in production at companies like Spotify (music recommendation), Amazon (product similarity), and in medical diagnosis systems where interpretability of "most similar cases" matters.

Understanding KNN deeply also builds your intuition for distance metrics, nearest neighbor search, and vector similarity — concepts that are foundational to modern vector databases, RAG systems, and embedding-based search that dominate AI engineering in 2026.

### Theory and Intuition

### How KNN Works

```py
Given:
  Training set: {(x₁, y₁), (x₂, y₂), ..., (xₙ, yₙ)}
  A new query point: x_query
  Hyperparameter K: number of neighbors to consider

Algorithm:
  1. Compute distance from x_query to every training point
  2. Sort training points by distance (ascending)
  3. Select the K closest points — the K nearest neighbors
  4. For Classification: return the majority class among K neighbors
  5. For Regression:    return the mean (or weighted mean) of K neighbors
```

### Visual Intuition

Training data (2D feature space):

     ●  ●          ● = Class A
  ●     ●
        ★          ★ = Query point (unknown class)
   ▲  ▲
▲    ▲  ▲          ▲ = Class B

With K=3: find 3 nearest neighbors to ★
  Nearest 3: ▲, ▲, ● (2 Class B, 1 Class A)
  Decision: Class B (majority vote)

With K=7: find 7 nearest neighbors to ★
  Nearest 7: ▲, ▲, ▲, ●, ●, ●, ▲ (4 Class B, 3 Class A)
  Decision: Class B (majority vote still)

### The Lazy Learner Concept

# KNN is fundamentally different from all other algorithms

# Eager Learners (most algorithms):
#   Training:   Expensive (build model from data)
#   Prediction: Cheap (apply learned model)

# KNN (Lazy Learner):
#   Training:   Nearly free (just store training data)
#   Prediction: Expensive (compute distances to all training points)

# This has profound implications:
# → Adding new training data is trivially cheap (just append)
# → Prediction cost scales with training set size
# → Memory usage scales with training set size
# → Not suitable for real-time inference with large datasets
#   (without approximate nearest neighbor indexing)

### Distance Metrics

The choice of distance metric is one of the most important decisions in KNN. It defines what "similar" means in your problem.

### Euclidean Distance (L2)

d(x, y) = √Σᵢ(xᵢ - yᵢ)²

The straight-line distance between two points.
Most commonly used default.

### Manhattan Distance (L1)

d(x, y) = Σᵢ|xᵢ - yᵢ|

Sum of absolute differences along each axis.
Like navigating a city grid — you can only move
horizontally or vertically.

### Minkowski Distance (Lp)

d(x, y) = (Σᵢ|xᵢ - yᵢ|ᵖ)^(1/p)

Generalizes both:
  p = 1 → Manhattan
  p = 2 → Euclidean
  p → ∞ → Chebyshev (max absolute difference)

### Cosine Similarity

cos_sim(x, y) = (x · y) / (||x|| · ||y||)

cos_dist(x, y) = 1 - cos_sim(x, y)

Measures the ANGLE between two vectors — not their magnitude.
Perfect for text data and embeddings where magnitude is irrelevant.
Two documents with the same word proportions but different lengths
are considered identical by cosine similarity.

### Hamming Distance

d(x, y) = (1/n) Σᵢ 1[xᵢ ≠ yᵢ]

Proportion of positions where two vectors differ.
Used for categorical or binary features.

### From-Scratch Distance Implementation

```py
import numpy as np

class DistanceMetrics:
    """
    Complete collection of distance metrics used in KNN.
    All methods support vectorized computation for efficiency.
    """

    @staticmethod
    def euclidean(x, y):
        """L2 distance — straight line between two points."""
        return np.sqrt(np.sum((x - y) ** 2))

    @staticmethod
    def manhattan(x, y):
        """L1 distance — sum of absolute differences."""
        return np.sum(np.abs(x - y))

    @staticmethod
    def minkowski(x, y, p=2):
        """Lp distance — generalization of Euclidean and Manhattan."""
        return np.sum(np.abs(x - y) ** p) ** (1 / p)

    @staticmethod
    def cosine(x, y):
        """Cosine distance — angle between two vectors."""
        dot_product  = np.dot(x, y)
        norm_x       = np.linalg.norm(x)
        norm_y       = np.linalg.norm(y)
        if norm_x == 0 or norm_y == 0:
            return 1.0   # Max distance if either vector is zero
        similarity   = dot_product / (norm_x * norm_y)
        return 1.0 - similarity   # Convert similarity to distance

    @staticmethod
    def hamming(x, y):
        """Hamming distance — proportion of differing positions."""
        return np.mean(x != y)

    @staticmethod
    def chebyshev(x, y):
        """Chebyshev distance — maximum absolute difference."""
        return np.max(np.abs(x - y))

    @staticmethod
    def pairwise_euclidean(X, x_query):
        """
        Vectorized Euclidean distance from x_query to all points in X.
        Much faster than a Python loop.

        ||x - y||² = ||x||² + ||y||² - 2xᵀy
        """
        # Expand: ||X - x||² = ||X||² + ||x||² - 2X·x
        X_norm2   = np.sum(X ** 2, axis=1)        # (n,)
        x_norm2   = np.sum(x_query ** 2)           # scalar
        cross     = X @ x_query                    # (n,)
        dist_sq   = X_norm2 + x_norm2 - 2 * cross
        dist_sq   = np.maximum(dist_sq, 0)         # Numerical safety
        return np.sqrt(dist_sq)


# -------------------------------------------------------
# Demonstrate and compare all distance metrics
# -------------------------------------------------------
metrics = DistanceMetrics()

x = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 6.0, 3.0])

print("="*50)
print("  DISTANCE METRIC COMPARISON")
print("="*50)
print(f"\nVector x: {x}")
print(f"Vector y: {y}")
print()
print(f"{'Metric':<20} {'Distance':>12}")
print("-" * 35)
print(f"{'Euclidean (L2)':<20} {metrics.euclidean(x, y):>12.4f}")
print(f"{'Manhattan (L1)':<20} {metrics.manhattan(x, y):>12.4f}")
print(f"{'Minkowski (p=3)':<20} {metrics.minkowski(x, y, p=3):>12.4f}")
print(f"{'Cosine':<20} {metrics.cosine(x, y):>12.4f}")
print(f"{'Chebyshev':<20} {metrics.chebyshev(x, y):>12.4f}")

# Cosine vs Euclidean: key difference
print("\n--- Cosine vs Euclidean ---")
a = np.array([1.0, 2.0, 3.0])
b = np.array([2.0, 4.0, 6.0])   # Exactly 2× a
c = np.array([4.0, 0.0, 0.0])   # Same magnitude as b, different direction

print(f"a = {a}")
print(f"b = {b} (2× a — same direction)")
print(f"c = {c} (same magnitude as b, different direction)")
print()
print(f"Euclidean(a, b) = {metrics.euclidean(a, b):.4f}  "
      f"Cosine(a, b) = {metrics.cosine(a, b):.4f}")
print(f"Euclidean(a, c) = {metrics.euclidean(a, c):.4f}  "
      f"Cosine(a, c) = {metrics.cosine(a, c):.4f}")
print()
print("Cosine sees a and b as IDENTICAL (angle = 0)")
print("Euclidean sees them as different (b is twice as far)")
print("→ Use Cosine for text/embeddings where magnitude doesn't matter")
print("→ Use Euclidean for geometric/spatial data")
```

### Metric Selection Guide

```py
METRIC_GUIDE = {
    "Euclidean (L2)": {
        "use_when":   [
            "Features are continuous and on similar scales",
            "Geometric or spatial data",
            "Default choice after StandardScaling"
        ],
        "avoid_when": [
            "High-dimensional data (curse of dimensionality)",
            "Text or embedding data (use Cosine instead)",
            "Categorical features (use Hamming)"
        ],
        "example": "House price prediction: size, rooms, age"
    },
    "Manhattan (L1)": {
        "use_when":   [
            "Features have different importance",
            "Outliers are present (more robust than L2)",
            "Sparse data (many zeros)"
        ],
        "avoid_when": [
            "Pure geometric problems"
        ],
        "example": "Image pixel comparison, grid navigation"
    },
    "Cosine": {
        "use_when":   [
            "Text data (bag-of-words, TF-IDF)",
            "Word or sentence embeddings",
            "Document similarity",
            "Recommendation systems"
        ],
        "avoid_when": [
            "Data where magnitude matters",
            "Non-normalized, non-embedding data"
        ],
        "example": "Document similarity, music recommendation"
    },
    "Hamming": {
        "use_when":   [
            "Binary or one-hot encoded features",
            "Categorical data after encoding",
            "DNA sequences"
        ],
        "avoid_when": [
            "Continuous features"
        ],
        "example": "Spam filter with binary word presence features"
    }
}

for metric, info in METRIC_GUIDE.items():
    print(f"\n{metric}:")
    print(f"  Use when:   {info['use_when'][0]}")
    print(f"  Example:    {info['example']}")
```

### From-Scratch Implementation

```py
import numpy as np
from collections import Counter


class KNNClassifier:
    """
    K-Nearest Neighbors Classifier implemented from scratch.

    Supports:
    - Multiple distance metrics
    - Uniform and distance-weighted voting
    - Efficient vectorized distance computation
    """

    def __init__(self, k=5, metric="euclidean", weights="uniform"):
        """
        Parameters
        ----------
        k       : number of nearest neighbors
        metric  : 'euclidean', 'manhattan', 'cosine', 'minkowski'
        weights : 'uniform' (equal votes) or 'distance' (closer = more weight)
        """
        self.k       = k
        self.metric  = metric
        self.weights = weights
        self.X_train = None
        self.y_train = None

    def fit(self, X, y):
        """
        KNN training = memorize the training data.
        O(1) time, O(n·p) space.
        """
        self.X_train = np.array(X, dtype=float)
        self.y_train = np.array(y)
        self.classes_ = np.unique(y)
        return self

    def _compute_distances(self, x_query):
        """
        Compute distances from x_query to all training points.
        Vectorized for efficiency.
        """
        if self.metric == "euclidean":
            # Vectorized L2: ||X - x||² = ||X||² + ||x||² - 2X·x
            X_norm2 = np.sum(self.X_train ** 2, axis=1)
            x_norm2 = np.sum(x_query ** 2)
            cross   = self.X_train @ x_query
            dist_sq = X_norm2 + x_norm2 - 2 * cross
            return np.sqrt(np.maximum(dist_sq, 0))

        elif self.metric == "manhattan":
            return np.sum(np.abs(self.X_train - x_query), axis=1)

        elif self.metric == "cosine":
            dot     = self.X_train @ x_query
            norm_X  = np.linalg.norm(self.X_train, axis=1)
            norm_x  = np.linalg.norm(x_query)
            denom   = norm_X * norm_x
            denom   = np.where(denom == 0, 1e-10, denom)
            return 1.0 - dot / denom

        elif self.metric == "minkowski":
            p = getattr(self, "p", 2)
            return np.sum(np.abs(self.X_train - x_query) ** p,
                          axis=1) ** (1 / p)

        else:
            raise ValueError(f"Unknown metric: {self.metric}")

    def _predict_single(self, x_query):
        """Predict class for a single query point."""
        distances = self._compute_distances(x_query)

        # Get indices of K nearest neighbors
        k_indices = np.argsort(distances)[:self.k]
        k_labels  = self.y_train[k_indices]
        k_dists   = distances[k_indices]

        if self.weights == "uniform":
            # Simple majority vote
            vote = Counter(k_labels)
            return vote.most_common(1)[0][0]

        else:
            # Distance-weighted vote: closer neighbors vote more
            # Weight = 1 / distance (avoid division by zero)
            weights = 1.0 / (k_dists + 1e-10)

            # Accumulate weighted votes per class
            class_weights = {}
            for label, weight in zip(k_labels, weights):
                class_weights[label] = class_weights.get(label, 0) + weight

            return max(class_weights, key=class_weights.get)

    def predict(self, X):
        """Predict classes for all query points."""
        X = np.array(X, dtype=float)
        return np.array([self._predict_single(x) for x in X])

    def predict_proba(self, X):
        """
        Return class probability estimates.
        Based on fraction of K neighbors belonging to each class.
        """
        X = np.array(X, dtype=float)
        probas = []

        for x_query in X:
            distances = self._compute_distances(x_query)
            k_indices = np.argsort(distances)[:self.k]
            k_labels  = self.y_train[k_indices]
            k_dists   = distances[k_indices]

            if self.weights == "uniform":
                class_counts = Counter(k_labels)
                proba = np.array([
                    class_counts.get(c, 0) / self.k
                    for c in self.classes_
                ])
            else:
                weights = 1.0 / (k_dists + 1e-10)
                total_w = weights.sum()
                class_weights = {}
                for label, w in zip(k_labels, weights):
                    class_weights[label] = class_weights.get(label, 0) + w
                proba = np.array([
                    class_weights.get(c, 0) / total_w
                    for c in self.classes_
                ])

            probas.append(proba)

        return np.array(probas)

    def score(self, X, y):
        """Accuracy score."""
        return np.mean(self.predict(X) == np.array(y))


# -------------------------------------------------------
# KNN Regressor
# -------------------------------------------------------
class KNNRegressor:
    """
    K-Nearest Neighbors Regressor implemented from scratch.
    Predicts the (weighted) mean of K nearest neighbors.
    """

    def __init__(self, k=5, metric="euclidean", weights="uniform"):
        self.k       = k
        self.metric  = metric
        self.weights = weights
        self.X_train = None
        self.y_train = None

    def fit(self, X, y):
        self.X_train = np.array(X, dtype=float)
        self.y_train = np.array(y, dtype=float)
        return self

    def _compute_distances(self, x_query):
        if self.metric == "euclidean":
            return np.sqrt(np.sum((self.X_train - x_query) ** 2, axis=1))
        elif self.metric == "manhattan":
            return np.sum(np.abs(self.X_train - x_query), axis=1)
        else:
            raise ValueError(f"Unknown metric: {self.metric}")

    def _predict_single(self, x_query):
        distances = self._compute_distances(x_query)
        k_indices = np.argsort(distances)[:self.k]
        k_values  = self.y_train[k_indices]
        k_dists   = distances[k_indices]

        if self.weights == "uniform":
            return np.mean(k_values)
        else:
            w = 1.0 / (k_dists + 1e-10)
            return np.average(k_values, weights=w)

    def predict(self, X):
        X = np.array(X, dtype=float)
        return np.array([self._predict_single(x) for x in X])

    def score(self, X, y):
        """R² score."""
        y_pred = self.predict(X)
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        return 1 - ss_res / ss_tot


# -------------------------------------------------------
# Full Demonstration
# -------------------------------------------------------
from sklearn.datasets import load_iris, make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, accuracy_score
import matplotlib.pyplot as plt

print("=" * 55)
print("  KNN FROM SCRATCH — FULL DEMONSTRATION")
print("=" * 55)

# --- Classification on Iris ---
iris = load_iris()
X, y = iris.data, iris.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler    = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

# Test different K values
print("\n[Classification — Iris Dataset]")
print(f"{'K':>4} {'Uniform':>10} {'Distance-Weighted':>20}")
print("-" * 37)

for k in [1, 3, 5, 7, 11, 15]:
    knn_u = KNNClassifier(k=k, metric="euclidean", weights="uniform")
    knn_d = KNNClassifier(k=k, metric="euclidean", weights="distance")

    knn_u.fit(X_train_s, y_train)
    knn_d.fit(X_train_s, y_train)

    acc_u = knn_u.score(X_test_s, y_test)
    acc_d = knn_d.score(X_test_s, y_test)
    print(f"{k:>4} {acc_u:>10.4f} {acc_d:>20.4f}")

# Best K
best_knn = KNNClassifier(k=5, metric="euclidean", weights="distance")
best_knn.fit(X_train_s, y_train)
y_pred = best_knn.predict(X_test_s)

print(f"\nClassification Report (K=5, distance-weighted):")
print(classification_report(y_test, y_pred,
                              target_names=iris.target_names))

# --- Regression Demonstration ---
from sklearn.datasets import make_regression
from sklearn.metrics import mean_squared_error

X_r, y_r = make_regression(n_samples=300, n_features=3,
                             noise=20, random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

sc_r   = StandardScaler()
X_tr_s = sc_r.fit_transform(X_tr)
X_te_s = sc_r.transform(X_te)

print("\n[Regression]")
print(f"{'K':>4} {'Train R²':>10} {'Test R²':>10} {'Test RMSE':>12}")
print("-" * 40)

for k in [1, 3, 5, 10, 20]:
    knn_r = KNNRegressor(k=k, metric="euclidean", weights="distance")
    knn_r.fit(X_tr_s, y_tr)
    train_r2  = knn_r.score(X_tr_s, y_tr)
    test_r2   = knn_r.score(X_te_s, y_te)
    test_rmse = np.sqrt(mean_squared_error(y_te, knn_r.predict(X_te_s)))
    print(f"{k:>4} {train_r2:>10.4f} {test_r2:>10.4f} {test_rmse:>12.4f}")
```

### Choosing K — The Most Critical Hyperparameter

```py
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

np.random.seed(42)

X, y = make_classification(
    n_samples=800, n_features=10, n_informative=6,
    n_redundant=2, random_state=42
)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler    = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

# Evaluate K from 1 to 50
k_values    = range(1, 51)
train_accs  = []
test_accs   = []
cv_accs     = []
cv_stds     = []

for k in k_values:
    knn = KNeighborsClassifier(n_neighbors=k, metric="euclidean",
                                weights="distance", n_jobs=-1)

    # Training accuracy
    knn.fit(X_train_s, y_train)
    train_accs.append(knn.score(X_train_s, y_train))
    test_accs.append(knn.score(X_test_s, y_test))

    # Cross-validated accuracy (for proper model selection)
    cv_scores = cross_val_score(knn, X_train_s, y_train,
                                 cv=5, scoring="accuracy", n_jobs=-1)
    cv_accs.append(cv_scores.mean())
    cv_stds.append(cv_scores.std())

k_values  = list(k_values)
cv_accs   = np.array(cv_accs)
cv_stds   = np.array(cv_stds)

best_k     = k_values[np.argmax(cv_accs)]
best_cv    = max(cv_accs)

# Plot
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# Bias-Variance plot
axes[0].plot(k_values, train_accs, "b-", linewidth=2,
             label="Training Accuracy")
axes[0].plot(k_values, test_accs,  "r-", linewidth=2,
             label="Test Accuracy")
axes[0].axvline(x=best_k, color="green", linestyle="--",
                linewidth=2, label=f"Best K = {best_k}")
axes[0].set_xlabel("K (Number of Neighbors)")
axes[0].set_ylabel("Accuracy")
axes[0].set_title("KNN: K vs Accuracy\n"
                   "Small K = overfit, Large K = underfit")
axes[0].legend()
axes[0].grid(True, alpha=0.3)
axes[0].invert_xaxis()   # Flip so complexity decreases right→left

# CV accuracy with confidence band
axes[1].plot(k_values, cv_accs, "purple", linewidth=2,
             label="CV Accuracy")
axes[1].fill_between(k_values,
                      cv_accs - cv_stds,
                      cv_accs + cv_stds,
                      alpha=0.2, color="purple", label="±1 Std")
axes[1].axvline(x=best_k, color="green", linestyle="--",
                linewidth=2, label=f"Best K = {best_k}")
axes[1].scatter([best_k], [best_cv], color="green",
                zorder=5, s=100)
axes[1].set_xlabel("K (Number of Neighbors)")
axes[1].set_ylabel("CV Accuracy")
axes[1].set_title(f"CV Accuracy vs K\nBest K = {best_k} "
                   f"(CV Acc = {best_cv:.4f})")
axes[1].legend()
axes[1].grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

print(f"\nK Selection Results:")
print(f"  Best K (by CV):  {best_k}")
print(f"  Best CV Acc:     {best_cv:.4f}")
print(f"  Test Acc at K={best_k}: "
      f"{test_accs[best_k-1]:.4f}")

print(f"\nKey Observations:")
print(f"  K=1:  Train Acc = {train_accs[0]:.4f} "
      f"(memorizes every point — extreme overfit)")
print(f"  K={k_values[-1]:2d}: Train Acc = {train_accs[-1]:.4f} "
      f"(too smooth — underfit)")
print(f"  K={best_k:2d}: Train Acc = {train_accs[best_k-1]:.4f} "
      f"(best generalization)")
```

### Rules for Choosing K

K = 1:
  → Model memorizes every training point
  → Training accuracy = 100% always
  → Very sensitive to noise and outliers
  → Maximum overfitting

Small K (1-5):
  → Complex, jagged decision boundary
  → High variance, low bias
  → Good for: clean data, clearly separated classes

Large K (50+):
  → Very smooth decision boundary
  → Low variance, high bias
  → Model approaches a majority-class predictor
  → Underfitting

Rules of Thumb:
  → Start with K = √n where n = training set size
  → Always use odd K for binary classification (avoids ties)
  → Always select K using cross-validation
  → Distance-weighted KNN is usually better than uniform KNN
  → Consider the noise level: noisy data needs larger K

### The Curse of Dimensionality

This is the most critical concept for understanding KNN's limitations and one of the most important concepts in all of machine learning.

### What It Is

As the number of dimensions (features) increases, the notion of "nearness" breaks down. Points that appear close together in high-dimensional space are actually not meaningfully similar.

### The Mathematical Problem

```py
import numpy as np
import matplotlib.pyplot as plt

def demonstrate_curse_of_dimensionality():
    """
    Show how distance concentration makes KNN meaningless
    in high dimensions.
    """
    n_points  = 1000
    dims      = [1, 2, 5, 10, 50, 100, 500, 1000]
    results   = []

    np.random.seed(42)

    for d in dims:
        # Generate random points uniformly in d-dimensional unit hypercube
        points = np.random.uniform(0, 1, size=(n_points, d))
        query  = np.zeros(d)   # Origin as query point

        # Compute distances from query to all points
        distances = np.sqrt(np.sum(points**2, axis=1))

        # Relative contrast: (max_dist - min_dist) / min_dist
        # As this → 0, distances become meaningless
        min_d    = distances.min()
        max_d    = distances.max()
        mean_d   = distances.mean()
        contrast = (max_d - min_d) / (min_d + 1e-10)

        results.append({
            "dims":     d,
            "min":      min_d,
            "max":      max_d,
            "mean":     mean_d,
            "contrast": contrast,
            "std":      distances.std()
        })

    # Print table
    print(f"\n{'Dims':>6} {'Min Dist':>10} {'Max Dist':>10} "
          f"{'Mean Dist':>11} {'Contrast':>10}")
    print("-" * 52)
    for r in results:
        print(f"{r['dims']:>6} {r['min']:>10.4f} {r['max']:>10.4f} "
              f"{r['mean']:>11.4f} {r['contrast']:>10.4f}")

    print("\nAs dimensions increase:")
    print("  Min distance INCREASES (nearest neighbor drifts away)")
    print("  Contrast DECREASES (all distances become similar)")
    print("  KNN loses its ability to distinguish near from far")

    # Plot: distance distribution at different dimensions
    fig, axes = plt.subplots(2, 4, figsize=(16, 8))
    fig.suptitle("Curse of Dimensionality: Distance Distributions",
                 fontsize=13)

    for ax, d in zip(axes.flat, dims):
        points    = np.random.uniform(0, 1, size=(n_points, d))
        distances = np.sqrt(np.sum(points**2, axis=1))

        ax.hist(distances, bins=40, color="steelblue",
                edgecolor="white", alpha=0.8)
        ax.set_title(f"d = {d}\n"
                     f"Range: [{distances.min():.2f}, {distances.max():.2f}]")
        ax.set_xlabel("Distance")
        ax.set_ylabel("Count")

    plt.tight_layout()
    plt.show()

demonstrate_curse_of_dimensionality()
```

### The Sparsity Problem

```py
import numpy as np

def demonstrate_sparsity():
    """
    Show how data becomes exponentially sparse in high dimensions.
    To cover the same fraction of data volume requires
    exponentially more data.
    """
    print("\nData required to cover 10% of volume in each dimension:")
    print(f"{'Dimensions':>12} {'Side Length':>14} {'Points Needed':>15}")
    print("-" * 44)

    target_fraction = 0.10   # We want to cover 10% of the space

    for d in [1, 2, 3, 5, 10, 20, 50, 100]:
        # Side length of hypercube covering fraction f of volume:
        # l^d = f → l = f^(1/d)
        side_length   = target_fraction ** (1 / d)

        # Points needed to have expected 100 points in the region:
        # (assuming uniform distribution)
        points_needed = 100 / target_fraction

        print(f"{d:>12} {side_length:>14.4f} {points_needed:>15,.0f}")

    print("\nKey insight: In 100 dimensions, to find 10% of the data")
    print("in a neighborhood, that neighborhood spans 63% of each axis.")
    print("'Nearest neighbors' are no longer nearby in any meaningful sense.")

demonstrate_sparsity()
```

### Practical Implications and Fixes

```py
# CURSE OF DIMENSIONALITY: PRACTICAL FIXES

DIMENSIONALITY_FIXES = {

    "Feature Selection": {
        "description": "Remove irrelevant and redundant features",
        "tools": ["SelectKBest", "RFE", "Lasso regularization",
                  "Mutual information", "Feature importance from trees"],
        "when": "Many features, some clearly irrelevant"
    },

    "Dimensionality Reduction": {
        "description": "Project to lower-dimensional representation",
        "tools": ["PCA", "t-SNE (visualization only)", "UMAP",
                  "LDA (supervised)", "Autoencoders (deep learning)"],
        "when": "Features are correlated, structure exists in data"
    },

    "Use a Different Algorithm": {
        "description": "Switch to models that handle high dimensions better",
        "tools": ["Linear models (Ridge, Logistic Regression)",
                  "SVM with linear kernel",
                  "Tree-based models (Random Forest, XGBoost)",
                  "Neural networks"],
        "when": "n_features >> n_samples, KNN performance is poor"
    },

    "Collect More Data": {
        "description": "Fill the high-dimensional space more densely",
        "requirement": "Exponential in dimensions — usually impractical",
        "when": "Only feasible when dimensions are low-to-moderate"
    },

    "Approximate Nearest Neighbors": {
        "description": "Trade exact NN for approximate NN with speed gains",
        "tools": ["FAISS", "Annoy", "HNSW", "ScaNN"],
        "when": "Large datasets, real-time inference needed",
        "note": "Used in modern vector databases and RAG systems"
    }
}

for fix, details in DIMENSIONALITY_FIXES.items():
    print(f"\n{fix}:")
    for k, v in details.items():
        if isinstance(v, list):
            print(f"  {k}: {', '.join(v[:3])}")
        else:
            print(f"  {k}: {v}")
```

### Scikit-learn Implementation

```py
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor
from sklearn.model_selection import (GridSearchCV, cross_val_score,
                                      train_test_split, StratifiedKFold)
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.metrics import classification_report, roc_auc_score
import numpy as np
import matplotlib.pyplot as plt

# --------------------------------------------------------
# CLASSIFICATION: Breast Cancer Dataset
# --------------------------------------------------------
print("=" * 55)
print("  KNN CLASSIFICATION — Breast Cancer Dataset")
print("=" * 55)

data = load_breast_cancer()
X, y = data.data, data.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# KNN MUST be inside a Pipeline to prevent leakage during CV
pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("knn",    KNeighborsClassifier(n_jobs=-1))
])

# Grid search over K, metric, and weights
param_grid = {
    "knn__n_neighbors": [3, 5, 7, 9, 11, 15, 21],
    "knn__metric":      ["euclidean", "manhattan", "cosine"],
    "knn__weights":     ["uniform", "distance"]
}

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

grid_search = GridSearchCV(
    pipeline, param_grid,
    cv=cv, scoring="roc_auc",
    n_jobs=-1, verbose=0
)
grid_search.fit(X_train, y_train)

print(f"\nBest Parameters: {grid_search.best_params_}")
print(f"Best CV AUC-ROC: {grid_search.best_score_:.4f}")

# Final evaluation
y_pred = grid_search.predict(X_test)
y_prob = grid_search.predict_proba(X_test)[:, 1]

print(f"\nTest AUC-ROC: {roc_auc_score(y_test, y_prob):.4f}")
print(f"\nClassification Report:")
print(classification_report(y_test, y_pred,
                              target_names=data.target_names))

# --------------------------------------------------------
# REGRESSION: California Housing Dataset
# --------------------------------------------------------
print("\n" + "=" * 55)
print("  KNN REGRESSION — California Housing Dataset")
print("=" * 55)

housing = fetch_california_housing()
X_h, y_h = housing.data, housing.target

X_tr_h, X_te_h, y_tr_h, y_te_h = train_test_split(
    X_h, y_h, test_size=0.2, random_state=42
)

pipeline_reg = Pipeline([
    ("scaler", StandardScaler()),
    ("knn",    KNeighborsRegressor(n_jobs=-1))
])

param_grid_reg = {
    "knn__n_neighbors": [5, 10, 15, 20, 30],
    "knn__weights":     ["uniform", "distance"],
    "knn__metric":      ["euclidean", "manhattan"]
}

gs_reg = GridSearchCV(
    pipeline_reg, param_grid_reg,
    cv=5, scoring="r2",
    n_jobs=-1, verbose=0
)
gs_reg.fit(X_tr_h, y_tr_h)

print(f"\nBest Parameters: {gs_reg.best_params_}")
print(f"Best CV R²:      {gs_reg.best_score_:.4f}")
print(f"Test R²:         {gs_reg.score(X_te_h, y_te_h):.4f}")
```

### Decision Boundary Visualization

```py
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import ListedColormap
from sklearn.datasets import make_classification, make_moons, make_circles
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler

def plot_decision_boundaries(datasets, k_values):
    """
    Visualize how K controls decision boundary complexity.
    """
    fig, axes = plt.subplots(
        len(datasets), len(k_values),
        figsize=(4 * len(k_values), 4 * len(datasets))
    )

    colors  = ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    cmap    = ListedColormap(colors[:2])

    for row, (name, X, y) in enumerate(datasets):
        scaler = StandardScaler()
        X_s    = scaler.fit_transform(X)

        # Create mesh grid for boundary visualization
        x_min, x_max = X_s[:, 0].min() - 0.5, X_s[:, 0].max() + 0.5
        y_min, y_max = X_s[:, 1].min() - 0.5, X_s[:, 1].max() + 0.5
        xx, yy = np.meshgrid(
            np.linspace(x_min, x_max, 200),
            np.linspace(y_min, y_max, 200)
        )

        for col, k in enumerate(k_values):
            ax  = axes[row, col] if len(datasets) > 1 else axes[col]
            knn = KNeighborsClassifier(n_neighbors=k, weights="distance")
            knn.fit(X_s, y)

            Z = knn.predict(np.c_[xx.ravel(), yy.ravel()])
            Z = Z.reshape(xx.shape)

            ax.contourf(xx, yy, Z, alpha=0.3, cmap=cmap)
            ax.scatter(X_s[:, 0], X_s[:, 1], c=y,
                       cmap=cmap, edgecolors="k",
                       s=30, linewidth=0.5)

            train_acc = knn.score(X_s, y)
            ax.set_title(f"{name}\nK={k} | Train Acc={train_acc:.2f}")
            ax.set_xlabel("Feature 1")
            ax.set_ylabel("Feature 2")

    plt.suptitle("KNN Decision Boundaries: Effect of K", fontsize=13, y=1.01)
    plt.tight_layout()
    plt.show()

np.random.seed(42)
datasets = [
    ("Linear", *make_classification(n_samples=200, n_features=2,
                                     n_redundant=0, n_informative=2,
                                     random_state=42)[:2]),
    ("Moons",  *make_moons(n_samples=200, noise=0.2, random_state=42)),
    ("Circles",*make_circles(n_samples=200, noise=0.1,
                              factor=0.5, random_state=42))
]

# Unpack properly
datasets_formatted = []
for item in datasets:
    datasets_formatted.append(item)

plot_decision_boundaries(datasets_formatted, k_values=[1, 5, 15, 31])
```

### KNN for Recommendation Systems

KNN is widely used for item-based and user-based collaborative filtering.

```py
import numpy as np
from collections import defaultdict

class SimpleKNNRecommender:
    """
    Item-based collaborative filtering using KNN.
    Finds similar items based on user rating patterns.
    Used by Amazon, Netflix, Spotify in their early systems.
    """

    def __init__(self, k=5, metric="cosine"):
        self.k       = k
        self.metric  = metric
        self.item_matrix  = None
        self.item_names   = None
        self.user_item    = None

    def fit(self, user_item_matrix, item_names=None):
        """
        Parameters
        ----------
        user_item_matrix : shape (n_users, n_items)
                           rows = users, cols = items, values = ratings
        """
        self.user_item  = np.array(user_item_matrix, dtype=float)
        self.item_matrix = self.user_item.T   # (n_items, n_users)
        self.item_names  = (item_names if item_names is not None
                            else [f"Item_{i}" for i in range(len(self.item_matrix))])
        return self

    def _cosine_similarity(self, a, b):
        """Cosine similarity between two vectors."""
        denom = np.linalg.norm(a) * np.linalg.norm(b)
        if denom == 0:
            return 0.0
        return np.dot(a, b) / denom

    def get_similar_items(self, item_idx, k=None):
        """Find K most similar items to the given item."""
        k = k or self.k
        query_vector = self.item_matrix[item_idx]

        similarities = []
        for i, item_vector in enumerate(self.item_matrix):
            if i == item_idx:
                continue
            sim = self._cosine_similarity(query_vector, item_vector)
            similarities.append((i, sim))

        # Sort by similarity descending
        similarities.sort(key=lambda x: x[1], reverse=True)
        return similarities[:k]

    def recommend_for_user(self, user_idx, n_recommendations=5):
        """
        Recommend items for a user they haven't rated yet.
        Based on items similar to what they've already rated highly.
        """
        user_ratings  = self.user_item[user_idx]
        rated_items   = np.where(user_ratings > 0)[0]
        unrated_items = np.where(user_ratings == 0)[0]

        # Score each unrated item by similarity to rated items
        item_scores = defaultdict(float)
        for rated_idx in rated_items:
            rating = user_ratings[rated_idx]
            similar = self.get_similar_items(rated_idx, k=self.k)
            for sim_idx, similarity in similar:
                if sim_idx in unrated_items:
                    item_scores[sim_idx] += similarity * rating

        # Sort and return top recommendations
        sorted_items = sorted(item_scores.items(),
                               key=lambda x: x[1], reverse=True)
        return [(self.item_names[idx], score)
                for idx, score in sorted_items[:n_recommendations]]


# Demonstration: Movie Recommendation
# Rows = users, Cols = movies, Values = ratings (0 = not rated)
ratings_matrix = np.array([
    #   Action  Comedy  Drama   SciFi   Horror  Romance Thriller
    [5,     3,      0,      4,      0,      2,      4],   # User 0
    [4,     0,      0,      5,      1,      0,      4],   # User 1
    [0,     5,      4,      0,      0,      5,      0],   # User 2
    [0,     4,      5,      0,      0,      4,      0],   # User 3
    [3,     0,      0,      4,      5,      0,      5],   # User 4
    [5,     2,      0,      5,      3,      0,      5],   # User 5
    [0,     5,      5,      0,      0,      5,      0],   # User 6
])

movie_names = ["Action", "Comedy", "Drama",
               "SciFi", "Horror", "Romance", "Thriller"]

recommender = SimpleKNNRecommender(k=3, metric="cosine")
recommender.fit(ratings_matrix, item_names=movie_names)

print("=" * 50)
print("  KNN MOVIE RECOMMENDER")
print("=" * 50)

# Similar items
print("\nMovies most similar to 'SciFi':")
similar = recommender.get_similar_items(item_idx=3)
for name_idx, sim in similar:
    print(f"  {movie_names[name_idx]:<12}: similarity = {sim:.4f}")

# User recommendations
print("\nRecommendations for User 0 (Action/SciFi fan):")
print(f"  Already rated: "
      f"{[movie_names[i] for i in np.where(ratings_matrix[0] > 0)[0]]}")
recs = recommender.recommend_for_user(user_idx=0)
for movie, score in recs:
    print(f"  → {movie:<12}: score = {score:.4f}")
```

### Common Mistakes

Forgetting to scale features. KNN is entirely distance-based. A feature measured in thousands (income in dollars) will completely dominate a feature measured in single digits (age in years). Always StandardScale or MinMaxScale before KNN — this is the single most impactful thing you can do.

# WRONG — income (0-100000) dominates age (0-100)
knn.fit(X_raw, y)

# CORRECT — all features on same scale
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
Pipeline([("scaler", StandardScaler()), ("knn", KNeighborsClassifier())])

Using K=1 and reporting training accuracy. K=1 always achieves 100% training accuracy because every point is its own nearest neighbor. This is meaningless — always evaluate on held-out data.

Not using cross-validation to choose K. Choosing K by test set performance contaminates the test set. Always use cross-validation on the training set.

Applying KNN to high-dimensional data without dimensionality reduction. In high dimensions, all points become equidistant and KNN degrades to random guessing. Apply PCA or feature selection first.

Using Euclidean distance on text data. For text and embeddings, cosine similarity is almost always better. Euclidean distance is sensitive to document length; cosine is not.

### Interview Questions

### Beginner Level

Explain how KNN makes predictions.

KNN stores the entire training dataset. To predict for a new point, it computes the distance from that point to every training point, selects the K closest ones (nearest neighbors), and returns the majority class (classification) or mean value (regression) among those K neighbors. It is a lazy learner — no model is built during training.

What happens when K=1 and when K=N (all training points)?

When K=1, the model predicts the class of the single nearest neighbor — it memorizes training data perfectly (100% training accuracy) but is very sensitive to noise and outliers (high variance, overfitting). When K=N (all training points), the model always predicts the majority class regardless of the query point — it ignores all structure in the data (maximum underfitting, high bias).

Why must you scale features before applying KNN?

KNN decisions are based entirely on distances between data points. Features measured on large scales (income in dollars: 0–100,000) will dominate features on small scales (age: 0–100) simply because their numerical differences are larger. After StandardScaling, all features have mean 0 and std 1 — each feature contributes equally to the distance computation.

### Intermediate Level

What is the Curse of Dimensionality and how does it affect KNN?

As the number of dimensions grows, several problems emerge. The volume of space grows exponentially, so data becomes increasingly sparse — nearest neighbors are no longer truly close. All pairwise distances converge to the same value — the ratio of max to min distance approaches 1 — making it impossible to distinguish near from far. In practice, KNN degrades rapidly beyond ~20 meaningful dimensions. Solutions: apply PCA or feature selection to reduce dimensionality before using KNN.

What is the difference between uniform and distance-weighted KNN?

In uniform KNN, all K neighbors get equal votes regardless of how far they are. In distance-weighted KNN, each neighbor's vote is weighted by the inverse of its distance — closer neighbors have more influence. Distance weighting generally performs better because it is more robust to the choice of K and respects the intuition that very close neighbors should be trusted more than distant ones.

What are the time and space complexities of KNN prediction?

Training: O(1) time (just store data), O(n·p) space (store all n samples with p features). Prediction for one query: O(n·p) time (compute distance to every training point) and O(n) to sort. For m query points: O(m·n·p) total prediction time. This makes naive KNN impractical for large datasets — hence approximate nearest neighbor methods like FAISS and HNSW that reduce prediction to O(log n).

### Advanced Level

How do approximate nearest neighbor (ANN) algorithms make KNN scalable?

Exact KNN requires computing distances to all n training points — O(n) per query. ANN algorithms trade a small accuracy loss for massive speed gains using indexing structures. HNSW (Hierarchical Navigable Small World graphs) builds a multi-layer graph where each layer has increasingly sparse long-range connections. Queries navigate from the top layer down, pruning large portions of the search space. FAISS uses product quantization to compress vectors and GPU acceleration. These reduce query time to O(log n) or even O(1) at the cost of occasionally missing the true nearest neighbor — acceptable in most applications. This is the foundation of modern vector database systems used in RAG pipelines.

Explain how KNN relates to kernel density estimation and Parzen windows.

KNN and Parzen windows are both non-parametric density estimators. In a Parzen window (kernel density estimation), a fixed-radius window is placed around the query point and all training points within that radius contribute to the prediction, weighted by a kernel function. KNN inverts this — instead of fixing the radius, it fixes the number of neighbors K and lets the effective radius adapt to local data density. In sparse regions, the K-nearest ball grows large; in dense regions, it stays small. This adaptive bandwidth is why KNN naturally handles varying data density better than fixed-kernel methods.

### Practical Exercises

Exercise 1: Implement KNN from scratch with both uniform and distance-weighted voting. Compare both variants on the Iris, Breast Cancer, and Wine datasets across K values from 1 to 30. Plot accuracy vs K for both variants. Which is consistently better?

Exercise 2: Demonstrate the curse of dimensionality empirically. Generate classification datasets with 2, 5, 10, 20, 50, 100, and 500 features (keeping n=500 samples). For each, find the best K by CV and report the test accuracy. Plot test accuracy vs number of features. At what dimensionality does KNN break down?

Exercise 3: Build a KNN-based anomaly detector. The idea: points with large distances to their K nearest neighbors are anomalies. Implement this, test on a dataset with injected outliers, and compare against a simple Z-score approach.

Exercise 4: Implement a memory-efficient approximate KNN using a KD-tree (available in scipy). Compare its prediction time against naive KNN on datasets of 1K, 10K, and 100K points. At what size does the KD-tree become significantly faster?

Exercise 5: Build a content-based movie recommender using KNN and TF-IDF features from movie descriptions. Given a movie title, return the 5 most similar movies and explain why each was selected.

### Mini Project: KNN Intelligent Search Engine

```py
# knn_search_engine.py
# A complete KNN-powered semantic search and recommendation system
# Demonstrates KNN applied to real embedding-based similarity search

import numpy as np
import time
from collections import defaultdict


class KNNSearchEngine:
    """
    KNN-powered search and recommendation engine.

    Demonstrates:
    - Document similarity search using cosine distance
    - K-nearest neighbor retrieval
    - Distance-weighted ranking
    - Query expansion using KNN
    """

    def __init__(self, k=5):
        self.k           = k
        self.embeddings  = None
        self.documents   = None
        self.metadata    = None

    def _tfidf_vectorize(self, documents):
        """
        Simple TF-IDF vectorizer from scratch.
        Converts text documents to numerical vectors.
        """
        # Tokenize
        tokenized = [doc.lower().split() for doc in documents]
        vocab     = sorted(set(word for doc in tokenized for word in doc))
        word2idx  = {w: i for i, w in enumerate(vocab)}

        n_docs  = len(documents)
        n_words = len(vocab)

        # TF: term frequency per document
        tf_matrix = np.zeros((n_docs, n_words))
        for d_idx, tokens in enumerate(tokenized):
            for word in tokens:
                if word in word2idx:
                    tf_matrix[d_idx, word2idx[word]] += 1
            if len(tokens) > 0:
                tf_matrix[d_idx] /= len(tokens)

        # IDF: inverse document frequency
        df  = np.sum(tf_matrix > 0, axis=0)
        idf = np.log((n_docs + 1) / (df + 1)) + 1

        # TF-IDF
        tfidf = tf_matrix * idf

        # L2 normalize (prepares for cosine similarity)
        norms = np.linalg.norm(tfidf, axis=1, keepdims=True)
        norms = np.where(norms == 0, 1, norms)
        tfidf = tfidf / norms

        return tfidf, vocab, word2idx

    def fit(self, documents, metadata=None):
        """
        Index documents for KNN retrieval.
        """
        self.documents  = documents
        self.metadata   = metadata or [{}] * len(documents)

        print(f"Indexing {len(documents)} documents...")
        self.embeddings, self.vocab, self.word2idx = \
            self._tfidf_vectorize(documents)
        print(f"Vocabulary size: {len(self.vocab)}")
        print(f"Embedding shape: {self.embeddings.shape}")
        return self

    def _cosine_similarities(self, query_vector):
        """Compute cosine similarities between query and all documents."""
        # Embeddings are already L2 normalized
        # → dot product = cosine similarity
        return self.embeddings @ query_vector

    def search(self, query, k=None, return_scores=True):
        """
        Search for most relevant documents using KNN.

        Parameters
        ----------
        query        : search query string
        k            : number of results to return
        return_scores: whether to return similarity scores
        """
        k = k or self.k

        # Vectorize query using same vocabulary
        query_tokens  = query.lower().split()
        query_vector  = np.zeros(len(self.vocab))

        for word in query_tokens:
            if word in self.word2idx:
                query_vector[self.word2idx[word]] += 1

        # Normalize query vector
        norm = np.linalg.norm(query_vector)
        if norm > 0:
            query_vector /= norm

        # Compute similarities
        similarities = self._cosine_similarities(query_vector)

        # Get top K
        top_k_indices = np.argsort(similarities)[::-1][:k]

        results = []
        for idx in top_k_indices:
            result = {
                "rank":       len(results) + 1,
                "document":   self.documents[idx],
                "score":      float(similarities[idx]),
                "doc_idx":    int(idx),
                "metadata":   self.metadata[idx]
            }
            results.append(result)

        return results

    def find_similar_documents(self, doc_idx, k=None):
        """
        Find documents most similar to document at doc_idx.
        Used for content-based recommendation.
        """
        k = k or self.k
        query_vector  = self.embeddings[doc_idx]
        similarities  = self._cosine_similarities(query_vector)

        # Exclude the query document itself
        similarities[doc_idx] = -1

        top_k = np.argsort(similarities)[::-1][:k]

        return [
            {"document": self.documents[i],
             "score":    float(similarities[i]),
             "metadata": self.metadata[i]}
            for i in top_k
        ]

    def query_expansion_search(self, query, k=None, expand_k=3):
        """
        Advanced: expand query using KNN then re-search.
        Step 1: Initial search for top results
        Step 2: Use those results to expand the query
        Step 3: Re-search with expanded query

        This technique (query expansion) improves recall.
        """
        k = k or self.k

        # Step 1: Initial search
        initial_results = self.search(query, k=expand_k)

        if not initial_results:
            return self.search(query, k=k)

        # Step 2: Expand query using top result vectors
        expanded_vector = np.zeros(len(self.vocab))
        query_tokens = query.lower().split()
        for word in query_tokens:
            if word in self.word2idx:
                expanded_vector[self.word2idx[word]] += 1.0

        # Add weighted contribution from top results
        for result in initial_results:
            weight = result["score"]
            expanded_vector += weight * self.embeddings[result["doc_idx"]]

        # Normalize
        norm = np.linalg.norm(expanded_vector)
        if norm > 0:
            expanded_vector /= norm

        # Step 3: Re-search with expanded vector
        similarities = self._cosine_similarities(expanded_vector)
        top_k = np.argsort(similarities)[::-1][:k]

        return [
            {"rank":     i + 1,
             "document": self.documents[idx],
             "score":    float(similarities[idx]),
             "doc_idx":  int(idx),
             "metadata": self.metadata[idx]}
            for i, idx in enumerate(top_k)
        ]

    def print_results(self, results, title="Search Results"):
        """Pretty print search results."""
        print(f"\n{'='*60}")
        print(f"  {title}")
        print(f"{'='*60}")
        for r in results:
            score_bar = "█" * int(r["score"] * 20)
            print(f"\n  Rank {r['rank']} | Score: {r['score']:.4f} {score_bar}")
            print(f"  {r['document'][:100]}")
            if r.get("metadata"):
                for k, v in r["metadata"].items():
                    print(f"  [{k}: {v}]")


def main():
    # -------------------------------------------------------
    # Sample document corpus: AI/ML research papers (summaries)
    # -------------------------------------------------------
    documents = [
        "Deep learning neural networks achieve state of the art performance on image classification tasks",
        "Transformer models revolutionized natural language processing with attention mechanisms",
        "Convolutional neural networks excel at visual recognition and computer vision tasks",
        "Gradient descent optimization minimizes loss functions in machine learning models",
        "BERT and GPT are large language models trained on massive text corpora",
        "Reinforcement learning agents learn optimal policies through trial and error rewards",
        "Random forests ensemble multiple decision trees for robust classification",
        "Support vector machines find optimal hyperplanes for classification problems",
        "Recurrent neural networks process sequential data and time series effectively",
        "Transfer learning applies pretrained model knowledge to new downstream tasks",
        "Generative adversarial networks learn to generate realistic synthetic data",
        "Attention mechanisms allow models to focus on relevant parts of input sequences",
        "Regularization techniques like dropout and L2 prevent overfitting in neural networks",
        "K-means clustering groups unlabeled data into natural clusters",
        "Principal component analysis reduces dimensionality while preserving variance",
        "XGBoost gradient boosting achieves top results on structured tabular data",
        "Embeddings represent words and sentences as dense low-dimensional vectors",
        "Retrieval augmented generation combines search with language model generation",
        "Fine-tuning adapts pretrained language models to specific downstream tasks",
        "Vector databases enable efficient similarity search over high-dimensional embeddings",
    ]

    metadata = [
        {"topic": "Deep Learning",    "year": 2023},
        {"topic": "NLP/Transformers", "year": 2023},
        {"topic": "Computer Vision",  "year": 2022},
        {"topic": "Optimization",     "year": 2021},
        {"topic": "LLMs",             "year": 2024},
        {"topic": "RL",               "year": 2022},
        {"topic": "Classical ML",     "year": 2021},
        {"topic": "Classical ML",     "year": 2020},
        {"topic": "Deep Learning",    "year": 2021},
        {"topic": "Transfer Learning","year": 2023},
        {"topic": "Generative AI",    "year": 2023},
        {"topic": "Attention",        "year": 2023},
        {"topic": "Regularization",   "year": 2022},
        {"topic": "Clustering",       "year": 2021},
        {"topic": "Dimensionality",   "year": 2020},
        {"topic": "Gradient Boosting","year": 2023},
        {"topic": "Embeddings",       "year": 2023},
        {"topic": "RAG",              "year": 2024},
        {"topic": "Fine-Tuning",      "year": 2024},
        {"topic": "Vector DBs",       "year": 2024},
    ]

    # Build search engine
    engine = KNNSearchEngine(k=5)
    engine.fit(documents, metadata=metadata)

    # Test 1: Basic search
    query = "language model attention transformer"
    results = engine.search(query, k=5)
    engine.print_results(results, f"Basic Search: '{query}'")

    # Test 2: Similar document recommendation
    print(f"\n{'='*60}")
    print(f"  Documents similar to: '{documents[4][:50]}...'")
    print(f"{'='*60}")
    similar = engine.find_similar_documents(doc_idx=4, k=5)
    for i, r in enumerate(similar, 1):
        print(f"\n  Rank {i} | Score: {r['score']:.4f}")
        print(f"  {r['document'][:80]}")

    # Test 3: Query expansion
    query2  = "vector search embeddings"
    basic   = engine.search(query2, k=5)
    expanded = engine.query_expansion_search(query2, k=5, expand_k=3)

    engine.print_results(basic,    f"Basic Search: '{query2}'")
    engine.print_results(expanded, f"Query-Expanded Search: '{query2}'")

    print(f"\n{'='*60}")
    print(f"  SEARCH ENGINE DEMO COMPLETE")
    print(f"  Documents indexed: {len(documents)}")
    print(f"  Vocabulary size:   {len(engine.vocab)}")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- KNN is a lazy learner — it stores training data and defers all computation to prediction time, making training O(1) but prediction O(n·p)

- For classification KNN uses majority vote among K neighbors; for regression it uses the mean (or weighted mean)

- Distance metric choice is critical: Euclidean for geometric/spatial data, Cosine for text and embeddings, Manhattan for sparse data with outliers, Hamming for categorical features

- K is the most important hyperparameter: small K overfits (high variance), large K underfits (high bias) — always select with cross-validation

- Distance-weighted KNN (weight = 1/distance) consistently outperforms uniform voting

- The Curse of Dimensionality causes all distances to converge as dimensions grow — KNN degrades rapidly beyond ~20 meaningful features

- Always StandardScale features before KNN — unscaled features with large magnitudes completely dominate distance computation

- KNN is the conceptual foundation of modern vector databases, semantic search, and RAG retrieval systems

- Approximate nearest neighbor methods (FAISS, HNSW) scale KNN to millions of points by trading exact results for speed

### Cheat Sheet

```py
# Scikit-learn KNN
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Classification
pipeline = Pipeline([
    ("scaler", StandardScaler()),          # ALWAYS scale first
    ("knn", KNeighborsClassifier(
        n_neighbors=5,                     # K — tune with CV
        metric="euclidean",                # or "cosine", "manhattan"
        weights="distance",                # better than "uniform"
        n_jobs=-1                          # use all cores
    ))
])

# Regression
KNeighborsRegressor(n_neighbors=10, weights="distance")

# Hyperparameter tuning
from sklearn.model_selection import GridSearchCV
param_grid = {
    "knn__n_neighbors": [3, 5, 7, 11, 15, 21],
    "knn__metric":      ["euclidean", "manhattan", "cosine"],
    "knn__weights":     ["uniform", "distance"]
}
GridSearchCV(pipeline, param_grid, cv=5, scoring="roc_auc")

# Rules of Thumb
# K ≈ √n (starting point)
# Odd K for binary classification (avoids ties)
# Always CV to select K
# Scale features — most critical step
# Use Cosine for text/embeddings
# Use dimensionality reduction if n_features > 20

# Complexity
# Training:   O(1) time,  O(n·p) space
# Prediction: O(n·p) time per query
# → Use FAISS/HNSW for large-scale deployment
```

### Revision Notes

- KNN = lazy learner; stores everything; no training; all work at prediction time

- Classification: majority vote | Regression: mean of K neighbors

- Key hyperparameters: K (bias-variance), metric (defines similarity), weights (uniform vs distance)

- K=1 → always 100% train accuracy → meaningless; choose K via cross-validation

- Distance metrics: Euclidean (default), Manhattan (robust), Cosine (text/embeddings), Hamming (categorical)

- Curse of Dimensionality: distances converge in high dimensions; fix with PCA or feature selection

- ALWAYS StandardScale before KNN — unscaled features dominate distance

- Prediction complexity: O(n·p) → use FAISS/HNSW for large n

- Modern use: conceptual foundation of vector databases, semantic search, RAG retrieval

### Further Reading

- Scikit-learn KNN Docs: https://scikit-learn.org/stable/modules/neighbors.html

- FAISS Library (Facebook AI): https://github.com/facebookresearch/faiss

- HNSW Paper: https://arxiv.org/abs/1603.09320

- Curse of Dimensionality (ESL Chapter 2): https://hastie.su.domains/ElemStatLearn/

- Annoy (Spotify ANN library): https://github.com/spotify/annoy

### Assignment

Build a Complete KNN Analysis System that:

- Accepts any classification dataset and automatically preprocesses it

- Evaluates KNN across K values from 1 to 50, all three metrics (Euclidean, Manhattan, Cosine), and both weight schemes — reporting CV accuracy for each

- Plots decision boundaries for the best K in 2D (apply PCA if needed)

- Demonstrates the curse of dimensionality by adding noise features one at a time and tracking how CV accuracy degrades

- Implements dimensionality reduction (PCA) before KNN and shows how many components recover the best accuracy

- Compares naive KNN prediction time vs scikit-learn's KD-tree on datasets of increasing size

- Produces a final report: best hyperparameters, decision boundary plot, dimensionality analysis curve, speed comparison table

Test on: Iris, Breast Cancer, Wine, and one high-dimensional dataset (>50 features) of your choice.

CHECKPOINT: Current Position: Part 7 → Chapter 41 Complete Next: Part 7 → Chapter 42: Naive Bayes

Type "Continue" to proceed to Chapter 42.

