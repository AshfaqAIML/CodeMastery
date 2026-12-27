---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH03-L05
title: "Principal Component Analysis (PCA) — Continued"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH03
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-29-principal-component-analysis-pca-continued"
---

**Summary.** Calculate Eigenvalues and Eigenvectors.
**Prerequisites.** None recorded.

---

# Principal Component Analysis (PCA) — Continued

## How PCA Works (Continued)

## Step 3

Calculate Eigenvalues and Eigenvectors.

## Step 4

Rank Principal Components based on Eigenvalues.

## Step 5

Select the top components.

### Example:

### Features↓Select Top 10 Components

## Step 6

Transform data into the new lower-dimensional space.

## Easy Understanding

### Imagine compressing a large image file:

### Large File↓Compressed File↓Still Looks Similar

PCA works similarly with data.

## Important Interview Questions

- Explain PCA step-by-step.

- What happens after principal components are calculated?

## Short Interview Answer

PCA standardizes data, calculates principal components, selects the most informative ones, and transforms the data into fewer dimensions.

## Quick Revision Sheet

### Standardize Data↓Covariance Matrix↓Eigenvalues↓Principal Components↓Reduce Dimensions

## Covariance

## Definition

Covariance measures how two features change together.

## Why It Is Used

PCA identifies relationships between features.

## Easy Example

### Suppose:

### Experience ↑Salary ↑

They increase together.

Positive covariance.

### Suppose:

### Speed ↑Travel Time ↓

Negative covariance.

## Important Interview Questions

- What is covariance?

- Why is covariance important in PCA?

## Short Interview Answer

Covariance measures how two variables change together and helps PCA identify relationships among features.

## Important Notes

- Positive Covariance → Move together.

- Negative Covariance → Move opposite.

## Quick Revision Sheet

### Covariance↓Relationship Between Features

## Eigenvalues

## Definition

Eigenvalues measure the importance of principal components.

## Why It Is Used

PCA keeps components with larger eigenvalues.

## Easy Example

### Suppose:

### PC1 → 80% InformationPC2 → 15% InformationPC3 → 5% Information

### Keep:

### PC1PC2

### Discard:

### PC3

## Important Interview Questions

- What do eigenvalues represent in PCA?

- Why are larger eigenvalues important?

## Short Interview Answer

Eigenvalues indicate how much information a principal component contains.

## Important Notes

- Large Eigenvalue = Important Component.

- Small Eigenvalue = Less Important.

## Common Mistakes

- Memorizing formulas without understanding meaning.

## Quick Revision Sheet

### Large Eigenvalue↓Important Component

## Eigenvectors

## Definition

Eigenvectors define the direction of principal components.

## Why It Is Used

They tell PCA how to create new features.

## Easy Example

### Imagine:

### Data Spread↗

Eigenvector points toward the direction of maximum variation.

## Important Interview Questions

- What is an eigenvector?

- What role do eigenvectors play in PCA?

## Short Interview Answer

Eigenvectors define the directions along which principal components are created.

## Important Notes

- Direction → Eigenvector

- Importance → Eigenvalue

## Quick Revision Sheet

### Eigenvector↓DirectionEigenvalue↓Importance

## Explained Variance Ratio

## Definition

Measures how much information is retained by each principal component.

## Why It Is Used

Helps decide how many components to keep.

## Easy Example

### PC1 = 70%PC2 = 20%PC3 = 10%

### Using:

### PC1 + PC2

### Retains:

### 90% Information

## Important Interview Questions

- What is explained variance ratio?

- Why is it useful?

## Short Interview Answer

Explained variance ratio shows how much information each principal component retains.

## Quick Revision Sheet

### Explained Variance↓Information Retained

## PCA for Visualization

## Definition

PCA helps visualize high-dimensional data.

## Why It Is Used

### Humans cannot easily visualize:

### Features

### But can visualize:

### Featuresor3 Features

## Easy Example

### Dataset:

### Features

### PCA:

### PC1PC2

Now plot on a graph.

## Important Interview Questions

- Why is PCA useful for visualization?

- Why reduce data to 2 dimensions?

## Short Interview Answer

PCA reduces data dimensions, making visualization easier while preserving important information.

## Quick Revision Sheet

### Dimensions↓2 Dimensions↓Visualization

## PCA and Feature Selection

## Definition

PCA is NOT feature selection.

## Why It Is Used

PCA creates new features rather than selecting old ones.

## Easy Example

### Original Features:

### AgeSalaryExperience

### Feature Selection:

### AgeSalary

### PCA:

### PC1PC2

Completely new features.

## Important Interview Questions

- Is PCA feature selection?

- Difference between PCA and feature selection?

## Short Interview Answer

PCA is a feature transformation technique, not a feature selection method.

## Important Notes

- New Features Created.

- Original Features Lost.

## Common Mistakes

- Saying PCA selects features.

## Quick Revision Sheet

### Feature Selection↓Choose Existing FeaturesPCA↓Create New Features

## Advantages of PCA

## Definition

Benefits of using PCA.

## Advantages

### Reduces Dimensions

Simplifies datasets.

### Faster Training

Less computation.

### Reduces Overfitting

Removes unnecessary information.

### Better Visualization

Useful for exploration.

## Important Interview Questions

- What are PCA advantages?

## Short Interview Answer

PCA reduces dimensions, speeds up training, reduces overfitting, and improves visualization.

## Quick Revision Sheet

### ✓ Fewer Features✓ Faster Training✓ Better Visualization

## Disadvantages of PCA

## Definition

Limitations of PCA.

## Disadvantages

### Hard to Interpret

Principal components are not easy to understand.

### Information Loss

Some information is discarded.

### Sensitive to Scaling

Requires standardization.

### Linear Technique

May struggle with complex non-linear patterns.

## Important Interview Questions

- What are PCA disadvantages?

## Short Interview Answer

PCA may lose information, is harder to interpret, and requires proper scaling.

## Quick Revision Sheet

### ✗ Information Loss✗ Hard Interpretation✗ Needs Scaling

## Real-World Applications

## Image Processing

### Input:

### Thousands of Pixels

### Output:

### Reduced Features

## Face Recognition

### Input:

### Face Features

### Output:

### Compact Representation

## Data Visualization

### Input:

### Features

### Output:

### 2D Graph

## PCA vs K-Means

### Interview Answer

PCA reduces dimensions, while K-Means groups similar data points into clusters.

## Frequently Asked Interview Questions

## Q1. What is PCA?

### Answer

PCA is an unsupervised dimensionality reduction technique that preserves important information while reducing features.

## Q2. Why is PCA used?

### Answer

To reduce dimensions, improve efficiency, and reduce overfitting.

## Q3. What are principal components?

### Answer

New transformed features that capture maximum variance.

## Q4. What are eigenvalues?

### Answer

They indicate how much information a principal component contains.

## Q5. What are eigenvectors?

### Answer

They define the direction of principal components.

## Q6. Is PCA supervised or unsupervised?

### Answer

Unsupervised.

## Q7. Is PCA feature selection?

### Answer

No. PCA is feature transformation.

## Q8. Why is standardization important before PCA?

### Answer

Because features with larger scales can dominate the principal components.

## Chapter 4.9 Quick Revision Sheet

## Algorithm Type

### Unsupervised Learning

## Purpose

### Dimensionality Reduction

## Core Idea

### Reduce FeaturesKeep Information

## Important Concepts

### VarianceCovarianceEigenvaluesEigenvectors

## Principal Components

### PC1 → Most InformationPC2 → Second Most Information

## Not Feature Selection

### Feature Transformation

## Main Advantage

### Faster Training

## Main Disadvantage

### Information Loss

## Ultimate Interview Cheat Sheet

PCAType:Unsupervised LearningPurpose:Dimensionality ReductionGoal:Reduce FeaturesKeep InformationSteps:1. Standardize Data2. Compute Covariance Matrix3. Calculate Eigenvalues4. Calculate Eigenvectors5. Select Top Components6. Transform DataImportant Terms:Variance:InformationCovariance:Relationship Between FeaturesEigenvalue:ImportanceEigenvector:DirectionPC1:Most InformationPC2:Second Most InformationAdvantages:✓ Faster Training✓ Less Overfitting✓ Better VisualizationDisadvantages:✗ Information Loss✗ Hard Interpretation✗ Requires ScalingNot Feature Selection:Creates New Features

## Top Interview Questions from Chapter 4.9

- What is PCA?

- Why is PCA used?

- What is dimensionality reduction?

- What are principal components?

- What is variance?

- What is covariance?

- What are eigenvalues?

- What are eigenvectors?

- Is PCA supervised or unsupervised?

- Is PCA feature selection?

### Model Answer

Explain PCA in simple words.

PCA is an unsupervised dimensionality reduction technique that reduces the number of features while preserving most of the important information. It creates new features called principal components and helps make Machine Learning models faster and simpler.

