---
lesson_id: AIML-ENGINEER-CH04-L10
title: "Unsupervised Learning — Clustering"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 50
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-46-unsupervised-learning-clustering"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Unsupervised Learning — Clustering

### Learning Objectives

By the end of this chapter you will be able to:

- Understand what clustering is and where it fits in the ML workflow

- Implement K-Means from scratch and understand its convergence guarantees

- Apply K-Means++ initialization and explain why it matters

- Use the elbow method and silhouette score to choose the optimal K

- Understand DBSCAN and when density-based clustering outperforms centroid-based approaches

- Apply hierarchical clustering and read dendrograms

- Understand Gaussian Mixture Models as a probabilistic generalization of K-Means

- Build real customer segmentation systems using clustering

- Evaluate clustering quality without ground truth labels

- Answer every clustering interview question with depth and precision

### Introduction

Clustering is the art of finding structure in data that has no labels. It is one of the most widely applied techniques in practical AI/ML engineering — not because it produces a model that predicts a target, but because it reveals the natural organization of data that humans have not yet thought to label.

In production AI systems, clustering appears everywhere. Customer segmentation for personalized marketing. Document organization for RAG knowledge bases. Anomaly detection as the outlier that fits no cluster. Image compression by replacing pixels with cluster centroids. Recommendation system cold-start by grouping users with similar behavior patterns. Embeddings analysis by clustering LLM representations to understand what a model has learned.

Understanding clustering is not optional for an AI/ML engineer. It is the primary tool for making sense of unstructured, unlabeled data — and in 2026, most of the world's data remains unlabeled.

### What is Clustering?

Clustering is the task of partitioning a dataset into groups — clusters — such that points within a cluster are more similar to each other than to points in other clusters. The notion of "similar" is defined by a distance metric, a density function, or a probabilistic model depending on the algorithm.

```py
import numpy as np
import pandas as pd
from sklearn.datasets import make_blobs, make_moons, make_circles
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import (
    KMeans, DBSCAN, AgglomerativeClustering
)
from sklearn.mixture import GaussianMixture
from sklearn.metrics import (
    silhouette_score, davies_bouldin_score,
    calinski_harabasz_score, adjusted_rand_score
)
import warnings
warnings.filterwarnings("ignore")

# The fundamental clustering challenge: find K in unknown data
np.random.seed(42)
X_demo, y_true = make_blobs(
    n_samples=500, centers=4,
    cluster_std=0.8, random_state=42
)

print("Clustering Task:")
print(f"  Dataset shape:   {X_demo.shape}")
print(f"  True clusters:   {len(np.unique(y_true))}")
print(f"  Labels provided: NO — we must discover the structure")
print()
print("The algorithm sees only X — not y_true.")
print("Its job: partition 500 points into meaningful groups.")
```

### Clustering vs Classification

```py
CLUSTERING_VS_CLASSIFICATION = {
    "Supervision":    ("No labels"           , "Has labels"),
    "Goal":           ("Discover structure"  , "Learn to predict labels"),
    "Output":         ("Cluster assignments" , "Class predictions"),
    "Evaluation":     ("Internal metrics"    , "Accuracy, F1, AUC-ROC"),
    "Ground truth":   ("Not required"        , "Required for training"),
    "Examples": (
        "Customer segmentation, topic modeling, image compression",
        "Spam detection, churn prediction, image classification"
    )
}

print("Clustering vs Classification:")
print(f"{'Dimension':<18} {'Clustering':<35} {'Classification'}")
print("-" * 80)
for dim, (cluster_val, class_val) in CLUSTERING_VS_CLASSIFICATION.items():
    print(f"{dim:<18} {cluster_val:<35} {class_val}")
```

### K-Means Clustering

K-Means is the most widely used clustering algorithm. It partitions n data points into K clusters by iteratively assigning points to their nearest centroid and recomputing centroids.

### The K-Means Algorithm

Initialize: Place K centroids μ₁, μ₂, ..., μK randomly

Repeat until convergence:
  Assignment step:  Assign each point xᵢ to the nearest centroid
                    cᵢ = argmin_k ||xᵢ - μk||²

  Update step:      Recompute each centroid as the mean of its assigned points
                    μk = (1/|Ck|) Σᵢ∈Ck xᵢ

Convergence:  When assignments no longer change (or change < tolerance)

### K-Means Objective

K-Means minimizes the Within-Cluster Sum of Squares (WCSS), also called inertia:

J = Σk Σᵢ∈Ck ||xᵢ - μk||²

Sum of squared distances of each point to its cluster centroid.
Minimizing J → compact, tight clusters.

### K-Means From Scratch

```py
class KMeansScratch:
    """
    K-Means clustering implemented from scratch.
    Demonstrates the exact algorithm used by sklearn.

    Convergence: guaranteed — WCSS decreases or stays same each iteration.
    Optimality:  NOT guaranteed — converges to local minimum, not global.
    Solution:    Multiple random initializations (n_init parameter).

    Time:  O(n × K × d × iterations) per run
    Space: O(n × K) for distance matrix
    """

    def __init__(self, K: int, max_iters: int = 300,
                 tol: float = 1e-4, n_init: int = 10,
                 random_state: int = 42):
        self.K = K
        self.max_iters = max_iters
        self.tol = tol
        self.n_init = n_init
        self.random_state = random_state

        self.centroids_ = None
        self.labels_ = None
        self.inertia_ = None
        self.n_iter_ = None

    def _initialize_centroids(self, X: np.ndarray,
                               method: str = "random") -> np.ndarray:
        """
        Initialize K centroids.

        Random initialization: Choose K random data points as centroids.
        Fast but can lead to poor local minima.

        K-Means++ (covered in detail later):
        Spreads initial centroids far apart — much better in practice.
        """
        n = X.shape[0]
        rng = np.random.RandomState(self.random_state)

        if method == "random":
            indices = rng.choice(n, size=self.K, replace=False)
            return X[indices].copy()

        elif method == "kmeans++":
            return self._kmeans_plus_plus_init(X, rng)

    def _kmeans_plus_plus_init(self, X: np.ndarray,
                                rng: np.random.RandomState) -> np.ndarray:
        """
        K-Means++ initialization.
        Each new centroid is chosen with probability proportional
        to its squared distance from the nearest existing centroid.
        Guarantees O(log K) approximation to optimal WCSS.
        """
        n = X.shape[0]
        centroids = []

        # First centroid: random point
        first_idx = rng.randint(0, n)
        centroids.append(X[first_idx].copy())

        for k in range(1, self.K):
            # Compute squared distance from each point to nearest centroid
            centroid_array = np.array(centroids)
            distances = np.min(
                np.sum((X[:, np.newaxis, :] - centroid_array[np.newaxis, :, :]) ** 2,
                       axis=2),
                axis=1
            )  # Shape: (n,)

            # Sample next centroid proportional to squared distance
            # Points far from any centroid are more likely to be chosen
            probabilities = distances / distances.sum()
            next_idx = rng.choice(n, p=probabilities)
            centroids.append(X[next_idx].copy())

        return np.array(centroids)

    def _assign_clusters(self, X: np.ndarray,
                          centroids: np.ndarray) -> np.ndarray:
        """
        Assign each point to nearest centroid.
        Time: O(n × K × d)
        """
        # Vectorized: compute all distances simultaneously
        # X shape: (n, d), centroids shape: (K, d)
        diff = X[:, np.newaxis, :] - centroids[np.newaxis, :, :]  # (n, K, d)
        distances = np.sum(diff ** 2, axis=2)                      # (n, K)
        return np.argmin(distances, axis=1)                        # (n,)

    def _update_centroids(self, X: np.ndarray,
                           labels: np.ndarray) -> np.ndarray:
        """
        Recompute centroids as mean of assigned points.
        Handle empty clusters by reinitializing to random points.
        Time: O(n × d)
        """
        n, d = X.shape
        new_centroids = np.zeros((self.K, d))

        for k in range(self.K):
            mask = labels == k
            if mask.sum() > 0:
                new_centroids[k] = X[mask].mean(axis=0)
            else:
                # Empty cluster: reinitialize to random point
                # This prevents degenerate solutions
                new_centroids[k] = X[np.random.randint(n)]

        return new_centroids

    def _compute_inertia(self, X: np.ndarray, labels: np.ndarray,
                          centroids: np.ndarray) -> float:
        """WCSS: sum of squared distances to cluster centroids."""
        total = 0.0
        for k in range(self.K):
            mask = labels == k
            if mask.sum() > 0:
                diff = X[mask] - centroids[k]
                total += np.sum(diff ** 2)
        return total

    def _run_single(self, X: np.ndarray,
                    init_method: str) -> tuple:
        """Single run of K-Means from one initialization."""
        centroids = self._initialize_centroids(X, method=init_method)
        labels = None

        for iteration in range(self.max_iters):
            # Assignment step
            new_labels = self._assign_clusters(X, centroids)

            # Update step
            new_centroids = self._update_centroids(X, new_labels)

            # Check convergence: max centroid shift < tolerance
            centroid_shift = np.max(
                np.linalg.norm(new_centroids - centroids, axis=1)
            )

            centroids = new_centroids
            labels = new_labels

            if centroid_shift < self.tol:
                return centroids, labels, iteration + 1, self._compute_inertia(X, labels, centroids)

        return centroids, labels, self.max_iters, self._compute_inertia(X, labels, centroids)

    def fit(self, X: np.ndarray,
            init_method: str = "kmeans++") -> 'KMeansScratch':
        """
        Fit K-Means with multiple random initializations.
        Returns the run with lowest inertia (best WCSS).
        """
        best_inertia = float('inf')
        best_centroids = None
        best_labels = None
        best_iters = None

        print(f"K-Means (K={self.K}, n_init={self.n_init}, "
              f"init='{init_method}'):")

        for run in range(self.n_init):
            # Use different seed each run
            self.random_state = run * 13 + 42
            centroids, labels, n_iters, inertia = self._run_single(
                X, init_method
            )
            print(f"  Run {run+1:2d}: inertia={inertia:10.2f}, "
                  f"iters={n_iters:3d}", end="")

            if inertia < best_inertia:
                best_inertia   = inertia
                best_centroids = centroids
                best_labels    = labels
                best_iters     = n_iters
                print(" ← best")
            else:
                print()

        self.centroids_ = best_centroids
        self.labels_    = best_labels
        self.inertia_   = best_inertia
        self.n_iter_    = best_iters

        print(f"\nFinal: inertia={self.inertia_:.2f}, "
              f"iters={self.n_iter_}")
        return self

    def predict(self, X: np.ndarray) -> np.ndarray:
        """Assign new points to nearest centroid."""
        return self._assign_clusters(X, self.centroids_)

    def fit_predict(self, X: np.ndarray,
                    init_method: str = "kmeans++") -> np.ndarray:
        return self.fit(X, init_method).labels_


# ─── Test on synthetic data ─────────────────────────────────────

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_demo)

print("=" * 55)
print("FROM-SCRATCH K-MEANS")
print("=" * 55)

km_scratch = KMeansScratch(K=4, n_init=5, max_iters=300)
labels_scratch = km_scratch.fit_predict(X_scaled)

# Evaluate quality (since we have ground truth for this demo)
ari = adjusted_rand_score(y_true, labels_scratch)
sil = silhouette_score(X_scaled, labels_scratch)

print(f"\nAdjusted Rand Index (vs true labels): {ari:.4f}")
print(f"Silhouette Score:                      {sil:.4f}")
print(f"Inertia (WCSS):                        {km_scratch.inertia_:.2f}")
```

### K-Means++ Initialization

Standard random initialization often converges to poor local minima. K-Means++ spreads the initial centroids intelligently, leading to better solutions faster.

```py
def compare_initialization_methods(X: np.ndarray,
                                    K: int = 4,
                                    n_runs: int = 20) -> None:
    """
    Compare random vs K-Means++ initialization empirically.
    Shows why K-Means++ is the default in sklearn.

    K-Means++ guarantee (Arthur & Vassilvitskii, 2007):
    Expected WCSS ≤ 8(ln K + 2) × optimal WCSS
    This is an O(log K) approximation guarantee.
    Random initialization has no such guarantee.
    """
    from sklearn.cluster import KMeans

    random_inertias = []
    kpp_inertias    = []
    random_iters    = []
    kpp_iters       = []

    for seed in range(n_runs):
        # Random initialization
        km_random = KMeans(n_clusters=K, init="random",
                           n_init=1, random_state=seed)
        km_random.fit(X)
        random_inertias.append(km_random.inertia_)
        random_iters.append(km_random.n_iter_)

        # K-Means++ initialization
        km_kpp = KMeans(n_clusters=K, init="k-means++",
                        n_init=1, random_state=seed)
        km_kpp.fit(X)
        kpp_inertias.append(km_kpp.inertia_)
        kpp_iters.append(km_kpp.n_iter_)

    print("Initialization Method Comparison:")
    print("=" * 55)
    print(f"{'Metric':<30} {'Random':<15} {'K-Means++'}")
    print("-" * 55)
    print(f"{'Mean Inertia':<30} {np.mean(random_inertias):<15.2f} "
          f"{np.mean(kpp_inertias):.2f}")
    print(f"{'Std Inertia':<30} {np.std(random_inertias):<15.2f} "
          f"{np.std(kpp_inertias):.2f}")
    print(f"{'Min Inertia (best run)':<30} {np.min(random_inertias):<15.2f} "
          f"{np.min(kpp_inertias):.2f}")
    print(f"{'Max Inertia (worst run)':<30} {np.max(random_inertias):<15.2f} "
          f"{np.max(kpp_inertias):.2f}")
    print(f"{'Mean Iterations to Converge':<30} {np.mean(random_iters):<15.1f} "
          f"{np.mean(kpp_iters):.1f}")

    improvement = (np.mean(random_inertias) - np.mean(kpp_inertias)) / np.mean(random_inertias)
    print(f"\nK-Means++ improves inertia by {improvement:.1%} on average")
    print(f"K-Means++ also reduces iteration count by "
          f"{np.mean(random_iters)-np.mean(kpp_iters):.1f} iterations on average")
    print(f"\nConclusion: Always use K-Means++ (sklearn default)")


compare_initialization_methods(X_scaled, K=4, n_runs=20)
```

### Choosing K — The Elbow Method and Silhouette Score

Choosing the right K is the central challenge in K-Means. There is no single universally correct method — use multiple approaches and triangulate.

```py
def elbow_method(X: np.ndarray, k_range: range = range(1, 11),
                  n_init: int = 10) -> dict:
    """
    Elbow Method: Plot WCSS (inertia) vs K.
    The "elbow" — where the rate of decrease slows dramatically —
    suggests the optimal K.

    Intuition: Adding more clusters always decreases WCSS.
    But the marginal improvement drops sharply after the true K.
    The elbow marks the point of diminishing returns.

    Limitation: The elbow is sometimes ambiguous (gradual curve, no clear kink).
    Always combine with silhouette analysis.
    """
    inertias = []
    models   = {}

    for k in k_range:
        km = KMeans(n_clusters=k, n_init=n_init,
                    init="k-means++", random_state=42)
        km.fit(X)
        inertias.append(km.inertia_)
        models[k] = km

    # Find elbow using the "kneedle" heuristic:
    # Normalize inertia to [0,1] and find max distance from the diagonal line
    inertias_norm = np.array(inertias)
    inertias_norm = (inertias_norm - inertias_norm.min()) / (
        inertias_norm.max() - inertias_norm.min()
    )
    k_values_norm = np.linspace(0, 1, len(k_range))

    # Distance from point to line connecting first and last point
    line_vec = np.array([k_values_norm[-1] - k_values_norm[0],
                          inertias_norm[-1] - inertias_norm[0]])
    line_vec_norm = line_vec / np.linalg.norm(line_vec)

    distances = []
    for i in range(len(k_range)):
        point_vec = np.array([k_values_norm[i] - k_values_norm[0],
                               inertias_norm[i] - inertias_norm[0]])
        dist = abs(np.cross(line_vec_norm, point_vec))
        distances.append(dist)

    elbow_k = list(k_range)[np.argmax(distances)]

    print("Elbow Method Analysis:")
    print("=" * 45)
    print(f"{'K':<8} {'Inertia':<15} {'Δ Inertia':<15} {'% Reduction'}")
    print("-" * 45)

    for i, (k, inertia) in enumerate(zip(k_range, inertias)):
        delta = inertias[i-1] - inertia if i > 0 else 0
        pct   = delta / inertias[i-1] * 100 if i > 0 else 0
        marker = " ← elbow" if k == elbow_k else ""
        print(f"{k:<8} {inertia:<15.2f} {delta:<15.2f} "
              f"{pct:<8.1f}%{marker}")

    print(f"\nDetected elbow at K={elbow_k}")
    return {"inertias": inertias, "elbow_k": elbow_k, "models": models}


def silhouette_analysis(X: np.ndarray,
                         k_range: range = range(2, 11),
                         n_init: int = 10) -> dict:
    """
    Silhouette Analysis: measures how well-separated clusters are.

    For each point i:
    a(i) = average distance to other points in the SAME cluster
    b(i) = average distance to points in the NEAREST OTHER cluster

    Silhouette score for point i:
    s(i) = (b(i) - a(i)) / max(a(i), b(i))

    Ranges from -1 to +1:
    +1: point is far from neighboring clusters — well-clustered
     0: point is on or near the boundary between clusters
    -1: point may have been assigned to wrong cluster

    Mean silhouette score across all points → cluster quality metric.
    HIGHER IS BETTER. Choose K with highest mean silhouette.

    Limitation: Favors convex, globular clusters.
                May not work well for DBSCAN or non-spherical clusters.
    """
    silhouette_scores = {}
    per_cluster_scores = {}

    print("Silhouette Analysis:")
    print("=" * 50)
    print(f"{'K':<8} {'Silhouette':<15} {'Quality Assessment'}")
    print("-" * 50)

    best_k = None
    best_score = -1

    for k in k_range:
        km = KMeans(n_clusters=k, n_init=n_init,
                    init="k-means++", random_state=42)
        labels = km.fit_predict(X)

        score = silhouette_score(X, labels)
        silhouette_scores[k] = score

        if score > best_score:
            best_score = score
            best_k = k

        if score >= 0.7:
            quality = "Excellent"
        elif score >= 0.5:
            quality = "Good"
        elif score >= 0.25:
            quality = "Fair"
        else:
            quality = "Poor (clusters may overlap)"

        marker = " ← BEST" if k == best_k else ""
        print(f"{k:<8} {score:<15.4f} {quality}{marker}")

    print(f"\nOptimal K by silhouette: {best_k} "
          f"(score={best_score:.4f})")
    return {"scores": silhouette_scores, "best_k": best_k}


def additional_cluster_metrics(X: np.ndarray, labels: np.ndarray) -> dict:
    """
    Additional clustering quality metrics.

    Davies-Bouldin Index (DBI):
    Average ratio of within-cluster scatter to between-cluster distance.
    Lower is better. Best possible = 0.

    Calinski-Harabasz Index (CHI) / Variance Ratio Criterion:
    Ratio of between-cluster to within-cluster dispersion.
    Higher is better.
    """
    dbi = davies_bouldin_score(X, labels)
    chi = calinski_harabasz_score(X, labels)
    sil = silhouette_score(X, labels)

    metrics = {
        "Silhouette Score":         (sil, "Higher better [-1, 1]"),
        "Davies-Bouldin Index":     (dbi, "Lower better [0, ∞)"),
        "Calinski-Harabasz Index":  (chi, "Higher better [0, ∞)")
    }

    print("Clustering Quality Metrics:")
    for metric, (value, note) in metrics.items():
        print(f"  {metric:<30}: {value:.4f}  ({note})")

    return {"silhouette": sil, "dbi": dbi, "chi": chi}


# ─── Run both methods ───────────────────────────────────────────

print("\n" + "="*55)
elbow_result = elbow_method(X_scaled, k_range=range(1, 11))
print("\n" + "="*55)
silhouette_result = silhouette_analysis(X_scaled, k_range=range(2, 11))

print(f"\nConsensus:")
print(f"  Elbow method suggests: K={elbow_result['elbow_k']}")
print(f"  Silhouette suggests:   K={silhouette_result['best_k']}")
print(f"  True K in data:        K=4")
```

### Scikit-learn K-Means

```py
from sklearn.cluster import KMeans

def sklearn_kmeans_complete(X: np.ndarray, K: int = 4) -> KMeans:
    """
    Complete K-Means usage with sklearn.
    Covers all important parameters and outputs.
    """

    km = KMeans(
        n_clusters=K,          # Number of clusters K
        init="k-means++",      # Initialization method (default, recommended)
        n_init=10,             # Number of random initializations
        max_iter=300,          # Max iterations per run
        tol=1e-4,              # Convergence tolerance
        random_state=42,       # Reproducibility
        algorithm="lloyd"      # Standard Lloyd algorithm (or "elkan" for dense data)
    )

    km.fit(X)

    print(f"K-Means Results (K={K}):")
    print(f"  Cluster sizes:       "
          f"{np.bincount(km.labels_)}")
    print(f"  Inertia (WCSS):      {km.inertia_:.4f}")
    print(f"  Iterations:          {km.n_iter_}")
    print(f"  Centroid shape:      {km.cluster_centers_.shape}")

    print(f"\n  Cluster Centroids (in scaled space):")
    for k, centroid in enumerate(km.cluster_centers_):
        print(f"    Cluster {k}: {centroid.round(3)}")

    # Predict new points
    X_new = np.array([[0.5, 0.5], [-1.0, 2.0]])
    new_labels = km.predict(X_new)
    distances   = km.transform(X_new)  # Distance to each centroid
    print(f"\n  Predictions for new points {X_new}:")
    for i, (label, dist_row) in enumerate(zip(new_labels, distances)):
        print(f"    Point {X_new[i]}: cluster {label}, "
              f"dist_to_centroid={dist_row[label]:.4f}")

    return km


km_final = sklearn_kmeans_complete(X_scaled, K=4)
sil_final = silhouette_score(X_scaled, km_final.labels_)
print(f"\nFinal Model Silhouette: {sil_final:.4f}")
```

### DBSCAN

DBSCAN (Density-Based Spatial Clustering of Applications with Noise) discovers clusters as dense regions separated by sparse regions. Unlike K-Means, it does not require specifying K in advance and can find clusters of arbitrary shape.

### DBSCAN Core Concepts

```py
def explain_dbscan_concepts():
    """
    DBSCAN defines clusters through local density.

    Key definitions:
    - epsilon (ε):    Neighborhood radius — how far to look for neighbors
    - min_samples:    Minimum points within ε to be a "core point"

    Point types:
    - CORE POINT:     Has ≥ min_samples neighbors within ε distance
                      Defines the interior of a cluster
    - BORDER POINT:   Within ε of a core point but has < min_samples neighbors
                      On the edge of a cluster
    - NOISE POINT:    Not within ε of any core point
                      Labeled as -1 (outlier/anomaly)

    Cluster formation:
    1. Find all core points
    2. Connect core points within ε of each other (direct density-reachable)
    3. Each connected component of core points = one cluster
    4. Border points are assigned to the nearest core point's cluster
    5. Noise points remain unassigned (label = -1)
    """

    concepts = {
        "epsilon (ε)": {
            "role": "Neighborhood radius",
            "too_small": "Many noise points, many small clusters, few core points",
            "too_large": "Few large clusters, merges distinct groups",
            "tuning": "Plot k-distance graph (sorted distance to k-th nearest neighbor)"
        },
        "min_samples": {
            "role": "Minimum density threshold",
            "too_small": "Too many core points, noise labeled as clusters",
            "too_large": "Few core points, most labeled as noise",
            "rule_of_thumb": "Start with 2 × n_features; increase for noisy data"
        }
    }

    print("DBSCAN Parameters and Their Effects:")
    print("=" * 60)
    for param, info in concepts.items():
        print(f"\n  {param}:")
        for key, val in info.items():
            print(f"    {key:<15}: {val}")


explain_dbscan_concepts()
```

### DBSCAN From Scratch

```py
class DBSCANScratch:
    """
    DBSCAN implemented from scratch.
    Demonstrates the density-reachability algorithm.

    Time:  O(n²) with brute-force neighbor search
           O(n log n) with spatial indexing (KD-tree, Ball-tree)
    Space: O(n) for labels and visited array
    """

    NOISE      = -1
    UNVISITED  = -2

    def __init__(self, eps: float = 0.5, min_samples: int = 5):
        self.eps = eps
        self.min_samples = min_samples
        self.labels_ = None
        self.core_sample_indices_ = None

    def _get_neighbors(self, X: np.ndarray, point_idx: int) -> list:
        """
        Find all points within eps distance of X[point_idx].
        Includes the point itself.
        Time: O(n) per call (brute force)
        """
        distances = np.linalg.norm(X - X[point_idx], axis=1)
        return list(np.where(distances <= self.eps)[0])

    def fit(self, X: np.ndarray) -> 'DBSCANScratch':
        """
        Fit DBSCAN to data X.
        Labels: -1 = noise, 0, 1, 2, ... = cluster IDs
        """
        n = X.shape[0]
        labels = np.full(n, self.UNVISITED)
        cluster_id = 0
        core_samples = []

        for i in range(n):
            if labels[i] != self.UNVISITED:
                continue   # Already processed

            neighbors = self._get_neighbors(X, i)

            if len(neighbors) < self.min_samples:
                labels[i] = self.NOISE   # Mark as noise (may be reassigned later)
                continue

            # Point i is a core point — start a new cluster
            core_samples.append(i)
            labels[i] = cluster_id
            seed_set = set(neighbors) - {i}   # Queue of points to expand

            while seed_set:
                j = seed_set.pop()

                if labels[j] == self.NOISE:
                    # Previously noise — now a border point of this cluster
                    labels[j] = cluster_id

                if labels[j] != self.UNVISITED:
                    continue   # Already processed

                labels[j] = cluster_id
                j_neighbors = self._get_neighbors(X, j)

                if len(j_neighbors) >= self.min_samples:
                    # j is also a core point — expand its neighborhood
                    core_samples.append(j)
                    seed_set |= set(j_neighbors)

            cluster_id += 1

        self.labels_ = labels
        self.core_sample_indices_ = np.array(core_samples)

        n_clusters = cluster_id
        n_noise    = (labels == self.NOISE).sum()

        print(f"DBSCAN Results (eps={self.eps}, min_samples={self.min_samples}):")
        print(f"  Clusters found:    {n_clusters}")
        print(f"  Noise points:      {n_noise} ({n_noise/n:.1%})")
        print(f"  Core points:       {len(core_samples)}")
        print(f"  Cluster sizes:")
        for c in range(n_clusters):
            size = (labels == c).sum()
            print(f"    Cluster {c}: {size} points")

        return self

    def fit_predict(self, X: np.ndarray) -> np.ndarray:
        return self.fit(X).labels_


# ─── DBSCAN on different data shapes ───────────────────────────

# K-Means fails on non-convex shapes; DBSCAN handles them naturally
X_moon, y_moon = make_moons(n_samples=300, noise=0.08, random_state=42)
X_moon_scaled  = StandardScaler().fit_transform(X_moon)

print("=" * 55)
print("DBSCAN on Moons Dataset (non-convex shapes)")
print("=" * 55)

dbscan_scratch = DBSCANScratch(eps=0.3, min_samples=5)
moon_labels = dbscan_scratch.fit_predict(X_moon_scaled)

# Compare K-Means on same data
km_moon = KMeans(n_clusters=2, random_state=42)
km_labels = km_moon.fit_predict(X_moon_scaled)

ari_dbscan = adjusted_rand_score(y_moon, moon_labels)
ari_kmeans = adjusted_rand_score(y_moon, km_labels)

print(f"\n  ARI vs true labels:")
print(f"    DBSCAN:  {ari_dbscan:.4f}")
print(f"    K-Means: {ari_kmeans:.4f}")
print(f"\n  DBSCAN correctly identifies the crescent shapes.")
print(f"  K-Means splits along the wrong axis.")
```

### Sklearn DBSCAN and Parameter Tuning

```py
from sklearn.cluster import DBSCAN
from sklearn.neighbors import NearestNeighbors

def tune_dbscan_epsilon(X: np.ndarray,
                         min_samples: int = 5) -> float:
    """
    K-Distance Graph method for tuning epsilon.

    Algorithm:
    1. For each point, compute distance to its k-th nearest neighbor
       where k = min_samples
    2. Sort these distances in ascending order
    3. Plot sorted distances — look for the "knee"
    4. The knee point suggests a good epsilon value

    Intuition: For points inside a cluster, k-NN distance is small.
    For noise/border points, k-NN distance is larger.
    The knee separates these two populations.
    """
    # Compute k-NN distances
    nbrs = NearestNeighbors(n_neighbors=min_samples, algorithm="ball_tree")
    nbrs.fit(X)
    distances, _ = nbrs.kneighbors(X)

    # Distance to k-th nearest neighbor (last column)
    k_distances = np.sort(distances[:, -1])

    # Find knee using max curvature heuristic
    diffs   = np.diff(k_distances)
    diffs2  = np.diff(diffs)
    knee_idx = np.argmax(diffs2) + 2   # +2 for double diff offset
    epsilon_suggested = k_distances[knee_idx]

    print(f"K-Distance Graph Analysis (k={min_samples}):")
    print(f"  Distance percentiles:")
    for pct in [25, 50, 75, 90, 95, 99]:
        print(f"    {pct}th percentile: {np.percentile(k_distances, pct):.4f}")
    print(f"\n  Suggested epsilon (knee): {epsilon_suggested:.4f}")
    print(f"  Try values around: [{epsilon_suggested*0.5:.4f}, "
          f"{epsilon_suggested*2:.4f}]")

    return epsilon_suggested


def sklearn_dbscan_comparison(X: np.ndarray,
                               X_moon: np.ndarray,
                               X_circ: np.ndarray) -> None:
    """
    Compare DBSCAN across different dataset geometries.
    Demonstrates DBSCAN's key advantages:
    1. No need to specify K
    2. Finds arbitrary-shaped clusters
    3. Identifies noise points natively
    """
    datasets = {
        "Blobs (convex)":   X,
        "Moons (crescent)": StandardScaler().fit_transform(X_moon),
        "Circles (nested)": StandardScaler().fit_transform(X_circ)
    }

    # Corresponding optimal parameters for each shape
    params = {
        "Blobs (convex)":   {"eps": 0.4, "min_samples": 5},
        "Moons (crescent)": {"eps": 0.3, "min_samples": 5},
        "Circles (nested)": {"eps": 0.3, "min_samples": 5}
    }

    print("DBSCAN on Different Dataset Geometries:")
    print("=" * 65)
    print(f"{'Dataset':<22} {'Clusters':<12} {'Noise Pts':<12} "
          f"{'Noise %':<12} {'Silhouette'}")
    print("-" * 65)

    for name, X_ds in datasets.items():
        p = params[name]
        db = DBSCAN(eps=p["eps"], min_samples=p["min_samples"],
                    metric="euclidean", n_jobs=-1)
        labels = db.fit_predict(X_ds)

        n_clusters  = len(set(labels)) - (1 if -1 in labels else 0)
        n_noise     = (labels == -1).sum()
        noise_pct   = n_noise / len(labels) * 100
        valid_mask  = labels != -1

        if valid_mask.sum() > 0 and n_clusters > 1:
            sil = silhouette_score(X_ds[valid_mask], labels[valid_mask])
        else:
            sil = float("nan")

        print(f"{name:<22} {n_clusters:<12} {n_noise:<12} "
              f"{noise_pct:<12.1f} {sil:.4f}")

    print(f"\nKey DBSCAN advantages over K-Means:")
    print(f"  1. No K required — algorithm discovers it")
    print(f"  2. Handles arbitrary shapes (moons, circles, elongated)")
    print(f"  3. Noise points identified natively (label = -1)")
    print(f"  4. Robust to outliers — they become noise, not distort centroids")


X_circ, _ = make_circles(n_samples=300, noise=0.05,
                          factor=0.5, random_state=42)

sklearn_dbscan_comparison(X_scaled, X_moon, X_circ)

# Tune epsilon for our main dataset
print("\nEpsilon Tuning:")
suggested_eps = tune_dbscan_epsilon(X_scaled, min_samples=5)
```

### Hierarchical Clustering

Hierarchical clustering builds a tree of clusters — the dendrogram — which captures the cluster structure at every level of granularity simultaneously.

### Agglomerative (Bottom-Up) Clustering

```py
from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import dendrogram, linkage, fcluster
from scipy.spatial.distance import pdist

def hierarchical_clustering_deep_dive(X: np.ndarray,
                                       n_clusters: int = 4) -> None:
    """
    Hierarchical (Agglomerative) Clustering.

    Algorithm (bottom-up):
    1. Start: each point is its own cluster (n clusters)
    2. Merge: find the two closest clusters and merge them
    3. Repeat: until only one cluster remains (or stopping criterion met)
    4. Result: dendrogram — tree showing merge history

    Linkage criteria determine how "distance between clusters" is measured:
    - Single:   distance between the two CLOSEST points in each cluster
                → Can create elongated "chaining" clusters
    - Complete: distance between the two FARTHEST points
                → Creates compact, roughly equal-size clusters
    - Average:  average pairwise distance between all points
                → Balanced: less sensitive to outliers than single
    - Ward:     minimizes total within-cluster variance after merge
                → Tends to create compact, similarly sized clusters
                → MOST COMMONLY USED in practice
    """

    linkage_methods = ["single", "complete", "average", "ward"]

    print("Hierarchical Clustering Linkage Methods:")
    print("=" * 65)
    print(f"{'Linkage':<12} {'Silhouette':<14} {'DBI':<12} {'CHI':<15} {'Notes'}")
    print("-" * 65)

    results = {}
    for method in linkage_methods:
        agg = AgglomerativeClustering(
            n_clusters=n_clusters,
            linkage=method,
            metric="euclidean"
        )
        labels = agg.fit_predict(X)

        sil = silhouette_score(X, labels)
        dbi = davies_bouldin_score(X, labels)
        chi = calinski_harabasz_score(X, labels)

        results[method] = {
            "labels": labels, "sil": sil, "dbi": dbi, "chi": chi
        }

        notes = {
            "single":   "Chaining effect",
            "complete": "Compact clusters",
            "average":  "Balanced",
            "ward":     "← Recommended"
        }[method]

        print(f"{method:<12} {sil:<14.4f} {dbi:<12.4f} "
              f"{chi:<15.2f} {notes}")

    best_method = max(results, key=lambda m: results[m]["sil"])
    print(f"\nBest linkage by silhouette: {best_method}")
    return results


def build_and_analyze_dendrogram(X: np.ndarray,
                                   method: str = "ward") -> None:
    """
    Build the full linkage matrix and analyze dendrogram structure.

    The dendrogram shows:
    - Which clusters were merged and when
    - Height at merge = distance between merged clusters
    - A horizontal cut at height h gives K clusters

    Reading the dendrogram:
    - Large gap between merges → natural cluster boundary
    - Cut the tree where the gap is largest
    """
    # Compute the full linkage matrix (all merges)
    Z = linkage(X, method=method)

    print(f"Dendrogram Analysis (linkage='{method}'):")
    print(f"  Total merges: {len(Z)} (= n-1 for n={len(X)} points)")
    print(f"  Linkage matrix shape: {Z.shape}")
    print(f"  Columns: [cluster1, cluster2, distance, cluster_size]")

    # Show the last 10 merges (largest distances = top of tree)
    print(f"\n  Last 10 merges (top of dendrogram):")
    print(f"  {'Merge':<8} {'Distance':<12} {'Cluster Size'}")
    for i, row in enumerate(Z[-10:], start=len(Z)-9):
        print(f"  {i:<8} {row[2]:<12.4f} {int(row[3])}")

    # Find optimal K by looking at gaps between merge distances
    distances = Z[:, 2]
    gaps      = np.diff(distances)
    top_gaps  = np.argsort(gaps)[-5:][::-1]   # 5 largest gaps

    print(f"\n  Largest distance gaps (suggests natural K values):")
    for idx in top_gaps:
        n_clusters_at_gap = len(Z) - idx   # K = n - merge_index
        print(f"    Gap at merge {idx}: {gaps[idx]:.4f} "
              f"→ suggests K={n_clusters_at_gap}")

    # Cut at different heights
    print(f"\n  Clusters at different cut heights:")
    for k in [2, 3, 4, 5, 6]:
        labels = fcluster(Z, t=k, criterion="maxclust")
        sil = silhouette_score(X, labels - 1)  # fcluster is 1-indexed
        print(f"    K={k}: silhouette={sil:.4f}")


hierarchical_results = hierarchical_clustering_deep_dive(X_scaled, n_clusters=4)
print()
build_and_analyze_dendrogram(X_scaled, method="ward")
```

### Gaussian Mixture Models (GMM)

GMM is a probabilistic generalization of K-Means. Instead of hard cluster assignments, GMM represents clusters as Gaussian distributions and gives each point a soft probability of belonging to each cluster.

### GMM vs K-Means

```py
from sklearn.mixture import GaussianMixture

def gmm_vs_kmeans_comparison(X: np.ndarray,
                               n_components: int = 4) -> None:
    """
    Gaussian Mixture Model — probabilistic clustering.

    Model: Data is generated from K Gaussian distributions
    X ~ Σk πk × N(μk, Σk)

    where:
    πk = mixture weight (probability of belonging to cluster k)
    μk = mean of Gaussian k
    Σk = covariance matrix of Gaussian k

    Training: EM (Expectation-Maximization) algorithm
    E-step: Compute posterior probability of each point belonging to each cluster
    M-step: Update πk, μk, Σk to maximize likelihood

    Key advantages over K-Means:
    1. Soft assignments — each point has probability of belonging to each cluster
    2. Flexible cluster shapes — covariance matrix controls shape
    3. Generative model — can generate new samples
    4. Principled model selection via BIC/AIC
    """

    # K-Means
    km = KMeans(n_clusters=n_components, n_init=10, random_state=42)
    km_labels = km.fit_predict(X)

    # GMM (full covariance — different shape per component)
    gmm_full = GaussianMixture(
        n_components=n_components,
        covariance_type="full",     # Full covariance — most flexible
        n_init=5,
        random_state=42
    )
    gmm_full.fit(X)
    gmm_labels     = gmm_full.predict(X)
    gmm_probs      = gmm_full.predict_proba(X)   # Soft assignments!
    gmm_log_lik    = gmm_full.score(X)            # Log-likelihood per sample

    print("GMM vs K-Means Comparison:")
    print("=" * 55)

    for name, labels in [("K-Means", km_labels), ("GMM (full)", gmm_labels)]:
        sil = silhouette_score(X, labels)
        dbi = davies_bouldin_score(X, labels)
        print(f"\n  {name}:")
        print(f"    Silhouette:  {sil:.4f}")
        print(f"    DBI:         {dbi:.4f}")
        print(f"    Hard assignments only: {'Yes' if name == 'K-Means' else 'No'}")

    print(f"\n  GMM Soft Assignment Example (first 5 points):")
    print(f"  {'Point':<8} "
          + " ".join(f"{'P(k='+str(k)+')':>10}" for k in range(n_components)))
    print(f"  {'-'*50}")
    for i in range(5):
        probs_str = "  ".join(f"{p:.4f}" for p in gmm_probs[i])
        assignment = np.argmax(gmm_probs[i])
        certainty  = gmm_probs[i].max()
        print(f"  {i:<8} {probs_str}  → cluster {assignment} "
              f"({certainty:.1%} certain)")

    print(f"\n  GMM Parameters:")
    print(f"    Means shape:      {gmm_full.means_.shape}  (K × d)")
    print(f"    Covariances shape:{gmm_full.covariances_.shape}")
    print(f"    Mixture weights:  {gmm_full.weights_.round(3)}")
    print(f"    Log-likelihood:   {gmm_log_lik:.4f}")
    print(f"    Converged:        {gmm_full.converged_}")
    print(f"    EM iterations:    {gmm_full.n_iter_}")


def gmm_covariance_types(X: np.ndarray, n_components: int = 4) -> None:
    """
    GMM supports four covariance types — each assumes different cluster shapes.

    spherical: Σk = σk² × I    Each cluster is a sphere, different sizes
    diag:      Σk diagonal     Axis-aligned ellipses, different per cluster
    tied:      Σk = Σ (same)  All clusters share one covariance (same shape)
    full:      Σk arbitrary    Each cluster has its own full covariance matrix
               Most flexible, most parameters, may overfit on small data
    """
    cov_types = ["spherical", "diag", "tied", "full"]
    descriptions = {
        "spherical": "Spheres (isotropic)",
        "diag":      "Axis-aligned ellipses",
        "tied":      "Same shape, different sizes",
        "full":      "Arbitrary ellipses (most flexible)"
    }

    print("GMM Covariance Types:")
    print("=" * 70)
    print(f"{'Type':<12} {'BIC':<12} {'AIC':<12} {'Silhouette':<14} {'Shape'}")
    print("-" * 70)

    for cov_type in cov_types:
        gmm = GaussianMixture(
            n_components=n_components,
            covariance_type=cov_type,
            n_init=5, random_state=42
        )
        gmm.fit(X)
        labels = gmm.predict(X)
        sil    = silhouette_score(X, labels)
        bic    = gmm.bic(X)
        aic    = gmm.aic(X)

        print(f"{cov_type:<12} {bic:<12.2f} {aic:<12.2f} "
              f"{sil:<14.4f} {descriptions[cov_type]}")

    print(f"\nBIC/AIC guidance:")
    print(f"  Lower BIC/AIC = better model (penalizes complexity)")
    print(f"  BIC penalizes more for model complexity than AIC")
    print(f"  Use BIC for model selection in GMM")


def gmm_model_selection(X: np.ndarray,
                         max_components: int = 10) -> int:
    """
    Select optimal number of GMM components using BIC.
    This is the principled alternative to the elbow method for GMM.

    BIC = -2 × log-likelihood + k × log(n)
    k = number of parameters, n = number of samples
    Lower BIC = better model
    """
    bic_scores = []
    aic_scores = []
    k_range    = range(1, max_components + 1)

    print("GMM Model Selection (BIC/AIC):")
    print("=" * 45)
    print(f"{'K':<8} {'BIC':<15} {'AIC':<15} {'Converged'}")
    print("-" * 45)

    best_bic = float('inf')
    best_k   = 1

    for k in k_range:
        gmm = GaussianMixture(n_components=k, covariance_type="full",
                               n_init=5, random_state=42)
        gmm.fit(X)
        bic = gmm.bic(X)
        aic = gmm.aic(X)
        bic_scores.append(bic)
        aic_scores.append(aic)

        marker = " ← BEST" if bic < best_bic else ""
        if bic < best_bic:
            best_bic = bic
            best_k   = k
        print(f"{k:<8} {bic:<15.2f} {aic:<15.2f} {gmm.converged_}{marker}")

    print(f"\nOptimal components by BIC: {best_k}")
    return best_k


gmm_vs_kmeans_comparison(X_scaled, n_components=4)
print()
gmm_covariance_types(X_scaled, n_components=4)
print()
optimal_k_gmm = gmm_model_selection(X_scaled, max_components=8)
```

### Real-World Application: Customer Segmentation

```py
def build_customer_segmentation_system():
    """
    Complete customer segmentation pipeline.
    Demonstrates clustering in a real business context.

    Business goal: Identify distinct customer groups for targeted marketing.
    Features: RFM (Recency, Frequency, Monetary) + behavioral signals.
    """

    # ─── Generate realistic customer data ──────────────────────
    np.random.seed(42)
    n_customers = 2000

    # Four distinct customer archetypes
    # Champion:     Recent, frequent, high value
    # Loyal:        Somewhat recent, frequent, medium value
    # At Risk:      Not recent, were frequent, medium value
    # New Customer: Very recent, low frequency, low value

    def generate_segment(n, recency_days, frequency, monetary,
                          recency_std=15, freq_std=2, money_std=200):
        return pd.DataFrame({
            "recency_days":      np.random.normal(recency_days, recency_std, n).clip(1, 365),
            "frequency":         np.random.normal(frequency, freq_std, n).clip(1, 50),
            "monetary_value":    np.random.normal(monetary, money_std, n).clip(10, 5000),
            "avg_session_min":   np.random.normal(15, 5, n).clip(1, 60),
            "support_tickets":   np.random.poisson(0.5 + (365-recency_days)/200, n),
            "mobile_pct":        np.random.beta(5, 3, n) if recency_days < 100 else np.random.beta(2, 5, n)
        })

    champions     = generate_segment(400, 15, 18, 1500)
    loyal         = generate_segment(600, 60, 10, 700)
    at_risk       = generate_segment(500, 180, 8, 600)
    new_customers = generate_segment(500, 10, 2, 150)

    true_segments = (
        ["Champion"] * 400 + ["Loyal"] * 600 +
        ["At Risk"] * 500 + ["New"] * 500
    )

    df = pd.concat([champions, loyal, at_risk, new_customers],
                    ignore_index=True)
    df["true_segment"] = true_segments

    print("Customer Segmentation Dataset:")
    print(f"  Shape:   {df.shape}")
    print(f"  Segment distribution:")
    print(df["true_segment"].value_counts().to_string())
    print(f"\nFeature statistics:")
    print(df.drop(columns=["true_segment"]).describe().round(2).to_string())

    # ─── Preprocessing ─────────────────────────────────────────
    feature_cols = ["recency_days", "frequency", "monetary_value",
                     "avg_session_min", "support_tickets", "mobile_pct"]

    X_cust = df[feature_cols].values
    scaler = StandardScaler()
    X_cust_scaled = scaler.fit_transform(X_cust)

    # ─── Find Optimal K ────────────────────────────────────────
    print("\nFinding optimal K:")
    sil_scores = {}
    for k in range(2, 9):
        km = KMeans(n_clusters=k, n_init=10, random_state=42)
        labels = km.fit_predict(X_cust_scaled)
        sil_scores[k] = silhouette_score(X_cust_scaled, labels)

    best_k = max(sil_scores, key=sil_scores.get)
    print(f"  Silhouette scores: "
          + ", ".join(f"K={k}:{s:.3f}" for k,s in sil_scores.items()))
    print(f"  Best K: {best_k}")

    # ─── Train Final Model ─────────────────────────────────────
    km_final = KMeans(n_clusters=best_k, n_init=20,
                       init="k-means++", random_state=42)
    df["cluster"] = km_final.fit_predict(X_cust_scaled)

    # ─── Cluster Profiling ─────────────────────────────────────
    print(f"\nCluster Profiles (K={best_k}):")
    print("=" * 75)

    cluster_profiles = df.groupby("cluster")[feature_cols].mean()

    print(f"{'Cluster':<10} "
          + " ".join(f"{col[:12]:>13}" for col in feature_cols))
    print("-" * 75)

    for cluster_id, row in cluster_profiles.iterrows():
        values = "  ".join(f"{v:>11.2f}" for v in row.values)
        print(f"{cluster_id:<10} {values}")

    # ─── Assign Business Labels ────────────────────────────────
    print(f"\nCluster Business Interpretation:")

    for cluster_id in range(best_k):
        profile = cluster_profiles.loc[cluster_id]
        size    = (df["cluster"] == cluster_id).sum()

        # Heuristic labeling based on RFM
        if profile["recency_days"] < 30 and profile["frequency"] > 12:
            label = "Champions"
            action = "Reward them. Ask for reviews. Upsell."
        elif profile["recency_days"] < 90 and profile["frequency"] > 6:
            label = "Loyal Customers"
            action = "Offer loyalty program. Personalized recommendations."
        elif profile["recency_days"] > 120 and profile["frequency"] > 5:
            label = "At Risk"
            action = "Send win-back campaigns. Special offers."
        elif profile["recency_days"] < 30 and profile["frequency"] <= 3:
            label = "New Customers"
            action = "Onboarding emails. First-purchase discount."
        else:
            label = "Casual"
            action = "Generic newsletter. Monitor engagement."

        print(f"\n  Cluster {cluster_id} → {label} (n={size})")
        print(f"    Recency:    {profile['recency_days']:.0f} days ago")
        print(f"    Frequency:  {profile['frequency']:.1f} purchases")
        print(f"    Monetary:   ${profile['monetary_value']:.0f} avg")
        print(f"    Action:     {action}")

    # ─── Evaluate Against True Segments ────────────────────────
    le = dict(zip(df["true_segment"].unique(),
                   range(df["true_segment"].nunique())))
    true_encoded = df["true_segment"].map(le).values

    ari = adjusted_rand_score(true_encoded, df["cluster"])
    print(f"\nAdjusted Rand Index vs true segments: {ari:.4f}")
    print(f"(1.0 = perfect match, 0.0 = random)")

    # ─── Predict New Customer Segment ──────────────────────────
    print(f"\nSegmenting New Customers:")
    new_customers_input = pd.DataFrame({
        "recency_days":   [5,   200, 8],
        "frequency":      [20,  5,   1],
        "monetary_value": [2000, 400, 80],
        "avg_session_min":[25,  10,  5],
        "support_tickets":[0,   3,   0],
        "mobile_pct":     [0.8, 0.3, 0.9]
    })

    new_scaled  = scaler.transform(new_customers_input)
    new_clusters = km_final.predict(new_scaled)

    for i, cluster in enumerate(new_clusters):
        profile = cluster_profiles.loc[cluster]
        recency = profile['recency_days']
        freq    = profile['frequency']
        money   = profile['monetary_value']
        print(f"  Customer {i+1} → Cluster {cluster} "
              f"(avg: {recency:.0f} days, "
              f"{freq:.1f} purchases, "
              f"${money:.0f})")

    return df, km_final, scaler


seg_df, seg_model, seg_scaler = build_customer_segmentation_system()
```

### Algorithm Comparison

```py
def comprehensive_clustering_comparison(X: np.ndarray,
                                         y_true: np.ndarray) -> None:
    """
    Compare all clustering algorithms on the same dataset.
    Uses both internal metrics (no ground truth) and
    external metrics (requires ground truth for evaluation only).
    """

    algorithms = {
        "K-Means (K=4)": KMeans(
            n_clusters=4, n_init=10, random_state=42
        ),
        "DBSCAN (eps=0.4)": DBSCAN(
            eps=0.4, min_samples=5
        ),
        "Agglomerative (Ward)": AgglomerativeClustering(
            n_clusters=4, linkage="ward"
        ),
        "GMM (full)": GaussianMixture(
            n_components=4, covariance_type="full",
            n_init=5, random_state=42
        ),
    }

    print("Comprehensive Clustering Algorithm Comparison:")
    print("=" * 80)
    print(f"{'Algorithm':<25} {'K found':<10} {'Silhouette':<12} "
          f"{'DBI':<10} {'CHI':<12} {'ARI vs true'}")
    print("-" * 80)

    for name, algo in algorithms.items():
        labels = algo.fit_predict(X)

        n_clusters = len(set(labels)) - (1 if -1 in labels else 0)
        n_noise    = (labels == -1).sum()
        valid      = labels != -1

        if valid.sum() > 0 and n_clusters > 1:
            sil = silhouette_score(X[valid], labels[valid])
            dbi = davies_bouldin_score(X[valid], labels[valid])
            chi = calinski_harabasz_score(X[valid], labels[valid])
        else:
            sil = dbi = chi = float("nan")

        ari = adjusted_rand_score(y_true, labels)

        noise_str = f" ({n_noise} noise)" if n_noise > 0 else ""
        print(f"{name:<25} {n_clusters}{noise_str:<9} {sil:<12.4f} "
              f"{dbi:<10.4f} {chi:<12.2f} {ari:.4f}")

    print(f"\nMetric interpretation:")
    print(f"  Silhouette:  Higher better [-1, 1]")
    print(f"  DBI:         Lower better [0, ∞)")
    print(f"  CHI:         Higher better [0, ∞)")
    print(f"  ARI:         Higher better [-1, 1] — requires ground truth")
    print(f"  (ARI used only for evaluation, not for choosing K in production)")


comprehensive_clustering_comparison(X_scaled, y_true)
```

### Common Mistakes

### Not Scaling Features Before Clustering

# WRONG — K-Means uses Euclidean distance
# A feature with range [0, 100000] completely dominates
# a feature with range [0, 1], destroying cluster structure

X_unscaled = np.column_stack([
    np.random.normal(0, 1, 1000),          # Feature 1: range ~[-3, 3]
    np.random.normal(0, 10000, 1000)       # Feature 2: range ~[-30000, 30000]
])

km_bad = KMeans(n_clusters=3, random_state=42)
km_bad.fit(X_unscaled)
print(f"Without scaling — centroids dominated by feature 2:")
print(km_bad.cluster_centers_)

# CORRECT — always scale before distance-based clustering
scaler = StandardScaler()
X_scaled_fix = scaler.fit_transform(X_unscaled)
km_good = KMeans(n_clusters=3, random_state=42)
km_good.fit(X_scaled_fix)
print(f"\nWith scaling — both features contribute equally")

### Choosing K by Looking at Internal Metrics Alone

```py
# WRONG — using only one metric to choose K
km_2 = KMeans(n_clusters=2, random_state=42).fit(X_scaled)
km_4 = KMeans(n_clusters=4, random_state=42).fit(X_scaled)
km_8 = KMeans(n_clusters=8, random_state=42).fit(X_scaled)

# Inertia always decreases with K — cannot be used alone
print(f"Inertia: K=2: {km_2.inertia_:.0f}, K=4: {km_4.inertia_:.0f}, "
      f"K=8: {km_8.inertia_:.0f}")

# CORRECT — combine multiple signals
for k, km in [(2, km_2), (4, km_4), (8, km_8)]:
    sil = silhouette_score(X_scaled, km.labels_)
    dbi = davies_bouldin_score(X_scaled, km.labels_)
    print(f"K={k}: inertia={km.inertia_:.0f}, "
          f"silhouette={sil:.4f}, dbi={dbi:.4f}")
# Also consider business interpretability — can you explain 8 segments?
```

### Using K-Means on Non-Globular Data

```py
# WRONG — K-Means assumes spherical, similarly-sized clusters
X_m, y_m = make_moons(n_samples=300, noise=0.05, random_state=42)
km_moon = KMeans(n_clusters=2, random_state=42)
km_labels = km_moon.fit_predict(StandardScaler().fit_transform(X_m))
ari_km = adjusted_rand_score(y_m, km_labels)
print(f"K-Means ARI on moons: {ari_km:.4f}")  # Will be poor

# CORRECT — use DBSCAN or spectral clustering for non-convex shapes
db_moon = DBSCAN(eps=0.3, min_samples=5)
db_labels = db_moon.fit_predict(StandardScaler().fit_transform(X_m))
valid = db_labels != -1
ari_db = adjusted_rand_score(y_m[valid], db_labels[valid])
print(f"DBSCAN ARI on moons:  {ari_db:.4f}")  # Will be much better
```

### Interpreting Cluster Labels as Stable Across Runs

```py
# WRONG — K-Means labels are arbitrary (cluster 0 in run 1 ≠ cluster 0 in run 2)
km_run1 = KMeans(n_clusters=3, random_state=1).fit(X_scaled)
km_run2 = KMeans(n_clusters=3, random_state=2).fit(X_scaled)

print("Label 0 centroid run 1:", km_run1.cluster_centers_[0].round(2))
print("Label 0 centroid run 2:", km_run2.cluster_centers_[0].round(2))
# These may refer to completely different clusters!

# CORRECT — match clusters by centroid similarity for cross-run comparison
# Or use Adjusted Rand Index which is invariant to label permutation
ari = adjusted_rand_score(km_run1.labels_, km_run2.labels_)
print(f"ARI between two runs: {ari:.4f}")
# High ARI despite different labels = same underlying structure
```

### Interview Questions

### Beginner Level

What is K-Means clustering and how does it work?

K-Means partitions n data points into K clusters by iteratively executing two steps. The assignment step assigns each point to the nearest centroid using Euclidean distance. The update step recomputes each centroid as the mean of all points assigned to it. These steps repeat until centroids no longer move significantly — convergence is guaranteed because WCSS (within-cluster sum of squares) decreases or stays the same each iteration. K-Means converges to a local minimum of WCSS, not necessarily the global minimum, which is why multiple random initializations are used. K-Means++ improves initialization by spreading starting centroids far apart, leading to better local minima on average.

What is the elbow method and what are its limitations?

The elbow method plots WCSS against different values of K. As K increases, WCSS always decreases because more clusters provide a finer partition. The rate of decrease typically slows dramatically at the true K — creating a visual "elbow" in the plot. You pick K at this elbow because it gives maximum compression benefit with minimum clusters. The limitations are: the elbow is often ambiguous — the curve may be smooth without a clear kink, especially in high dimensions or when clusters overlap. The method also assumes a single optimal K exists and does not account for business interpretability. Always combine elbow analysis with silhouette scores and domain knowledge.

What is the difference between K-Means and DBSCAN?

K-Means is centroid-based: it partitions data into K spherical clusters of similar size, requires K to be specified in advance, and is sensitive to outliers since every point must belong to a cluster. DBSCAN is density-based: it finds clusters as dense regions separated by sparse regions, automatically discovers K, can find clusters of arbitrary shape (moons, rings, spirals), and naturally identifies outliers as noise points labeled -1. K-Means works well when clusters are roughly spherical, similarly sized, and well-separated. DBSCAN works better for non-spherical clusters, noisy data, and when K is unknown. The tradeoff: DBSCAN requires tuning epsilon and min_samples instead of K, which can be equally challenging.

### Intermediate Level

What is the silhouette score and how do you use it to evaluate clustering quality?

For each point i, the silhouette score computes a(i) — the average distance to all other points in the same cluster — and b(i) — the average distance to points in the nearest neighboring cluster. The silhouette coefficient is s(i) = (b(i) - a(i)) / max(a(i), b(i)), ranging from -1 to +1. A score near +1 means the point is well-matched to its cluster and far from neighboring clusters. Near 0 means the point is on or near a cluster boundary. Near -1 suggests the point may have been assigned to the wrong cluster. The mean silhouette across all points measures overall cluster quality. To choose K, compute mean silhouette for different K values and pick the K with the highest score. Unlike inertia, silhouette penalizes both poor within-cluster cohesion and poor between-cluster separation simultaneously.

How does GMM differ from K-Means and when would you prefer it?

GMM is a probabilistic model that represents each cluster as a Gaussian distribution with its own mean and covariance matrix. Unlike K-Means, which makes hard assignments (each point belongs to exactly one cluster), GMM produces soft probabilistic assignments — each point has a probability of belonging to each cluster. This is more realistic when cluster membership is genuinely uncertain. GMM can model clusters of different sizes, orientations, and shapes through the full covariance matrix, whereas K-Means assumes spherical clusters of equal size. Model selection in GMM uses BIC or AIC — principled statistical criteria. Prefer GMM when you need probability estimates, when clusters have different shapes or densities, when generating new samples from the learned distribution, or when the data was genuinely generated by a mixture of Gaussians. Prefer K-Means when you have large datasets (GMM uses EM which is slower), when clusters are well-separated and roughly spherical, or when computational efficiency matters.

Explain the EM algorithm as used in GMM training.

The Expectation-Maximization algorithm alternates between two steps. The E-step (Expectation) computes, for each point, the posterior probability of belonging to each Gaussian component given the current parameters. This uses Bayes' theorem: the probability that point xᵢ belongs to component k is proportional to the mixing weight πk times the Gaussian density N(xᵢ | μk, Σk). The M-step (Maximization) updates the parameters — means μk, covariances Σk, and mixing weights πk — to maximize the expected complete-data log-likelihood using the soft assignments from the E-step. Each component's mean is the weighted average of all points (weighted by their membership probability), and each covariance is the weighted sample covariance. EM is guaranteed to increase the log-likelihood at every iteration, converging to a local maximum. Like K-Means, multiple random initializations are used to avoid poor local optima.

### Advanced Level

What are the theoretical limitations of K-Means and how do modern variants address them?

K-Means has several theoretical limitations. First, it minimizes WCSS which assumes clusters are convex and isotropic — it cannot find clusters of arbitrary shape. Kernel K-Means addresses this by implicitly mapping data to a higher-dimensional space where non-convex shapes become spherical, but this is computationally expensive. Second, K-Means is sensitive to cluster size imbalance — large clusters dominate the centroid computation and small clusters may be absorbed. Mini-Batch K-Means reduces sensitivity to outliers by using random subsets. Third, K-Means assumes Euclidean distance — K-Medoids (PAM) uses arbitrary distance metrics and actual data points as cluster centers, making it more robust to outliers and applicable to non-Euclidean data like graphs or strings. Fourth, the local minimum problem is addressed by K-Means++ initialization (O(log K) approximation guarantee) and multiple restarts. Fifth, for very high-dimensional data, Euclidean distance concentrates (curse of dimensionality) — subspace clustering or dimensionality reduction before clustering is often necessary.

How would you cluster a billion data points? What algorithmic and systems considerations apply?

Clustering at billion-scale requires both algorithmic approximations and distributed systems thinking. For K-Means, use Mini-Batch K-Means which samples random mini-batches each iteration — convergence is nearly as good as full K-Means at a fraction of the cost (O(batch_size × K × d) per step instead of O(n × K × d)). For initialization, use distributed K-Means++ (K-Means||) which runs only O(log K) passes over the data. On distributed systems, partition the data across machines and maintain local centroids, periodically aggregating to compute global centroids — this is the MapReduce K-Means approach used at Google and AWS. For approximate nearest-neighbor assignment at scale, use product quantization or locality-sensitive hashing to avoid scanning all K centroids per point. For DBSCAN at scale, HDBSCAN scales better and handles variable density. At the ML platform level, use Spark MLlib's KMeans for distributed execution, or Faiss for GPU-accelerated K-Means on vector embeddings — critical for clustering hundreds of millions of embedding vectors in LLM-powered RAG systems.

### Practical Exercises

Exercise 1: Implement the K-Means++ initialization from scratch and demonstrate empirically (over 50 runs) that it achieves lower average inertia and fewer iterations than random initialization on make_blobs data with K=6.

Exercise 2: On the DBSCAN dataset, implement the k-distance graph method for choosing epsilon. Plot the sorted k-nearest-neighbor distances and identify the knee point. Verify that the suggested epsilon gives sensible clusters.

Exercise 3: Apply hierarchical clustering to the iris dataset using all four linkage methods. Plot dendrograms for each. Cut at K=3 and compare silhouette scores. Which linkage produces the best clusters and why?

Exercise 4: Implement soft K-Means (fuzzy C-means) where each point has a fractional membership in each cluster. Compare the soft assignments to hard K-Means on overlapping data. When do the soft assignments reveal something hard K-Means misses?

Exercise 5: Use GMM to cluster the digits dataset (sklearn.datasets.load_digits). Use BIC to select the optimal number of components. Visualize the GMM means as 8×8 images — do they correspond to recognizable digit prototypes?

### Mini Project: End-to-End Customer Segmentation with Deployment

```py
# customer_segmentation_production.py
# Complete customer segmentation system:
# EDA → preprocessing → optimal K selection → clustering
# → profiling → business labeling → deployment-ready inference

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler, RobustScaler
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score, davies_bouldin_score
from sklearn.pipeline import Pipeline
import joblib
import json
import warnings
warnings.filterwarnings("ignore")


# ─── Data Generation ───────────────────────────────────────────

def generate_ecommerce_data(n: int = 3000,
                              seed: int = 42) -> pd.DataFrame:
    """Generate realistic e-commerce customer data."""
    np.random.seed(seed)

    # RFM features + additional behavioral signals
    return pd.DataFrame({
        "customer_id":      range(1000, 1000 + n),
        "recency_days":     np.clip(np.random.exponential(60, n), 1, 365),
        "frequency":        np.clip(np.random.lognormal(1.5, 0.9, n), 1, 100).astype(int),
        "monetary_value":   np.clip(np.random.lognormal(5.5, 1.0, n), 10, 20000).round(2),
        "avg_order_value":  np.clip(np.random.lognormal(4.5, 0.7, n), 20, 5000).round(2),
        "return_rate":      np.clip(np.random.beta(1.5, 8, n), 0, 1).round(3),
        "support_calls":    np.random.poisson(1.2, n),
        "satisfaction_nps": np.random.choice(range(0, 11), n,
                                              p=[0.02]*2 + [0.04]*3 + [0.08, 0.12,
                                                                         0.18, 0.22,
                                                                         0.18, 0.12]),
        "mobile_ratio":     np.clip(np.random.beta(3, 3, n), 0, 1).round(3),
        "email_open_rate":  np.clip(np.random.beta(2, 5, n), 0, 1).round(3),
        "days_since_signup": np.random.randint(30, 1095, n)
    })


# ─── Preprocessing ─────────────────────────────────────────────

class CustomerSegmentationPipeline:
    """
    Production-grade customer segmentation system.
    Includes: preprocessing, optimal K selection, clustering,
    profiling, business labeling, and deployment-ready inference.
    """

    FEATURE_COLS = [
        "recency_days", "frequency", "monetary_value",
        "avg_order_value", "return_rate", "support_calls",
        "satisfaction_nps", "mobile_ratio", "email_open_rate"
    ]

    SEGMENT_RULES = [
        {
            "name": "Champions",
            "color": "#2ecc71",
            "condition": lambda p: (p["recency_days"] < 30 and
                                     p["frequency"] > 15 and
                                     p["monetary_value"] > 2000),
            "strategy": "Reward loyalty. Request reviews. Offer early access."
        },
        {
            "name": "Loyal Customers",
            "color": "#3498db",
            "condition": lambda p: (p["recency_days"] < 90 and
                                     p["frequency"] > 8),
            "strategy": "Upsell premium products. Personalized offers."
        },
        {
            "name": "Potential Loyalists",
            "color": "#9b59b6",
            "condition": lambda p: (p["recency_days"] < 60 and
                                     2 < p["frequency"] <= 8),
            "strategy": "Offer membership program. Increase frequency."
        },
        {
            "name": "At Risk",
            "color": "#e67e22",
            "condition": lambda p: (p["recency_days"] > 120 and
                                     p["frequency"] > 5),
            "strategy": "Win-back campaign. Survey why they left."
        },
        {
            "name": "New Customers",
            "color": "#1abc9c",
            "condition": lambda p: (p["recency_days"] < 30 and
                                     p["frequency"] <= 2),
            "strategy": "Onboarding sequence. First repeat purchase incentive."
        },
    ]

    def __init__(self, k_range: range = range(2, 10)):
        self.k_range = k_range
        self.scaler = RobustScaler()   # Robust to outliers vs StandardScaler
        self.kmeans = None
        self.optimal_k = None
        self.cluster_profiles = None
        self.segment_labels = None
        self.is_fitted = False

    def preprocess(self, df: pd.DataFrame,
                    fit: bool = True) -> np.ndarray:
        """Feature selection and scaling."""
        X = df[self.FEATURE_COLS].copy()

        # Log-transform right-skewed features
        for col in ["recency_days", "frequency",
                     "monetary_value", "avg_order_value"]:
            X[col] = np.log1p(X[col])

        if fit:
            return self.scaler.fit_transform(X)
        return self.scaler.transform(X)

    def select_optimal_k(self, X_scaled: np.ndarray) -> int:
        """Choose K using combined silhouette + DBI signals."""
        sil_scores = {}
        dbi_scores = {}

        for k in self.k_range:
            km = KMeans(n_clusters=k, n_init=10,
                        init="k-means++", random_state=42)
            labels = km.fit_predict(X_scaled)
            sil_scores[k] = silhouette_score(X_scaled, labels)
            dbi_scores[k] = davies_bouldin_score(X_scaled, labels)

        # Normalize both to [0, 1] and combine
        sil_vals = np.array(list(sil_scores.values()))
        dbi_vals = np.array(list(dbi_scores.values()))

        sil_norm = (sil_vals - sil_vals.min()) / (sil_vals.ptp() + 1e-10)
        dbi_norm = 1 - (dbi_vals - dbi_vals.min()) / (dbi_vals.ptp() + 1e-10)

        combined = sil_norm + dbi_norm
        best_idx = np.argmax(combined)
        self.optimal_k = list(self.k_range)[best_idx]

        print(f"K Selection:")
        print(f"  {'K':<6} {'Silhouette':<14} {'DBI':<12} {'Combined'}")
        for i, k in enumerate(self.k_range):
            marker = " ← OPTIMAL" if k == self.optimal_k else ""
            print(f"  {k:<6} {sil_scores[k]:<14.4f} "
                  f"{dbi_scores[k]:<12.4f} {combined[i]:.4f}{marker}")

        return self.optimal_k

    def fit(self, df: pd.DataFrame) -> 'CustomerSegmentationPipeline':
        """Full training pipeline."""
        print("=" * 60)
        print("  CUSTOMER SEGMENTATION TRAINING")
        print("=" * 60)

        # Step 1: Preprocess
        print("\n[1] Preprocessing...")
        X_scaled = self.preprocess(df, fit=True)
        print(f"    Shape: {X_scaled.shape}")

        # Step 2: Select K
        print("\n[2] Selecting optimal K...")
        self.select_optimal_k(X_scaled)

        # Step 3: Train final model
        print(f"\n[3] Training K-Means (K={self.optimal_k})...")
        self.kmeans = KMeans(
            n_clusters=self.optimal_k,
            n_init=20, init="k-means++", random_state=42
        )
        labels = self.kmeans.fit_predict(X_scaled)
        sil = silhouette_score(X_scaled, labels)
        print(f"    Inertia:    {self.kmeans.inertia_:.2f}")
        print(f"    Silhouette: {sil:.4f}")

        # Step 4: Profile clusters
        print(f"\n[4] Profiling clusters...")
        df_copy = df.copy()
        df_copy["cluster"] = labels
        self.cluster_profiles = df_copy.groupby("cluster")[
            self.FEATURE_COLS
        ].mean()

        # Step 5: Assign business labels
        print(f"\n[5] Assigning business segment labels...")
        self.segment_labels = self._assign_segment_labels()

        self.is_fitted = True
        return self

    def _assign_segment_labels(self) -> dict:
        """Map cluster IDs to human-readable business segments."""
        labels = {}
        for cluster_id, profile in self.cluster_profiles.iterrows():
            assigned = False
            for rule in self.SEGMENT_RULES:
                try:
                    if rule["condition"](profile):
                        labels[cluster_id] = rule["name"]
                        assigned = True
                        break
                except Exception:
                    pass
            if not assigned:
                labels[cluster_id] = f"Segment {cluster_id}"
        return labels

    def predict(self, df: pd.DataFrame) -> pd.DataFrame:
        """Predict segments for new customers."""
        if not self.is_fitted:
            raise RuntimeError("Model not fitted. Call fit() first.")

        X_scaled  = self.preprocess(df, fit=False)
        clusters  = self.kmeans.predict(X_scaled)
        distances = self.kmeans.transform(X_scaled)

        result = df.copy()
        result["cluster"]           = clusters
        result["segment"]           = [self.segment_labels.get(c, f"Cluster {c}")
                                        for c in clusters]
        result["cluster_distance"]  = distances[
            np.arange(len(clusters)), clusters
        ]
        result["assignment_confidence"] = 1 / (1 + result["cluster_distance"])

        return result

    def segment_report(self, df: pd.DataFrame) -> None:
        """Generate business segment report."""
        result = self.predict(df)

        print(f"\n{'='*60}")
        print(f"  CUSTOMER SEGMENTATION REPORT")
        print(f"{'='*60}")
        print(f"  Total customers: {len(df):,}")

        for cluster_id in range(self.optimal_k):
            segment_name = self.segment_labels.get(cluster_id,
                                                    f"Cluster {cluster_id}")
            mask  = result["cluster"] == cluster_id
            count = mask.sum()
            pct   = count / len(df) * 100
            profile = self.cluster_profiles.loc[cluster_id]

            strategy = next(
                (r["strategy"] for r in self.SEGMENT_RULES
                 if r["name"] == segment_name),
                "Monitor and engage."
            )

            print(f"\n  ── {segment_name} (n={count:,}, {pct:.1f}%) ──")
            print(f"    Recency:       {profile['recency_days']:.0f} days ago")
            print(f"    Frequency:     {profile['frequency']:.1f} purchases")
            print(f"    LTV:           ${profile['monetary_value']:,.0f}")
            print(f"    NPS:           {profile['satisfaction_nps']:.1f}")
            print(f"    Return Rate:   {profile['return_rate']:.1%}")
            print(f"    Strategy:      {strategy}")

    def save(self, path: str) -> None:
        """Save the fitted pipeline for deployment."""
        joblib.dump(self, f"{path}/segmentation_pipeline.pkl")
        with open(f"{path}/segment_labels.json", "w") as f:
            json.dump({str(k): v for k, v
                       in self.segment_labels.items()}, f, indent=2)
        print(f"✓ Pipeline saved to {path}/")

    @classmethod
    def load(cls, path: str) -> 'CustomerSegmentationPipeline':
        """Load a saved pipeline for inference."""
        pipeline = joblib.load(f"{path}/segmentation_pipeline.pkl")
        print(f"✓ Pipeline loaded from {path}/")
        return pipeline


# ─── Main ──────────────────────────────────────────────────────

def main():
    # Generate data
    df = generate_ecommerce_data(n=3000)
    print(f"Generated {len(df):,} customer records")

    # Split for demonstration
    from sklearn.model_selection import train_test_split
    df_train, df_test = train_test_split(df, test_size=0.2, random_state=42)

    # Train
    pipeline = CustomerSegmentationPipeline(k_range=range(2, 9))
    pipeline.fit(df_train)

    # Report
    pipeline.segment_report(df_train)

    # Predict new customers
    print(f"\n{'='*60}")
    print("  SCORING NEW CUSTOMERS")
    print(f"{'='*60}")
    result = pipeline.predict(df_test.head(10))
    print(result[["customer_id", "recency_days", "frequency",
                   "monetary_value", "segment",
                   "assignment_confidence"]].to_string(index=False))

    # Business value summary
    print(f"\n{'='*60}")
    print("  BUSINESS VALUE SUMMARY")
    print(f"{'='*60}")
    full_result = pipeline.predict(df)
    revenue_by_segment = full_result.groupby("segment")["monetary_value"].agg(
        ["sum", "mean", "count"]
    ).rename(columns={"sum": "Total LTV", "mean": "Avg LTV", "count": "Customers"})
    revenue_by_segment["Total LTV"] = revenue_by_segment["Total LTV"].round(0)
    revenue_by_segment["Avg LTV"] = revenue_by_segment["Avg LTV"].round(0)
    print(revenue_by_segment.sort_values("Total LTV", ascending=False).to_string())

    total_ltv = full_result["monetary_value"].sum()
    print(f"\nTotal customer base LTV: ${total_ltv:,.0f}")

if __name__ == "__main__":
    main()
```

### Chapter Summary

- Clustering finds structure in unlabeled data by grouping similar points together. The definition of "similar" depends on the algorithm's distance or density model

- K-Means minimizes WCSS (within-cluster sum of squares) by iterating assignment and update steps. It converges to a local minimum — multiple initializations via K-Means++ are essential. Always scale features first

- K-Means++ spreads initial centroids proportionally to squared distance from existing centroids, guaranteeing O(log K) approximation to optimal WCSS and requiring fewer iterations

- Choose K using the elbow method (diminishing WCSS reduction) and silhouette score (higher = better) together. Never rely on a single metric. Always consider business interpretability

- DBSCAN finds clusters as dense regions, identifies noise points naturally, requires no K specification, and handles arbitrary cluster shapes. Tune epsilon using the k-distance graph

- Agglomerative clustering builds a dendrogram — the complete cluster tree at all levels. Ward linkage is the most commonly used and tends to produce compact, balanced clusters

- GMM is the probabilistic generalization of K-Means. It produces soft assignments, supports elliptical clusters via covariance matrices, and uses BIC/AIC for model selection

- The Adjusted Rand Index (ARI) measures clustering quality when ground truth is available. Silhouette, DBI, and CHI measure quality without ground truth — use all three together

### Cheat Sheet

# K-Means (sklearn)
from sklearn.cluster import KMeans
km = KMeans(n_clusters=K, init="k-means++", n_init=10, random_state=42)
labels = km.fit_predict(X_scaled)   # ALWAYS scale first
km.inertia_                          # WCSS (lower = more compact)
km.cluster_centers_                  # Centroid coordinates
km.predict(X_new)                    # Assign new points
km.transform(X_new)                  # Distance to each centroid

# Choose K
from sklearn.metrics import silhouette_score, davies_bouldin_score
sil = silhouette_score(X, labels)    # Higher better [-1, 1]
dbi = davies_bouldin_score(X, labels) # Lower better [0, ∞)

# DBSCAN
from sklearn.cluster import DBSCAN
db = DBSCAN(eps=0.5, min_samples=5)
labels = db.fit_predict(X_scaled)
# -1 = noise, 0,1,2,... = clusters
n_clusters = len(set(labels)) - (1 if -1 in labels else 0)
n_noise    = (labels == -1).sum()

# Agglomerative
from sklearn.cluster import AgglomerativeClustering
agg = AgglomerativeClustering(n_clusters=K, linkage="ward")
labels = agg.fit_predict(X)

# GMM
from sklearn.mixture import GaussianMixture
gmm = GaussianMixture(n_components=K, covariance_type="full", n_init=5)
gmm.fit(X)
labels     = gmm.predict(X)           # Hard assignments
probs      = gmm.predict_proba(X)     # Soft assignments
bic        = gmm.bic(X)               # Lower = better model
new_X      = gmm.sample(100)          # Generate new samples

# External evaluation (requires ground truth)
from sklearn.metrics import adjusted_rand_score
ari = adjusted_rand_score(y_true, labels)  # [-1, 1], higher better

# Algorithm selection
# Spherical clusters, known K    → K-Means (fast, scalable)
# Arbitrary shapes, noisy data   → DBSCAN
# Hierarchical structure needed  → Agglomerative
# Soft assignments, elliptical   → GMM
# Very large data (n > 100k)     → MiniBatchKMeans

### Revision Notes

- K-Means converges to LOCAL minimum — use n_init > 1 and K-Means++ initialization

- WCSS always decreases with K — never use inertia alone to choose K

- Scaling is MANDATORY for K-Means and DBSCAN — distance-based algorithms

- DBSCAN: core point = ≥ min_samples neighbors within eps; noise = -1; border = within eps of core

- Silhouette: a(i) = within-cluster dist, b(i) = nearest-cluster dist; s(i) = (b-a)/max(a,b)

- GMM: soft assignments via EM; BIC for K selection; covariance type controls shape

- Ward linkage: minimizes total within-cluster variance — recommended default for hierarchical

- ARI: external metric (needs ground truth); silhouette/DBI/CHI: internal metrics (no labels needed)

- Cluster labels are arbitrary — label 0 in run 1 ≠ label 0 in run 2; use ARI for comparison

### Further Reading

- K-Means++: The Advantages of Careful Seeding (Arthur & Vassilvitskii): https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf

- DBSCAN Original Paper (Ester et al., 1996): foundational density clustering

- sklearn Clustering Guide: https://scikit-learn.org/stable/modules/clustering.html

- HDBSCAN (hierarchical DBSCAN): https://hdbscan.readthedocs.io

- Gaussian Mixture Models — sklearn: https://scikit-learn.org/stable/modules/mixture.html

### Assignment

Build a Document Clustering System for a large text corpus:

- Download the 20 Newsgroups dataset (sklearn.datasets.fetch_20newsgroups) with 8 categories

- Convert documents to TF-IDF features (max 10,000 features) and reduce to 50 dimensions using TruncatedSVD (LSA)

- Apply K-Means, DBSCAN, and Agglomerative clustering with Ward linkage

- For K-Means, use the elbow method and silhouette score to find optimal K

- Evaluate all methods using Adjusted Rand Index against the true 8 categories

- For the best K-Means model, extract the top 10 words closest to each centroid in TF-IDF space — do they correspond to recognizable topic themes?

- Visualize the clusters in 2D using UMAP and color by true labels and predicted labels side by side

- Write a 200-word analysis: which algorithm best recovers the true 8 newsgroups and why?

CHECKPOINT: Current Position: Part 7 → Chapter 47 Complete Next: Part 7 → Chapter 48: Dimensionality Reduction

Type "Continue" to proceed to Chapter 48.

