---
lesson_id: MACHINE-LEARNING-EXP11-L03
title: "Learning Curves: Does More Data Help?"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 3
tags: "learning-curves,sample-size,cross-validation,training-score,validation-score"
---

# Learning Curves: Does More Data Help?

## Why this matters

Suppose a model is not performing well on validation data. You could try a more complicated algorithm, change its settings, engineer more features or collect more examples. Which action should come first?

A **learning curve** helps answer a specific question: how does the model's training and validation performance change as the amount of training data changes? Instead of assuming that more data will solve the problem, you inspect the trend.

![A learning curve shows training and validation errors at increasing training-set sizes.](./03-learning-curve-purpose.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what changes and what stays fixed in a learning-curve experiment.
- Generate a learning curve with scikit-learn and cross-validation.
- Interpret high, low and converging training/validation errors.
- Explain when more representative data may help and when it may not.
- Identify common mistakes involving data leakage, sample size and validation design.

## Prerequisites

You should understand the difference between training and validation performance, a regression metric such as MAE, and the purpose of cross-validation. Revisit Chapter 5 and Chapter 10 for the evaluation details.

## What does a learning curve show?

A learning curve plots model performance against the number of training examples used to fit it.

For each training-set size, the process is repeated across cross-validation folds:

1. Select a training subset of the specified size from the fold's training portion.
2. Fit the estimator on that subset.
3. Measure performance on the subset used for fitting.
4. Measure performance on the fold's separate validation portion.
5. Repeat for the other folds and summarise the results.

The horizontal axis is the number of training examples. The vertical axis is a score or error. In this lesson, we use MAE, where **lower is better**.

![The learning-curve workflow repeats model fitting and validation at each sample size.](./03-learning-curve-fold-workflow.svg)

A learning curve is not a plot of model performance across training epochs. It is about changing the quantity of training data. A training-loss curve over epochs answers a different question.

## Read the two curves together

For a lower-is-better error metric such as MAE, the following patterns are useful:

| Training error | Validation error | Possible interpretation | What to investigate |
|---|---|---|---|
| High | High and close | The current model may be too restricted, or the available features may be weak | Check feature quality, target definition, model assumptions and training setup |
| Low | Much higher | The fitted model may be sensitive to the training sample | Inspect capacity, regularisation and whether additional representative data improves validation |
| Moderate | Moderate and still improving with more data | More data may continue to help | Estimate whether collecting more representative examples is practical |
| Similar and flattening | Similar and flattening | Additional examples may have diminishing returns for this model and feature set | Consider feature improvements, task limits or another model family |

These are clues, not automatic diagnoses. The exact shape depends on the model, task, noise, metric and data.

A training curve that improves while the validation curve stays flat may indicate that the model is fitting the added training examples without learning a pattern that transfers. A persistent high error on both curves may indicate that the representation is too weak or the task is difficult given the available inputs.

## Build a learning curve

We will use a synthetic regression problem and a pipeline containing feature scaling and Ridge regression. The pipeline matters because the scaler learns values from the training fold. Placing it inside the estimator ensures that scaling is fitted separately within each training fold.

Install the packages:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import make_friedman1
from sklearn.linear_model import Ridge
from sklearn.model_selection import KFold, learning_curve
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_friedman1(
    n_samples=1200,
    n_features=8,
    noise=2.0,
    random_state=42,
)

estimator = make_pipeline(
    StandardScaler(),
    Ridge(alpha=2.0),
)

cv = KFold(
    n_splits=5,
    shuffle=True,
    random_state=42,
)

sizes, train_scores, valid_scores = learning_curve(
    estimator=estimator,
    X=X,
    y=y,
    train_sizes=np.linspace(0.10, 1.0, 8),
    cv=cv,
    scoring="neg_mean_absolute_error",
    shuffle=True,
    random_state=42,
    n_jobs=-1,
)

# scikit-learn returns negative MAE because larger scores are normally better.
train_mae = -train_scores.mean(axis=1)
valid_mae = -valid_scores.mean(axis=1)
train_sd = train_scores.std(axis=1)
valid_sd = valid_scores.std(axis=1)

print("samples | train MAE | validation MAE")
for n, train_error, valid_error in zip(sizes, train_mae, valid_mae):
    print(f"{n:7d} | {train_error:9.3f} | {valid_error:14.3f}")

plt.figure(figsize=(8, 5))
plt.plot(sizes, train_mae, marker="o", label="Training MAE")
plt.plot(sizes, valid_mae, marker="o", label="Validation MAE")
plt.xlabel("Number of training examples")
plt.ylabel("Mean absolute error (lower is better)")
plt.title("Learning curve for a scaled Ridge model")
plt.grid(alpha=0.25)
plt.legend()
plt.tight_layout()
plt.show()
~~~

The function returns one row for each requested training-set size. Each column corresponds to a cross-validation split. The standard deviations indicate how much the scores differed across folds; they are descriptive fold-to-fold variation, not a guarantee of future performance.

## What the experiment can and cannot tell you

A learning curve can help estimate whether more examples are likely to improve the current workflow. But it does not answer every data-collection question:

- The added examples must be representative of the prediction setting.
- More rows from the same narrow subgroup may not solve poor population coverage.
- If labels are noisy or targets are inconsistent, more examples can preserve the same problem.
- If important features are unavailable, increasing the row count may have limited benefit.
- The curve depends on the estimator, preprocessing, metric and split design you chose.

A curve that flattens is not proof that the task has reached an absolute limit. A different feature set, model family or target definition may produce a different curve.

## Exercise

You build a learning curve using validation MAE:

- At 100 examples: training MAE 2.0, validation MAE 7.0.
- At 500 examples: training MAE 3.1, validation MAE 4.8.
- At 1,000 examples: training MAE 3.4, validation MAE 4.2.

1. What is happening to the training error as the sample grows?
2. What is happening to the validation error?
3. Does the gap appear to be shrinking?
4. What evidence would you collect before deciding to gather more data?

### Answer guidance

Training MAE rises slightly as the model has more examples to fit; validation MAE falls substantially. The gap narrows. This suggests that more representative examples may be helping the fitted model generalise. Check whether the curve is still improving, whether the examples represent the future population and whether label quality is acceptable before committing to a collection plan.

## Common mistakes

- **Confusing sample size with training epochs.** A learning curve changes the number of examples; an epoch curve changes training progress.
- **Preprocessing before cross-validation.** Learned transformations must be inside the estimator pipeline.
- **Comparing curves from different metrics.** Keep the scoring rule consistent.
- **Assuming more rows are automatically better.** Representativeness and label quality matter.
- **Treating fold standard deviation as a formal confidence interval.** Use an appropriate uncertainty method for that claim.
- **Using the final test set at every sample size.** Keep the final test partition out of model development.

## Summary

A learning curve shows how training and validation performance change as the training sample grows. It can reveal persistent underfitting, a large generalisation gap, improvement with additional examples or diminishing returns. Build the curve with cross-validation and leakage-safe preprocessing. Interpret the trend in the context of feature quality, sample representativeness, noise and the intended prediction task.

## Key terminology

- **Learning curve:** performance plotted against the number of training examples.
- **Training size:** number of examples used to fit the model in a particular curve point.
- **Cross-validation fold:** one of the repeated train/validation partitions used to estimate performance.
- **Convergence of curves:** training and validation performance becoming more similar as sample size changes.
- **Representativeness:** how well the sample reflects the intended prediction population and conditions.
- **Diminishing returns:** smaller improvements as more data is added.

## Knowledge check

1. What is plotted on the horizontal axis of a learning curve?
2. Why does the example use a pipeline?
3. What might high and similar training and validation errors suggest?
4. What might low training error with much higher validation error suggest?
5. Why does more data not always solve a model's problem?

### Answers

1. The number of training examples used at that point.
2. It ensures scaling is learned separately inside each training fold and avoids validation leakage.
3. The model may be too restricted, the features may be weak or the task may be difficult.
4. Possible overfitting or sample sensitivity.
5. Data may be unrepresentative or noisy, or the available features may not contain enough information.

## Further reading

- scikit-learn, `learning_curve`: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.learning_curve.html
- scikit-learn, Learning curve example: https://scikit-learn.org/stable/auto_examples/model_selection/plot_learning_curve.html
- Chapter 10 — Model Evaluation and Validation, for cross-validation design and performance uncertainty.
