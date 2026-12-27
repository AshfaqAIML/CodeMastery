---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L07
title: "Precision"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 7
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-31-precision"
---

**Summary.** Precision is one of the most important evaluation metrics in Machine Learning interviews.
**Prerequisites.** None recorded.

---

# Precision

Precision is one of the most important evaluation metrics in Machine Learning interviews.

### Interviewers frequently ask:

- What is Precision?

- What is the formula for Precision?

- When should Precision be used?

- Why is Precision important in spam detection?

- Difference between Precision and Recall?

## What is Precision?

## Definition

Precision measures how many of the positive predictions made by the model were actually correct.

### In simple words:

### When the model says "Positive",How often is it correct?

## Why It Is Used

Precision focuses on the quality of positive predictions.

## Easy Example

### Suppose:

### Model predicts:

### Emails as Spam

### Actually Spam:

### Emails

### Not Spam:

### Emails

### Precision:

### 8/10=80%

## How It Works

### Predicted Positive

### ↓

### Check How Many Are Correct

### ↓

## Important Interview Questions

- What is Precision?

- What does Precision measure?

- Why is Precision important?

## Short Interview Answer

Precision measures the percentage of predicted positive cases that are actually positive.

## Important Notes

- Focuses on Positive Predictions.

- Measures prediction quality.

- High Precision = Few False Positives.

## Common Mistakes

- Confusing Precision with Recall.

## Quick Revision Sheet

### Precision↓Correct Positive Predictions

## Precision Formula

## Definition

Precision uses True Positives and False Positives.

## Formula

### Precision=TP------TP + FP

## Why It Is Used

Measures correctness among positive predictions.

## Easy Example

### Suppose:

### TP = 80FP = 20

### Precision:

### 80/(80+20)=80%

## Important Interview Questions

- What is the formula for Precision?

- Which confusion matrix values are used?

## Short Interview Answer

Precision is calculated as TP divided by (TP + FP).

## Important Notes

- Uses TP and FP only.

- Does not use TN or FN.

## Common Mistakes

- Using TN in the formula.

## Quick Revision Sheet

### Precision=TP/(TP + FP)

## Understanding Precision Intuitively

## Definition

### Precision answers:

### Of all predicted positives,how many were correct?

## Easy Example

### Suppose:

### Model predicts:

### Fraud Transactions

### Actual Fraud:

### 90

### Wrong Fraud Predictions:

### 10

### Precision:

### 90%

## Important Interview Questions

- What does high Precision mean?

- What does low Precision mean?

## Short Interview Answer

High Precision means most positive predictions are correct.

## Quick Revision Sheet

### High Precision↓Few False Positives

## Precision Using a Confusion Matrix

### Suppose:

### Therefore:

### TP = 40FP = 5

### Precision:

### 40/(40 + 5)=88.89%

## Important Interview Questions

- Calculate Precision from a confusion matrix.

## Short Interview Answer

Divide TP by (TP + FP).

## Why Precision Matters

## Definition

Precision becomes important when False Positives are costly.

## Why It Is Used

We want positive predictions to be trustworthy.

## Easy Example

### Fraud Detection:

### Prediction:

### Fraud

### But actually:

### Normal Transaction

### This is:

### False Positive

Too many false alarms are bad.

## Important Interview Questions

- Why is Precision important?

- What does Precision minimize?

## Short Interview Answer

Precision minimizes False Positives and ensures positive predictions are reliable.

## Quick Revision Sheet

### Precision↓Reduce False Positives

## Precision in Spam Detection

## Definition

Spam filters often prioritize Precision.

## Why It Is Used

### A False Positive means:

### Important Email↓Spam Folder

Very undesirable.

## Easy Example

### Actual Email:

### Job Offer

### Prediction:

### Spam

Wrong prediction.

False Positive.

## Important Interview Questions

- Why is Precision important in spam detection?

## Short Interview Answer

High Precision ensures legitimate emails are not incorrectly classified as spam.

## Quick Revision Sheet

### Spam Detection↓Need High Precision

## Precision in Fraud Detection

## Definition

Fraud detection often values Precision.

## Why It Is Used

False alarms inconvenience customers.

## Easy Example

### Prediction:

### Fraud

### Actual:

### Valid Purchase

Customer's card gets blocked unnecessarily.

## Important Interview Questions

- Why is Precision useful in fraud detection?

## Short Interview Answer

High Precision reduces false fraud alerts and improves customer experience.

## Precision vs Accuracy

## Accuracy

### Measures:

### Overall Correctness

### Measures:

### Positive Prediction Quality

### Example

### A model can have:

### 95% Accuracy

but poor Precision.

## Important Interview Questions

- Difference between Accuracy and Precision?

## Short Interview Answer

Accuracy measures overall correctness, while Precision measures correctness among positive predictions.

## Quick Revision Sheet

### Accuracy↓Overall CorrectPrecision↓Positive Correct

## Precision vs Recall

This is one of the most common interview questions.

### Answers:

### When I predict Positive,how often am I right?

## Recall

### Answers:

### Of all actual Positives,how many did I find?

### Easy Example

### Suppose:

### Cancer Patients

### Model finds:

### 50

### Recall:

### 50%

### If those 50 predictions are all correct:

### Precision = 100%

## Important Interview Questions

- Difference between Precision and Recall?

## Short Interview Answer

Precision measures prediction quality, while Recall measures detection ability.

## Quick Revision Sheet

### Precision↓Correct Predicted PositivesRecall↓Found Actual Positives

## When Should Precision Be Used?

## Definition

Use Precision when False Positives are costly.

## Examples

### Spam Detection

### False Positive:

### Important Email↓Spam

### Fraud Detection

### False Positive:

### Valid Purchase↓Blocked

### Recommendation Systems

### False Positive:

### Irrelevant Recommendation

## Important Interview Questions

- When should Precision be preferred?

## Short Interview Answer

Precision should be prioritized when reducing False Positives is important.

## Quick Revision Sheet

### False Positives Costly↓Use Precision

## Frequently Asked Interview Questions

## Q1. What is Precision?

### Answer

Precision measures how many predicted positive cases are actually positive.

## Q2. What is the Precision formula?

### Answer

### TP/(TP + FP)

## Q3. What does high Precision mean?

### Answer

Most positive predictions are correct.

## Q4. Which confusion matrix values are used?

### Answer

TP and FP.

## Q5. Why is Precision important?

### Answer

It reduces False Positives.

## Q6. Why is Precision important in spam detection?

### Answer

It prevents legitimate emails from being incorrectly marked as spam.

## Q7. Difference between Precision and Recall?

### Answer

Precision measures correctness of positive predictions, while Recall measures how many actual positives are found.

## Chapter 5.3 Quick Revision Sheet

## Definition

### How Many Predicted PositivesWere Correct?

## Formula

### TP/(TP + FP)

## Focus

### Positive Predictions

## High Precision

### Few False Positives

## Important For

### Spam DetectionFraud Detection

## Uses

### Reduce False Alarms

## Ultimate Interview Cheat Sheet

PrecisionDefinition:How many predicted positives are actually positive?Formula:TP----------------TP + FPFocus:Positive PredictionsHigh Precision:Few False PositivesLow Precision:Many False PositivesUse When:False Positives Are CostlyExamples:Spam DetectionFraud DetectionInterview Trick:Precision↓Prediction QualityRecall↓Detection Ability

## Top Interview Questions from Chapter 5.3

- What is Precision?

- What is the formula for Precision?

- What does high Precision mean?

- Which confusion matrix values are used?

- Why is Precision important?

- Why is Precision useful in spam detection?

- Why is Precision useful in fraud detection?

- Difference between Accuracy and Precision?

- Difference between Precision and Recall?

- When should Precision be prioritized?

### Model Answer

### When should Precision be prioritized over Recall?

Precision should be prioritized when False Positives are costly. For example, in spam detection, incorrectly marking an important email as spam can be problematic. High Precision ensures that positive predictions are trustworthy.

