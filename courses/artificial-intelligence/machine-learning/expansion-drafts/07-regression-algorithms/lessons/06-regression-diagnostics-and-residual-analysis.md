---
lesson_id: MACHINE-LEARNING-EXP07-L06
title: "Regression Diagnostics and Residual Analysis"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 6
tags: "residual-analysis,regression-diagnostics,heteroscedasticity,model-errors"
---

# Regression Diagnostics and Residual Analysis

## Why this matters

Two regression models can have the same average error and still fail in very different ways. One may consistently underestimate large deliveries. Another may perform well in cities but poorly in rural regions. A single metric cannot show every pattern.

Residual analysis helps you inspect the shape and distribution of prediction errors. It does not automatically identify the cause of a problem, but it points to questions that should be investigated.

## Learning objectives

By the end of this lesson, you should be able to:

- Calculate and interpret residuals for regression predictions.
- Read a residual-versus-predicted plot.
- Recognise curvature, changing error spread and group patterns.
- Use residual plots to generate follow-up hypotheses.
- Compare residual behaviour across meaningful groups or time periods.
- Explain why diagnostic patterns do not automatically prove a cause.

## What is a residual?

A **residual** is the difference between an actual target and the model's prediction:

`residual = actual - predicted`

A positive residual means the actual value was larger than the prediction. The model underestimated that example. A negative residual means the prediction was too high.

The Chapter 3 squared-error lesson explains residual arithmetic and how MAE, MSE and RMSE summarise errors. This lesson extends that understanding from one number to a collection of diagnostic plots.

## Residuals versus fitted values

A common diagnostic is a scatter plot with:

- Predicted values on the horizontal axis.
- Residuals on the vertical axis.
- A horizontal reference line at zero.

If the model captures the main pattern reasonably well, residuals may appear as a fairly unstructured cloud around zero. A visible pattern can indicate that something remains unexplained.

![Residuals randomly scattered around zero are a useful reference pattern for a regression diagnostic.](./06-residuals-versus-fitted.svg)

## Common patterns to investigate

### Curved pattern

If residuals form a curve, the model may be missing a nonlinear relationship. A polynomial feature, transformation, interaction or different model family could be investigated.

### Fan-shaped spread

If the residuals spread out as predictions increase, the error variance may not be constant across the prediction range. This is often described as **heteroscedasticity**.

The pattern may also occur because the scale of the target naturally increases with its magnitude. Consider whether a transformation, a different loss or an alternative evaluation slice is appropriate.

### Group structure

If one colour or group consistently sits above or below zero, the model may systematically underpredict or overpredict for that group. Investigate sample size, measurement processes, feature definitions and representativeness. Do not assume that group membership itself causes the difference.

### Time structure

If residuals drift over dates or show repeated seasonal patterns, the model may be missing temporal information or the process may have changed. Randomly shuffling time-dependent rows may hide this kind of failure.

![Curved, fan-shaped, grouped and time-ordered residual patterns suggest different follow-up checks.](./06-residual-patterns.svg)

## Build a diagnostic plot

This example uses a deliberately simple linear model on a non-linear synthetic relationship. Residuals are calculated on a held-out validation partition, not on the data used to fit the model.

Install the libraries if required:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(21)

X = np.linspace(0, 12, 300).reshape(-1, 1)
y = 4 + 1.8 * X.ravel() + 0.32 * (X.ravel() ** 2)
y += rng.normal(0, 4.0, size=len(y))

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42
)

model = LinearRegression()
model.fit(X_train, y_train)

predictions = model.predict(X_valid)
residuals = y_valid - predictions

print("Validation MAE:", round(
    mean_absolute_error(y_valid, predictions), 3
))

fig, axes = plt.subplots(1, 2, figsize=(11, 4))

axes[0].scatter(predictions, residuals, alpha=0.65)
axes[0].axhline(0, linestyle="--")
axes[0].set_xlabel("Predicted target")
axes[0].set_ylabel("Residual (actual - predicted)")
axes[0].set_title("Residuals versus predictions")

axes[1].scatter(X_valid[:, 0], residuals, alpha=0.65)
axes[1].axhline(0, linestyle="--")
axes[1].set_xlabel("Input feature")
axes[1].set_ylabel("Residual")
axes[1].set_title("Residuals versus input feature")

plt.tight_layout()
plt.show()
~~~

Because the generated target contains a squared term and the model is linear, the residuals may show a systematic pattern across the input range. The plot helps identify that the straight-line model is missing structure.

## Residual distribution

A histogram or density plot can show whether errors are centred near zero, skewed or heavy-tailed. A normal-looking histogram is not a universal requirement for predictive usefulness. The assumptions required for statistical inference in a particular linear model differ from the practical question of whether its predictions work well.

Do not treat a residual histogram as a pass/fail test. Pair it with residual-versus-fitted plots, feature slices, time checks and the evaluation metrics that matter for the task.

## Investigate large residuals

A record with a large residual deserves review, but it should not be removed automatically.

Possible explanations include:

- An invalid target measurement.
- A valid rare event not represented well in training.
- A missing feature that explains the unusual outcome.
- A changed operating process.
- A feature value outside the training range.
- A model that is systematically weak for a subgroup.

Check the source record and the context before making a correction. This links to the earlier chapter's treatment of data quality and outliers.

## A diagnostic checklist

| Question | What to inspect |
|---|---|
| Are residuals centred around zero? | Average residual and residual plot |
| Is there a curve? | Residuals against important numerical features |
| Does spread increase with prediction size? | Fan-shaped residual plot and subgroup errors |
| Are some groups systematically over/underpredicted? | Residual summaries by group |
| Does error change over time? | Residuals plotted in event-time order |
| Are a few observations dominating? | Large residual records and source evidence |
| Is the validation sample representative? | Population and time coverage |

## Common diagnostic mistakes

- **Expecting a perfect random cloud:** real data may have structure, and plots need context.
- **Declaring causation from a residual pattern:** a plot can reveal association, not the reason for it.
- **Deleting large residuals immediately:** difficult rare cases may be exactly the cases a system must handle.
- **Using training residuals only:** they can look artificially small, especially for flexible models.
- **Inspecting the final test set repeatedly:** this turns it into a development tool.

## Practical exercise

Create a dataset where target noise increases with the input value. Fit a linear regression model and plot residuals against fitted values. Describe the change in spread and explain what it may mean for predictions at the high end.

**Answer guidance:** The fan-shaped spread suggests that error variability changes across the range. Consider whether a transformed target, a different model or a metric focused on high-value cases is appropriate. The diagnostic alone does not prove the data-generating mechanism.

![Residuals scattered around zero provide a useful reference diagnostic pattern.](./06-residuals-versus-fitted.svg)

![Curved, fan-shaped, grouped and time patterns suggest different regression diagnostic questions.](./06-residual-patterns.svg)

## Knowledge check

1. What does a positive residual mean?
2. What can a curved residual pattern suggest?
3. What is heteroscedasticity?
4. Why should errors be inspected across groups and time?
5. Why should a large residual not be deleted automatically?
6. Why use validation residuals rather than training residuals for model diagnosis?

## Summary

Residual analysis helps you see how a regression model fails, not just how much error it makes on average. Look for curvature, changing spread, group differences and temporal structure. Use each pattern to guide an investigation, but do not treat a plot as proof of a cause.

## Glossary

- **Residual:** actual target minus predicted target.
- **Fitted value:** a model's predicted value for an example.
- **Heteroscedasticity:** changing spread or variance of errors across a feature or prediction range.
- **Residual diagnostic:** plot or summary used to investigate error behaviour.
- **Systematic error:** repeated over- or underprediction in a particular condition or group.

## Further reading

- scikit-learn — Regression metrics: https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics
- statsmodels — Regression diagnostics: https://www.statsmodels.org/stable/diagnostic.html
