---
lesson_id: MACHINE-LEARNING-CH03-L03
title: "Squared Error and What Minimising It Means"
chapter_id: MACHINE-LEARNING-CH03
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 35
order: 3
tags: "residuals,squared-error,mse,rmse,mae,loss"
---

# Squared Error and What Minimising It Means

## Why this matters

Suppose two people estimate the delivery time for three parcels. One estimate is usually close, but it misses one parcel by a very large amount. The other person's estimates are a little off for every parcel, but never wildly wrong. Which set of predictions is better?

You cannot answer that question just by looking at the word “close”. You need a consistent way to measure prediction errors.

A **loss function** is a rule that assigns a numerical penalty to a model's mistakes. This lesson explains squared error, why linear regression uses it in ordinary least squares, and why one large miss can matter much more than several small misses.

## Learning objectives

By the end of this lesson, you should be able to:

- Calculate a residual and its squared error for one prediction.
- Calculate the sum and mean of squared errors for a small dataset.
- Explain why squaring makes large mistakes count disproportionately.
- Interpret MSE, RMSE and MAE, including their units.
- Calculate regression metrics using scikit-learn.
- Explain why the metric used for fitting and the metric used for reporting do not have to be the same.

## Prerequisites

Lesson 2 — Linear Regression, Properly. You should understand predicted values, actual values, residuals, and the idea that least squares chooses a line by minimising squared residuals.

## Actual values and predictions

A model produces a **prediction** for each example. We compare that prediction with the known actual value.

For one example:

\[
\text{Residual} = \text{Actual value} - \text{Predicted value}
\]

A residual tells us the direction and size of the miss:

- A positive residual means the actual value was higher than the prediction.
- A negative residual means the prediction was higher than the actual value.
- A residual of zero means the prediction matched the actual value.

The sign matters when studying the direction of errors. But if we simply add positive and negative residuals, they can cancel. That is not a useful measure of total error.

## Why square the residual?

**Squared error** is the residual multiplied by itself:

\[
\text{Squared error} = (\text{Actual} - \text{Predicted})^2
\]

Squaring has two important effects:

1. A negative residual becomes positive.
2. A large residual receives a much larger penalty than a small one.

For example:

| Size of residual | Squared error |
|---:|---:|
| 1 | 1 |
| 2 | 4 |
| 5 | 25 |
| 10 | 100 |

A miss of 10 has 100 times the squared error of a miss of 1. This is why squared-error methods pay strong attention to large misses.

![Residuals are measured as vertical differences between actual points and the fitted line; squaring makes larger misses count more.](./03-residuals-and-squared-error.svg)

## A complete worked example

Suppose a delivery-time model makes predictions for three orders:

| Order | Actual time (minutes) | Predicted time (minutes) |
|---|---:|---:|
| A | 3 | 2 |
| B | 4 | 4 |
| C | 5 | 8 |

Calculate each residual:

- Order A: 3 − 2 = 1
- Order B: 4 − 4 = 0
- Order C: 5 − 8 = −3

Now square them:

| Order | Residual | Squared error |
|---|---:|---:|
| A | 1 | 1 |
| B | 0 | 0 |
| C | -3 | 9 |
| **Total** | | **10** |

The total is called the **sum of squared errors (SSE)**:

\[
SSE = 1^2 + 0^2 + (-3)^2 = 10
\]

The **mean squared error (MSE)** is the average squared error:

\[
MSE = \frac{SSE}{n} = \frac{10}{3} \approx 3.33
\]

Here, n is the number of examples, which is 3.

The **root mean squared error (RMSE)** is the square root of MSE:

\[
RMSE = \sqrt{MSE} = \sqrt{3.33} \approx 1.83
\]

The **mean absolute error (MAE)** averages the absolute size of the residuals:

\[
MAE = \frac{|1| + |0| + |-3|}{3}
= \frac{4}{3}
\approx 1.33
\]

All three metrics describe the same set of predictions, but they answer slightly different questions.

## MSE, RMSE and MAE compared

| Metric | Calculation | Units | How it behaves |
|---|---|---|---|
| SSE | Add squared residuals | Target units squared | Grows with the number of examples |
| MSE | Average squared residuals | Target units squared | Strongly penalises large errors |
| RMSE | Square root of MSE | Same units as target | Strongly penalises large errors but is easier to compare with the target |
| MAE | Average absolute residuals | Same units as target | Each error contributes in proportion to its absolute size |

MSE is useful for fitting and comparing methods that use squared loss. RMSE is easier to communicate when the target has familiar units. MAE answers an easy-to-explain question: on average, how large was the absolute miss?

For the delivery example, an RMSE of about 1.83 minutes means the square-rooted average squared error is 1.83 minutes. It does not mean every prediction misses by 1.83 minutes.

## Why a large error can dominate

Compare two models on one example:

- Model A misses by 1 unit.
- Model B misses by 10 units.

Their absolute errors are 1 and 10. Their squared errors are 1 and 100.

Now imagine a dataset with many small errors and one very large error. The large error may dominate MSE and pull a least-squares fit toward that observation.

This is not necessarily a defect. In some tasks, very large mistakes are especially costly. Predicting a hospital's electricity demand or a bridge's load may require serious attention to large misses.

But squared error can be a poor summary if a few unusual records are measurement mistakes, or if the business cares more about the typical absolute miss. Inspect the data and understand the cost of each kind of error before choosing a metric.

An **outlier** is an observation that is unusually far from many others. It may be a genuine rare case, a recording error, or a case from a different process. Do not automatically remove it. Investigate its source and meaning.

## Least squares and the line from the previous lesson

In simple linear regression, ordinary least squares chooses the slope and intercept to minimise the sum of squared residuals:

\[
\min_{b_0,b_1}\sum_{i=1}^{n}
\left(y_i - (b_0 + b_1x_i)\right)^2
\]

The expression says: choose the line's parameters so that the squared gaps between actual points and predicted points add up to as little as possible.

MSE is SSE divided by the fixed number of training examples. Since dividing by a fixed positive number does not change which line has the smallest value, minimising SSE and minimising MSE produce the same least-squares coefficients for the same dataset.

Other algorithms can use other loss functions. There is no rule that every machine-learning model must minimise squared error.

## Calculate the metrics with scikit-learn

scikit-learn offers functions for common regression metrics. Install the packages if needed:

~~~bash
python -m pip install numpy scikit-learn
~~~

This code calculates the metrics from the delivery example:

~~~python
import numpy as np
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
)

actual = np.array([3, 4, 5], dtype=float)
predicted = np.array([2, 4, 8], dtype=float)

residuals = actual - predicted
squared_errors = residuals ** 2

sse = squared_errors.sum()
mse = mean_squared_error(actual, predicted)
rmse = np.sqrt(mse)
mae = mean_absolute_error(actual, predicted)

print("Residuals:", residuals)
print("Squared errors:", squared_errors)
print("SSE:", sse)
print("MSE:", mse)
print("RMSE:", rmse)
print("MAE:", mae)
~~~

Expected values (rounded):

- Residuals: [1, 0, -3]
- Squared errors: [1, 0, 9]
- SSE: 10
- MSE: 3.333...
- RMSE: 1.826...
- MAE: 1.333...

The metrics functions accept the actual target values first and the predicted values second. Keep that order consistent.

## Compare two sets of predictions

Use the same actual values and compare two different predictions:

~~~python
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error

actual = np.array([10, 12, 14, 16], dtype=float)

prediction_a = np.array([11, 11, 15, 15], dtype=float)
prediction_b = np.array([10, 13, 13, 20], dtype=float)

for name, predicted in [
    ("Model A", prediction_a),
    ("Model B", prediction_b),
]:
    mse = mean_squared_error(actual, predicted)
    rmse = np.sqrt(mse)
    mae = mean_absolute_error(actual, predicted)

    print(
        f"{name}: "
        f"MAE={mae:.2f}, MSE={mse:.2f}, RMSE={rmse:.2f}"
    )
~~~

Do not automatically declare the model with the smallest MSE best for every purpose. Ask what the task needs. A hospital might care about avoiding very large underestimates. A delivery service may prefer a typical absolute error that is easy to explain to customers. The metric should reflect the real cost of mistakes.

## Training loss and evaluation error are different questions

A model is fitted by minimising a chosen training loss. That tells us how well it fits the examples used to learn.

After training, we also need to measure how it performs on examples it did not use. Chapter 2 introduced training, validation and test data:

- Training error describes performance on the examples used for fitting.
- Validation error helps compare choices during development.
- Test error is used for a final evaluation after development decisions are complete.

A very small training error does not guarantee a small validation or test error. The model may have fitted noise or special details of the training records. Chapter 3's final lesson explores this issue as underfitting and overfitting.

Do not repeatedly adjust a model based on test error. That turns the test data into part of development and weakens the final evaluation.

## Practical exercise

A model predicts the daily number of customer visits for four days:

| Day | Actual visits | Predicted visits |
|---|---:|---:|
| Monday | 20 | 18 |
| Tuesday | 25 | 27 |
| Wednesday | 30 | 30 |
| Thursday | 35 | 40 |

Complete the tasks:

1. Calculate the residual for each day using actual minus predicted.
2. Calculate the squared error for each day.
3. Calculate SSE and MSE.
4. Calculate MAE.
5. Calculate RMSE (you may use a calculator for the square root).
6. Explain why Thursday contributes much more squared error than Monday.
7. State one reason an organisation might choose to report MAE as well as RMSE.

### Answer guidance

Residuals are 2, -2, 0 and -5. Squared errors are 4, 4, 0 and 25. Therefore:

\[
SSE = 4 + 4 + 0 + 25 = 33
\]

\[
MSE = \frac{33}{4} = 8.25
\]

\[
MAE = \frac{2+2+0+5}{4} = 2.25
\]

\[
RMSE = \sqrt{8.25} \approx 2.87
\]

Thursday's absolute error is 5, compared with Monday's 2. Squaring makes the difference even larger: 25 compared with 4. An organisation might report MAE because the typical absolute miss is easy to explain in the original target units, while RMSE highlights large misses more strongly.

## Common mistakes

- **Adding residuals without considering signs.** Positive and negative errors can cancel.
- **Forgetting to square negative residuals correctly.** The square is positive.
- **Calling MSE an error in the original units.** MSE uses squared target units; RMSE and MAE use the original units.
- **Assuming RMSE is the typical error of every example.** It is an aggregate metric.
- **Removing an outlier without checking it.** A rare observation may be important and legitimate.
- **Choosing a metric only because it is familiar.** Select one that matches the cost of mistakes.
- **Using training loss as the final result.** Final performance must be checked on data held out from fitting and development.

## Summary

A residual is the difference between an actual value and a prediction. Squared error removes the sign and gives a much larger penalty to large misses. SSE adds squared errors, MSE averages them, and RMSE returns the result to the target's original units. MAE averages absolute errors and is less dominated by one large miss than squared error.

Ordinary least squares fits a linear regression model by minimising squared residuals. That training objective is not the same as proving the model will perform well on new examples. Use validation and test data honestly, investigate unusual records, and report metrics that reflect the real task.

## Key terminology

- **Residual:** Actual value minus predicted value for one example.
- **Squared error:** The residual multiplied by itself.
- **Loss function:** A rule that assigns a penalty to model errors.
- **Sum of squared errors (SSE):** The sum of the squared residuals.
- **Mean squared error (MSE):** The average of squared residuals.
- **Root mean squared error (RMSE):** The square root of MSE, expressed in the target's units.
- **Mean absolute error (MAE):** The average absolute size of residuals.
- **Least squares:** A fitting method that minimises the sum of squared residuals.
- **Outlier:** An observation unusually far from many others.
- **Training error:** Error measured on the data used to fit the model.
- **Validation error:** Error measured on a development set used to compare choices.
- **Test error:** Error measured on the final held-out set after development.

## Knowledge assessment

1. What is a residual, and how is its sign interpreted?
2. Why is it useful to square residuals before adding them?
3. Calculate SSE for residuals 2, -1 and 3.
4. What is the difference between SSE and MSE?
5. Which two metrics are expressed in the original units of the target?
6. Why does a residual of 10 contribute more squared error than a residual of 1?
7. Why can an outlier affect a least-squares line strongly?
8. Why should you report validation or test performance rather than only training loss?

## Further reading

- scikit-learn, [Model evaluation: regression metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics)
- scikit-learn, [mean_squared_error API](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_squared_error.html)
- scikit-learn, [mean_absolute_error API](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html)
- scikit-learn, [Linear Models — Ordinary Least Squares](https://scikit-learn.org/stable/modules/linear_model.html)
