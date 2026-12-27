---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L11
title: "Decision Tree"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 11
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-23-decision-tree"
---

**Summary.** Decision Trees are one of the easiest Machine Learning algorithms to understand and explain in interviews.
**Prerequisites.** None recorded.

---

# Decision Tree

Decision Trees are one of the easiest Machine Learning algorithms to understand and explain in interviews.

### Interviewers frequently ask:

- What is a Decision Tree?

- How does a Decision Tree work?

- What are nodes and leaves?

- What is Gini Index?

- What is Information Gain?

- What are the advantages and disadvantages?

## What is a Decision Tree?

## Definition

A Decision Tree is a supervised Machine Learning algorithm that makes decisions using a tree-like structure.

### It can be used for:

- Classification

- Regression

## Why It Is Used

Decision Trees are easy to understand and interpret.

They mimic human decision-making.

## Easy Example

Suppose we want to predict whether a student will pass.

### Decision Tree:

### Study Hours > 5?├── Yes → Pass└── No → Fail

## How It Works

### Input Data

### ↓

### Ask Questions

### ↓

### Split Data

### ↓

### Final Decision

## Important Interview Questions

- What is a Decision Tree?

- Is Decision Tree supervised or unsupervised?

- Can Decision Trees perform regression?

## Short Interview Answer

A Decision Tree is a supervised learning algorithm that splits data using decision rules to make predictions.

## Important Notes

- Supervised Learning

- Works for Classification and Regression

- Easy to interpret

## Common Mistakes

- Thinking Decision Trees only perform classification.

## Quick Revision Sheet

### Decision Tree↓Series of Questions↓Prediction

## Structure of a Decision Tree

## Definition

A Decision Tree consists of nodes and branches.

## Why It Is Used

The tree structure helps make decisions step by step.

## Components

### Root Node

Starting point of the tree.

### Internal Node

Decision point.

### Branch

Possible outcome of a decision.

### Leaf Node

Final prediction.

## Easy Example

### Study Hours > 5? Root Node / \ Yes No Pass Fail Leaf Node Leaf Node

## Important Interview Questions

- What is a root node?

- What is a leaf node?

- What is an internal node?

## Short Interview Answer

The root node is the starting node, internal nodes represent decisions, and leaf nodes represent final predictions.

## Quick Revision Sheet

### Root Node↓Decision Nodes↓Leaf Nodes

## How Decision Trees Work

## Definition

Decision Trees repeatedly split data into smaller groups.

## Why It Is Used

The goal is to separate data into pure groups.

## Easy Example

### Student Dataset:

### Tree:

### Study Hours > 5?Yes → PassNo → Fail

## How It Works

### Step 1

Choose best feature.

### Step 2

Split data.

### Step 3

Repeat splitting.

### Step 4

Stop when leaf nodes are formed.

## Important Interview Questions

- How does a Decision Tree work?

- How are splits chosen?

## Short Interview Answer

Decision Trees recursively split data based on the best feature until a stopping condition is reached.

## Important Notes

- Repeated splitting.

- Creates decision rules.

## Common Mistakes

- Assuming random splits.

## Quick Revision Sheet

### Choose Best Feature↓Split Data↓Repeat

## Pure and Impure Nodes

## Definition

Purity measures how similar data points are within a node.

## Why It Is Used

Decision Trees aim to create pure nodes.

## Easy Example

### Pure Node:

### PassPassPassPass

### Impure Node:

### PassPassFailFail

## How It Works

### Goal:

### Impure Node↓Pure Node

## Important Interview Questions

- What is a pure node?

- Why are pure nodes desirable?

## Short Interview Answer

A pure node contains samples from only one class.

## Quick Revision Sheet

### Pure Node=One Class Only

## Gini Impurity

## Definition

Gini Impurity measures how mixed the classes are in a node.

## Why It Is Used

Used to determine the quality of a split.

## Easy Example

### Node:

### PassPassPassPass

### Gini:

### 0

Perfect purity.

### Node:

### PassPassFailFail

Higher impurity.

## How It Works

### Lower Gini:

### Better Split

### Higher Gini:

### Worse Split

## Important Interview Questions

- What is Gini Impurity?

- Why is lower Gini preferred?

## Short Interview Answer

Gini Impurity measures class mixing. Lower values indicate purer nodes.

## Important Notes

- Used in CART Decision Trees.

- Lower is better.

## Common Mistakes

- Thinking higher Gini is better.

## Quick Revision Sheet

### Low Gini↓Pure Node

## Entropy

## Definition

Entropy measures uncertainty in a node.

## Why It Is Used

Helps identify the best split.

## Easy Example

### Pure Node:

### PassPassPass

### Entropy:

### 0

### Mixed Node:

### PassFailPassFail

### Entropy:

### High

## How It Works

### Low Entropy:

### More Organized

### High Entropy:

### More Disorder

## Important Interview Questions

- What is Entropy?

- Why is low entropy desirable?

## Short Interview Answer

Entropy measures uncertainty in a node. Lower entropy means more purity.

## Quick Revision Sheet

### Low Entropy↓Less Uncertainty

## Information Gain

## Definition

Information Gain measures how much uncertainty is reduced after a split.

## Why It Is Used

Helps select the best feature for splitting.

## Easy Example

### Before Split:

### Mixed Data

### After Split:

### Mostly Pure Data

### Information Gain:

### High

## How It Works

### Information Gain:

### Entropy Before Split-Entropy After Split

### Best Split:

### Highest Information Gain

## Important Interview Questions

- What is Information Gain?

- Why is it important?

## Short Interview Answer

Information Gain measures how much a split reduces uncertainty. The feature with the highest information gain is chosen.

## Important Notes

- Higher is better.

- Used for feature selection in trees.

## Common Mistakes

- Confusing Information Gain with Entropy.

## Quick Revision Sheet

### High Information Gain↓Best Split

## Stopping Criteria

## Definition

Conditions that stop tree growth.

## Why It Is Used

Without stopping, trees may become extremely large.

## Common Criteria

### Maximum Depth

### Example:

### Depth = 5

### Minimum Samples

### Example:

### Minimum Samples = 10

### Pure Node

Stop if node is pure.

## Important Interview Questions

- Why do trees stop growing?

- What is maximum depth?

## Short Interview Answer

Stopping criteria prevent trees from growing indefinitely and help reduce overfitting.

## Quick Revision Sheet

### Max DepthMinimum SamplesPure Node

## Advantages of Decision Trees

## Definition

Benefits of using Decision Trees.

## Advantages

### Easy to Understand

Tree structure is intuitive.

### Minimal Data Preparation

Requires little preprocessing.

### Handles Numerical and Categorical Data

Flexible algorithm.

### Feature Importance

Can identify important features.

## Important Interview Questions

- Advantages of Decision Trees?

## Short Interview Answer

Decision Trees are easy to understand, require little preprocessing, and can handle various data types.

## Quick Revision Sheet

### ✓ Easy✓ Interpretable✓ Flexible

## Disadvantages of Decision Trees

## Definition

Limitations of Decision Trees.

## Disadvantages

### Overfitting

Trees can memorize training data.

### Unstable

Small data changes may create different trees.

### Lower Accuracy

May be less accurate than ensemble methods.

## Important Interview Questions

- What are disadvantages of Decision Trees?

- Why do trees overfit?

## Short Interview Answer

Decision Trees can overfit and are sensitive to small changes in data.

## Quick Revision Sheet

### ✗ Overfitting✗ Unstable

## Real-World Applications

## Loan Approval

### Input:

### IncomeCredit ScoreAge

### Output:

### ApprovedRejected

## Disease Prediction

### Input:

### SymptomsAgeMedical History

### Output:

### DiseaseNo Disease

## Customer Churn Prediction

### Input:

### UsageSubscriptionComplaints

### Output:

### LeaveStay

## Frequently Asked Interview Questions

## Q1. What is a Decision Tree?

### Answer

A Decision Tree is a supervised learning algorithm that uses a tree-like structure to make decisions.

## Q2. Can Decision Trees perform regression?

### Answer

Yes. Decision Trees can be used for both classification and regression.

## Q3. What is a root node?

### Answer

The root node is the starting node of a Decision Tree.

## Q4. What is a leaf node?

### Answer

A leaf node represents the final prediction.

## Q5. What is Gini Impurity?

### Answer

Gini Impurity measures how mixed classes are within a node.

## Q6. What is Entropy?

### Answer

Entropy measures uncertainty or disorder in a node.

## Q7. What is Information Gain?

### Answer

Information Gain measures the reduction in uncertainty after a split.

## Q8. Why do Decision Trees overfit?

### Answer

They may create too many splits and memorize training data.

## Chapter 4.3 Quick Revision Sheet

## Algorithm Type

### Supervised Learning

## Uses

### ClassificationRegression

## Tree Structure

### Root Node↓Decision Node↓Leaf Node

## Gini

### Low Gini↓Better Split

## Entropy

### Low Entropy↓Less Uncertainty

## Information Gain

### High Information Gain↓Best Split

## Major Problem

### Overfitting

## Ultimate Interview Cheat Sheet

Decision TreeType:Supervised LearningUses:ClassificationRegressionStructure:Root NodeDecision NodeLeaf NodeGoal:Create Pure NodesMetrics:Gini Impurity↓Lower BetterEntropy↓Lower BetterInformation Gain↓Higher BetterAdvantages:✓ Easy to Understand✓ Minimal Preprocessing✓ Feature ImportanceDisadvantages:✗ Overfitting✗ UnstableApplications:Loan ApprovalDisease PredictionCustomer Churn

## Top Interview Questions from Chapter 4.3

- What is a Decision Tree?

- How does a Decision Tree work?

- What is a root node?

- What is a leaf node?

- What is a pure node?

- What is Gini Impurity?

- What is Entropy?

- What is Information Gain?

- Why do Decision Trees overfit?

- What are the advantages and disadvantages?

### Model Answer

### How does a Decision Tree choose the best split?

A Decision Tree evaluates possible splits using metrics such as Information Gain, Entropy, or Gini Impurity. The split that produces the purest child nodes is selected.

