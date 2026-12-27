---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH04-L05
title: "Stochastic Gradient Descent (SGD)"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH04
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 5
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-41-stochastic-gradient-descent-sgd"
---

**Summary.** SGD is one of the most commonly used optimization algorithms in Machine Learning and Deep Learning.
**Prerequisites.** None recorded.

---

# Stochastic Gradient Descent (SGD)

SGD is one of the most commonly used optimization algorithms in Machine Learning and Deep Learning.

### Interviewers frequently ask:

- What is SGD?

- Difference between Gradient Descent and SGD?

- Why is SGD faster?

- What is Batch Size?

- What are the advantages and disadvantages of SGD?

## What is Stochastic Gradient Descent (SGD)?

## Definition

Stochastic Gradient Descent (SGD) is a variation of Gradient Descent that updates weights using one training example at a time.

## Why It Is Used

Standard Gradient Descent uses the entire dataset before updating weights.

This can be slow for large datasets.

SGD updates weights much faster.

## Easy Example

### Suppose:

### Dataset=10000 Images

### Gradient Descent:

### Use All 10000 Images↓Update Weights

### SGD:

### Use 1 Image↓Update Weights

## How It Works

### One Sample

### ↓

### Calculate Error

### ↓

### Update Weights

### ↓

### Next Sample

## Important Interview Questions

- What is SGD?

- Why do we use SGD?

- How does SGD work?

## Short Interview Answer

SGD is an optimization algorithm that updates model weights using one training sample at a time.

## Important Notes

- Faster updates.

- Uses one sample.

- Common in Deep Learning.

## Common Mistakes

- Thinking SGD always produces the best solution.

## Quick Revision Sheet

### SGD↓One Sample↓One Update

## Why Do We Need SGD?

## Definition

Large datasets make standard Gradient Descent slow.

## Why It Is Used

Reduces computation time.

## Easy Example

### Dataset:

### Million Images

### Gradient Descent:

### Very Slow Updates

### SGD:

### Frequent Updates

## Important Interview Questions

- Why is SGD used?

- Why not use full Gradient Descent?

## Short Interview Answer

SGD is used because it provides faster updates and scales better to large datasets.

## Quick Revision Sheet

### Large Dataset↓Use SGD

## How SGD Works

## Step 1

Select one training sample.

## Step 2

Make prediction.

## Step 3

Calculate loss.

## Step 4

Compute gradient.

## Step 5

Update weights.

## Step 6

Move to next sample.

## Easy Example

### Sample 1:

### Predict↓Update

### Sample 2:

### Predict↓Update

Continue.

## Important Interview Questions

- Explain SGD step-by-step.

## Short Interview Answer

SGD updates weights after processing each individual training sample.

## Quick Revision Sheet

### Sample↓Loss↓Gradient↓Update

## Gradient Descent vs SGD

## Gradient Descent

### Uses:

### Entire Dataset

before updating weights.

## SGD

### Uses:

### One Sample

before updating weights.

## Comparison Table

## Important Interview Questions

- Difference between Gradient Descent and SGD?

## Short Interview Answer

Gradient Descent updates weights using the entire dataset, while SGD updates weights after every training sample.

## Quick Revision Sheet

### GD↓Entire DatasetSGD↓One Sample

## Understanding Batch Size

## Definition

Batch Size is the number of training samples processed before updating weights.

## Why It Is Used

Controls memory usage and training speed.

## Easy Example

### Dataset:

### Samples

### Batch Size:

### 100

### Weight update after:

### Samples

## Important Interview Questions

- What is batch size?

- Why is batch size important?

## Short Interview Answer

Batch size determines how many samples are processed before updating model weights.

## Quick Revision Sheet

### Batch Size↓Samples Per Update

## Types of Gradient Descent

## Batch Gradient Descent

### Uses:

### Entire Dataset

## Stochastic Gradient Descent

### Uses:

### One Sample

## Mini-Batch Gradient Descent

### Uses:

### Small Batch

### Example:

### 3264128

samples.

## Important Interview Questions

- What are the types of Gradient Descent?

- Which is most commonly used?

## Short Interview Answer

The three main types are Batch Gradient Descent, SGD, and Mini-Batch Gradient Descent. Mini-Batch is most commonly used in practice.

## Quick Revision Sheet

### Batch↓All DataSGD↓1 SampleMini-Batch↓Small Batch

## Why SGD is Faster

## Definition

SGD updates weights more frequently.

## Why It Is Used

Allows faster learning.

## Easy Example

### Gradient Descent:

### Wait for Entire Dataset

### SGD:

### Update Immediately

## Important Interview Questions

- Why is SGD faster?

## Short Interview Answer

SGD is faster because it updates weights after every training sample rather than waiting for the entire dataset.

## Quick Revision Sheet

### Frequent Updates↓Faster Learning

## Noisy Updates in SGD

## Definition

SGD updates are not perfectly smooth.

## Why It Happens

Each sample produces slightly different gradients.

## Easy Example

### Instead of moving:

### Straight Downhill

### SGD moves:

### Zig-Zag

toward the minimum.

## Important Interview Questions

- Why are SGD updates noisy?

## Short Interview Answer

SGD updates are noisy because they are based on individual training samples rather than the entire dataset.

## Quick Revision Sheet

### One Sample↓Noisy Gradient

## Advantages of SGD

## Definition

Benefits of SGD.

### Faster Training

### Less Memory Usage

### Works Well for Large Datasets

### Can Escape Some Local Minima

## Important Interview Questions

- Advantages of SGD?

## Short Interview Answer

SGD trains faster, uses less memory, and scales well to large datasets.

## Quick Revision Sheet

### ✓ Fast✓ Memory Efficient✓ Large Datasets

## Disadvantages of SGD

## Definition

Challenges of SGD.

### Noisy Updates

### Less Stable

### May Need More Epochs

### Sensitive to Learning Rate

## Important Interview Questions

- Disadvantages of SGD?

## Short Interview Answer

SGD produces noisy updates and may require careful tuning of learning rate.

## Quick Revision Sheet

### ✗ Noisy✗ Less Stable

## SGD Example

### Suppose:

### Dataset:

### Samples

### Processing:

### Sample 1↓UpdateSample 2↓UpdateSample 3↓Update

Continue until all samples are processed.

## Real-World Applications

## Deep Learning

### Training:

### CNNRNNTransformers

## Large Datasets

### Example:

### Millions of Images

## Online Learning

Data arrives continuously.

## Frequently Asked Interview Questions

## Q1. What is SGD?

### Answer

SGD is an optimization algorithm that updates weights using one training sample at a time.

## Q2. Why is SGD faster than Gradient Descent?

### Answer

Because SGD updates weights after every sample instead of waiting for the entire dataset.

## Q3. What is batch size?

### Answer

The number of samples processed before updating weights.

## Q4. What are the types of Gradient Descent?

### Answer

Batch Gradient Descent, SGD, and Mini-Batch Gradient Descent.

## Q5. Which type is most commonly used in Deep Learning?

### Answer

Mini-Batch Gradient Descent.

## Q6. What are the advantages of SGD?

### Answer

Faster training, lower memory usage, and scalability.

## Q7. What are the disadvantages of SGD?

### Answer

Noisy updates and less stable convergence.

## Chapter 6.6 Quick Revision Sheet

SGD↓Stochastic Gradient DescentUses:1 Sample↓1 UpdateAdvantages:✓ Fast✓ Memory Efficient✓ Large DatasetsDisadvantages:✗ Noisy Updates✗ Less StableTypes:BatchSGDMini-BatchMost Used:Mini-Batch Gradient Descent

## Ultimate Interview Cheat Sheet

SGDFull Form:Stochastic Gradient DescentDefinition:Updates weights using one sample at a timePurpose:Faster OptimizationWorkflow:1 Sample↓Loss↓Gradient↓UpdateGradient Descent:Entire DatasetSGD:One SampleMini-Batch:Small BatchAdvantages:✓ Fast✓ Memory Efficient✓ Large DatasetsDisadvantages:✗ Noisy Updates✗ Less StableMost Common in Practice:Mini-Batch Gradient DescentInterview Tip:GD↓StableSGD↓FastMini-Batch↓Best Balance

## Top Interview Questions from Chapter 6.6

- What is SGD?

- Why is SGD used?

- Difference between Gradient Descent and SGD?

- What is batch size?

- Why is SGD faster?

- Why are SGD updates noisy?

- What are the types of Gradient Descent?

- Which type is most commonly used?

- Advantages of SGD?

- Disadvantages of SGD?

### Model Answer

### What is the difference between Gradient Descent and SGD?

Gradient Descent updates weights after processing the entire dataset, while SGD updates weights after each training sample. SGD is faster and more memory efficient, but its updates are noisier.

