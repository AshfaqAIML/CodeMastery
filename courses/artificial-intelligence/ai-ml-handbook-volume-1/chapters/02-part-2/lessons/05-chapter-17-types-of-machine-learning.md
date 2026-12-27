---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L05
title: "Types of Machine Learning"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-17-types-of-machine-learning"
---

**Summary.** This is one of the most important interview topics.
**Prerequisites.** None recorded.

---

# Types of Machine Learning

This is one of the most important interview topics.

### Almost every AI/ML internship interview asks:

- What are the types of Machine Learning?

- What is Supervised Learning?

- What is Unsupervised Learning?

- What is Reinforcement Learning?

- Difference between them?

You must know these concepts very clearly.

## Definition

### Machine Learning is generally divided into three main types:

### Supervised Learning2. Unsupervised Learning3. Reinforcement Learning

## Why It Is Used

Different problems require different learning approaches.

## Easy Example

Imagine teaching a child.

### Supervised Learning

### Teacher gives questions+Correct answers

### Unsupervised Learning

### Teacher gives questionsNo answers

### Reinforcement Learning

### Child learns through rewardsand punishments

## Quick Revision Sheet

### Machine Learning├── Supervised Learning├── Unsupervised Learning└── Reinforcement Learning

## Supervised Learning

## Definition

Supervised Learning is a type of Machine Learning where the model learns from labeled data.

## Why It Is Used

We already know the correct answers.

The model learns the relationship between inputs and outputs.

## Easy Example

### House Price Prediction

### Input:

### House SizeBedroomsLocation

### Output:

### House Price

### The model learns:

### Features → Target

## How It Works

### Step 1

Provide labeled data.

### Example:

### Step 2

Model learns pattern.

### Step 3

Predict new outputs.

### Example:

### Hours Study↓70 Marks

## Important Interview Questions

- What is supervised learning?

- Why is it called supervised?

- Give examples of supervised learning.

## Short Interview Answer

Supervised learning trains a model using labeled data where both input and output are known.

## Important Notes

- Uses labeled data.

- Most common ML type.

- Used for prediction tasks.

## Common Mistakes

- Confusing supervised and unsupervised learning.

## Quick Revision Sheet

### Input + Output↓Learn Relationship↓Predict Output

## Types of Supervised Learning

There are two major categories.

## Regression

## Definition

Regression predicts continuous numerical values.

## Why It Is Used

Used when output is a number.

## Easy Example

### Predict:

### House PriceSalaryTemperatureStock Price

### Output:

### 250000

## How It Works

### Input:

### House Size

### Output:

### House Price

## Important Interview Questions

- What is regression?

- Give examples of regression.

## Short Interview Answer

Regression predicts continuous numerical values.

## Important Notes

- Output is a number.

- Used for forecasting.

## Common Mistakes

- Using classification metrics for regression.

## Quick Revision Sheet

### Regression↓Predict Number

## Classification

## Definition

Classification predicts categories or classes.

## Why It Is Used

Used when output belongs to a group.

## Easy Example

### Spam Detection

### Output:

### SpamorNot Spam

### Another Example:

### Pass / FailCat / DogDisease / No Disease

## How It Works

### Input:

### Email Text

### Output:

### Spam

## Important Interview Questions

- What is classification?

- Give examples of classification.

## Short Interview Answer

Classification predicts categorical labels or classes.

## Important Notes

- Output is category.

- Most interview questions focus here.

## Common Mistakes

- Confusing regression and classification.

## Quick Revision Sheet

### Classification↓Predict Category

## Unsupervised Learning

## Definition

Unsupervised Learning learns patterns from unlabeled data.

## Why It Is Used

We do not know the correct outputs.

The model discovers hidden patterns.

## Easy Example

### Suppose we have customer data:

### AgeSalaryShopping Behavior

No labels.

The model groups similar customers together.

## How It Works

### Input:

### Data Only

No output labels.

### Model:

### Find Patterns

### Result:

### Group Similar Data

## Important Interview Questions

- What is unsupervised learning?

- Why is it called unsupervised?

- Give examples.

## Short Interview Answer

Unsupervised learning finds hidden patterns in unlabeled data.

## Important Notes

- No labels.

- Finds structure in data.

- Useful for exploration.

## Common Mistakes

- Expecting predictions like supervised learning.

## Quick Revision Sheet

### Input Data↓Find Hidden Patterns

## Clustering

## Definition

Clustering groups similar data points together.

## Why It Is Used

Used to discover natural groups.

## Easy Example

### Customer Segmentation

### Groups:

### StudentsProfessionalsRetired People

## How It Works

The algorithm measures similarity and forms clusters.

## Popular Algorithm

### K-Means

## Important Interview Questions

- What is clustering?

- What is K-Means?

## Short Interview Answer

Clustering groups similar data points without using labels.

## Quick Revision Sheet

### Clustering↓Group Similar Data

## Dimensionality Reduction

## Definition

Dimensionality Reduction reduces the number of features.

## Why It Is Used

### Too many features:

- Slow training

- More memory usage

- Increased complexity

## Easy Example

### Dataset:

### Features

### Reduced to:

### Features

while keeping most information.

## Popular Algorithm

### PCA

## Important Interview Questions

- What is dimensionality reduction?

- Why is PCA used?

## Short Interview Answer

Dimensionality reduction reduces the number of features while preserving important information.

## Quick Revision Sheet

### Many Features↓Few Features↓Same Information

## Reinforcement Learning (RL)

## Definition

Reinforcement Learning learns through rewards and penalties.

## Why It Is Used

Useful when an agent must make decisions over time.

## Easy Example

Teaching a dog.

### Good action:

### Reward

### Bad action:

### Penalty

### Eventually:

### Learns Best Behavior

## How It Works

### Agent

### ↓

### Takes Action

### ↓

### Gets Reward

### ↓

### Learns

## Important Interview Questions

- What is Reinforcement Learning?

- How does RL learn?

- Give examples of RL.

## Short Interview Answer

Reinforcement Learning trains an agent through rewards and penalties to maximize long-term rewards.

## Important Notes

- No labeled data.

- Uses rewards.

- Learns through trial and error.

## Common Mistakes

- Thinking RL is supervised learning.

## Quick Revision Sheet

### Action↓Reward↓Learning

## Components of Reinforcement Learning

## Agent

Decision maker.

### Example:

### Robot

## Environment

World around the agent.

### Example:

### Road

## Action

What the agent does.

### Example:

### Move LeftMove Right

## Reward

Feedback signal.

### Example:

### +10or-5

## Real-World RL Examples

## Self-Driving Cars

### Agent:

### Car

### Goal:

### Drive Safely

## Chess AI

### Agent:

### Chess Program

### Goal:

### Win Game

## Robotics

### Agent:

### Robot

### Goal:

### Complete Task

## Comparison of All Three Types

## Frequently Asked Interview Questions

## Q1. What are the three types of Machine Learning?

### Answer

### Supervised LearningUnsupervised LearningReinforcement Learning

## Q2. What is Supervised Learning?

### Answer

Supervised learning uses labeled data to learn relationships between inputs and outputs.

## Q3. What is Unsupervised Learning?

### Answer

Unsupervised learning finds hidden patterns in unlabeled data.

## Q4. What is Reinforcement Learning?

### Answer

Reinforcement learning trains an agent through rewards and penalties.

## Q5. Difference between Regression and Classification?

### Answer

Regression predicts numbers.

Classification predicts categories.

## Q6. What is Clustering?

### Answer

Clustering groups similar data points together.

## Q7. What is PCA?

### Answer

PCA reduces the number of features while preserving important information.

## Chapter 3.2 Quick Revision Sheet

## Supervised Learning

### Labeled Data↓Prediction

## Regression

### Predict Numbers

### Examples:

### SalaryPriceTemperature

## Classification

### Predict Categories

### Examples:

### SpamPass/FailDisease

## Unsupervised Learning

### Unlabeled Data↓Find Patterns

## Clustering

### Group Similar Data

## PCA

### Reduce Features

## Reinforcement Learning

### Action↓Reward↓Learning

## Ultimate Interview Cheat Sheet

Machine Learning Types1. Supervised Learning - Labeled Data - Regression - Classification2. Unsupervised Learning - Unlabeled Data - Clustering - PCA3. Reinforcement Learning - Rewards - Penalties - AgentRegression:Predict NumbersClassification:Predict CategoriesClustering:Group Similar DataPCA:Reduce DimensionsRL:Learn Through Rewards

## Top Interview Questions from Chapter 3.2

- What are the three types of Machine Learning?

- What is supervised learning?

- What is unsupervised learning?

- What is reinforcement learning?

- Difference between regression and classification?

- What is clustering?

- What is dimensionality reduction?

- What is PCA?

- What is an agent in RL?

- Difference between supervised and unsupervised learning?

### Model Answer

### What is the difference between supervised and unsupervised learning?

Supervised learning uses labeled data where the correct output is known, while unsupervised learning uses unlabeled data and finds hidden patterns or structures in the data.

