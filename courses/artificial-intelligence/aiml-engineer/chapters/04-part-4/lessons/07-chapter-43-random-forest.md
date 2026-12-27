---
lesson_id: AIML-ENGINEER-CH04-L07
title: "Random Forest"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 39
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-43-random-forest"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Random Forest

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why single decision trees have high variance and how ensembles fix this

- Derive the mathematical basis of Bootstrap Aggregation (Bagging)

- Understand the two sources of randomness in Random Forest and why both matter

- Explain Out-of-Bag error estimation and why it is a free validation set

- Compute and interpret feature importances from Random Forest

- Understand the difference between Bagging, Random Forest, and Extra Trees

- Build production-quality Random Forest pipelines using Scikit-learn

- Tune Random Forest hyperparameters systematically

- Apply Random Forest to real-world classification and regression problems

- Answer every Random Forest interview question with depth and precision

### Introduction

In the previous chapter we saw that decision trees are highly interpretable but suffer from high variance — small changes in training data produce very different trees. This instability means that a single decision tree is rarely the best model for a prediction task where accuracy is the primary goal.

Random Forest solves this problem with a beautifully simple idea: instead of building one tree, build many trees, each on a slightly different version of the data, and average their predictions. The wisdom-of-crowds principle applies directly — individual trees make different errors, but those errors cancel out when averaged, leaving only the signal.

In 2026, Random Forest remains one of the most used algorithms in production ML. It consistently performs well across a wide range of problems with minimal tuning, handles mixed feature types gracefully, provides reliable feature importance estimates, and scales to large datasets. It is the first ensemble method every ML engineer should master — and the conceptual foundation for understanding gradient boosting, which we cover in the next chapter.

### The Core Problem: Variance in Decision Trees

Before building the solution, let us quantify exactly what problem we are solving.

```py
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.datasets import (load_breast_cancer, load_iris,
                               make_classification, make_regression)
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import (RandomForestClassifier, RandomForestRegressor,
                               BaggingClassifier, ExtraTreesClassifier)
from sklearn.model_selection import (train_test_split, cross_val_score,
                                      GridSearchCV, RandomizedSearchCV)
from sklearn.metrics import (accuracy_score, classification_report,
                              roc_auc_score, mean_squared_error, r2_score)
import warnings
warnings.filterwarnings("ignore")

np.random.seed(42)

# Generate a classification dataset
X, y = make_classification(
    n_samples=1000,
    n_features=20,
    n_informative=10,
    n_redundant=5,
    random_state=42
)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Demonstrate decision tree variance
# Train 20 trees on 20 slightly different subsets of the training data
n_experiments = 20
dt_test_accuracies = []

for i in range(n_experiments):
    # Sample 90% of training data with a different random seed each time
    subset_idx = np.random.choice(len(X_train),
                                   size=int(0.9 * len(X_train)),
                                   replace=False)
    X_subset = X_train[subset_idx]
    y_subset = y_train[subset_idx]

    dt = DecisionTreeClassifier(max_depth=None, random_state=i)
    dt.fit(X_subset, y_subset)
    dt_test_accuracies.append(dt.score(X_test, y_test))

print("Decision Tree Variance Demonstration")
print("=" * 50)
print(f"20 trees trained on 90% overlapping subsets:")
print(f"  Mean test accuracy:  {np.mean(dt_test_accuracies):.4f}")
print(f"  Std  test accuracy:  {np.std(dt_test_accuracies):.4f}")
print(f"  Min  test accuracy:  {np.min(dt_test_accuracies):.4f}")
print(f"  Max  test accuracy:  {np.max(dt_test_accuracies):.4f}")
print(f"  Range:               {np.ptp(dt_test_accuracies):.4f}")
print()
print("A {:.1f}% accuracy range from nearly identical data".format(
    np.ptp(dt_test_accuracies) * 100
))
print("This HIGH VARIANCE is exactly what Random Forest solves.")
```

### Why High Variance Happens

```py
# The root cause: decision trees are extremely sensitive to training data
# because the greedy top-down construction means one different split at
# the root propagates differently throughout the entire tree structure

# Demonstrate that even the ROOT NODE feature changes
root_features = []
for i in range(20):
    subset_idx = np.random.choice(len(X_train),
                                   size=int(0.9 * len(X_train)),
                                   replace=False)
    dt = DecisionTreeClassifier(max_depth=None, random_state=i)
    dt.fit(X_train[subset_idx], y_train[subset_idx])
    root_features.append(dt.tree_.feature[0])

from collections import Counter
root_counts = Counter(root_features)
print("Root node feature distribution across 20 trees:")
for feat_idx, count in sorted(root_counts.items()):
    bar = "█" * count
    print(f"  Feature {feat_idx:2d}: {count:2d} times  {bar}")
print()
print("Different trees ask completely different first questions.")
print("Random Forest averages across this diversity — errors cancel out.")
```

### Bootstrap Aggregation (Bagging)

Bagging is the ensemble technique that underlies Random Forest. It uses bootstrap sampling to create diversity among trees.

### What is Bootstrap Sampling?

Bootstrap sampling draws n samples from the training set with replacement. This means:

- Some training samples appear multiple times in a bootstrap sample

- Some training samples do not appear at all (approximately 36.8% are left out)

- Each bootstrap sample is different from every other

```py
def bootstrap_sample(X, y, random_state=None):
    """
    Creates a bootstrap sample of the training data.
    Draws n samples with replacement from n original samples.

    Key property: on average, each bootstrap sample contains
    approximately 63.2% unique samples from the original dataset.
    The remaining 36.8% are duplicates (sampled more than once).
    """
    rng = np.random.RandomState(random_state)
    n   = len(X)

    # Sample n indices WITH replacement
    indices = rng.choice(n, size=n, replace=True)

    # Out-of-bag indices: samples NOT selected
    oob_indices = np.array(list(set(range(n)) - set(indices)))

    return X[indices], y[indices], oob_indices


# Verify the 63.2% uniqueness property
n_unique_per_sample = []
n = 1000
for trial in range(1000):
    indices  = np.random.choice(n, size=n, replace=True)
    n_unique = len(set(indices))
    n_unique_per_sample.append(n_unique / n)

expected = 1 - (1 - 1/n)**n   # Mathematical limit: 1 - 1/e ≈ 0.6321
empirical = np.mean(n_unique_per_sample)

print("Bootstrap Sampling Properties")
print("=" * 45)
print(f"  Mathematical limit (1 - 1/e): {expected:.4f}")
print(f"  Empirical mean:               {empirical:.4f}")
print(f"  Out-of-Bag fraction:          {1 - empirical:.4f} (~36.8%)")
print()
print("Each bootstrap sample is roughly 63.2% unique data.")
print("The 36.8% left out becomes the Out-of-Bag validation set.")
```

### Why Averaging Reduces Variance

The mathematical guarantee behind bagging:

```py
# If individual trees have variance σ² and are uncorrelated:
# Variance of average of n trees = σ²/n
# → Variance SHRINKS as we add more trees

# If trees are correlated with correlation ρ:
# Variance of average = ρσ² + (1-ρ)σ²/n
# → The ρσ² term is irreducible — correlation between trees limits improvement

# This is the FUNDAMENTAL reason Random Forest adds feature randomness:
# reducing ρ (correlation between trees) reduces this irreducible term

# Demonstration
def expected_ensemble_variance(n_trees, sigma_sq=0.04, rho=0.7):
    """
    Expected variance of ensemble prediction for correlated trees.
    sigma_sq: variance of a single tree
    rho:      correlation between any two trees
    n_trees:  number of trees in the ensemble
    """
    return rho * sigma_sq + (1 - rho) * sigma_sq / n_trees

print("Ensemble Variance vs Number of Trees")
print("(single tree variance σ²=0.04, tree correlation ρ=0.7)")
print()
print(f"{'n_trees':>10} {'Variance':>12} {'Std Dev':>10} {'Relative':>10}")
print("-" * 46)

for n in [1, 2, 5, 10, 25, 50, 100, 200, 500]:
    var = expected_ensemble_variance(n)
    std = np.sqrt(var)
    rel = var / 0.04   # Relative to single tree
    print(f"{n:>10} {var:>12.6f} {std:>10.4f} {rel:>10.2%}")

print()
print("Key insight: variance decreases fast at first,")
print("then the ρσ² irreducible floor limits further improvement.")
print("More trees always help, but returns diminish after ~100-200.")
```

### The Two Sources of Randomness in Random Forest

Random Forest adds a second layer of randomness beyond bootstrap sampling — random feature selection at each split.

```py
# Source 1: Bootstrap sampling (different data for each tree)
# Source 2: Random feature subset at each split

# At each node, instead of considering ALL features:
# → Select sqrt(n_features) features at random
# → Find the best split ONLY among this subset
# → This decorrelates the trees

# Why does this help?
# Without feature randomness: all trees tend to split on the same
# strongest features at each node → high correlation between trees
# With feature randomness: different trees specialize on different
# feature subsets → lower correlation → better ensemble variance reduction

print("Feature Randomness Effect on Tree Correlation")
print("=" * 55)

n_trees = 20
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)

# Measure correlation between tree predictions
for max_features in ['sqrt', 'log2', 1.0]:
    trees = []
    for i in range(n_trees):
        # Bootstrap sample
        idx = np.random.choice(len(X_tr), size=len(X_tr), replace=True)
        dt  = DecisionTreeClassifier(
            max_features=max_features,
            random_state=i
        )
        dt.fit(X_tr[idx], y_tr[idx])
        trees.append(dt)

    # Get predictions from each tree
    all_preds = np.column_stack([t.predict(X_te) for t in trees])

    # Compute pairwise correlations
    corr_matrix = np.corrcoef(all_preds.T)
    # Extract upper triangle (excluding diagonal)
    upper_tri    = corr_matrix[np.triu_indices(n_trees, k=1)]
    avg_corr     = upper_tri.mean()

    # Ensemble accuracy
    majority_vote = (all_preds.mean(axis=1) >= 0.5).astype(int)
    ens_acc       = accuracy_score(y_te, majority_vote)

    label = str(max_features)
    print(f"  max_features={label:<8}: avg_tree_corr={avg_corr:.4f}, "
          f"ensemble_acc={ens_acc:.4f}")

print()
print("Lower correlation between trees → better ensemble performance.")
print("sqrt(n_features) is the sweet spot for classification.")
```

### Random Forest Algorithm: Step by Step

```py
class RandomForestScratch:
    """
    Random Forest Classifier implemented from scratch.

    Algorithm:
    1. For each of n_estimators trees:
       a. Draw a bootstrap sample of the training data
       b. Build a decision tree on this sample, but at each node
          only consider max_features randomly selected features
    2. To predict: each tree votes, majority wins (classification)
                   or trees average their predictions (regression)

    The two randomness sources:
    - Bootstrap sampling: different data for each tree
    - Feature subsampling: different features considered at each split
    """

    def __init__(self, n_estimators=100, max_depth=None,
                 max_features="sqrt", min_samples_split=2,
                 min_samples_leaf=1, random_state=None):
        self.n_estimators     = n_estimators
        self.max_depth        = max_depth
        self.max_features     = max_features
        self.min_samples_split = min_samples_split
        self.min_samples_leaf = min_samples_leaf
        self.random_state     = random_state
        self.trees_           = []
        self.oob_predictions_ = None
        self.oob_score_       = None
        self.feature_importances_ = None

    def _get_max_features(self, n_features):
        if self.max_features == "sqrt":
            return max(1, int(np.sqrt(n_features)))
        elif self.max_features == "log2":
            return max(1, int(np.log2(n_features)))
        elif isinstance(self.max_features, float):
            return max(1, int(self.max_features * n_features))
        elif isinstance(self.max_features, int):
            return self.max_features
        else:
            return n_features

    def fit(self, X, y):
        np.random.seed(self.random_state)
        n_samples, n_features = X.shape
        self.classes_         = np.unique(y)
        n_classes             = len(self.classes_)
        max_features          = self._get_max_features(n_features)

        self.trees_           = []
        self.feature_importances_ = np.zeros(n_features)

        # For OOB scoring
        oob_predictions = np.zeros((n_samples, n_classes))
        oob_counts      = np.zeros(n_samples)

        for i in range(self.n_estimators):

            # ── Step 1: Bootstrap Sample ───────────────────────
            boot_indices = np.random.choice(
                n_samples, size=n_samples, replace=True
            )
            oob_indices  = np.array(
                list(set(range(n_samples)) - set(boot_indices))
            )

            X_boot = X[boot_indices]
            y_boot = y[boot_indices]

            # ── Step 2: Build Tree with Feature Randomness ─────
            tree = DecisionTreeClassifier(
                max_depth         = self.max_depth,
                max_features      = max_features,
                min_samples_split = self.min_samples_split,
                min_samples_leaf  = self.min_samples_leaf,
                random_state      = i
            )
            tree.fit(X_boot, y_boot)
            self.trees_.append(tree)

            # ── Step 3: OOB Predictions ────────────────────────
            if len(oob_indices) > 0:
                oob_proba = tree.predict_proba(X[oob_indices])
                oob_predictions[oob_indices] += oob_proba
                oob_counts[oob_indices]      += 1

            # ── Step 4: Accumulate Feature Importances ─────────
            self.feature_importances_ += tree.feature_importances_

        # ── OOB Score ──────────────────────────────────────────
        valid_oob = oob_counts > 0
        if valid_oob.any():
            oob_preds_final = np.argmax(oob_predictions[valid_oob], axis=1)
            oob_preds_mapped = self.classes_[oob_preds_final]
            self.oob_score_  = accuracy_score(
                y[valid_oob], oob_preds_mapped
            )

        # ── Normalize Feature Importances ──────────────────────
        self.feature_importances_ /= self.n_estimators
        total = self.feature_importances_.sum()
        if total > 0:
            self.feature_importances_ /= total

        return self

    def predict_proba(self, X):
        """Average predicted probabilities across all trees"""
        all_probas = np.array([tree.predict_proba(X)
                               for tree in self.trees_])
        return all_probas.mean(axis=0)

    def predict(self, X):
        """Majority vote prediction"""
        proba   = self.predict_proba(X)
        indices = np.argmax(proba, axis=1)
        return self.classes_[indices]

    def score(self, X, y):
        return accuracy_score(y, self.predict(X))


# Train and compare
print("Random Forest from Scratch vs Decision Tree")
print("=" * 55)

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)

# Single decision tree
dt_single = DecisionTreeClassifier(random_state=42)
dt_single.fit(X_tr, y_tr)

# Random Forest from scratch
rf_scratch = RandomForestScratch(
    n_estimators=100,
    max_depth=None,
    max_features="sqrt",
    random_state=42
)
rf_scratch.fit(X_tr, y_tr)

print(f"Single Decision Tree:")
print(f"  Train Accuracy: {dt_single.score(X_tr, y_tr):.4f}")
print(f"  Test  Accuracy: {dt_single.score(X_te, y_te):.4f}")
print()
print(f"Random Forest (100 trees, from scratch):")
print(f"  Train Accuracy: {rf_scratch.score(X_tr, y_tr):.4f}")
print(f"  Test  Accuracy: {rf_scratch.score(X_te, y_te):.4f}")
print(f"  OOB  Accuracy: {rf_scratch.oob_score_:.4f}")
```

### Out-of-Bag Error Estimation

The Out-of-Bag (OOB) score is one of the most elegant properties of Random Forest. Because each tree is trained on a bootstrap sample that leaves out ~36.8% of the data, those left-out samples can be used as a validation set for that specific tree — for free, without any additional train/test split.

```py
# How OOB error works:
#
# For each training sample i:
# - Identify all trees that did NOT include sample i in their bootstrap
# - Get predictions from only those trees
# - Aggregate predictions (average / majority vote)
# - Compare to true label
#
# The OOB error is the aggregate error across all training samples
# This is an approximately unbiased estimate of generalization error

# Demonstrate OOB vs CV accuracy
from sklearn.ensemble import RandomForestClassifier

cancer = load_breast_cancer()
X_c, y_c = cancer.data, cancer.target

X_tr_c, X_te_c, y_tr_c, y_te_c = train_test_split(
    X_c, y_c, test_size=0.2, stratify=y_c, random_state=42
)

rf = RandomForestClassifier(
    n_estimators=200,
    max_depth=None,
    max_features="sqrt",
    oob_score=True,        # Enable OOB scoring
    random_state=42,
    n_jobs=-1
)
rf.fit(X_tr_c, y_tr_c)

cv_scores = cross_val_score(rf, X_c, y_c, cv=5, scoring="accuracy")

print("OOB Error vs Cross-Validation")
print("=" * 45)
print(f"  OOB Accuracy (from training):   {rf.oob_score_:.4f}")
print(f"  5-Fold CV Accuracy:             {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")
print(f"  Held-out Test Accuracy:         {rf.score(X_te_c, y_te_c):.4f}")
print()
print("OOB accuracy closely matches CV — without extra computation!")
print("This makes Random Forest self-validating during training.")
print()
print("When to use OOB vs CV:")
print("  OOB:  Faster, free, good for hyperparameter exploration")
print("  CV:   More reliable for final model evaluation")

# OOB score stabilizes as n_estimators increases
print("\nOOB Score vs Number of Trees:")
print(f"{'n_trees':>10} {'OOB Score':>12} {'Test Score':>12}")
print("-" * 36)

for n in [10, 25, 50, 100, 200, 500]:
    rf_n = RandomForestClassifier(
        n_estimators=n,
        oob_score=True,
        random_state=42,
        n_jobs=-1
    )
    rf_n.fit(X_tr_c, y_tr_c)
    print(f"{n:>10} {rf_n.oob_score_:>12.4f} "
          f"{rf_n.score(X_te_c, y_te_c):>12.4f}")

print()
print("OOB score stabilizes around 100-200 trees — more trees don't hurt")
print("but provide diminishing returns in both accuracy and variance.")
```

### Feature Importance

Random Forest provides one of the most reliable feature importance measures in machine learning. It aggregates the impurity reduction contributed by each feature across all splits in all trees.

```py
# Feature Importance in Random Forest
#
# For each feature f:
#   Importance(f) = Σ over all trees Σ over all nodes using f
#                   [impurity_reduction(node) × fraction_of_samples(node)]
#
# Normalized so all importances sum to 1
# Higher value = feature contributes more to reducing impurity

rf_cancer = RandomForestClassifier(
    n_estimators=200,
    max_depth=None,
    oob_score=True,
    random_state=42,
    n_jobs=-1
)
rf_cancer.fit(X_tr_c, y_tr_c)

importances  = rf_cancer.feature_importances_
std_devs     = np.std(
    [tree.feature_importances_ for tree in rf_cancer.estimators_],
    axis=0
)
sorted_idx   = np.argsort(importances)[::-1]

print("Random Forest Feature Importances — Breast Cancer Dataset")
print("=" * 65)
print(f"{'Rank':<6} {'Feature':<35} {'Importance':>12} {'Std Dev':>10}")
print("-" * 65)

for rank, idx in enumerate(sorted_idx[:15], 1):
    name = cancer.feature_names[idx]
    imp  = importances[idx]
    std  = std_devs[idx]
    bar  = "█" * int(imp * 60)
    print(f"{rank:<6} {name:<35} {imp:>12.4f} ±{std:>9.4f}")
    print(f"       {bar}")

print(f"\nSum of all importances: {importances.sum():.6f} (always = 1.0)")
```

### Permutation Importance — More Reliable Alternative

```py
# Gini importance has a known bias: it favors features with more
# unique values (continuous or high-cardinality features)
# Permutation importance is unbiased but more expensive to compute

from sklearn.inspection import permutation_importance

perm_imp = permutation_importance(
    rf_cancer, X_te_c, y_te_c,
    n_repeats=20,
    random_state=42,
    n_jobs=-1
)

print("\nPermutation Importance (more reliable, unbiased):")
print("=" * 65)
sorted_perm_idx = np.argsort(perm_imp.importances_mean)[::-1]

print(f"{'Rank':<6} {'Feature':<35} {'Importance':>12} {'Std Dev':>10}")
print("-" * 65)

for rank, idx in enumerate(sorted_perm_idx[:10], 1):
    name = cancer.feature_names[idx]
    mean = perm_imp.importances_mean[idx]
    std  = perm_imp.importances_std[idx]
    bar  = "█" * max(0, int(mean * 40))
    print(f"{rank:<6} {name:<35} {mean:>12.4f} ±{std:>9.4f}")

print()
print("Gini importance: fast, computed during training, slight bias")
print("Permutation importance: slower, computed post-training, unbiased")
print("Use permutation importance for final feature selection decisions")
```

### Hyperparameter Tuning

Random Forest has several hyperparameters. Here is a systematic approach to tuning them.

```py
# ─────────────────────────────────────────────────────────────
# Random Forest Hyperparameters — Effect and Recommended Range
# ─────────────────────────────────────────────────────────────
print("Random Forest Hyperparameter Guide")
print("=" * 65)

hyperparams = {
    "n_estimators": {
        "effect": "Number of trees — more is always better but diminishing returns",
        "default": 100,
        "range": "100-1000 (start with 100, increase if time allows)",
        "priority": "Low — more trees never hurt, tune last"
    },
    "max_depth": {
        "effect": "Max tree depth — controls bias-variance per tree",
        "default": "None (fully grown)",
        "range": "5-30 or None",
        "priority": "Medium — usually fully grown is fine for RF"
    },
    "max_features": {
        "effect": "Features considered per split — controls tree correlation",
        "default": "sqrt",
        "range": "sqrt, log2, 0.3-0.8 fraction",
        "priority": "High — most important for reducing tree correlation"
    },
    "min_samples_split": {
        "effect": "Min samples to split a node — regularization",
        "default": 2,
        "range": "2-20",
        "priority": "Medium"
    },
    "min_samples_leaf": {
        "effect": "Min samples per leaf — stronger regularization",
        "default": 1,
        "range": "1-10",
        "priority": "Medium"
    },
    "max_samples": {
        "effect": "Bootstrap sample size — controls diversity",
        "default": "n_samples (100%)",
        "range": "0.5-1.0 fraction",
        "priority": "Low — default usually fine"
    },
    "class_weight": {
        "effect": "Handle class imbalance",
        "default": "None",
        "range": "None, balanced, balanced_subsample",
        "priority": "High when dataset is imbalanced"
    },
}

for param, info in hyperparams.items():
    print(f"\n  {param}")
    print(f"    Effect:   {info['effect']}")
    print(f"    Default:  {info['default']}")
    print(f"    Range:    {info['range']}")
    print(f"    Priority: {info['priority']}")


# ─────────────────────────────────────────────────────────────
# Systematic Tuning with RandomizedSearchCV
# ─────────────────────────────────────────────────────────────
from scipy.stats import randint

param_distributions = {
    "n_estimators":      randint(50, 500),
    "max_depth":         [None, 5, 10, 15, 20, 30],
    "max_features":      ["sqrt", "log2", 0.3, 0.5, 0.7],
    "min_samples_split": randint(2, 20),
    "min_samples_leaf":  randint(1, 10),
    "max_samples":       [0.6, 0.7, 0.8, 0.9, None],
}

random_search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42, n_jobs=-1, oob_score=True),
    param_distributions=param_distributions,
    n_iter=50,
    cv=5,
    scoring="roc_auc",
    random_state=42,
    n_jobs=-1,
    verbose=0
)

random_search.fit(X_tr_c, y_tr_c)

print("\nRandomized Search Best Parameters:")
for param, value in random_search.best_params_.items():
    print(f"  {param:<25}: {value}")

print(f"\nBest CV AUC:    {random_search.best_score_:.4f}")
print(f"Test Accuracy:  {random_search.score(X_te_c, y_te_c):.4f}")
print(f"Test AUC-ROC:   {roc_auc_score(y_te_c, random_search.predict_proba(X_te_c)[:, 1]):.4f}")
```

### Effect of n_estimators — The Learning Curve

```py
print("\nEffect of n_estimators on performance and training time:")
print(f"{'n_trees':>10} {'OOB Acc':>10} {'Test Acc':>10} {'Train Time':>12}")
print("-" * 46)

import time

for n in [10, 25, 50, 100, 200, 500, 1000]:
    start = time.time()
    rf_n  = RandomForestClassifier(
        n_estimators=n,
        oob_score=True,
        random_state=42,
        n_jobs=-1
    )
    rf_n.fit(X_tr_c, y_tr_c)
    elapsed = time.time() - start

    oob   = rf_n.oob_score_
    test  = rf_n.score(X_te_c, y_te_c)
    print(f"{n:>10} {oob:>10.4f} {test:>10.4f} {elapsed:>10.3f}s")

print()
print("Observation: accuracy stabilizes but training time is linear in n_trees.")
print("Choose n_estimators where accuracy plateaus — usually 100-300.")
```

### Random Forest vs Bagging vs Extra Trees

```py
# ─────────────────────────────────────────────────────────────
# Comparison of Ensemble Methods
# ─────────────────────────────────────────────────────────────

print("Ensemble Method Comparison")
print("=" * 65)

# Bagging: only bootstrap sampling, no feature randomness
bagging = BaggingClassifier(
    estimator=DecisionTreeClassifier(),
    n_estimators=100,
    max_samples=1.0,
    max_features=1.0,    # Use ALL features — no feature randomness
    bootstrap=True,
    random_state=42,
    n_jobs=-1
)

# Random Forest: bootstrap + feature randomness (sqrt features per split)
rf = RandomForestClassifier(
    n_estimators=100,
    max_features="sqrt",
    random_state=42,
    n_jobs=-1
)

# Extra Trees (Extremely Randomized Trees):
# No bootstrap (uses full dataset), but FULLY random thresholds
# Even faster than RF, sometimes better for very noisy data
extra = ExtraTreesClassifier(
    n_estimators=100,
    max_features="sqrt",
    random_state=42,
    n_jobs=-1
)

methods = [
    ("Bagging (no feature rand.)", bagging),
    ("Random Forest",              rf),
    ("Extra Trees",                extra),
]

print(f"\n{'Method':<30} {'Train Acc':>10} {'Test Acc':>10} {'AUC-ROC':>10}")
print("-" * 64)

for name, model in methods:
    model.fit(X_tr_c, y_tr_c)
    train_acc = model.score(X_tr_c, y_tr_c)
    test_acc  = model.score(X_te_c, y_te_c)
    auc       = roc_auc_score(
        y_te_c,
        model.predict_proba(X_te_c)[:, 1]
    )
    print(f"{name:<30} {train_acc:>10.4f} {test_acc:>10.4f} {auc:>10.4f}")

print()
print("""
Method comparison:
  Bagging:      Bootstrap only. All features at each split.
                High tree correlation → less variance reduction.

  Random Forest: Bootstrap + sqrt(p) features per split.
                Lower tree correlation → better variance reduction.
                Best general-purpose ensemble.

  Extra Trees:  No bootstrap (uses all data). Random thresholds.
                Fastest to train. More bias per tree but very low variance.
                Can outperform RF on noisy datasets.
""")
```

### Random Forest for Regression

```py
# Random Forest Regression: same algorithm but trees predict means
# Ensemble prediction = average of all tree predictions

print("Random Forest Regression")
print("=" * 50)

# Generate non-linear regression dataset
X_reg, y_reg = make_regression(
    n_samples=1000,
    n_features=20,
    n_informative=10,
    noise=20,
    random_state=42
)

X_tr_r, X_te_r, y_tr_r, y_te_r = train_test_split(
    X_reg, y_reg, test_size=0.2, random_state=42
)

# Compare single tree vs RF regression
from sklearn.tree import DecisionTreeRegressor

dt_reg = DecisionTreeRegressor(random_state=42)
dt_reg.fit(X_tr_r, y_tr_r)

rf_reg = RandomForestRegressor(
    n_estimators=200,
    max_features=0.33,   # Roughly 1/3 of features for regression
    oob_score=True,
    random_state=42,
    n_jobs=-1
)
rf_reg.fit(X_tr_r, y_tr_r)

print(f"{'Model':<25} {'Train R²':>10} {'Test R²':>10} {'Test RMSE':>12}")
print("-" * 60)

for name, model in [("Decision Tree", dt_reg), ("Random Forest", rf_reg)]:
    train_r2  = r2_score(y_tr_r, model.predict(X_tr_r))
    test_r2   = r2_score(y_te_r, model.predict(X_te_r))
    test_rmse = np.sqrt(mean_squared_error(y_te_r, model.predict(X_te_r)))
    print(f"{name:<25} {train_r2:>10.4f} {test_r2:>10.4f} {test_rmse:>12.4f}")

print(f"\nRF OOB R²: {rf_reg.oob_score_:.4f}")

# Prediction intervals for regression forests
def prediction_interval(rf_regressor, X, percentile=95):
    """
    Computes prediction intervals using individual tree predictions.
    Random Forest gives an empirical distribution over predictions.
    """
    # Get predictions from all individual trees
    tree_preds = np.array([tree.predict(X) for tree in rf_regressor.estimators_])
    # tree_preds shape: (n_trees, n_samples)

    mean_pred  = tree_preds.mean(axis=0)
    lower      = np.percentile(tree_preds, (100 - percentile) / 2, axis=0)
    upper      = np.percentile(tree_preds, 100 - (100 - percentile) / 2, axis=0)

    return mean_pred, lower, upper


mean_pred, lower_95, upper_95 = prediction_interval(rf_reg, X_te_r[:5])
coverage = np.mean((y_te_r[:5] >= lower_95) & (y_te_r[:5] <= upper_95))

print("\nPrediction Intervals (95%) for first 5 test samples:")
print(f"{'True y':>10} {'Predicted':>12} {'Lower 95%':>12} {'Upper 95%':>12} {'In Interval?':>14}")
print("-" * 64)
for y_true, y_hat, lo, hi in zip(y_te_r[:5], mean_pred, lower_95, upper_95):
    in_interval = "✓" if lo <= y_true <= hi else "✗"
    print(f"{y_true:>10.2f} {y_hat:>12.2f} {lo:>12.2f} {hi:>12.2f} {in_interval:>14}")
```

### Scikit-learn Implementation: Complete Production Pipeline

```py
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder

# Complete production pipeline with preprocessing
# Random Forest does NOT require feature scaling, but
# pipelines standardize the workflow and handle mixed types

# Load a richer dataset
cancer = load_breast_cancer()
X_c, y_c = cancer.data, cancer.target
feature_names = cancer.feature_names.tolist()

X_tr, X_te, y_tr, y_te = train_test_split(
    X_c, y_c, test_size=0.2, stratify=y_c, random_state=42
)

# Build pipeline
# Note: StandardScaler not needed for RF but good practice for pipelines
# that might swap in other models
rf_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),  # Handle missing values
    ("model",   RandomForestClassifier(
        n_estimators=200,
        max_depth=None,
        max_features="sqrt",
        min_samples_leaf=2,
        class_weight="balanced",
        oob_score=True,
        random_state=42,
        n_jobs=-1
    ))
])

rf_pipeline.fit(X_tr, y_tr)

print("Random Forest Production Pipeline — Breast Cancer")
print("=" * 55)
print(f"  OOB Score:      {rf_pipeline.named_steps['model'].oob_score_:.4f}")
print(f"  Train Accuracy: {rf_pipeline.score(X_tr, y_tr):.4f}")
print(f"  Test Accuracy:  {rf_pipeline.score(X_te, y_te):.4f}")
print(f"  AUC-ROC:        {roc_auc_score(y_te, rf_pipeline.predict_proba(X_te)[:, 1]):.4f}")

print(f"\n{classification_report(y_te, rf_pipeline.predict(X_te), target_names=cancer.target_names)}")

# Feature selection using RF importances
model   = rf_pipeline.named_steps["model"]
imp     = model.feature_importances_
top_10  = np.argsort(imp)[-10:][::-1]

print("Top 10 Predictive Features:")
print(f"{'Rank':<6} {'Feature':<38} {'Importance':>12}")
print("-" * 58)
for rank, idx in enumerate(top_10, 1):
    print(f"{rank:<6} {feature_names[idx]:<38} {imp[idx]:>12.4f}")
```

### When to Use Random Forest

```py
print("""
WHEN TO USE RANDOM FOREST
=========================

✓ USE Random Forest when:
  - You want a strong baseline quickly (minimal tuning needed)
  - Interpretability needed at feature level (importances)
  - Mixed numerical and categorical features (after encoding)
  - Dataset size: 1K to ~1M samples (scales well)
  - Dealing with missing data (impute first, RF handles well)
  - Class imbalance (class_weight='balanced')
  - You need confidence estimates (predict_proba)
  - Non-linear relationships and feature interactions
  - OOB scoring useful (self-validating during training)

✗ PREFER Other Models when:
  - Need absolute best accuracy → XGBoost/LightGBM usually better
  - Data is very sparse (text TF-IDF) → Logistic Regression faster
  - Online/incremental learning needed → SGD-based models
  - Extremely high dimensional (>100K features) → Linear models
  - Inference speed critical (single prediction in <1ms) → consider
    tree pruning or simpler models
  - Full interpretability required (every decision) → Single tree

RF vs XGBoost rule of thumb:
  → Start with Random Forest: fast to train, rarely overfits badly
  → Switch to XGBoost/LightGBM: when you need the last 1-2% of accuracy
    and have time for careful hyperparameter tuning
""")
```

### Common Mistakes

### Not Using OOB Score During Development

```py
# WRONG: training RF without OOB, then wasting time on separate CV
rf_no_oob = RandomForestClassifier(n_estimators=100, random_state=42)
rf_no_oob.fit(X_tr, y_tr)
# Now running 5-fold CV separately — expensive and unnecessary for exploration

# CORRECT: enable OOB during training — free validation
rf_with_oob = RandomForestClassifier(
    n_estimators=100,
    oob_score=True,    # ← This costs almost nothing extra
    random_state=42
)
rf_with_oob.fit(X_tr, y_tr)
print(f"OOB accuracy during development: {rf_with_oob.oob_score_:.4f}")
print("Use OOB for hyperparameter exploration, CV for final evaluation")
```

### Setting max_features Too High

```py
# WRONG: using all features eliminates the decorrelation benefit
rf_all_features = RandomForestClassifier(
    n_estimators=100,
    max_features=1.0,   # Use all features — this is just Bagging
    random_state=42
)

# CORRECT: use sqrt(n_features) for classification, n_features/3 for regression
rf_sqrt = RandomForestClassifier(
    n_estimators=100,
    max_features="sqrt",  # Default and usually optimal for classification
    random_state=42
)

rf_all_features.fit(X_tr_c, y_tr_c)
rf_sqrt.fit(X_tr_c, y_tr_c)

print(f"\nmax_features=1.0 (Bagging): {rf_all_features.score(X_te_c, y_te_c):.4f}")
print(f"max_features=sqrt (RF):    {rf_sqrt.score(X_te_c, y_te_c):.4f}")
print("Feature randomness matters — do not use max_features=1.0")
```

### Treating Feature Importances as Definitive

# Gini importances have a known bias toward high-cardinality features
# Always cross-check with permutation importances

print("""
Feature Importance Caution:
  Gini importance can OVERESTIMATE importance of:
  - Continuous features (many possible split thresholds)
  - High-cardinality categoricals
  
  Permutation importance is more reliable but:
  - Requires held-out test set
  - Slow for many features (n_repeats × n_features evaluations)
  - Can underestimate correlated features (permuting one leaves others intact)
  
  Best practice:
  1. Use Gini importance for quick exploration
  2. Use permutation importance for final feature selection
  3. Always validate with domain expertise
""")

### Interview Questions

### Beginner Level

What is the difference between Bagging and Random Forest?

Bagging (Bootstrap Aggregating) trains multiple models on bootstrap samples of the training data and averages their predictions. Random Forest is a specific implementation of Bagging for decision trees that adds a second source of randomness: at each split, only a random subset of features (typically sqrt of total features) is considered. This feature randomness decorrelates the trees more than bootstrap sampling alone, reducing the ensemble variance further. Standard Bagging of decision trees would still produce highly correlated trees if the same dominant features drive splits in every tree.

Why does averaging predictions from multiple trees reduce variance?

If each tree has variance σ² and the trees are uncorrelated, the variance of their average is σ²/n — it decreases linearly with the number of trees. Even with correlation ρ between trees, the variance is ρσ² + (1-ρ)σ²/n. As n grows, the second term vanishes, leaving the floor ρσ². This is why (1) more trees always help and (2) reducing tree correlation through feature randomness improves the ensemble — it shrinks the ρσ² floor.

What is Out-of-Bag error and how is it computed?

Each tree in a Random Forest is trained on a bootstrap sample that excludes approximately 36.8% of training samples. For each training sample, the OOB prediction is the aggregated prediction from only the trees that did not include that sample in their bootstrap. Comparing OOB predictions to true labels gives the OOB error — an approximately unbiased estimate of the generalization error, computed at no additional cost during training. It is closely equivalent to leave-one-out cross-validation in accuracy but much cheaper to compute.

### Intermediate Level

How does Random Forest compute feature importances and what are their limitations?

Random Forest feature importance (Gini importance or Mean Decrease in Impurity) accumulates the total impurity reduction from all splits that use a given feature, weighted by the fraction of samples reaching each split, averaged across all trees. Limitations: (1) it is biased toward high-cardinality features — features with more unique values offer more split thresholds and appear more important even if equally predictive; (2) for correlated features, importance is split arbitrarily between them — if two features are equally predictive and correlated, each gets half the importance; (3) it is computed on training data and can reflect training set patterns rather than generalization ability. Permutation importance on a held-out set avoids these biases.

What happens to Random Forest accuracy as you increase the number of trees?

Accuracy improves rapidly at first and then plateaus. This is because each additional tree adds a vote that partially cancels the errors of other trees, but as n grows, the marginal contribution of each new tree to error cancellation shrinks. The generalization error converges to a limit that depends on the strength of individual trees and their correlation. Importantly, Random Forest does NOT overfit as you add more trees — the training accuracy may increase slightly but generalization error decreases monotonically. This makes n_estimators a safe hyperparameter to set high.

How does Random Forest handle class imbalance?

Several approaches: (1) class_weight='balanced' — upweights minority class samples during training by a factor of n_total/(n_classes × n_minority), affecting the impurity calculation at each node; (2) class_weight='balanced_subsample' — recomputes class weights for each bootstrap sample rather than the full dataset, which is more appropriate when classes are imbalanced; (3) oversampling minority class before training (SMOTE); (4) undersampling majority class; (5) adjusting the classification threshold on predict_proba output. For very severe imbalance (1:100 or worse), SMOTE combined with class_weight='balanced_subsample' typically works best.

### Advanced Level

Derive mathematically why the generalization error of a Random Forest has an upper bound

Breiman's theorem shows that the generalization error of a Random Forest is bounded by:

PE* ≤ ρ̄(1 - s²) / s²

where s is the average strength (accuracy above random guessing) of individual trees and ρ̄ is the mean correlation between trees. This bound tells us: (1) stronger individual trees (higher s) give better ensembles — do not over-prune individual trees in a forest; (2) lower correlation between trees (smaller ρ̄) gives better ensembles — this is why feature randomness helps; (3) there is a fundamental trade-off between strength and correlation, since reducing max_features reduces correlation but also reduces individual tree strength. The optimal max_features balances these two effects.

What is the connection between Random Forest and Bayesian model averaging?

Random Forest can be interpreted as an approximation to Bayesian model averaging (BMA). In BMA, we average predictions from all possible models weighted by their posterior probability. Random Forest approximates this by sampling from the space of decision trees through bootstrap and feature randomness, then averaging predictions. The OOB estimate approximates the Bayesian evidence. However, Random Forest is not a true Bayesian procedure because the sampling distribution is not the posterior and trees are not weighted by quality — all trees receive equal weight regardless of their OOB accuracy. Weighted ensembles (stacking, blending) closer approximate BMA by learning optimal weights.

### Practical Exercises

Exercise 1: Implement a Random Forest from scratch using only NumPy and your decision tree implementation from Chapter 43. Verify that your OOB score matches Scikit-learn's within 1% on the Iris dataset.

Exercise 2: Train Random Forests with max_features values of [1, 2, 4, 8, 16, sqrt, log2, all] on the Breast Cancer dataset. For each value, compute tree-to-tree correlation (using pairwise prediction correlation on test set) and test AUC. Plot correlation vs AUC to visualize the strength-diversity tradeoff.

Exercise 3: Compare Gini importance and permutation importance on a dataset where you have added two perfectly correlated features (duplicates of existing features). Show how Gini splits importance between the correlated pair while permutation correctly identifies both as less important individually.

Exercise 4: Implement a two-stage feature selection pipeline: (1) use Random Forest to select the top 10 features by permutation importance, (2) retrain a tuned Random Forest on only those features. Compare the final model to the full-feature model in terms of accuracy, AUC, and inference speed.

Exercise 5: Build a prediction interval estimator using the individual tree predictions of a regression Random Forest. For a test set of 100 samples, compute 80%, 90%, and 95% prediction intervals and measure coverage. Do the empirical coverages match the nominal coverages?

### Mini Project: Customer Churn Prediction System

```py
# customer_churn_rf.py
# End-to-end Random Forest pipeline for customer churn prediction
# Demonstrates production-quality Random Forest engineering

import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import (train_test_split, StratifiedKFold,
                                      cross_val_score, RandomizedSearchCV)
from sklearn.metrics import (classification_report, roc_auc_score,
                              average_precision_score, confusion_matrix,
                              precision_recall_curve)
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.inspection import permutation_importance
from scipy.stats import randint
import warnings
warnings.filterwarnings("ignore")


class ChurnPredictor:
    """
    Production Random Forest churn prediction system.

    Design choices:
    - OOB scoring during development for fast hyperparameter exploration
    - class_weight='balanced_subsample' for class imbalance
    - Permutation importance for unbiased feature ranking
    - Calibrated threshold to maximize F1
    - Prediction intervals via tree spread
    """

    FEATURE_NAMES = [
        "account_age_months", "monthly_charges", "total_charges",
        "num_products",       "tech_support_calls", "payment_method",
        "contract_type",      "internet_service",   "has_streaming",
        "has_backup",         "avg_monthly_usage",  "days_since_last_contact",
        "num_complaints",     "satisfaction_score",  "competitor_offers_seen"
    ]

    def __init__(self):
        self.model     = None
        self.threshold = 0.5
        self.is_fitted = False

    def build_pipeline(self, **rf_params):
        return Pipeline([
            ("imputer", SimpleImputer(strategy="median")),
            ("model",   RandomForestClassifier(
                class_weight="balanced_subsample",
                oob_score=True,
                random_state=42,
                n_jobs=-1,
                **rf_params
            ))
        ])

    def tune(self, X, y, n_iter=40):
        """Tune hyperparameters using RandomizedSearchCV"""
        param_dist = {
            "model__n_estimators":     randint(100, 600),
            "model__max_depth":        [None, 10, 15, 20, 25],
            "model__max_features":     ["sqrt", "log2", 0.3, 0.5],
            "model__min_samples_leaf": randint(1, 10),
            "model__min_samples_split": randint(2, 20),
            "model__max_samples":      [0.7, 0.8, 0.9, None],
        }

        rs = RandomizedSearchCV(
            self.build_pipeline(),
            param_dist,
            n_iter=n_iter,
            cv=StratifiedKFold(n_splits=5, shuffle=True, random_state=42),
            scoring="roc_auc",
            random_state=42,
            n_jobs=-1,
            verbose=0
        )
        rs.fit(X, y)

        print(f"Best CV AUC: {rs.best_score_:.4f}")
        print(f"Best params: {rs.best_params_}")
        return rs.best_estimator_, rs.best_params_

    def fit(self, X, y, tune=True):
        """Full training pipeline with optional tuning"""
        if tune:
            self.model, _ = self.tune(X, y)
        else:
            self.model = self.build_pipeline(
                n_estimators=300,
                max_features="sqrt"
            )
            self.model.fit(X, y)

        rf_step = self.model.named_steps["model"]
        print(f"OOB Accuracy: {rf_step.oob_score_:.4f}")
        self.is_fitted = True
        return self

    def find_optimal_threshold(self, X_val, y_val, optimize="f1"):
        """Find classification threshold that maximizes F1 on validation set"""
        y_proba = self.predict_proba(X_val)
        precisions, recalls, thresholds = precision_recall_curve(y_val, y_proba)
        f1_scores = (2 * precisions * recalls /
                     np.maximum(precisions + recalls, 1e-10))

        best_idx   = np.argmax(f1_scores[:-1])
        self.threshold = thresholds[best_idx]

        print(f"\nOptimal threshold: {self.threshold:.4f}")
        print(f"  Precision: {precisions[best_idx]:.4f}")
        print(f"  Recall:    {recalls[best_idx]:.4f}")
        print(f"  F1:        {f1_scores[best_idx]:.4f}")

        return self.threshold

    def predict_proba(self, X):
        return self.model.predict_proba(X)[:, 1]

    def predict(self, X):
        return (self.predict_proba(X) >= self.threshold).astype(int)

    def evaluate(self, X, y, split_name=""):
        y_pred  = self.predict(X)
        y_proba = self.predict_proba(X)

        auc_roc = roc_auc_score(y, y_proba)
        auc_pr  = average_precision_score(y, y_proba)
        cm      = confusion_matrix(y, y_pred)
        tn, fp, fn, tp = cm.ravel()

        print(f"\n{'='*55}")
        print(f"  Evaluation: {split_name}")
        print(f"{'='*55}")
        print(f"  AUC-ROC: {auc_roc:.4f}  |  AUC-PR: {auc_pr:.4f}")
        print(f"  Threshold: {self.threshold:.4f}")
        print(f"\n  Confusion Matrix:")
        print(f"    True Negatives (saved):   {tn}")
        print(f"    False Positives (wasted):  {fp}  ← unnecessary retention offers")
        print(f"    False Negatives (missed):  {fn}  ← churned without intervention")
        print(f"    True Positives (caught):   {tp}")
        print(f"\n{classification_report(y, y_pred, target_names=['Retained', 'Churned'])}")

        return {"auc_roc": auc_roc, "auc_pr": auc_pr,
                "tn": tn, "fp": fp, "fn": fn, "tp": tp}

    def feature_importance_report(self, X_val, y_val):
        """Full feature importance analysis using both methods"""
        rf_step = self.model.named_steps["model"]

        # Gini importances
        gini_imp = rf_step.feature_importances_
        gini_std = np.std(
            [t.feature_importances_ for t in rf_step.estimators_],
            axis=0
        )

        # Permutation importances (more reliable)
        perm = permutation_importance(
            self.model, X_val, y_val,
            n_repeats=15,
            scoring="roc_auc",
            random_state=42
        )

        print(f"\n{'='*65}")
        print(f"  FEATURE IMPORTANCE ANALYSIS")
        print(f"{'='*65}")
        print(f"\n{'Feature':<28} {'Gini Imp':>10} {'Perm Imp':>12} {'Perm Std':>10}")
        print("-" * 65)

        # Sort by permutation importance
        perm_sorted = np.argsort(perm.importances_mean)[::-1]
        for idx in perm_sorted:
            name = self.FEATURE_NAMES[idx]
            g    = gini_imp[idx]
            p    = perm.importances_mean[idx]
            ps   = perm.importances_std[idx]
            bar  = "█" * max(0, int(p * 50))
            print(f"{name:<28} {g:>10.4f} {p:>12.4f} ±{ps:>8.4f}  {bar}")

    def risk_score(self, X):
        """
        Convert raw churn probability to a 0-100 risk score.
        Useful for business dashboards and prioritization.
        """
        proba = self.predict_proba(X)

        risk_scores = (proba * 100).astype(int)
        risk_tiers  = np.where(proba >= 0.75, "Critical",
                      np.where(proba >= 0.50, "High",
                      np.where(proba >= 0.25, "Medium", "Low")))

        return risk_scores, risk_tiers

    def roi_analysis(self, X, y, offer_cost=50, clv_saved=300):
        """
        Calculate expected ROI from deploying the model.

        Arguments:
        offer_cost: cost of retention intervention per customer
        clv_saved:  average CLV saved by retaining a churner
        """
        y_pred  = self.predict(X)
        cm      = confusion_matrix(y, y_pred)
        tn, fp, fn, tp = cm.ravel()

        # Financial impact
        revenue_saved     = tp  * clv_saved        # Prevented churns
        offer_cost_total  = (tp + fp) * offer_cost  # Cost of all offers sent
        missed_revenue    = fn * clv_saved           # Churns we missed

        roi_model         = revenue_saved - offer_cost_total
        roi_contact_all   = (tp+fn) * clv_saved - len(y) * offer_cost
        roi_no_action     = 0

        print(f"\n{'='*55}")
        print(f"  ROI ANALYSIS (per {len(y):,} customers)")
        print(f"{'='*55}")
        print(f"  Offer cost:       ${offer_cost}/customer")
        print(f"  CLV saved:        ${clv_saved}/retained churner")
        print(f"\n  Strategy Comparison:")
        print(f"    Model-guided:   ${roi_model:>10,.0f}  ← recommended")
        print(f"    Contact all:    ${roi_contact_all:>10,.0f}")
        print(f"    No action:      ${roi_no_action:>10,.0f}")
        print(f"\n  Uplift vs no action:  ${roi_model:,.0f}")
        print(f"  Uplift vs contact all: ${roi_model - roi_contact_all:,.0f}")

        return {"model": roi_model, "all": roi_contact_all, "none": 0}


def generate_churn_dataset(n=5000, churn_rate=0.2, seed=42):
    """Generate realistic telecom churn dataset"""
    np.random.seed(seed)

    account_age       = np.random.exponential(24, n).clip(1, 72)
    monthly_charges   = np.random.normal(65, 25, n).clip(20, 150)
    total_charges     = account_age * monthly_charges * np.random.uniform(0.8, 1.2, n)
    num_products      = np.random.randint(1, 5, n).astype(float)
    tech_calls        = np.random.poisson(1.5, n).astype(float)
    payment_method    = np.random.randint(0, 4, n).astype(float)
    contract_type     = np.random.choice([0, 1, 2], n, p=[0.5, 0.3, 0.2]).astype(float)
    internet_service  = np.random.randint(0, 3, n).astype(float)
    has_streaming     = np.random.randint(0, 2, n).astype(float)
    has_backup        = np.random.randint(0, 2, n).astype(float)
    avg_usage         = np.random.normal(50, 20, n).clip(0, 100)
    days_since_contact = np.random.exponential(30, n).clip(0, 365)
    num_complaints    = np.random.poisson(0.5, n).astype(float)
    satisfaction      = np.random.normal(3.5, 1.2, n).clip(1, 5)
    competitor_offers = np.random.poisson(1, n).astype(float)

    # Realistic churn probability
    log_odds = (
        -2.5 +
        -0.02 * account_age +
         0.02 * monthly_charges +
         0.3  * tech_calls +
        -0.8  * contract_type +   # yearly/2-year contracts = less churn
        -0.3  * num_products +
         0.01 * days_since_contact +
         0.4  * num_complaints +
        -0.5  * satisfaction +
         0.3  * competitor_offers
    )
    prob  = 1 / (1 + np.exp(-log_odds))
    y     = (np.random.uniform(0, 1, n) < prob).astype(int)

    X = np.column_stack([
        account_age, monthly_charges, total_charges, num_products,
        tech_calls, payment_method, contract_type, internet_service,
        has_streaming, has_backup, avg_usage, days_since_contact,
        num_complaints, satisfaction, competitor_offers
    ])

    return X, y


def main():
    print("=" * 65)
    print("  CUSTOMER CHURN PREDICTION — RANDOM FOREST SYSTEM")
    print("=" * 65)

    # Generate dataset
    X, y = generate_churn_dataset(n=5000)
    print(f"\nDataset: {len(X):,} customers")
    print(f"Churned: {y.sum():,} ({y.mean():.1%})")

    # Split into train / validation / test
    X_temp, X_test, y_temp, y_test = train_test_split(
        X, y, test_size=0.15, stratify=y, random_state=42
    )
    X_train, X_val, y_train, y_val = train_test_split(
        X_temp, y_temp, test_size=0.15, stratify=y_temp, random_state=42
    )

    print(f"Train: {len(X_train):,}  Val: {len(X_val):,}  Test: {len(X_test):,}")

    # Train
    print("\n--- Hyperparameter Tuning (n_iter=20 for demo) ---")
    predictor = ChurnPredictor()
    predictor.fit(X_train, y_train, tune=True)

    # Optimize threshold on validation set
    predictor.find_optimal_threshold(X_val, y_val)

    # Evaluate
    predictor.evaluate(X_train, y_train, "Train Set")
    predictor.evaluate(X_test,  y_test,  "Test Set")

    # Feature importances
    predictor.feature_importance_report(X_val, y_val)

    # Risk scoring for a batch of customers
    print(f"\n--- Customer Risk Scores (first 10 test customers) ---")
    scores, tiers = predictor.risk_score(X_test[:10])
    proba         = predictor.predict_proba(X_test[:10])

    print(f"{'Customer':>10} {'Risk Score':>12} {'Tier':>10} {'P(churn)':>10}")
    print("-" * 46)
    for i, (score, tier, p) in enumerate(zip(scores, tiers, proba)):
        print(f"{i+1:>10} {score:>12} {tier:>10} {p:>10.4f}")

    # ROI analysis
    predictor.roi_analysis(X_test, y_test, offer_cost=50, clv_saved=300)

    print(f"\n✓ Model deployed successfully.")
    print(f"  Recommend running weekly on active customer base.")
    print(f"  Retrain monthly as new churn patterns emerge.")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Single decision trees suffer from high variance — small changes in training data produce drastically different trees, which is the core problem Random Forest solves

- Bootstrap Aggregating (Bagging) creates n_estimators different training sets by sampling with replacement — each tree sees ~63.2% unique samples, the other ~36.8% become the OOB set

- Random Forest adds a second randomness source — at each split, only sqrt(n_features) randomly chosen features are considered — this decorrelates the trees and reduces ensemble variance beyond what bootstrap alone achieves

- The ensemble variance formula ρσ² + (1-ρ)σ²/n shows two levers: adding trees reduces the second term, reducing tree correlation (feature randomness) reduces the first term (the floor)

- OOB error is a free, approximately unbiased generalization estimate computed during training — use it for hyperparameter exploration, use CV for final model evaluation

- Feature importances (Gini) measure total impurity reduction per feature across all trees — fast but biased toward high-cardinality features; permutation importance is unbiased but slower

- Increasing n_estimators always improves the ensemble and never causes overfitting — but returns diminish after 100-300 trees; tune max_features and min_samples_leaf more carefully

- Extra Trees (ExtraTreesClassifier) eliminates bootstrap and uses random split thresholds — even faster, sometimes better on noisy data, useful when training speed is critical

- Random Forest does not require feature scaling — splits are threshold comparisons, not distance-based — but scaling improves consistency if the pipeline may swap in other models

- Random Forest is typically the best starting point for tabular data: strong baseline with minimal tuning, reliable feature importances, handles missing values (with imputation), class imbalance, and mixed feature types

### Cheat Sheet

# Scikit-learn Random Forest
from sklearn.ensemble import (RandomForestClassifier,
                               RandomForestRegressor,
                               ExtraTreesClassifier)

# Classification
rf = RandomForestClassifier(
    n_estimators=200,          # Number of trees (more=better, diminishing returns)
    max_depth=None,            # Fully grown trees usually best in RF
    max_features="sqrt",       # sqrt(n) for classification, n/3 for regression
    min_samples_split=2,       # Regularization
    min_samples_leaf=1,        # Regularization
    max_samples=None,          # Bootstrap fraction (default=1.0)
    class_weight="balanced",   # Handle imbalance
    oob_score=True,            # Free validation score — always enable
    n_jobs=-1,                 # Use all CPU cores
    random_state=42
)
rf.fit(X_train, y_train)

# Key attributes
rf.oob_score_              # OOB accuracy (set oob_score=True)
rf.feature_importances_    # Gini importances (sum to 1)
rf.estimators_             # List of individual trees

# Permutation importance (unbiased)
from sklearn.inspection import permutation_importance
perm = permutation_importance(rf, X_test, y_test, n_repeats=20)
perm.importances_mean      # Mean importance per feature

# Regression
rf_reg = RandomForestRegressor(
    n_estimators=200,
    max_features=0.33,     # ~n_features/3 for regression
    oob_score=True,
    n_jobs=-1,
    random_state=42
)

# OOB score for model selection
rf.oob_score_              # Approximate accuracy without separate val set

# Prediction intervals (regression)
tree_preds = np.array([t.predict(X) for t in rf_reg.estimators_])
lower = np.percentile(tree_preds, 2.5, axis=0)
upper = np.percentile(tree_preds, 97.5, axis=0)

# Bootstrap sampling math
# P(sample i in bootstrap) = 1 - (1-1/n)^n → 1 - 1/e ≈ 0.632
# P(sample i NOT in bootstrap) ≈ 0.368 → these become OOB

# Key rules of thumb
# n_estimators:    100-300 (more never hurts, diminishing returns)
# max_features:    sqrt (classification), 0.33 (regression)
# max_depth:       None (RF is robust to fully grown trees)
# min_samples_leaf: 1-5 (tune if overfitting)

### Revision Notes

- Random Forest = Bagging + feature randomness at each split — both are necessary for full variance reduction

- Bootstrap: n samples with replacement → ~63.2% unique, ~36.8% OOB

- Feature randomness: at each node, evaluate only max_features randomly chosen features (default: sqrt(p) classification, p/3 regression)

- More trees → lower variance, never overfits → n_estimators is safe to set high

- OOB score ≈ cross-validation accuracy, computed for free during training

- Gini importance: fast, biased toward high-cardinality. Permutation importance: slower, unbiased

- max_features is the most important hyperparameter for controlling tree correlation

- Extra Trees: no bootstrap + random thresholds = even lower correlation, faster training, sometimes better

- Random Forest does NOT need feature scaling — tree splits are scale-invariant

- class_weight='balanced_subsample' is better than 'balanced' for RF with imbalanced data

### Further Reading

- Breiman, L. (2001). Random Forests. Machine Learning, 45(1), 5-32 — the original paper

- An Introduction to Statistical Learning (ISLR) — Chapter 8.2: Random Forests

- The Elements of Statistical Learning — Chapter 15: Random Forests

- Scikit-learn RF documentation: https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees

- Interpretable Machine Learning (Molnar) — Chapter 8: Feature Importance

- Understanding Random Forests (Gilles Louppe, PhD thesis): https://arxiv.org/abs/1407.7502

### Assignment

Build a complete Insurance Claim Fraud Detection System using Random Forest.

Dataset: Generate a synthetic insurance claims dataset with 10,000 claims and the following features: claim amount, policy age (months), claimant age, number of previous claims, time since last claim (days), injury severity (1-5), number of witnesses, police report filed (0/1), repair shop type (encoded 0-2), days to report (claim reported N days after incident), claim type (encoded 0-4), annual premium, deductible amount, policy type (encoded 0-2), and agent code (0-9). Fraud rate should be approximately 8%.

Requirements:

- Engineer five additional features: claim-to-premium ratio, days-to-report bucketed into (0-3, 4-7, 8-30, 31+), claim amount relative to deductible, a binary flag for high injury severity with no police report, and an interaction feature between number of previous claims and claim amount.

- Handle the 8% fraud rate appropriately. Compare three approaches: (a) no class weighting, (b) class_weight='balanced', (c) class_weight='balanced_subsample'. For each, report precision, recall, F1, and AUC-PR at the default threshold.

- The fraud team can investigate at most 200 claims per week from a pool of 1,000. Find the probability threshold that maximizes the number of actual fraudulent claims in the top 200 by predicted probability. Report how many true frauds are caught with and without the model.

- Use permutation importance to identify the top 5 fraud indicators. For each, provide a business explanation of why it might indicate fraud and suggest a data quality check to verify the feature is not being gamed.

- Implement a concept drift detector: train on months 1-9 of data, deploy on months 10-12. Check whether the model's OOB-estimated AUC significantly degrades on the new data, and suggest a retraining trigger rule based on your findings.

Checkpoint

Current position: Part 7 → Chapter 44 Complete

Next: Part 7 → Chapter 45: Gradient Boosting (XGBoost, LightGBM, CatBoost)

Type Continue to proceed to Chapter 45.

