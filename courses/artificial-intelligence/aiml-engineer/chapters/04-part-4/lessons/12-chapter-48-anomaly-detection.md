---
lesson_id: AIML-ENGINEER-CH04-L12
title: "Anomaly Detection"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 27
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-48-anomaly-detection"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Anomaly Detection

### Learning Objectives

By the end of this chapter you will be able to:

- Explain what anomaly detection is and how it differs from standard classification

- Implement and understand Isolation Forest, Local Outlier Factor, and One-Class SVM

- Apply classical statistical methods (Z-Score, IQR) for outlier detection

- Understand how autoencoders can be used for anomaly detection

- Recognize real-world applications in fraud detection and cybersecurity

- Choose the appropriate anomaly detection method based on data characteristics

- Answer anomaly detection interview questions with practical and mathematical depth

### Introduction

Anomaly detection is the task of identifying data points that deviate significantly from the norm. Unlike standard classification, anomalies are typically rare, poorly defined, and often unlabeled — you rarely have a clean dataset of "here are 10,000 examples of fraud." This makes anomaly detection one of the most practically challenging areas of machine learning.

Anomalies show up everywhere in production AI/ML systems: fraudulent transactions, network intrusions, defective products on a manufacturing line, sensor failures, sudden drops in model performance (data drift), and unusual user behavior. Because labeled anomaly data is scarce and imbalanced, most of the algorithms in this chapter are unsupervised or semi-supervised — they learn what "normal" looks like and flag anything that deviates.

### What Makes Anomaly Detection Different

Extreme class imbalance. Anomalies are often less than 1% of the data. A model that predicts "normal" for everything can achieve 99%+ accuracy while being completely useless.

Anomalies are often undefined in advance. You may not know what a novel attack or a new fraud pattern looks like until it happens — the goal is often to detect "different from normal," not "matches a known bad pattern."

Ground truth is expensive or unavailable. Getting confirmed labels for fraud or intrusions often requires manual investigation, so most production systems operate with partial or delayed labels.

Evaluation is different. Accuracy is nearly meaningless. Precision, recall, F1, and especially the precision-recall curve (not ROC-AUC alone) are the standard evaluation tools, because with severe imbalance, ROC-AUC can look deceptively good.

```py
import numpy as np

def imbalance_accuracy_trap(fraud_rate=0.01, n_samples=100_000):
    """
    Demonstrates why accuracy is a misleading metric
    for anomaly detection tasks.
    """
    n_fraud = int(n_samples * fraud_rate)
    n_normal = n_samples - n_fraud

    # A "dumb" model that always predicts "normal"
    accuracy = n_normal / n_samples

    print(f"Fraud rate: {fraud_rate:.1%}")
    print(f"A model that NEVER detects fraud achieves "
          f"{accuracy:.4%} accuracy")
    print("This demonstrates why accuracy alone is meaningless "
          "for anomaly detection.")

imbalance_accuracy_trap()
```

Output:

Fraud rate: 1.0%
A model that NEVER detects fraud achieves 99.0000% accuracy
This demonstrates why accuracy alone is meaningless for anomaly detection.

### Statistical Methods (Z-Score, IQR)

The simplest anomaly detection methods rely on classical statistics and assume the "normal" data follows a roughly known distribution.

### Z-Score Method

The Z-score measures how many standard deviations a point is from the mean:

z = (x - μ) / σ

A common threshold is |z| > 3, meaning the point is more than 3 standard deviations from the mean — under a normal distribution, this covers roughly 99.7% of "normal" data, leaving the outer 0.3% flagged.

```py
import numpy as np

def zscore_anomaly_detection(data, threshold=3.0):
    """
    Flags anomalies using the Z-score method.
    Assumes data is roughly normally distributed.
    """
    mean = np.mean(data)
    std = np.std(data)

    z_scores = (data - mean) / std
    is_anomaly = np.abs(z_scores) > threshold

    return is_anomaly, z_scores

# Simulated sensor readings with a few obvious anomalies
np.random.seed(42)
normal_readings = np.random.normal(loc=50, scale=5, size=200)
anomalous_readings = np.array([90, 5, 110, -10])
data = np.concatenate([normal_readings, anomalous_readings])

is_anomaly, z_scores = zscore_anomaly_detection(data, threshold=3.0)

anomaly_indices = np.where(is_anomaly)[0]
print(f"Detected {len(anomaly_indices)} anomalies out of {len(data)} points")
for idx in anomaly_indices:
    print(f"  Index {idx}: value={data[idx]:.2f}, z-score={z_scores[idx]:.2f}")
```

Limitation: The Z-score method assumes a normal distribution and is itself sensitive to outliers — extreme values inflate the mean and standard deviation, which can mask other anomalies (a phenomenon called "masking").

### IQR (Interquartile Range) Method

The IQR method is more robust to extreme outliers because it uses quartiles rather than the mean/standard deviation.

IQR = Q3 - Q1
Lower bound = Q1 - 1.5 × IQR
Upper bound = Q3 + 1.5 × IQR

Any point outside [lower_bound, upper_bound] is flagged as an anomaly.

```py
import numpy as np

def iqr_anomaly_detection(data, multiplier=1.5):
    """
    Flags anomalies using the IQR method.
    More robust to extreme outliers than Z-score since it's
    based on quartiles rather than mean/std.
    """
    q1 = np.percentile(data, 25)
    q3 = np.percentile(data, 75)
    iqr = q3 - q1

    lower_bound = q1 - multiplier * iqr
    upper_bound = q3 + multiplier * iqr

    is_anomaly = (data < lower_bound) | (data > upper_bound)

    return is_anomaly, (lower_bound, upper_bound)

is_anomaly, bounds = iqr_anomaly_detection(data)
print(f"IQR bounds: [{bounds[0]:.2f}, {bounds[1]:.2f}]")
print(f"Detected {is_anomaly.sum()} anomalies via IQR method")
```

When to use statistical methods: Fast, interpretable, good baseline for single-feature (univariate) anomaly detection. They break down quickly in multivariate settings where an individual feature value looks normal but the combination of feature values is anomalous.

### Isolation Forest

Isolation Forest takes a fundamentally different approach from distance- or density-based methods: instead of modeling what "normal" looks like, it directly exploits the fact that anomalies are "few and different," making them easier to isolate.

### Intuition

Imagine randomly picking a feature and a random split value within its range, repeatedly partitioning the data into two groups. Anomalies — being rare and having distinct feature values — tend to get isolated into their own partition in very few splits. Normal points, being densely packed together, require many more splits to isolate.

This is measured as path length: the number of splits needed to isolate a point when building a random tree. Short path length = likely anomaly. Long path length = likely normal.

### Algorithm

- Build many random trees (an "isolation forest"), where each tree recursively splits the data on a randomly selected feature and randomly selected split value

- For each point, compute the average path length across all trees to isolate it

- Convert path length into an anomaly score:

s(x, n) = 2^(-E(h(x)) / c(n))

Where E(h(x)) is the average path length across trees, and c(n) is a normalization factor based on sample size. Scores close to 1 indicate anomalies; scores close to 0.5 or below indicate normal points.

### Implementation

```py
from sklearn.ensemble import IsolationForest
import numpy as np

np.random.seed(42)

# Simulate transaction data: amount and frequency
normal_data = np.random.normal(loc=[100, 5], scale=[20, 2], size=(500, 2))
fraud_data = np.array([
    [2000, 1],   # very large amount, low frequency — suspicious
    [5, 50],     # tiny amount, extreme frequency — suspicious
    [1800, 2],
])
X = np.vstack([normal_data, fraud_data])

# contamination = expected proportion of anomalies in the dataset
iso_forest = IsolationForest(
    n_estimators=100,
    contamination=0.01,     # assume ~1% of data is anomalous
    random_state=42
)

predictions = iso_forest.fit_predict(X)   # returns 1 (normal) or -1 (anomaly)
anomaly_scores = iso_forest.decision_function(X)  # higher = more normal

anomaly_indices = np.where(predictions == -1)[0]
print(f"Detected {len(anomaly_indices)} anomalies")
for idx in anomaly_indices:
    print(f"  Index {idx}: value={X[idx]}, score={anomaly_scores[idx]:.4f}")
```

Advantages: Scales well to high dimensions and large datasets (O(n log n) roughly), does not require a distance metric, handles multivariate anomalies naturally, and does not assume any particular data distribution.

Limitations: The contamination parameter (expected anomaly proportion) must be estimated — a poor guess directly biases the threshold. Struggles with anomalies that are only distinguishable through complex, highly local density patterns.

### Local Outlier Factor (LOF)

LOF is a density-based method: it flags points whose local density is significantly lower than that of their neighbors.

### Intuition

A point is considered an outlier if it lies in a sparser region than its neighbors' regions. Unlike global methods, LOF compares local density — this makes it effective for datasets with clusters of varying density, where a global threshold would fail.

### Key Concept: Local Reachability Density

For each point, LOF computes:

- The distance to its k-th nearest neighbor (k-distance)

- The reachability distance to each neighbor

- The local reachability density (LRD) — roughly, the inverse of the average reachability distance to its neighbors

- The LOF score — the ratio of the point's LRD to the average LRD of its neighbors

LOF(x) ≈ average(LRD(neighbors of x)) / LRD(x)

An LOF score around 1 means similar density to neighbors (normal). A score significantly greater than 1 means the point is in a sparser region than its neighbors (anomaly).

### Implementation

```py
from sklearn.neighbors import LocalOutlierFactor
import numpy as np

np.random.seed(42)

# Two clusters of different densities plus outliers
dense_cluster = np.random.normal(loc=[0, 0], scale=0.5, size=(200, 2))
sparse_cluster = np.random.normal(loc=[10, 10], scale=2.0, size=(100, 2))
outliers = np.array([[5, 5], [-5, -5], [15, 0]])

X = np.vstack([dense_cluster, sparse_cluster, outliers])

lof = LocalOutlierFactor(
    n_neighbors=20,
    contamination=0.02
)

predictions = lof.fit_predict(X)   # -1 = anomaly, 1 = normal
lof_scores = lof.negative_outlier_factor_   # more negative = more anomalous

anomaly_indices = np.where(predictions == -1)[0]
print(f"Detected {len(anomaly_indices)} anomalies")
for idx in anomaly_indices:
    print(f"  Index {idx}: point={X[idx]}, LOF score={-lof_scores[idx]:.4f}")
```

Important implementation note: LocalOutlierFactor in scikit-learn does not support a separate .predict() on new data by default (it's a transductive method) — for novelty detection on unseen data, use novelty=True when constructing it and only call .fit() on the normal training data.

```py
# For detecting anomalies in NEW, unseen data (novelty detection mode)
lof_novelty = LocalOutlierFactor(n_neighbors=20, novelty=True)
lof_novelty.fit(dense_cluster)   # fit only on known-normal data

new_points = np.array([[0.1, 0.1], [8, 8]])
new_predictions = lof_novelty.predict(new_points)
print(f"New point predictions: {new_predictions}")  # 1 = normal, -1 = anomaly
```

Advantages: Handles varying-density clusters well, unlike global distance thresholds.

Limitations: Computationally expensive for large datasets (requires nearest-neighbor computation for every point), sensitive to the choice of n_neighbors, and struggles in very high dimensions due to the curse of dimensionality affecting distance calculations.

### One-Class SVM

One-Class SVM adapts the Support Vector Machine framework to learn a boundary that encloses the "normal" data as tightly as possible, treating everything outside that boundary as anomalous.

### Intuition

Given only normal (or mostly normal) training data, One-Class SVM tries to find a hyperplane (or, using the kernel trick, a nonlinear boundary) that separates the data from the origin with maximum margin, effectively learning a tight enclosing region around normal data in a transformed feature space.

### Implementation

```py
from sklearn.svm import OneClassSVM
from sklearn.preprocessing import StandardScaler
import numpy as np

np.random.seed(42)

# Simulate network traffic features: packet_size, connection_duration
normal_traffic = np.random.normal(loc=[500, 30], scale=[50, 5], size=(300, 2))
X_train = normal_traffic  # Train ONLY on normal data — semi-supervised setup

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)

oc_svm = OneClassSVM(
    kernel="rbf",
    nu=0.05,        # upper bound on fraction of training errors / anomalies
    gamma="scale"
)
oc_svm.fit(X_train_scaled)

# Test on new traffic, including some intrusion attempts
test_traffic = np.array([
    [510, 31],      # normal
    [5000, 2],      # anomalous — huge packet, tiny duration (possible attack)
    [495, 29],      # normal
    [50, 500],      # anomalous — tiny packet, huge duration (possible scan)
])
test_scaled = scaler.transform(test_traffic)

predictions = oc_svm.predict(test_scaled)  # 1 = normal, -1 = anomaly
scores = oc_svm.decision_function(test_scaled)

for i, (point, pred, score) in enumerate(zip(test_traffic, predictions, scores)):
    label = "ANOMALY" if pred == -1 else "normal"
    print(f"Point {point}: {label} (score={score:.4f})")
```

Key parameter — nu: Controls the trade-off between the fraction of training points allowed to be treated as outliers and the size of the margin. Roughly, it's both an upper bound on training errors and a lower bound on the fraction of support vectors.

Advantages: Effective in high dimensions, works well with a kernel trick for nonlinear boundaries, well-suited to semi-supervised setups where you have mostly-clean "normal" training data.

Limitations: Sensitive to the choice of nu and kernel parameters, does not scale well to very large datasets (SVM training is roughly O(n²) to O(n³)), and requires careful feature scaling.

### Autoencoders for Anomaly Detection

Autoencoders (introduced in Chapter 48 and covered fully in Chapter 57) provide a powerful nonlinear approach to anomaly detection based on reconstruction error.

### Intuition

Train an autoencoder to reconstruct normal data as accurately as possible. Because the network has only learned to compress and reconstruct normal patterns, when it encounters an anomalous input, it will struggle to reconstruct it accurately — producing a high reconstruction error. This error becomes the anomaly score.

reconstruction_error = || x - decoder(encoder(x)) ||²

A threshold is chosen (often based on the distribution of reconstruction errors on a validation set of normal data) — points with errors above the threshold are flagged as anomalies.

### Conceptual Implementation

```py
import torch
import torch.nn as nn
import numpy as np

class AnomalyAutoencoder(nn.Module):
    """
    Autoencoder for anomaly detection via reconstruction error.
    Trained ONLY on normal data.
    """
    def __init__(self, input_dim, latent_dim=8):
        super().__init__()
        self.encoder = nn.Sequential(
            nn.Linear(input_dim, 32),
            nn.ReLU(),
            nn.Linear(32, latent_dim)
        )
        self.decoder = nn.Sequential(
            nn.Linear(latent_dim, 32),
            nn.ReLU(),
            nn.Linear(32, input_dim)
        )

    def forward(self, x):
        return self.decoder(self.encoder(x))


def compute_reconstruction_errors(model, data_tensor):
    """Returns per-sample MSE reconstruction error"""
    model.eval()
    with torch.no_grad():
        reconstructions = model(data_tensor)
        errors = torch.mean((data_tensor - reconstructions) ** 2, dim=1)
    return errors.numpy()


# Conceptual usage (training loop omitted for brevity — see Chapter 57):
#
# model = AnomalyAutoencoder(input_dim=20)
# train on normal_data only, minimizing MSE reconstruction loss
#
# normal_errors = compute_reconstruction_errors(model, normal_val_tensor)
# threshold = np.percentile(normal_errors, 99)   # e.g. 99th percentile of normal errors
#
# test_errors = compute_reconstruction_errors(model, test_tensor)
# anomalies = test_errors > threshold
```

When autoencoders shine: High-dimensional data with complex nonlinear structure (images, sensor time-series, embeddings) where simpler methods like IQR or even Isolation Forest fail to capture the relevant patterns.

When to avoid them: Small datasets (neural networks need sufficient data to learn meaningful reconstructions), or when interpretability of why something is anomalous matters — reconstruction error alone doesn't explain which features drove the anomaly.

### Real-World Applications

### Fraud Detection

Financial fraud detection typically combines several of these techniques: statistical rules for known simple patterns (e.g., transaction amount thresholds), Isolation Forest or gradient-boosted models for general anomaly scoring, and graph-based methods for detecting coordinated fraud rings. Because confirmed fraud labels arrive with delay (chargebacks can take weeks), production systems often run unsupervised detection in real-time and use delayed labels to continuously validate and retrain supervised components.

### Cybersecurity / Network Intrusion Detection

Network intrusion detection systems monitor traffic patterns (packet sizes, connection frequency, protocol anomalies) using a mix of One-Class SVM, Isolation Forest, and increasingly, autoencoders or deep learning models trained on "normal" traffic baselines. A key challenge is concept drift — normal traffic patterns evolve over time (new applications, changing usage patterns), requiring continuous retraining or online learning approaches.

### Manufacturing / Predictive Maintenance

Sensor data from industrial equipment is monitored for anomalies that precede failure. Time-series-aware anomaly detection (often combining the techniques in this chapter with the time series methods from Chapter 50) helps detect early warning signs before catastrophic equipment failure, enabling predictive maintenance instead of reactive repairs.

### Choosing the Right Method

### Implementation: Method Comparison Pipeline

```py
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from sklearn.svm import OneClassSVM
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report

np.random.seed(42)

# Generate synthetic dataset with known ground truth for evaluation
n_normal = 950
n_anomaly = 50

normal_data = np.random.normal(loc=[50, 50], scale=[10, 10], size=(n_normal, 2))
anomaly_data = np.random.uniform(low=-20, high=120, size=(n_anomaly, 2))

X = np.vstack([normal_data, anomaly_data])
y_true = np.concatenate([np.zeros(n_normal), np.ones(n_anomaly)])  # 1 = anomaly

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

methods = {
    "Isolation Forest": IsolationForest(contamination=0.05, random_state=42),
    "Local Outlier Factor": LocalOutlierFactor(n_neighbors=20, contamination=0.05),
    "One-Class SVM": OneClassSVM(nu=0.05, kernel="rbf", gamma="scale"),
}

print(f"{'Method':<25} {'Precision':<12} {'Recall':<10} {'F1-Score'}")
print("-" * 60)

for name, model in methods.items():
    predictions = model.fit_predict(X_scaled)
    # Convert sklearn's {1, -1} output to {0, 1} matching y_true (1 = anomaly)
    y_pred = np.where(predictions == -1, 1, 0)

    report = classification_report(y_true, y_pred, output_dict=True, zero_division=0)
    anomaly_metrics = report["1.0"]

    print(f"{name:<25} {anomaly_metrics['precision']:<12.4f} "
          f"{anomaly_metrics['recall']:<10.4f} {anomaly_metrics['f1-score']:.4f}")
```

### Common Mistakes

Using accuracy as the evaluation metric. With severe class imbalance, accuracy is nearly always misleading. Use precision, recall, F1, and precision-recall curves instead.

Guessing the contamination parameter carelessly. In Isolation Forest and LOF, this directly sets the decision threshold. An incorrect estimate systematically over- or under-flags anomalies.

Applying global statistical thresholds (Z-score, IQR) to multivariate or multi-cluster data. These methods only look at one feature at a time and miss anomalies that only appear in the combination of features, or in clusters with different baseline densities.

Not scaling features before distance-based methods. LOF, One-Class SVM, and any distance-based technique are sensitive to feature scale — always standardize first.

Training semi-supervised methods (One-Class SVM, autoencoders) on data that already contains anomalies. These methods assume the training set represents "normal" — contaminated training data teaches the model to consider anomalies normal.

Ignoring concept drift. What counts as "normal" changes over time (seasonal patterns, evolving user behavior, new attack techniques). Static thresholds and models degrade without periodic retraining or monitoring.

### Interview Questions

### Beginner Level

Why is accuracy a poor metric for anomaly detection?

Anomaly detection datasets are typically severely imbalanced — anomalies might be less than 1% of the data. A trivial model that always predicts "normal" achieves very high accuracy while catching zero anomalies. Precision, recall, F1-score, and precision-recall curves are far more informative because they explicitly measure performance on the minority (anomaly) class.

What is the difference between the Z-score method and the IQR method for outlier detection?

The Z-score method measures how many standard deviations a point is from the mean and flags points beyond a threshold (commonly 3). It assumes roughly normal data and is itself sensitive to extreme outliers, which can inflate the mean/std and mask other outliers. The IQR method uses quartiles (Q1, Q3) and is more robust to extreme values since it doesn't rely on the mean or standard deviation directly.

What is the core idea behind Isolation Forest?

Isolation Forest exploits the fact that anomalies are "few and different" and therefore easier to isolate via random partitioning. It builds random decision trees that recursively split data on random features and split values; anomalies get isolated in fewer splits (shorter path length) than normal points, which are densely packed and require more splits to isolate.

### Intermediate Level

Explain how Local Outlier Factor differs from Isolation Forest in its underlying assumption.

LOF is a density-based method — it flags a point as anomalous if its local density is significantly lower than that of its neighbors, making it effective for datasets with clusters of varying density where a single global threshold would fail. Isolation Forest doesn't model density at all — it directly measures how easy a point is to isolate via random splits, which tends to work well globally but can struggle when normal regions have very different densities that a single random-split process doesn't naturally distinguish as well as a density-based comparison.

When would you choose One-Class SVM over Isolation Forest?

One-Class SVM is often preferred when you have a reasonably clean training set representing "normal" data (semi-supervised setting), moderate dataset size, and want a flexible nonlinear decision boundary via the kernel trick — particularly useful in high-dimensional feature spaces where the RBF kernel can capture complex normal-region shapes. Isolation Forest is generally preferred for larger datasets due to better scalability (roughly O(n log n) vs SVM's O(n²) to O(n³)), and doesn't require a clean training set.

How would you set the anomaly threshold when using an autoencoder for anomaly detection?

Train the autoencoder only on normal data, then compute reconstruction error on a held-out validation set of normal data. Set the threshold at a high percentile of that normal error distribution (e.g., the 95th or 99th percentile), so that only errors exceeding what's typically seen on normal data get flagged. This threshold should be periodically re-validated since normal data patterns can drift over time.

### Advanced Level

Why does "masking" occur with Z-score-based outlier detection, and how would you mitigate it?

Masking occurs because the Z-score method computes mean and standard deviation from the same data it's trying to evaluate for outliers. If there are extreme outliers present, they inflate the standard deviation, which raises the threshold for what counts as "far from the mean" in absolute terms — effectively hiding (masking) moderate outliers that would have been flagged had the extreme outliers not been present. Mitigations include using robust statistics (median and median absolute deviation, MAD, instead of mean/std), iterative/robust re-estimation that excludes already-flagged points, or switching entirely to a method like IQR or Isolation Forest that is less sensitive to this effect.

In a production fraud detection system, how would you handle the fact that confirmed fraud labels arrive with significant delay?

This is a delayed-label / weak-supervision problem. A common architecture: run an unsupervised or semi-supervised anomaly detector (e.g., Isolation Forest, autoencoder) in real time for immediate flagging with no label dependency, while simultaneously logging predictions and features for every transaction. As confirmed fraud/chargeback labels arrive weeks later, use them to retrain or fine-tune a supervised model (e.g., gradient boosting) offline, and to continuously validate/calibrate the real-time unsupervised system's thresholds. This hybrid approach balances immediate detection capability with the eventual precision benefits of true labels, and requires careful monitoring for concept drift between the unsupervised system's assumptions and evolving fraud patterns.

Why do distance-based anomaly detection methods (LOF, One-Class SVM with RBF kernel) degrade in very high-dimensional spaces, and what would you do instead?

This is a direct consequence of the curse of dimensionality (Chapter 48): as dimensionality increases, the ratio between nearest and farthest neighbor distances approaches 1, making distance-based density and margin computations increasingly uninformative — "everything is roughly equidistant from everything else." Mitigations include applying dimensionality reduction (PCA, autoencoders) before running the anomaly detector, using tree-based methods like Isolation Forest which don't rely on distance metrics and tend to be more robust in high dimensions, or using domain-appropriate feature engineering to reduce dimensionality meaningfully rather than relying purely on raw high-dimensional features.

### Practical Exercises

Exercise 1: Given a 1D array of exam scores, implement both the Z-score and IQR methods and compare which points each method flags as anomalies. Discuss any differences.

Exercise 2: Using IsolationForest, experiment with three different contamination values (0.01, 0.05, 0.15) on the same dataset and observe how the number of flagged anomalies changes.

Exercise 3: Implement a function that computes the LOF score manually (without scikit-learn) for a small 2D toy dataset, following the reachability density formula described in this chapter.

Exercise 4: Train a OneClassSVM on a "clean" training set, then test it on a set that includes 10% contamination (i.e., anomalies mixed into what should be normal-only training data). Observe how performance degrades compared to training on truly clean data.

Exercise 5: Using the method comparison pipeline in this chapter, add a fourth method (EllipticEnvelope from sklearn.covariance) and extend the evaluation table to include it.

### Mini Project: Real-Time Transaction Fraud Monitor

```py
# fraud_monitor.py
# A simulated real-time fraud detection system combining
# statistical rules with Isolation Forest scoring.

import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
from dataclasses import dataclass
from datetime import datetime


@dataclass
class Transaction:
    transaction_id: str
    amount: float
    hour_of_day: int
    merchant_category_risk: float   # 0-1 risk score of merchant category
    distance_from_home_km: float


class FraudMonitor:
    """
    Combines simple statistical rules with an Isolation Forest
    model for layered fraud detection — a common real-world pattern.
    """

    def __init__(self, contamination=0.02):
        self.scaler = StandardScaler()
        self.model = IsolationForest(
            n_estimators=150,
            contamination=contamination,
            random_state=42
        )
        self.is_fitted = False
        self.flagged_log = []

    def _transaction_to_features(self, txn: Transaction) -> np.ndarray:
        return np.array([
            txn.amount,
            txn.hour_of_day,
            txn.merchant_category_risk,
            txn.distance_from_home_km
        ])

    def fit(self, historical_transactions: list[Transaction]):
        """Train on historical (assumed mostly-normal) transaction data"""
        X = np.array([self._transaction_to_features(t) for t in historical_transactions])
        X_scaled = self.scaler.fit_transform(X)
        self.model.fit(X_scaled)
        self.is_fitted = True
        print(f"Fraud monitor trained on {len(historical_transactions)} historical transactions")

    def apply_rule_based_checks(self, txn: Transaction) -> list:
        """Fast, interpretable rule-based checks — the first layer of defense"""
        flags = []

        if txn.amount > 5000:
            flags.append("HIGH_AMOUNT")

        if txn.hour_of_day < 4 or txn.hour_of_day > 23:
            flags.append("UNUSUAL_HOUR")

        if txn.distance_from_home_km > 500:
            flags.append("UNUSUAL_LOCATION")

        if txn.merchant_category_risk > 0.8:
            flags.append("HIGH_RISK_MERCHANT")

        return flags

    def score_transaction(self, txn: Transaction) -> dict:
        """
        Full scoring pipeline: rule-based flags + ML anomaly score.
        Returns a structured decision report.
        """
        if not self.is_fitted:
            raise RuntimeError("Monitor must be fit on historical data first")

        rule_flags = self.apply_rule_based_checks(txn)

        features = self._transaction_to_features(txn).reshape(1, -1)
        features_scaled = self.scaler.transform(features)

        ml_prediction = self.model.predict(features_scaled)[0]   # 1 or -1
        ml_score = self.model.decision_function(features_scaled)[0]

        is_ml_anomaly = ml_prediction == -1

        # Combine signals into a final risk decision
        if is_ml_anomaly and len(rule_flags) >= 2:
            risk_level = "CRITICAL"
        elif is_ml_anomaly or len(rule_flags) >= 2:
            risk_level = "HIGH"
        elif len(rule_flags) == 1:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        result = {
            "transaction_id": txn.transaction_id,
            "risk_level": risk_level,
            "rule_flags": rule_flags,
            "ml_anomaly_detected": is_ml_anomaly,
            "ml_anomaly_score": round(float(ml_score), 4),
            "timestamp": datetime.now().isoformat()
        }

        if risk_level in ("HIGH", "CRITICAL"):
            self.flagged_log.append(result)

        return result

    def print_report(self, result: dict):
        icon = {"LOW": "✓", "MEDIUM": "⚠", "HIGH": "🔶", "CRITICAL": "🚨"}
        print(f"\n{icon[result['risk_level']]} Transaction {result['transaction_id']}")
        print(f"  Risk Level:        {result['risk_level']}")
        print(f"  Rule Flags:        {result['rule_flags'] or 'None'}")
        print(f"  ML Anomaly Score:  {result['ml_anomaly_score']} "
              f"({'ANOMALY' if result['ml_anomaly_detected'] else 'normal'})")

    def summary(self):
        print(f"\n{'='*50}")
        print(f"  MONITORING SUMMARY")
        print(f"{'='*50}")
        print(f"Total flagged (HIGH/CRITICAL): {len(self.flagged_log)}")
        for entry in self.flagged_log:
            print(f"  - {entry['transaction_id']}: {entry['risk_level']}")


def generate_historical_data(n=1000, seed=42) -> list[Transaction]:
    rng = np.random.default_rng(seed)
    transactions = []
    for i in range(n):
        txn = Transaction(
            transaction_id=f"HIST-{i:05d}",
            amount=float(rng.gamma(shape=2, scale=50)),
            hour_of_day=int(rng.integers(6, 23)),
            merchant_category_risk=float(rng.beta(2, 8)),
            distance_from_home_km=float(rng.exponential(10))
        )
        transactions.append(txn)
    return transactions


if __name__ == "__main__":
    monitor = FraudMonitor(contamination=0.02)

    historical = generate_historical_data(n=1000)
    monitor.fit(historical)

    # Simulate incoming real-time transactions, including obvious fraud
    incoming = [
        Transaction("TXN-001", amount=45.20, hour_of_day=14,
                    merchant_category_risk=0.1, distance_from_home_km=2.3),
        Transaction("TXN-002", amount=8500.00, hour_of_day=3,
                    merchant_category_risk=0.9, distance_from_home_km=1200),
        Transaction("TXN-003", amount=120.00, hour_of_day=19,
                    merchant_category_risk=0.3, distance_from_home_km=15),
        Transaction("TXN-004", amount=6200.00, hour_of_day=2,
                    merchant_category_risk=0.85, distance_from_home_km=890),
    ]

    for txn in incoming:
        result = monitor.score_transaction(txn)
        monitor.print_report(result)

    monitor.summary()
```

What this project teaches:

- Layered fraud detection combining fast interpretable rules with ML-based anomaly scoring — a realistic production pattern

- Practical use of IsolationForest.decision_function() alongside rule-based logic

- Structuring a monitoring system with dataclasses and clean scoring pipelines

- How real fraud systems escalate risk levels by combining multiple signal sources rather than relying on a single model

### Chapter Summary

- Anomaly detection deals with rare, often unlabeled deviations from normal patterns — accuracy is a misleading metric due to severe class imbalance

- Z-Score and IQR are simple univariate statistical methods; IQR is more robust to extreme outliers than Z-Score

- Isolation Forest isolates anomalies via random partitioning — anomalies require fewer splits to isolate than normal points, and it scales well to large, high-dimensional datasets

- Local Outlier Factor (LOF) is density-based and effective for data with clusters of varying density, but is computationally expensive and struggles in high dimensions

- One-Class SVM learns a tight boundary around normal data using the kernel trick, well-suited to semi-supervised settings with a clean normal training set

- Autoencoders use reconstruction error as an anomaly score — high error on unseen data suggests it doesn't match the "normal" patterns the network learned

- Real-world systems (fraud, cybersecurity, predictive maintenance) typically combine multiple layers: fast rule-based checks plus ML-based anomaly scoring, with continuous retraining to handle concept drift

### Cheat Sheet

# Z-Score
z = (x - mean) / std
anomaly if |z| > 3

# IQR
iqr = Q3 - Q1
bounds = [Q1 - 1.5*iqr, Q3 + 1.5*iqr]

# Isolation Forest
from sklearn.ensemble import IsolationForest
model = IsolationForest(contamination=0.05, random_state=42)
predictions = model.fit_predict(X)        # -1 = anomaly, 1 = normal
scores = model.decision_function(X)       # higher = more normal

# Local Outlier Factor
from sklearn.neighbors import LocalOutlierFactor
lof = LocalOutlierFactor(n_neighbors=20, contamination=0.05)
predictions = lof.fit_predict(X)
# For new/unseen data:
lof = LocalOutlierFactor(n_neighbors=20, novelty=True).fit(X_train_normal)
predictions = lof.predict(X_new)

# One-Class SVM
from sklearn.svm import OneClassSVM
model = OneClassSVM(kernel="rbf", nu=0.05, gamma="scale")
model.fit(X_train_normal)                 # train on normal data only
predictions = model.predict(X_test)       # -1 = anomaly, 1 = normal

# Autoencoder anomaly score
error = mean((x - decoder(encoder(x)))**2)
anomaly if error > threshold  # threshold from normal-data validation percentile

### Revision Notes

- Accuracy is misleading for anomaly detection due to class imbalance — use precision/recall/F1

- Z-Score assumes normality and is sensitive to outliers (masking effect); IQR is more robust

- Isolation Forest: anomalies isolate faster (shorter path length) via random splits, scales well

- LOF: density-based, compares local density to neighbors, handles varying-density clusters, expensive

- One-Class SVM: kernel-based boundary around normal data, needs clean training set, sensitive to nu

- Autoencoders: reconstruction error as anomaly score, good for high-dim nonlinear data

- contamination parameter directly sets the decision threshold in Isolation Forest/LOF — must be estimated carefully

- Production systems layer rule-based checks with ML anomaly scoring, and must handle concept drift

### Further Reading

- Scikit-learn Outlier Detection Guide: https://scikit-learn.org/stable/modules/outlier_detection.html

- Isolation Forest Original Paper (Liu, Ting, Zhou, 2008): "Isolation Forest"

- LOF Original Paper (Breunig et al., 2000): "LOF: Identifying Density-Based Local Outliers"

- Anomaly Detection: A Survey (Chandola, Banerjee, Kumar): Comprehensive academic survey covering all major approaches

### Assignment

Build a Multi-Method Anomaly Detection Evaluator that:

- Accepts a dataset with ground-truth anomaly labels (for evaluation purposes only — the models themselves should not see these labels during fitting)

- Runs Z-Score, IQR (applied per-feature, flagging a row if any feature is out of bounds), Isolation Forest, LOF, and One-Class SVM

- For each method, computes precision, recall, F1-score, and fit/predict time

- Produces a ranked comparison table

- Includes a written recommendation (as printed output) explaining which method performed best and a plausible reason why, given the characteristics of the dataset used

Test it on a synthetic dataset with at least two anomaly "types" (e.g., some anomalies are extreme univariate outliers, others are subtle multivariate combinations), and discuss which methods caught which type.

CHECKPOINT: Current Position: Part 7 → Chapter 49 Complete Next: Part 7 → Chapter 50: Time Series Machine Learning

Type "Continue" to proceed to Chapter 50.

