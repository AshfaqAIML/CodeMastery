---
lesson_id: AIML-ENGINEER-CH03-L11
title: "Model Evaluation"
chapter_id: AIML-ENGINEER-CH03
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 45
order: 11
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-35-model-evaluation"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Model Evaluation

### Learning Objectives

By the end of this chapter you will be able to:

- Design a rigorous train/validation/test split strategy for any dataset

- Implement and interpret all major cross-validation techniques

- Calculate, interpret, and choose between every classification metric

- Calculate and interpret every regression metric

- Build and analyze a confusion matrix at a deep level

- Understand model calibration and reliability diagrams

- Select the right evaluation metric for any business problem

- Answer model evaluation interview questions with precision

### Introduction

Building a model is the easy part. Knowing whether your model is actually good — and good in a way that matters for the real problem — is where most ML engineers fall short.

Evaluation is not just computing accuracy at the end. It is a discipline. It determines how you split your data, which metrics you report, whether your reported numbers are trustworthy, and whether your model will actually perform as expected when deployed. A model that reports 97% accuracy on a fraud detection problem might be completely useless if 97% of transactions are legitimate and the model just predicts "not fraud" for everything.

Every technical interview at every serious AI company will test your understanding of evaluation. It is one of the most revealing topics because it exposes whether a candidate can think critically about their own work. This chapter makes you the person in the room who asks the right questions about evaluation — and knows the answers.

### Train, Validation, and Test Split

### Why We Split Data

A model evaluated on the same data it was trained on will appear far better than it actually is. The model has memorized the training data, including its noise. To estimate how a model will perform on new, unseen data — which is the only thing that matters in production — we must evaluate it on data it has never seen.

### The Three-Way Split

```py
All Available Data
        │
        ├── Training Set (60–70%)
        │   Used to fit model parameters
        │
        ├── Validation Set (15–20%)
        │   Used to tune hyperparameters and select models
        │   (touched many times during development)
        │
        └── Test Set (15–20%)
            Used for final, honest performance estimate
            TOUCHED EXACTLY ONCE — at the very end
 import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
import warnings
warnings.filterwarnings("ignore")

def create_three_way_split(X, y,
                            val_size: float = 0.15,
                            test_size: float = 0.15,
                            random_state: int = 42,
                            stratify: bool = True):
    """
    Create a proper three-way stratified split.

    Stratification ensures the class distribution is preserved
    in all three splits — critical for imbalanced datasets.

    Args:
        X: Feature matrix
        y: Target vector
        val_size: Fraction for validation set
        test_size: Fraction for test set
        random_state: Reproducibility seed
        stratify: Maintain class distribution across splits

    Returns:
        X_train, X_val, X_test, y_train, y_val, y_test
    """
    strat = y if stratify else None

    # First split: separate test set
    X_temp, X_test, y_temp, y_test = train_test_split(
        X, y,
        test_size=test_size,
        random_state=random_state,
        stratify=strat
    )

    # Second split: separate validation from remaining
    # Adjust val_size relative to the remaining data
    val_size_adjusted = val_size / (1 - test_size)
    strat_temp = y_temp if stratify else None

    X_train, X_val, y_train, y_val = train_test_split(
        X_temp, y_temp,
        test_size=val_size_adjusted,
        random_state=random_state,
        stratify=strat_temp
    )

    # Verify split proportions
    total = len(X)
    print(f"Split Summary (n={total:,}):")
    print(f"  Training:   {len(X_train):5,} ({len(X_train)/total:.1%})")
    print(f"  Validation: {len(X_val):5,} ({len(X_val)/total:.1%})")
    print(f"  Test:       {len(X_test):5,} ({len(X_test)/total:.1%})")

    if stratify:
        print(f"\nClass distribution check:")
        for split_name, y_split in [("Train", y_train),
                                      ("Val",   y_val),
                                      ("Test",  y_test)]:
            dist = pd.Series(y_split).value_counts(normalize=True)
            dist_str = "  ".join(f"class {k}: {v:.1%}"
                                  for k, v in sorted(dist.items()))
            print(f"  {split_name}: {dist_str}")

    return X_train, X_val, X_test, y_train, y_val, y_test


# ─── Generate synthetic dataset ────────────────────────────────

np.random.seed(42)
n = 3000
X_raw = pd.DataFrame({
    "age":          np.random.randint(18, 70, n),
    "tenure":       np.random.randint(1, 60, n),
    "spend":        np.random.lognormal(4.5, 0.5, n),
    "calls":        np.random.poisson(1.5, n),
    "contract":     np.random.choice([0, 1], n, p=[0.4, 0.6]),
    "satisfaction": np.random.randint(1, 6, n)
})
# Imbalanced target: 20% churn
churn_prob = (
    0.05
    + 0.2 * (X_raw["satisfaction"] <= 2).astype(float)
    + 0.15 * (X_raw["calls"] > 3).astype(float)
    + 0.2 * (1 - X_raw["contract"])
    + np.random.normal(0, 0.05, n)
).clip(0, 1)

y_raw = (np.random.random(n) < churn_prob).astype(int)

X_train, X_val, X_test, y_train, y_val, y_test = create_three_way_split(
    X_raw, y_raw, stratify=True
)
```

### The Golden Rule of Evaluation

```py
# The test set is sacred. Violating this is one of the most
# common and damaging mistakes in applied ML.

class TestSetGuardian:
    """
    Enforces the rule that the test set is used exactly once.
    Used in professional ML codebases to prevent accidental test-set peeking.
    """

    def __init__(self, X_test, y_test):
        self._X_test = X_test
        self._y_test = y_test
        self._used = False
        self._use_count = 0

    def evaluate_final_model(self, model, metric_fn) -> float:
        """
        Evaluate the final selected model on the test set.
        Logs a warning if called more than once.
        """
        self._use_count += 1

        if self._use_count > 1:
            print(f"⚠ WARNING: Test set has been used {self._use_count} times.")
            print("  Every additional use inflates reported performance.")
            print("  Your test-set estimate is no longer honest.")

        self._used = True
        y_pred = model.predict(self._X_test)
        score = metric_fn(self._y_test, y_pred)

        print(f"Final test evaluation #{self._use_count}: {score:.4f}")
        return score

    @property
    def times_used(self):
        return self._use_count
```

### Temporal Splits for Time-Series Data

Standard random splitting destroys temporal ordering — you end up training on future data to predict the past, which is data leakage.

```py
def temporal_train_val_test_split(df: pd.DataFrame,
                                   date_col: str,
                                   val_months: int = 2,
                                   test_months: int = 2) -> dict:
    """
    Time-aware split that respects temporal ordering.
    Train → Validation → Test in chronological order.
    No future data leaks into past predictions.
    """
    df = df.sort_values(date_col).reset_index(drop=True)
    dates = pd.to_datetime(df[date_col])

    max_date  = dates.max()
    test_start = max_date - pd.DateOffset(months=test_months)
    val_start  = test_start - pd.DateOffset(months=val_months)

    train_mask = dates < val_start
    val_mask   = (dates >= val_start) & (dates < test_start)
    test_mask  = dates >= test_start

    print(f"Temporal Split:")
    print(f"  Train:      {dates[train_mask].min().date()} → "
          f"{dates[train_mask].max().date()} "
          f"({train_mask.sum():,} samples)")
    print(f"  Validation: {dates[val_mask].min().date()} → "
          f"{dates[val_mask].max().date()} "
          f"({val_mask.sum():,} samples)")
    print(f"  Test:       {dates[test_mask].min().date()} → "
          f"{dates[test_mask].max().date()} "
          f"({test_mask.sum():,} samples)")

    return {
        "train": df[train_mask],
        "val":   df[val_mask],
        "test":  df[test_mask]
    }
```

### Cross-Validation

A single train/validation split gives one estimate of performance — which may be lucky or unlucky depending on which samples ended up in which split. Cross-validation averages over multiple splits to give a more reliable estimate.

### K-Fold Cross-Validation

```py
from sklearn.model_selection import (
    KFold, StratifiedKFold, LeaveOneOut,
    cross_val_score, cross_validate
)
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score,
    f1_score, roc_auc_score
)
import time

def comprehensive_cross_validation(model, X, y,
                                    cv: int = 5,
                                    task: str = "classification") -> dict:
    """
    Run cross-validation with multiple metrics simultaneously.
    Returns mean and std for each metric across folds.
    """
    if task == "classification":
        scoring = {
            "accuracy":  "accuracy",
            "precision": "precision_weighted",
            "recall":    "recall_weighted",
            "f1":        "f1_weighted",
            "auc_roc":   "roc_auc"
        }
        cv_strategy = StratifiedKFold(n_splits=cv,
                                       shuffle=True,
                                       random_state=42)
    else:
        scoring = {
            "r2":   "r2",
            "mae":  "neg_mean_absolute_error",
            "mse":  "neg_mean_squared_error",
            "rmse": "neg_root_mean_squared_error"
        }
        cv_strategy = KFold(n_splits=cv,
                             shuffle=True,
                             random_state=42)

    start = time.time()
    cv_results = cross_validate(
        model, X, y,
        cv=cv_strategy,
        scoring=scoring,
        return_train_score=True,
        n_jobs=-1
    )
    elapsed = time.time() - start

    print(f"\nCross-Validation Results ({cv}-Fold, {elapsed:.2f}s)")
    print("=" * 60)
    print(f"{'Metric':<20} {'Train':>12} {'Val':>12} {'Gap':>10}")
    print("-" * 60)

    summary = {}
    for metric_key in scoring:
        test_key  = f"test_{metric_key}"
        train_key = f"train_{metric_key}"

        test_scores  = cv_results[test_key]
        train_scores = cv_results[train_key]

        # Handle negated metrics (sklearn negates minimization metrics)
        if metric_key in ("mae", "mse", "rmse"):
            test_scores  = -test_scores
            train_scores = -train_scores

        test_mean  = test_scores.mean()
        test_std   = test_scores.std()
        train_mean = train_scores.mean()
        gap = train_mean - test_mean

        print(f"{metric_key:<20} {train_mean:>8.4f}     "
              f"{test_mean:>6.4f}±{test_std:.4f}  "
              f"{gap:>+8.4f}")

        summary[metric_key] = {
            "train_mean": round(train_mean, 4),
            "val_mean":   round(test_mean, 4),
            "val_std":    round(test_std, 4),
            "gap":        round(gap, 4)
        }

    return summary


# Run cross-validation on our dataset
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler",  StandardScaler()),
    ("model",   RandomForestClassifier(n_estimators=100,
                                        random_state=42,
                                        n_jobs=-1))
])

cv_summary = comprehensive_cross_validation(
    pipeline, X_train, y_train,
    cv=5, task="classification"
)
```

### Stratified K-Fold — Why It Matters for Imbalanced Data

```py
def demonstrate_stratification_importance(X, y, k: int = 5):
    """
    Shows why StratifiedKFold is critical for imbalanced datasets.
    Regular KFold can create folds with wildly different class distributions.
    """
    print("Effect of Stratification on Class Balance Across Folds")
    print("=" * 60)

    # Without stratification
    print("\nRegular KFold (no stratification):")
    kf = KFold(n_splits=k, shuffle=True, random_state=42)
    for fold, (_, val_idx) in enumerate(kf.split(X, y), 1):
        y_val_fold = np.array(y)[val_idx]
        churn_rate = y_val_fold.mean()
        print(f"  Fold {fold}: churn rate = {churn_rate:.1%} "
              f"({'⚠ Skewed' if abs(churn_rate - y.mean()) > 0.05 else '✓ OK'})")

    # With stratification
    print("\nStratifiedKFold (maintains class distribution):")
    skf = StratifiedKFold(n_splits=k, shuffle=True, random_state=42)
    for fold, (_, val_idx) in enumerate(skf.split(X, y), 1):
        y_val_fold = np.array(y)[val_idx]
        churn_rate = y_val_fold.mean()
        print(f"  Fold {fold}: churn rate = {churn_rate:.1%} "
              f"({'⚠ Skewed' if abs(churn_rate - y.mean()) > 0.05 else '✓ OK'})")

    print(f"\nOverall churn rate: {np.array(y).mean():.1%}")
    print("StratifiedKFold keeps every fold close to this rate.")

demonstrate_stratification_importance(X_train, y_train)
```

### Leave-One-Out Cross-Validation

```py
def when_to_use_loo(n_samples: int) -> str:
    """
    Leave-One-Out: each sample is its own validation set.
    Trains n models — extremely expensive but maximally data-efficient.
    """
    cost_estimate = n_samples  # n model fits

    if n_samples <= 100:
        return (f"LOO appropriate for n={n_samples}. "
                f"Cost: {cost_estimate} model fits. "
                f"Maximum data efficiency for tiny datasets.")
    elif n_samples <= 1000:
        return (f"LOO feasible for n={n_samples} if model is fast. "
                f"Consider 10-Fold CV as cheaper alternative.")
    else:
        return (f"LOO NOT recommended for n={n_samples}. "
                f"Use 5-Fold or 10-Fold CV instead. "
                f"LOO would require {cost_estimate:,} model fits.")

for n in [50, 500, 5000, 50000]:
    print(when_to_use_loo(n))
```

### Cross-Validation Strategy Selection Guide

```py
CV_STRATEGY_GUIDE = {
    "Standard Classification (balanced)": {
        "strategy": "StratifiedKFold(n_splits=5)",
        "why": "Preserves class distribution, fast, reliable"
    },
    "Imbalanced Classification": {
        "strategy": "StratifiedKFold(n_splits=10)",
        "why": "More folds gives richer minority class representation per fold"
    },
    "Regression": {
        "strategy": "KFold(n_splits=5, shuffle=True)",
        "why": "No stratification needed for continuous targets"
    },
    "Time Series": {
        "strategy": "TimeSeriesSplit(n_splits=5)",
        "why": "Respects temporal ordering — never train on future data"
    },
    "Very Small Dataset (n < 100)": {
        "strategy": "LeaveOneOut()",
        "why": "Maximizes training data per fold"
    },
    "Group Data (patient ID, user ID)": {
        "strategy": "GroupKFold(n_splits=5)",
        "why": "Keeps all samples from one group together to prevent leakage"
    },
    "Hyperparameter Tuning": {
        "strategy": "StratifiedKFold(n_splits=3) inside GridSearchCV",
        "why": "Faster than 5-fold when running many combinations"
    }
}

print("Cross-Validation Strategy Guide:")
for scenario, info in CV_STRATEGY_GUIDE.items():
    print(f"\n  {scenario}")
    print(f"    Use:  {info['strategy']}")
    print(f"    Why:  {info['why']}")
```

### Classification Metrics

### The Confusion Matrix

Every classification metric is derived from the confusion matrix. Understanding it deeply unlocks all other metrics.

```py
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
import numpy as np

def explain_confusion_matrix(y_true, y_pred,
                               class_names: list = None) -> dict:
    """
    Compute and explain every cell of the confusion matrix.

    For binary classification:
    ┌─────────────────────────────────────────────┐
    │              Predicted                       │
    │          Negative    Positive                │
    │ Actual                                       │
    │ Negative   TN           FP  (Type I Error)  │
    │ Positive   FN           TP                  │
    │            (Type II Error)                  │
    └─────────────────────────────────────────────┘
    """
    cm = confusion_matrix(y_true, y_pred)

    if cm.shape == (2, 2):
        tn, fp, fn, tp = cm.ravel()

        # Core counts
        print("Confusion Matrix Breakdown:")
        print(f"  True Negatives  (TN): {tn:4d}  — correctly predicted NOT churn")
        print(f"  False Positives (FP): {fp:4d}  — predicted churn, actually not (Type I Error)")
        print(f"  False Negatives (FN): {fn:4d}  — predicted not churn, actually churn (Type II Error)")
        print(f"  True Positives  (TP): {tp:4d}  — correctly predicted churn")
        print(f"\n  Total:  {tn+fp+fn+tp}")
        print(f"  Correct: {tn+tp} ({(tn+tp)/(tn+fp+fn+tp):.1%})")
        print(f"  Wrong:   {fp+fn} ({(fp+fn)/(tn+fp+fn+tp):.1%})")

        return {"tn": tn, "fp": fp, "fn": fn, "tp": tp}

    else:
        print(f"Multi-class confusion matrix ({cm.shape[0]} classes):")
        if class_names:
            df_cm = pd.DataFrame(cm, index=class_names, columns=class_names)
            print(df_cm)
        else:
            print(cm)
        return {"confusion_matrix": cm}


# Train model and get predictions for metric demonstrations
pipeline.fit(X_train, y_train)
y_val_pred = pipeline.predict(X_val)
y_val_prob = pipeline.predict_proba(X_val)[:, 1]

print("=" * 55)
cm_data = explain_confusion_matrix(y_val, y_val_pred)
```

### Accuracy

```py
def compute_accuracy(tn, fp, fn, tp) -> float:
    """
    Accuracy = (TP + TN) / Total
    The fraction of all predictions that are correct.

    WHEN TO USE:   Balanced datasets where all errors are equally costly
    WHEN NOT:      Imbalanced datasets — a model predicting all-negative
                   achieves high accuracy trivially
    """
    total = tn + fp + fn + tp
    accuracy = (tp + tn) / total

    print(f"\nAccuracy: {accuracy:.4f} ({accuracy:.1%})")
    print(f"  ({tp} + {tn}) / {total} = {accuracy:.4f}")

    # Baseline comparison
    majority_baseline = max(tn + fp, fn + tp) / total
    print(f"  Majority class baseline: {majority_baseline:.4f}")
    print(f"  Improvement over baseline: {accuracy - majority_baseline:+.4f}")

    return accuracy

accuracy = compute_accuracy(**cm_data)
```

### Precision

```py
def compute_precision(tn, fp, fn, tp) -> float:
    """
    Precision = TP / (TP + FP)
    Of all the times we predicted POSITIVE, how often were we right?

    Precision answers: "Can we trust a positive prediction?"

    HIGH PRECISION CRITICAL WHEN:
    - False positives are very costly
    - Example: Cancer surgery — only operate when very confident
    - Example: Spam filter — don't want to block legitimate emails
    - Example: Fraud alert to law enforcement — don't want false accusations

    LOW PRECISION IS ACCEPTABLE WHEN:
    - False positives are cheap and humans can verify
    - Example: Spam pre-filter before human review
    """
    if tp + fp == 0:
        print("Precision: undefined (no positive predictions)")
        return 0.0

    precision = tp / (tp + fp)
    print(f"\nPrecision: {precision:.4f} ({precision:.1%})")
    print(f"  TP / (TP + FP) = {tp} / ({tp} + {fp}) = {precision:.4f}")
    print(f"  Interpretation: When we predict churn, we are right "
          f"{precision:.1%} of the time")
    print(f"  False Discovery Rate (FDR): {1-precision:.1%} "
          f"({fp} false alarms per {tp+fp} alerts)")
    return precision

precision = compute_precision(**cm_data)
```

### Recall (Sensitivity / True Positive Rate)

```py
def compute_recall(tn, fp, fn, tp) -> float:
    """
    Recall = TP / (TP + FN)
    Of all actual POSITIVES, how many did we correctly identify?

    Recall answers: "Are we finding all the positives?"

    HIGH RECALL CRITICAL WHEN:
    - False negatives are very costly — missing a positive is dangerous
    - Example: Cancer screening — must catch all cancer cases
    - Example: Fraud detection — must catch all fraud transactions
    - Example: Network intrusion — must detect all attacks
    - Example: COVID testing — must catch all infected patients

    THE PRECISION-RECALL TRADEOFF:
    Lowering the classification threshold increases recall but decreases precision.
    Raising the threshold increases precision but decreases recall.
    Business requirements determine the right balance.
    """
    if tp + fn == 0:
        print("Recall: undefined (no actual positives)")
        return 0.0

    recall = tp / (tp + fn)
    miss_rate = fn / (tp + fn)   # Also called False Negative Rate

    print(f"\nRecall (Sensitivity): {recall:.4f} ({recall:.1%})")
    print(f"  TP / (TP + FN) = {tp} / ({tp} + {fn}) = {recall:.4f}")
    print(f"  Interpretation: We caught {recall:.1%} of all actual churn cases")
    print(f"  Miss Rate (FNR): {miss_rate:.1%} "
          f"({fn} churners missed out of {tp+fn} total)")
    return recall

recall = compute_recall(**cm_data)
```

### F1 Score

```py
def compute_f1(precision: float, recall: float) -> float:
    """
    F1 = 2 × (Precision × Recall) / (Precision + Recall)
    Harmonic mean of precision and recall.

    WHY HARMONIC MEAN (not arithmetic mean)?
    Arithmetic mean is lenient — (0.9 + 0.1) / 2 = 0.5 looks okay
    Harmonic mean is strict  — 2*(0.9*0.1)/(0.9+0.1) = 0.18 reveals the problem
    A model must be good at BOTH precision AND recall to score high F1.

    WHEN TO USE F1:
    - Imbalanced datasets where both precision and recall matter
    - When you need a single number that balances both
    - When false positives and false negatives have similar costs

    F-Beta generalizes F1:
    - F-Beta = (1+β²) × (P × R) / (β²×P + R)
    - β > 1: weights recall higher (catching positives more important)
    - β < 1: weights precision higher (avoiding false alarms more important)
    - β = 2 (F2): recall twice as important as precision
    - β = 0.5 (F0.5): precision twice as important as recall
    """
    if precision + recall == 0:
        return 0.0

    f1 = 2 * (precision * recall) / (precision + recall)

    print(f"\nF1 Score: {f1:.4f}")
    print(f"  2 × ({precision:.4f} × {recall:.4f}) / "
          f"({precision:.4f} + {recall:.4f}) = {f1:.4f}")

    # F-beta family
    for beta in [0.5, 1.0, 2.0]:
        fb = (1 + beta**2) * precision * recall / (beta**2 * precision + recall + 1e-10)
        emphasis = ("precision twice important" if beta < 1 else
                    "balanced" if beta == 1 else
                    "recall twice important")
        print(f"  F{beta} = {fb:.4f}  ({emphasis})")

    return f1

f1 = compute_f1(precision, recall)
```

### AUC-ROC — Area Under the ROC Curve

```py
from sklearn.metrics import roc_curve, auc, roc_auc_score

def compute_and_explain_auc_roc(y_true, y_prob) -> float:
    """
    ROC Curve: plots TPR vs FPR at all possible thresholds.
    AUC-ROC: area under the ROC curve.

    AUC-ROC interpretation:
    - 1.0 = perfect classifier
    - 0.5 = random classifier (diagonal line)
    - 0.0 = perfectly wrong classifier (worse than random)

    PROBABILISTIC INTERPRETATION:
    AUC-ROC = probability that the model ranks a random positive
    higher than a random negative.

    THRESHOLD-INDEPENDENT:
    Unlike accuracy/precision/recall, AUC-ROC evaluates the model
    across ALL possible thresholds, not just the default 0.5.
    This makes it ideal for comparing models independent of threshold choice.

    WHEN TO USE AUC-ROC:
    - Comparing models during development (threshold-independent)
    - When the class balance may shift in production
    - Binary classification problems generally

    LIMITATIONS:
    - Not interpretable for multi-class without averaging
    - Can be misleading under extreme class imbalance
      (use AUC-PR instead for highly imbalanced data)
    """
    fpr, tpr, thresholds = roc_curve(y_true, y_prob)
    auc_score = auc(fpr, tpr)

    print(f"\nAUC-ROC: {auc_score:.4f}")
    print(f"  Interpretation: The model correctly ranks a random positive")
    print(f"  above a random negative {auc_score:.1%} of the time")

    if auc_score >= 0.90:
        grade = "Excellent"
    elif auc_score >= 0.80:
        grade = "Good"
    elif auc_score >= 0.70:
        grade = "Fair"
    elif auc_score >= 0.60:
        grade = "Poor"
    else:
        grade = "Worse than random — check for target leakage or bugs"

    print(f"  Grade: {grade}")

    # Key threshold analysis
    print(f"\n  ROC Curve Key Points (sample thresholds):")
    print(f"  {'Threshold':<12} {'TPR (Recall)':<16} {'FPR':<12} {'Specificity'}")
    step = max(1, len(thresholds) // 8)
    for i in range(0, len(thresholds), step):
        specificity = 1 - fpr[i]
        print(f"  {thresholds[i]:<12.3f} {tpr[i]:<16.3f} "
              f"{fpr[i]:<12.3f} {specificity:.3f}")

    return auc_score


auc_roc = compute_and_explain_auc_roc(y_val, y_val_prob)
```

### Precision-Recall Curve and AUC-PR

```py
from sklearn.metrics import precision_recall_curve, average_precision_score

def compute_pr_curve(y_true, y_prob) -> float:
    """
    Precision-Recall Curve and Average Precision.

    WHY PR CURVE OVER ROC FOR IMBALANCED DATA:
    With extreme imbalance (e.g. 1% positive class), a model can achieve
    high AUC-ROC by correctly classifying the majority negative class well,
    while completely failing on the minority positive class.

    The PR curve focuses exclusively on the positive class:
    - Precision: quality of positive predictions
    - Recall: coverage of actual positives

    AVERAGE PRECISION (AP):
    Weighted mean of precision at each recall threshold.
    Equivalent to area under the PR curve.
    A random classifier has AP = prevalence (e.g., 0.20 for 20% positive).
    """
    precision_vals, recall_vals, thresholds = precision_recall_curve(
        y_true, y_prob
    )
    ap_score = average_precision_score(y_true, y_prob)
    baseline_ap = y_true.mean()   # Random classifier baseline

    print(f"\nAverage Precision (AUC-PR): {ap_score:.4f}")
    print(f"  Random classifier baseline: {baseline_ap:.4f}")
    print(f"  Lift over random: {ap_score / baseline_ap:.2f}x")
    print(f"  Interpretation: Precision averaged across all recall levels")

    # Find optimal threshold (max F1 on PR curve)
    f1_scores = (2 * precision_vals[:-1] * recall_vals[:-1] /
                 (precision_vals[:-1] + recall_vals[:-1] + 1e-10))
    optimal_idx = np.argmax(f1_scores)
    optimal_threshold = thresholds[optimal_idx]

    print(f"\n  Optimal threshold (max F1): {optimal_threshold:.3f}")
    print(f"  At this threshold:")
    print(f"    Precision: {precision_vals[optimal_idx]:.4f}")
    print(f"    Recall:    {recall_vals[optimal_idx]:.4f}")
    print(f"    F1:        {f1_scores[optimal_idx]:.4f}")

    return ap_score


ap = compute_pr_curve(y_val, y_val_prob)
```

### Specificity and Other Derived Metrics

```py
def compute_all_binary_metrics(y_true, y_pred, y_prob=None) -> dict:
    """
    Comprehensive binary classification metric report.
    Computes every metric from the confusion matrix.
    """
    cm = confusion_matrix(y_true, y_pred)
    tn, fp, fn, tp = cm.ravel()
    total = tn + fp + fn + tp

    metrics = {
        # Core counts
        "TP": tp, "TN": tn, "FP": fp, "FN": fn,

        # Accuracy family
        "Accuracy":    (tp + tn) / total,

        # Positive class metrics
        "Precision":   tp / (tp + fp) if (tp + fp) > 0 else 0,
        "Recall (TPR)": tp / (tp + fn) if (tp + fn) > 0 else 0,
        "F1":          0,  # Computed below

        # Negative class metrics
        "Specificity (TNR)": tn / (tn + fp) if (tn + fp) > 0 else 0,
        "FPR":         fp / (fp + tn) if (fp + tn) > 0 else 0,
        "FNR":         fn / (fn + tp) if (fn + tp) > 0 else 0,

        # Combined
        "Balanced Accuracy": 0,   # Computed below
        "MCC":               0,   # Computed below
    }

    prec = metrics["Precision"]
    rec  = metrics["Recall (TPR)"]
    metrics["F1"] = (2 * prec * rec / (prec + rec)
                     if (prec + rec) > 0 else 0)

    metrics["Balanced Accuracy"] = (metrics["Recall (TPR)"] +
                                    metrics["Specificity (TNR)"]) / 2

    # Matthews Correlation Coefficient — excellent for imbalanced data
    # MCC = +1: perfect, 0: random, -1: perfectly wrong
    denom = np.sqrt((tp+fp) * (tp+fn) * (tn+fp) * (tn+fn))
    metrics["MCC"] = (tp*tn - fp*fn) / denom if denom > 0 else 0

    if y_prob is not None:
        metrics["AUC-ROC"] = roc_auc_score(y_true, y_prob)
        metrics["AUC-PR"]  = average_precision_score(y_true, y_prob)

    print("\nComplete Binary Classification Metrics:")
    print("=" * 50)
    for metric, value in metrics.items():
        if metric in ("TP", "TN", "FP", "FN"):
            print(f"  {metric:<22}: {value:>6d}")
        else:
            print(f"  {metric:<22}: {value:>8.4f}")

    return metrics

all_metrics = compute_all_binary_metrics(y_val, y_val_pred, y_val_prob)
```

### Multi-class Averaging Strategies

```py
from sklearn.metrics import classification_report

def explain_multiclass_averaging():
    """
    When you have more than 2 classes, metrics like precision, recall, and F1
    must be averaged across classes. The averaging strategy matters enormously,
    especially for imbalanced multi-class problems.
    """

    averaging_strategies = {
        "macro": {
            "formula": "Unweighted average across all classes",
            "meaning": "Treats all classes equally regardless of size",
            "use_when": "Every class is equally important",
            "sensitive_to_imbalance": True,
            "example": "Rare disease classification — all diseases matter equally"
        },
        "weighted": {
            "formula": "Weighted average by class support (sample count)",
            "meaning": "Larger classes contribute more to the average",
            "use_when": "Class sizes reflect their real-world prevalence",
            "sensitive_to_imbalance": False,
            "example": "General document classification"
        },
        "micro": {
            "formula": "Aggregate TP/FP/FN across all classes then compute",
            "meaning": "Gives more weight to frequent classes",
            "use_when": "Overall per-sample performance matters",
            "sensitive_to_imbalance": False,
            "example": "Multi-label classification"
        },
        "none / per-class": {
            "formula": "Report metric separately per class",
            "meaning": "Full granularity — see performance on each class",
            "use_when": "Need to understand class-specific failures",
            "sensitive_to_imbalance": "N/A — shows reality",
            "example": "Production monitoring, error analysis"
        }
    }

    print("Multi-class Metric Averaging Strategies:")
    print("=" * 60)
    for strategy, info in averaging_strategies.items():
        print(f"\n  {strategy.upper()}")
        for k, v in info.items():
            print(f"    {k:<25}: {v}")


explain_multiclass_averaging()
```

### Regression Metrics

```py
from sklearn.metrics import (
    mean_absolute_error, mean_squared_error,
    r2_score, mean_absolute_percentage_error
)
from sklearn.datasets import make_regression
from sklearn.linear_model import Ridge

# Generate regression data
X_r, y_r = make_regression(n_samples=1000, n_features=10,
                             noise=25, random_state=42)
X_r_train, X_r_test, y_r_train, y_r_test = train_test_split(
    X_r, y_r, test_size=0.2, random_state=42
)

reg_model = Ridge(alpha=1.0)
reg_model.fit(X_r_train, y_r_train)
y_r_pred = reg_model.predict(X_r_test)


def compute_regression_metrics(y_true: np.ndarray,
                                 y_pred: np.ndarray,
                                 target_name: str = "target") -> dict:
    """
    Comprehensive regression metric report with intuitive explanations.
    """
    n = len(y_true)
    residuals = y_true - y_pred

    mae  = mean_absolute_error(y_true, y_pred)
    mse  = mean_squared_error(y_true, y_pred)
    rmse = np.sqrt(mse)
    r2   = r2_score(y_true, y_pred)

    # Adjusted R²: penalizes for number of features
    # Always use Adjusted R² when comparing models with different feature counts
    n_features = 10   # Set this to your actual feature count
    adj_r2 = 1 - (1 - r2) * (n - 1) / (n - n_features - 1)

    # MAPE: mean absolute percentage error
    # Warning: blows up when y_true contains zeros
    nonzero_mask = y_true != 0
    mape = np.mean(np.abs(residuals[nonzero_mask] /
                           y_true[nonzero_mask])) * 100

    target_std = y_true.std()
    target_mean = y_true.mean()

    print(f"\nRegression Metrics for '{target_name}':")
    print("=" * 55)

    # MAE
    print(f"\n  MAE  (Mean Absolute Error):      {mae:.4f}")
    print(f"    Average absolute difference between prediction and truth")
    print(f"    On average, predictions are off by {mae:.2f} units")
    print(f"    Relative to target std ({target_std:.2f}): "
          f"{mae/target_std:.1%}")
    print(f"    Robust to outliers (uses absolute, not squared error)")

    # MSE
    print(f"\n  MSE  (Mean Squared Error):       {mse:.4f}")
    print(f"    Squares errors — penalizes large errors heavily")
    print(f"    Not in original units (hard to interpret directly)")
    print(f"    Sensitive to outliers")

    # RMSE
    print(f"\n  RMSE (Root Mean Squared Error):  {rmse:.4f}")
    print(f"    Square root of MSE — back in original units")
    print(f"    Penalizes large errors more than MAE")
    print(f"    On average, predictions are off by ~{rmse:.2f} units")
    print(f"    RMSE > MAE always — gap indicates outlier sensitivity")
    print(f"    RMSE/MAE ratio: {rmse/mae:.2f} "
          f"({'Large outlier impact' if rmse/mae > 1.5 else 'Moderate'})")

    # R²
    print(f"\n  R²   (Coefficient of Determination): {r2:.4f}")
    print(f"    Fraction of target variance explained by model")
    print(f"    Range: (-∞, 1]. Perfect=1, Baseline=0, Negative=worse than mean")
    print(f"    Interpretation: Model explains {r2:.1%} of variance in {target_name}")
    if r2 < 0:
        print(f"    ⚠ Negative R²: model is worse than predicting the mean!")

    # Adjusted R²
    print(f"\n  Adj-R² (Adjusted R²):            {adj_r2:.4f}")
    print(f"    Penalizes adding features that don't improve the model")
    print(f"    Use when comparing models with different feature counts")
    print(f"    R² - Adj-R² gap: {r2 - adj_r2:.4f} "
          f"({'Significant feature penalty' if r2 - adj_r2 > 0.01 else 'Small'})")

    # MAPE
    print(f"\n  MAPE (Mean Absolute Percentage Error): {mape:.2f}%")
    print(f"    Average percentage error — scale-independent")
    print(f"    ⚠ Undefined when target contains zeros")

    # Residual analysis
    print(f"\n  Residual Analysis:")
    print(f"    Mean residual:   {residuals.mean():.4f} "
          f"({'Good' if abs(residuals.mean()) < 0.01 * target_std else '⚠ Systematic bias'})")
    print(f"    Residual std:    {residuals.std():.4f}")
    print(f"    Max overpredict: {residuals.min():.4f}")
    print(f"    Max underpredict:{residuals.max():.4f}")

    return {
        "MAE": mae, "MSE": mse, "RMSE": rmse,
        "R2": r2, "Adj_R2": adj_r2, "MAPE": mape
    }


reg_metrics = compute_regression_metrics(y_r_test, y_r_pred, "house_price")
```

### Choosing the Right Regression Metric

```py
REGRESSION_METRIC_GUIDE = {
    "MAE": {
        "formula": "mean(|y_true - y_pred|)",
        "units": "Same as target",
        "outlier_sensitive": "No — treats all errors equally",
        "use_when": [
            "Outliers in the data and you don't want to over-penalize them",
            "Target has a heavy-tailed distribution",
            "Interpretability matters (MAE = average error in original units)"
        ],
        "avoid_when": ["Large errors are especially costly"]
    },
    "RMSE": {
        "formula": "sqrt(mean((y_true - y_pred)²))",
        "units": "Same as target",
        "outlier_sensitive": "Yes — squares errors",
        "use_when": [
            "Large errors should be penalized more than small ones",
            "Gaussian error distribution is assumed",
            "Comparing models trained with MSE loss (mathematically consistent)"
        ],
        "avoid_when": ["Dataset has many outliers"]
    },
    "R²": {
        "formula": "1 - SS_res / SS_tot",
        "units": "Unitless (proportion of variance explained)",
        "outlier_sensitive": "Yes",
        "use_when": [
            "Comparing models trained on same dataset",
            "Explaining model quality to non-technical stakeholders"
        ],
        "avoid_when": [
            "Comparing across different datasets",
            "Small datasets (can be misleading)"
        ]
    },
    "MAPE": {
        "formula": "mean(|y_true - y_pred| / |y_true|) × 100",
        "units": "Percentage",
        "outlier_sensitive": "Moderate",
        "use_when": [
            "Scale-independent comparison across different targets",
            "Business-friendly percentage error reporting"
        ],
        "avoid_when": ["Target contains zeros or near-zeros"]
    }
}

print("Regression Metric Selection Guide:")
for metric, info in REGRESSION_METRIC_GUIDE.items():
    print(f"\n  {metric}: {info['formula']}")
    print(f"    Outlier sensitivity: {info['outlier_sensitive']}")
    print(f"    Use when: {info['use_when'][0]}")
```

### Model Calibration

A model is calibrated if its predicted probabilities match the actual observed frequencies. A well-calibrated model that predicts 80% churn probability should be correct about 80% of the time.

```py
from sklearn.calibration import calibration_curve, CalibratedClassifierCV

def assess_calibration(y_true, y_prob, model_name: str = "Model",
                        n_bins: int = 10) -> dict:
    """
    Assess model calibration using reliability diagrams.

    A perfectly calibrated model lies on the diagonal line
    where predicted probability = observed frequency.

    OVERCONFIDENT: Predicted probability > actual frequency
    UNDERCONFIDENT: Predicted probability < actual frequency

    BRIER SCORE: Mean squared error for probability predictions
    - Range: 0 (perfect) to 1 (worst)
    - Lower is better
    - Decomposes into: Calibration + Resolution + Uncertainty
    """
    fraction_of_positives, mean_predicted_value = calibration_curve(
        y_true, y_prob, n_bins=n_bins, strategy="uniform"
    )

    # Brier Score = MSE for probabilities
    brier_score = np.mean((y_prob - y_true) ** 2)
    # Brier Skill Score: improvement over baseline (always-predict-prevalence)
    baseline_brier = np.mean((y_true.mean() - y_true) ** 2)
    brier_skill = 1 - (brier_score / baseline_brier)

    print(f"\nCalibration Assessment: {model_name}")
    print("=" * 55)
    print(f"  Brier Score:       {brier_score:.4f} (lower = better)")
    print(f"  Brier Skill Score: {brier_skill:.4f} (higher = better)")
    print(f"  Baseline Brier:    {baseline_brier:.4f}")

    print(f"\n  Reliability Diagram (Predicted vs Actual):")
    print(f"  {'Predicted Prob':<18} {'Actual Freq':<16} {'Gap':<10} {'Assessment'}")
    print(f"  {'-'*60}")

    calibration_gaps = []
    for pred, actual in zip(mean_predicted_value, fraction_of_positives):
        gap = pred - actual
        calibration_gaps.append(abs(gap))
        if abs(gap) < 0.05:
            assessment = "✓ Well calibrated"
        elif gap > 0.05:
            assessment = "⚠ Overconfident"
        else:
            assessment = "⚠ Underconfident"
        print(f"  {pred:>14.3f}     {actual:>12.3f}    {gap:>+8.3f}   {assessment}")

    mean_calibration_error = np.mean(calibration_gaps)
    print(f"\n  Mean Calibration Error (ECE): {mean_calibration_error:.4f}")
    if mean_calibration_error < 0.05:
        print(f"  Overall: ✓ Well calibrated")
    elif mean_calibration_error < 0.10:
        print(f"  Overall: ⚠ Moderate miscalibration")
    else:
        print(f"  Overall: ✗ Poorly calibrated — consider Platt scaling or isotonic regression")

    return {
        "brier_score": brier_score,
        "brier_skill_score": brier_skill,
        "mean_calibration_error": mean_calibration_error
    }

calibration_report = assess_calibration(y_val, y_val_prob, "Random Forest")


def recalibrate_model(base_model, X_cal, y_cal, method: str = "isotonic"):
    """
    Recalibrate a poorly calibrated model.

    Two methods:
    - 'sigmoid' (Platt scaling): fits a logistic regression on top of scores
                                  Works well for SVM and other margin-based models
    - 'isotonic': fits a step function — more flexible but needs more data
                  Works better for Random Forest, Gradient Boosting
    """
    calibrated = CalibratedClassifierCV(
        base_model, method=method, cv="prefit"
    )
    calibrated.fit(X_cal, y_cal)
    return calibrated
```

### Putting It All Together — Complete Evaluation Report

```py
def complete_model_evaluation_report(
    model,
    X_val: pd.DataFrame,
    y_val: pd.Series,
    model_name: str = "Model",
    threshold: float = 0.5,
    business_cost: dict = None
) -> dict:
    """
    Production-grade model evaluation report.
    Reports every relevant metric with interpretation.

    Args:
        business_cost: dict with keys 'cost_fp' and 'cost_fn'
                       for business-cost-aware threshold selection
    """
    y_prob = model.predict_proba(X_val)[:, 1]
    y_pred = (y_prob >= threshold).astype(int)

    tn, fp, fn, tp = confusion_matrix(y_val, y_pred).ravel()

    print(f"\n{'='*65}")
    print(f"  COMPLETE EVALUATION REPORT: {model_name.upper()}")
    print(f"{'='*65}")

    # Core metrics
    metrics = compute_all_binary_metrics(y_val, y_pred, y_prob)

    # Business cost analysis
    if business_cost:
        cost_fp = business_cost.get("cost_fp", 1)
        cost_fn = business_cost.get("cost_fn", 10)
        total_cost = fp * cost_fp + fn * cost_fn
        cost_per_sample = total_cost / len(y_val)

        print(f"\n  Business Cost Analysis:")
        print(f"    Cost per false positive: ${cost_fp}")
        print(f"    Cost per false negative: ${cost_fn}")
        print(f"    Total cost at threshold={threshold}: ${total_cost:,.0f}")
        print(f"    Cost per customer:       ${cost_per_sample:.2f}")

        # Find optimal threshold by minimizing business cost
        print(f"\n  Threshold Optimization (minimize business cost):")
        best_cost = float('inf')
        best_threshold = 0.5
        results_by_threshold = []

        for t in np.arange(0.1, 0.95, 0.05):
            y_pred_t = (y_prob >= t).astype(int)
            cm_t = confusion_matrix(y_val, y_pred_t)
            tn_t, fp_t, fn_t, tp_t = cm_t.ravel()
            cost_t = fp_t * cost_fp + fn_t * cost_fn
            results_by_threshold.append((t, cost_t, tp_t, fp_t, fn_t))
            if cost_t < best_cost:
                best_cost = cost_t
                best_threshold = t

        print(f"  {'Threshold':<12} {'Cost':<12} {'TP':<8} {'FP':<8} {'FN'}")
        for t, cost, tp_t, fp_t, fn_t in results_by_threshold[::3]:
            marker = " ← OPTIMAL" if abs(t - best_threshold) < 0.01 else ""
            print(f"  {t:<12.2f} ${cost:<10,.0f} {tp_t:<8} {fp_t:<8} {fn_t}{marker}")

        metrics["optimal_threshold"] = best_threshold
        metrics["optimal_business_cost"] = best_cost

    return metrics


# Final evaluation
business_costs = {"cost_fp": 50, "cost_fn": 500}
final_metrics = complete_model_evaluation_report(
    pipeline, X_val, y_val,
    model_name="Random Forest",
    threshold=0.5,
    business_cost=business_costs
)
```

### Choosing the Right Metric

```py
METRIC_SELECTION_GUIDE = {
    "Balanced binary classification": {
        "primary": "Accuracy or F1",
        "secondary": "AUC-ROC",
        "example": "Email category classification"
    },
    "Imbalanced binary — FP costly": {
        "primary": "Precision",
        "secondary": "F0.5 (precision weighted)",
        "example": "Spam filter — don't block real emails",
        "note": "Accept lower recall to reduce false alarms"
    },
    "Imbalanced binary — FN costly": {
        "primary": "Recall (Sensitivity)",
        "secondary": "F2 (recall weighted)",
        "example": "Cancer screening, fraud detection",
        "note": "Accept lower precision to catch all positives"
    },
    "Highly imbalanced (< 1% positive)": {
        "primary": "AUC-PR (Average Precision)",
        "secondary": "MCC",
        "example": "Fraud detection (0.1% fraud rate)",
        "note": "AUC-ROC too optimistic; AUC-PR more informative"
    },
    "Model comparison during development": {
        "primary": "AUC-ROC",
        "secondary": "AUC-PR for imbalanced",
        "example": "Comparing 5 candidate models",
        "note": "Threshold-independent — compares ranking ability"
    },
    "Regression — equal error weight": {
        "primary": "MAE",
        "secondary": "R²",
        "example": "Demand forecasting"
    },
    "Regression — large errors critical": {
        "primary": "RMSE",
        "secondary": "R²",
        "example": "Financial loss prediction"
    },
    "Regression — scale-free comparison": {
        "primary": "MAPE",
        "secondary": "R²",
        "example": "Comparing models on different scales"
    },
    "Probability estimation quality": {
        "primary": "Brier Score + Calibration",
        "secondary": "Log Loss",
        "example": "Risk scoring, medical probability estimates"
    },
    "Multi-class, all classes equally important": {
        "primary": "Macro-F1",
        "secondary": "Per-class F1 breakdown",
        "example": "Rare disease classification"
    },
    "Multi-class, frequency-weighted": {
        "primary": "Weighted-F1",
        "secondary": "Weighted Accuracy",
        "example": "Document classification"
    }
}

print("Metric Selection Guide:")
print("=" * 65)
for scenario, info in METRIC_SELECTION_GUIDE.items():
    print(f"\n  Scenario: {scenario}")
    print(f"  Primary:  {info['primary']}")
    print(f"  Secondary:{info['secondary']}")
    if "note" in info:
        print(f"  Note:     {info['note']}")
```

### Common Mistakes

### Evaluating on Training Data

```py
# WRONG — evaluating on training data gives falsely optimistic results
model.fit(X_train, y_train)
score = model.score(X_train, y_train)   # Could be 1.0 on overfit model
print(f"Accuracy: {score:.2%}")   # Meaningless!

# CORRECT — always evaluate on held-out data
score = model.score(X_val, y_val)   # Honest estimate
print(f"Validation Accuracy: {score:.2%}")
```

### Using Accuracy on Imbalanced Data

```py
# WRONG
y_all_zero = np.zeros(len(y_val))
wrong_accuracy = accuracy_score(y_val, y_all_zero)
print(f"Accuracy of 'predict nothing': {wrong_accuracy:.1%}")
# Might print 80%+ — looks great, does nothing!

# CORRECT — use appropriate metrics
from sklearn.metrics import f1_score, roc_auc_score
print(f"F1:      {f1_score(y_val, y_all_zero, zero_division=0):.4f}")  # 0.0
print(f"AUC-ROC: {roc_auc_score(y_val, y_all_zero):.4f}")             # 0.5
```

### Touching the Test Set Multiple Times

```py
# WRONG — using test set for model selection is data leakage
for model in [model_a, model_b, model_c]:
    score = model.score(X_test, y_test)   # Each look inflates estimate
    # Selecting the best model based on test score is overfitting to test set!

# CORRECT — use validation set for selection, test set only for final report
val_scores = {name: m.score(X_val, y_val)
              for name, m in models.items()}
best_name = max(val_scores, key=val_scores.get)
best_model = models[best_name]

# Now touch test set ONCE
final_score = best_model.score(X_test, y_test)
print(f"Final test score: {final_score:.4f}")
```

### Not Reporting Confidence Intervals

```py
# WRONG — single point estimate is unreliable
print(f"Model accuracy: {accuracy:.4f}")

# CORRECT — report with confidence interval from cross-validation
cv_scores = cross_val_score(pipeline, X, y, cv=10, scoring="accuracy")
print(f"Model accuracy: {cv_scores.mean():.4f} ± {cv_scores.std():.4f}")
print(f"95% CI: [{cv_scores.mean() - 2*cv_scores.std():.4f}, "
      f"{cv_scores.mean() + 2*cv_scores.std():.4f}]")
```

### Interview Questions

### Beginner Level

What is the difference between precision and recall? When would you prioritize one over the other?

Precision is the fraction of positive predictions that are actually positive — it answers "when we predict positive, how often are we right?" Recall is the fraction of actual positives that we correctly identified — it answers "of all the real positives, how many did we find?" You prioritize precision when false positives are costly: a spam filter that flags legitimate emails, a medical test that recommends unnecessary surgery, or a fraud alert that blocks real transactions. You prioritize recall when false negatives are costly: a cancer screening that misses cases, a fraud detector that lets fraudulent transactions through, or a security system that misses intrusions. The F-beta score generalizes this — beta greater than 1 weights recall higher, beta less than 1 weights precision higher.

Why is accuracy a poor metric for imbalanced datasets?

On an imbalanced dataset, a naive model that always predicts the majority class achieves high accuracy without learning anything. For a fraud detection dataset where 99% of transactions are legitimate, a model predicting "not fraud" for everything achieves 99% accuracy while catching zero fraudulent transactions. This completely defeats the purpose. Better metrics for imbalanced data are precision, recall, F1 score, AUC-ROC, and especially AUC-PR (average precision), which focuses on the performance on the minority class.

What is cross-validation and why is it preferred over a single train/test split?

Cross-validation evaluates a model on multiple different train/validation splits and averages the results. In k-fold cross-validation, the data is split into k equal folds — the model is trained on k-1 folds and validated on the remaining fold, repeating k times so every sample is used for validation exactly once. This is preferred over a single split because a single split's result depends heavily on which samples happen to land in train versus validation — lucky or unlucky splits can produce misleadingly high or low estimates. Cross-validation averages over this randomness, giving a more reliable performance estimate with a confidence interval.

### Intermediate Level

Explain AUC-ROC. What does it measure and what are its limitations?

AUC-ROC stands for Area Under the Receiver Operating Characteristic Curve. The ROC curve plots True Positive Rate (recall) against False Positive Rate at every possible classification threshold, sweeping from threshold 0 to 1. AUC-ROC is the area under this curve, ranging from 0.5 (random) to 1.0 (perfect). Its probabilistic interpretation is elegant: AUC-ROC equals the probability that the model ranks a random positive example higher than a random negative example. Its key strength is that it is threshold-independent — it measures ranking quality, not just performance at one threshold. Its main limitation is that it can be overly optimistic on highly imbalanced datasets because the large number of true negatives keeps FPR low even when the model performs poorly on the minority class. For highly imbalanced problems, AUC-PR (area under the precision-recall curve) is more informative.

What is model calibration and why does it matter in production?

A model is calibrated if its predicted probabilities reflect true likelihoods — a prediction of 80% should correspond to the event occurring about 80% of the time in reality. Many models are not well-calibrated: Random Forests tend to be underconfident (probabilities cluster near 0.5), and SVMs produce scores that are not probabilities at all without recalibration. Calibration matters enormously in production when probabilities are used for downstream decisions — risk scoring, pricing, resource allocation, and clinical decision support all rely on the probability being meaningful, not just the ranking. You assess calibration using reliability diagrams (calibration curves) and the Brier Score. You fix poor calibration using Platt scaling (logistic regression on top of model scores) or isotonic regression for more flexible recalibration.

How would you select the optimal classification threshold for a business problem?

The default threshold of 0.5 is rarely optimal for real business problems. To select the right threshold, first quantify the business costs: cost per false positive and cost per false negative. Then sweep the threshold from 0 to 1 on the validation set, computing total business cost = (FP count × cost_fp) + (FN count × cost_fn) at each threshold. Select the threshold that minimizes this cost. Plot the precision-recall curve and find the threshold corresponding to the required operating point — for example if legal compliance requires at least 90% recall, find the highest precision achievable at 90% recall on the PR curve and read off that threshold. Document the chosen threshold and rationale so it can be reviewed and updated as business costs change.

### Advanced Level

What is the difference between AUC-ROC and AUC-PR? When should you use each?

Both measure model quality across all thresholds but emphasize different aspects. AUC-ROC plots TPR vs FPR and considers both the positive and negative class equally. AUC-PR plots precision vs recall and focuses entirely on the positive class. On balanced datasets they tell similar stories. On highly imbalanced datasets — 1% positive rate, for example — AUC-ROC is misleadingly optimistic because the massive number of true negatives keeps FPR low, making even a poor model appear to have a strong ROC curve. AUC-PR is more honest because precision drops immediately when the model makes false positive predictions, and low recall is immediately visible. The baseline for AUC-PR is the class prevalence (e.g., 0.01 for 1% positive rate), making lift over baseline easy to compute. Use AUC-ROC for general model development and comparison. Switch to AUC-PR for highly imbalanced problems where the positive class is the focus.

Explain the Brier Score and how it decomposes into meaningful components.

The Brier Score is the mean squared error applied to probability predictions: mean((p_predicted - y_true)²). It ranges from 0 (perfect) to 1 (worst). The key insight is that Brier Score decomposes into three components: Calibration + Resolution − Uncertainty. Calibration measures how closely predicted probabilities match actual frequencies — poor calibration inflates Brier Score. Resolution measures how much the model's predictions vary — a model that always predicts the base rate has zero resolution and provides no useful information. Uncertainty is a constant reflecting the inherent difficulty of the dataset (equal to p(1-p) for base rate p) and cannot be reduced by the model. A model that improves Brier Score must improve calibration, resolution, or both. This decomposition lets you diagnose whether a model's poor probability estimates are due to systematic miscalibration (fixable with Platt scaling) or low resolution (fixable only with better features or model architecture).

### Practical Exercises

Exercise 1: On an imbalanced binary dataset (at least 80/20 split), compute all binary classification metrics at five different thresholds (0.3, 0.4, 0.5, 0.6, 0.7). Show how each metric changes with threshold. Which metric is most stable?

Exercise 2: Implement the confusion matrix from scratch using only NumPy (no sklearn). Compute TP, TN, FP, FN manually, then derive precision, recall, F1, and MCC from those four numbers.

Exercise 3: Train three models (Logistic Regression, Random Forest, XGBoost) on the same dataset. Use 5-fold cross-validation to compare them. Report mean ± std for accuracy, F1, and AUC-ROC. Which model would you select and why?

Exercise 4: Assess calibration for a Random Forest and a Logistic Regression on the same binary dataset. Plot reliability diagrams for both. Which is better calibrated? Apply Platt scaling to the worse one and reassess.

Exercise 5: Given a fraud detection problem where false negatives cost $500 each and false positives cost $10 each, find the optimal classification threshold that minimizes total business cost on a validation set. Show the full threshold sweep.

### Mini Project: Model Evaluation Dashboard

```py
# evaluation_dashboard.py
# Complete model evaluation and comparison dashboard
# Trains multiple models, evaluates with all metrics,
# selects best model, and produces a final honest test report

import numpy as np
import pandas as pd
from sklearn.model_selection import (
    train_test_split, StratifiedKFold, cross_validate
)
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.dummy import DummyClassifier
from sklearn.metrics import (
    roc_auc_score, average_precision_score,
    f1_score, accuracy_score,
    classification_report, confusion_matrix
)
import warnings
warnings.filterwarnings("ignore")


def build_pipelines() -> dict:
    """Build preprocessing + model pipelines for comparison."""
    preprocessor = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler",  StandardScaler())
    ])

    return {
        "Baseline (Majority)": Pipeline([
            ("prep", preprocessor),
            ("model", DummyClassifier(strategy="most_frequent"))
        ]),
        "Logistic Regression": Pipeline([
            ("prep", preprocessor),
            ("model", LogisticRegression(C=1.0, max_iter=1000, random_state=42))
        ]),
        "Decision Tree": Pipeline([
            ("prep", preprocessor),
            ("model", DecisionTreeClassifier(max_depth=6, random_state=42))
        ]),
        "Random Forest": Pipeline([
            ("prep", preprocessor),
            ("model", RandomForestClassifier(n_estimators=100,
                                              max_depth=8,
                                              random_state=42,
                                              n_jobs=-1))
        ]),
        "Gradient Boosting": Pipeline([
            ("prep", preprocessor),
            ("model", GradientBoostingClassifier(n_estimators=100,
                                                  learning_rate=0.1,
                                                  max_depth=4,
                                                  random_state=42))
        ]),
    }


def cross_validate_all(pipelines: dict, X, y, cv: int = 5) -> pd.DataFrame:
    """Cross-validate all models and return comparison DataFrame."""
    skf = StratifiedKFold(n_splits=cv, shuffle=True, random_state=42)
    scoring = {
        "auc_roc": "roc_auc",
        "auc_pr":  "average_precision",
        "f1":      "f1_weighted",
        "accuracy":"accuracy"
    }

    records = []
    for name, pipeline in pipelines.items():
        cv_results = cross_validate(pipeline, X, y,
                                     cv=skf,
                                     scoring=scoring,
                                     return_train_score=True,
                                     n_jobs=-1)
        record = {"Model": name}
        for metric in scoring:
            val_scores = cv_results[f"test_{metric}"]
            train_scores = cv_results[f"train_{metric}"]
            record[f"{metric}_val"]   = round(val_scores.mean(), 4)
            record[f"{metric}_std"]   = round(val_scores.std(), 4)
            record[f"{metric}_train"] = round(train_scores.mean(), 4)
            record[f"{metric}_gap"]   = round(train_scores.mean() - val_scores.mean(), 4)
        records.append(record)

    return pd.DataFrame(records)


def select_best_model(results_df: pd.DataFrame,
                       primary_metric: str = "auc_roc") -> str:
    """Select best model by primary metric, breaking ties with std."""
    metric_col = f"{primary_metric}_val"
    std_col    = f"{primary_metric}_std"

    best_idx = results_df[metric_col].idxmax()
    return results_df.loc[best_idx, "Model"]


def final_test_evaluation(best_pipeline, X_test, y_test,
                            model_name: str) -> dict:
    """Final honest evaluation on the test set — called exactly once."""
    y_pred = best_pipeline.predict(X_test)
    y_prob = best_pipeline.predict_proba(X_test)[:, 1]

    tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()

    results = {
        "model": model_name,
        "accuracy":  accuracy_score(y_test, y_pred),
        "f1":        f1_score(y_test, y_pred, average="weighted"),
        "auc_roc":   roc_auc_score(y_test, y_prob),
        "auc_pr":    average_precision_score(y_test, y_prob),
        "precision": tp / (tp + fp) if (tp + fp) > 0 else 0,
        "recall":    tp / (tp + fn) if (tp + fn) > 0 else 0,
        "tn": tn, "fp": fp, "fn": fn, "tp": tp
    }
    return results


def print_dashboard(cv_results: pd.DataFrame,
                     best_model_name: str,
                     test_results: dict) -> None:
    """Print the complete evaluation dashboard."""

    print("\n" + "="*70)
    print("  MODEL EVALUATION DASHBOARD")
    print("="*70)

    print("\n[1] Cross-Validation Comparison (5-Fold StratifiedKFold)")
    print("─"*70)
    display_cols = ["Model", "auc_roc_val", "auc_roc_std",
                    "auc_pr_val", "f1_val", "auc_roc_gap"]
    print(cv_results[display_cols].to_string(index=False))

    print(f"\n[2] Model Selected: {best_model_name}")
    print(f"    Selection criterion: highest AUC-ROC on validation")
    print(f"    ✓ Test set has NOT been touched during selection")

    print(f"\n[3] Final Test Set Evaluation (touched ONCE)")
    print("─"*70)
    tr = test_results
    print(f"    Model:     {tr['model']}")
    print(f"    AUC-ROC:   {tr['auc_roc']:.4f}")
    print(f"    AUC-PR:    {tr['auc_pr']:.4f}")
    print(f"    F1:        {tr['f1']:.4f}")
    print(f"    Accuracy:  {tr['accuracy']:.4f}")
    print(f"    Precision: {tr['precision']:.4f}")
    print(f"    Recall:    {tr['recall']:.4f}")

    print(f"\n[4] Confusion Matrix")
    print("─"*70)
    print(f"    {'':>12} {'Pred: No':>12} {'Pred: Yes':>12}")
    print(f"    {'Actual: No':>12} {tr['tn']:>12,} {tr['fp']:>12,}")
    print(f"    {'Actual: Yes':>12} {tr['fn']:>12,} {tr['tp']:>12,}")

    total = tr['tn'] + tr['fp'] + tr['fn'] + tr['tp']
    print(f"\n    Total test samples: {total:,}")
    print(f"    Correct:  {tr['tn']+tr['tp']:,} ({(tr['tn']+tr['tp'])/total:.1%})")
    print(f"    Wrong:    {tr['fp']+tr['fn']:,} ({(tr['fp']+tr['fn'])/total:.1%})")
    print("="*70)


def main():
    # Generate dataset
    np.random.seed(42)
    n = 4000
    X = pd.DataFrame({
        "age":          np.random.randint(18, 70, n).astype(float),
        "tenure":       np.random.randint(1, 60, n).astype(float),
        "spend":        np.random.lognormal(4.5, 0.5, n),
        "calls":        np.random.poisson(1.5, n).astype(float),
        "contract":     np.random.choice([0.0, 1.0], n, p=[0.4, 0.6]),
        "satisfaction": np.random.randint(1, 6, n).astype(float)
    })
    churn_prob = (
        0.05
        + 0.2 * (X["satisfaction"] <= 2).astype(float)
        + 0.15 * (X["calls"] > 3).astype(float)
        + 0.2 * (1 - X["contract"])
        + np.random.normal(0, 0.05, n)
    ).clip(0, 1)
    y = (np.random.random(n) < churn_prob).astype(int)

    # Add missing values
    X.loc[np.random.choice(n, 100), "spend"] = np.nan
    X.loc[np.random.choice(n, 60), "satisfaction"] = np.nan

    # Split
    X_temp, X_test, y_temp, y_test = train_test_split(
        X, y, test_size=0.15, random_state=42, stratify=y
    )
    X_train, X_val, y_train, y_val = train_test_split(
        X_temp, y_temp, test_size=0.18, random_state=42, stratify=y_temp
    )

    # Build and compare models
    pipelines = build_pipelines()
    cv_results = cross_validate_all(pipelines, X_train, y_train, cv=5)

    # Select best model
    best_name = select_best_model(cv_results, "auc_roc")

    # Retrain best model on full train set
    best_pipeline = pipelines[best_name]
    best_pipeline.fit(X_train, y_train)

    # Final test evaluation (once only)
    test_results = final_test_evaluation(
        best_pipeline, X_test, y_test, best_name
    )

    # Print dashboard
    print_dashboard(cv_results, best_name, test_results)


if __name__ == "__main__":
    main()
```

### Chapter Summary

- The three-way split (train/validation/test) is mandatory. The test set is sacred — it is touched exactly once after all decisions are made. Stratified splits preserve class distribution across all splits

- Cross-validation averages performance over multiple splits, giving a more reliable estimate with a confidence interval. Use StratifiedKFold for classification, KFold for regression, TimeSeriesSplit for temporal data

- The confusion matrix (TP, TN, FP, FN) is the foundation of all binary classification metrics. Know it by heart

- Precision answers "when we predict positive, how often are we right?" Recall answers "of all actual positives, how many did we catch?" They trade off against each other through the classification threshold

- F1 is the harmonic mean of precision and recall. F-beta generalizes it — beta > 1 weights recall, beta < 1 weights precision

- AUC-ROC measures ranking quality across all thresholds — threshold-independent. AUC-PR is better for highly imbalanced data where the positive class is rare

- For regression: MAE is robust to outliers, RMSE penalizes large errors more, R² measures proportion of variance explained, Adjusted R² penalizes irrelevant features, MAPE is scale-free

- Model calibration ensures predicted probabilities match actual frequencies. Assess with reliability diagrams and Brier Score. Fix with Platt scaling or isotonic regression

- Always choose your metric before training, based on business requirements — not after training based on which metric your model happens to do best on

### Cheat Sheet

```py
# Three-way split (stratified)
X_temp, X_test, y_temp, y_test = train_test_split(
    X, y, test_size=0.15, stratify=y, random_state=42)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.18, stratify=y_temp, random_state=42)

# Cross-validation
from sklearn.model_selection import StratifiedKFold, cross_val_score
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(model, X, y, cv=skf, scoring="roc_auc")
print(f"{scores.mean():.4f} ± {scores.std():.4f}")

# Confusion matrix
from sklearn.metrics import confusion_matrix
tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()

# Core metrics
accuracy  = (tp + tn) / (tp + tn + fp + fn)
precision = tp / (tp + fp)      # Quality of positive predictions
recall    = tp / (tp + fn)      # Coverage of actual positives
f1        = 2 * precision * recall / (precision + recall)
specificity = tn / (tn + fp)

# Probability metrics
from sklearn.metrics import roc_auc_score, average_precision_score
auc_roc = roc_auc_score(y_true, y_prob)      # General ranking quality
auc_pr  = average_precision_score(y_true, y_prob)  # Imbalanced problems

# Regression metrics
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
mae  = mean_absolute_error(y_true, y_pred)   # Robust, interpretable
mse  = mean_squared_error(y_true, y_pred)    # Penalizes large errors
rmse = np.sqrt(mse)                           # Same units as target
r2   = r2_score(y_true, y_pred)              # Fraction variance explained

# Calibration
from sklearn.calibration import calibration_curve
frac_pos, mean_pred = calibration_curve(y_true, y_prob, n_bins=10)
brier = np.mean((y_prob - y_true)**2)        # Lower = better calibration

# Metric selection quick guide
# Balanced   → Accuracy, F1, AUC-ROC
# FP costly  → Precision, F0.5
# FN costly  → Recall, F2
# Imbalanced → AUC-PR, MCC
# Regression → MAE (robust), RMSE (large errors critical), MAPE (scale-free)
```

### Revision Notes

- Test set = touched ONCE. Using it for model selection inflates reported performance

- Stratified split = class balance preserved in every subset — mandatory for imbalanced data

- AUC-ROC = threshold-independent ranking quality (0.5 = random, 1.0 = perfect)

- AUC-PR = better than AUC-ROC for highly imbalanced data (<5% positive)

- Precision/Recall tradeoff: lower threshold → higher recall, lower precision

- F1 = harmonic mean — both precision AND recall must be high to score well

- Calibration: probability 0.8 should occur 80% of the time in reality

- Brier Score = MSE for probabilities — lower is better

- MCC (Matthews Correlation Coefficient) is excellent for imbalanced binary — range [-1, +1]

- Adjusted R² penalizes adding features that don't help — always use when comparing models

### Further Reading

- Scikit-learn Metrics Guide: https://scikit-learn.org/stable/modules/model_evaluation.html

- The Relationship Between Precision-Recall and ROC Curves: https://dl.acm.org/doi/10.1145/1143844.1143874

- Calibration of Classifiers (sklearn): https://scikit-learn.org/stable/modules/calibration.html

- MCC vs F1 Score: https://bmcgenomics.biomedcentral.com/articles/10.1186/s12864-019-6413-7

- Forecasting: Principles and Practice (regression metrics): https://otexts.com/fpp3

### Assignment

Build a complete model evaluation pipeline for a real dataset of your choice:

- Download the Credit Card Fraud Detection dataset from Kaggle (highly imbalanced — 0.17% fraud rate)

- Perform a proper three-way stratified split

- Train five models: Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, and a Dummy baseline

- Compare them using 5-fold StratifiedKFold cross-validation on AUC-ROC, AUC-PR, and F1-weighted

- Plot the ROC curve and PR curve for the top two models on the validation set

- Perform calibration analysis on the best model — plot the reliability diagram and report Brier Score

- Given that each fraud case costs $250 and each false alarm costs $5, find the optimal threshold

- Touch the test set exactly once and report the final evaluation with all metrics

CHECKPOINT: Current Position: Part 6 → Chapter 36 Complete Next: Part 6 → Chapter 37: Regularization and Generalization

Type "Continue" to proceed to Chapter 37.

