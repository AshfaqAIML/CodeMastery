---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH04-L08
title: "Tanh Activation Function"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH04
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 8
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-44-tanh-activation-function"
---

**Summary.** Tanh is one of the most commonly asked activation functions in Deep Learning interviews.
**Prerequisites.** None recorded.

---

# Tanh Activation Function

Tanh is one of the most commonly asked activation functions in Deep Learning interviews.

### Interviewers frequently ask:

- What is Tanh?

- What is the output range of Tanh?

- Difference between Sigmoid and Tanh?

- Why is Tanh better than Sigmoid?

- What are the advantages and disadvantages of Tanh?

## What is the Tanh Function?

## Definition

Tanh (Hyperbolic Tangent) is an activation function that converts input values into a range between:

### -1and+1

## Why It Is Used

Like Sigmoid, it introduces non-linearity into Neural Networks.

However, it is often better than Sigmoid because its output is centered around zero.

## Easy Example

### Input:

### Large Positive Number

### Output:

### ≈ +1

### Input:

### Large Negative Number

### Output:

### ≈ -1

## How It Works

### Input

### ↓

### Tanh Function

### ↓

### Output Between -1 and +1

## Important Interview Questions

- What is Tanh?

- What is its output range?

- Why is Tanh used?

## Short Interview Answer

Tanh is an activation function that maps values into the range -1 to +1 and introduces non-linearity into Neural Networks.

## Important Notes

- Output range: -1 to +1.

- Zero-centered.

- Often performs better than Sigmoid.

## Common Mistakes

- Thinking Tanh outputs values between 0 and 1.

## Quick Revision Sheet

### Tanh↓Output Between-1 and +1

## Tanh Formula

## Definition

Mathematical formula of Tanh.

## Formula

### tanh(x)=(e^x - e^-x)------------------(e^x + e^-x)

### For interviews:

### Remember Output RangeUnderstand Concept

The exact formula is usually less important than understanding its behavior.

## Important Interview Questions

- What is the Tanh formula?

## Short Interview Answer

Tanh is the ratio of the difference and sum of exponential functions and outputs values between -1 and +1.

## Quick Revision Sheet

### Range↓-1 to +1

## Understanding Tanh Output

## Definition

Tanh compresses values into the range -1 to +1.

## Easy Example

### Large Positive Value

### x = 100

### Output:

### ≈ +1

### Large Negative Value

### x = -100

### Output:

### ≈ -1

### Zero

### x = 0

### Output:

### 0

## Important Interview Questions

- What is Tanh(0)?

- What happens for very large positive values?

## Short Interview Answer

Tanh(0) = 0. Large positive values approach +1 and large negative values approach -1.

## Quick Revision Sheet

### Tanh(0)↓0

## Tanh Curve

## Definition

Tanh produces an S-shaped curve similar to Sigmoid.

## Why It Is Used

Provides smooth activation and non-linearity.

## Easy Example

### +1 / /| \ \ \ -1

## Important Interview Questions

- What shape does the Tanh curve have?

## Short Interview Answer

Tanh produces an S-shaped curve ranging from -1 to +1.

## Quick Revision Sheet

### Tanh↓S-Shaped Curve

## Why is Tanh Better Than Sigmoid?

## Definition

Tanh solves one important limitation of Sigmoid.

## Why It Is Used

### Sigmoid output:

### to 1

### Tanh output:

### -1 to +1

### This makes Tanh:

### Zero-Centered

which improves optimization.

## Easy Example

### Sigmoid:

### Always Positive Outputs

### Tanh:

### PositiveandNegative Outputs

## Important Interview Questions

- Why is Tanh preferred over Sigmoid?

- What does zero-centered mean?

## Short Interview Answer

Tanh is zero-centered, which often leads to faster and more stable learning than Sigmoid.

## Important Notes

- Very common interview question.

- Know Sigmoid vs Tanh comparison.

## Common Mistakes

- Saying Tanh completely replaces Sigmoid.

## Quick Revision Sheet

### Tanh↓Zero-Centered↓Better Than Sigmoid

## What Does Zero-Centered Mean?

## Definition

Outputs can be both positive and negative.

## Why It Is Used

Makes gradient updates more balanced.

## Easy Example

### Outputs:

### -0.70.30.8-0.2

### Centered around:

### 0

## Important Interview Questions

- What does zero-centered mean?

## Short Interview Answer

Zero-centered means the activation output can be both positive and negative around zero.

## Quick Revision Sheet

### Negative0Positive

## Advantages of Tanh

## Definition

Benefits of using Tanh.

### Zero-Centered

### Stronger Gradients Than Sigmoid

### Better Learning Behavior

### Smooth Activation

## Important Interview Questions

- Advantages of Tanh?

## Short Interview Answer

Tanh provides zero-centered outputs and often trains faster than Sigmoid.

## Quick Revision Sheet

### ✓ Zero-Centered✓ Better Learning

## Disadvantages of Tanh

## Definition

Limitations of Tanh.

### Vanishing Gradient Problem

### Slower Than ReLU

### Not Common in Modern Hidden Layers

## Why It Is Important

Interviewers often compare Tanh with ReLU.

## Important Interview Questions

- What are the disadvantages of Tanh?

## Short Interview Answer

Tanh still suffers from the vanishing gradient problem and is generally slower than ReLU.

## Quick Revision Sheet

### ✗ Vanishing Gradient✗ Slower Than ReLU

## Tanh and Vanishing Gradient Problem

## Definition

Like Sigmoid, Tanh can produce very small gradients.

## Why It Happens

### When outputs become close to:

### +1or-1

gradients become tiny.

## Easy Example

### Gradient:

### 0.000001

Weight updates become negligible.

## Important Interview Questions

- Does Tanh suffer from vanishing gradients?

## Short Interview Answer

Yes. Tanh suffers from vanishing gradients, although it generally performs better than Sigmoid.

## Quick Revision Sheet

### Tanh↓Vanishing Gradient Exists

## Where is Tanh Used?

## Definition

Tanh is still useful in some Neural Networks.

## Common Applications

### RNN

### LSTM

### Sequence Models

### Some Hidden Layers

## Important Interview Questions

- Where is Tanh commonly used?

## Short Interview Answer

Tanh is commonly used in RNNs, LSTMs, and sequence-processing models.

## Quick Revision Sheet

### RNNLSTM↓Tanh

## Sigmoid vs Tanh

### Interview Answer

Tanh is generally preferred over Sigmoid because it is zero-centered and often leads to better optimization.

## Tanh vs ReLU

### Interview Answer

ReLU is generally preferred in modern Deep Learning because it trains faster and reduces vanishing gradient issues.

## Frequently Asked Interview Questions

## Q1. What is Tanh?

### Answer

Tanh is an activation function that maps values into the range -1 to +1.

## Q2. What is the output range of Tanh?

### Answer

-1 to +1.

## Q3. What is Tanh(0)?

### Answer

## Q4. Why is Tanh better than Sigmoid?

### Answer

Because Tanh is zero-centered, which often improves optimization and learning speed.

## Q5. What does zero-centered mean?

### Answer

Outputs can be both positive and negative around zero.

## Q6. Does Tanh suffer from vanishing gradients?

### Answer

Yes, although usually less severely than Sigmoid.

## Q7. Where is Tanh commonly used?

### Answer

RNNs, LSTMs, and sequence models.

## Chapter 6.9 Quick Revision Sheet

TanhRange:-1 to +1Tanh(0):0Advantages:✓ Zero-Centered✓ Better Than SigmoidDisadvantages:✗ Vanishing Gradient✗ Slower Than ReLUApplications:RNNLSTMSequence Models

## Ultimate Interview Cheat Sheet

Tanh Activation FunctionRange:-1 to +1Tanh(0):0Advantages:✓ Zero-Centered✓ Better Optimization✓ Stronger GradientsDisadvantages:✗ Vanishing Gradient✗ Slower Than ReLUCommon Uses:RNNLSTMComparison:Sigmoid:0 to 1Tanh:-1 to +1Key Interview Point:Why Better Than Sigmoid?↓Zero-Centered Outputs

## Top Interview Questions from Chapter 6.9

- What is Tanh?

- What is the output range of Tanh?

- What is Tanh(0)?

- Why is Tanh better than Sigmoid?

- What does zero-centered mean?

- Does Tanh suffer from vanishing gradients?

- Where is Tanh used?

- Difference between Tanh and Sigmoid?

- Difference between Tanh and ReLU?

- Advantages and disadvantages of Tanh?

### Model Answer

### Why is Tanh generally preferred over Sigmoid?

Tanh is generally preferred because its outputs are zero-centered, ranging from -1 to +1. This leads to more balanced gradient updates and often faster learning compared to Sigmoid.

