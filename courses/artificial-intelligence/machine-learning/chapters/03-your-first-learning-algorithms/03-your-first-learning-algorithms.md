---
chapter_id: MACHINE-LEARNING-CH03
chapter_number: 3
title: "Your First Learning Algorithms"
course_id: MACHINE-LEARNING
status: completed
difficulty: "beginner"
order: 3
---

# Chapter 3 — Your First Learning Algorithms

## Chapter Overview

Build two foundational numerical prediction methods from the ground up: k-nearest-neighbour regression and linear regression. Begin with calculations that can be checked by hand, then reproduce the methods in Python and learn how to recognise weak or misleading fits.

## Why This Chapter Matters

Chapter 2 prepared the data: you learned what a row represents, how to choose features and a target, how to clean records, and how to protect an unseen evaluation set. Now you will use that preparation to train your first numerical prediction models.

Understanding a model by hand gives you a way to question its output. You will see which examples influence a nearest-neighbour estimate, what the slope of a line means, how a prediction error is measured, and why a model that memorises its training records may still fail on new data.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Predict a numerical target by hand using the k closest training examples.
- Explain how the value of k, the distance rule and feature scale affect a nearest-neighbour prediction.
- Fit a simple least-squares regression line by hand and interpret its slope and intercept with correct units.
- Reproduce nearest-neighbour and linear-regression predictions using scikit-learn.
- Calculate residuals, SSE, MSE, RMSE and MAE for a set of predictions.
- Explain why squared error gives a much larger penalty to large mistakes.
- Recognise underfitting and overfitting by comparing training and validation performance.
- Use a small experiment to see how increasing model complexity can first improve and then harm generalisation.

## Prerequisites

Chapter 2 — Data: The Raw Material. You should understand datasets, rows, features, labels, training data, validation data and test data. The lessons introduce the required Python libraries and provide complete examples.

## Chapter Concepts

1. k-nearest-neighbour regression and the meaning of k
2. distance measures, feature scaling and meaningful similarity
3. linear regression, slope, intercept and least-squares fitting
4. residuals and regression loss measurements
5. model complexity, generalisation, underfitting and overfitting

## Lessons

1. [Nearest-Neighbour Learning](./lessons/01-nearest-neighbour-learning.md) — **completed manuscript**
2. [Linear Regression, Properly](./lessons/02-linear-regression-properly.md) — **completed manuscript**
3. [Squared Error and What Minimising It Means](./lessons/03-squared-error-and-what-minimising-it-means.md) — **completed manuscript**
4. [Seeing Underfit and Overfit](./lessons/04-seeing-underfit-and-overfit.md) — **completed manuscript**

## Practical Activities

Work with the small house-price and delivery examples from the lessons:

1. Use floor area to estimate a house price by hand with k = 1, k = 3 and k = 5; explain which training records influence each prediction.
2. Calculate the slope and intercept of a simple least-squares line from four observations.
3. Use the fitted line to make a prediction and explain whether it is interpolation or extrapolation.
4. Calculate residuals, squared errors, SSE, MSE, RMSE and MAE for a small set of actual and predicted values.
5. Train a kNN regressor and a linear regression model with scikit-learn; compare the library output with the hand calculation.
6. Run the polynomial-complexity experiment and compare training and validation errors for simple, moderate and highly flexible models.
7. Write a short model note explaining the assumptions, limitations and next validation step.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- How does k-nearest-neighbour regression use the labels of nearby examples to make a numerical prediction?
- What does k control, and why does feature scaling matter when distances are compared?
- How do you calculate and interpret the slope and intercept of a simple least-squares line?
- Why is a regression coefficient not automatic proof that a feature causes the target to change?
- What is a residual, and how do SSE, MSE, RMSE and MAE differ?
- Why does squared error pay much more attention to a large miss?
- How can an outlier influence a least-squares model?
- What is the difference between underfitting and overfitting?
- Why should training and validation errors be compared as model complexity changes?
- Why must the final test set stay separate from repeated model tuning?

## Key Takeaways

- kNN predicts from nearby training examples; k determines how many neighbours contribute.
- A distance metric defines similarity, so feature choice and feature scale are important.
- Linear regression describes a numerical prediction using a fitted line or linear combination of features.
- The slope describes a change in prediction per feature unit; the intercept is the prediction when all features are zero.
- Least squares minimises squared residuals, which makes large errors count disproportionately.
- MSE uses squared target units, while RMSE and MAE use the target's original units.
- A low training error alone does not prove that a model generalises.
- Use validation data during development and keep the test set for final evaluation.

## Further Reading

- scikit-learn, [Nearest Neighbors user guide](https://scikit-learn.org/stable/modules/neighbors.html)
- scikit-learn, [Linear Models — Ordinary Least Squares](https://scikit-learn.org/stable/modules/linear_model.html)
- scikit-learn, [Regression metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics)
- scikit-learn, [Underfitting vs. Overfitting example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)
