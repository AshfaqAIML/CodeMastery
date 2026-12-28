---
lesson_id: MACHINE-LEARNING-CH03-L04
title: "Seeing Underfit and Overfit"
chapter_id: MACHINE-LEARNING-CH03
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 4
tags: "underfitting,overfitting,generalisation,model-complexity,validation"
---

# Seeing Underfit and Overfit

## Why this matters

Imagine learning to recognise handwritten digits. A rule that says “every picture containing a round shape is a zero” is too simple. It misses many real zeros and mistakes other digits for zeros. At the other extreme, a learner might memorise every practice image, including tiny marks and scanning noise. That learner may perform perfectly on the practice pages but fail when shown a new handwriting style.

Machine-learning models can fail in the same two ways. A model may be too simple to capture useful patterns, or too complicated and too closely fitted to the examples it has already seen.

These problems are called **underfitting** and **overfitting**. This lesson teaches you to recognise them using training and validation performance, plots and small Python experiments.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain underfitting, overfitting and generalisation in plain language.
- Recognise the difference between a model that is too simple and one that memorises training details.
- Compare training and validation errors as model complexity changes.
- Explain how k changes the flexibility of a k-nearest-neighbour model.
- Plot models with different levels of complexity using Python.
- Suggest sensible ways to respond to underfitting and overfitting without using the test set for repeated tuning.

## Prerequisites

Chapter 2 — Data: The Raw Material, and the first three lessons of this chapter. You should understand training and validation data, kNN, linear regression, residuals and mean squared error.

## What does it mean to generalise?

A model is useful when it performs well on new examples from the real task, not just on the rows it has already studied.

**Generalisation** means performing usefully on examples that were not used to fit the model.

Training data is like practice questions. Validation data is like a mock examination that helps you decide what to study next. The final test set is like the real examination that you do not keep using to change your preparation.

A model with a good training score but poor performance on new data has not learned a reliable general pattern.

## Underfitting: the model is too simple

**Underfitting** happens when a model is too simple, or has not been trained appropriately, to capture the important pattern in the data.

Imagine drawing one straight line through points that form a clear curve. The line cannot bend enough to follow the pattern. It makes sizeable mistakes even on the training data.

Common signs:

- Training error is high.
- Validation error is also high.
- The fitted model misses visible structure.
- Increasing model flexibility may improve both training and validation performance, at least initially.

Possible responses include:

- Use a more flexible model.
- Add useful features that describe the problem better.
- Reduce excessive constraints.
- Check whether the model has been trained properly.
- Check whether the input data contains enough information to learn the task.

More complexity is not always the answer. If the features are poor or the target is inconsistent, a more flexible model may simply learn the errors more closely.

## Overfitting: the model memorises details

**Overfitting** happens when a model fits the training examples too closely, including random noise or accidental details that do not repeat in new data.

Imagine drawing a very wiggly line that passes almost exactly through every training point. It may follow the noise rather than the underlying pattern. A new point may fall far from the wiggly line.

Common signs:

- Training error is very low.
- Validation error is much higher.
- The model changes sharply in response to small changes in the training examples.
- Adding more complexity improves training results but makes validation results worse.

Possible responses include:

- Reduce model complexity.
- Collect more representative training data.
- Remove or reconsider genuinely irrelevant features.
- Use regularisation or pruning where appropriate.
- Use validation data to compare choices.
- Check for leakage and duplicate or related records across the split.

Avoid the mistaken response of repeatedly checking the test set until you find a model with a better score. Use the validation set during development and leave the test data for the final evaluation.

## The balance between too simple and too complex

A useful model sits between underfitting and overfitting. It captures enough structure to make useful predictions without treating every training detail as a permanent rule.

![Three model fits: underfit, a reasonable fit, and overfit.](./04-underfit-good-fit-overfit.svg)

The illustration is conceptual. Real data may be messy and the best model may not be a smooth curve. The key is the pattern of performance on training and unseen development examples.

## Model complexity in nearest neighbours

Remember kNN from Lesson 1. It makes predictions using the k closest training examples.

- A very small k creates a highly local prediction. It can react strongly to one unusual training example.
- A larger k averages across more examples, producing a smoother prediction.
- If k becomes too large, local differences may be lost.

In this sense, a small k can behave like a highly flexible model, while a large k is often smoother. The best k depends on the dataset and should be selected using validation data.

## Model complexity in polynomial curves

A straight line is a simple model. A curve with more bends can capture more complex patterns. **Polynomial regression** is one way to create such curves while still using a linear regression fitting method.

A polynomial model can include terms such as:

\\[
\hat{y} = b_0 + b_1x + b_2x^2 + b_3x^3
\\]

The powers of x allow the fitted relationship to curve. A higher degree allows more flexibility, but it also gives the model more ways to follow noise.

You do not need to memorise polynomial formulas now. The important idea is that model complexity controls how closely a model can follow detailed patterns in the training data.

## Look at training and validation error

A simple diagnostic is to compare training error and validation error.

| Training error | Validation error | Possible interpretation |
|---|---|---|
| High | High | Underfitting, poor features or a difficult task |
| Low | Much higher | Possible overfitting or a data-distribution issue |
| Low | Low and similar | A promising model, subject to final testing |
| Unusually low | Unusually low | Check for leakage, duplicates or an easy evaluation setup |

This table is a guide, not an automatic diagnosis. A large validation error may also happen because validation data comes from a different time period or population. Always inspect how the data was collected and split.

## A complete Python experiment

This example creates a small noisy curve and compares three polynomial degrees. It uses a training set to fit each model and a validation set to compare performance.

Install the packages if required:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

Run the following program:

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler, PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

# Create a small synthetic dataset with a curved pattern and noise.
rng = np.random.default_rng(42)
X = np.linspace(0, 6, 60).reshape(-1, 1)
y = np.sin(1.2 * X).ravel() + rng.normal(0, 0.18, size=len(X))

# Keep validation examples separate from model fitting.
X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.30,
    random_state=42,
)

degrees = [1, 4, 18]
models = {}

for degree in degrees:
    model = make_pipeline(
        MinMaxScaler(feature_range=(-1, 1)),
        PolynomialFeatures(degree=degree, include_bias=False),
        LinearRegression(),
    )
    model.fit(X_train, y_train)

    train_prediction = model.predict(X_train)
    valid_prediction = model.predict(X_valid)

    train_mse = mean_squared_error(y_train, train_prediction)
    valid_mse = mean_squared_error(y_valid, valid_prediction)

    models[degree] = model

    print(
        f"Degree {degree:>2}: "
        f"train MSE = {train_mse:.3f}, "
        f"validation MSE = {valid_mse:.3f}"
    )

# Draw the fitted curves for comparison.
X_grid = np.linspace(0, 6, 300).reshape(-1, 1)

plt.figure(figsize=(10, 6))
plt.scatter(X_train, y_train, label="Training examples")
plt.scatter(X_valid, y_valid, label="Validation examples")

for degree, model in models.items():
    plt.plot(
        X_grid,
        model.predict(X_grid),
        label=f"Polynomial degree {degree}",
    )

plt.xlabel("Input value")
plt.ylabel("Target value")
plt.title("Comparing model complexity")
plt.legend()
plt.tight_layout()
plt.show()
~~~

What to look for:

- Degree 1 can be too simple to follow the curved pattern.
- Degree 4 may capture the main shape without following every noisy point.
- Degree 18 is much more flexible and may form sharp bends to fit details in the training examples.

The exact training and validation scores depend on the generated sample. Do not memorise an expected number. Read the gap between the two errors and inspect the curves.

The code uses a fixed random state so the split is repeatable. The test set is not used here because the validation set is sufficient for comparing these three teaching examples. In a complete project, you would preserve a separate final test set as explained in Chapter 2.

## Ways to respond to each problem

### When a model underfits

Ask:

- Is the relationship more complex than the model can represent?
- Are important features missing?
- Is the training process incomplete or incorrectly configured?
- Does the dataset actually contain enough useful information?

Possible changes include adding meaningful features, using a more flexible model, or improving the training process.

### When a model overfits

Ask:

- Is the model too flexible for the amount of data?
- Are there too many weak or irrelevant features?
- Are some examples repeated or related across the split?
- Is the validation set representative of the future task?
- Has any information leaked across the training boundary?

Possible changes include choosing a simpler model, gathering more representative examples, reducing irrelevant features, regularising the model, or using a proper split strategy.

Do not apply all changes at once. Change one thing, compare using validation data, and record what happened. That makes the result easier to understand.

## Practical exercise

A learner compares three models on the same problem:

| Model | Training MSE | Validation MSE |
|---|---:|---:|
| A | 25 | 28 |
| B | 4 | 5 |
| C | 0.5 | 18 |

Answer the following:

1. Which model appears to underfit?
2. Which model shows the clearest sign of overfitting?
3. Which model looks most promising based on these two errors?
4. Why is Model C's very low training MSE not enough to call it the best?
5. Name one change you might test for Model A.
6. Name one change you might test for Model C.
7. Why should the final test score not be used repeatedly to make these changes?

### Answer guidance

1. Model A: both training and validation error are high.
2. Model C: the training error is extremely low, but the validation error is much higher.
3. Model B: both values are comparatively low and close to one another.
4. The model may have memorised training details that do not repeat in new examples.
5. Try a more flexible model or add relevant features, then compare with validation data.
6. Try reducing complexity, regularising or reviewing the feature set and split.
7. Repeated decisions based on test scores make the test set part of development and weaken the independence of the final result.

## Common mistakes

- **Assuming the lowest training error is best.** It may belong to an overfitted model.
- **Calling every high validation error overfitting.** The model may be underfitting or the validation data may differ from training data.
- **Increasing complexity without checking validation performance.** More flexible models can learn noise.
- **Making several changes at once.** It becomes difficult to tell which change helped.
- **Ignoring data leakage.** A suspiciously good score may come from invalid information rather than a good model.
- **Repeatedly tuning on the test set.** Save it for final evaluation after development choices are complete.
- **Treating the conceptual drawing as a universal shape.** Underfitting and overfitting depend on the data and task.

## Summary

Underfitting occurs when a model is too simple or otherwise unable to capture the important pattern. Overfitting occurs when a model fits training examples too closely, including noise and accidental details. Generalisation is the ability to work well on examples that were not used for fitting.

Compare training and validation performance as model complexity changes. A promising model has useful performance on both sets, not merely a very small training error. Use validation data to make development decisions, inspect the data for leakage and preserve the test set for final evaluation.

## Key terminology

- **Generalisation:** Performing usefully on new examples that were not used for fitting.
- **Underfitting:** A model is too simple or insufficiently trained to capture important patterns.
- **Overfitting:** A model fits training details and noise that do not generalise to new examples.
- **Model complexity:** How flexible a model is in the patterns it can represent.
- **Training error:** Error measured on the examples used for fitting.
- **Validation error:** Error measured on a separate development set.
- **Polynomial regression:** A regression approach that adds powers of input features to represent curved relationships.
- **Regularisation:** A method that discourages overly complex fitted models.
- **Bias-variance trade-off:** The balance between a model being too simple and being too sensitive to the training sample.
- **Noise:** Random variation or measurement differences that are not the stable pattern we want to learn.

## Knowledge assessment

1. Define underfitting and overfitting in your own words.
2. What does generalisation mean?
3. Why can a very flexible model have a low training error and a high validation error?
4. What pattern in training and validation MSE may suggest underfitting?
5. What is one way to make a model less complex?
6. Why can a larger k make a kNN prediction smoother?
7. Why is validation data used during model development?
8. Why must the final test set be kept separate from repeated tuning?

## Further reading

- scikit-learn, [Underfitting vs. Overfitting example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html)
- scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html)
- scikit-learn, [Polynomial regression: extending linear models](https://scikit-learn.org/stable/auto_examples/linear_model/plot_polynomial_interpolation.html)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)
