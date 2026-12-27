---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L08
title: "Overfitting, Underfitting, Bias, and Variance"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-20-overfitting-underfitting-bias-and-variance"
---

**Summary.** This is one of the most important Machine Learning interview topics.
**Prerequisites.** None recorded.

---

# Overfitting, Underfitting, Bias, and Variance

This is one of the most important Machine Learning interview topics.

### Almost every AI/ML internship interview asks:

- What is Overfitting?

- What is Underfitting?

- Difference between Overfitting and Underfitting?

- What is Bias?

- What is Variance?

- How can Overfitting be reduced?

You should be able to answer these confidently.

## What is Model Generalization?

## Definition

Generalization means how well a model performs on new, unseen data.

## Why It Is Used

The goal of Machine Learning is not to memorize training data.

### The goal is:

### Learn Patterns

### and perform well on:

### New Data

## Easy Example

Student prepares for an exam.

### Good Learning

Understands concepts.

Can answer new questions.

### Memorization

Memorizes answers only.

Fails on new questions.

Machine Learning models face the same problem.

## Important Interview Questions

- What is generalization?

- Why is generalization important?

## Short Interview Answer

Generalization is the ability of a model to perform well on unseen data.

## Quick Revision Sheet

### Good ML Model↓Good Training Performance+Good Test Performance

## Underfitting

## Definition

Underfitting occurs when a model is too simple to learn patterns from the data.

## Why It Happens

The model cannot capture relationships in the dataset.

## Easy Example

### Suppose:

### Study Hours↓Marks

### Actual pattern:

### Complex Relationship

### Model:

### Very Simple

### Result:

### Poor Predictions

## How It Works

### Training Accuracy:

### Low

### Testing Accuracy:

### Low

The model performs poorly everywhere.

## Important Interview Questions

- What is underfitting?

- How can you identify underfitting?

## Short Interview Answer

Underfitting occurs when a model is too simple and fails to learn important patterns from the data.

## Important Notes

- High Bias

- Low Variance

- Poor performance on train and test data

## Common Mistakes

- Using a model that is too simple.

- Training for too few iterations.

## Quick Revision Sheet

### Underfitting↓Too Simple↓Poor Training↓Poor Testing

## Overfitting

## Definition

Overfitting occurs when a model learns the training data too well, including noise and unnecessary details.

## Why It Happens

The model memorizes training data instead of learning general patterns.

## Easy Example

### Student memorizes:

### Question 1 AnswerQuestion 2 AnswerQuestion 3 Answer

### Exam contains:

### New Questions

Student struggles.

The model behaves similarly.

## How It Works

### Training Accuracy:

### Very High

### Testing Accuracy:

### Low

The model performs well only on training data.

## Important Interview Questions

- What is overfitting?

- How can you detect overfitting?

- Why is overfitting bad?

## Short Interview Answer

Overfitting occurs when a model memorizes training data and performs poorly on unseen data.

## Important Notes

- Low Training Error

- High Testing Error

- Poor Generalization

## Common Mistakes

- Using extremely complex models.

- Too many features.

- Insufficient training data.

## Quick Revision Sheet

### Overfitting↓Memorization↓Excellent Train Score↓Poor Test Score

## Visual Understanding

## Underfitting

### Training Accuracy: LowTesting Accuracy: Low

Model learns very little.

## Good Fit

### Training Accuracy: HighTesting Accuracy: High

Desired situation.

## Overfitting

### Training Accuracy: Very HighTesting Accuracy: Low

Model memorizes data.

## Overfitting vs Underfitting

### Interview Answer

Underfitting means the model fails to learn patterns, while overfitting means the model learns training data too well and fails on new data.

## How to Reduce Overfitting?

## Method 1: More Training Data

### Why It Works

More data helps the model learn general patterns.

### Example

### Samples↓10000 Samples

Better learning.

## Method 2: Feature Selection

### Why It Works

Remove unnecessary features.

### Example

### Instead of:

### Features

### Use:

### Important Features

## Method 3: Simpler Model

### Why It Works

Complex models memorize more easily.

### Example

### Reduce:

### Tree Depth

in Decision Trees.

## Method 4: Cross Validation

### Why It Works

Provides more reliable evaluation.

### Example

### K-Fold Cross Validation

## Method 5: Regularization

### Why It Works

Penalizes overly complex models.

### Examples:

### L1 RegularizationL2 Regularization

## How to Reduce Underfitting?

## Method 1: Use More Features

More useful information.

## Method 2: Use a More Complex Model

### Example:

### Decision Tree↓Random Forest

## Method 3: Train Longer

More learning iterations.

## Method 4: Reduce Regularization

Excessive regularization may oversimplify the model.

## Bias

## Definition

Bias is the error caused by overly simple assumptions.

## Why It Is Used

Bias measures how far predictions are from reality due to simplicity.

## Easy Example

### Suppose:

### Complex Data

### Model:

### Very Simple Line

The model cannot capture true patterns.

High bias occurs.

## How It Works

### High Bias:

### Misses Important Patterns

## Important Interview Questions

- What is bias?

- What causes high bias?

## Short Interview Answer

Bias is the error introduced by simplifying assumptions in a model.

## Important Notes

- High Bias → Underfitting

- Simple Models → Higher Bias

## Common Mistakes

- Confusing bias with variance.

## Quick Revision Sheet

### High Bias↓Underfitting

## Variance

## Definition

Variance measures how sensitive a model is to changes in training data.

## Why It Is Used

High variance models memorize data.

## Easy Example

### Train model on Dataset A:

### 95% Accuracy

### Train model on Dataset B:

### 60% Accuracy

Large change.

High variance.

## How It Works

### High Variance:

### Learns NoiseMemorizes Data

## Important Interview Questions

- What is variance?

- What causes high variance?

## Short Interview Answer

Variance measures how much a model's predictions change when trained on different datasets.

## Important Notes

- High Variance → Overfitting

- Complex Models → Higher Variance

## Common Mistakes

- Assuming high variance is always good.

## Quick Revision Sheet

### High Variance↓Overfitting

## Bias-Variance Tradeoff

## Definition

Bias and variance must be balanced.

## Why It Is Used

Reducing one often increases the other.

## Easy Example

### Very Simple Model

### High BiasLow Variance

### Very Complex Model

### Low BiasHigh Variance

### Goal:

### Balanced Model

## How It Works

### Too Simple↓UnderfitBalanced↓Good ModelToo Complex↓Overfit

## Important Interview Questions

- What is bias-variance tradeoff?

- Why is it important?

## Short Interview Answer

The bias-variance tradeoff refers to balancing model simplicity and complexity to achieve good generalization.

## Important Notes

- Core ML concept.

- Frequently asked in interviews.

## Common Mistakes

- Trying to minimize only bias or only variance.

## Quick Revision Sheet

### High Bias=UnderfittingHigh Variance=Overfitting

## Real-World Example

## House Price Prediction

### Underfitting

### Using only:

### House Size

### May ignore:

### LocationBedroomsAge

### Overfitting

### Using:

### Hundreds of Features

May memorize training data.

### Good Fit

### Using:

### Important Features

and appropriate model complexity.

## Frequently Asked Interview Questions

## Q1. What is Overfitting?

### Answer

Overfitting occurs when a model memorizes training data and performs poorly on unseen data.

## Q2. What is Underfitting?

### Answer

Underfitting occurs when a model is too simple and cannot learn important patterns.

## Q3. Difference between Overfitting and Underfitting?

### Answer

Overfitting learns too much, while underfitting learns too little.

## Q4. How do you reduce Overfitting?

### Answer

- More data

- Simpler model

- Feature selection

- Cross validation

- Regularization

## Q5. What is Bias?

### Answer

Bias is error caused by overly simple assumptions.

## Q6. What is Variance?

### Answer

Variance measures sensitivity to changes in training data.

## Q7. What is the Bias-Variance Tradeoff?

### Answer

It is the balance between underfitting (high bias) and overfitting (high variance).

## Chapter 3.5 Quick Revision Sheet

## Underfitting

### Too Simple↓High Bias↓Poor Train & Test Performance

## Overfitting

### Too Complex↓High Variance↓Excellent TrainPoor Test

## Bias

### Model Too Simple

## Variance

### Model Too Sensitive

## Tradeoff

### Bias ↔ Variance

## Ultimate Interview Cheat Sheet

Underfitting:Too SimpleHigh BiasLow Train AccuracyLow Test AccuracyOverfitting:Too ComplexHigh VarianceHigh Train AccuracyLow Test AccuracyBias:Error Due To SimplicityVariance:Sensitivity To Data ChangesReduce Overfitting:✓ More Data✓ Simpler Model✓ Regularization✓ Cross ValidationReduce Underfitting:✓ More Features✓ More Complex Model✓ Train LongerBias-Variance Tradeoff:Balance Simplicity and Complexity

## Top Interview Questions from Chapter 3.5

- What is overfitting?

- What is underfitting?

- Difference between overfitting and underfitting?

- How do you detect overfitting?

- How do you reduce overfitting?

- What is bias?

- What is variance?

- What is the bias-variance tradeoff?

- Why is generalization important?

- What causes high variance?

### Model Answer

### How can you identify overfitting in a Machine Learning model?

Overfitting is identified when the model performs very well on training data but poorly on testing data. This indicates that the model has memorized the training data instead of learning general patterns.

