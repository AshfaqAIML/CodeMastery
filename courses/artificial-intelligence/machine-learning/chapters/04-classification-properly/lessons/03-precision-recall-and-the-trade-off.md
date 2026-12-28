---
lesson_id: MACHINE-LEARNING-CH04-L03
title: "Precision, Recall and the Trade-Off"
chapter_id: MACHINE-LEARNING-CH04
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 3
tags: "precision,recall,f1,confusion-matrix,threshold,false-positive,false-negative"
---

# Precision, Recall and the Trade-Off

## Why this matters

Imagine an email filter that marks messages as spam. If it marks an important email as spam, you may miss a meeting. If it allows spam into your inbox, you may have to delete a few extra messages.

A classifier can make different kinds of mistakes. The right way to judge it depends on which mistakes matter most. A single accuracy number may hide an important problem, especially when one class is much more common than the other.

This lesson introduces the confusion matrix, precision, recall and F1. You will also see how changing a decision threshold changes the balance between false alarms and missed cases.

## Learning objectives

By the end of this lesson, you should be able to:

- Read a binary confusion matrix and identify its four outcomes.
- Calculate precision, recall, specificity, accuracy and F1.
- Explain false positives and false negatives using a practical example.
- Describe why accuracy can be misleading when classes are imbalanced.
- Explain how changing a probability threshold affects precision and recall.
- Choose a threshold using the cost of false positives and false negatives.
- Calculate classification metrics using scikit-learn.

## Prerequisites

Lessons 1 and 2 of this chapter: Logistic Regression: Scoring into Categories, and Decision Trees. You should understand positive and negative classes, predicted probabilities, thresholds and training/validation/test splits.

## The four possible outcomes

A binary classifier compares a predicted class with the actual class. There are four possible outcomes:

- **True positive (TP):** the case is positive, and the model predicts positive.
- **False positive (FP):** the case is negative, but the model predicts positive. This is also called a false alarm.
- **True negative (TN):** the case is negative, and the model predicts negative.
- **False negative (FN):** the case is positive, but the model predicts negative. This is a missed positive case.

These four values form a **confusion matrix**.

![A binary confusion matrix shows true positives, false positives, false negatives and true negatives.](./03-confusion-matrix.svg)

For a spam filter, the positive class might be Spam:

- TP: spam correctly caught.
- FP: an ordinary email incorrectly sent to spam.
- TN: an ordinary email correctly left in the inbox.
- FN: spam incorrectly left in the inbox.

The same names can be used in other tasks. Always state which event is positive before interpreting the numbers.

## A worked confusion-matrix example

Suppose a classifier is tested on 100 messages. The results are:

| | Predicted spam | Predicted not spam |
|---|---:|---:|
| **Actual spam** | 30 (TP) | 20 (FN) |
| **Actual not spam** | 10 (FP) | 40 (TN) |

Check that the totals match:

- Actual spam: 30 + 20 = 50.
- Actual not spam: 10 + 40 = 50.
- Predicted spam: 30 + 10 = 40.
- Predicted not spam: 20 + 40 = 60.
- Total: 30 + 20 + 10 + 40 = 100.

Now we can calculate several useful measurements.

## Precision: how trustworthy are positive predictions?

**Precision** asks:

> Of all examples the model predicted as positive, how many were truly positive?

The formula is:

\[
Precision = \frac{TP}{TP + FP}
\]

For our example:

\[
Precision = \frac{30}{30+10}
= \frac{30}{40}
= 0.75
\]

Precision is 0.75, or 75 percent. Three out of every four messages predicted as spam were actually spam in this test.

A high precision means the model makes relatively few false-positive predictions among the cases it flags.

Precision matters when false alarms are costly. For example, if a system blocks customer payments, a false positive may prevent a legitimate payment and create a serious customer problem.

## Recall: how many positive cases did the model find?

**Recall** asks:

> Of all examples that were truly positive, how many did the model correctly identify?

The formula is:

\[
Recall = \frac{TP}{TP + FN}
\]

For our example:

\[
Recall = \frac{30}{30+20}
= \frac{30}{50}
= 0.60
\]

Recall is 0.60, or 60 percent. The model found 60 percent of the spam messages and missed the other 40 percent.

Recall matters when missing a positive case is costly. A safety alert system may prefer to flag more possible problems, even if some alerts turn out to be false alarms.

## Specificity and accuracy

Two other useful measurements are:

**Specificity** asks how many actual negatives the model correctly identifies:

\[
Specificity = \frac{TN}{TN + FP}
= \frac{40}{40+10}
= 0.80
\]

**Accuracy** asks what fraction of all predictions were correct:

\[
Accuracy = \frac{TP + TN}{TP + FP + FN + TN}
\]

For our example:

\[
Accuracy = \frac{30+40}{100}=0.70
\]

Accuracy is 70 percent. It is easy to understand, but it does not explain which kind of mistake the model makes. Precision and recall give more detail about the positive class.

## F1: one number combining precision and recall

The **F1 score** combines precision and recall using their harmonic mean:

\[
F1 = 2 \times \frac{Precision \times Recall}{Precision + Recall}
\]

For the example:

\[
F1 = 2 \times \frac{0.75 \times 0.60}{0.75+0.60}
\approx 0.667
\]

F1 is approximately 0.667.

The harmonic mean becomes low when either precision or recall is low. That makes F1 useful when you want both to be reasonably strong.

But F1 does not describe every business cost. It gives precision and recall equal importance in its formula, and it does not include true negatives directly. A team should not choose F1 simply because it is a familiar metric.

## Compare the metrics

| Metric | Question it answers | Formula |
|---|---|---|
| Precision | How many predicted positives were correct? | TP / (TP + FP) |
| Recall | How many actual positives were found? | TP / (TP + FN) |
| Specificity | How many actual negatives were found? | TN / (TN + FP) |
| Accuracy | How many predictions were correct overall? | (TP + TN) / Total |
| F1 | How well are precision and recall balanced? | 2 × (Precision × Recall) / (Precision + Recall) |

For the worked example:

| Metric | Result |
|---|---:|
| Precision | 0.75 |
| Recall | 0.60 |
| Specificity | 0.80 |
| Accuracy | 0.70 |
| F1 | 0.667 |

## Why accuracy can be misleading

Imagine a service receives 1,000 transaction alerts, but only 20 are genuinely fraudulent. A model that predicts every transaction as legitimate is correct on 980 examples.

Its accuracy is 98 percent, but it catches none of the fraudulent transactions. Its recall for the fraud class is zero.

This is a class-imbalance problem: one class is much more common than the other. In such settings, always inspect class counts and metrics for the class that matters. Precision, recall, F1, specificity and the confusion matrix often reveal more than accuracy alone.

## The threshold changes the trade-off

In Lesson 1, logistic regression produced a probability and a threshold converted it into a predicted class.

For a binary classifier, lowering the threshold usually means more examples are predicted positive. This tends to increase recall because fewer actual positives are missed. It may also reduce precision because more negative examples are incorrectly flagged.

Raising the threshold usually means fewer examples are predicted positive. This tends to reduce false alarms and can improve precision, but it may miss more positive cases and reduce recall.

These are common patterns, not a promise that every dataset will show a perfectly smooth change. Measure the results on the validation set.

### A threshold comparison

Suppose a model is evaluated on the same 100 examples with different thresholds:

| Threshold | TP | FP | FN | TN | Precision | Recall |
|---:|---:|---:|---:|---:|---:|---:|
| 0.30 | 42 | 28 | 8 | 22 | 0.60 | 0.84 |
| 0.60 | 32 | 12 | 18 | 38 | 0.73 | 0.64 |
| 0.80 | 20 | 4 | 30 | 46 | 0.83 | 0.40 |

As the threshold rises in this illustrative example:

- Precision increases from 0.60 to 0.83.
- Recall falls from 0.84 to 0.40.
- False positives fall from 28 to 4.
- False negatives rise from 8 to 30.

The table helps a team decide which type of mistake it can tolerate. It is not a way to pick a threshold without understanding the task.

## Choose a threshold using the cost of mistakes

Imagine a subscription company wants to identify customers who may leave. If the company flags a customer who would have stayed, it spends ₹100 on an unnecessary retention contact. If it fails to flag a customer who leaves, the estimated lost contribution is ₹2,000.

Use the threshold comparison above as a made-up example. The estimated cost is:

\[
Cost = FP \times 100 + FN \times 2000
\]

| Threshold | False-positive cost | False-negative cost | Total estimated cost |
|---:|---:|---:|---:|
| 0.30 | 28 × ₹100 = ₹2,800 | 8 × ₹2,000 = ₹16,000 | ₹18,800 |
| 0.60 | 12 × ₹100 = ₹1,200 | 18 × ₹2,000 = ₹36,000 | ₹37,200 |
| 0.80 | 4 × ₹100 = ₹400 | 30 × ₹2,000 = ₹60,000 | ₹60,400 |

Under these assumed costs, the lower threshold has the smallest estimated total cost because missing a customer who leaves is much more expensive than contacting a customer who would have stayed.

The result could change if the costs changed. These values are illustrative; a real organisation should estimate costs from its own process and consider capacity limits, customer experience and other consequences.

The key lesson is that there is no universally best threshold. It depends on the model's probabilities, the validation data and the cost of each kind of error.

## Calculate classification metrics with scikit-learn

scikit-learn provides functions for confusion matrices and classification metrics. This example reproduces the hand-worked counts:

~~~bash
python -m pip install scikit-learn
~~~

~~~python
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)

# 1 means spam (positive); 0 means not spam (negative).
y_true = [1] * 50 + [0] * 50
y_pred = (
    [1] * 30 + [0] * 20
    + [1] * 10 + [0] * 40
)

matrix = confusion_matrix(y_true, y_pred, labels=[1, 0])
precision = precision_score(y_true, y_pred, pos_label=1)
recall = recall_score(y_true, y_pred, pos_label=1)
f1 = f1_score(y_true, y_pred, pos_label=1)
accuracy = accuracy_score(y_true, y_pred)

print("Confusion matrix (positive class first):")
print(matrix)
print("Precision:", round(precision, 3))
print("Recall:", round(recall, 3))
print("F1:", round(f1, 3))
print("Accuracy:", round(accuracy, 3))
~~~

The selected label order makes the printed matrix read as:

~~~text
[[30 20]
 [10 40]]
~~~

That is TP and FN in the first row, then FP and TN in the second row because the labels were passed as [1, 0]. Always inspect the label order when reading a confusion matrix.

In most scikit-learn examples, the default matrix layout uses class 0 first and class 1 second. You can use the explicit labels argument when you want to control the order.

## A threshold experiment with predicted probabilities

The next example shows how to use the same probabilities with two different thresholds. It uses a small array so you can see every result:

~~~python
import numpy as np
from sklearn.metrics import confusion_matrix, precision_score, recall_score

y_true = np.array([1, 1, 1, 1, 0, 0, 0, 0])
positive_probability = np.array([0.92, 0.73, 0.62, 0.41, 0.81, 0.55, 0.32, 0.12])

for threshold in [0.4, 0.7]:
    y_pred = (positive_probability >= threshold).astype(int)

    print(f"\\nThreshold: {threshold}")
    print("Confusion matrix:")
    print(confusion_matrix(y_true, y_pred, labels=[1, 0]))
    print("Precision:", round(precision_score(y_true, y_pred, zero_division=0), 3))
    print("Recall:", round(recall_score(y_true, y_pred, zero_division=0), 3))
~~~

This is a teaching example, not a fitted model. It demonstrates that a threshold changes the predicted labels while the probability values remain unchanged.

## Practical exercise

A classifier predicts whether a parcel will be delayed. The positive class is Delayed. On 120 labelled examples, it produces:

| | Predicted delayed | Predicted on time |
|---|---:|---:|
| **Actually delayed** | 36 | 24 |
| **Actually on time** | 12 | 48 |

Complete the tasks:

1. Identify TP, FP, FN and TN.
2. Calculate precision.
3. Calculate recall.
4. Calculate specificity.
5. Calculate accuracy.
6. Calculate F1 using your precision and recall.
7. If missing a delayed parcel is much more costly than reviewing an on-time parcel, would you investigate a lower or higher threshold? Explain.
8. Why should the final test set not be repeatedly used to choose that threshold?

### Answer guidance

- TP = 36, FP = 12, FN = 24, TN = 48.
- Precision = 36 / (36 + 12) = 0.75.
- Recall = 36 / (36 + 24) = 0.60.
- Specificity = 48 / (48 + 12) = 0.80.
- Accuracy = (36 + 48) / 120 = 0.70.
- F1 = 2 × (0.75 × 0.60) / (0.75 + 0.60) ≈ 0.667.
- A lower threshold may be worth testing because it can catch more delayed parcels, even if it creates more false alarms.
- Use validation data to choose a threshold. Repeatedly using the test set for decisions turns it into part of development and weakens the final evaluation.

## Common mistakes

- **Confusing false positives and false negatives.** A false positive is an incorrect positive prediction; a false negative is a missed positive.
- **Forgetting the positive class.** The meaning of precision and recall depends on which class is positive.
- **Using accuracy alone.** It can hide poor detection of a rare but important class.
- **Thinking high precision means high recall.** A model can be strong at one and weak at the other.
- **Assuming a lower threshold always gives a better model.** It changes the decision trade-off; it does not improve the model automatically.
- **Choosing a threshold from the test set.** Use validation data for threshold decisions.
- **Interpreting F1 as a complete business measure.** F1 does not encode every real-world cost.

## Summary

The confusion matrix counts true positives, false positives, true negatives and false negatives. Precision measures the reliability of positive predictions. Recall measures how many actual positives the model finds. Specificity measures how many negatives it correctly identifies. Accuracy measures correctness overall, while F1 combines precision and recall.

A threshold controls how probabilities become class decisions. Lower thresholds often increase recall and false alarms; higher thresholds often increase precision while missing more positive cases. Choose a threshold using validation data and the real cost of mistakes, not by looking at the final test set repeatedly.

## Key terminology

- **Confusion matrix:** A table comparing actual classes with predicted classes.
- **True positive (TP):** An actual positive correctly predicted as positive.
- **False positive (FP):** An actual negative incorrectly predicted as positive.
- **True negative (TN):** An actual negative correctly predicted as negative.
- **False negative (FN):** An actual positive incorrectly predicted as negative.
- **Precision:** The proportion of predicted positives that are actually positive.
- **Recall / sensitivity:** The proportion of actual positives correctly found.
- **Specificity:** The proportion of actual negatives correctly identified.
- **Accuracy:** The proportion of all predictions that are correct.
- **F1 score:** The harmonic mean of precision and recall.
- **Class imbalance:** A situation where one class has many more examples than another.
- **Threshold:** A cut-off used to convert a probability or score into a class prediction.

## Knowledge assessment

1. What four values make up a binary confusion matrix?
2. What question does precision answer?
3. What question does recall answer?
4. How does specificity differ from recall?
5. Why can accuracy be misleading on an imbalanced dataset?
6. What happens to the false-positive and false-negative counts when a threshold changes?
7. Why might a team accept lower precision to gain recall?
8. Why should the final test set not be used repeatedly to select a threshold?

## Further reading

- scikit-learn, [Classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics)
- scikit-learn, [Confusion matrix API](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html)
- scikit-learn, [Precision, recall and F-measures](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-f-measures)
- scikit-learn, [Tuning the decision threshold for class prediction](https://scikit-learn.org/stable/modules/classification_threshold.html)
