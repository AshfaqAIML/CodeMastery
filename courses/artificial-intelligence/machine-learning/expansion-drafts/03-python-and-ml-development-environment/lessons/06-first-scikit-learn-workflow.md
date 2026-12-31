---
lesson_id: MACHINE-LEARNING-ENV-CH03-L06
title: "Your First scikit-learn Workflow"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 50
order: 6
tags: "scikit-learn,estimator,fit,predict,train-test-split,baseline"
---

# Your First scikit-learn Workflow

## Why this matters

A machine-learning library gives you ready-to-use implementations of algorithms. That saves time, but it can also make the process seem like a single mysterious command.

scikit-learn uses a consistent pattern for many models: create an estimator, fit it to training data, and use it to predict new examples. You should understand what each stage receives and returns before studying individual algorithms in depth.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the estimator pattern used by scikit-learn.
- Distinguish the feature matrix X from the target y.
- Split examples into training and test partitions.
- Fit an estimator using training data.
- Generate predictions for examples held aside from fitting.
- Compare a model with a simple baseline.
- Calculate and interpret mean absolute error and root mean squared error.
- Explain why the test set should not be repeatedly used to choose a model.

## Prerequisites

Lessons 1–5 of this chapter and Chapter 2 — Mathematics for Machine Learning.

## What is an estimator?

In scikit-learn, an **estimator** is an object that learns from data through a method called `fit`. A supervised estimator normally receives:

- X: a feature matrix with one row per example and one column per feature.
- y: the target values corresponding to the rows in X.

After fitting, a model that supports prediction can use `predict` to estimate outputs for new examples.

![The scikit-learn estimator pattern uses fit on training data and predict on new data.](./06-sklearn-fit-predict-flow.svg)

The common pattern is:

~~~python
model.fit(X_train, y_train)
predictions = model.predict(X_test)
~~~

The exact algorithm differs from model to model. This interface allows you to practise a workflow before studying how each algorithm works internally.

## Use a built-in dataset

scikit-learn provides small built-in datasets for learning and examples. The diabetes dataset is a numerical regression dataset included with the library. We will use it to practise the software workflow, not to make medical decisions.

Load the dataset:

~~~python
from sklearn.datasets import load_diabetes

dataset = load_diabetes()
X = dataset.data
y = dataset.target

print("Feature matrix:", X.shape)
print("Target:", y.shape)
print("Features:", dataset.feature_names)
~~~

The feature matrix contains one row per person and several numerical measurements. The target is a numerical measure used in the dataset. This is an educational demonstration; the dataset must not be used to provide clinical advice.

## Split before fitting

A model should be tested on examples it did not use to learn its parameters. The `train_test_split` utility creates training and test partitions.

~~~python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
)

print("Training rows:", X_train.shape[0])
print("Test rows:", X_test.shape[0])
~~~

The integer `random_state` controls the random split so the same split can be recreated in compatible conditions. It does not freeze every source of randomness in an entire project.

![The test partition is held aside while the estimator learns from the training partition.](./06-train-test-separation.svg)

## Fit a simple baseline and a model

A **baseline** is a simple reference prediction. If a more complicated model cannot improve on a reasonable baseline, its extra complexity may not be worthwhile.

For regression, a mean baseline predicts the average training target for every test example. We can compare it with a linear regression estimator.

~~~python
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression

baseline = DummyRegressor(strategy="mean")
baseline.fit(X_train, y_train)
baseline_predictions = baseline.predict(X_test)

model = LinearRegression()
model.fit(X_train, y_train)
model_predictions = model.predict(X_test)
~~~

At this stage, treat `LinearRegression` as an example of the estimator interface. The regression chapter will explain its mathematics and assumptions properly.

## Evaluate predictions

For regression, common error measures include:

- **Mean absolute error (MAE):** the average absolute distance between predictions and actual values.
- **Root mean squared error (RMSE):** the square root of the average squared prediction error. Large errors have greater influence because they are squared first.

~~~python
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error

def report_errors(name, actual, predicted):
    mae = mean_absolute_error(actual, predicted)
    rmse = np.sqrt(mean_squared_error(actual, predicted))
    print(f"{name}: MAE={mae:.2f}, RMSE={rmse:.2f}")

report_errors("Mean baseline", y_test, baseline_predictions)
report_errors("Linear regression", y_test, model_predictions)
~~~

Lower values indicate smaller errors on this test partition. Do not copy a score from another person's run and assume it will match yours. It depends on the dataset version, split, library versions and code.

![A baseline and a candidate model are compared using the same held-out test examples and error measures.](./06-baseline-model-comparison.svg)

## The test set is not a tuning tool

A common mistake is repeatedly changing the model after looking at test results. Doing this allows information from the test set to influence development decisions. The test score then becomes less independent.

Use training data to fit model parameters. Use validation data or cross-validation to compare choices during development. Keep the final test data for a final check after choices are complete.

The upcoming model evaluation and data preparation chapters will teach this process in depth. This first workflow introduces the software sequence only.

## Put it together

The following is a complete script:

~~~python
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import train_test_split


def main():
    dataset = load_diabetes()
    X = dataset.data
    y = dataset.target

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
    )

    candidates = {
        "Mean baseline": DummyRegressor(strategy="mean"),
        "Linear regression": LinearRegression(),
    }

    for name, estimator in candidates.items():
        estimator.fit(X_train, y_train)
        predictions = estimator.predict(X_test)

        mae = mean_absolute_error(y_test, predictions)
        rmse = np.sqrt(mean_squared_error(y_test, predictions))

        print(
            f"{name}: "
            f"MAE={mae:.2f}, RMSE={rmse:.2f}"
        )


if __name__ == "__main__":
    main()
~~~

Save it as `first_workflow.py` and run:

~~~bash
python first_workflow.py
~~~

This script does not include every professional safeguard. It is a first introduction. Later chapters will add preprocessing, cross-validation, model comparison, stronger validation choices and detailed error analysis.

## Practical exercise

Use the built-in diabetes dataset and complete the following:

1. Print the feature matrix and target shapes.
2. Create a train/test split using a fixed `random_state`.
3. Fit a mean DummyRegressor baseline.
4. Fit a LinearRegression estimator.
5. Generate predictions for the same test rows.
6. Calculate MAE and RMSE for both.
7. Write a short note stating whether the candidate model improved on the baseline for your run.
8. Explain why the test score should not be used repeatedly to tune the model.

### Answer guidance

Both estimators must use the same training partition and be evaluated on the same test partition. A valid comparison reports the metrics calculated by the learner's own run. A candidate model is not automatically better because it is more advanced; compare the observed errors with the baseline.

## Common mistakes

- Passing y into X or accidentally including the target as a feature.
- Giving a one-dimensional feature column when the estimator expects a two-dimensional matrix.
- Fitting on all the data before making the test split.
- Comparing models evaluated on different test rows.
- Calling a model better based on training error alone.
- Tuning repeatedly against the final test set.
- Treating an educational health dataset as suitable for clinical prediction.

## Summary

scikit-learn estimators commonly learn with `fit(X, y)` and predict with `predict(X)`. Keep features X separate from target y, split the data before fitting, compare candidates with a baseline and evaluate predictions on the held-out partition. The test set is for final evaluation, not repeated model selection.

## Key terminology

- **scikit-learn:** A Python library providing machine-learning algorithms and supporting tools.
- **Estimator:** An object that learns from data through a method such as `fit`.
- **fit:** The method used to learn model parameters from training data.
- **predict:** The method used to produce estimated outputs for examples.
- **Training set:** Examples used to fit a model.
- **Test set:** Held-out examples used for final evaluation.
- **Baseline:** A simple reference method against which a candidate model is compared.
- **MAE:** Mean absolute prediction error.
- **RMSE:** Square root of the mean squared prediction error.

## Knowledge check

1. What is the usual shape of X?
2. What does `fit` do?
3. What does `predict` return?
4. Why is a baseline useful?
5. What does a lower MAE indicate?
6. Why should test data not be repeatedly used to choose model settings?

**Answers:** 1. `(number of examples, number of features)`. 2. Learns parameters from training data. 3. Predictions for supplied examples. 4. It provides a simple reference score. 5. A smaller average absolute prediction error. 6. Repeated choices based on test results make the test set part of development and weaken its independence.

## Further reading

- [scikit-learn: Getting started](https://scikit-learn.org/stable/getting_started.html)
- [scikit-learn: train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)
- [scikit-learn: DummyRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html)
- [scikit-learn: LinearRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html)
