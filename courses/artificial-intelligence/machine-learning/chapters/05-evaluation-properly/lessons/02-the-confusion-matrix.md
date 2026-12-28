---
lesson_id: MACHINE-LEARNING-CH05-L02
title: "The Confusion Matrix"
chapter_id: MACHINE-LEARNING-CH05
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 2
tags: "confusion-matrix,true-positive,false-positive,precision,recall,specificity,classification-metrics"
---

# The Confusion Matrix

## Why this matters

Imagine a security guard checking 100 people at a building entrance. Some people are authorised and some are not. The guard can make two kinds of mistakes: allow an unauthorised person through or stop an authorised person by mistake.

A classification model faces the same problem. It predicts a category, but its predictions do not always match reality. A **confusion matrix** is a small table that counts how often each actual category was predicted as each possible category.

Chapter 4 introduced the four outcomes of a binary classifier and used them to calculate precision and recall. Here we slow down and learn to read every cell, check the totals, derive the metrics and avoid a common software mistake: reversing the meaning of rows and columns.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a confusion matrix compares actual labels with predicted labels.
- Read the row and column meanings in scikit-learn's confusion matrix.
- Identify true positives, false positives, true negatives and false negatives.
- Derive precision, recall, specificity, accuracy, F1, negative predictive value and error rates.
- Recognise zero-denominator cases and report them honestly.
- Read a multiclass confusion matrix and its row and column totals.
- Calculate and display a confusion matrix with scikit-learn.

## Prerequisites

You should understand binary classification, the positive class, probability thresholds and basic arithmetic. You should also know the four outcomes introduced in Chapter 4.

## Read the table before calculating anything

Suppose a model predicts whether an online transaction is fraudulent.

For this lesson:

- Positive (1) means fraudulent.
- Negative (0) means legitimate.
- Actual means the correct label recorded for the example.
- Predicted means the label returned by the model.

Scikit-learn arranges the matrix so that **rows represent actual labels and columns represent predicted labels**. With labels ordered as 0 and 1, the table looks like this:

| Actual / Predicted | Predicted 0: legitimate | Predicted 1: fraud |
|---|---:|---:|
| **Actual 0: legitimate** | True negative (TN) | False positive (FP) |
| **Actual 1: fraud** | False negative (FN) | True positive (TP) |

![A binary confusion matrix with actual labels in rows, predicted labels in columns, and all four outcomes identified.](./02-confusion-matrix-anatomy.svg)

Read each cell carefully:

- **True negative (TN):** a legitimate transaction correctly predicted as legitimate.
- **False positive (FP):** a legitimate transaction incorrectly flagged as fraud. This is a false alarm.
- **False negative (FN):** a fraudulent transaction incorrectly allowed through. This is a missed positive.
- **True positive (TP):** a fraudulent transaction correctly flagged as fraud.

The word *positive* does not mean good, safe or correct. It simply names the class you decided to study. If the positive class is changed from fraud to legitimate, the interpretation of all four outcomes changes.

## Work through a complete matrix

Suppose 100 transactions were checked and the model produced this result:

| Actual / Predicted | Predicted legitimate | Predicted fraud | Actual total |
|---|---:|---:|---:|
| **Actual legitimate** | 40 (TN) | 10 (FP) | 50 |
| **Actual fraud** | 5 (FN) | 45 (TP) | 50 |
| **Predicted total** | 45 | 55 | 100 |

Before calculating a metric, check the totals:

- Actual legitimate: 40 + 10 = 50.
- Actual fraud: 5 + 45 = 50.
- Predicted legitimate: 40 + 5 = 45.
- Predicted fraud: 10 + 45 = 55.
- All examples: 40 + 10 + 5 + 45 = 100.

The model correctly classified 40 legitimate transactions and 45 fraudulent transactions. It made 10 false alarms and missed five fraudulent transactions.

## Derive the metrics from the cells

The value of a confusion matrix is that several measurements can be calculated from the same four counts.

### Precision

**Precision** asks: of everything the model predicted as positive, what fraction was truly positive?

Precision = TP / (TP + FP)

For the example:

Precision = 45 / (45 + 10) = 45 / 55 = 0.818

About 81.8 percent of the transactions flagged as fraud were actually fraud.

Precision is important when false alarms are expensive. A payment system that blocks legitimate purchases may frustrate customers and create extra work.

### Recall or sensitivity

**Recall** asks: of all truly positive examples, what fraction did the model find?

Recall = TP / (TP + FN)

For the example:

Recall = 45 / (45 + 5) = 45 / 50 = 0.90

The model found 90 percent of the fraudulent transactions. It missed 10 percent.

Recall is important when missing a positive case is dangerous or expensive. In a screening system, for example, a missed case may deserve more attention than an additional review.

### Specificity or true negative rate

**Specificity** asks: of all truly negative examples, what fraction did the model correctly identify?

Specificity = TN / (TN + FP)

For the example:

Specificity = 40 / (40 + 10) = 40 / 50 = 0.80

The model correctly left 80 percent of legitimate transactions unflagged.

### Accuracy

**Accuracy** asks: what fraction of all predictions were correct?

Accuracy = (TP + TN) / (TP + TN + FP + FN)

For the example:

Accuracy = (45 + 40) / 100 = 0.85

The model classified 85 percent of the transactions correctly.

Accuracy is simple, but it can hide the type of error. A model may achieve high accuracy by predicting the most common class while failing to identify the rare class. Always read the matrix and consider class balance.

### F1 score

The **F1 score** combines precision and recall using their harmonic mean:

F1 = 2 × Precision × Recall / (Precision + Recall)

For the example:

F1 = 2 × 0.818 × 0.90 / (0.818 + 0.90) ≈ 0.857

F1 is high only when both precision and recall are reasonably high. It is useful when both matter, but it does not represent every real-world cost. It does not directly include true negatives, and it treats precision and recall symmetrically.

### Negative predictive value

**Negative predictive value (NPV)** asks: of all predictions that were negative, what fraction were actually negative?

NPV = TN / (TN + FN)

For the example:

NPV = 40 / (40 + 5) = 0.889

About 88.9 percent of transactions predicted legitimate were actually legitimate.

### False-positive and false-negative rates

The **false-positive rate (FPR)** is the fraction of actual negatives incorrectly predicted positive:

FPR = FP / (FP + TN) = 10 / 50 = 0.20

The **false-negative rate (FNR)** is the fraction of actual positives incorrectly predicted negative:

FNR = FN / (FN + TP) = 5 / 50 = 0.10

Notice the relationships:

- Recall = 1 - FNR.
- Specificity = 1 - FPR.

These relationships are useful when reading ROC curves in the next lesson.

## Keep the denominator in view

Every metric is a fraction with a question behind it:

| Metric | Denominator | The group being examined |
|---|---|---|
| Precision | TP + FP | Predicted positives |
| Recall | TP + FN | Actual positives |
| Specificity | TN + FP | Actual negatives |
| Accuracy | All four cells | All examples |
| NPV | TN + FN | Predicted negatives |
| FPR | FP + TN | Actual negatives |
| FNR | FN + TP | Actual positives |

A common beginner mistake is to use the right numerator with the wrong denominator. Ask what group the question refers to before choosing the formula.

## What if a denominator is zero?

Imagine that a model predicts no examples as positive. Then TP + FP is zero, so precision cannot be calculated as an ordinary fraction.

This does not mean precision is automatically perfect. It means the model made no positive predictions, so the question "how many predicted positives were correct?" has no examples to examine.

Similarly, recall is undefined if the dataset contains no actual positive examples. In code, be explicit about how undefined values should be displayed. Do not silently describe a zero-denominator result as a successful model.

## Read a multiclass confusion matrix

Not every classification task has only two classes. A support system might classify a message as billing, delivery or account access.

For a three-class problem, the confusion matrix has three rows and three columns. Each row represents an actual class, and each column represents a predicted class.

| Actual / Predicted | Billing | Delivery | Account |
|---|---:|---:|---:|
| **Billing** | 32 | 4 | 2 |
| **Delivery** | 3 | 28 | 5 |
| **Account** | 1 | 6 | 29 |

The diagonal cells contain correct predictions. The off-diagonal cells contain errors.

For example, six actual account messages were predicted as delivery. The row total for account is 36, so the model found 29 of the 36 account messages. The column total for delivery is 38, meaning 38 messages were predicted as delivery.

For a particular class, you can calculate precision and recall by treating that class as positive and all other classes as negative. This is called a **one-versus-rest** view.

- Per-class precision asks how many predictions for that class were correct.
- Per-class recall asks how many actual examples of that class were found.
- Macro averaging calculates each class's metric and then takes the unweighted average.
- Weighted averaging calculates each class's metric and weights it by the number of actual examples in that class.

Macro and weighted averages answer different questions. Macro gives each class equal influence, while weighted averaging gives larger classes more influence.

## Calculate the matrix with Python

Scikit-learn's confusion_matrix function uses actual labels first and predicted labels second. Passing an explicit label order makes the output easier to interpret and prevents surprises if a class is absent in a particular sample.

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np
from sklearn.metrics import (
    confusion_matrix,
    classification_report,
)

# 0 = legitimate, 1 = fraud
y_true = np.array([0] * 50 + [1] * 50)
y_pred = np.array(
    [0] * 40 + [1] * 10 +
    [0] * 5 + [1] * 45
)

matrix = confusion_matrix(
    y_true,
    y_pred,
    labels=[0, 1],
)

print("Rows are actual labels; columns are predictions.")
print(matrix)

tn, fp, fn, tp = matrix.ravel()

def safe_divide(numerator, denominator):
    if denominator == 0:
        return float("nan")
    return numerator / denominator

precision = safe_divide(tp, tp + fp)
recall = safe_divide(tp, tp + fn)
specificity = safe_divide(tn, tn + fp)
accuracy = safe_divide(tp + tn, matrix.sum())
f1 = safe_divide(
    2 * precision * recall,
    precision + recall,
)
npv = safe_divide(tn, tn + fn)

print(f"TN={tn}, FP={fp}, FN={fn}, TP={tp}")
print(f"Precision:   {precision:.3f}")
print(f"Recall:      {recall:.3f}")
print(f"Specificity: {specificity:.3f}")
print(f"Accuracy:    {accuracy:.3f}")
print(f"F1:          {f1:.3f}")
print(f"NPV:         {npv:.3f}")

print(
    classification_report(
        y_true,
        y_pred,
        labels=[0, 1],
        target_names=["Legitimate", "Fraud"],
        zero_division=0,
    )
)
```

The printed matrix should be:

```text
[[40 10]
 [ 5 45]]
```

The output is arranged as TN, FP on the first row, and FN, TP on the second row. The values above give precision about 0.818, recall 0.900, specificity 0.800, accuracy 0.850, F1 about 0.857 and NPV about 0.889.

## Normalised confusion matrices

A normalised matrix displays proportions instead of raw counts.

- Normalising by actual rows shows the fraction of each actual class sent to each predicted class.
- Normalising by predicted columns shows the composition of each predicted class.
- Normalising over the whole matrix shows each cell as a fraction of all examples.

Scikit-learn supports these options through the normalize argument: "true", "pred" and "all". The raw counts are often useful alongside the normalised values because proportions can hide how few examples were observed.

## Common mistakes

- **Reversing rows and columns.** State whether rows mean actual labels and columns mean predictions. Scikit-learn uses that convention.
- **Forgetting which class is positive.** Write the positive class in the report before interpreting precision and recall.
- **Calling accuracy enough.** Inspect which kinds of errors the model makes.
- **Using the wrong denominator.** Decide whether the question concerns predicted positives, actual positives, actual negatives or all examples.
- **Ignoring a zero denominator.** Report an undefined metric transparently.
- **Comparing raw counts across different dataset sizes.** Use proportions when sizes differ, but retain counts for context.
- **Reading multiclass averages without understanding them.** Macro and weighted averages are not interchangeable.

## Practical exercise

A model classifies 200 customer support messages into urgent and ordinary. The positive class is urgent.

Its confusion matrix is:

| Actual / Predicted | Predicted ordinary | Predicted urgent |
|---|---:|---:|
| **Actual ordinary** | 120 | 20 |
| **Actual urgent** | 15 | 45 |

1. Identify TN, FP, FN and TP.
2. Calculate precision, recall, specificity and accuracy.
3. Calculate the false-positive and false-negative rates.
4. Explain which kind of mistake creates extra work for the support team.
5. Explain why a team should not report only accuracy.

### Answer guidance

TN = 120, FP = 20, FN = 15 and TP = 45. Precision is 45 / 65, or about 0.692. Recall is 45 / 60, or 0.75. Specificity is 120 / 140, or about 0.857. Accuracy is 165 / 200, or 0.825. The false-positive rate is about 0.143 and the false-negative rate is 0.25. A false positive sends an ordinary message for urgent handling; a false negative leaves an urgent message untreated. Which is more serious depends on the service promise and the cost of delay.

## Summary

A confusion matrix counts predictions by comparing actual labels with predicted labels. In scikit-learn, rows are actual classes and columns are predicted classes. For binary classification with labels 0 and 1, the cells are TN, FP, FN and TP. Precision, recall, specificity, accuracy, F1, NPV and error rates are all derived from these counts. Always define the positive class, check denominators and interpret class imbalance before making a judgement.

## Key terminology

| Term | Meaning |
|---|---|
| Confusion matrix | A table comparing actual and predicted classes. |
| True positive | An actual positive correctly predicted positive. |
| False positive | An actual negative incorrectly predicted positive. |
| True negative | An actual negative correctly predicted negative. |
| False negative | An actual positive incorrectly predicted negative. |
| Precision | The share of predicted positives that are truly positive. |
| Recall | The share of actual positives correctly found. |
| Specificity | The share of actual negatives correctly identified. |
| NPV | The share of predicted negatives that are truly negative. |
| Macro average | The unweighted average across classes. |
| Weighted average | The average across classes weighted by class support. |

## Knowledge assessment

1. In scikit-learn, what do the rows and columns of a confusion matrix represent?
2. Which cell represents a false alarm?
3. What denominator is used for precision?
4. What denominator is used for recall?
5. Why can accuracy look high when a model misses nearly every rare positive case?
6. What happens when a model makes no positive predictions?
7. What is the difference between macro and weighted averages?

## Further reading

- Scikit-learn, [confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).
- Scikit-learn, [Classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics).
- Scikit-learn, [classification_report](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html).
