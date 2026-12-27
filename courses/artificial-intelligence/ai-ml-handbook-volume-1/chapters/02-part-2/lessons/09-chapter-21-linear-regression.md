---
lesson_id: AI-ML-HANDBOOK-VOLUME-1-CH02-L09
title: "Linear Regression"
chapter_id: AI-ML-HANDBOOK-VOLUME-1-CH02
course_id: AI-ML-HANDBOOK-VOLUME-1
status: published
published: true
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "ai-ml-handbook-volume-1"
original_slug: "chapter-21-linear-regression"
---

**Summary.** Linear Regression is usually the first Machine Learning algorithm taught to beginners and one of the most frequently asked interview topics.
**Prerequisites.** None recorded.

---

# Linear Regression

Linear Regression is usually the first Machine Learning algorithm taught to beginners and one of the most frequently asked interview topics.

### Interviewers often ask:

- What is Linear Regression?

- When do you use Linear Regression?

- How does Linear Regression work?

- What is the equation of Linear Regression?

- What are its advantages and disadvantages?

## What is Linear Regression?

## Definition

Linear Regression is a supervised Machine Learning algorithm used to predict continuous numerical values.

## Why It Is Used

When the output is a number.

### Examples:

- House Price Prediction

- Salary Prediction

- Sales Forecasting

- Temperature Prediction

## Easy Example

### Input:

### Years of Experience

### Output:

### Salary

### Example Data:

### The model learns:

### More Experience↓Higher Salary

## How It Works

Linear Regression finds the best-fit straight line through the data.

### Example:

### Experience ↑|| *| *| *| *|_________________Salary →

The line helps predict future values.

## Important Interview Questions

- What is Linear Regression?

- When do you use Linear Regression?

- Is Linear Regression supervised or unsupervised?

## Short Interview Answer

Linear Regression is a supervised learning algorithm used to predict continuous numerical values by finding the best-fit line through data.

## Important Notes

- Supervised Learning

- Regression Algorithm

- Predicts Numbers

## Common Mistakes

- Using Linear Regression for classification problems.

## Quick Revision Sheet

### Linear Regression↓Predict Continuous Values

## Linear Regression Equation

## Definition

Linear Regression uses a straight-line equation.

## Formula

### y = mx + c

### Machine Learning version:

### y = wx + b

### Where:

### y = Predictionx = Input Featurew = Weight (Slope)b = Bias (Intercept)

## Easy Example

### Suppose:

### Salary = 10000 × Experience + 20000

### Experience:

### Years

### Prediction:

### Salary=10000 × 5 + 20000=70000

## Important Interview Questions

- What is the equation of Linear Regression?

- What does slope represent?

- What is bias/intercept?

## Short Interview Answer

### Linear Regression models the relationship between inputs and outputs using the equation:

### y = wx + b

## Important Notes

- w = slope

- b = intercept

- y = prediction

## Common Mistakes

- Confusing bias here with ML bias-variance bias.

## Quick Revision Sheet

### y = wx + b

## Best Fit Line

## Definition

The best-fit line is the line that minimizes prediction errors.

## Why It Is Used

Not every point lies perfectly on a straight line.

The algorithm finds the line closest to all points.

## Easy Example

### * * * * *

### Linear Regression finds:

### ----------------

The best line through the points.

## How It Works

Model tries different lines.

Chooses the line with minimum error.

## Important Interview Questions

- What is a best-fit line?

- Why do we need it?

## Short Interview Answer

The best-fit line is the line that minimizes prediction error across all training samples.

## Important Notes

- Goal of Linear Regression.

- Minimizes error.

## Common Mistakes

- Assuming the line passes through every point.

## Quick Revision Sheet

### Best Fit Line↓Minimum Error

## Cost Function

## Definition

The cost function measures how wrong predictions are.

## Why It Is Used

The model needs a way to measure performance.

## Easy Example

### Actual Salary:

### 70000

### Predicted Salary:

### 65000

### Error:

### 5000

Cost function combines errors from all samples.

## How It Works

### Higher Error:

### Higher Cost

### Lower Error:

### Lower Cost

### Goal:

### Minimize Cost

## Important Interview Questions

- What is a cost function?

- Why is it important?

## Short Interview Answer

A cost function measures prediction error and helps the model improve its predictions.

## Important Notes

- Lower cost is better.

- Used during training.

## Common Mistakes

- Thinking accuracy is used for regression.

## Quick Revision Sheet

### Cost Function↓Measures Error

## Mean Squared Error (MSE)

## Definition

The most common cost function for Linear Regression.

## Formula

### MSE=Σ(Actual - Predicted)²----------------------Number of Samples

## Why It Is Used

Penalizes large errors more heavily.

## Easy Example

### Actual:

### 100

### Predicted:

### 90

### Error:

### 10

### Squared Error:

### 100

## How It Works

- Calculate errors.

- Square them.

- Average them.

## Important Interview Questions

- What is MSE?

- Why square errors?

## Short Interview Answer

MSE calculates the average squared difference between actual and predicted values.

## Important Notes

- Lower MSE is better.

- Common regression metric.

## Common Mistakes

- Forgetting the square operation.

## Quick Revision Sheet

### MSE=Average Squared Error

## Gradient Descent (Basic Idea)

## Definition

Gradient Descent is an optimization algorithm used to minimize error.

## Why It Is Used

### Helps find the best values of:

### wandb

## Easy Example

Imagine standing on a hill.

### Goal:

### Reach Lowest Point

You take small steps downhill.

This is similar to Gradient Descent.

## How It Works

### Initial Weights

### ↓

### Calculate Error

### ↓

### Update Weights

### ↓

### Reduce Error

### ↓

### Repeat

## Important Interview Questions

- What is Gradient Descent?

- Why is it used?

## Short Interview Answer

Gradient Descent is an optimization algorithm used to minimize the cost function by updating model parameters.

## Important Notes

- Core ML concept.

- Used in Linear Regression and Neural Networks.

## Common Mistakes

- Thinking Gradient Descent is an algorithm itself.

## Quick Revision Sheet

### Gradient Descent↓Minimize Error

## Assumptions of Linear Regression

## Definition

Linear Regression works best when certain assumptions hold.

## Important Assumptions

### Linear Relationship

Input and output should be roughly linear.

### Independent Observations

Data points should be independent.

### Low Multicollinearity

Features should not be highly correlated.

### Constant Variance

Errors should have similar variance.

## Important Interview Questions

- What assumptions does Linear Regression make?

## Short Interview Answer

Linear Regression assumes a linear relationship, independent observations, and reasonably consistent error behavior.

## Quick Revision Sheet

### Linear RelationshipIndependent DataLow Multicollinearity

## Advantages of Linear Regression

## Definition

Benefits of using Linear Regression.

## Advantages

### Simple

Easy to understand.

### Fast

Very quick to train.

### Interpretable

Easy to explain results.

### Works Well on Small Datasets

Useful for beginner projects.

## Important Interview Questions

- Advantages of Linear Regression?

- Why is it popular?

## Short Interview Answer

Linear Regression is simple, fast, interpretable, and effective for many regression tasks.

## Quick Revision Sheet

### ✓ Simple✓ Fast✓ Interpretable

## Disadvantages of Linear Regression

## Definition

Limitations of the algorithm.

## Disadvantages

### Only Linear Relationships

Cannot capture complex patterns.

### Sensitive to Outliers

Extreme values can affect results.

### Poor for Non-Linear Data

May produce inaccurate predictions.

## Important Interview Questions

- Disadvantages of Linear Regression?

- Why is it sensitive to outliers?

## Short Interview Answer

Linear Regression struggles with non-linear relationships and is sensitive to outliers.

## Quick Revision Sheet

### ✗ Sensitive to Outliers✗ Only Linear Patterns

## Real-World Applications

## House Price Prediction

### Input:

### SizeBedroomsLocation Score

### Output:

### House Price

## Salary Prediction

### Input:

### ExperienceEducation

### Output:

### Salary

## Sales Forecasting

### Input:

### Advertising Budget

### Output:

### Sales

## Frequently Asked Interview Questions

## Q1. What is Linear Regression?

### Answer

Linear Regression is a supervised learning algorithm used to predict continuous numerical values.

## Q2. Is Linear Regression supervised or unsupervised?

### Answer

Supervised Learning.

## Q3. What type of problems does Linear Regression solve?

### Answer

Regression problems where the output is a continuous number.

## Q4. What is the equation of Linear Regression?

### Answer

### y = wx + b

## Q5. What is MSE?

### Answer

Mean Squared Error measures the average squared difference between actual and predicted values.

## Q6. What is Gradient Descent?

### Answer

Gradient Descent is an optimization algorithm used to minimize prediction error.

## Q7. What are the advantages of Linear Regression?

### Answer

Simple, fast, interpretable, and easy to implement.

## Q8. What are the disadvantages?

### Answer

Sensitive to outliers and unable to model complex non-linear relationships.

## Chapter 4.1 Quick Revision Sheet

## Algorithm Type

### Supervised Learning

## Problem Type

### Regression

## Formula

### y = wx + b

## Goal

### Find Best Fit Line

## Cost Function

### MSE

## Optimization

### Gradient Descent

## Advantages

### SimpleFastInterpretable

## Disadvantages

### Sensitive to OutliersOnly Linear Relationships

## Ultimate Interview Cheat Sheet

Linear RegressionPurpose:Predict Numerical ValuesExamples:House PriceSalarySalesFormula:y = wx + bw:Weight/Slopeb:Bias/InterceptGoal:Best Fit LineCost Function:MSEOptimization:Gradient DescentAdvantages:✓ Simple✓ Fast✓ Easy to ExplainDisadvantages:✗ Outlier Sensitive✗ Cannot Model Complex PatternsType:Supervised Learning

## Top Interview Questions from Chapter 4.1

- What is Linear Regression?

- Why is it called regression?

- What type of output does it predict?

- What is the equation of Linear Regression?

- What is a best-fit line?

- What is MSE?

- What is Gradient Descent?

- What are the assumptions of Linear Regression?

- Advantages of Linear Regression?

- Disadvantages of Linear Regression?

### Model Answer

### Why do we use Linear Regression?

Linear Regression is used to predict continuous numerical values by learning the relationship between input features and output variables. It is simple, fast, and easy to interpret.

