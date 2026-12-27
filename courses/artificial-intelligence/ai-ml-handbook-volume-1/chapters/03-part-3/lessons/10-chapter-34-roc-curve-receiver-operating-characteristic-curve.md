---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L10
title: "ROC Curve (Receiver Operating Characteristic Curve)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-34-roc-curve-receiver-operating-characteristic-curve"
---

**Summary.** ROC Curve is one of the most frequently asked Machine Learning interview topics.
**Prerequisites.** None recorded.

---

# ROC Curve (Receiver Operating Characteristic Curve)

ROC Curve is one of the most frequently asked Machine Learning interview topics.

### Interviewers often ask:

- What is ROC Curve?

- Why do we use ROC Curve?

- What are TPR and FPR?

- How do you interpret a ROC Curve?

- What does a good ROC Curve look like?

## What is ROC Curve?

## Definition

ROC (Receiver Operating Characteristic) Curve is a graph used to evaluate the performance of a classification model at different thresholds.

## Why It Is Used

Instead of checking performance at only one threshold (such as 0.5), ROC evaluates the model across many thresholds.

## Easy Example

### Suppose a disease prediction model outputs:

### 0.950.800.650.400.10

Different thresholds produce different results.

ROC helps analyze all of them.

## How It Works

### Change Threshold

### ↓

### Calculate Performance

### ↓

### Plot Graph

### ↓

### ROC Curve

## Important Interview Questions

- What is ROC Curve?

- Why do we use ROC Curve?

- What does ROC stand for?

## Short Interview Answer

ROC Curve is a graph that shows the performance of a classification model across different classification thresholds.

## Important Notes

- Used for classification.

- Evaluates thresholds.

- Graph-based metric.

## Common Mistakes

- Thinking ROC is a single number.

## Quick Revision Sheet

### ROC Curve↓Performance Across Thresholds

## Why Do We Need ROC Curve?

## Definition

Different thresholds create different model behaviors.

## Why It Is Used

A single threshold does not tell the full story.

## Easy Example

### Threshold:

### 0.5

### Prediction:

### Disease

### Change threshold:

### 0.8

Predictions change.

ROC helps compare all threshold choices.

## Important Interview Questions

- Why is ROC needed?

- Why not use one threshold?

## Short Interview Answer

ROC Curve evaluates model performance across multiple thresholds rather than relying on a single threshold.

## Quick Revision Sheet

### Different Thresholds↓Different Results

## Understanding Threshold

## Definition

Threshold is the cutoff used to convert probabilities into class labels.

## Why It Is Used

Classification models often predict probabilities.

## Easy Example

### Prediction:

### 0.90

### Threshold:

### 0.50

### Result:

### Positive

### Prediction:

### 0.40

### Threshold:

### 0.50

### Result:

### Negative

## Important Interview Questions

- What is a threshold?

- How does threshold affect predictions?

## Short Interview Answer

Threshold determines when a predicted probability is classified as positive or negative.

## Quick Revision Sheet

### Probability+Threshold↓Class Label

## True Positive Rate (TPR)

## Definition

TPR measures how many actual positives are correctly identified.

### TPR is another name for:

### RecallorSensitivity

## Formula

### TPR=TP------TP + FN

## Why It Is Used

Measures positive detection ability.

## Easy Example

### Suppose:

### Cancer Patients

### Detected:

### 90

### TPR:

### 90%

## Important Interview Questions

- What is TPR?

- Is TPR the same as Recall?

## Short Interview Answer

TPR measures the proportion of actual positives correctly identified and is the same as Recall.

## Quick Revision Sheet

### TPR=Recall=Sensitivity

## False Positive Rate (FPR)

## Definition

FPR measures how many actual negatives are incorrectly classified as positive.

## Formula

### FPR=FP------FP + TN

## Why It Is Used

Measures false alarm rate.

## Easy Example

### Suppose:

### Healthy Patients

### Wrongly predicted disease:

### 10

### FPR:

### 10%

## Important Interview Questions

- What is FPR?

- What does FPR measure?

## Short Interview Answer

FPR measures the percentage of actual negative cases incorrectly predicted as positive.

## Important Notes

- Lower FPR is better.

- Measures false alarms.

## Common Mistakes

- Confusing FPR with Precision.

## Quick Revision Sheet

### FPR↓False Alarm Rate

## ROC Curve Axes

## Definition

ROC Curve uses two axes.

## X-Axis

### False Positive Rate (FPR)

## Y-Axis

### True Positive Rate (TPR)

## Why It Is Used

### Shows trade-off between:

### Finding PositivesandCreating False Alarms

## Important Interview Questions

- What are the axes of a ROC Curve?

- What is plotted on X-axis?

- What is plotted on Y-axis?

## Short Interview Answer

ROC Curve plots False Positive Rate on the X-axis and True Positive Rate on the Y-axis.

## Quick Revision Sheet

### X-Axis → FPRY-Axis → TPR

## Understanding ROC Curve Shape

## Definition

The curve's shape indicates model quality.

## Why It Is Used

Better models produce better curves.

## Ideal ROC Curve

### ||*******| *| *| *|___________

Close to top-left corner.

Excellent model.

## Poor ROC Curve

### || *| *| *|*|___________

Almost diagonal.

Random guessing.

## Important Interview Questions

- What does a good ROC Curve look like?

- What does a diagonal ROC Curve mean?

## Short Interview Answer

A good ROC Curve stays close to the top-left corner, while a diagonal curve indicates random performance.

## Quick Revision Sheet

### Top Left↓Better Model

## Interpreting ROC Curve

## Definition

ROC Curve helps compare classifiers.

## Why It Is Used

Allows visual model evaluation.

## Easy Example

### Model A:

### Curve Near Top Left

### Model B:

### Curve Near Diagonal

### Choose:

### Model A

## Important Interview Questions

- How do you interpret ROC Curve?

- Which ROC Curve is better?

## Short Interview Answer

The ROC Curve closer to the top-left corner generally indicates better classification performance.

## Quick Revision Sheet

### Closer to Top Left↓Better

## ROC Curve and Threshold Trade-Off

## Definition

Changing threshold changes TPR and FPR.

## Why It Is Used

Shows trade-offs between sensitivity and false alarms.

## Easy Example

### Lower Threshold:

### More Positive Predictions

### Result:

### Higher TPRHigher FPR

### Higher Threshold:

### Fewer Positive Predictions

### Result:

### Lower TPRLower FPR

## Important Interview Questions

- How does threshold affect ROC?

- Why do TPR and FPR change?

## Short Interview Answer

Changing the classification threshold changes both TPR and FPR, creating different points on the ROC Curve.

## Quick Revision Sheet

### Lower Threshold↓Higher TPRHigher FPR

## Advantages of ROC Curve

## Definition

Benefits of using ROC.

## Advantages

### Threshold Independent

Evaluates many thresholds.

### Easy Model Comparison

Compare multiple classifiers.

### Visual Interpretation

Easy to understand graphically.

## Important Interview Questions

- Advantages of ROC Curve?

## Short Interview Answer

ROC Curve provides threshold-independent evaluation and helps compare classification models.

## Quick Revision Sheet

### ✓ Multiple Thresholds✓ Easy Comparison✓ Visual

## Limitations of ROC Curve

## Definition

ROC is useful but not perfect.

## Disadvantages

### Can Be Misleading

On highly imbalanced datasets.

### Does Not Give Single Number

Need AUC for a summary score.

## Important Interview Questions

- What are ROC limitations?

## Short Interview Answer

ROC Curves can be less informative on highly imbalanced datasets and require AUC for numerical comparison.

## Quick Revision Sheet

### ✗ Graph Only✗ Imbalanced Data Issues

## Frequently Asked Interview Questions

## Q1. What is ROC Curve?

### Answer

ROC Curve is a graph showing model performance across different thresholds.

## Q2. What does ROC stand for?

### Answer

Receiver Operating Characteristic.

## Q3. What is TPR?

### Answer

TPR is True Positive Rate, also known as Recall or Sensitivity.

## Q4. What is FPR?

### Answer

FPR is the percentage of negative cases incorrectly predicted as positive.

## Q5. What are the ROC Curve axes?

### Answer

X-axis = FPR, Y-axis = TPR.

## Q6. What does a good ROC Curve look like?

### Answer

A curve close to the top-left corner.

## Q7. What does a diagonal ROC Curve indicate?

### Answer

Random guessing.

## Chapter 5.6 Quick Revision Sheet

## Definition

### Performance Across Thresholds

## X-Axis

### False Positive Rate

## Y-Axis

### True Positive Rate

## TPR

### Recall=Sensitivity

## Good ROC

### Near Top Left Corner

## Poor ROC

### Diagonal Line

## Ultimate Interview Cheat Sheet

ROC CurveDefinition:Performance Across Multiple ThresholdsAxes:X:False Positive Rate (FPR)Y:True Positive Rate (TPR)TPR:TP / (TP + FN)FPR:FP / (FP + TN)Good ROC:Close to Top LeftBad ROC:Near DiagonalUses:Model ComparisonThreshold AnalysisAdvantages:✓ Threshold Independent✓ Easy ComparisonLimitations:✗ Graph Only✗ Less Useful for Highly Imbalanced DataRemember:TPR=Recall=Sensitivity

## Top Interview Questions from Chapter 5.6

- What is ROC Curve?

- What does ROC stand for?

- Why do we use ROC Curve?

- What is TPR?

- What is FPR?

- What are the axes of ROC Curve?

- What does a good ROC Curve look like?

- What does a diagonal ROC Curve mean?

- How does threshold affect ROC?

- What are the advantages and limitations of ROC?

### Model Answer

### What is ROC Curve and why is it useful?

ROC Curve is a graphical tool used to evaluate classification models across different thresholds. It plots True Positive Rate against False Positive Rate and helps compare models independently of a specific threshold.

