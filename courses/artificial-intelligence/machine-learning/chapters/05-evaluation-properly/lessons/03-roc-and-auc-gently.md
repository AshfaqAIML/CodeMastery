---
lesson_id: MACHINE-LEARNING-CH05-L03
title: "ROC and AUC, Gently"
chapter_id: MACHINE-LEARNING-CH05
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 3
tags: "roc,auc,roc-auc,threshold,false-positive-rate,true-positive-rate,ranking"
---

# ROC and AUC, Gently

## Why this matters

Imagine a school receives 100 applications for a limited number of places. A screening system gives every application a score. The school has not yet decided how high a score must be before an applicant is shortlisted.

At a strict threshold, only the highest-scoring applications are shortlisted. At a relaxed threshold, more applicants are shortlisted, including some who are not suitable. The threshold changes the number of people accepted and the number of suitable people missed.

A classifier behaves similarly. It can produce a probability or score for each example, and a threshold turns those scores into positive or negative decisions. The **receiver operating characteristic curve**, usually called the **ROC curve**, shows how the trade-off changes as the threshold moves. **Area under the curve (AUC)** summarises the ROC curve with one number.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a classifier's score and its final class decision are different.
- Define the true-positive rate and false-positive rate.
- Read the axes and points of a ROC curve.
- Explain how changing the threshold moves the ROC point.
- Interpret ROC AUC as a measure of ranking quality.
- Calculate ROC AUC with scikit-learn.
- Describe important limitations of ROC AUC and situations where a precision-recall curve may be more informative.

## Prerequisites

You should understand positive and negative classes, probability scores and decision thresholds from Chapter 4. You should be able to read a confusion matrix and calculate recall and specificity from Lesson 2.

## A score is not the same as a decision

A classifier may assign these scores to four messages:

| Message | Actual class | Positive-class score |
|---|---|---:|
| A | Positive | 0.90 |
| B | Negative | 0.80 |
| C | Positive | 0.40 |
| D | Negative | 0.10 |

A score of 0.90 means the model places A high on its positive-class scale. The score is not itself a final decision. To make a decision, the team must choose a threshold.

At a threshold of 0.50, A and B are predicted positive. At a threshold of 0.85, only A is predicted positive. At a threshold of 0.05, all four are predicted positive.

Each threshold creates a different confusion matrix. A ROC curve gathers the rates from many thresholds into one picture.

## Two rates form the ROC curve

The vertical axis is the **true-positive rate (TPR)**. It is the same quantity as recall:

TPR = TP / (TP + FN)

It answers: of all actual positive examples, how many did the model find?

The horizontal axis is the **false-positive rate (FPR)**:

FPR = FP / (FP + TN)

It answers: of all actual negative examples, how many did the model incorrectly flag?

A useful classifier aims for a high TPR and a low FPR. The ideal point is the upper-left corner: TPR = 1 and FPR = 0. The model catches every positive example without falsely flagging any negative example.

![A ROC curve plots false-positive rate on the horizontal axis and true-positive rate on the vertical axis, with the random-ranking diagonal and ideal upper-left point.](./03-roc-curve-and-auc.svg)

## Follow the threshold through four examples

Return to messages A, B, C and D.

| Threshold | Predicted positive | TP | FP | FN | TN | TPR | FPR |
|---:|---|---:|---:|---:|---:|---:|---:|
| 0.95 | none | 0 | 0 | 2 | 2 | 0.00 | 0.00 |
| 0.85 | A | 1 | 0 | 1 | 2 | 0.50 | 0.00 |
| 0.50 | A, B | 1 | 1 | 1 | 1 | 0.50 | 0.50 |
| 0.05 | A, B, C, D | 2 | 2 | 0 | 0 | 1.00 | 1.00 |

At a very high threshold, the model predicts no positives. Both rates are zero, so the ROC point is (0, 0).

As the threshold falls, more examples become positive. The model may find more actual positives, increasing TPR, but it may also incorrectly flag more actual negatives, increasing FPR.

At a sufficiently low threshold, every example is predicted positive. TPR and FPR both become 1, so the point is (1, 1).

The ROC curve connects the points produced by the available score thresholds. A curve closer to the upper-left corner generally indicates better separation between positive and negative examples.

## What does AUC mean?

The **area under the ROC curve** measures the area between the ROC curve and the horizontal axis, across the full false-positive-rate range from 0 to 1.

AUC is often called ROC AUC or AUROC. Its value can be interpreted in a useful way:

Imagine choosing one positive example and one negative example at random. AUC is the probability that the model gives the positive example a higher score than the negative example, with ties counted as half a success.

For the four messages:

- Positive examples: A has 0.90 and C has 0.40.
- Negative examples: B has 0.80 and D has 0.10.
- A outranks both negatives: 2 successful pairs.
- C outranks D but not B: 1 successful pair.
- There are 2 × 2 = 4 positive-negative pairs.
- The model wins 3 of 4 pairs, so AUC = 3 / 4 = 0.75.

This is a ranking interpretation. The model gave a higher score to a randomly selected positive than a randomly selected negative in 75 percent of pairs for this tiny example.

## A practical interpretation guide

AUC values are often interpreted as follows:

| ROC AUC | General interpretation |
|---:|---|
| 1.00 | Perfect ranking on the evaluated examples. |
| Around 0.90 | Strong separation in many applications. |
| Around 0.80 | Useful separation may be present. |
| Around 0.70 | Some ranking signal, but errors may still be substantial. |
| Around 0.50 | Ranking is similar to random ordering in expectation. |
| Below 0.50 | The ranking may be reversed or the positive class may be defined incorrectly. |

These are broad descriptions, not universal quality labels. Whether an AUC is useful depends on the problem, the costs of mistakes, the dataset and the way the model will be used. An AUC of 0.80 does not mean the model is 80 percent accurate.

## Calculate ROC AUC with Python

The example below trains a logistic-regression classifier and calculates its ROC curve and AUC on a held-out test set.

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
import matplotlib.pyplot as plt

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_curve, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=1000,
    n_features=12,
    n_informative=6,
    n_redundant=2,
    weights=[0.65, 0.35],
    class_sep=0.9,
    flip_y=0.03,
    random_state=42,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42,
)

model = Pipeline(
    steps=[
        ("scale", StandardScaler()),
        ("classifier", LogisticRegression(max_iter=1000)),
    ]
)

model.fit(X_train, y_train)

# Column 1 contains scores for class label 1.
positive_scores = model.predict_proba(X_test)[:, 1]

fpr, tpr, thresholds = roc_curve(
    y_test,
    positive_scores,
    pos_label=1,
)

area = roc_auc_score(y_test, positive_scores)

print(f"ROC AUC: {area:.3f}")
print("First thresholds:", thresholds[:5])

plt.figure(figsize=(7, 5))
plt.plot(fpr, tpr, label=f"Logistic regression (AUC = {area:.3f})")
plt.plot([0, 1], [0, 1], linestyle="--", label="Random ranking")
plt.xlabel("False-positive rate")
plt.ylabel("True-positive rate")
plt.title("ROC curve")
plt.legend()
plt.grid(alpha=0.25)
plt.tight_layout()
plt.show()
```

The diagonal line represents random ranking in expectation. A model's curve above this line is generally ranking positives ahead of negatives more often than random ordering would. The exact score may vary if you change the data-generation settings or random seed.

The probability column must correspond to the intended positive class. In this example, labels are 0 and 1, and the second column represents class 1. With other label names or a different class ordering, inspect the fitted model's class labels before selecting a probability column.

## The threshold list

Scikit-learn's roc_curve function returns three arrays:

- FPR: the false-positive rate at each point.
- TPR: the true-positive rate at each point.
- thresholds: the score threshold used to create each point.

The thresholds are returned in decreasing order. The first threshold is infinity in current scikit-learn versions, representing a rule that predicts every example as negative. This creates the starting point (0, 0).

The ROC curve does not tell you which threshold to deploy. It shows the available trade-offs. A team must choose a threshold using the costs of false positives and false negatives, operational capacity, and validation data. The final test set should not be used to repeatedly select the threshold.

## ROC AUC is not the whole evaluation

ROC AUC is useful, but it answers a particular question: how well does the model rank positive examples above negative examples across thresholds?

It does not answer all of these questions:

- Are the predicted probabilities well calibrated? A model can rank examples well while its probability estimates are systematically too high or too low.
- What precision will the system achieve at the chosen threshold?
- How many alerts will the team need to review?
- What is the cost of a false positive or false negative?
- Does the model perform well for each important subgroup?
- Will the ranking remain strong when the data changes?

For these questions, inspect additional evidence. Use a confusion matrix and precision/recall at the chosen threshold. Check probability calibration if the probabilities themselves drive decisions. Examine group-specific performance and the consequences of errors.

## When a precision-recall curve may be more useful

Suppose only one transaction in every thousand is fraudulent. A model that flags many legitimate transactions can have a seemingly small false-positive rate because there are so many legitimate transactions.

In a highly imbalanced problem, a precision-recall curve can make the number of false alarms among predicted positives easier to understand. It plots precision against recall at different thresholds. Compare it with the baseline positive-class prevalence and consider the number of cases that operations staff can review.

ROC AUC and precision-recall analysis are not enemies. They answer related but different questions. Use the one that aligns with the task, and report the positive-class prevalence so the reader understands the setting.

## Common mistakes

- **Calling AUC accuracy.** It measures ranking across thresholds, not the share of correct decisions at one threshold.
- **Using predicted labels instead of scores.** ROC needs scores or decision values, not only 0/1 predictions.
- **Selecting a threshold from the test set.** Choose settings with validation data, then use the test set once.
- **Selecting the wrong probability column.** Confirm which class each probability column belongs to.
- **Treating a high AUC as proof of useful probabilities.** Ranking quality and calibration are different properties.
- **Ignoring imbalance.** In a rare-positive problem, inspect precision, workload and a precision-recall curve too.
- **Assuming one threshold fits every context.** The cost of errors and available review capacity matter.

## Practical exercise

A model gives the following scores:

| Example | Actual class | Score |
|---|---:|---:|
| P1 | 1 | 0.95 |
| N1 | 0 | 0.85 |
| P2 | 1 | 0.60 |
| N2 | 0 | 0.55 |
| P3 | 1 | 0.40 |
| N3 | 0 | 0.10 |

1. Use a threshold of 0.70 and calculate TP, FP, FN and TN.
2. Calculate TPR and FPR at that threshold.
3. Rank each positive-negative pair and estimate the AUC by counting how often the positive score is higher.
4. Explain why a threshold of 0.70 might be unsuitable if the cost of missing a positive example is very high.
5. Explain why AUC does not tell the team how many alerts it will receive at one chosen threshold.

### Answer guidance

At 0.70, P1 is the only predicted positive. Therefore TP = 1, FP = 0, FN = 2 and TN = 3. TPR = 1 / 3 and FPR = 0 / 3 = 0. For the ranking exercise, compare each positive score with each of the three negative scores. P1 outranks all three; P2 outranks N2 and N3 but not N1; P3 outranks N3 only. There are 6 successful pairs out of 9, so AUC = 6 / 9 ≈ 0.667. A threshold is a decision policy and must reflect the cost of missed cases.

## Summary

A ROC curve plots the true-positive rate against the false-positive rate as a classifier's score threshold changes. It shows the trade-off between finding positive examples and falsely flagging negative ones. ROC AUC summarises the ranking quality: it can be interpreted as the chance that a randomly selected positive receives a higher score than a randomly selected negative. It is not accuracy, does not choose a threshold and does not measure calibration. Use it alongside the confusion matrix, precision, recall, class prevalence and the costs of errors.

## Key terminology

| Term | Meaning |
|---|---|
| ROC curve | A plot of true-positive rate against false-positive rate over thresholds. |
| TPR | The share of actual positives correctly identified; recall. |
| FPR | The share of actual negatives incorrectly predicted positive. |
| ROC AUC / AUROC | The area under the ROC curve. |
| Ranking quality | How well the model orders positive examples above negative examples. |
| Calibration | How closely predicted probabilities match observed outcome frequencies. |
| Precision-recall curve | A plot of precision against recall over thresholds. |

## Knowledge assessment

1. What do the horizontal and vertical axes of a ROC curve represent?
2. Why does a threshold change the confusion matrix?
3. What does ROC AUC mean in terms of a randomly selected positive-negative pair?
4. Is an AUC of 0.85 the same as 85 percent accuracy?
5. Why can a model have strong AUC but poorly calibrated probabilities?
6. Why can precision-recall analysis be especially informative for rare positive classes?
7. Which dataset should be used to select the operating threshold?

## Further reading

- Scikit-learn, [roc_curve](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_curve.html).
- Scikit-learn, [roc_auc_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html).
- Scikit-learn, [Classification metrics and ROC analysis](https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics).
- Scikit-learn, [Precision-recall curve](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html).
