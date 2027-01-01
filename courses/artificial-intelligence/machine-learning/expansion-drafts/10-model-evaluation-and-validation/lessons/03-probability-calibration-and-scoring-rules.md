---
lesson_id: MACHINE-LEARNING-EXP10-L03
title: "Probability Calibration and Proper Scoring Rules"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 3
tags: "calibration,brier-score,log-loss,reliability-diagram,probabilities"
---

# Probability Calibration and Proper Scoring Rules

## Why this matters

A weather system that says "80% chance of rain" should be right about eight times out of ten across many comparable forecasts. A model can rank rainy days above dry days and still give probabilities that are systematically too high. Ranking and calibration are different properties.

When a prediction is used to plan staffing, allocate resources or estimate risk, the numerical probability matters.

## Learning objectives

- Define probability calibration.
- Distinguish ranking from calibration.
- Read a reliability diagram.
- Calculate Brier score and log loss.
- Fit a calibration method without contaminating evaluation data.
- Explain limitations of calibration plots on small samples.

## What does calibrated mean?

A binary classifier is calibrated when, among examples assigned probability near 0.7, approximately 70% are positive over a sufficiently large set of comparable predictions. Calibration is a frequency statement across groups of predictions, not a promise about one individual case.

A model can be well ranked but overconfident. It can also be calibrated overall while having poor ranking ability. Evaluate both properties when the application needs reliable probabilities.

![A reliability diagram compares average predicted probability with observed positive frequency.](./03-reliability-diagram.svg)

## Proper scoring rules

Two widely used probability scores are:
- **Brier score:** mean squared difference between predicted probability and binary outcome. Lower is better.
- **Log loss:** logarithmic loss that strongly penalises confident predictions that are wrong. Lower is better.

For binary outcomes (y_i \in \{0,1\}) and probabilities (p_i):

\[
\text{Brier} = \frac{1}{n}\sum_{i=1}^{n}(p_i-y_i)^2
\]

\[
\text{LogLoss} = -\frac{1}{n}\sum_{i=1}^{n}[y_i\log(p_i)+(1-y_i)\log(1-p_i)]
\]

Both reward probability forecasts close to observed outcomes. Interpret them alongside a reliability diagram and ranking metric.

## Inspect a reliability diagram

Scikit-learn's `calibration_curve` groups predictions into bins. For each bin, it compares mean predicted probability with observed fraction of positives. A perfectly calibrated model lies near the diagonal. Bin counts matter: a point based on 12 examples is less stable than one based on 1,200. State the binning strategy.

## Fit and assess calibration

The example compares an uncalibrated random forest with a sigmoid-calibrated version. The calibration object uses internal cross-validation on training data. The final test portion remains untouched.

~~~python
from sklearn.calibration import CalibratedClassifierCV, calibration_curve
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import brier_score_loss, log_loss, roc_auc_score
from sklearn.model_selection import train_test_split

X, y = make_classification(
    n_samples=4000, n_features=12, n_informative=6,
    weights=[0.75, 0.25], random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)
base = RandomForestClassifier(
    n_estimators=200, min_samples_leaf=2, random_state=42, n_jobs=-1
)
calibrated = CalibratedClassifierCV(
    estimator=RandomForestClassifier(
        n_estimators=200, min_samples_leaf=2,
        random_state=42, n_jobs=1
    ),
    method="sigmoid", cv=5,
)
base.fit(X_train, y_train)
calibrated.fit(X_train, y_train)

for name, model in [("base", base), ("calibrated", calibrated)]:
    probability = model.predict_proba(X_test)[:, 1]
    print(
        name,
        "Brier:", round(brier_score_loss(y_test, probability), 4),
        "Log loss:", round(log_loss(y_test, probability), 4),
        "ROC AUC:", round(roc_auc_score(y_test, probability), 4),
    )

fraction, mean_probability = calibration_curve(
    y_test, calibrated.predict_proba(X_test)[:, 1],
    n_bins=8, strategy="quantile"
)
print("Observed fraction:", fraction.round(3))
print("Mean predicted probability:", mean_probability.round(3))
~~~

Calibration is a model-fitting step. If you calibrate after looking at test results, the test set becomes part of development. Use cross-validation or a separate calibration set within development data.

![Calibration is fitted within development data and evaluated on a separate untouched test set.](./03-calibration-workflow.svg)

## Choosing a calibration method

- **Sigmoid calibration:** fits a logistic mapping from scores to probabilities. It is relatively compact and often useful with limited calibration data.
- **Isotonic calibration:** fits a flexible monotonic mapping. It can capture more shapes but may overfit when calibration data are scarce.
- **Temperature scaling:** commonly used for neural-network logits, especially in multiclass settings; it rescales logits without changing their ranking.

No method is automatically best. Compare on held-out predictions. Calibration may need revisiting when prevalence or data sources change.

## Practical exercise

Train a classifier and compare raw and calibrated probabilities. Report Brier score, log loss, ROC AUC and reliability diagrams. Include bin counts. Explain whether calibration changed ranking and whether probability scores improved.

### Answer guidance

Calibration can improve Brier score and log loss without meaningfully changing ROC AUC. Interpret a reliability diagram with bin counts and sampling uncertainty. If the calibration method was selected after examining final test data, that test result is no longer independent.

## Common mistakes

- Treating a probability between zero and one as automatically calibrated.
- Confusing calibration with classification accuracy.
- Drawing a reliability diagram without considering bin sizes.
- Fitting a calibrator on final test data.
- Using a flexible calibrator with too few examples.
- Reporting Brier score without a useful reference forecast.

## Summary

Calibration asks whether predicted probabilities agree with observed frequencies. Ranking and calibration are distinct. Reliability diagrams, Brier score and log loss provide complementary evidence. Fit calibration within development data and assess it on held-out predictions.

## Key terminology

- **Calibration:** Agreement between predicted probabilities and observed frequencies.
- **Reliability diagram:** Plot of observed positive frequency against mean predicted probability in bins.
- **Brier score:** Mean squared probability error for binary outcomes.
- **Log loss:** Logarithmic penalty for probabilistic predictions.
- **Sigmoid calibration:** Logistic mapping fitted to model scores.
- **Isotonic calibration:** Flexible monotonic mapping from scores to probabilities.

## Knowledge check

1. What does calibration mean for a group assigned probability 0.8?
2. Can a model have strong ROC AUC but poor calibration?
3. What does Brier score measure?
4. Why does log loss penalise confident wrong predictions?
5. Why must calibration be fitted without final test outcomes?

**Answers:** 1. About 80% of comparable cases should be positive in a sufficiently large sample. 2. Yes; ranking and probability reliability differ. 3. Mean squared difference between probability and binary outcome. 4. The logarithmic penalty grows sharply when the probability assigned to the true outcome approaches zero. 5. Otherwise test data influence development and no longer provide independent final evidence.

## Further reading

- Scikit-learn, [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html).
- Scikit-learn, [CalibratedClassifierCV](https://scikit-learn.org/stable/modules/generated/sklearn.calibration.CalibratedClassifierCV.html).
