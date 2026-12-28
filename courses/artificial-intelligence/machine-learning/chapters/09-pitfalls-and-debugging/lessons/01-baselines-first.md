---
lesson_id: MACHINE-LEARNING-CH09-L01
title: "Baselines First"
chapter_id: MACHINE-LEARNING-CH09
course_id: MACHINE-LEARNING
status: completed
order: 1
---

# Baselines First

## Lesson Overview

A model score can look impressive until you ask a simple question: what would happen if we used no clever model at all? A weather app that always predicts sunshine, for example, may look accurate in a very sunny place. That does not mean it has learned how to forecast weather.

A **baseline** is a simple reference method that shows what performance is possible without the advanced approach you are testing. In this lesson, you will build baselines before trusting a machine-learning score.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why a baseline is required before celebrating a model score.
- Choose a baseline that matches a regression or classification problem.
- Compare a baseline and a candidate model using the same data split and metric.
- Recognise when a seemingly high score is caused by class proportions or an easy dataset.
- Decide whether a model adds value beyond a simple rule.

## Why a Baseline Comes First

Imagine learning to run faster. You would first measure your current time. Without that starting measurement, you cannot tell whether the training plan helped.

Machine learning needs the same discipline. A score of 92% is not meaningful on its own. It might be excellent on a difficult task, or poor if a simple rule already achieves 98%.

A baseline answers: “How well could we do with a straightforward approach?”

A baseline is not a weak opponent chosen to make the model look good. It should represent a sensible simple strategy that would be available in the real situation.

![A baseline is the reference point that a candidate model must improve on](./01-baseline-comparison.svg)

## Choose a Baseline That Matches the Task

### Regression: Predicting a Number

A regression model predicts a numerical value, such as a delivery duration or house price.

Useful simple baselines include:

- Always predict the training-set mean.
- Always predict the training-set median.
- Predict the previous value when the task is a time series and that information is available.

The mean is easy to understand, but it can be influenced by unusually large values. The median is often a more stable reference when values are skewed.

Scikit-learn provides DummyRegressor for simple regression baselines.

### Classification: Predicting a Category

A classification model predicts a category, such as late/on-time or fraud/not fraud.

Useful baselines include:

- Always predict the most frequent class.
- Predict classes according to their observed training proportions.
- Use a simple rule that is available at prediction time and can be explained.

Scikit-learn provides DummyClassifier for simple classification baselines. A majority-class baseline is especially revealing when one class is much more common than another.

### A Baseline Is Not Always a Dummy Model

Suppose a shop wants to predict whether an order will be cancelled. The current operational rule might flag every order that has not received payment confirmation after a stated period. That rule may be a more useful baseline than a majority-class prediction because it reflects the existing process.

Compare the candidate model with the simplest credible alternative that the organisation could actually use. Record the rule and its limitations so that the comparison remains fair.

## Worked Example: A Rare Event

Suppose only around one order in ten is cancelled. A model that predicts “not cancelled” for every order may get about 90% accuracy. Yet it will miss every cancellation.

This is why a baseline must be examined with metrics that reveal what happens to each class. Accuracy alone does not tell the whole story.

The code below creates an artificial dataset with an uncommon positive class. It compares a majority-class baseline with logistic regression using the same training data, the same cross-validation folds and the same balanced-accuracy measure.

## Complete Python Example

Install the required packages:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run this script:

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    balanced_accuracy_score,
    classification_report
)
from sklearn.model_selection import (
    StratifiedKFold,
    cross_val_score,
    train_test_split
)
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# Create a repeatable dataset with a minority positive class.
X, y = make_classification(
    n_samples=1000,
    n_features=10,
    n_informative=5,
    n_redundant=1,
    weights=[0.90, 0.10],
    class_sep=1.0,
    random_state=42
)

print("Class counts:", np.bincount(y))
print("Positive-class proportion:", round(y.mean(), 3))

# Keep a final test set aside.
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

baseline = DummyClassifier(strategy="most_frequent")

candidate = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000, random_state=42)
)

# Both candidates use identical development folds.
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

for name, estimator in [
    ("Majority baseline", baseline),
    ("Logistic regression", candidate)
]:
    scores = cross_val_score(
        estimator,
        X_train,
        y_train,
        cv=cv,
        scoring="balanced_accuracy"
    )
    print(
        name,
        "CV balanced accuracy:",
        np.round(scores, 3),
        "mean:",
        round(scores.mean(), 3)
    )

# Fit both models on the same complete development set.
baseline.fit(X_train, y_train)
candidate.fit(X_train, y_train)

baseline_predictions = baseline.predict(X_test)
candidate_predictions = candidate.predict(X_test)

print("\nFinal test comparison")
for name, predictions in [
    ("Majority baseline", baseline_predictions),
    ("Logistic regression", candidate_predictions)
]:
    print("\n", name)
    print("Accuracy:", round(accuracy_score(y_test, predictions), 3))
    print(
        "Balanced accuracy:",
        round(balanced_accuracy_score(y_test, predictions), 3)
    )
    print(
        classification_report(
            y_test,
            predictions,
            labels=[0, 1],
            target_names=["not cancelled", "cancelled"],
            zero_division=0
        )
    )
~~~

The exact values depend on the data-generation and software settings. The important observation is structural: a majority-class predictor can have high ordinary accuracy but zero recall for the minority class. The candidate should be judged by the same relevant measures and the same held-out examples.

## Read the Comparison Fairly

Use this checklist when reviewing a model score:

1. **What is the simplest sensible alternative?** Record it before tuning.
2. **Does the baseline use only allowed information?** A rule must be available at the time a real prediction would be made.
3. **Do both methods use the same evaluation data?** A comparison on different splits can be misleading.
4. **Is the metric appropriate?** Rare events often require class-aware metrics.
5. **Is the improvement meaningful?** A tiny numerical difference may not justify extra cost or complexity.
6. **Does the model improve the real decision?** A higher score is not useful if the organisation cannot act on the prediction.

### The Metric Must Match the Baseline Comparison

For a regression task, MAE or RMSE may be suitable. For an imbalanced classification task, consider balanced accuracy, precision, recall, F1 or average precision as well as accuracy. The next lessons explain how to diagnose a weak model and make these choices more carefully.

A baseline should be evaluated under the same rules as the candidate. Do not give the baseline a random test split and the candidate a favourable validation split.

## When a Model Does Not Beat the Baseline

A weak model result is useful evidence. It may mean:

- The available features contain little predictive information.
- The target is noisy or poorly defined.
- The chosen model cannot represent the pattern.
- The data preparation is wrong.
- The evaluation metric does not reflect the task.
- The baseline is already very strong.

Do not immediately choose a more complicated algorithm. First inspect the question, labels, features, split and metric. Chapter 8 taught how to frame a task and avoid leakage; Chapter 9 will turn that foundation into a debugging habit.

## Common Mistakes

- **Reporting a score without a reference:** A number alone does not show whether the model is useful.
- **Choosing an unrealistic baseline:** A deliberately poor comparison exaggerates the candidate's value.
- **Using different data splits:** Performance differences may come from different examples, not better learning.
- **Checking accuracy only:** A majority predictor can look strong when positive cases are rare.
- **Tuning to beat the baseline on the test set:** Keep comparisons and decisions inside development data.
- **Assuming a complex model must win:** A simple rule can sometimes be more accurate, cheaper and easier to maintain.

## Practical Exercise

Use a dataset of your choice or the generated dataset above.

1. Record the number of examples in each class.
2. Train a DummyClassifier with the most-frequent strategy.
3. Train one candidate classifier.
4. Evaluate both using the same stratified five-fold cross-validation.
5. Compare accuracy, balanced accuracy, precision and recall.
6. Write one paragraph explaining what the baseline reveals.
7. Decide whether the candidate's improvement justifies its additional complexity.

### Answer Guidance

A good report identifies the positive class, class proportion, baseline behaviour and metric used for comparison. If the baseline already performs well, explain why. If the candidate improves recall but produces many false alerts, state that trade-off rather than reporting only its accuracy.

## Knowledge Check

1. What is a baseline?
2. Why is a majority-class model useful for an imbalanced classification problem?
3. Which scikit-learn estimator can provide a simple classification baseline?
4. Why must the baseline and candidate use the same folds?
5. What does it mean when a complex model does not beat the baseline?
6. Why should model selection not use the final test set?
7. Give one example of a useful non-model baseline.

## Summary

A model score has meaning only when it is compared with a credible reference. Choose a baseline that matches the task, evaluate it on the same data and with the same metric as the candidate, and inspect the errors rather than relying on one number. A model should earn its extra complexity by improving a real decision.

## Key Terminology

- **Baseline:** A simple reference method used to judge whether a more advanced method adds value.
- **Dummy estimator:** A simple estimator that follows a basic rule and ignores detailed feature patterns.
- **Majority class:** The category that appears most often in a classification dataset.
- **Candidate model:** The model being tested against the baseline.
- **Balanced accuracy:** The average recall across classes; it gives each class equal weight.
- **Benchmark:** A documented reference result used to compare methods.
- **Generalisation:** The ability of a fitted model to perform on new examples.

## Further Reading

- [Scikit-learn: Dummy estimators](https://scikit-learn.org/stable/api/sklearn.dummy.html).
- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
