---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH04-L12
title: "Mean Absolute Error (MAE)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH04
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 12
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-48-mean-absolute-error-mae"
---

**Summary.** MAE is one of the most important regression loss functions.
**Prerequisites.** None recorded.

---

# Mean Absolute Error (MAE)

MAE is one of the most important regression loss functions.

### Interviewers frequently ask:

- What is MAE?

- What is the formula of MAE?

- Difference between MSE and MAE?

- When should MAE be used?

- Which is more sensitive to outliers: MSE or MAE?

## What is Mean Absolute Error (MAE)?

## Definition

MAE measures the average absolute difference between actual values and predicted values.

### In simple words:

### MAE=Average Absolute Error

## Why It Is Used

MAE tells us how far predictions are from actual values on average.

## Easy Example

### Actual Price:

### 100

### Predicted Price:

### 90

### Error:

### 10

### Absolute Error:

### |10|=10

MAE averages such absolute errors.

## How It Works

### Prediction

### ↓

### Calculate Error

### ↓

### Take Absolute Value

### ↓

### Average

## Important Interview Questions

- What is MAE?

- Why do we use MAE?

- What does MAE measure?

## Short Interview Answer

MAE is a regression loss function that calculates the average absolute difference between actual and predicted values.

## Important Notes

- Used for regression.

- Easy to understand.

- Less sensitive to outliers than MSE.

## Common Mistakes

- Forgetting to take the absolute value.

## Quick Revision Sheet

### MAE↓Average Absolute Error

## Why Do We Use Absolute Values?

## Definition

Absolute value removes negative signs.

## Why It Is Used

### Without absolute values:

### Error = +10

### and

### Error = -10

could cancel each other.

This would hide mistakes.

## Easy Example

### Errors:

### 10-10

### Sum:

### 0

Looks perfect, but both predictions are wrong.

### Using absolute values:

### 1010

Now the error is visible.

## Important Interview Questions

- Why do we use absolute values in MAE?

## Short Interview Answer

Absolute values prevent positive and negative errors from canceling each other.

## Quick Revision Sheet

### Absolute Value↓No Negative Sign

## MAE Formula

## Definition

Mathematical formula of MAE.

## Formula

### MAE=Σ |Actual - Predicted|-----------------------Number of Samples

### or

### MAE=1/n × Σ|y - ŷ|

## Important Interview Questions

- What is the formula of MAE?

## Short Interview Answer

MAE is the average absolute difference between actual and predicted values.

## Quick Revision Sheet

### MAE=Average |Error|

## MAE Calculation Example

### Suppose:

## Step 1: Calculate Errors

## Step 2: Absolute Errors

## Step 3: Average

### (2 + 2 + 5)÷3=3

### MAE:

### 3

## Important Interview Questions

- How is MAE calculated?

## Short Interview Answer

Calculate prediction errors, take absolute values, and compute their average.

## Quick Revision Sheet

### Error↓Absolute Value↓Average

## Understanding MAE Intuitively

## Definition

MAE directly tells us the average prediction error.

## Why It Is Useful

It is easy to interpret.

## Easy Example

### MAE:

### 5

### means:

### Predictions Are OffBy About 5 Units

on average.

## Important Interview Questions

- What does an MAE of 5 mean?

## Short Interview Answer

An MAE of 5 means predictions differ from actual values by about 5 units on average.

## Quick Revision Sheet

### MAE↓Average Prediction Error

## Advantages of MAE

## Definition

Benefits of MAE.

### Easy Interpretation

### Less Sensitive to Outliers

### Simple Calculation

### Works Well for Regression

## Important Interview Questions

- What are the advantages of MAE?

## Short Interview Answer

MAE is easy to understand and less affected by extreme values compared to MSE.

## Quick Revision Sheet

### ✓ Easy To Understand✓ Outlier Resistant

## Disadvantages of MAE

## Definition

Limitations of MAE.

### Does Not Penalize Large Errors Strongly

### Optimization Can Be Harder

### Less Sensitive to Large Mistakes

## Easy Example

### Errors:

### 11100

MAE treats them linearly.

### Unlike MSE:

### 100↓10000

after squaring.

## Important Interview Questions

- What are the disadvantages of MAE?

## Short Interview Answer

MAE treats all errors equally and does not strongly penalize large mistakes.

## Quick Revision Sheet

### ✗ Large ErrorsNot Strongly Penalized

## MSE vs MAE

This is one of the most important interview topics.

## Important Interview Questions

- Difference between MSE and MAE?

- Which is more sensitive to outliers?

- When should MAE be preferred?

## Short Interview Answer

MSE heavily penalizes large errors, while MAE treats all errors equally and is more robust to outliers.

## Quick Revision Sheet

### MSE↓Large Errors ImportantMAE↓All Errors Equal

## MAE vs Outliers

## Definition

Outliers are unusually large values.

## Why It Is Important

MAE handles outliers better than MSE.

## Easy Example

### Errors:

### 12100

### MAE:

### Not Extremely Affected

### MSE:

### Huge Penalty

### because:

### 100²=10000

## Important Interview Questions

- Which loss function is more robust to outliers?

## Short Interview Answer

MAE is generally more robust to outliers than MSE.

## Quick Revision Sheet

### Outliers?↓Prefer MAE

## When Should We Use MAE?

## Definition

MAE is useful when outliers should not dominate learning.

## Common Applications

### House Price Prediction

### Sales Forecasting

### Demand Forecasting

### Financial Prediction

## Important Interview Questions

- When should MAE be used?

## Short Interview Answer

MAE is preferred when robustness to outliers is important.

## Quick Revision Sheet

### Outliers Present↓MAE

## Real-World Example

### Suppose:

### Actual Sales:

### 1000

### Prediction:

### 950

### Error:

### 50

### If:

### MAE = 50

### Then on average:

### Predictions Miss By 50 Units

## Frequently Asked Interview Questions

## Q1. What is MAE?

### Answer

MAE is the average absolute difference between actual and predicted values.

## Q2. What is the formula of MAE?

### Answer

### MAE=1/n × Σ|y - ŷ|

## Q3. Why do we use absolute values?

### Answer

To prevent positive and negative errors from canceling each other.

## Q4. What are the advantages of MAE?

### Answer

Easy interpretation and better robustness to outliers.

## Q5. What are the disadvantages of MAE?

### Answer

Large errors are not penalized as strongly as in MSE.

## Q6. Which is more sensitive to outliers?

### Answer

MSE.

## Q7. When should MAE be preferred?

### Answer

When outliers should not heavily influence the model.

## Chapter 6.14 Quick Revision Sheet

MAE=Mean Absolute ErrorFormula:1/n × Σ|y - ŷ|Steps:1. Calculate Error2. Take Absolute Value3. AverageAdvantages:✓ Easy Interpretation✓ Outlier ResistantDisadvantages:✗ Large Errors Not Penalized StronglyUse:Regression Problems

## Ultimate Interview Cheat Sheet

MAEFull Form:Mean Absolute ErrorPurpose:Measure Average Prediction ErrorFormula:1/n × Σ|y - ŷ|Advantages:✓ Easy To Understand✓ Less Sensitive To OutliersDisadvantages:✗ Large Errors Not Penalized StronglyComparison:MSE:Squares ErrorsSensitive To OutliersMAE:Absolute ErrorsMore Robust To OutliersInterview Tip:Need Outlier Robustness?↓Choose MAE

## Top Interview Questions from Chapter 6.14

- What is MAE?

- What is the formula of MAE?

- Why do we use absolute values?

- Difference between MSE and MAE?

- Which is more sensitive to outliers?

- What are the advantages of MAE?

- What are the disadvantages of MAE?

- What does an MAE of 5 mean?

- When should MAE be used?

- Why is MAE more robust to outliers?

### Model Answer

### What is the difference between MSE and MAE?

MSE uses squared errors and heavily penalizes large mistakes, making it sensitive to outliers. MAE uses absolute errors, treats all errors equally, and is more robust to outliers.

### Progress Check

✓ Chapter 6.1 ANN✓ Chapter 6.2 Perceptron✓ Chapter 6.3 Forward Propagation✓ Chapter 6.4 Backpropagation✓ Chapter 6.5 Gradient Descent✓ Chapter 6.6 SGD✓ Chapter 6.7 Adam Optimizer✓ Chapter 6.8 Sigmoid✓ Chapter 6.9 Tanh✓ Chapter 6.10 ReLU✓ Chapter 6.11 Leaky ReLU✓ Chapter 6.12 Softmax✓ Chapter 6.13 MSE✓ Chapter 6.14 MAE

