---
lesson_id: MACHINE-LEARNING-EXP20-L02
title: "Project A: Operational Classification"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 75
order: 2
tags: "classification-capstone,imbalanced-learning,review-capacity,chronological-split"
---

# Project A: Operational Classification

## Why this matters

Many operational prediction problems are not solved by maximising accuracy. A service team may need to identify a small group of requests that are likely to require additional handling. If only a limited number of requests can be reviewed, the project must connect model ranking to that capacity.

This capstone builds a binary classifier for a fictional service-request workflow. The target is whether a request needs extended handling. The model's output is a prioritisation score for a human review queue, not an automatic rejection or decision about a person.

The exercise combines imbalanced classification, chronological evaluation, a baseline, a leakage-safe pipeline and a review-capacity metric. It is a project application of methods taught earlier, not a replacement for those lessons.

## Learning objectives

- Define a meaningful classification unit, target and decision.
- Construct a chronological training/test split.
- Compare a simple baseline with a fitted classification pipeline.
- Evaluate an imbalanced task with average precision and recall at capacity.
- Inspect errors and set a threshold based on an explicit workflow constraint.
- Describe what the synthetic example does not establish.

## Prerequisites

You should understand logistic regression, train/test splitting, scikit-learn pipelines, confusion matrices and precision/recall. Chapter 9 and Chapter 10 cover ensemble methods and evaluation in greater depth.

## Project brief

A service operation accepts requests throughout the day. Some requests require extended handling. The team can manually review only the top 10% of requests scored each day.

The prediction question is:

> At the time a request is accepted, can a model rank requests so that the review queue contains a higher proportion of requests requiring extended handling than the existing category-level baseline?

The prediction unit is one accepted request. The target is a binary label attached after the handling process is complete. Features are limited to those available at request acceptance. The project does not claim that a score explains why a customer needs support or that the model should automatically decide how the request is handled.

![Project A moves from request-time features to a ranked human review queue and later verified outcome.](./02-classification-project-workflow.svg)

## Build a chronological synthetic dataset

The example generates a time-ordered stream with an imbalanced target. Later records are held out to simulate scoring future requests. A synthetic data generator provides a runnable demonstration, but a real portfolio project should use a permitted dataset with an honest label definition and collection period.

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

~~~python
import numpy as np
import pandas as pd

rng = np.random.default_rng(2027)
n = 5000
request_time = pd.date_range("2025-01-01", periods=n, freq="h")

complexity = rng.normal(0.0, 1.0, n)
documents = rng.poisson(2.0, n)
previous_contacts = rng.poisson(1.2, n)
queue_load = 0.3 * np.sin(np.arange(n) * 2 * np.pi / 168)
logit = (
    -2.0
    + 1.05 * complexity
    + 0.35 * documents
    + 0.32 * previous_contacts
    + queue_load
)
probability = 1.0 / (1.0 + np.exp(-logit))
target = rng.binomial(1, probability)

data = pd.DataFrame({
    "request_time": request_time,
    "complexity": complexity,
    "required_documents": documents,
    "previous_contacts": previous_contacts,
    "queue_load_at_acceptance": queue_load,
    "extended_handling": target,
})
print(data["extended_handling"].mean())
~~~

The generated prevalence is determined by the fixed data generator. Do not assume that the prevalence is realistic for an actual service operation.

## Split by time before fitting

A random split would mix earlier and later requests in both subsets. For this project, the deployment question is about future requests, so the final 25% of timestamps are reserved as the test period.

The split is made before fitting imputers, scalers or estimators. All preprocessing belongs inside the model pipeline so it learns only from the training period.

![Chronological training and test periods keep future requests separate from model fitting.](./02-chronological-classification-split.svg)

## Compare a category-free baseline and a candidate model

The baseline predicts the training-set positive rate for every test record. Its ranking is tied, so top-k review recall is a weak reference; we add a simple deterministic baseline score based on complexity and queue load to demonstrate a plausible operational rule. In a real project, the baseline should reflect the current rule or workflow, not an invented score.

~~~python
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

FEATURES = [
    "complexity",
    "required_documents",
    "previous_contacts",
    "queue_load_at_acceptance",
]

cut = int(len(data) * 0.75)
train = data.iloc[:cut].copy()
test = data.iloc[cut:].copy()

X_train, y_train = train[FEATURES], train["extended_handling"]
X_test, y_test = test[FEATURES], test["extended_handling"]

baseline_score = (
    0.55 * test["complexity"].to_numpy()
    + 0.25 * test["required_documents"].to_numpy()
    + 0.20 * test["queue_load_at_acceptance"].to_numpy()
)

model = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    LogisticRegression(
        class_weight="balanced",
        max_iter=1500,
        random_state=42,
    ),
)
model.fit(X_train, y_train)
model_score = model.predict_proba(X_test)[:, 1]

print("Baseline AP:", round(average_precision_score(y_test, baseline_score), 3))
print("Model AP:", round(average_precision_score(y_test, model_score), 3))
print("Model ROC AUC:", round(roc_auc_score(y_test, model_score), 3))
~~~

Average precision summarises the precision/recall trade-off across ranking thresholds and is useful when the positive class is uncommon. ROC AUC may also be informative, but it can look strong even when precision at the review capacity is operationally poor. Report metrics that reflect the actual decision.

## Evaluate at the review capacity

If reviewers can inspect 10% of requests, score the highest-ranked 10% and measure how many positive outcomes are captured. The code below uses a stable descending sort and avoids selecting a threshold on the final test labels.

~~~python
def recall_at_capacity(y_true, scores, capacity_fraction=0.10):
    y_true = np.asarray(y_true, dtype=int)
    scores = np.asarray(scores, dtype=float)
    if len(y_true) != len(scores) or len(y_true) == 0:
        raise ValueError("Targets and scores must have matching non-empty lengths.")
    if not 0 < capacity_fraction <= 1:
        raise ValueError("capacity_fraction must be in (0, 1].")

    count = max(1, int(np.ceil(len(scores) * capacity_fraction)))
    order = np.argsort(-scores, kind="stable")
    selected = order[:count]
    positives = int(y_true.sum())
    if positives == 0:
        return float("nan")
    return float(y_true[selected].sum() / positives)

print("Baseline recall at 10%:", round(
    recall_at_capacity(y_test, baseline_score), 3
))
print("Model recall at 10%:", round(
    recall_at_capacity(y_test, model_score), 3
))
~~~

A model should be compared against the existing process with the same time period and review budget. The metric is not enough by itself: estimate the number of extra cases captured, missed cases and workload added.

## Examine the failure modes

Inspect false positives and false negatives from a threshold or top-k policy. Ask:
- Are errors concentrated in a time period or request category?
- Are the input fields stable and available at acceptance time?
- Could an operational change have altered the target label?
- Is a model score sufficiently calibrated for the way it is communicated?
- Does the review queue have a documented owner and response?

Do not treat a higher average precision as proof that every subgroup benefits. The cross-project audit in Lesson 5 returns to robustness and subgroup evidence.

## Common mistakes

- Using random splitting when the target question is future performance.
- Maximising accuracy on a heavily imbalanced dataset.
- Reporting average precision without an operational review-capacity metric.
- Using a feature that is only known after the request is completed.
- Selecting the top-k rule after repeatedly checking final test outcomes.
- Describing a human-review ranking as an automated decision system.

## Practical exercise

Change the review capacity from 10% to 5% and 20%. Compare baseline and model recall at each capacity. Write a short decision note stating whether the model improves the review queue, what errors remain and which evidence is missing before a real pilot.

## Knowledge check

1. Why is the last chronological period reserved for testing?
2. Why might accuracy be a weak primary metric here?
3. What does recall at review capacity measure?
4. Why must feature availability be checked at request acceptance?
5. What does a strong average precision result fail to establish?

## Summary

Project A uses chronological classification to prioritise a constrained human review queue. It compares a simple operational baseline with a leakage-safe pipeline and evaluates both ranking quality and recall at a realistic review budget. The score supports investigation; it does not replace the operational decision.

## Further reading

- scikit-learn User Guide — classification metrics and imbalanced classification.
- Machine Learning Chapter 10 — Model Evaluation and Validation.
- Machine Learning Chapter 17 — Fairness and explainability review.
