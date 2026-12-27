---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH01-L12
title: "Eigenvalues and Eigenvectors"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH01
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 12
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-12-eigenvalues-and-eigenvectors"
---

**Summary.** This is one of the most commonly asked mathematics topics in Machine Learning interviews because it is closely related to:
**Prerequisites.** None recorded.

---

# Eigenvalues and Eigenvectors

This is one of the most commonly asked mathematics topics in Machine Learning interviews because it is closely related to:

- PCA (Principal Component Analysis)

- Dimensionality Reduction

- Computer Vision

- Deep Learning

- Recommendation Systems

For internship interviews, focus on understanding the intuition, not the mathematical derivation.

## What are Eigenvalues and Eigenvectors?

## Definition

An eigenvector is a special vector that keeps its direction unchanged after a matrix transformation.

An eigenvalue tells us how much that vector is stretched or compressed.

## Why It Is Used

Eigenvalues and eigenvectors help identify the most important patterns in data.

## Easy Example

Imagine an arrow pointing northeast.

### After a transformation:

### Original Vector↗

### After transformation:

### ↗↗↗

The direction stays the same.

Only the length changes.

That vector is an eigenvector.

The amount of stretching is the eigenvalue.

## How It Works

### Transformation:

### Matrix × Vector

### Result:

### Same DirectionDifferent Length

### Mathematically:

### A × v = λ × v

### Where:

### A = Matrixv = Eigenvectorλ = Eigenvalue

## Important Interview Questions

- What is an eigenvector?

- What is an eigenvalue?

- Why are they important in ML?

## Short Interview Answer

An eigenvector is a vector whose direction remains unchanged after transformation. The eigenvalue tells how much the vector is stretched or compressed.

## Important Notes

- Eigenvector → Direction

- Eigenvalue → Magnitude change

- Used heavily in PCA

## Common Mistakes

- Memorizing formulas without understanding intuition.

- Confusing eigenvalues with eigenvectors.

## Quick Revision Sheet

### Eigenvector → DirectionEigenvalue → Stretching Factor

## Intuition Behind Eigenvectors

## Definition

Eigenvectors represent the most important directions in data.

## Why It Is Used

They help us understand where most information exists.

## Easy Example

### Suppose student data contains:

### HeightWeight

### Most students follow a pattern:

### Higher Height→Higher Weight

This dominant direction can be represented by an eigenvector.

## How It Works

### Data points:

### • • • •

The line following the pattern is an important direction.

Eigenvectors help find that direction.

## Important Interview Questions

- What do eigenvectors represent?

- Why are eigenvectors useful?

## Short Interview Answer

Eigenvectors represent important directions or patterns in data.

## Important Notes

- Capture structure of data.

- Used in dimensionality reduction.

## Common Mistakes

- Thinking eigenvectors are random vectors.

## Quick Revision Sheet

### Eigenvector=Important Direction

## Intuition Behind Eigenvalues

## Definition

Eigenvalues measure the importance of eigenvectors.

## Why It Is Used

They tell us how much information exists along a direction.

## Easy Example

### Suppose two directions exist:

### Direction 1:

### Large Variation

### Direction 2:

### Small Variation

Direction 1 receives a larger eigenvalue.

Direction 2 receives a smaller eigenvalue.

## How It Works

### Large eigenvalue:

### Important Information

### Small eigenvalue:

### Less Information

## Important Interview Questions

- What does a large eigenvalue indicate?

- What does a small eigenvalue indicate?

## Short Interview Answer

A larger eigenvalue means the corresponding direction contains more information or variance.

## Important Notes

- Larger eigenvalue → More important.

- Smaller eigenvalue → Less important.

## Common Mistakes

- Assuming all eigenvalues are equally important.

## Quick Revision Sheet

### Large Eigenvalue=Important Direction

## Variance and Eigenvalues

## Definition

Variance measures how spread out data is.

## Why It Is Used

PCA tries to keep directions with maximum variance.

## Easy Example

### Data:

### 12345

Spread is large.

Variance is high.

### Data:

### 33333

Spread is small.

Variance is low.

## How It Works

### PCA finds:

### Maximum Variance

### using:

### EigenvaluesEigenvectors

## Important Interview Questions

- What is variance?

- Why does PCA use variance?

## Short Interview Answer

Variance measures data spread. PCA keeps directions with the highest variance because they contain the most information.

## Important Notes

- High variance → More information.

- Low variance → Less information.

## Common Mistakes

- Assuming variance means noise.

## Quick Revision Sheet

### High Variance=More Information

## Eigenvalues and PCA

## Definition

PCA uses eigenvalues and eigenvectors to reduce dimensions while keeping important information.

## Why It Is Used

Real datasets often have too many features.

PCA reduces features while preserving information.

## Easy Example

### Suppose a dataset contains:

### HeightWeightAgeSalaryExperience

5 features.

### PCA may reduce it to:

### Features

while retaining most information.

## How It Works

### Step 1

Find covariance matrix.

### Step 2

Compute eigenvalues and eigenvectors.

### Step 3

Select eigenvectors with largest eigenvalues.

### Step 4

Project data onto those eigenvectors.

## Important Interview Questions

- Why are eigenvalues used in PCA?

- Why does PCA choose large eigenvalues?

## Short Interview Answer

PCA selects eigenvectors with the largest eigenvalues because they capture the most variance and information.

## Important Notes

- PCA = Dimensionality Reduction.

- Large eigenvalues are preferred.

## Common Mistakes

- Keeping components with small eigenvalues.

## Quick Revision Sheet

### PCA↓Largest Eigenvalues↓Most Information

## Real-World Example

## Image Compression

### Original Image:

### Features

### After PCA:

### Features

Image looks nearly identical.

Storage decreases significantly.

## Face Recognition

### PCA can identify:

### Most Important Facial Features

while removing unnecessary information.

## Recommendation Systems

### PCA reduces:

### Thousands of User Features

### into:

### Small Feature Set

for faster computation.

## Frequently Asked Interview Questions

## Q1. What is an Eigenvector?

### Answer

An eigenvector is a vector whose direction remains unchanged after a matrix transformation.

## Q2. What is an Eigenvalue?

### Answer

An eigenvalue tells how much an eigenvector is stretched or compressed.

## Q3. Why are Eigenvalues and Eigenvectors important in ML?

### Answer

They help identify important patterns and directions in data and are widely used in PCA.

## Q4. Why does PCA use Eigenvalues?

### Answer

Eigenvalues indicate how much information exists along a direction. PCA keeps directions with larger eigenvalues.

## Q5. What does a large Eigenvalue mean?

### Answer

A large eigenvalue indicates high variance and more useful information.

## Chapter 2.3 Quick Revision Sheet

## Eigenvector

### Important Direction

## Eigenvalue

### Stretching Factor

## Large Eigenvalue

### More Information

## Small Eigenvalue

### Less Information

## PCA

### Keep Largest Eigenvalues

## Formula

### A × v = λ × v

## Ultimate Interview Cheat Sheet

Eigenvector:Direction That Doesn't ChangeEigenvalue:Amount of StretchingFormula:Av = λvLarge Eigenvalue:High VarianceMore InformationSmall Eigenvalue:Low VarianceLess InformationPCA:Uses Eigenvalues + EigenvectorsGoal:Reduce DimensionsKeep InformationRule:Choose Largest Eigenvalues

## Top Interview Questions from Chapter 2.3

- What is an eigenvector?

- What is an eigenvalue?

- What is the relationship between eigenvalues and eigenvectors?

- Why are they important in ML?

- What does a large eigenvalue mean?

- What does a small eigenvalue mean?

- Why does PCA use eigenvalues?

- Why does PCA choose the largest eigenvalues?

- What is variance?

- How does PCA reduce dimensions?

### Model Answer

### Why does PCA choose eigenvectors with the largest eigenvalues?

Eigenvectors with the largest eigenvalues represent directions containing the highest variance and most information. Keeping these directions allows PCA to reduce dimensions while preserving important patterns in the data.

