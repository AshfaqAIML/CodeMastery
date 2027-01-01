---
lesson_id: MACHINE-LEARNING-EXP11-L04
title: "Validation Curves: Is the Model Too Simple or Too Flexible?"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 4
tags: "validation-curves,model-capacity,hyperparameters,overfitting,underfitting"
---

# Validation Curves: Is the Model Too Simple or Too Flexible?

## Why this matters

A learning curve changes the amount of training data. A **validation curve** changes one model setting while keeping the rest of the experiment as consistent as possible.

Imagine building a decision tree. A tree with one split may be too simple to capture the relationship. A tree allowed to grow many levels may fit tiny details in the training sample. A validation curve helps you see how training and validation performance respond as the tree's depth changes.

![A validation curve compares training and validation errors across model-complexity settings.](./04-validation-curve-capacity.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between a learning curve and a validation curve.
- Build a validation curve for one meaningful model setting.
- Interpret training and validation error as model capacity changes.
- Identify a plausible underfitting region, useful region and overfitting region.
- Explain why the best observed validation point is not automatically the best deployment choice.
- Keep the final test partition out of validation-curve decisions.

## Prerequisites

You should understand generalisation, training/validation data, model parameters and hyperparameters, and cross-validation. Chapter 9, Lesson 7 covers automated hyperparameter search; this lesson uses one parameter curve as a diagnostic tool rather than repeating the search workflow.

## What changes in a validation curve?

A validation curve has:

- A horizontal axis showing values of one chosen hyperparameter.
- A training performance curve.
- A validation performance curve.
- Often, an indication of fold-to-fold variation.

In this lesson, the parameter is `max_depth` for a decision-tree regressor. A smaller maximum depth restricts the number of successive questions the tree can ask. A larger depth allows more detailed partitions.

Only one setting should change in the main experiment. If you change depth, feature scaling, the scoring rule, the dataset and the split at the same time, you cannot tell which change produced the observed result.

![A shallow tree uses few splits, a moderate tree captures a broader pattern and a deep tree can fit sample-specific detail.](./04-tree-capacity-levels.svg)

## Read a validation curve

For a lower-is-better error metric:

- **Both errors high:** the candidate model may be too restricted, or the features may not describe the target well.
- **Training error falls while validation error also falls:** additional capacity is helping the model represent useful structure.
- **Training error keeps falling but validation error rises:** the extra capacity may be fitting details that do not transfer to separate examples.
- **Validation error is similar across a range:** the model may have a stable region where small changes to the setting have little practical effect.

The curve does not prove that one setting is universally correct. It describes one model family on one dataset under one evaluation design.

## Build a validation curve

We will vary only the maximum depth of a decision-tree regressor. The dataset is synthetic, and we use cross-validation on the development data. In a full project, reserve the final test set before this diagnostic work and use it only after the workflow is selected.

Install the packages:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import make_friedman1
from sklearn.model_selection import KFold, validation_curve
from sklearn.tree import DecisionTreeRegressor

X, y = make_friedman1(
    n_samples=1000,
    n_features=8,
    noise=2.0,
    random_state=42,
)

depth_values = [1, 2, 3, 4, 6, 8, 12, 20]

cv = KFold(
    n_splits=5,
    shuffle=True,
    random_state=42,
)

train_scores, valid_scores = validation_curve(
    estimator=DecisionTreeRegressor(random_state=42),
    X=X,
    y=y,
    param_name="max_depth",
    param_range=depth_values,
    cv=cv,
    scoring="neg_mean_absolute_error",
    n_jobs=-1,
)

train_mae = -train_scores.mean(axis=1)
valid_mae = -valid_scores.mean(axis=1)
train_sd = train_scores.std(axis=1)
valid_sd = valid_scores.std(axis=1)

print("depth | train MAE | validation MAE | validation fold SD")
for depth, train_error, valid_error, sd in zip(
    depth_values, train_mae, valid_mae, valid_sd
):
    print(f"{depth:5d} | {train_error:9.3f} | {valid_error:14.3f} | {sd:18.3f}")

plt.figure(figsize=(8, 5))
plt.plot(depth_values, train_mae, marker="o", label="Training MAE")
plt.plot(depth_values, valid_mae, marker="o", label="Validation MAE")
plt.xlabel("Decision tree maximum depth")
plt.ylabel("Mean absolute error (lower is better)")
plt.title("Validation curve: decision-tree capacity")
plt.grid(alpha=0.25)
plt.legend()
plt.tight_layout()
plt.show()
~~~

The exact values depend on the generated sample and software implementation. Do not copy one run's best depth into a different problem without testing it.

## Select a region, not just a number

The smallest observed validation error can be affected by fold variation. When two settings perform similarly, prefer a defensible region rather than claiming that a tiny score difference proves one exact value is best.

Consider:

- Whether the difference is large enough to matter for the real task.
- Whether the selected setting is stable across folds or repeated samples.
- Whether the resulting model is easier to explain, maintain or serve.
- Whether a slightly simpler setting achieves comparable validation performance.
- Whether you have already tried so many alternatives that validation feedback may be overused.

Chapter 9 covers search strategies and selection optimism in more depth. A validation curve is useful for understanding the model's response to a controlled complexity change; it is not permission to use the validation data endlessly.

## Exercise

A decision tree has the following validation MAE:

| Maximum depth | Training MAE | Validation MAE |
|---:|---:|---:|
| 1 | 7.8 | 8.1 |
| 2 | 5.2 | 5.7 |
| 4 | 3.0 | 3.9 |
| 8 | 1.2 | 4.6 |
| 16 | 0.2 | 5.8 |

1. Which settings appear too restricted?
2. At what point does the validation error begin to worsen?
3. Which result suggests sample-specific fitting?
4. Why might depth 4 be a more defensible candidate than depth 8 or 16?
5. What else would you examine before final selection?

### Answer guidance

Depth 1 appears too restricted because both errors are high. Validation MAE improves through depth 4, then worsens while training MAE keeps falling. Depths 8 and 16 show evidence of overfitting. Depth 4 achieves the lowest validation MAE in this table and a smaller gap. Check fold variation, a baseline, feature quality, the chosen metric and the task's practical constraints before final selection.

## Common mistakes

- **Calling a validation curve a learning curve.** One varies a hyperparameter; the other varies the sample size.
- **Changing several hyperparameters at once.** That weakens the diagnostic value of the plot.
- **Assuming the most flexible model is best because its training error is lowest.** Training error is not the final objective.
- **Selecting an exact point from tiny score differences.** Fold variation and practical consequences matter.
- **Using the test partition for the curve.** Curves are development tools; the final test partition remains held back.

## Summary

A validation curve varies one hyperparameter to show how training and validation performance respond to a change in model capacity. High errors on both curves can suggest insufficient capacity or weak features. A falling training error alongside rising validation error can signal overfitting. Use the curve to understand behaviour, prefer defensible regions when scores are close and keep final test data separate.

## Key terminology

- **Validation curve:** a plot of training and validation performance against values of one hyperparameter.
- **Model capacity:** the range of patterns a model family can represent.
- **Maximum depth:** a decision-tree setting that limits how many successive split levels may be used.
- **Capacity control:** a parameter or rule that restricts fitted model complexity.
- **Stable region:** a range of settings with similar performance under the chosen evaluation design.
- **Selection optimism:** overly positive development results caused by choosing among many candidates using the same evaluation feedback.

## Knowledge check

1. What changes in a validation curve?
2. What changes in a learning curve?
3. Why can validation error rise while training error keeps falling?
4. Why should the validation score difference between two close settings be interpreted cautiously?
5. What is the role of the final test partition?

### Answers

1. One selected hyperparameter.
2. The amount of training data.
3. The model may be fitting sample-specific details that do not transfer to separate examples.
4. The difference may be small relative to fold variation or may not matter in practice.
5. It provides a final independent check after the development workflow has been selected.

## Further reading

- scikit-learn, `validation_curve`: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.validation_curve.html
- scikit-learn, Validation curve example: https://scikit-learn.org/stable/auto_examples/model_selection/plot_validation_curve.html
- Chapter 7 — Regression Algorithms, for tree structure and model-family settings.
