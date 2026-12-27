---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L08
title: "Recall (Sensitivity)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-32-recall-sensitivity"
---

**Summary.** Recall is one of the most important Machine Learning evaluation metrics.
**Prerequisites.** None recorded.

---

# Recall (Sensitivity)

Recall is one of the most important Machine Learning evaluation metrics.

### Interviewers frequently ask:

- What is Recall?

- What is the formula for Recall?

- Why is Recall important in medical diagnosis?

- What is Sensitivity?

- Difference between Recall and Precision?

- When should Recall be prioritized?

## What is Recall?

## Definition

Recall measures how many actual positive cases were correctly identified by the model.

### In simple words:

### Of all actual positives,how many did the model find?

## Why It Is Used

Recall focuses on detecting positive cases.

## Easy Example

### Suppose:

### Cancer Patients

### Model correctly identifies:

### Patients

### Recall:

### 90%

## How It Works

### Actual Positive Cases

### ↓

### Count How Many Were Found

### ↓

### Recall

## Important Interview Questions

- What is Recall?

- What does Recall measure?

- Why is Recall important?

## Short Interview Answer

Recall measures the percentage of actual positive cases correctly identified by the model.

## Important Notes

- Focuses on finding positives.

- Measures detection ability.

- High Recall = Few False Negatives.

## Common Mistakes

- Confusing Recall with Precision.

## Quick Revision Sheet

### Recall↓Find Positive Cases

## Recall Formula

## Definition

Recall uses True Positives and False Negatives.

## Formula

### Recall=TP------TP + FN

## Why It Is Used

Measures how many actual positive cases are found.

## Easy Example

### Suppose:

### TP = 80FN = 20

### Recall:

### 80/(80+20)=80%

## Important Interview Questions

- What is the formula for Recall?

- Which confusion matrix values are used?

## Short Interview Answer

Recall is calculated as TP divided by (TP + FN).

## Important Notes

- Uses TP and FN.

- Does not use FP or TN.

## Common Mistakes

- Using FP in the formula.

## Quick Revision Sheet

### Recall=TP/(TP + FN)

## Why is Recall Also Called Sensitivity?

## Definition

Sensitivity is another name for Recall.

## Why It Is Used

Especially common in healthcare and medical applications.

## Easy Example

### Cancer Detection:

### Actual Cancer Cases

### How many were detected?

### That measurement is called:

### RecallorSensitivity

## Important Interview Questions

- What is Sensitivity?

- Is Recall the same as Sensitivity?

## Short Interview Answer

Yes. Recall and Sensitivity refer to the same metric.

## Quick Revision Sheet

### Recall=Sensitivity

## Understanding Recall Intuitively

## Definition

### Recall answers:

### Of all actual positive cases,how many did I detect?

## Easy Example

### Suppose:

### Fraud Transactions

### Model detects:

### 90

### Misses:

### 10

### Recall:

### 90%

## Important Interview Questions

- What does high Recall mean?

- What does low Recall mean?

## Short Interview Answer

High Recall means the model successfully finds most positive cases.

## Quick Revision Sheet

### High Recall↓Few False Negatives

## Recall Using a Confusion Matrix

### Suppose:

### Therefore:

### TP = 40FN = 10

### Recall:

### 40/(40+10)=80%

## Important Interview Questions

- Calculate Recall from a confusion matrix.

## Short Interview Answer

Divide TP by (TP + FN).

## Why Recall Matters

## Definition

Recall becomes important when missing positive cases is dangerous.

## Why It Is Used

False Negatives can be very costly.

## Easy Example

### Cancer Detection:

### Prediction:

### Healthy

### Actual:

### Cancer

### Result:

### False Negative

Very dangerous.

## Important Interview Questions

- Why is Recall important?

- What does Recall minimize?

## Short Interview Answer

Recall minimizes False Negatives and helps detect more positive cases.

## Quick Revision Sheet

### Recall↓Reduce False Negatives

## Recall in Medical Diagnosis

## Definition

Medical systems often prioritize Recall.

## Why It Is Used

Missing a disease can be life-threatening.

## Easy Example

### Prediction:

### No Cancer

### Actual:

### Cancer

### This is:

### False Negative

A serious error.

## Important Interview Questions

- Why is Recall important in healthcare?

- Why is Recall preferred in cancer detection?

## Short Interview Answer

High Recall helps ensure that most disease cases are detected and not missed.

## Quick Revision Sheet

### Cancer Detection↓High Recall Needed

## Recall in Fraud Detection

## Definition

Recall is important in fraud detection.

## Why It Is Used

Missing fraudulent transactions causes financial loss.

## Easy Example

### Fraud Transaction:

### Actual Fraud

### Prediction:

### Normal

False Negative.

Fraud passes undetected.

## Important Interview Questions

- Why is Recall important in fraud detection?

## Short Interview Answer

High Recall helps identify most fraudulent transactions and reduces financial losses.

## Precision vs Recall

This is one of the most common interview questions.

## Precision

### Answers:

### When I predict Positive,how often am I correct?

## Recall

### Answers:

### Of all actual Positives,how many did I find?

### Example

### Suppose:

### Cancer Patients

### Model detects:

### 95

### Recall:

### 95%

### Among those detected:

### Correct

### Precision:

### 80/95

Different metrics.

## Important Interview Questions

- Difference between Precision and Recall?

## Short Interview Answer

Precision measures prediction correctness, while Recall measures detection completeness.

## Quick Revision Sheet

### Precision↓Correct Predicted PositivesRecall↓Found Actual Positives

## Precision vs Recall Trade-Off

## Definition

Increasing Recall often reduces Precision.

## Why It Is Used

Finding more positives may increase false alarms.

## Easy Example

### If a doctor tests everyone:

### Many Cases Found

### Recall:

### Very High

### But:

### Many False Alarms

Precision decreases.

## Important Interview Questions

- Why is there a Precision-Recall trade-off?

## Short Interview Answer

Increasing Recall often captures more positives but may increase False Positives, reducing Precision.

## Quick Revision Sheet

### Higher Recall↓More False Positives↓Lower Precision

## When Should Recall Be Used?

## Definition

Use Recall when missing positive cases is costly.

## Examples

### Cancer Detection

Missing disease is dangerous.

### Fraud Detection

Missing fraud is expensive.

### Security Systems

Missing threats is risky.

## Important Interview Questions

- When should Recall be prioritized?

## Short Interview Answer

Recall should be prioritized when False Negatives are costly.

## Quick Revision Sheet

### False Negatives Costly↓Use Recall

## Frequently Asked Interview Questions

## Q1. What is Recall?

### Answer

Recall measures how many actual positive cases are correctly identified.

## Q2. What is the Recall formula?

### Answer

### TP/(TP + FN)

## Q3. What is Sensitivity?

### Answer

Sensitivity is another name for Recall.

## Q4. What does high Recall mean?

### Answer

Most actual positive cases are detected.

## Q5. Which confusion matrix values are used?

### Answer

TP and FN.

## Q6. Why is Recall important?

### Answer

It reduces False Negatives and improves detection of positive cases.

## Q7. Why is Recall important in cancer detection?

### Answer

Because missing a cancer patient can have serious consequences.

## Q8. Difference between Precision and Recall?

### Answer

Precision measures correctness of positive predictions, while Recall measures how many actual positives are found.

## Chapter 5.4 Quick Revision Sheet

## Definition

### How Many Actual PositivesWere Found?

## Formula

### TP/(TP + FN)

## Focus

### Actual Positive Cases

## High Recall

### Few False Negatives

## Also Called

### Sensitivity

## Important For

### Medical DiagnosisFraud DetectionSecurity Systems

## Ultimate Interview Cheat Sheet

RecallDefinition:How many actual positives were found?Formula:TP----------------TP + FNFocus:Actual Positive CasesHigh Recall:Few False NegativesLow Recall:Many False NegativesAlso Called:SensitivityUse When:False Negatives Are CostlyExamples:Cancer DetectionFraud DetectionSecurity SystemsInterview Trick:Precision↓How Correct?Recall↓How Many Found?

## Top Interview Questions from Chapter 5.4

- What is Recall?

- What is the Recall formula?

- What is Sensitivity?

- Why is Recall important?

- Which confusion matrix values are used?

- Why is Recall important in cancer detection?

- Why is Recall important in fraud detection?

- Difference between Precision and Recall?

- What is a False Negative?

- When should Recall be prioritized?

### Model Answer

### When should Recall be prioritized over Precision?

Recall should be prioritized when missing a positive case is costly. For example, in cancer detection, it is better to flag more patients for further testing than to miss someone who actually has cancer.

