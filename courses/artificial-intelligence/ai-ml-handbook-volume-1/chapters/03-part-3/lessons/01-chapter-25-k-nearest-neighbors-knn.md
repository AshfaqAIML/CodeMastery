---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L01
title: "K-Nearest Neighbors (KNN)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 1
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-25-k-nearest-neighbors-knn"
---

**Summary.** K-Nearest Neighbors (KNN) is one of the simplest and most commonly asked Machine Learning algorithms in internship interviews.
**Prerequisites.** None recorded.

---

# K-Nearest Neighbors (KNN)

K-Nearest Neighbors (KNN) is one of the simplest and most commonly asked Machine Learning algorithms in internship interviews.

### Interviewers often ask:

- What is KNN?

- How does KNN work?

- What does K mean?

- How do you choose K?

- What distance metric does KNN use?

- What are the advantages and disadvantages?

## What is KNN?

## Definition

K-Nearest Neighbors (KNN) is a supervised Machine Learning algorithm that makes predictions based on the nearest data points.

### It can be used for:

- Classification

- Regression

## Why It Is Used

### The idea is simple:

### Similar Things↓Stay Together

If nearby data points belong to a class, the new point likely belongs to the same class.

## Easy Example

Suppose we want to classify a fruit.

### Known Data:

### AppleAppleAppleOrangeOrange

### New Fruit:

### ?

### If most nearby fruits are Apples:

### Prediction = Apple

## How It Works

### New Data Point

### ↓

### Find Nearest Neighbors

### ↓

### Check Their Labels

### ↓

### Predict Result

## Important Interview Questions

- What is KNN?

- Is KNN supervised or unsupervised?

- Can KNN perform regression?

## Short Interview Answer

KNN is a supervised learning algorithm that predicts using the labels of nearby data points.

## Important Notes

- Supervised Learning

- Instance-Based Learning

- Works for Classification and Regression

## Common Mistakes

- Thinking KNN learns a mathematical model.

## Quick Revision Sheet

### KNN↓Look at Neighbors↓Predict

## What Does K Mean?

## Definition

K represents the number of nearest neighbors considered for prediction.

## Why It Is Used

Instead of looking at only one neighbor, KNN looks at multiple neighbors.

## Easy Example

### K = 1

### Nearest Neighbor Only

### K = 3

### Closest Neighbors

### K = 5

### Closest Neighbors

## How It Works

### New Point

### ↓

### Find K Neighbors

### ↓

### Majority Vote

### ↓

### Prediction

## Important Interview Questions

- What does K represent?

- What happens if K changes?

## Short Interview Answer

K is the number of nearest neighbors used for making predictions.

## Important Notes

- Small K → More sensitive.

- Large K → More stable.

## Common Mistakes

- Choosing K without validation.

## Quick Revision Sheet

### K=Number of Neighbors

## Classification Using KNN

## Definition

KNN Classification predicts categories.

## Why It Is Used

Useful when output belongs to classes.

## Easy Example

### Suppose:

### K = 5

### Nearest Neighbors:

### AppleAppleOrangeAppleOrange

### Votes:

### Apple = 3Orange = 2

### Prediction:

### Apple

## How It Works

### Find Neighbors

### ↓

### Majority Voting

### ↓

### Final Class

## Important Interview Questions

- How does KNN classification work?

- What is majority voting?

## Short Interview Answer

KNN classification predicts the class most common among the nearest neighbors.

## Quick Revision Sheet

### Majority Vote↓Prediction

## Regression Using KNN

## Definition

KNN Regression predicts numerical values.

## Why It Is Used

Useful when output is a number.

## Easy Example

### Nearest Neighbor Values:

### 100120110

### Prediction:

### (100 + 120 + 110)/3= 110

## How It Works

### Find Neighbors

### ↓

### Average Values

### ↓

### Prediction

## Important Interview Questions

- How does KNN regression work?

## Short Interview Answer

KNN regression predicts by averaging the values of nearby neighbors.

## Quick Revision Sheet

### Average Neighbors↓Prediction

## Distance Metrics

## Definition

Distance metrics measure how close two data points are.

## Why It Is Used

KNN relies on finding nearby points.

## Easy Example

### Two Houses:

### House AHouse B

Distance determines similarity.

## Important Interview Questions

- What is a distance metric?

- Why is distance important in KNN?

## Short Interview Answer

Distance metrics measure similarity between data points and help KNN find nearest neighbors.

## Quick Revision Sheet

### Smaller Distance↓More Similar

## Euclidean Distance

## Definition

The most common distance metric in KNN.

## Why It Is Used

Measures straight-line distance.

## Easy Example

### Imagine:

### Point A• •Point B

### Shortest line between them:

### Euclidean Distance

## Formula

### Interview Level:

### Straight Line Distance

No need to memorize the full formula for internships.

## Important Interview Questions

- What is Euclidean Distance?

- Why is it used in KNN?

## Short Interview Answer

Euclidean Distance measures the straight-line distance between two points.

## Quick Revision Sheet

### Euclidean Distance↓Straight Line Distance

## Choosing the Value of K

## Definition

Selecting the right K is important.

## Why It Is Used

Different K values produce different results.

## Easy Example

### Very Small K

### K = 1

### Problem:

### Sensitive to Noise

### Very Large K

### K = 100

### Problem:

### Too General

## How It Works

### Goal:

### Find Balanced K

### Usually using:

### Cross Validation

## Important Interview Questions

- How do you choose K?

- What happens when K is too small?

## Short Interview Answer

K is usually chosen using cross validation. Small K may overfit, while large K may underfit.

## Important Notes

- Small K → Overfitting.

- Large K → Underfitting.

## Common Mistakes

- Choosing K randomly.

## Quick Revision Sheet

### Small K↓OverfitLarge K↓Underfit

## Lazy Learning

## Definition

KNN is called a Lazy Learner.

## Why It Is Used

KNN does not build a model during training.

## Easy Example

### Most algorithms:

### Training↓Build Model

### KNN:

### Training↓Store Data

### Prediction time:

### Do Calculations

## How It Works

### Training:

### Almost No Work

### Prediction:

### Heavy Work

## Important Interview Questions

- Why is KNN called a Lazy Learner?

- Does KNN train a model?

## Short Interview Answer

KNN is called a lazy learner because it stores training data and performs computation during prediction.

## Quick Revision Sheet

### KNN↓Store Data↓Predict Later

## Advantages of KNN

## Definition

Benefits of KNN.

## Advantages

### Simple

Easy to understand.

### No Training Phase

Fast setup.

### Works for Classification and Regression

Flexible algorithm.

### Effective on Small Datasets

Good for simple problems.

## Important Interview Questions

- Advantages of KNN?

## Short Interview Answer

KNN is simple, flexible, and easy to implement.

## Quick Revision Sheet

### ✓ Simple✓ Easy✓ Flexible

## Disadvantages of KNN

## Definition

Limitations of KNN.

## Disadvantages

### Slow Prediction

Must calculate distances for many points.

### Sensitive to Noise

Outliers can affect predictions.

### Sensitive to Feature Scaling

Features should be normalized.

### Memory Intensive

Stores all training data.

## Important Interview Questions

- Disadvantages of KNN?

- Why is scaling important?

## Short Interview Answer

KNN can be slow, memory-intensive, and sensitive to noise and feature scaling.

## Quick Revision Sheet

### ✗ Slow Prediction✗ Sensitive to Noise✗ Needs Scaling

## Feature Scaling in KNN

## Definition

Feature Scaling ensures all features are on similar scales.

## Why It Is Used

Distance calculations can be dominated by large values.

## Easy Example

### Features:

### Age = 25Salary = 50000

Salary dominates distance calculations.

Scaling fixes this issue.

## Important Interview Questions

- Why is feature scaling important in KNN?

## Short Interview Answer

Feature scaling ensures that no feature dominates distance calculations.

## Quick Revision Sheet

### Scale Features↓Fair Distances

## Real-World Applications

## Recommendation Systems

### Input:

### User Preferences

### Output:

### Recommended Products

## Disease Prediction

### Input:

### Symptoms

### Output:

### Disease Class

## Image Classification

### Input:

### Image Features

### Output:

### Object Class

## KNN vs Logistic Regression

### Interview Answer

KNN predicts using nearby data points, while Logistic Regression learns a mathematical relationship and predicts probabilities.

## Frequently Asked Interview Questions

## Q1. What is KNN?

### Answer

KNN is a supervised learning algorithm that predicts using the nearest data points.

## Q2. What does K represent?

### Answer

K represents the number of nearest neighbors used for prediction.

## Q3. Why is KNN called a Lazy Learner?

### Answer

Because it stores training data and performs calculations only during prediction.

## Q4. What distance metric is commonly used?

### Answer

Euclidean Distance.

## Q5. What happens if K is too small?

### Answer

The model may overfit and become sensitive to noise.

## Q6. What happens if K is too large?

### Answer

The model may underfit and miss important patterns.

## Q7. Why is feature scaling important?

### Answer

Because KNN relies on distance calculations, and large-scale features can dominate smaller-scale features.

## Chapter 4.5 Quick Revision Sheet

## Algorithm Type

### Supervised Learning

## Uses

### ClassificationRegression

## Core Idea

### Nearest Neighbors

## Distance Metric

### Euclidean Distance

## Small K

### Overfitting

## Large K

### Underfitting

## Learning Type

### Lazy Learning

## Major Requirement

### Feature Scaling

## Ultimate Interview Cheat Sheet

KNNType:Supervised LearningUses:ClassificationRegressionK:Number of NeighborsClassification:Majority VoteRegression:Average ValueDistance Metric:Euclidean DistanceSmall K:OverfittingLarge K:UnderfittingFeature Scaling:ImportantAdvantages:✓ Simple✓ Easy✓ No TrainingDisadvantages:✗ Slow Prediction✗ Memory Intensive✗ Sensitive to NoiseSpecial Property:Lazy Learner

## Top Interview Questions from Chapter 4.5

- What is KNN?

- What does K mean?

- How does KNN classification work?

- How does KNN regression work?

- What is Euclidean Distance?

- Why is KNN called a Lazy Learner?

- Why is feature scaling important?

- What happens if K is too small?

- What happens if K is too large?

- What are the advantages and disadvantages of KNN?

### Model Answer

### Why is feature scaling important in KNN?

KNN uses distance calculations to find nearest neighbors. If features have different scales, features with larger values (like salary) can dominate smaller features (like age), leading to incorrect predictions. Feature scaling ensures fair distance calculations.

