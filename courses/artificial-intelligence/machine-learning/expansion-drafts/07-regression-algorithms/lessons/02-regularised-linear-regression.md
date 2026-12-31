---
lesson_id: MACHINE-LEARNING-EXP07-L02
title: "Regularised Linear Regression"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 2
tags: "ridge,lasso,elastic-net,regularisation,linear-regression"
---

# Regularised Linear Regression

## Why this matters

Imagine a model that uses several measurements to estimate a house price. Some measurements are closely related: floor area and number of rooms may both describe size. A linear model can sometimes assign large positive and negative coefficients to related features. Small changes in the training sample may then produce noticeably different coefficients.

Regularisation gives the fitting process an additional preference: fit the training data, but avoid unnecessarily large coefficient values. This can improve stability and generalisation when a model has many or correlated features.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why ordinary least squares may produce unstable coefficients.
- Describe the purpose of Ridge, Lasso and Elastic Net penalties.
- Distinguish L1 and L2 regularisation at an intuitive level.
- Explain why feature scaling is important before applying coefficient penalties.
- Use cross-validation to compare regularisation strengths.
- Interpret coefficient shrinkage without treating it as proof of feature causality.

## Why add a penalty?

Ordinary least squares chooses coefficients to minimise the sum of squared residuals. In some datasets, several combinations of coefficients can produce similar predictions, especially when input columns are highly correlated.

A **regularised model** adds a penalty to the fitting objective. The fitting procedure now balances two aims:

1. Represent the training relationship well.
2. Avoid coefficient values that are unnecessarily large under the chosen penalty.

The penalty does not know which features are important to the business. It controls the fitted solution according to a mathematical rule.

## Ridge regression: L2 penalty

**Ridge regression** adds a penalty based on the squared coefficient values. In simplified form:

`Objective = squared-error loss + α × sum(coefficient²)`

The alpha value controls the penalty strength:

- A small alpha allows coefficients to remain closer to the ordinary least-squares solution.
- A larger alpha pushes coefficients more strongly toward zero.
- Ridge generally shrinks coefficients but does not usually make them exactly zero.

Ridge can be useful when many features contribute small amounts of information or when correlated features make coefficient estimates unstable.

![Ridge regularisation shrinks coefficients smoothly toward zero as penalty strength increases.](./02-ridge-coefficient-shrinkage.svg)

## Lasso regression: L1 penalty

**Lasso regression** adds a penalty based on the absolute values of coefficients:

`Objective = squared-error loss + α × sum(abs(coefficient))`

Lasso can set some coefficients exactly to zero. This means it can perform a kind of feature selection while fitting the model.

However, when several features are strongly correlated, Lasso may select one and suppress others in a way that changes across training samples. A zero coefficient does not prove that a feature has no relationship with the target; it means the fitted penalised solution did not retain that coefficient under the chosen setup.

## Elastic Net: combine both penalties

**Elastic Net** combines L1 and L2 penalties. It can produce sparse solutions while also behaving more smoothly with groups of correlated features than pure Lasso in some settings.

Its behaviour depends on:

- Alpha: overall penalty strength.
- L1 ratio: balance between L1 and L2 penalties.

The best settings depend on the dataset and should be chosen through validation or cross-validation.

![Ridge, Lasso and Elastic Net apply different combinations of coefficient penalties.](./02-l1-l2-elastic-net.svg)

## Why scale features first?

Regularisation penalises coefficient size. But coefficient size depends on the units of the input feature.

A coefficient for distance in metres may be numerically much smaller than a coefficient for distance in kilometres, even when both represent the same relationship. Penalising them without considering scale can make the result depend on arbitrary measurement units.

Standardise numerical features before regularised linear regression, and place the scaler inside a pipeline so it is fitted only on training folds.

## Compare Ridge, Lasso and Elastic Net

Install the packages if needed:

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

~~~python
import numpy as np
import pandas as pd

from sklearn.datasets import make_friedman1
from sklearn.linear_model import ElasticNet, Lasso, Ridge
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import KFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_values, y = make_friedman1(
    n_samples=700,
    n_features=8,
    noise=2.0,
    random_state=42
)

X = pd.DataFrame(
    X_values,
    columns=[f"feature_{i}" for i in range(X_values.shape[1])]
)

models = {
    "Ridge": Ridge(alpha=5.0),
    "Lasso": Lasso(alpha=0.05, max_iter=20000),
    "Elastic Net": ElasticNet(
        alpha=0.05,
        l1_ratio=0.4,
        max_iter=20000
    ),
}

cv = KFold(n_splits=5, shuffle=True, random_state=42)

for name, estimator in models.items():
    pipeline = make_pipeline(StandardScaler(), estimator)

    negative_mae = cross_val_score(
        pipeline,
        X,
        y,
        scoring="neg_mean_absolute_error",
        cv=cv
    )

    print(
        name,
        "mean CV MAE:",
        round(-negative_mae.mean(), 3),
        "fold standard deviation:",
        round(negative_mae.std(), 3)
    )
~~~

This is an instructional comparison, not a universal alpha recommendation. A real project should search over a reasonable alpha range using a validation design appropriate to the data. When comparing feature selection or model settings, do not use the final test set to choose alpha.

## Inspect coefficient shrinkage

After selecting a regularisation method and setting through validation, fit the chosen pipeline on the development data and inspect its coefficients.

For a pipeline containing a scaler followed by Ridge or Lasso, access the fitted estimator through the pipeline's named step. Interpret coefficients with their transformed input scale in mind. If a Lasso coefficient is zero, record that the fitted solution excluded it; do not claim the feature is universally irrelevant.

## Multicollinearity and interpretation

**Multicollinearity** occurs when input features are strongly related to one another. It can make individual coefficient estimates difficult to interpret because several inputs carry overlapping information.

Regularisation can stabilise prediction and shrink coefficients, but it does not automatically explain which feature caused the target to change. If the goal is causal interpretation, a separate design and assumptions are required.

## Common mistakes

- **Using a large alpha without validation:** stronger shrinkage can remove useful signal.
- **Regularising unscaled features:** arbitrary units can influence the penalty.
- **Treating Lasso selection as scientific proof:** selection can be unstable for correlated inputs.
- **Choosing alpha on the test set:** this turns the test data into development data.
- **Comparing different splits:** a model may appear better only because it received easier records.

## Practical exercise

Generate a dataset with two highly correlated features and compare ordinary least squares, Ridge and Lasso. Repeat the experiment with several train/test seeds. Inspect how coefficients change even when prediction errors remain similar.

**Answer guidance:** Correlated inputs can share or exchange coefficient weight. Ridge tends to distribute/shrink coefficient values, while Lasso may suppress one of the correlated features. The exact selection can vary with the sample and penalty. Interpret coefficients together with validation performance and feature meaning.

![Ridge regularisation shrinks coefficients smoothly toward zero as penalty strength increases.](./02-ridge-coefficient-shrinkage.svg)

![L1 and L2 penalties have different geometric constraints and coefficient behaviour.](./02-l1-l2-elastic-net.svg)

## Knowledge check

1. Why can coefficients be unstable when features are correlated?
2. What penalty does Ridge use?
3. How can Lasso create a sparse coefficient vector?
4. What does Elastic Net combine?
5. Why should features be scaled before regularised regression?
6. How should alpha be selected?

## Summary

Ridge, Lasso and Elastic Net add coefficient penalties to linear regression. Ridge uses L2 shrinkage, Lasso uses L1 shrinkage that may set coefficients to zero, and Elastic Net combines both. Scale inputs, select penalty strength with validation and interpret coefficient changes cautiously.

## Glossary

- **Regularisation:** adding a penalty or constraint to discourage overly complex fitted solutions.
- **Ridge regression:** linear regression with an L2 coefficient penalty.
- **Lasso regression:** linear regression with an L1 coefficient penalty.
- **Elastic Net:** linear regression combining L1 and L2 penalties.
- **Alpha:** parameter controlling the strength of regularisation.
- **Multicollinearity:** strong relationships among input features that can destabilise individual coefficient estimates.
- **Coefficient shrinkage:** moving fitted coefficient values closer to zero.

## Further reading

- scikit-learn — Ridge: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html
- scikit-learn — Lasso: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Lasso.html
- scikit-learn — ElasticNet: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.ElasticNet.html
