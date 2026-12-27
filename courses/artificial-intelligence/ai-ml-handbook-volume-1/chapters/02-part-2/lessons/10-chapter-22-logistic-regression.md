---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L10
title: "Logistic Regression"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 10
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-22-logistic-regression"
---

**Summary.** Logistic Regression is one of the most frequently asked Machine Learning interview topics.
**Prerequisites.** None recorded.

---

# Logistic Regression

Logistic Regression is one of the most frequently asked Machine Learning interview topics.

### A very common interview question is:

### "Why is Logistic Regression called Regression if it is used for Classification?"

You must know the answer.

## What is Logistic Regression?

## Definition

Logistic Regression is a supervised Machine Learning algorithm used for classification problems.

## Why It Is Used

When the output belongs to categories.

### Examples:

- Spam / Not Spam

- Disease / No Disease

- Pass / Fail

- Fraud / Not Fraud

## Easy Example

### Input:

### Study HoursAttendance

### Output:

### PassorFail

Logistic Regression predicts the probability of each class.

## How It Works

### Input Features

### ↓

### Calculate Probability

### ↓

### Apply Threshold

### ↓

### Predict Class

### Example:

### Probability = 0.85

### Prediction:

### Pass

## Important Interview Questions

- What is Logistic Regression?

- Is Logistic Regression supervised or unsupervised?

- What type of problems does it solve?

## Short Interview Answer

Logistic Regression is a supervised learning algorithm used for classification tasks by predicting class probabilities.

## Important Notes

- Supervised Learning

- Classification Algorithm

- Outputs probabilities

## Common Mistakes

- Thinking Logistic Regression predicts continuous values.

## Quick Revision Sheet

### Logistic Regression↓Classification

## Why is it Called Logistic Regression?

## Definition

Despite its name, Logistic Regression performs classification.

## Why It Is Used

It uses a regression-like equation internally.

### However:

### Output≠Number

### Instead:

### Output=Probability

## Easy Example

### Prediction:

### 0.92

### Meaning:

### 92% chance

of belonging to a class.

## Important Interview Questions

- Why is Logistic Regression not a regression algorithm?

- Why is it called Logistic Regression?

## Short Interview Answer

It is called Logistic Regression because it uses a regression equation internally, but the final output is a probability used for classification.

## Quick Revision Sheet

### Name:RegressionActual Use:Classification

## Sigmoid Function

## Definition

The Sigmoid Function converts any number into a value between 0 and 1.

## Why It Is Used

### Probabilities must lie between:

### and 1

Sigmoid ensures this.

## Formula

### σ(x)=1-------------1 + e^(-x)

Do not memorize the formula for interviews.

Understand the purpose.

## Easy Example

### Input:

### 10

### Output:

### 0.999

### Input:

### -10

### Output:

### 0.001

## How It Works

### Large Positive Number

### ↓

### Close to 1

### Large Negative Number

### ↓

### Close to 0

## Important Interview Questions

- What is the Sigmoid Function?

- Why is Sigmoid used?

## Short Interview Answer

The Sigmoid Function converts values into probabilities between 0 and 1.

## Important Notes

- Outputs probability.

- Core component of Logistic Regression.

## Common Mistakes

- Confusing Sigmoid with Softmax.

## Quick Revision Sheet

### Sigmoid↓0 to 1

## Probability Prediction

## Definition

Logistic Regression predicts probabilities.

## Why It Is Used

Classification decisions are based on probabilities.

## Easy Example

### Prediction:

### 0.85

### Meaning:

### 85% chance

of belonging to the positive class.

## How It Works

### Model

### ↓

### Probability

### ↓

### Class Label

## Important Interview Questions

- What does Logistic Regression predict?

- Does it directly predict classes?

## Short Interview Answer

Logistic Regression predicts probabilities which are later converted into class labels.

## Quick Revision Sheet

### Prediction↓Probability

## Threshold

## Definition

Threshold is the cutoff value used to convert probabilities into classes.

## Why It Is Used

Probabilities must be converted into final decisions.

## Easy Example

### Threshold:

### 0.5

### Prediction:

### 0.80

### Output:

### Positive Class

### Prediction:

### 0.20

### Output:

### Negative Class

## How It Works

### Probability > 0.5↓Class 1Probability < 0.5↓Class 0

## Important Interview Questions

- What is a threshold?

- Why is 0.5 commonly used?

## Short Interview Answer

A threshold converts predicted probabilities into class labels.

## Important Notes

- Default threshold = 0.5

- Can be changed.

## Common Mistakes

- Assuming threshold must always be 0.5.

## Quick Revision Sheet

### >0.5 → Class 1<0.5 → Class 0

## Binary Classification

## Definition

Binary Classification means there are only two classes.

## Why It Is Used

Many real-world problems have two outcomes.

## Easy Example

### Spam / Not SpamPass / FailFraud / Not FraudDisease / No Disease

## How It Works

### Input

### ↓

### Probability

### ↓

### One of Two Classes

## Important Interview Questions

- What is binary classification?

- Give examples.

## Short Interview Answer

Binary classification predicts one of two possible classes.

## Quick Revision Sheet

### Two Classes Only

## Multiclass Classification

## Definition

More than two classes.

## Why It Is Used

Many real-world problems have multiple categories.

## Easy Example

### Animal Classification:

### CatDogHorse

## How It Works

Multiple probabilities are calculated.

The highest probability wins.

## Important Interview Questions

- What is multiclass classification?

- Can Logistic Regression handle multiclass problems?

## Short Interview Answer

Multiclass classification predicts one among multiple classes. Logistic Regression can support multiclass classification.

## Quick Revision Sheet

### More Than Two Classes

## Cost Function in Logistic Regression

## Definition

Measures prediction error.

## Why It Is Used

The model must learn from mistakes.

## Common Cost Function

### Log Loss

### Also called:

### Binary Cross Entropy

## Important Interview Questions

- Which cost function is used in Logistic Regression?

- Why not use MSE?

## Short Interview Answer

Logistic Regression typically uses Log Loss because it works better for probability-based classification.

## Quick Revision Sheet

### Log LossorBinary Cross Entropy

## Advantages of Logistic Regression

## Definition

Benefits of the algorithm.

## Advantages

### Simple

Easy to understand.

### Fast

Quick training.

### Interpretable

Easy to explain.

### Probabilistic Output

Provides probabilities.

## Important Interview Questions

- Advantages of Logistic Regression?

## Short Interview Answer

Logistic Regression is simple, fast, interpretable, and provides probability estimates.

## Quick Revision Sheet

### ✓ Simple✓ Fast✓ Probability Output

## Disadvantages of Logistic Regression

## Definition

Limitations of the algorithm.

## Disadvantages

### Linear Decision Boundary

Cannot capture very complex patterns.

### Sensitive to Outliers

May be affected by extreme values.

### Feature Engineering Needed

May require preprocessing.

## Important Interview Questions

- Disadvantages of Logistic Regression?

## Short Interview Answer

Logistic Regression struggles with highly complex non-linear relationships.

## Quick Revision Sheet

### ✗ Linear Boundary✗ Complex Data Issues

## Real-World Applications

## Spam Detection

### Input:

### Email Text

### Output:

### SpamNot Spam

## Disease Prediction

### Input:

### Symptoms

### Output:

### DiseaseNo Disease

## Loan Approval

### Input:

### IncomeCredit Score

### Output:

### ApprovedRejected

## Logistic Regression vs Linear Regression

### Interview Answer

Linear Regression predicts continuous values, while Logistic Regression predicts probabilities used for classification.

## Frequently Asked Interview Questions

## Q1. What is Logistic Regression?

### Answer

Logistic Regression is a supervised learning algorithm used for classification tasks.

## Q2. Why is Logistic Regression used?

### Answer

It predicts probabilities and class labels for classification problems.

## Q3. What is the Sigmoid Function?

### Answer

The Sigmoid Function converts values into probabilities between 0 and 1.

## Q4. What is a threshold?

### Answer

A threshold converts predicted probabilities into class labels.

## Q5. What is binary classification?

### Answer

Binary classification predicts one of two classes.

## Q6. What cost function does Logistic Regression use?

### Answer

Log Loss (Binary Cross Entropy).

## Q7. Difference between Linear and Logistic Regression?

### Answer

Linear Regression predicts numbers, while Logistic Regression predicts class probabilities.

## Chapter 4.2 Quick Revision Sheet

## Algorithm Type

### Supervised Learning

## Problem Type

### Classification

## Output

### Probability

## Activation Function

### Sigmoid

## Threshold

### 0.5

## Cost Function

### Log Loss

## Examples

### Spam DetectionDisease PredictionFraud Detection

## Ultimate Interview Cheat Sheet

Logistic RegressionType:Supervised LearningPurpose:ClassificationOutput:Probability (0–1)Activation:Sigmoid FunctionThreshold:0.5Prediction:Probability > 0.5→ Class 1Probability < 0.5→ Class 0Cost Function:Log LossApplications:Spam DetectionFraud DetectionDisease PredictionAdvantages:✓ Simple✓ Fast✓ InterpretableDisadvantages:✗ Linear Decision Boundary✗ Limited for Complex Data

## Top Interview Questions from Chapter 4.2

- What is Logistic Regression?

- Why is it called Logistic Regression?

- Is Logistic Regression a regression algorithm?

- What is the Sigmoid Function?

- Why is Sigmoid used?

- What is a threshold?

- What is binary classification?

- What is multiclass classification?

- What cost function is used?

- Difference between Linear and Logistic Regression?

### Model Answer

Why is Logistic Regression called a regression algorithm even though it performs classification?

Logistic Regression uses a regression-style equation internally but applies a Sigmoid Function to produce probabilities. These probabilities are then converted into class labels, making it a classification algorithm.

