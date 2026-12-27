---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L06
title: "Features, Labels, Datasets, Samples, and Target Variables"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-18-features-labels-datasets-samples-and-target-variables"
---

**Summary.** This chapter contains some of the most commonly used terms in Machine Learning.
**Prerequisites.** None recorded.

---

# Features, Labels, Datasets, Samples, and Target Variables

This chapter contains some of the most commonly used terms in Machine Learning.

### Interviewers frequently ask:

- What are features?

- What are labels?

- What is a dataset?

- What is a sample?

- What is a target variable?

- Difference between features and labels?

You should be able to answer these confidently.

## Dataset

## Definition

A dataset is a collection of data used to train or test a Machine Learning model.

## Why It Is Used

Machine Learning models learn from data.

Without data, ML models cannot learn.

## Easy Example

### Student Dataset:

This entire table is called a dataset.

## How It Works

### Dataset

### ↓

### Model learns patterns

### ↓

### Makes predictions

## Important Interview Questions

- What is a dataset?

- Why is a dataset important?

## Short Interview Answer

A dataset is a collection of data used for training, validating, or testing Machine Learning models.

## Important Notes

- Foundation of ML.

- Data quality affects performance.

- Usually stored in CSV files.

## Common Mistakes

- Thinking a dataset means only training data.

## Quick Revision Sheet

### Dataset=Collection of Data

## Sample (Observation)

## Definition

A sample is a single row in a dataset.

## Why It Is Used

Each sample represents one observation.

## Easy Example

### Dataset:

### Sample:

### | 70 | 40

One row = One sample.

## How It Works

### Dataset:

### Many Samples

### Each row:

### One Sample

## Important Interview Questions

- What is a sample?

- What does a row represent?

## Short Interview Answer

A sample is a single observation or row in a dataset.

## Important Notes

- Row = Sample.

- Observation = Sample.

- Record = Sample.

## Common Mistakes

- Confusing rows with columns.

## Quick Revision Sheet

### One Row=One Sample

## Feature

## Definition

A feature is an input variable used by a Machine Learning model.

## Why It Is Used

Features help the model make predictions.

## Easy Example

### House Price Dataset:

### Features:

### SizeBedrooms

### These help predict:

### Price

## How It Works

### Features

### ↓

### Model

### ↓

### Prediction

## Important Interview Questions

- What is a feature?

- Give examples of features.

- Why are features important?

## Short Interview Answer

Features are input variables used by a Machine Learning model to make predictions.

## Important Notes

- Features are inputs.

- Columns are often features.

- Good features improve model performance.

## Common Mistakes

- Treating labels as features.

## Quick Revision Sheet

### Feature=Input Variable

## Label

## Definition

A label is the correct output the model tries to predict.

## Why It Is Used

The model learns the relationship between features and labels.

## Easy Example

### Dataset:

### Feature:

### Study Hours

### Label:

### Marks

## How It Works

### Feature

### ↓

### Model Learns

### ↓

### Label

## Important Interview Questions

- What is a label?

- Why is a label needed?

## Short Interview Answer

A label is the correct output or answer that a model learns to predict.

## Important Notes

- Labels exist in supervised learning.

- Also called target values.

## Common Mistakes

- Calling features labels.

## Quick Revision Sheet

### Label=Output Variable

## Target Variable

## Definition

Target variable is another name for the label.

## Why It Is Used

Represents the value we want to predict.

## Easy Example

### House Dataset:

### Target Variable:

### Price

## How It Works

### Input Features

### ↓

### Predict Target Variable

## Important Interview Questions

- What is a target variable?

- Difference between target and feature?

## Short Interview Answer

The target variable is the output value that the model attempts to predict.

## Important Notes

- Target = Label.

- Used in supervised learning.

## Common Mistakes

- Mixing target and input variables.

## Quick Revision Sheet

### Target Variable=Label

## Feature Matrix (X)

## Definition

The collection of all features is called the feature matrix.

### Symbol:

### X

## Why It Is Used

Machine Learning algorithms use features as input.

## Easy Example

### Dataset:

### Feature Matrix:

### AgeSalary

## How It Works

### Feature Matrix:

### X

### contains:

### All Input Features

## Important Interview Questions

- What is X in ML?

- What is a feature matrix?

## Short Interview Answer

The feature matrix X contains all input variables used by the model.

## Important Notes

- X = Inputs.

- Usually multiple columns.

## Common Mistakes

- Including labels in X.

## Quick Revision Sheet

### X=Features

## Target Vector (y)

## Definition

The collection of labels is called the target vector.

### Symbol:

### y

## Why It Is Used

Represents the outputs the model should predict.

## Easy Example

### Dataset:

### Target Vector:

### Purchased

## How It Works

### Features:

### X

### Target:

### y

### Model learns:

### X → y

## Important Interview Questions

- What is y in ML?

- Difference between X and y?

## Short Interview Answer

The target vector y contains the labels or outputs that the model learns to predict.

## Important Notes

- y = Output.

- Usually one column.

## Common Mistakes

- Mixing X and y.

## Quick Revision Sheet

### y=Labels

## Example Dataset Breakdown

### Dataset:

### Samples

### Rows

### Features

### AgeSalaryExperience

### Label / Target

### Purchased

### Feature Matrix

### X

### Contains:

### AgeSalaryExperience

### Target Vector

### y

### Contains:

### Purchased

## Features vs Labels

## Real-World Examples

## House Price Prediction

### Features:

### SizeBedroomsLocation

### Target:

### Price

## Disease Prediction

### Features:

### AgeSymptomsBlood Pressure

### Target:

### Disease

## Spam Detection

### Features:

### Email ContentSenderKeywords

### Target:

### SpamorNot Spam

## Frequently Asked Interview Questions

## Q1. What is a feature?

### Answer

A feature is an input variable used by a Machine Learning model.

## Q2. What is a label?

### Answer

A label is the correct output that the model learns to predict.

## Q3. What is a dataset?

### Answer

A dataset is a collection of data used for training and testing Machine Learning models.

## Q4. What is a sample?

### Answer

A sample is a single observation or row in a dataset.

## Q5. Difference between feature and label?

### Answer

Features are inputs, while labels are outputs.

## Q6. What is X in Machine Learning?

### Answer

X represents the feature matrix containing all input variables.

## Q7. What is y in Machine Learning?

### Answer

y represents the target vector containing labels.

## Chapter 3.3 Quick Revision Sheet

## Dataset

### Collection of Data

## Sample

### One Row

## Feature

### Input Variable

## Label

### Output Variable

## Target Variable

### Label

## Feature Matrix

### X

All inputs.

## Target Vector

### y

All outputs.

## Ultimate Interview Cheat Sheet

Dataset:Collection of DataSample:One RowFeature:Input VariableLabel:Output VariableTarget Variable:LabelFeature Matrix:XTarget Vector:yModel Learns:X↓yFeatures:Used For PredictionLabels:Value To Predict

## Top Interview Questions from Chapter 3.3

- What is a dataset?

- What is a sample?

- What is a feature?

- What is a label?

- What is a target variable?

- Difference between feature and label?

- What is X?

- What is y?

- What does a row represent?

- What does a column represent?

### Model Answer

### What is the difference between a feature and a label?

A feature is an input variable used by a model for prediction, while a label is the correct output that the model learns to predict. Features are represented by X, and labels are represented by y.

