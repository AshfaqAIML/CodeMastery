---
lesson_id: MACHINE-LEARNING-CH09-L04
title: "Choosing the Metric That Matters"
chapter_id: MACHINE-LEARNING-CH09
course_id: MACHINE-LEARNING
status: completed
order: 4
---

# Choosing the Metric That Matters

## Lesson Overview

Imagine an airport security team checking bags. Missing a dangerous item and delaying an innocent traveller are both errors, but they do not have the same consequences. A useful model must be evaluated in a way that reflects the decision it supports.

A **metric** is a numerical measure that describes one aspect of a model's performance. This lesson explains how to choose a metric, understand its limits and select a classification threshold using validation data rather than guesswork.

## Learning Objectives

By the end of this lesson, you should be able to:

- Choose a metric that matches the prediction task and the cost of errors.
- Explain the main classification metrics and when they are useful.
- Distinguish threshold-based metrics from metrics that evaluate a range of scores.
- Select a decision threshold using validation data and an explicit cost rule.
- Evaluate the final chosen model and threshold on an untouched test set.
- Explain why no single metric is best for every project.

## Begin with the Real Decision

Before selecting a metric, answer:

1. What does the model predict?
2. Who acts on the result?
3. What happens after a positive prediction?
4. Which mistakes are most harmful?
5. How many alerts, reviews or interventions can the organisation handle?
6. Is the model's output a number, a category, a ranking or a forecast?

The metric should be chosen before looking at the final test result. Otherwise, it is easy to select whichever measure makes a weak model look best.

## Classification Metrics: Different Questions

A confusion matrix counts four kinds of binary classification outcomes. Suppose class 1 is the positive class.

| Actual outcome | Predicted positive | Predicted negative |
|---|---|---|
| Positive | True positive (TP) | False negative (FN) |
| Negative | False positive (FP) | True negative (TN) |

- A **true positive** is a positive case correctly identified.
- A **false positive** is a negative case incorrectly flagged.
- A **false negative** is a positive case missed by the model.
- A **true negative** is a negative case correctly left unflagged.

![A confusion matrix and the main metric questions it can answer](./04-metric-confusion-matrix.svg)

### Accuracy

\[
\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}
\]

Accuracy asks: “What fraction of all predictions were correct?” It is easy to understand, but it can hide poor performance on a rare class.

### Precision

\[
\text{Precision} = \frac{TP}{TP + FP}
\]

Precision asks: “When the model raises a positive alert, how often is it right?” It matters when false alarms are costly or review capacity is limited.

### Recall

\[
\text{Recall} = \frac{TP}{TP + FN}
\]

Recall asks: “Of all the real positive cases, how many did the model find?” It matters when missing a positive case is costly.

### Specificity

\[
\text{Specificity} = \frac{TN}{TN + FP}
\]

Specificity asks: “Of all the real negative cases, how many did the model correctly leave unflagged?”

### F1 and F-beta

F1 combines precision and recall using their harmonic mean:

\[
F_1 = 2 \times \frac{\text{Precision} \times \text{Recall}}
{\text{Precision} + \text{Recall}}
\]

F1 gives precision and recall equal weight. The more general F-beta measure lets you put more weight on recall or precision. Neither one automatically represents the real cost of errors.

### Balanced Accuracy

Balanced accuracy is the average recall across classes. In a binary problem, it is the average of sensitivity and specificity. It can be more informative than ordinary accuracy when class sizes differ.

## Thresholds Change Predictions

Many classifiers produce a score or probability for the positive class. A **decision threshold** is the cutoff used to turn that score into a class prediction.

At the common threshold of 0.5, a record is predicted positive when its estimated positive-class probability is at least 0.5. But 0.5 is not a universal rule.

Lowering the threshold usually increases the number of positive predictions. This can catch more real positive cases, increasing recall, but it may also create more false positives and reduce precision. Raising the threshold usually does the opposite.

The threshold should be chosen using validation data and an explicit decision rule. Do not choose it by repeatedly inspecting the final test set.

## Metrics That Use Scores Across Thresholds

Some measures consider model scores across many possible thresholds:

- **ROC-AUC** summarises how well the model ranks positive examples above negative examples across thresholds. It does not select one operating threshold.
- **Average precision** summarises the precision-recall curve. It is often useful when the positive class is rare.
- **Log loss** evaluates the quality of predicted probabilities and penalises confident wrong predictions.

These measures answer different questions. ROC-AUC can be useful for ranking, while precision-recall measures often give a clearer picture when the positive class is very uncommon. A metric should be interpreted alongside class prevalence and the real decision.

## Match the Metric to the Task

| Task or situation | Useful measures to consider | Main question |
|---|---|---|
| Regression with typical numerical errors | MAE, RMSE | How large are prediction errors? |
| Regression where very large errors are especially harmful | RMSE | Does the model make some very large mistakes? |
| Balanced classification | Accuracy, F1, confusion matrix | How often is the model correct and what errors occur? |
| Rare positive class | Precision, recall, F1, balanced accuracy, average precision | Does the model find the rare cases without excessive false alarms? |
| Ranking candidates for review | Precision at a chosen review capacity, recall at top-k, average precision | Are the most important cases near the top? |
| Probability estimates used in decisions | Log loss and calibration checks | Are the estimated probabilities trustworthy? |
| Different error costs | Expected cost based on FP and FN costs | Which decision policy has the lowest expected harm or cost? |

For regression, MAE reports the average absolute error in the target's units. RMSE also uses the target's units but penalises large errors more strongly. R-squared compares the model with a mean-prediction reference, but it should not be used alone to judge operational usefulness.

There is no universal metric ranking. The business decision, data distribution and cost of errors determine what matters.

## Choose a Threshold from Validation Data

Suppose a support team is reviewing customer cancellations. For this teaching example, assume:

- Each false positive costs 1 cost unit because it causes an unnecessary review.
- Each false negative costs 20 cost units because a cancellation is missed.
- The team wants to select a threshold that minimises the total cost on validation data.

These numbers are assumptions for the exercise, not industry facts. Real costs should be estimated with the people who own the process.

The following example uses three partitions:

- Training data fits the model.
- Validation data selects the threshold.
- Test data evaluates the selected threshold once.

The model is not refitted after the threshold is selected. This keeps the fitted score-producing model the same for validation threshold selection and final testing.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=2000,
    n_features=10,
    n_informative=5,
    n_redundant=1,
    weights=[0.90, 0.10],
    class_sep=1.0,
    random_state=42
)

# First reserve 20% for the final test.
X_development, X_test, y_development, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

# Split the remaining data into training and validation.
X_train, X_validation, y_train, y_validation = train_test_split(
    X_development,
    y_development,
    test_size=0.25,
    stratify=y_development,
    random_state=43
)

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(
        class_weight="balanced",
        max_iter=1000,
        random_state=42
    )
)

model.fit(X_train, y_train)

# Use validation probabilities to choose the threshold.
validation_probabilities = model.predict_proba(X_validation)[:, 1]

false_positive_cost = 1
false_negative_cost = 20

threshold_candidates = np.arange(0.10, 0.91, 0.05)
cost_records = []

for threshold in threshold_candidates:
    validation_predictions = (
        validation_probabilities >= threshold
    ).astype(int)

    tn, fp, fn, tp = confusion_matrix(
        y_validation,
        validation_predictions,
        labels=[0, 1]
    ).ravel()

    total_cost = (
        fp * false_positive_cost
        + fn * false_negative_cost
    )

    cost_per_1000 = total_cost / len(y_validation) * 1000

    cost_records.append((cost_per_1000, threshold, fp, fn))

best_cost, best_threshold, best_fp, best_fn = min(
    cost_records,
    key=lambda item: item[0]
)

print("Selected threshold:", round(float(best_threshold), 2))
print("Validation cost per 1,000:", round(float(best_cost), 2))
print("Validation false positives:", best_fp)
print("Validation false negatives:", best_fn)

# Evaluate the already-fitted model and selected threshold once on test.
test_probabilities = model.predict_proba(X_test)[:, 1]
test_predictions = (test_probabilities >= best_threshold).astype(int)

tn, fp, fn, tp = confusion_matrix(
    y_test,
    test_predictions,
    labels=[0, 1]
).ravel()

test_cost = fp * false_positive_cost + fn * false_negative_cost

print("\nFinal test results")
print("Precision:", round(precision_score(y_test, test_predictions, zero_division=0), 3))
print("Recall:", round(recall_score(y_test, test_predictions, zero_division=0), 3))
print("F1:", round(f1_score(y_test, test_predictions, zero_division=0), 3))
print("Confusion matrix:", [[tn, fp], [fn, tp]])
print("Test cost per 1,000:", round(test_cost / len(y_test) * 1000, 2))
~~~

The selected threshold depends on the validation examples and the assumed error costs. The final test result may be worse or better. That is expected: the test data are new evidence, not a guarantee that the validation choice was perfect.

A more advanced workflow may use cross-validated probability estimates for threshold selection and then a carefully defined final refit procedure. For this beginner example, keeping the fitted model fixed makes the validation/test boundary easier to understand.

## Calculate Cost from the Confusion Matrix

The example uses a simple total-cost rule:

\[
\text{Total Cost} = (FP \times C_{FP}) + (FN \times C_{FN})
\]

where \(C_{FP}\) is the cost of a false positive and \(C_{FN}\) is the cost of a false negative.

A real project may also include the cost of true positives, staff time, delayed action, customer impact and the capacity limit of the team. Write down assumptions and check them with the people who use the predictions.

The best threshold is not necessarily the threshold that maximises F1. It depends on the consequences and constraints of the decision.

## Common Mistakes

- **Choosing a metric after seeing the test results:** Decide what matters before final evaluation.
- **Using accuracy for every classification problem:** Class imbalance can hide rare-class failures.
- **Treating a probability as a guaranteed truth:** A predicted probability is an estimate, not certainty.
- **Assuming 0.5 is always correct:** The default threshold may not match the error costs.
- **Selecting a threshold on test data:** Use validation data for threshold decisions.
- **Maximising recall without checking false positives:** A team may receive more alerts than it can act on.
- **Using F1 as a business cost:** F1 is a summary measure; it does not directly encode money, safety or workload.
- **Ignoring probability calibration:** If actions depend on probability values, check whether those probabilities are reliable.

## Practical Exercise

A manufacturer predicts whether a machine will fail in the next day.

1. Name the positive class.
2. Describe the cost of a false negative.
3. Describe the cost of a false positive.
4. Decide whether recall, precision or an explicit cost rule should guide the decision.
5. Explain how a limited inspection team changes the metric choice.
6. Write down how you would use validation data to select a threshold.
7. State why the final test set must remain untouched.

### Answer Guidance

A false negative could mean a machine failure is missed, while a false positive could cause an unnecessary inspection or shutdown. If missing a failure is very costly, recall may be important, but the team must still account for inspection capacity and the cost of false alarms. A validation set can compare thresholds using a stated cost or review limit. The test set is used only after the decision rule is fixed.

## Knowledge Check

1. What does a confusion matrix count?
2. What is the difference between precision and recall?
3. When can accuracy be misleading?
4. What does ROC-AUC measure?
5. Why might average precision be useful for a rare positive class?
6. How does changing a decision threshold alter false positives and false negatives?
7. What is the difference between a validation set and a final test set?
8. Why is the lowest F1 threshold not always the best business threshold?

## Summary

Metrics describe different aspects of model behaviour. Choose them from the real task and the consequences of errors. Inspect the confusion matrix, compare precision and recall, and use ranking or probability metrics when appropriate. A decision threshold is a policy choice: select it using validation data and a stated rule, then evaluate once on an untouched test set.

## Key Terminology

- **Metric:** A numerical measure of one aspect of model performance.
- **Confusion matrix:** A table of correct and incorrect classification counts.
- **True positive:** A positive case correctly predicted as positive.
- **False positive:** A negative case incorrectly predicted as positive.
- **False negative:** A positive case incorrectly predicted as negative.
- **True negative:** A negative case correctly predicted as negative.
- **Precision:** The fraction of positive predictions that are correct.
- **Recall:** The fraction of actual positive cases that are found.
- **Specificity:** The fraction of actual negative cases correctly identified.
- **F1 score:** The harmonic mean of precision and recall.
- **Balanced accuracy:** The average recall across classes.
- **Decision threshold:** The score cutoff used to turn a model score into a class prediction.
- **ROC-AUC:** A ranking measure based on the receiver operating characteristic curve across thresholds.
- **Average precision:** A summary of the precision-recall curve.
- **Expected cost:** A measure of the impact of different prediction errors under stated cost assumptions.

## Further Reading

- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- [Scikit-learn: Confusion matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).
- [Scikit-learn: Precision-recall curve](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html).
- [Scikit-learn: Learning curves](https://scikit-learn.org/stable/modules/learning_curve.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
