---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L06
title: "Confusion Matrix"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-30-confusion-matrix"
---

**Summary.** This is one of the most important interview topics in Machine Learning.
**Prerequisites.** None recorded.

---

# Confusion Matrix

This is one of the most important interview topics in Machine Learning.

### Interviewers frequently ask:

- What is a Confusion Matrix?

- What is TP, TN, FP, FN?

- Why is Accuracy not always enough?

- How are Precision and Recall calculated?

- How do classification metrics work?

Before learning Accuracy, Precision, Recall, and F1-Score, you must understand the Confusion Matrix.

## What is a Confusion Matrix?

## Definition

A Confusion Matrix is a table used to evaluate the performance of a classification model.

## Why It Is Used

### It shows:

### Correct PredictionsandWrong Predictions

in detail.

## Easy Example

### Suppose a model predicts:

### DiseaseorNo Disease

### The Confusion Matrix helps us see:

- Correct disease predictions

- Correct healthy predictions

- Wrong disease predictions

- Wrong healthy predictions

## How It Works

### Actual Values

### ↓

### Compare

### ↓

### Predicted Values

### ↓

### Build Confusion Matrix

## Important Interview Questions

- What is a Confusion Matrix?

- Why is it used?

- What information does it provide?

## Short Interview Answer

A Confusion Matrix is a table that summarizes the performance of a classification model by showing correct and incorrect predictions.

## Important Notes

- Used only for classification.

- Foundation for Accuracy, Precision, Recall, F1.

## Common Mistakes

- Using confusion matrix concepts for regression.

## Quick Revision Sheet

### Confusion Matrix↓Prediction Analysis

## Structure of a Confusion Matrix

## Definition

A Confusion Matrix contains four values.

## Standard Format

These four values are extremely important.

## Important Interview Questions

- What are the four components of a confusion matrix?

- Can you draw a confusion matrix?

## Short Interview Answer

### The four components are:

### TPTNFPFN

## Quick Revision Sheet

### TP FNFP TN

## True Positive (TP)

## Definition

The model predicted Positive and the actual value was also Positive.

## Why It Is Used

Represents correct positive predictions.

## Easy Example

### Actual:

### Disease

### Prediction:

### Disease

### Result:

### True Positive

## How It Works

### Actual Positive

### Predicted Positive

### ↓

### TP

## Important Interview Questions

- What is True Positive?

- Give an example.

## Short Interview Answer

True Positive occurs when the model correctly predicts a positive class.

## Important Notes

- Correct Prediction.

- Positive Class.

## Common Mistakes

- Confusing TP with FP.

## Quick Revision Sheet

### TP=Correct Positive

## True Negative (TN)

## Definition

The model predicted Negative and the actual value was also Negative.

## Why It Is Used

Represents correct negative predictions.

## Easy Example

### Actual:

### No Disease

### Prediction:

### No Disease

### Result:

### True Negative

## How It Works

### Actual Negative

### Predicted Negative

### ↓

### TN

## Important Interview Questions

- What is True Negative?

## Short Interview Answer

True Negative occurs when the model correctly predicts a negative class.

## Important Notes

- Correct Prediction.

- Negative Class.

## Common Mistakes

- Confusing TN with FN.

## Quick Revision Sheet

### TN=Correct Negative

## False Positive (FP)

## Definition

The model predicted Positive but the actual value was Negative.

## Why It Is Used

Represents false alarms.

## Easy Example

### Actual:

### Healthy

### Prediction:

### Disease

### Result:

### False Positive

## How It Works

### Actual Negative

### Predicted Positive

### ↓

### FP

## Important Interview Questions

- What is False Positive?

- Give an example.

## Short Interview Answer

False Positive occurs when the model incorrectly predicts a positive class.

## Important Notes

- Wrong Prediction.

- False Alarm.

## Common Mistakes

- Confusing FP with FN.

## Quick Revision Sheet

### FP=Wrong Positive

## False Negative (FN)

## Definition

The model predicted Negative but the actual value was Positive.

## Why It Is Used

Represents missed positive cases.

## Easy Example

### Actual:

### Disease

### Prediction:

### Healthy

### Result:

### False Negative

## How It Works

### Actual Positive

### Predicted Negative

### ↓

### FN

## Important Interview Questions

- What is False Negative?

- Why is FN dangerous?

## Short Interview Answer

False Negative occurs when the model fails to detect a positive case.

## Important Notes

- Wrong Prediction.

- Missed Detection.

## Common Mistakes

- Confusing FN with FP.

## Quick Revision Sheet

### FN=Missed Positive

## Complete Example

### Suppose:

### Patients

### Results:

### Therefore:

### TP = 40FN = 10FP = 5TN = 45

## Important Interview Questions

- Identify TP, TN, FP, FN from a matrix.

- Can you explain the confusion matrix values?

## Short Interview Answer

TP, TN, FP, and FN describe all possible prediction outcomes for a classification model.

## Quick Revision Sheet

### TP = 40FN = 10FP = 5TN = 45

## Why is Confusion Matrix Important?

## Definition

Many evaluation metrics come from the Confusion Matrix.

## Why It Is Used

### Allows us to calculate:

### AccuracyPrecisionRecallF1 Score

## Easy Example

### Without TP, TN, FP, FN:

### Cannot Calculate Metrics

## Important Interview Questions

- Why is confusion matrix important?

- Which metrics use confusion matrix?

## Short Interview Answer

The Confusion Matrix provides the values needed to calculate important classification metrics.

## Quick Revision Sheet

### TPTNFPFN↓All Metrics

## Medical Example (Most Common Interview Scenario)

### Suppose:

### Cancer Detection

### False Positive

### Prediction:

### Cancer

### Actual:

### No Cancer

Patient becomes worried unnecessarily.

### False Negative

### Prediction:

### No Cancer

### Actual:

### Cancer

This is extremely dangerous.

## Important Interview Questions

- Which is worse in cancer detection: FP or FN?

- Why?

## Short Interview Answer

In cancer detection, False Negatives are usually more dangerous because the disease goes undetected.

## Quick Revision Sheet

### Cancer DetectionFN↓Very Dangerous

## Fraud Detection Example

### False Positive

### Valid Transaction↓Blocked

Inconvenient.

### False Negative

### Fraud Transaction↓Allowed

Potential financial loss.

## Important Interview Questions

- Which is worse in fraud detection?

## Short Interview Answer

False Negatives are often more dangerous because fraudulent transactions may go undetected.

## Frequently Asked Interview Questions

## Q1. What is a Confusion Matrix?

### Answer

A Confusion Matrix is a table that evaluates classification performance using TP, TN, FP, and FN.

## Q2. What are TP, TN, FP, and FN?

### Answer

### TP = Correct PositiveTN = Correct NegativeFP = Wrong PositiveFN = Wrong Negative

## Q3. Why is the Confusion Matrix important?

### Answer

It provides the values needed to calculate Accuracy, Precision, Recall, and F1-Score.

## Q4. Which is worse: FP or FN?

### Answer

It depends on the application.

For disease detection, FN is usually worse.

## Q5. Is Confusion Matrix used for regression?

### Answer

No. It is used for classification problems.

## Chapter 5.1 Quick Revision Sheet

### Classification Evaluation

## True Positive

### Actual PositivePredicted Positive

## True Negative

### Actual NegativePredicted Negative

## False Positive

### Actual NegativePredicted Positive

## False Negative

### Actual PositivePredicted Negative

## Main Purpose

### Calculate Metrics

## Ultimate Interview Cheat Sheet

Confusion Matrix Predicted Positive NegativeActual Positive TP FNActual Negative FP TNTP:Correct PositiveTN:Correct NegativeFP:Wrong PositiveFN:Wrong NegativeUsed For:AccuracyPrecisionRecallF1 ScoreMedical Diagnosis:FN More DangerousFraud Detection:FN Often More DangerousClassification Only

## Top Interview Questions from Chapter 5.1

- What is a Confusion Matrix?

- What is TP?

- What is TN?

- What is FP?

- What is FN?

- Why is Confusion Matrix important?

- Which metrics use Confusion Matrix?

- Is it used for regression?

- Which is worse in disease detection: FP or FN?

- Explain a confusion matrix with an example.

### Model Answer

### What is a Confusion Matrix and why is it important?

A Confusion Matrix is a table used to evaluate classification models. It contains TP, TN, FP, and FN values, which help calculate important metrics such as Accuracy, Precision, Recall, and F1-Score.

