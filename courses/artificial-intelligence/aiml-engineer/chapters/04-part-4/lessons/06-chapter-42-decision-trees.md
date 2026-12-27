---
lesson_id: AIML-ENGINEER-CH04-L06
title: "Decision Trees"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 42
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-42-decision-trees"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Decision Trees

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the theory and geometric intuition behind decision trees

- Derive and compute Gini Impurity and Information Gain from first principles

- Understand how CART, ID3, and C4.5 algorithms construct trees differently

- Implement a decision tree classifier from scratch using only NumPy

- Apply pre-pruning and post-pruning techniques to control overfitting

- Extend decision trees to regression problems

- Build production-quality decision tree pipelines using Scikit-learn

- Visualize and interpret decision trees for business stakeholders

- Answer every decision tree interview question with depth and precision

### Introduction

Decision trees are the most interpretable non-trivial machine learning algorithm. They make decisions by asking a series of yes/no questions about the data — exactly like a flowchart or a game of Twenty Questions. The path from root to leaf is a sequence of logical rules that anyone can read and verify.

This interpretability is not a minor convenience. In healthcare, finance, and legal domains, black-box models are often legally or ethically unacceptable. A doctor needs to understand why a model flagged a patient as high risk. A loan officer needs to explain to a customer why their application was declined. A decision tree provides these explanations naturally.

Beyond interpretability, decision trees are the building block of the most powerful ensemble methods in practice — Random Forest and Gradient Boosting (XGBoost, LightGBM, CatBoost). Understanding decision trees deeply means understanding why those more powerful algorithms work. Every tree in a random forest is a decision tree. Every weak learner in gradient boosting is a decision tree. The intuition and mathematics you learn here carry directly into the next two chapters.

### Theory and Intuition

### How a Decision Tree Makes Decisions

A decision tree splits the feature space into axis-aligned rectangular regions. Each internal node asks a question about one feature: "Is age > 35?" or "Is income <= 50,000?". Each leaf node assigns a class label (classification) or a numeric value (regression).

```py
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris, make_classification, make_regression
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.metrics import (accuracy_score, classification_report,
                              mean_squared_error, r2_score)
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings("ignore")

# Concrete example: should we approve a loan?
# The tree might learn:
#
#                     credit_score > 650?
#                    /                  \
#                  Yes                   No
#                  /                      \
#         income > 50000?              DECLINE
#        /              \
#     Yes                No
#     /                   \
# debt_ratio < 0.4?     DECLINE
#    /       \
# Yes         No
# /             \
# APPROVE      REVIEW

print("Decision Tree Logic — Loan Approval:")
print()
print("  Is credit score > 650?")
print("    YES → Is income > $50,000?")
print("            YES → Is debt ratio < 40%?")
print("                    YES → APPROVE")
print("                    NO  → REVIEW")
print("            NO  → DECLINE")
print("    NO  → DECLINE")
print()
print("Every path from root to leaf is a human-readable rule.")
print("This is the fundamental advantage of decision trees.")
```

### The Splitting Problem

The core challenge is: at each node, which feature should we split on, and at what threshold? We need a measure of how "pure" or "mixed" the resulting subsets are after a split.

The ideal split separates the classes perfectly — one subset contains only class 0, the other contains only class 1. A useless split leaves both subsets with the same class mixture as the parent.

We need a mathematical measure of impurity (or its inverse — purity) to evaluate candidate splits.

### Gini Impurity

Gini Impurity measures the probability that a randomly chosen element would be incorrectly classified if it were randomly labeled according to the distribution of labels in that node.

### Mathematical Definition

```py
Gini(node) = 1 - Σₖ pₖ²

where pₖ = fraction of samples belonging to class k in that node
 def gini_impurity(y):
    """
    Computes Gini Impurity for a set of labels.

    Gini = 1 - Σ pₖ²

    Range: [0, 1)
    Gini = 0:   Pure node (all samples belong to one class) — best
    Gini = 0.5: Maximum impurity for binary classification (50/50 split)
    """
    if len(y) == 0:
        return 0.0

    classes, counts = np.unique(y, return_counts=True)
    probabilities   = counts / len(y)
    gini            = 1 - np.sum(probabilities ** 2)
    return gini


# Intuitive walkthrough
examples = [
    ([0, 0, 0, 0, 0],       "Pure node (all class 0)"),
    ([1, 1, 1, 1, 1],       "Pure node (all class 1)"),
    ([0, 0, 0, 0, 1],       "Mostly class 0"),
    ([0, 0, 1, 1, 1],       "Slight majority class 1"),
    ([0, 0, 0, 1, 1],       "Slight majority class 0"),
    ([0, 1, 0, 1, 0],       "Equal mix — maximum impurity"),
    ([0, 1, 2, 0, 1],       "3 classes"),
]

print(f"{'Labels':<30} {'Gini':>8}  Description")
print("-" * 70)
for labels, description in examples:
    g = gini_impurity(np.array(labels))
    bar_len = int(g * 30)
    bar = "█" * bar_len
    print(f"{str(labels):<30} {g:>8.4f}  {bar}  {description}")

print()
print("Key property: Gini = 0 means perfectly pure — this is what we want")
print("Key property: Gini is maximized when all classes are equally likely")
```

### Gini Gain — Evaluating a Split

To evaluate a potential split, we compute the weighted average Gini of the child nodes and compare it to the parent's Gini.

```py
Gini Gain = Gini(parent) - [weighted average Gini of children]

Gini_split = (n_left/n) × Gini(left) + (n_right/n) × Gini(right)
Gini Gain  = Gini(parent) - Gini_split
 def gini_gain(y_parent, y_left, y_right):
    """
    Computes the reduction in Gini Impurity from a split.
    Higher gain = better split.
    """
    n       = len(y_parent)
    n_left  = len(y_left)
    n_right = len(y_right)

    if n == 0:
        return 0.0

    parent_gini = gini_impurity(y_parent)

    weighted_child_gini = (
        (n_left  / n) * gini_impurity(y_left) +
        (n_right / n) * gini_impurity(y_right)
    )

    return parent_gini - weighted_child_gini


# Concrete example: evaluating two candidate splits
y_parent = np.array([0, 0, 0, 1, 1, 1, 1, 1])

# Split 1: credit_score > 650
y_left_1  = np.array([0, 0, 0])    # credit <= 650: all class 0
y_right_1 = np.array([1, 1, 1, 1, 1])  # credit > 650: all class 1

# Split 2: age > 30 (less discriminative)
y_left_2  = np.array([0, 0, 1, 1])   # age <= 30: mixed
y_right_2 = np.array([0, 1, 1, 1])   # age > 30: mostly class 1

gain_1 = gini_gain(y_parent, y_left_1, y_right_1)
gain_2 = gini_gain(y_parent, y_left_2, y_right_2)

print(f"Parent Gini: {gini_impurity(y_parent):.4f}")
print()
print(f"Split 1 (credit score > 650):")
print(f"  Left Gini:  {gini_impurity(y_left_1):.4f}  (pure class 0)")
print(f"  Right Gini: {gini_impurity(y_right_1):.4f}  (pure class 1)")
print(f"  Gini Gain:  {gain_1:.4f}  ← BETTER split")
print()
print(f"Split 2 (age > 30):")
print(f"  Left Gini:  {gini_impurity(y_left_2):.4f}  (mixed)")
print(f"  Right Gini: {gini_impurity(y_right_2):.4f}  (mostly class 1)")
print(f"  Gini Gain:  {gain_2:.4f}  ← Worse split")
print()
print("The algorithm always picks the split with HIGHEST Gini Gain.")
```

### Information Gain (Entropy)

Information Gain is the alternative splitting criterion, derived from information theory. It measures the reduction in entropy (uncertainty) after a split.

### Entropy

```py
Entropy(node) = -Σₖ pₖ × log₂(pₖ)

where pₖ = fraction of samples belonging to class k
 def entropy(y):
    """
    Computes Shannon Entropy for a set of labels.

    Entropy = -Σ pₖ log₂(pₖ)

    Range: [0, log₂(K)] where K = number of classes
    Entropy = 0:         Pure node — perfect certainty
    Entropy = log₂(K):  Maximum uncertainty — uniform distribution
    For binary: max entropy = log₂(2) = 1.0 bit
    """
    if len(y) == 0:
        return 0.0

    classes, counts = np.unique(y, return_counts=True)
    probabilities   = counts / len(y)

    # Avoid log(0) — 0 × log(0) is defined as 0 in information theory
    entropy_val = -np.sum(
        probabilities * np.log2(probabilities + 1e-15)
    )
    return entropy_val


def information_gain(y_parent, y_left, y_right):
    """
    Computes Information Gain from a split.
    IG = Entropy(parent) - weighted average Entropy(children)
    """
    n       = len(y_parent)
    n_left  = len(y_left)
    n_right = len(y_right)

    if n == 0:
        return 0.0

    parent_entropy = entropy(y_parent)

    weighted_child_entropy = (
        (n_left  / n) * entropy(y_left) +
        (n_right / n) * entropy(y_right)
    )

    return parent_entropy - weighted_child_entropy


# Compare Gini and Entropy across different class distributions
print(f"{'p(class=1)':>12} {'Gini':>10} {'Entropy':>10} {'Agreement'}")
print("-" * 50)
for p1 in np.arange(0.0, 1.01, 0.1):
    p0 = 1 - p1
    n  = 100
    y  = np.array([0]*int(p0*n) + [1]*int(p1*n))

    g = gini_impurity(y)
    e = entropy(y)

    # Both peak at p=0.5 and reach 0 at p=0 and p=1
    agreement = "Same direction" if (g < 0.01) == (e < 0.01) else "Different!"
    print(f"{p1:>12.1f} {g:>10.4f} {e:>10.4f} {agreement}")

print()
print("Gini and Entropy almost always agree on which split is best.")
print("Gini is cheaper to compute (no log), so CART uses Gini by default.")
print("Entropy (Information Gain) is used by ID3 and C4.5 algorithms.")
```

### Gain Ratio (C4.5 Improvement)

```py
def split_info(y_left, y_right):
    """
    SplitInfo measures how evenly a split divides the data.
    Used by C4.5 to penalize splits that create many tiny partitions.
    """
    n = len(y_left) + len(y_right)
    n_left  = len(y_left)
    n_right = len(y_right)

    if n == 0:
        return 1.0

    p_left  = n_left  / n
    p_right = n_right / n

    split = -(
        p_left  * np.log2(p_left  + 1e-15) +
        p_right * np.log2(p_right + 1e-15)
    )
    return split if split > 0 else 1.0


def gain_ratio(y_parent, y_left, y_right):
    """
    Gain Ratio = Information Gain / SplitInfo

    C4.5 improvement over ID3:
    Penalizes features that create many small partitions.
    Example: a unique ID column has maximum IG but zero predictive power.
    Gain Ratio normalizes IG by how evenly the split divides data.
    """
    ig = information_gain(y_parent, y_left, y_right)
    si = split_info(y_left, y_right)
    return ig / si


# Why Gain Ratio matters
np.random.seed(42)
y_parent = np.array([0, 1, 0, 1, 0, 1, 0, 1])

# Feature A: 50/50 split — meaningful
y_left_a  = np.array([0, 0, 0, 0])
y_right_a = np.array([1, 1, 1, 1])

# Feature B: 1 vs 7 split — creates trivial partition
y_left_b  = np.array([0])
y_right_b = np.array([1, 0, 1, 0, 1, 0, 1])

ig_a  = information_gain(y_parent, y_left_a, y_right_a)
ig_b  = information_gain(y_parent, y_left_b, y_right_b)
gr_a  = gain_ratio(y_parent, y_left_a, y_right_a)
gr_b  = gain_ratio(y_parent, y_left_b, y_right_b)

print("Gain Ratio comparison:")
print(f"  Balanced split (4 vs 4):  IG={ig_a:.4f}, GainRatio={gr_a:.4f}")
print(f"  Unbalanced split (1 vs 7): IG={ig_b:.4f}, GainRatio={gr_b:.4f}")
print(f"  Gain Ratio correctly penalizes the unbalanced split.")
```

### Tree Construction Algorithms

### CART, ID3, and C4.5 Compared

Algorithm  Splitting Criterion    Tree Type         Features    Pruning
------------------------------------------------------------------------
ID3        Information Gain       Multiway tree     Categorical None built-in
C4.5       Gain Ratio             Multiway tree     Cat + Num   Error-based
CART       Gini (class) /         Binary tree       Cat + Num   Cost-complexity
           MSE (regression)       (always 2 splits)

Scikit-learn implements CART — the most widely used algorithm in practice.

### The CART Algorithm Step by Step

```py
def find_best_split(X, y, criterion="gini"):
    """
    Finds the best feature and threshold to split a node.

    Algorithm:
    For each feature:
        For each unique value as a candidate threshold:
            Split data into left (<=threshold) and right (>threshold)
            Compute impurity gain of this split
    Return the split with maximum gain.

    Time complexity: O(n × d × n log n)
    n = samples, d = features
    The n log n comes from sorting values per feature
    """
    n_samples, n_features = X.shape
    best_gain      = -np.inf
    best_feature   = None
    best_threshold = None

    # Current node impurity (before any split)
    if criterion == "gini":
        parent_impurity = gini_impurity(y)
    else:
        parent_impurity = entropy(y)

    for feature_idx in range(n_features):
        feature_values = X[:, feature_idx]

        # Candidate thresholds: midpoints between consecutive sorted values
        sorted_values  = np.sort(np.unique(feature_values))
        thresholds     = (sorted_values[:-1] + sorted_values[1:]) / 2

        for threshold in thresholds:
            left_mask  = feature_values <= threshold
            right_mask = ~left_mask

            y_left  = y[left_mask]
            y_right = y[right_mask]

            # Skip splits that leave a child empty
            if len(y_left) == 0 or len(y_right) == 0:
                continue

            # Compute gain
            if criterion == "gini":
                gain = gini_gain(y, y_left, y_right)
            else:
                gain = information_gain(y, y_left, y_right)

            if gain > best_gain:
                best_gain      = gain
                best_feature   = feature_idx
                best_threshold = threshold

    return best_feature, best_threshold, best_gain


# Test on a simple 2D dataset
X_test = np.array([
    [2.5, 1.0],
    [1.0, 2.5],
    [3.5, 1.5],
    [0.5, 3.0],
    [4.0, 0.5],
])
y_test = np.array([0, 1, 0, 1, 0])

feat, thresh, gain = find_best_split(X_test, y_test, criterion="gini")
feature_names = ["feature_0", "feature_1"]
print(f"Best split: {feature_names[feat]} <= {thresh:.3f}")
print(f"Gini Gain: {gain:.4f}")
```

### Decision Tree from Scratch

```py
class DecisionNode:
    """Represents a single node in a decision tree"""

    def __init__(self, feature=None, threshold=None, left=None, right=None,
                 value=None, impurity=0.0, n_samples=0, class_counts=None):
        # Internal node properties
        self.feature    = feature      # Feature index to split on
        self.threshold  = threshold    # Threshold value for the split
        self.left       = left         # Left subtree (feature <= threshold)
        self.right      = right        # Right subtree (feature > threshold)

        # Leaf node properties
        self.value      = value        # Predicted class (leaf only)

        # Metadata
        self.impurity      = impurity
        self.n_samples     = n_samples
        self.class_counts  = class_counts

    def is_leaf(self):
        return self.value is not None


class DecisionTreeScratch:
    """
    Decision Tree Classifier implemented from scratch.
    Uses CART algorithm with Gini Impurity.

    Stopping conditions (pre-pruning):
    - max_depth reached
    - min_samples_split not met (node has too few samples)
    - min_samples_leaf would be violated
    - No split improves impurity
    - Node is already pure
    """

    def __init__(self, max_depth=None, min_samples_split=2,
                 min_samples_leaf=1, criterion="gini"):
        self.max_depth          = max_depth
        self.min_samples_split  = min_samples_split
        self.min_samples_leaf   = min_samples_leaf
        self.criterion          = criterion
        self.root               = None
        self.n_classes_         = None
        self.feature_importances_ = None

    def fit(self, X, y):
        self.n_classes_ = len(np.unique(y))
        n_features      = X.shape[1]

        # Initialize feature importances
        self.feature_importances_ = np.zeros(n_features)

        # Build the tree recursively
        self.root = self._build_tree(X, y, depth=0)

        # Normalize feature importances
        total = self.feature_importances_.sum()
        if total > 0:
            self.feature_importances_ /= total

        return self

    def _build_tree(self, X, y, depth):
        """Recursively build the tree using CART algorithm"""
        n_samples  = len(y)
        n_classes  = len(np.unique(y))
        impurity   = (gini_impurity(y) if self.criterion == "gini"
                      else entropy(y))

        # Compute class distribution for this node
        classes, counts = np.unique(y, return_counts=True)
        class_counts    = dict(zip(classes, counts))
        majority_class  = classes[np.argmax(counts)]

        # ── Stopping Conditions ────────────────────────────────
        should_stop = (
            (self.max_depth is not None and depth >= self.max_depth) or
            (n_samples < self.min_samples_split) or
            (n_classes == 1) or               # Pure node
            (impurity == 0.0)                 # Pure node
        )

        if should_stop:
            return DecisionNode(
                value        = majority_class,
                impurity     = impurity,
                n_samples    = n_samples,
                class_counts = class_counts
            )

        # ── Find Best Split ────────────────────────────────────
        best_feature, best_threshold, best_gain = find_best_split(
            X, y, self.criterion
        )

        # No valid split found — make this a leaf
        if best_feature is None or best_gain <= 0:
            return DecisionNode(
                value        = majority_class,
                impurity     = impurity,
                n_samples    = n_samples,
                class_counts = class_counts
            )

        # ── Apply Split ────────────────────────────────────────
        left_mask  = X[:, best_feature] <= best_threshold
        right_mask = ~left_mask

        # Enforce min_samples_leaf
        if (left_mask.sum() < self.min_samples_leaf or
                right_mask.sum() < self.min_samples_leaf):
            return DecisionNode(
                value        = majority_class,
                impurity     = impurity,
                n_samples    = n_samples,
                class_counts = class_counts
            )

        # ── Track Feature Importance ───────────────────────────
        # Importance = gain × fraction of samples reaching this node
        # (unnormalized — will be normalized in fit())
        self.feature_importances_[best_feature] += best_gain * n_samples

        # ── Recurse ────────────────────────────────────────────
        left_subtree  = self._build_tree(X[left_mask],  y[left_mask],  depth + 1)
        right_subtree = self._build_tree(X[right_mask], y[right_mask], depth + 1)

        return DecisionNode(
            feature      = best_feature,
            threshold    = best_threshold,
            left         = left_subtree,
            right        = right_subtree,
            impurity     = impurity,
            n_samples    = n_samples,
            class_counts = class_counts
        )

    def _predict_single(self, x, node):
        """Traverse the tree for a single sample"""
        if node.is_leaf():
            return node.value

        if x[node.feature] <= node.threshold:
            return self._predict_single(x, node.left)
        else:
            return self._predict_single(x, node.right)

    def predict(self, X):
        return np.array([self._predict_single(x, self.root) for x in X])

    def score(self, X, y):
        return np.mean(self.predict(X) == y)

    def print_tree(self, node=None, depth=0, feature_names=None, prefix="Root"):
        """Print a human-readable representation of the tree"""
        if node is None:
            node = self.root

        indent = "    " * depth

        if node.is_leaf():
            print(f"{indent}[Leaf] → Class {node.value} "
                  f"({node.n_samples} samples, "
                  f"Gini={node.impurity:.3f})")
        else:
            fname = (feature_names[node.feature]
                     if feature_names else f"X[{node.feature}]")
            print(f"{indent}[Node] {fname} <= {node.threshold:.4f} "
                  f"({node.n_samples} samples, "
                  f"Gini={node.impurity:.3f})")

            print(f"{indent}  ├── True:")
            self.print_tree(node.left,  depth + 1, feature_names, "Left")
            print(f"{indent}  └── False:")
            self.print_tree(node.right, depth + 1, feature_names, "Right")


# ─────────────────────────────────────────────────────────────
# Train and test on Iris dataset
# ─────────────────────────────────────────────────────────────
iris = load_iris()
X_iris, y_iris = iris.data, iris.target
feature_names  = iris.feature_names

X_train, X_test, y_train, y_test = train_test_split(
    X_iris, y_iris, test_size=0.2, random_state=42
)

print("=" * 60)
print("Decision Tree from Scratch — Iris Dataset")
print("=" * 60)

tree = DecisionTreeScratch(max_depth=4, min_samples_split=5)
tree.fit(X_train, y_train)

train_acc = tree.score(X_train, y_train)
test_acc  = tree.score(X_test, y_test)
print(f"\nTrain Accuracy: {train_acc:.4f}")
print(f"Test  Accuracy: {test_acc:.4f}")

print("\nTree Structure:")
tree.print_tree(feature_names=feature_names)

print("\nFeature Importances:")
for name, imp in sorted(zip(feature_names, tree.feature_importances_),
                         key=lambda x: x[1], reverse=True):
    bar = "█" * int(imp * 40)
    print(f"  {name:<30}: {imp:.4f}  {bar}")
```

### Gini vs Entropy: A Direct Comparison

```py
# Compare both criteria on the same dataset
print("Gini vs Entropy — Performance Comparison on Iris:")
print(f"\n{'Criterion':<12} {'Max Depth':<12} {'Train Acc':<12} {'Test Acc':<12}")
print("-" * 50)

for criterion in ["gini", "entropy"]:
    for max_d in [2, 3, 4, None]:
        tree = DecisionTreeScratch(
            max_depth=max_d,
            min_samples_split=5,
            criterion=criterion
        )
        tree.fit(X_train, y_train)
        train_a = tree.score(X_train, y_train)
        test_a  = tree.score(X_test,  y_test)
        depth_label = str(max_d) if max_d else "None"
        print(f"{criterion:<12} {depth_label:<12} {train_a:<12.4f} {test_a:<12.4f}")

print()
print("Observation: Gini and Entropy typically produce very similar trees.")
print("Gini is computationally cheaper (no log computation).")
print("CART uses Gini by default. ID3/C4.5 use Entropy/Gain Ratio.")
```

### Pruning: Controlling Overfitting

A fully grown decision tree memorizes the training data — every leaf can be a single training sample. This is perfect training accuracy and terrible test accuracy. Pruning prevents this.

### Pre-Pruning (Early Stopping)

Pre-pruning stops building the tree before it fully grows by enforcing constraints during construction.

```py
# Pre-pruning hyperparameters in CART (Scikit-learn)
pruning_params = {
    "max_depth":          "Maximum depth of tree — most important",
    "min_samples_split":  "Min samples required to split an internal node",
    "min_samples_leaf":   "Min samples required at a leaf node",
    "max_features":       "Max features to consider per split",
    "min_impurity_decrease": "Min impurity decrease required to split",
}

print("Pre-Pruning Parameters:")
for param, description in pruning_params.items():
    print(f"  {param:<25}: {description}")

# Demonstrate overfitting vs pre-pruning
from sklearn.tree import DecisionTreeClassifier
X_cls, y_cls = make_classification(
    n_samples=200, n_features=10, n_informative=5,
    n_redundant=3, random_state=42
)
X_tr, X_te, y_tr, y_te = train_test_split(
    X_cls, y_cls, test_size=0.3, random_state=42
)

print(f"\n{'Configuration':<30} {'Train Acc':<12} {'Test Acc':<12} {'Verdict'}")
print("-" * 68)

configs = [
    {"max_depth": None},                    # Fully grown — overfits
    {"max_depth": 1},                       # Stump — underfits
    {"max_depth": 3},                       # Shallow — good
    {"max_depth": 5},                       # Medium
    {"max_depth": 3, "min_samples_leaf": 5},
    {"max_depth": 3, "min_samples_split": 20},
]

for cfg in configs:
    dt = DecisionTreeClassifier(**cfg, random_state=42)
    dt.fit(X_tr, y_tr)
    tr = dt.score(X_tr, y_tr)
    te = dt.score(X_te, y_te)

    if tr - te > 0.15:
        verdict = "Overfitting ✗"
    elif te < 0.75:
        verdict = "Underfitting ✗"
    else:
        verdict = "Good fit ✓"

    print(f"{str(cfg):<30} {tr:<12.4f} {te:<12.4f} {verdict}")
```

### Post-Pruning: Cost-Complexity Pruning

Post-pruning grows the full tree first, then prunes back branches that do not justify their complexity. Scikit-learn implements Minimal Cost-Complexity Pruning using the ccp_alpha parameter.

```py
# Cost-Complexity Pruning (CCP)
# Effective complexity parameter α controls the trade-off:
# α = 0:    no pruning (full tree)
# α → ∞:   aggressive pruning (stump)

# Find the optimal alpha using cross-validation
dt_full = DecisionTreeClassifier(random_state=42)
dt_full.fit(X_tr, y_tr)

# Get the effective alpha values at which the tree changes
path = dt_full.cost_complexity_pruning_path(X_tr, y_tr)
ccp_alphas = path.ccp_alphas

print("Cost-Complexity Pruning — finding optimal alpha:")
print(f"{'Alpha':>12} {'Train Acc':>12} {'Test Acc':>12} {'Tree Depth':>12}")
print("-" * 52)

best_alpha   = 0
best_test_acc = 0

for alpha in ccp_alphas[::max(1, len(ccp_alphas)//10)]:
    dt = DecisionTreeClassifier(ccp_alpha=alpha, random_state=42)
    dt.fit(X_tr, y_tr)
    tr  = dt.score(X_tr, y_tr)
    te  = dt.score(X_te, y_te)
    dep = dt.get_depth()

    marker = " ← best" if te > best_test_acc else ""
    if te > best_test_acc:
        best_test_acc = te
        best_alpha    = alpha

    print(f"{alpha:>12.6f} {tr:>12.4f} {te:>12.4f} {dep:>12}{marker}")

print(f"\nOptimal alpha: {best_alpha:.6f}")
print(f"Best test accuracy: {best_test_acc:.4f}")
```

### Decision Trees for Regression

Decision trees are not limited to classification. For regression, we replace Gini Impurity with variance reduction (MSE reduction).

```py
def mse_criterion(y):
    """MSE impurity for regression trees — variance of target values"""
    if len(y) == 0:
        return 0.0
    return np.var(y)


def mse_gain(y_parent, y_left, y_right):
    """Variance reduction from a split"""
    n       = len(y_parent)
    n_left  = len(y_left)
    n_right = len(y_right)

    parent_mse = mse_criterion(y_parent)
    weighted_child_mse = (
        (n_left  / n) * mse_criterion(y_left) +
        (n_right / n) * mse_criterion(y_right)
    )
    return parent_mse - weighted_child_mse


# Regression tree prediction: predict the MEAN of training samples in each leaf
class RegressionTreeScratch:
    """
    Decision Tree Regressor — predicts mean of leaf samples.
    Uses variance reduction (MSE gain) as splitting criterion.
    """

    def __init__(self, max_depth=5, min_samples_split=5, min_samples_leaf=2):
        self.max_depth         = max_depth
        self.min_samples_split = min_samples_split
        self.min_samples_leaf  = min_samples_leaf
        self.root              = None

    def fit(self, X, y):
        self.root = self._build_tree(X, y, depth=0)
        return self

    def _build_tree(self, X, y, depth):
        n_samples = len(y)
        variance  = mse_criterion(y)
        node_value = np.mean(y)   # Leaf prediction = mean of samples

        should_stop = (
            (self.max_depth is not None and depth >= self.max_depth) or
            (n_samples < self.min_samples_split) or
            (variance < 1e-7)
        )

        if should_stop:
            return {"leaf": True, "value": node_value, "n_samples": n_samples}

        # Find best split using MSE gain
        best_gain      = -np.inf
        best_feature   = None
        best_threshold = None

        for feature_idx in range(X.shape[1]):
            values     = X[:, feature_idx]
            thresholds = (np.sort(np.unique(values))[:-1] +
                         np.sort(np.unique(values))[1:]) / 2

            for threshold in thresholds:
                left_mask  = values <= threshold
                right_mask = ~left_mask

                if (left_mask.sum() < self.min_samples_leaf or
                        right_mask.sum() < self.min_samples_leaf):
                    continue

                gain = mse_gain(y, y[left_mask], y[right_mask])

                if gain > best_gain:
                    best_gain      = gain
                    best_feature   = feature_idx
                    best_threshold = threshold

        if best_feature is None:
            return {"leaf": True, "value": node_value, "n_samples": n_samples}

        left_mask  = X[:, best_feature] <= best_threshold
        right_mask = ~left_mask

        return {
            "leaf":      False,
            "feature":   best_feature,
            "threshold": best_threshold,
            "value":     node_value,
            "n_samples": n_samples,
            "left":      self._build_tree(X[left_mask],  y[left_mask],  depth + 1),
            "right":     self._build_tree(X[right_mask], y[right_mask], depth + 1),
        }

    def _predict_single(self, x, node):
        if node["leaf"]:
            return node["value"]
        if x[node["feature"]] <= node["threshold"]:
            return self._predict_single(x, node["left"])
        else:
            return self._predict_single(x, node["right"])

    def predict(self, X):
        return np.array([self._predict_single(x, self.root) for x in X])

    def score(self, X, y):
        y_pred = self.predict(X)
        return r2_score(y, y_pred)


# Test regression tree
np.random.seed(42)
X_reg = np.sort(np.random.uniform(0, 10, 200)).reshape(-1, 1)
y_reg = np.sin(X_reg.ravel()) + np.random.normal(0, 0.15, 200)

X_tr_r, X_te_r, y_tr_r, y_te_r = train_test_split(
    X_reg, y_reg, test_size=0.2, random_state=42
)

print("\nRegression Tree Performance:")
print(f"{'Max Depth':<12} {'Train R²':<12} {'Test R²':<12}")
print("-" * 36)

for depth in [1, 2, 3, 5, 10, None]:
    rt = RegressionTreeScratch(max_depth=depth)
    rt.fit(X_tr_r, y_tr_r)
    tr = rt.score(X_tr_r, y_tr_r)
    te = rt.score(X_te_r, y_te_r)
    d_label = str(depth) if depth else "None (full)"
    print(f"{d_label:<12} {tr:<12.4f} {te:<12.4f}")
```

### Scikit-learn Implementation

```py
from sklearn.tree import (DecisionTreeClassifier, DecisionTreeRegressor,
                          export_text, plot_tree)
from sklearn.model_selection import GridSearchCV, cross_val_score
from sklearn.datasets import load_breast_cancer

# ─────────────────────────────────────────────
# Classification Pipeline
# ─────────────────────────────────────────────
cancer = load_breast_cancer()
X_c, y_c = cancer.data, cancer.target

X_tr_c, X_te_c, y_tr_c, y_te_c = train_test_split(
    X_c, y_c, test_size=0.2, stratify=y_c, random_state=42
)

# Train with default settings
dt_clf = DecisionTreeClassifier(random_state=42)
dt_clf.fit(X_tr_c, y_tr_c)

print("=" * 60)
print("Decision Tree Classifier — Breast Cancer Dataset")
print("=" * 60)
print(f"\nFull tree depth: {dt_clf.get_depth()}")
print(f"Full tree leaves: {dt_clf.get_n_leaves()}")
print(f"Train accuracy: {dt_clf.score(X_tr_c, y_tr_c):.4f}")
print(f"Test accuracy:  {dt_clf.score(X_te_c, y_te_c):.4f}")
print("→ Full tree overfits!")

# ─────────────────────────────────────────────
# Hyperparameter Tuning with GridSearchCV
# ─────────────────────────────────────────────
param_grid = {
    "max_depth":           [2, 3, 4, 5, 6, None],
    "min_samples_split":   [2, 5, 10, 20],
    "min_samples_leaf":    [1, 2, 4, 8],
    "criterion":           ["gini", "entropy"],
}

grid = GridSearchCV(
    DecisionTreeClassifier(random_state=42),
    param_grid,
    cv=5,
    scoring="accuracy",
    n_jobs=-1
)
grid.fit(X_tr_c, y_tr_c)

print(f"\nBest parameters: {grid.best_params_}")
print(f"Best CV accuracy: {grid.best_score_:.4f}")
print(f"Test accuracy:    {grid.score(X_te_c, y_te_c):.4f}")

# ─────────────────────────────────────────────
# Best Model Analysis
# ─────────────────────────────────────────────
best_dt = grid.best_estimator_
print(f"\nBest tree depth:  {best_dt.get_depth()}")
print(f"Best tree leaves: {best_dt.get_n_leaves()}")

# Text representation of the tree
print("\nTree Rules (text):")
tree_text = export_text(
    best_dt,
    feature_names=cancer.feature_names.tolist(),
    max_depth=3
)
print(tree_text)

# Feature importances
print("Feature Importances (top 10):")
importances = best_dt.feature_importances_
indices     = np.argsort(importances)[::-1]

for rank, idx in enumerate(indices[:10]):
    bar = "█" * int(importances[idx] * 50)
    print(f"  {rank+1:2d}. {cancer.feature_names[idx]:<35} "
          f"{importances[idx]:.4f}  {bar}")

# ─────────────────────────────────────────────
# Cross Validation
# ─────────────────────────────────────────────
cv_scores = cross_val_score(
    best_dt, X_c, y_c, cv=10, scoring="accuracy"
)
print(f"\n10-Fold CV Accuracy: {cv_scores.round(4)}")
print(f"Mean: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")

# ─────────────────────────────────────────────
# Regression Tree
# ─────────────────────────────────────────────
print("\n" + "=" * 60)
print("Decision Tree Regressor — Sinusoidal Data")
print("=" * 60)

for depth in [2, 4, 6, 10]:
    dt_reg = DecisionTreeRegressor(max_depth=depth, random_state=42)
    dt_reg.fit(X_tr_r, y_tr_r)
    train_r2 = dt_reg.score(X_tr_r, y_tr_r)
    test_r2  = dt_reg.score(X_te_r, y_te_r)
    train_mse = mean_squared_error(y_tr_r, dt_reg.predict(X_tr_r))
    test_mse  = mean_squared_error(y_te_r, dt_reg.predict(X_te_r))
    print(f"depth={depth:2d}: Train R²={train_r2:.4f}, "
          f"Test R²={test_r2:.4f}, "
          f"Test MSE={test_mse:.4f}")
```

### Visualizing Decision Trees

```py
# Text-based tree visualization (works in any environment)
def print_decision_tree_rules(tree, feature_names, class_names=None, max_depth=3):
    """
    Prints human-readable rules from a Scikit-learn decision tree.
    This is what you would show a business stakeholder.
    """
    from sklearn.tree import _tree

    tree_ = tree.tree_
    feature_name = [
        feature_names[i] if i != _tree.TREE_UNDEFINED else "undefined!"
        for i in tree_.feature
    ]

    def recurse(node, depth):
        if depth > max_depth:
            return
        indent = "  " * depth

        if tree_.feature[node] != _tree.TREE_UNDEFINED:
            name      = feature_name[node]
            threshold = tree_.threshold[node]
            print(f"{indent}if {name} <= {threshold:.4f}:")
            recurse(tree_.children_left[node],  depth + 1)
            print(f"{indent}else:  # {name} > {threshold:.4f}")
            recurse(tree_.children_right[node], depth + 1)
        else:
            # Leaf node
            value = tree_.value[node][0]
            if class_names:
                predicted = class_names[np.argmax(value)]
            else:
                predicted = np.argmax(value)
            n_samples = int(tree_.n_node_samples[node])
            confidence = value[np.argmax(value)] / sum(value)
            print(f"{indent}→ Predict: {predicted} "
                  f"(confidence: {confidence:.1%}, n={n_samples})")

    print("Decision Tree Rules:")
    print("=" * 60)
    recurse(0, 0)


# Apply to breast cancer tree
print_decision_tree_rules(
    best_dt,
    feature_names=cancer.feature_names.tolist(),
    class_names=cancer.target_names.tolist(),
    max_depth=3
)
```

### Real-World Use Cases

Domain          Use Case                         Why Decision Tree
------------------------------------------------------------------------
Healthcare      Patient triage, diagnosis aid    Explainable to clinicians
Finance         Loan approval, fraud rules       Regulatory explainability
Marketing       Customer segment rules           Business stakeholder rules
Manufacturing   Defect root cause analysis       Engineers need clear rules
Legal/HR        Screening criteria               Fairness auditing
Operations      SLA breach prediction            Ops team can act on rules
Customer Svc    Escalation routing               Support agents understand it
Credit          Rule extraction for scorecards   Regulatory compliance
Security        Intrusion detection rules        Security analysts can verify
Retail          Inventory replenishment logic    Supply chain managers use it

### Common Mistakes

### Forgetting to Tune max_depth

```py
# WRONG: fully grown tree always overfits on real-world data
dt_overfit = DecisionTreeClassifier()  # max_depth=None by default
dt_overfit.fit(X_tr_c, y_tr_c)
print(f"No depth limit: Train={dt_overfit.score(X_tr_c, y_tr_c):.4f}, "
      f"Test={dt_overfit.score(X_te_c, y_te_c):.4f}")

# CORRECT: always tune max_depth via cross-validation
dt_tuned = DecisionTreeClassifier(max_depth=4, random_state=42)
dt_tuned.fit(X_tr_c, y_tr_c)
print(f"max_depth=4:    Train={dt_tuned.score(X_tr_c, y_tr_c):.4f}, "
      f"Test={dt_tuned.score(X_te_c, y_te_c):.4f}")
```

### Using a Single Decision Tree for High-Stakes Tasks

```py
# Decision trees have HIGH variance — small changes in training data
# produce very different trees. This instability means:
# - Do NOT use single trees for production if accuracy is critical
# - DO use Random Forest or Gradient Boosting instead
# - DO use single trees when interpretability is the PRIMARY requirement

# Demonstrate variance: train on two similar subsets
np.random.seed(1)
subset_1 = np.random.choice(len(X_tr_c), size=int(0.9*len(X_tr_c)), replace=False)
subset_2 = np.random.choice(len(X_tr_c), size=int(0.9*len(X_tr_c)), replace=False)

dt1 = DecisionTreeClassifier(max_depth=4, random_state=42)
dt2 = DecisionTreeClassifier(max_depth=4, random_state=42)
dt1.fit(X_tr_c[subset_1], y_tr_c[subset_1])
dt2.fit(X_tr_c[subset_2], y_tr_c[subset_2])

# How often do they disagree on the test set?
preds_1 = dt1.predict(X_te_c)
preds_2 = dt2.predict(X_te_c)
disagreement = np.mean(preds_1 != preds_2)
print(f"\nVariance demonstration:")
print(f"Two trees trained on 90% overlapping data disagree "
      f"on {disagreement:.1%} of test samples.")
print("This HIGH VARIANCE is why Random Forests average many trees.")
```

### Treating Feature Importances as Causal

# Feature importances show correlation, NOT causation
# A high importance does NOT mean the feature CAUSES the outcome
# It means the feature is useful for prediction

print("\nWarning about feature importances:")
print("  High importance → feature is predictive")
print("  High importance ≠ feature causes the outcome")
print("  Example: 'number of fire trucks' predicts 'fire damage'")
print("  but fire trucks don't CAUSE damage — both correlate with fire size")
print()
print("  For causal inference: use domain expertise + experiments (A/B tests)")

### Interview Questions

### Beginner Level

What is a decision tree and how does it make predictions?

A decision tree is a hierarchical model that makes predictions by routing a sample through a series of binary questions about its features. At each internal node, it asks "Is feature X <= threshold T?" and routes the sample left (yes) or right (no). This continues until the sample reaches a leaf node, which contains the predicted class label (classification) or numeric value (regression). The model learns the questions and thresholds from training data by finding the splits that maximally separate the classes at each step.

What is Gini Impurity? What does a Gini of 0 mean?

Gini Impurity measures the probability that a randomly chosen sample from a node would be incorrectly labeled if it were labeled randomly according to the class distribution in that node. Mathematically: Gini = 1 - Σ pₖ². A Gini of 0 means the node is perfectly pure — all samples belong to one class, so any prediction will be correct. A Gini of 0.5 (for binary classification) means maximum impurity — the node contains an equal mix of both classes. The CART algorithm splits nodes to minimize the weighted average Gini of the two child nodes.

What is the difference between pre-pruning and post-pruning?

Pre-pruning (early stopping) prevents the tree from growing too large by enforcing constraints during construction — stopping when a node has fewer than min_samples_split samples, when max_depth is reached, or when the impurity improvement is below min_impurity_decrease. Post-pruning grows the full tree first, then removes branches that do not improve generalization — the most common implementation is Minimal Cost-Complexity Pruning which uses a parameter α to penalize tree complexity. Pre-pruning is faster; post-pruning typically produces better results since it has seen the full tree first.

### Intermediate Level

Why do decision trees overfit and what are the main ways to prevent it?

A fully grown decision tree can create a separate leaf for every training sample, memorizing the data perfectly (100% training accuracy, poor test accuracy). This is because the algorithm is greedy — it makes locally optimal splits without considering the global structure, and it keeps splitting until it cannot reduce impurity further. Prevention methods: (1) max_depth — limit tree height directly; (2) min_samples_split — require a minimum number of samples to split a node; (3) min_samples_leaf — require a minimum number of samples at each leaf; (4) cost-complexity pruning with ccp_alpha — penalize tree complexity after full growth; (5) using ensemble methods (Random Forest, Gradient Boosting) which average many trees, dramatically reducing variance.

How does a decision tree handle numerical vs categorical features?

For numerical features, CART evaluates all possible threshold values (midpoints between sorted unique values) and picks the one that maximizes impurity gain — this is O(n log n) per feature per node. For categorical features with K categories, a complete search would consider 2^K possible subsets — exponential. CART handles this by either label-encoding categories and treating them as numerical (works for ordinal categories), or using a specialized greedy approach for unordered categories. Scikit-learn requires numerical input and handles categoricals through encoding. Some libraries (LightGBM, CatBoost) have native categorical handling.

What is the time complexity of training a decision tree?

O(n × d × n log n) where n is the number of samples and d is the number of features. At each node: we evaluate d features, and for each feature we sort n values in O(n log n). In a balanced tree with log n levels, each level processes all n samples. So total is O(n × d × n log n × log n) — but in practice the tree reduces the samples at each level, making O(n × d × n log n) a reasonable estimate. Prediction is O(depth) per sample — O(log n) for a balanced tree.

### Advanced Level

Explain the bias-variance tradeoff for decision trees specifically

A shallow decision tree (max_depth=1, a "stump") has high bias — it can only ask one question and misses complex patterns in the data. It underfits. A deep, fully grown tree has high variance — it is extremely sensitive to the exact training data and will produce very different trees from slightly different datasets. This is the fundamental tension. The optimal depth balances these: enough depth to capture real patterns, not so much that it captures noise. This is why decision trees alone are rarely best in practice but decision tree ensembles (Random Forest reduces variance by averaging, Gradient Boosting reduces bias by sequentially correcting errors) consistently outperform single trees.

How does cost-complexity pruning work mathematically?

Cost-Complexity Pruning defines a regularized objective: R_α(T) = R(T) + α|T|, where R(T) is the misclassification rate of tree T, |T| is the number of leaves, and α is the complexity parameter. For α=0 the full tree minimizes this (no penalty). As α increases, simpler trees become preferred. For each subtree of the full tree, we can compute the α at which pruning it becomes beneficial: α* = (R(leaf) - R(subtree)) / (|subtree| - 1). By computing these for all subtrees and finding the one with the smallest α*, we identify the weakest link — the branch that adds the least accuracy per unit of complexity added. We prune it, repeat on the resulting tree, and collect a sequence of trees parameterized by α. Cross-validation then selects the optimal α.

### Practical Exercises

Exercise 1: Implement the Gini Gain calculation from scratch and manually verify the best split for the following dataset: features [height, weight], labels [0=no diabetes, 1=diabetes]. Generate 50 random samples with a clear relationship and verify your implementation matches Scikit-learn's chosen split.

Exercise 2: Train decision trees of depth 1 through 15 on the Wine dataset. Plot train accuracy, test accuracy, and tree size (number of leaves) against depth on the same graph. Identify the optimal depth and explain what you observe at each extreme.

Exercise 3: Demonstrate decision tree instability (variance). Train 20 decision trees on 20 different 80% random subsamples of the Breast Cancer dataset. Report the mean and standard deviation of test accuracy and count how often the root node feature changes across the 20 trees.

Exercise 4: Use export_text to extract the rules from a decision tree trained on a customer churn dataset. Translate the tree rules into natural language business rules that a non-technical stakeholder could use manually (without any software).

Exercise 5: Implement cost-complexity pruning manually: grow a full tree, extract the sequence of α values, train a pruned tree for each α, and use 5-fold cross-validation to select the best α. Compare the test accuracy of the best pruned tree against the full unpruned tree.

### Mini Project: Medical Diagnosis Rule Extractor

```py
# medical_diagnosis_rules.py
# Trains a decision tree on patient data and extracts human-readable
# diagnostic rules for clinical review

import numpy as np
from sklearn.tree import DecisionTreeClassifier, export_text, _tree
from sklearn.model_selection import train_test_split, GridSearchCV, cross_val_score
from sklearn.metrics import classification_report, roc_auc_score
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings("ignore")


class MedicalDiagnosisTree:
    """
    Decision tree for medical diagnosis with emphasis on
    interpretability, clinical rule extraction, and safety.

    Key design decisions:
    - Uses class_weight='balanced' for imbalanced disease datasets
    - Tunes conservatively (shallower trees for better generalization)
    - Extracts rules in clinical language for physician review
    - Reports sensitivity (recall) prominently — missing a disease is costly
    """

    RISK_FEATURES = [
        "glucose",        "bmi",           "age",
        "blood_pressure", "insulin",       "skin_thickness",
        "pedigree_func",  "pregnancies"
    ]

    def __init__(self):
        self.model         = None
        self.best_params_  = None
        self.is_fitted     = False
        self.feature_names = self.RISK_FEATURES

    def fit(self, X, y):
        """Train with hyperparameter tuning via GridSearchCV"""
        param_grid = {
            "max_depth":          [2, 3, 4, 5],
            "min_samples_split":  [10, 20, 30],
            "min_samples_leaf":   [5, 10, 15],
            "criterion":          ["gini", "entropy"],
        }

        grid = GridSearchCV(
            DecisionTreeClassifier(
                class_weight="balanced",
                random_state=42
            ),
            param_grid,
            cv=5,
            scoring="recall",       # Optimize for sensitivity — don't miss disease
            n_jobs=-1
        )
        grid.fit(X, y)

        self.model        = grid.best_estimator_
        self.best_params_ = grid.best_params_
        self.is_fitted    = True
        return self

    def evaluate(self, X, y, split_name=""):
        """Full clinical evaluation report"""
        y_pred  = self.model.predict(X)
        y_proba = self.model.predict_proba(X)[:, 1]

        auc = roc_auc_score(y, y_proba)

        print(f"\n{'='*55}")
        print(f"  Clinical Evaluation: {split_name}")
        print(f"{'='*55}")
        print(f"  AUC-ROC: {auc:.4f}")
        print(classification_report(
            y, y_pred,
            target_names=["No Disease", "Disease"],
        ))

        # Clinical focus: sensitivity and specificity
        from sklearn.metrics import confusion_matrix
        tn, fp, fn, tp = confusion_matrix(y, y_pred).ravel()
        sensitivity  = tp / (tp + fn) if (tp + fn) > 0 else 0
        specificity  = tn / (tn + fp) if (tn + fp) > 0 else 0
        ppv          = tp / (tp + fp) if (tp + fp) > 0 else 0
        npv          = tn / (tn + fn) if (tn + fn) > 0 else 0

        print(f"  Clinical Metrics:")
        print(f"    Sensitivity (recall):    {sensitivity:.4f}  "
              f"← Critical: missed disease rate = {fn/(fn+tp):.1%}")
        print(f"    Specificity:             {specificity:.4f}  "
              f"← False alarm rate = {fp/(fp+tn):.1%}")
        print(f"    PPV (precision):         {ppv:.4f}")
        print(f"    NPV:                     {npv:.4f}")

    def extract_rules(self, max_depth=None):
        """
        Extract clinical decision rules in natural language.
        These rules can be reviewed and validated by physicians.
        """
        tree_  = self.model.tree_
        feat   = [
            self.feature_names[i] if i != _tree.TREE_UNDEFINED
            else "undefined"
            for i in tree_.feature
        ]

        rules  = []

        def recurse(node, depth, conditions):
            if max_depth and depth > max_depth:
                return

            if tree_.feature[node] != _tree.TREE_UNDEFINED:
                name      = feat[node]
                threshold = tree_.threshold[node]

                # Left branch (<=)
                recurse(
                    tree_.children_left[node],
                    depth + 1,
                    conditions + [f"{name} ≤ {threshold:.3f}"]
                )
                # Right branch (>)
                recurse(
                    tree_.children_right[node],
                    depth + 1,
                    conditions + [f"{name} > {threshold:.3f}"]
                )
            else:
                # Leaf node
                values     = tree_.value[node][0]
                n_samples  = int(tree_.n_node_samples[node])
                pred_class = np.argmax(values)
                confidence = values[pred_class] / n_samples
                label      = "Disease" if pred_class == 1 else "No Disease"

                rule = {
                    "conditions":  conditions,
                    "prediction":  label,
                    "confidence":  confidence,
                    "n_training":  n_samples,
                    "disease_pct": values[1] / n_samples if len(values) > 1 else 0,
                }
                rules.append(rule)

        recurse(0, 0, [])
        return rules

    def print_clinical_rules(self, max_rules=10):
        """Print rules formatted for clinical review"""
        rules = self.extract_rules()

        # Sort by disease probability descending (highest risk rules first)
        rules = sorted(rules, key=lambda r: r["disease_pct"], reverse=True)

        print(f"\n{'='*65}")
        print(f"  CLINICAL DECISION RULES")
        print(f"  (For physician review — not for autonomous use)")
        print(f"{'='*65}")

        for i, rule in enumerate(rules[:max_rules], 1):
            print(f"\nRule {i}: → {rule['prediction']} "
                  f"(confidence: {rule['confidence']:.1%}, "
                  f"n={rule['n_training']} training samples)")
            print(f"  IF:")
            for condition in rule["conditions"]:
                print(f"    AND {condition}")
            print(f"  Disease probability: {rule['disease_pct']:.1%}")

            # Risk classification
            dp = rule["disease_pct"]
            if dp >= 0.8:
                risk = "🔴 HIGH RISK"
            elif dp >= 0.5:
                risk = "🟡 MODERATE RISK"
            else:
                risk = "🟢 LOW RISK"
            print(f"  Risk Level: {risk}")

    def feature_importance_report(self):
        """Report feature importances with clinical context"""
        importances = self.model.feature_importances_
        print(f"\n{'='*55}")
        print(f"  FEATURE IMPORTANCE FOR DIAGNOSIS")
        print(f"{'='*55}")

        sorted_features = sorted(
            zip(self.feature_names, importances),
            key=lambda x: x[1],
            reverse=True
        )

        clinical_context = {
            "glucose":        "Blood sugar — primary diabetes indicator",
            "bmi":            "Body mass index — obesity risk factor",
            "age":            "Age — risk increases with age",
            "blood_pressure": "Diastolic BP — cardiovascular risk",
            "insulin":        "Serum insulin — metabolic function",
            "skin_thickness": "Triceps skinfold — body fat proxy",
            "pedigree_func":  "Genetic risk from family history",
            "pregnancies":    "Number of pregnancies — hormonal factor",
        }

        for name, imp in sorted_features:
            bar     = "█" * int(imp * 40)
            context = clinical_context.get(name, "")
            print(f"  {name:<18}: {imp:.4f}  {bar}")
            if context:
                print(f"    → {context}")


def generate_diabetes_dataset(n=1000, seed=42):
    """Generate synthetic diabetes dataset"""
    np.random.seed(seed)

    glucose       = np.random.normal(120, 32, n).clip(44, 200)
    bmi           = np.random.normal(32, 8, n).clip(18, 67)
    age           = np.random.uniform(21, 81, n)
    blood_pressure = np.random.normal(72, 12, n).clip(24, 122)
    insulin       = np.random.lognormal(4.5, 1, n).clip(14, 846)
    skin_thickness = np.random.normal(29, 15, n).clip(7, 99)
    pedigree_func = np.random.exponential(0.47, n).clip(0.08, 2.42)
    pregnancies   = np.random.poisson(3.8, n).clip(0, 17).astype(float)

    # Disease probability based on risk factors
    log_odds = (
        -8.0 +
         0.04  * glucose +
         0.08  * bmi +
         0.03  * age -
         0.01  * blood_pressure +
         0.001 * insulin +
         0.01  * skin_thickness +
         0.8   * pedigree_func +
         0.1   * pregnancies
    )
    prob = 1 / (1 + np.exp(-log_odds))
    y    = (np.random.uniform(0, 1, n) < prob).astype(int)

    X = np.column_stack([
        glucose, bmi, age, blood_pressure,
        insulin, skin_thickness, pedigree_func, pregnancies
    ])
    return X, y


def main():
    print("=" * 65)
    print("  MEDICAL DIAGNOSIS RULE EXTRACTOR")
    print("  Diabetes Risk Classification — Decision Tree")
    print("=" * 65)

    # Generate data
    X, y = generate_diabetes_dataset(n=1000)
    print(f"\nDataset: {len(X)} patients")
    print(f"Diabetic: {y.sum()} ({y.mean():.1%})")

    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, stratify=y, random_state=42
    )

    # Train
    print("\n--- Training with GridSearchCV (optimizing recall) ---")
    diagnoser = MedicalDiagnosisTree()
    diagnoser.fit(X_train, y_train)
    print(f"Best params: {diagnoser.best_params_}")

    # Evaluate
    diagnoser.evaluate(X_train, y_train, "Training Set")
    diagnoser.evaluate(X_test,  y_test,  "Test Set")

    # Feature importance
    diagnoser.feature_importance_report()

    # Clinical rules
    diagnoser.print_clinical_rules(max_rules=6)

    # Cross-validation
    print(f"\n--- 10-Fold Stratified Cross-Validation ---")
    from sklearn.model_selection import StratifiedKFold
    skf = StratifiedKFold(n_splits=10, shuffle=True, random_state=42)
    cv_sens = cross_val_score(
        diagnoser.model, X, y, cv=skf, scoring="recall"
    )
    cv_spec = cross_val_score(
        diagnoser.model, X, y, cv=skf, scoring="precision"
    )
    print(f"CV Sensitivity: {cv_sens.mean():.4f} ± {cv_sens.std():.4f}")
    print(f"CV Precision:   {cv_spec.mean():.4f} ± {cv_spec.std():.4f}")

    # Predict new patient
    print(f"\n--- New Patient Assessment ---")
    new_patient = np.array([[148, 33.6, 50, 72, 0, 35, 0.627, 1]])
    proba       = diagnoser.model.predict_proba(new_patient)[0]
    prediction  = diagnoser.model.predict(new_patient)[0]

    print(f"Patient features: glucose=148, BMI=33.6, age=50")
    print(f"P(No Disease): {proba[0]:.4f}")
    print(f"P(Disease):    {proba[1]:.4f}")
    print(f"Prediction:    {'Disease — refer for further testing' if prediction == 1 else 'No Disease — routine monitoring'}")

    print(f"\n⚠️  Disclaimer: This system is for research purposes only.")
    print(f"    Clinical decisions must involve qualified medical professionals.")


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Decision trees partition the feature space into axis-aligned rectangular regions by recursively asking binary questions about features — each path from root to leaf is a human-readable rule

- Gini Impurity (1 - Σpₖ²) and Entropy (-Σpₖ log₂pₖ) both measure node impurity — Gini is cheaper to compute, Entropy is more information-theoretically principled, both produce nearly identical trees in practice

- CART builds binary trees using Gini (classification) or MSE reduction (regression) — always creates exactly two child nodes per split

- ID3 uses Information Gain (Entropy reduction), C4.5 improves on ID3 with Gain Ratio to prevent bias toward high-cardinality features

- The find-best-split algorithm is O(n × d × n log n) — evaluating all thresholds for all features at each node

- Pre-pruning (max_depth, min_samples_split, min_samples_leaf) stops growth early; post-pruning (cost-complexity pruning with ccp_alpha) grows fully then removes weak branches

- Decision trees have high variance — small changes in training data produce very different trees — this is the fundamental motivation for Random Forests and Gradient Boosting

- Feature importances measure the total impurity reduction attributed to each feature — they are predictive, not causal

- Decision trees require NO feature scaling — they are invariant to monotonic transformations of features

- The interpretability of decision trees makes them invaluable in regulated industries (healthcare, finance, legal) where model transparency is required

### Cheat Sheet

```py
# Scikit-learn Decision Tree
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor

# Classification
dt = DecisionTreeClassifier(
    criterion="gini",          # 'gini' or 'entropy'
    max_depth=5,               # Most important hyperparameter
    min_samples_split=10,      # Min samples to split a node
    min_samples_leaf=5,        # Min samples at each leaf
    max_features=None,         # Features per split ('sqrt', 'log2', int)
    class_weight="balanced",   # Handle class imbalance
    ccp_alpha=0.0,             # Post-pruning (tune this)
    random_state=42
)

# Regression
dt_reg = DecisionTreeRegressor(
    criterion="squared_error",  # MSE by default
    max_depth=5,
    random_state=42
)

# Fit, predict, score
dt.fit(X_train, y_train)
y_pred = dt.predict(X_test)
acc    = dt.score(X_test, y_test)

# Inspect
dt.get_depth()            # Tree depth
dt.get_n_leaves()         # Number of leaves
dt.feature_importances_   # Feature importance array

# Visualize
from sklearn.tree import export_text
print(export_text(dt, feature_names=feature_names))

# Hyperparameter tuning
from sklearn.model_selection import GridSearchCV
param_grid = {
    "max_depth":         [2, 3, 4, 5, None],
    "min_samples_split": [2, 5, 10, 20],
    "criterion":         ["gini", "entropy"],
}
grid = GridSearchCV(dt, param_grid, cv=5, scoring="accuracy")
grid.fit(X_train, y_train)

# Cost-complexity pruning
path      = dt.cost_complexity_pruning_path(X_train, y_train)
ccp_alphas = path.ccp_alphas  # Try these values in GridSearchCV

# Impurity measures
# Gini:    1 - Σ pₖ²
# Entropy: -Σ pₖ log₂(pₖ)
# MSE:     variance of y (regression)
# Gain:    parent_impurity - weighted_avg(children_impurity)
```

### Revision Notes

- Decision tree prediction: route sample from root to leaf via feature comparisons — O(depth) per prediction

- CART = binary splits only, Gini/MSE criterion, handles numerical and categorical (encoded) features

- Gini = 0 means pure (all one class) — this is optimal. Gini = 0.5 = maximum impurity (binary)

- Entropy = 0 means pure. Entropy = 1 bit = maximum impurity (binary). Computationally more expensive than Gini

- Gain Ratio = Information Gain / SplitInfo — C4.5 correction to prevent ID3 from preferring high-cardinality features

- Decision trees need NO feature scaling — split thresholds are relative, not absolute

- Decision trees handle missing values poorly — Scikit-learn requires imputation first

- High variance is the main weakness — single tree accuracy fluctuates with training data

- Feature importance = sum of (impurity reduction × fraction of samples) across all splits on that feature — normalized to sum to 1

- ccp_alpha is the post-pruning parameter — use cross-validation to find optimal value

- max_depth is the single most important hyperparameter — always tune it

### Further Reading

- An Introduction to Statistical Learning (ISLR) — Chapter 8: Tree-Based Methods

- The Elements of Statistical Learning — Chapter 9.2: CART

- Scikit-learn Decision Tree documentation: https://scikit-learn.org/stable/modules/tree.html

- Original CART paper: Breiman et al., Classification and Regression Trees (1984)

- C4.5 algorithm: Quinlan, C4.5: Programs for Machine Learning (1993)

- Interpretable Machine Learning (Molnar) — Chapter 4: Decision Trees: https://christophm.github.io/interpretable-ml-book/

### Assignment

Build a complete Customer Churn Prediction and Rule Extraction System for a telecom company.

Dataset: Generate a synthetic telecom churn dataset with 3,000 customers and the following features: account age (months), monthly charges, total charges, number of products subscribed, tech support calls (last 90 days), payment method (encoded 0–3), contract type (encoded 0=monthly, 1=yearly, 2=two-year), internet service type (encoded 0–2), has streaming TV (0/1), has online backup (0/1), and a churn label (1=churned in next 30 days).

Requirements:

- Create a realistic data generating process where churn probability is genuinely influenced by monthly charges, contract type, and number of tech support calls. Document your data generation logic.

- Train a decision tree optimized for recall — the cost of missing a churning customer (false negative) is three times higher than the cost of a false positive (unnecessary retention offer). Encode this asymmetry using class weights or a custom scoring function.

- Find the optimal max_depth using 5-fold stratified cross-validation. Plot the bias-variance tradeoff curve (train recall, validation recall, and tree depth on a single chart) for depths 1 through 15.

- Extract the top 5 highest-risk customer segments as plain-English rules. For each segment, state: the rules that define it, the churn rate in training data, the estimated number of customers it covers, and the recommended retention action.

- Implement a simple cost-benefit analysis: given that a retention offer costs $50 and saves $200 in expected lifetime value, and using the model's confusion matrix, calculate the expected net financial impact of deploying the model on a cohort of 10,000 customers versus no model (contact everyone) versus no action (contact no one).

Checkpoint

Current position: Part 7 → Chapter 43 Complete

Next: Part 7 → Chapter 44: Random Forest

Type Continue to proceed to Chapter 44.

