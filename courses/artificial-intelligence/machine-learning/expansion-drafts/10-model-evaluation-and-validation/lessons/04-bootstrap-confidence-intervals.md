---
lesson_id: MACHINE-LEARNING-EXP10-L04
title: "Bootstrap Confidence Intervals for Model Metrics"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 4
tags: "bootstrap,confidence-interval,uncertainty,paired-comparison,metrics"
---

# Bootstrap Confidence Intervals for Model Metrics

## Why this matters

A classifier reports 0.88 accuracy on 100 test examples. Another reports 0.90. Is the second model truly better, or could the difference be caused by which examples happened to be in the test set?

A single score hides sampling uncertainty. Bootstrap resampling is one practical way to estimate how much a metric might vary under repeated samples from the same evaluation population.

## Learning objectives

- Explain bootstrap resampling.
- Construct a percentile interval for a metric.
- Use paired bootstrap resampling to compare two models on the same cases.
- Explain why rows may not be independently resampled.
- Report uncertainty without presenting an interval as a guarantee.

## Bootstrap intuition

The bootstrap repeatedly samples observations with replacement from the observed evaluation sample. Each resample has the same number of rows, but some may appear more than once and others may be absent. Recalculate the metric for each resample. The distribution of scores describes sensitivity to sampling from the observed empirical population.

![Bootstrap resampling creates many same-size samples by drawing observed cases with replacement.](./04-bootstrap-resampling.svg)

A percentile interval uses selected quantiles of the bootstrap metric distribution, often the 2.5th and 97.5th percentiles for a nominal 95% interval. This is an approximation, not a universal guarantee. Small samples, rare outcomes, biased test data and dependent rows can make it unreliable.

## Bootstrap an accuracy estimate

~~~python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

X, y = make_classification(
    n_samples=2500, n_features=10, n_informative=5,
    weights=[0.8, 0.2], random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)
model = RandomForestClassifier(
    n_estimators=200, random_state=42, n_jobs=-1
)
model.fit(X_train, y_train)
prediction = model.predict(X_test)

rng = np.random.default_rng(42)
scores = []
n = len(y_test)
for _ in range(2000):
    index = rng.integers(0, n, size=n)
    scores.append(accuracy_score(y_test[index], prediction[index]))

lower, upper = np.quantile(scores, [0.025, 0.975])
print("Accuracy:", round(accuracy_score(y_test, prediction), 3))
print("Bootstrap percentile interval:", round(lower, 3), round(upper, 3))
~~~

The interval describes uncertainty in the test metric under resampling of these observed cases. It does not include every source of uncertainty, such as changing the training sample, retraining the model or moving to a new population.

## Compare models with paired resampling

When two models predict the same test examples, resample the rows together. For each bootstrap sample, calculate both metrics and their difference. This preserves pairing.

![The same bootstrap row indices are applied to both models before calculating the score difference.](./04-paired-bootstrap.svg)

~~~python
from sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier
from sklearn.metrics import accuracy_score
import numpy as np

models = [
    RandomForestClassifier(n_estimators=200, random_state=1, n_jobs=-1),
    ExtraTreesClassifier(n_estimators=200, random_state=2, n_jobs=-1),
]
predictions = []
for estimator in models:
    estimator.fit(X_train, y_train)
    predictions.append(estimator.predict(X_test))

rng = np.random.default_rng(7)
differences = []
for _ in range(2000):
    index = rng.integers(0, len(y_test), size=len(y_test))
    score_a = accuracy_score(y_test[index], predictions[0][index])
    score_b = accuracy_score(y_test[index], predictions[1][index])
    differences.append(score_b - score_a)

lo, hi = np.quantile(differences, [0.025, 0.975])
observed = (
    accuracy_score(y_test, predictions[1])
    - accuracy_score(y_test, predictions[0])
)
print("Observed difference (B - A):", round(observed, 3))
print("Paired bootstrap interval:", round(lo, 3), round(hi, 3))
~~~

If the interval includes zero, the data do not provide clear evidence of a non-zero difference under this bootstrap procedure. It does not prove that the models are equivalent.

## Resample at the correct unit

Ordinary row bootstrap assumes rows are exchangeable and independent enough for the question. If several rows belong to one patient or customer, resampling rows independently can understate uncertainty. A cluster bootstrap samples whole groups with replacement. For time series, block resampling may be more appropriate because nearby observations are dependent.

The bootstrap cannot repair a biased or unrepresentative test set. It quantifies uncertainty conditional on the observed evaluation design.

## Practical exercise

Evaluate two classifiers on the same untouched test examples. Calculate the metric difference and a paired bootstrap interval. Repeat with another seed. Explain why both models must use the same indices, what the interval describes, whether rows are independent, and whether group/block resampling is more suitable.

### Answer guidance

A paired comparison uses identical rows for both model scores in every resample. If data contain repeated patients or customers, the resampling unit should usually be the entity rather than an individual record. The interval is evidence under specified resampling assumptions, not a guarantee about future domains.

## Common mistakes

- Resampling each model's predictions with different row indices.
- Treating the interval as a guarantee of future performance.
- Ignoring group or time dependence.
- Reporting an interval without resample count and random seed.
- Interpreting overlap of two separate intervals as a formal test of their difference.
- Assuming resampling removes test-sample bias.

## Summary

Bootstrap resampling approximates a metric's sampling distribution by repeatedly sampling observed cases with replacement. Percentile intervals provide one uncertainty summary. Paired comparisons must use the same resampled rows for both models. The resampling unit must match the dependence structure of the data.

## Key terminology

- **Bootstrap:** Repeated sampling with replacement from observed data.
- **Percentile interval:** Interval formed from quantiles of bootstrap estimates.
- **Paired bootstrap:** Resampling the same observations for two model predictions.
- **Cluster bootstrap:** Resampling whole groups when observations are clustered.
- **Sampling uncertainty:** Variation in an estimate due to finite sample size.

## Knowledge check

1. What does sampling with replacement mean?
2. Why use the same indices for paired comparison?
3. Does a bootstrap interval account for every source of uncertainty?
4. When might cluster bootstrap be needed?
5. Does an interval containing zero prove two models equivalent?

**Answers:** 1. An observation can be selected more than once. 2. It preserves comparison on the same cases. 3. No; it is conditional on observed data and the resampling design. 4. When observations belong to the same entity or cluster. 5. No; the procedure did not establish a clear non-zero difference.

## Further reading

- Efron and Tibshirani, *An Introduction to the Bootstrap*.
- SciPy, [Bootstrap confidence interval](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html).
