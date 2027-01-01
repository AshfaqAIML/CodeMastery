---
lesson_id: MACHINE-LEARNING-EXP10-L05
title: "Prediction Intervals and Split Conformal Prediction"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 5
tags: "prediction-interval,conformal-prediction,coverage,regression,uncertainty"
---

# Prediction Intervals and Split Conformal Prediction

## Why this matters

A house-price model predicts ₹52 lakh. That point estimate hides uncertainty. A buyer may need to know whether a plausible range is ₹48–56 lakh or ₹35–69 lakh. A prediction interval communicates uncertainty for an individual future outcome rather than only average model error.

Split conformal prediction provides a simple way to construct intervals using a separate calibration sample. Its coverage guarantee relies on exchangeability between calibration examples and future examples; it does not guarantee that every individual interval is equally accurate.

## Learning objectives

- Distinguish point predictions, confidence intervals and prediction intervals.
- Explain empirical coverage and interval width.
- Describe split conformal prediction.
- Calculate a residual quantile from a calibration set.
- Evaluate coverage and width on a separate test set.
- State the exchangeability assumption and its limitations.

## Three different outputs

- **Point prediction:** one estimated value for a case.
- **Confidence interval:** uncertainty about a population quantity or fitted parameter.
- **Prediction interval:** a range intended to contain a future individual outcome at a stated coverage level.

A 90% prediction interval is designed so that, over repeated exchangeable future examples, about 90% of outcomes are covered by the procedure. It is not a statement that one particular case has exactly a 90% chance of lying inside its computed interval under every possible interpretation.

![A point prediction is a single value, while a prediction interval gives a lower and upper bound.](./05-point-and-interval.svg)

## Split conformal regression

Split conformal prediction divides labelled data into:
1. Training data to fit the prediction model.
2. Calibration data to calculate nonconformity scores.
3. Test data to evaluate the resulting intervals.

For a simple absolute-residual method:
- Fit a regression model on training data.
- Predict calibration targets.
- Calculate absolute residuals: `abs(y - prediction)`.
- Choose a finite-sample adjusted quantile of those residuals.
- Add and subtract that quantile from each future point prediction.

For nominal miscoverage `alpha`, a common finite-sample quantile rank is `ceil((n_cal + 1) * (1 - alpha))`, capped at the available calibration sample count. The method assumes calibration and future examples are exchangeable. Time trends, group dependence and distribution shift can break this assumption.

![Split conformal reserves separate training, calibration and test partitions.](./05-split-conformal-flow.svg)

## Runnable example

~~~python
import numpy as np
from sklearn.datasets import make_regression
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

X, y = make_regression(
    n_samples=3000, n_features=10, n_informative=7,
    noise=18.0, random_state=42
)
X_dev, X_test, y_dev, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42
)
X_train, X_cal, y_train, y_cal = train_test_split(
    X_dev, y_dev, test_size=0.25, random_state=43
)

model = RandomForestRegressor(
    n_estimators=200, min_samples_leaf=3,
    random_state=42, n_jobs=-1
)
model.fit(X_train, y_train)

residuals = np.abs(y_cal - model.predict(X_cal))
alpha = 0.10
n_cal = len(residuals)
rank = min(int(np.ceil((n_cal + 1) * (1 - alpha))), n_cal)
q_hat = np.sort(residuals)[rank - 1]

point = model.predict(X_test)
lower, upper = point - q_hat, point + q_hat
coverage = np.mean((y_test >= lower) & (y_test <= upper))
mean_width = np.mean(upper - lower)

print("Nominal coverage:", 1 - alpha)
print("Observed test coverage:", round(float(coverage), 3))
print("Mean interval width:", round(float(mean_width), 2))
print("Residual quantile:", round(float(q_hat), 2))
~~~

The test set is not used to fit the model or choose the interval quantile. The calibration set has that role. Report both coverage and width: a trivially wide interval can achieve high coverage while being unhelpful.

## Evaluate more than overall coverage

Coverage can differ across groups or ranges of predicted values. A global 90% coverage rate does not imply 90% coverage for every subgroup. Inspect interval width and coverage by meaningful slices, while keeping enough examples in each slice for a useful estimate.

For heteroscedastic data, where outcome noise changes across the feature space, a constant residual quantile may produce intervals that are too wide in quiet regions and too narrow in noisy regions. More advanced conformal methods can use local scale estimates, but their assumptions need careful review.

## Practical exercise

Use a regression dataset and create train, calibration and test partitions. Build 90% and 95% split-conformal intervals. Report observed coverage, mean interval width, coverage by a meaningful feature range, whether calibration and test data plausibly share a distribution, and what happens if test data are shifted.

### Answer guidance

Keep calibration separate from model fitting and final test evaluation. The 95% intervals should generally be wider than 90% intervals. Coverage is a sample estimate and can fluctuate. If future data are not exchangeable with calibration examples, nominal coverage may not hold.

## Common mistakes

- Calling a prediction interval a confidence interval for the mean.
- Using test data to calculate the conformal residual quantile.
- Reporting coverage without interval width.
- Assuming marginal coverage guarantees equal coverage for every subgroup.
- Ignoring dependence or temporal drift.
- Treating nominal coverage as a promise for one particular case.

## Summary

A prediction interval gives a range for an individual future outcome. Split conformal prediction uses training data to fit a model and a separate calibration set to determine a residual quantile. Evaluate coverage and width on untouched test data. The standard guarantee relies on exchangeability and is marginal rather than automatically subgroup-specific.

## Key terminology

- **Prediction interval:** Range intended to contain a future individual outcome.
- **Coverage:** Fraction of observed outcomes falling inside the interval.
- **Interval width:** Difference between upper and lower bounds.
- **Nonconformity score:** Measure of how unusual an outcome is relative to a prediction.
- **Calibration set:** Data used to choose the conformal quantile.
- **Exchangeability:** A condition under which observation order does not change their joint distribution.

## Knowledge check

1. How does a prediction interval differ from a point prediction?
2. Which partition determines the split-conformal residual quantile?
3. Why report interval width as well as coverage?
4. What assumption supports the basic split-conformal coverage result?
5. Does 90% marginal coverage guarantee 90% coverage for every subgroup?

**Answers:** 1. It reports a range rather than one value. 2. The separate calibration set. 3. Wide intervals can cover many outcomes but provide little precision. 4. Exchangeability of calibration and future examples. 5. No, subgroup coverage can differ.

## Further reading

- Scikit-learn, [Prediction intervals with conformal prediction](https://scikit-learn.org/stable/auto_examples/miscellaneous/plot_prediction_intervals.html).
- Angelopoulos and Bates, [A Gentle Introduction to Conformal Prediction](https://arxiv.org/abs/2107.07511).
