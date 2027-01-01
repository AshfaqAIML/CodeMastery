---
lesson_id: MACHINE-LEARNING-EXP11-L01
title: "Generalisation: Beyond the Training Score"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 1
tags: "generalisation,generalisation-gap,training-error,validation-error"
---

# Generalisation: Beyond the Training Score

## Why this matters

Imagine practising a set of questions until you can answer every one from memory. A perfect score on those exact questions does not prove that you understand the subject. You need to try questions you have not seen before.

A machine-learning model faces the same challenge. It can learn the training examples very closely, but the real purpose is to make useful predictions for future examples. **Generalisation** is the ability to do that.

Earlier, you learned to recognise underfitting and overfitting. This lesson makes the central question more precise: what evidence do training and validation scores provide, and what do they not prove?

![Training examples flow into model fitting, while separate unseen examples are used to estimate generalisation.](./01-training-versus-unseen-data.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Define generalisation using the idea of unseen examples.
- Distinguish training performance from validation performance.
- Calculate and interpret a generalisation gap using one consistent metric.
- Explain why a validation score is an estimate rather than a guarantee.
- Identify assumptions that make a train/validation comparison misleading.
- Protect a final test partition from repeated model decisions.

## Prerequisites

You should understand features, targets, training and validation partitions, and at least one model metric such as mean absolute error (MAE). Revisit Chapter 3, Lesson 4 for the first discussion of underfitting and overfitting.

## The model is learning from a sample

A dataset is a collection of examples. The model receives a training sample and adjusts its internal parameters to reduce a chosen loss. The resulting fitted model is not automatically a perfect description of the process that produced every past and future example.

Think of the task as a repeated process:

1. A real-world process produces an example.
2. The example is recorded as features and, when available, a target.
3. A training sample is selected.
4. The model learns from that sample.
5. The fitted model is asked to predict an example it did not use during fitting.

The fifth step is the real test of generalisation. A model that only performs well on step four has memorised some details of its training sample rather than learned a sufficiently useful pattern.

## Training performance and validation performance

**Training performance** measures the model on examples that were used to fit it. It tells you how closely the fitted model matches the sample it learned from.

**Validation performance** measures the fitted model on a separate set of examples that were not used to fit that particular model. During development, validation results help compare models, investigate capacity and choose settings.

The two scores answer different questions:

| Evidence | What it tells you | What it does not prove |
|---|---|---|
| Training score | How well the fitted model matches its training examples | That the model will perform equally well on future examples |
| Validation score | How well the fitted model performed on a separate development sample | The exact score the model will achieve forever or in every population |
| Final test score | How the selected workflow performed on a held-back sample | That future data will never change or that the test set represents every use case |

A useful validation estimate depends on the validation examples representing the intended prediction setting. If future observations are from a different time period, household, patient, device or location, a random row split may not represent the intended use. Chapter 2 introduced grouped and chronological splits; choose the split strategy to match how predictions will actually be made.

## The generalisation gap

The **generalisation gap** is the difference between training performance and a separate estimate of performance on unseen examples. Use the same metric and the same direction when calculating it.

For a metric where lower is better, such as MAE:

`generalisation gap = validation MAE - training MAE`

Suppose a regressor has:

- Training MAE: 2.1
- Validation MAE: 5.8

The gap is 3.7 MAE units. The model makes much smaller errors on examples it learned from than on the validation examples. This is evidence of a possible overfitting problem, but it is not a diagnosis by itself.

For a metric where higher is better, such as accuracy, one common definition is:

`generalisation gap = training accuracy - validation accuracy`

State the convention every time. A positive gap then means training accuracy is higher. Never subtract scores with opposite directions or compare different metrics as though they were interchangeable.

![A large training-to-validation gap indicates that training performance is not carrying over to separate examples.](./01-generalisation-gap.svg)

A small gap is not automatically good. Imagine that both training and validation MAE are very high. The model has not learned the relationship well on either sample. Conversely, a larger gap may coexist with good validation performance if the task is difficult and the model still performs well enough for its intended use. Interpret the gap together with the absolute scores, baseline and practical requirements.

## Work through a simple comparison

The following experiment creates a synthetic regression problem and compares a simple baseline with a decision tree. It reserves a final test partition before creating the training and validation samples. The test partition is not used in the comparison.

Install the required packages:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.datasets import make_friedman1
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeRegressor

X, y = make_friedman1(
    n_samples=900,
    n_features=8,
    noise=2.0,
    random_state=42,
)

# Hold back the final test partition first.
X_dev, X_test, y_dev, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
)

# Use only development data for this diagnostic comparison.
X_train, X_valid, y_train, y_valid = train_test_split(
    X_dev,
    y_dev,
    test_size=0.25,
    random_state=7,
)

models = {
    "median baseline": DummyRegressor(strategy="median"),
    "tree depth 4": DecisionTreeRegressor(
        max_depth=4,
        random_state=42,
    ),
    "unrestricted tree": DecisionTreeRegressor(
        max_depth=None,
        random_state=42,
    ),
}

for name, model in models.items():
    model.fit(X_train, y_train)

    train_mae = mean_absolute_error(
        y_train,
        model.predict(X_train),
    )
    valid_mae = mean_absolute_error(
        y_valid,
        model.predict(X_valid),
    )

    gap = valid_mae - train_mae

    print(
        f"{name:20s} "
        f"train MAE={train_mae:6.3f} "
        f"validation MAE={valid_mae:6.3f} "
        f"gap={gap:6.3f}"
    )

# X_test and y_test remain untouched during model diagnosis.
~~~

Do not assume that the unrestricted tree must always have the worst validation result for every random seed or dataset. The experiment is useful because it lets you observe the pattern: flexible trees can reduce training error dramatically, while validation error may stop improving or become worse.

## Why a validation score is not a promise

A validation score is based on a finite sample. If the validation set contains a different mix of examples from the future population, the score may be optimistic or pessimistic. If the validation set is very small, a few difficult or unusually easy cases can strongly influence the result.

There are also workflow risks:

- **Leakage:** information from validation or future data influences fitting or feature construction.
- **Repeated peeking:** the same validation set is used for so many decisions that the process adapts to its accidental details.
- **Wrong split:** random splitting is used when the real task requires chronological or grouped evaluation.
- **Changing population:** future conditions differ from the development data. Chapter 10 examines distribution shift.
- **Unclear prediction time:** a feature is available in the training table but would not exist when a real prediction is made.

A reliable estimate requires an appropriate data split and a documented workflow. Chapter 10 goes further into performance-estimation protocols, uncertainty and external validation.

## Exercise

A model has training MAE of 3.4 and validation MAE of 3.6. A second model has training MAE of 0.8 and validation MAE of 5.2.

1. Calculate the generalisation gap for each model.
2. Which model has lower validation error?
3. Which model shows stronger evidence that its training fit does not carry over?
4. What additional information would you inspect before choosing a model?

### Answer guidance

The first gap is 0.2; the second is 4.4. The first model has lower validation MAE and a much smaller gap. The second shows a larger difference between training and validation performance. Before choosing, compare both with a baseline, inspect whether the split matches the prediction setting, check data quality and leakage, and consider practical costs.

## Common mistakes

- **Calling training accuracy a measure of generalisation.** It only describes the training sample.
- **Treating a small gap as proof of a good model.** Both scores can be poor.
- **Treating a validation score as guaranteed future performance.** It is a sample-based estimate.
- **Using the final test set to keep adjusting the model.** This turns the test set into another validation set.
- **Choosing a random split by habit.** The split must reflect the real prediction setting.

## Summary

Generalisation is performance on examples that were not used to fit the model. The generalisation gap compares training and validation performance using one clearly stated metric. A large gap can signal that the model has fitted sample-specific details, but the gap must be interpreted with the absolute scores, a baseline and the data-splitting assumptions. Validation is useful for development; a final test set must remain separate from repeated decisions.

## Key terminology

- **Generalisation:** useful prediction on examples not used to fit the model.
- **Training performance:** metric measured on the fitting sample.
- **Validation performance:** metric measured on a separate development sample.
- **Generalisation gap:** a stated difference between training and validation performance.
- **Leakage:** information crosses a boundary where it should not influence model fitting or evaluation.
- **Prediction setting:** the real conditions, timing and population in which predictions will be made.

## Knowledge check

1. Why can a model with a perfect training score still fail on new examples?
2. What does a large positive validation-minus-training MAE gap suggest?
3. Why is a small gap not enough to select a model?
4. When might a random train/validation split be unsuitable?
5. Why should the final test partition not guide repeated model changes?

### Answers

1. It may have learned details specific to its training examples rather than patterns that repeat.
2. Validation error is much higher than training error, which may indicate overfitting or a mismatch between the samples.
3. Both scores may be poor, the baseline may be better, or the split may not match the real prediction setting.
4. When examples are grouped, ordered in time or otherwise dependent in a way that random splitting would break.
5. Repeated decisions adapt the workflow to the test set, so it no longer provides an independent final check.

## Further reading

- scikit-learn, Cross-validation: https://scikit-learn.org/stable/modules/cross_validation.html
- ISLR, *An Introduction to Statistical Learning*: https://www.statlearning.com/
- Chapter 10 — Model Evaluation and Validation, especially evaluation protocols and external validation.
