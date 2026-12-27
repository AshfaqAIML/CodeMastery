---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L09
title: "F1 Score"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-33-f1-score"
---

**Summary.** F1 Score is one of the most frequently asked Machine Learning interview metrics.
**Prerequisites.** None recorded.

---

# F1 Score

F1 Score is one of the most frequently asked Machine Learning interview metrics.

### Interviewers often ask:

- What is F1 Score?

- Why do we need F1 Score?

- What is the formula?

- How is F1 related to Precision and Recall?

- When should F1 Score be used?

## What is F1 Score?

## Definition

F1 Score is a metric that combines Precision and Recall into a single number.

## Why It Is Used

### Sometimes:

### Precision = HighRecall = Low

### or

### Precision = LowRecall = High

We need one metric that considers both.

F1 Score solves this problem.

## Easy Example

### Suppose:

### Precision = 80%Recall = 60%

F1 Score combines both values.

## How It Works

### Precision

### Recall

### ↓

### Combine Together

### ↓

## Important Interview Questions

- What is F1 Score?

- Why do we use F1 Score?

- What does F1 measure?

## Short Interview Answer

F1 Score is a metric that balances Precision and Recall using a single value.

## Important Notes

- Uses Precision and Recall.

- Useful for imbalanced datasets.

- Higher is better.

## Common Mistakes

- Thinking F1 Score is the average of Accuracy and Precision.

## Quick Revision Sheet

### F1 Score↓Balance of Precision and Recall

## Why Do We Need F1 Score?

## Definition

Precision and Recall alone may not give a complete picture.

## Why It Is Used

### Consider:

### Model A

### Precision = 95%Recall = 20%

### Model B

### Precision = 80%Recall = 80%

### Which is better?

Hard to compare.

F1 Score helps compare models fairly.

## Easy Example

### A cancer detection model:

### High PrecisionButLow Recall

may still miss many patients.

F1 helps evaluate overall effectiveness.

## Important Interview Questions

- Why is F1 Score needed?

- Why not use Precision only?

## Short Interview Answer

F1 Score is needed because it considers both Precision and Recall simultaneously.

## Quick Revision Sheet

### Precision Alone↓Not EnoughRecall Alone↓Not EnoughUse F1 Score

## F1 Score Formula

## Definition

F1 Score is the harmonic mean of Precision and Recall.

## Formula

### F1=2 × Precision × Recall-----------------------Precision + Recall

## Why It Is Used

The harmonic mean penalizes extreme values.

## Easy Example

### Suppose:

### Precision = 80%Recall = 80%

### Then:

### F1 = 80%

## Important Interview Questions

- What is the F1 Score formula?

- Why use harmonic mean?

## Short Interview Answer

F1 Score is calculated using the harmonic mean of Precision and Recall.

## Important Notes

- Most important formula in interviews.

- Higher is better.

## Common Mistakes

- Using arithmetic mean instead of harmonic mean.

## Quick Revision Sheet

### F1=2PR/(P+R)

## Understanding Harmonic Mean

## Definition

Harmonic mean gives more importance to lower values.

## Why It Is Used

A model should perform well on both Precision and Recall.

## Easy Example

### Case 1

### Precision = 100%Recall = 10%

### Although Precision is excellent:

### F1↓Very Low

because Recall is poor.

### Case 2

### Precision = 80%Recall = 80%

F1 will be high.

## Important Interview Questions

- Why does F1 use harmonic mean?

- Why not use arithmetic mean?

## Short Interview Answer

Harmonic mean prevents one metric from hiding poor performance in the other.

## Quick Revision Sheet

### Low PrecisionorLow Recall↓Low F1

## F1 Score Using a Confusion Matrix

### Suppose:

### Therefore:

### TP = 80FP = 10FN = 20

## Step 1: Precision

### 80/(80+10)=88.89%

## Step 2: Recall

### 80/(80+20)=80%

## Step 3: F1 Score

### × 0.8889 × 0.80------------------0.8889 + 0.80

### Result:

### ≈ 84.2%

## Important Interview Questions

- How do you calculate F1 Score from a confusion matrix?

## Short Interview Answer

First calculate Precision and Recall, then apply the F1 formula.

## What Does High F1 Score Mean?

## Definition

A high F1 Score indicates good Precision and Recall.

## Why It Is Used

Shows balanced performance.

## Easy Example

### Precision = 90%Recall = 90%

### F1:

### 90%

Excellent model.

## Important Interview Questions

- What does high F1 Score mean?

## Short Interview Answer

High F1 Score means the model performs well on both Precision and Recall.

## Quick Revision Sheet

### High F1↓Good Precision+Good Recall

## What Does Low F1 Score Mean?

## Definition

A low F1 Score means either Precision or Recall is poor.

## Easy Example

### Precision = 95%Recall = 20%

F1 becomes low.

## Important Interview Questions

- What does low F1 Score mean?

## Short Interview Answer

Low F1 Score indicates poor balance between Precision and Recall.

## Quick Revision Sheet

### Low F1↓One Metric Is Poor

## When Should F1 Score Be Used?

## Definition

F1 Score is useful when both Precision and Recall matter.

## Why It Is Used

Especially useful for imbalanced datasets.

## Examples

### Fraud Detection

### Need:

### High PrecisionHigh Recall

### Cancer Detection

### Need:

### High PrecisionHigh Recall

### Spam Detection

### Need:

### Few False PositivesFew False Negatives

## Important Interview Questions

- When should F1 Score be used?

## Short Interview Answer

F1 Score should be used when both Precision and Recall are important.

## Quick Revision Sheet

### Precision Important+Recall Important↓Use F1

## F1 Score vs Accuracy

## Accuracy

### Measures:

### Overall Correctness

### Measures:

### Balance BetweenPrecisionandRecall

## Example

### Imbalanced Dataset:

### Accuracy = 99%

### But:

### F1 = 20%

Model is actually poor.

## Important Interview Questions

- Difference between Accuracy and F1 Score?

## Short Interview Answer

Accuracy measures overall correctness, while F1 measures the balance between Precision and Recall.

## Quick Revision Sheet

### Accuracy↓Overall PerformanceF1↓Precision + Recall

## F1 Score in Real-World Applications

## Medical Diagnosis

### Need:

### Detect Disease+Avoid False Alarms

### Use:

## Fraud Detection

### Need:

### Detect Fraud+Avoid Blocking Valid Users

### Use:

## Spam Detection

### Need:

### Catch Spam+Protect Important Emails

### Use:

## Frequently Asked Interview Questions

## Q1. What is F1 Score?

### Answer

F1 Score combines Precision and Recall into a single metric.

## Q2. What is the formula for F1 Score?

### Answer

### × Precision × Recall-----------------------Precision + Recall

## Q3. Why is F1 Score important?

### Answer

It balances Precision and Recall.

## Q4. When should F1 Score be used?

### Answer

When both Precision and Recall are important.

## Q5. Is F1 Score useful for imbalanced datasets?

### Answer

Yes. It is commonly used for imbalanced classification problems.

## Q6. What does high F1 Score indicate?

### Answer

Strong Precision and Recall.

## Q7. Difference between Accuracy and F1 Score?

### Answer

Accuracy measures overall correctness, while F1 Score balances Precision and Recall.

## Chapter 5.5 Quick Revision Sheet

## Definition

### Balance of Precision and Recall

## Formula

### 2PR/(P+R)

## Uses

### Imbalanced Datasets

## High F1

### Good Precision+Good Recall

## Low F1

### Poor PrecisionorPoor Recall

## Important For

### Fraud DetectionMedical DiagnosisSpam Detection

## Ultimate Interview Cheat Sheet

F1 ScoreDefinition:Balance Between Precision and RecallFormula:2 × Precision × Recall-----------------------Precision + RecallUses:Imbalanced DatasetsHigh F1:Good Precision+Good RecallLow F1:Poor PrecisionorPoor RecallWhen To Use:Both Precision and Recall MatterApplications:Fraud DetectionMedical DiagnosisSpam DetectionInterview Tip:Accuracy↓Overall CorrectnessPrecision↓Positive Prediction QualityRecall↓Positive Detection AbilityF1↓Balance of Precision + Recall

## Top Interview Questions from Chapter 5.5

- What is F1 Score?

- What is the F1 formula?

- Why do we use F1 Score?

- Why does F1 use harmonic mean?

- What does high F1 mean?

- What does low F1 mean?

- When should F1 be used?

- Is F1 useful for imbalanced datasets?

- Difference between Accuracy and F1?

- Difference between Precision, Recall, and F1?

### Model Answer

### Why is F1 Score preferred for imbalanced datasets?

In imbalanced datasets, Accuracy can be misleading. F1 Score considers both Precision and Recall, providing a better measure of model performance when one class is much rarer than the other.

