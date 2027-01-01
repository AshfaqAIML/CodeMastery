---
lesson_id: MACHINE-LEARNING-EXP17-L02
title: "Permutation Importance and Feature Dependence"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 2
tags: "permutation-importance,feature-importance,model-inspection,correlated-features"
---

# Permutation Importance and Feature Dependence

## Why this matters

A fitted model may contain dozens or thousands of input variables. Reviewers need a practical way to ask which variables the model relies on for a chosen prediction task. Permutation importance provides a model-agnostic answer: measure performance, scramble one feature, and measure the performance change.

The method is intuitive, but its result is often misunderstood. It measures reliance under a particular dataset, scoring rule and permutation procedure. It does not measure causal influence, intrinsic usefulness or the amount of information that exists in a feature.

## Prerequisites

You should be able to train a classifier, use held-out data and interpret classification scores.

## Learning objectives

- Describe the permutation-importance procedure.
- Calculate importance on held-out data.
- Interpret repeated-permutation variability.
- Explain why correlated features can dilute individual importance.
- Choose scoring metrics that reflect the task.
- Report the dataset and method behind an importance estimate.

## The procedure

Suppose a model has baseline score (S) on an evaluation dataset. To assess feature (j):

1. Keep the fitted model and every other feature unchanged.
2. Randomly shuffle the values in feature (j) across evaluation rows.
3. Recalculate the score, (S_j^{(perm)}).
4. Compute the score decrease, (I_j = S - S_j^{(perm)}).
5. Repeat the shuffle several times and summarise the distribution.

If the score consistently decreases after shuffling, the fitted model relies on that feature under this evaluation setup. A near-zero decrease means the model's score did not depend strongly on that feature in this test. A negative estimate can occur due to sampling noise or because the shuffled feature happened to help.

![Permutation importance compares the original score with the score after one feature is shuffled.](./02-permutation-importance-workflow.svg)

Use a held-out dataset that represents the deployment population. Training-set importance may reflect overfitting. If features have already been selected using the test set, that test set is no longer a clean final evaluation.

## Executable example

The script below trains a random forest, evaluates it on held-out data and computes repeated permutation importance using balanced accuracy. It includes two correlated predictors so you can observe why shared information complicates interpretation.

Install dependencies:

```bash
python -m pip install numpy pandas scikit-learn
```

```python
import numpy as np
import pandas as pd
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split

X_array, y = make_classification(
    n_samples=2400,
    n_features=8,
    n_informative=4,
    n_redundant=2,
    n_repeated=0,
    class_sep=1.0,
    random_state=23,
)
names = [f"feature_{i}" for i in range(X_array.shape[1])]
X = pd.DataFrame(X_array, columns=names)

# Add a second measurement that is strongly related to feature_0.
rng = np.random.default_rng(23)
X["feature_0_duplicate"] = X["feature_0"] + rng.normal(
    scale=0.08, size=len(X)
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

model = RandomForestClassifier(
    n_estimators=300,
    min_samples_leaf=3,
    random_state=42,
    n_jobs=-1,
)
model.fit(X_train, y_train)

baseline = balanced_accuracy_score(
    y_test, model.predict(X_test)
)
result = permutation_importance(
    model,
    X_test,
    y_test,
    scoring="balanced_accuracy",
    n_repeats=30,
    random_state=42,
    n_jobs=-1,
)

report = pd.DataFrame({
    "feature": X.columns,
    "importance_mean": result.importances_mean,
    "importance_std": result.importances_std,
}).sort_values("importance_mean", ascending=False)

print(f"Held-out balanced accuracy: {baseline:.3f}")
print(report.to_string(index=False, float_format=lambda x: f"{x:.3f}"))
```

Read the mean and standard deviation together. A large mean with a small spread is more consistent than a similar mean with a wide spread. The standard deviation across permutations is not a confidence interval for all sources of uncertainty; it mainly shows variability from the repeated shuffles on this fixed evaluation sample.

## Correlated features change the story

Imagine a model receives both a temperature reading and a second sensor that tracks almost the same temperature. If the model can use either one, shuffling one may have only a modest effect because the other still carries much of the same signal.

The result does not prove that either feature is useless. It means the model has redundant predictive information available. Individual permutation can split or hide importance among correlated variables.

![When two predictors carry overlapping information, shuffling one can leave the other as a substitute.](./02-correlated-feature-caveat.svg)

Possible responses include:

- Report correlated features together as a documented feature group.
- Use grouped permutation to shuffle related columns as a unit.
- Compare importance across several representative datasets or time periods.
- Use domain knowledge to determine whether the features represent valid measurements.
- Inspect conditional or dependence-aware methods where appropriate, while documenting their assumptions.

Do not blindly remove a feature because its individual permutation score is low. It may be redundant in this model but valuable in a different model, population or operating regime.

## Scoring choice matters

Permutation importance inherits the scoring rule. Accuracy may barely change when a rare class is missed. A ranking model may need average precision or ROC AUC. A probability model may need log loss or Brier score. A regression task may need an error measure aligned with the business cost.

Choose and justify the score before examining the importance results. If several error types matter, report more than one view rather than selecting the most convenient metric after the fact.

## Common mistakes

- Computing importance on training data and presenting it as generalisation evidence.
- Treating one shuffle as a stable estimate.
- Assuming a feature with low importance contains no information.
- Ignoring correlated predictors and duplicate measurements.
- Comparing rankings from different datasets or scoring metrics as though they were directly comparable.
- Calling the result a causal effect.

## Practical exercise

Run the script with 5, 20 and 50 repeats. Record the largest importance means and their spreads. Then remove the duplicate feature and rerun the analysis. Explain what changed, what did not change and why the result is about this fitted model rather than the causal importance of a real-world variable.

## Knowledge check

1. Why is permutation importance usually calculated on held-out data?
2. What does a score decrease after shuffling mean?
3. Why can correlated features make individual importance appear small?
4. What is the role of the scoring metric?
5. What uncertainty does the repeated-shuffle standard deviation describe?

## Summary

Permutation importance is a useful model-agnostic inspection tool. It estimates how much a fitted model's score relies on a feature under a specific evaluation setup. Correlation, metric choice, data shift and sampling variability all affect the result. Always document these conditions and avoid causal claims.

## Further reading

- scikit-learn User Guide, “Permutation feature importance”.
- Molnar, *Interpretable Machine Learning*, “Permutation Feature Importance”.
- Fisher, Rudin and Dominici, “All Models are Wrong, but Many are Useful: Learning a Variable's Importance by Studying an Entire Class of Prediction Models”.
