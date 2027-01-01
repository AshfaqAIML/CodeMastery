---
lesson_id: MACHINE-LEARNING-EXP10-L02
title: "Precision–Recall Curves and Average Precision"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 2
tags: "precision-recall,average-precision,rare-events,ranking"
---

# Precision–Recall Curves and Average Precision

## Why this matters

A fraud detector may see 10,000 transactions but only 80 fraudulent ones. A model that labels every transaction legitimate achieves 99.2% accuracy while finding no fraud. Accuracy hides the task's central requirement: retrieve positive cases without overwhelming investigators with false alarms.

A precision–recall (PR) curve shows the relationship between precision and recall as the decision threshold changes. Average precision summarises the curve into one ranking-oriented value.

## Learning objectives

- Explain precision and recall as retrieval measures.
- Interpret a precision–recall curve.
- Explain how class prevalence affects baseline precision.
- Calculate average precision from model scores.
- Compare PR analysis with ROC analysis.
- Avoid selecting a threshold from the test set.

## Precision and recall as retrieval

Precision asks: among examples predicted positive, what fraction are truly positive? Recall asks: among all truly positive examples, what fraction did the model retrieve?

High recall finds most positive cases but may create many false alarms. High precision returns a cleaner list but may miss more positives. The right balance depends on review capacity and the harm of missing a case.

![A precision-recall curve traces the precision and recall trade-off as the score threshold moves.](./02-pr-curve.svg)

## Why prevalence matters

**Positive prevalence** is the fraction of examples that truly belong to the positive class. For a random ranking, expected precision is approximately the positive prevalence. If only 1% of examples are positive, a random alert list has about 1% precision on average.

PR curves are therefore especially informative for rare-positive problems. ROC curves plot true-positive rate against false-positive rate. Because false-positive rate divides by the number of actual negatives, it can look small even when the absolute number of false alarms is operationally large.

Neither curve is universally superior. ROC AUC is useful for ranking across thresholds; PR analysis focuses on the quality and completeness of positive retrieval. Report prevalence so readers can interpret the PR baseline.

## Average precision

Average precision (AP) summarises precision over recall increments. In scikit-learn, `average_precision_score` computes a weighted sum of precision values at recall changes. It is not necessarily identical to trapezoidal area under a linearly interpolated PR curve.

A higher AP generally indicates that positive examples tend to receive higher scores than negative examples. AP does not choose an operating threshold and does not guarantee that a particular alert list meets a team's precision requirement.

## Runnable example

~~~python
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    average_precision_score, precision_recall_curve, roc_auc_score
)
from sklearn.model_selection import train_test_split

X, y = make_classification(
    n_samples=5000, n_features=12, n_informative=5,
    n_redundant=2, weights=[0.97, 0.03],
    class_sep=1.0, random_state=42,
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)
model = RandomForestClassifier(
    n_estimators=250, min_samples_leaf=2,
    class_weight="balanced_subsample", random_state=42, n_jobs=-1,
)
model.fit(X_train, y_train)
scores = model.predict_proba(X_test)[:, 1]
precision, recall, thresholds = precision_recall_curve(y_test, scores)
print("Test prevalence:", round(float(y_test.mean()), 4))
print("Average precision:", round(average_precision_score(y_test, scores), 3))
print("ROC AUC:", round(roc_auc_score(y_test, scores), 3))
print("First PR points:", list(zip(
    precision[:4].round(3), recall[:4].round(3)
)))
~~~

The model returns scores, not a final alert policy. Use validation data to choose an operating threshold or review capacity. Keep the final test set for one evaluation after that policy is fixed.

## Read a PR curve responsibly

A useful report includes the positive-class definition, test prevalence and number of positives, AP, the curve with a horizontal reference at prevalence, precision and recall at the chosen operating point, and the alert volume implied by that point.

![The random-ranking reference for precision is the positive-class prevalence.](./02-prevalence-baseline.svg)

When comparing models, use the same examples and positive-class definition. Differences in prevalence across datasets can change PR curves, so be careful comparing AP from separate populations.

## Practical exercise

Create a dataset with 2% positive examples. Train a classifier and report prevalence, AP and ROC AUC. Plot the PR curve and prevalence reference. Choose a target recall using validation data, record precision and alert count at that point, and explain why accuracy would be misleading.

### Answer guidance

The random-ranking precision baseline should be close to 2%. A useful classifier should rank positives ahead of negatives and achieve AP above that baseline. Choose the threshold using validation data and review capacity, not by maximising a test-set metric.

## Common mistakes

- Reporting AP without positive prevalence.
- Treating AP as precision at one threshold.
- Comparing AP across populations with very different prevalence without qualification.
- Assuming ROC AUC and AP measure the same thing.
- Choosing a threshold on final test data.
- Reporting high recall without stating the false-alert burden.

## Summary

Precision measures the purity of positive predictions; recall measures how many actual positives are retrieved. A PR curve shows their trade-off across thresholds. Average precision summarises ranking quality and is especially useful when positives are uncommon. Report prevalence and an operating-point measure alongside AP.

## Key terminology

- **Positive prevalence:** Fraction of examples belonging to the positive class.
- **Precision:** Fraction of predicted positives that are truly positive.
- **Recall:** Fraction of actual positives retrieved.
- **PR curve:** Precision plotted against recall across thresholds.
- **Average precision:** Weighted summary of precision over recall increments.
- **Alert capacity:** Number of positive predictions a team can realistically review.

## Knowledge check

1. What does precision measure?
2. What does recall measure?
3. What is random-ranking precision approximately equal to?
4. Does AP choose a decision threshold?
5. Why can ROC AUC appear strong while alert workload is high?

**Answers:** 1. Proportion of predicted positives that are truly positive. 2. Proportion of actual positives retrieved. 3. Positive-class prevalence. 4. No, it summarises ranking across recall increments. 5. A low false-positive rate can still mean many false alarms when negatives are numerous.

## Further reading

- Scikit-learn, [Precision–recall example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html).
- Scikit-learn, [average_precision_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html).
