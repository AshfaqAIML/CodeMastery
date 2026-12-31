---
lesson_id: MACHINE-LEARNING-EXP05-L07
title: "Select Features and Audit Readiness"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 7
tags: "feature-selection,feature-audit,variance-filter,correlation,leakage"
---

# Select Features and Audit Readiness

## Why this matters

A dataset can contain hundreds of columns. Some describe the same thing twice, some identify records without explaining outcomes, some are available only after the event, and some contain almost no variation. Supplying every column to a model is not automatically a good strategy.

Feature selection is the process of choosing which inputs to keep. The goal is not simply to create the smallest possible table. The goal is to keep information that is legitimate, available, useful and sufficiently stable for the task.

## Learning objectives

By the end of this lesson, you should be able to:

- Identify constant and near-constant features.
- Recognise duplicated or highly redundant columns.
- Explain why correlation alone is not a complete feature-selection method.
- Distinguish filter, wrapper and model-based selection at an introductory level.
- Keep target-informed selection inside validation or cross-validation.
- Produce a feature contract and readiness checklist.

## Start with validity, not a score

Before considering statistical or model-based selection, remove or exclude features that should never have been inputs.

Examples include:

- The target label itself.
- A field created after the outcome.
- A record identifier with no defensible predictive meaning.
- A field that will not be available in the deployed system.
- A column that duplicates the target through a business process.

A feature can improve a validation score and still be invalid. The first question is whether it is legitimate, not whether it is predictive.

## Constant and near-constant features

A **constant feature** has the same value in every row. It cannot distinguish examples in that dataset.

A **near-constant feature** has one value in almost every row. It may carry little information, although a rare value can be important in some applications.

~~~python
import pandas as pd
from sklearn.feature_selection import VarianceThreshold

X_train = pd.DataFrame({
    "all_same": [1, 1, 1, 1, 1, 1],
    "mostly_same": [0, 0, 0, 0, 0, 1],
    "route_distance": [2.0, 5.0, 7.0, 9.0, 12.0, 15.0]
})

# Remove only truly constant columns with threshold 0.
selector = VarianceThreshold(threshold=0)
X_reduced = selector.fit_transform(X_train)

kept_columns = X_train.columns[selector.get_support()].tolist()

print("Kept columns:", kept_columns)
print("Reduced shape:", X_reduced.shape)
~~~

A threshold above zero can remove low-variance features, but the threshold has units and depends on the feature representation. A binary feature with a rare but critical event may have low variance. Do not use a generic threshold without understanding what it removes.

## Duplicate and highly correlated features

Two columns may contain exactly the same values under different names. Keeping both can add unnecessary complexity and create confusing documentation.

Highly correlated columns often carry overlapping information. For example, distance in metres and distance in kilometres are perfectly related after a unit conversion. However, correlation is not proof that one feature is useless.

Two important cautions:

1. Correlation measures a particular kind of relationship, usually linear for Pearson correlation. A useful nonlinear relationship may not be captured.
2. Two correlated features may have different meanings, measurement reliability or availability. Removing one without investigating can discard useful information.

Use a correlation matrix as a diagnostic, not as an automatic delete list.

~~~python
import pandas as pd

features = pd.DataFrame({
    "distance_km": [2, 4, 6, 8, 10],
    "distance_m": [2000, 4000, 6000, 8000, 10000],
    "planned_stops": [1, 1, 2, 3, 4],
    "dispatch_hour": [8, 10, 12, 16, 18]
})

print(features.corr(numeric_only=True).round(2))
~~~

The distance columns are redundant representations of the same quantity. A documented unit convention is usually better than retaining both without a reason.

## Three introductory selection families

| Family | How it works | Example | Main limitation |
|---|---|---|---|
| Filter | Uses a statistic or rule before model fitting | Remove constant features; inspect correlation; use a univariate score | May ignore interactions and model behaviour |
| Wrapper | Evaluates subsets by repeatedly training a model | Recursive feature elimination | Can be computationally expensive and validation-sensitive |
| Model-based | Uses a fitted model's internal or derived importance | L1-regularised coefficients or tree-based importance | Importance can be unstable, biased or model-specific |

None of these methods proves that a feature is causally important. A feature may help prediction without causing the outcome. Feature importance can also change with the population, model and validation design.

## Keep target-informed selection inside training

A filter that uses the target, a wrapper that repeatedly scores candidate subsets, or a model-based selector learns from labelled data. It must therefore be included in the model-development process and evaluated using training folds and validation data.

Do not compute feature-target scores on the complete dataset before splitting. That would allow the validation or test labels to influence feature selection.

The safest implementation is to place selection steps inside a scikit-learn pipeline that is itself evaluated by cross-validation. The existing Chapter 8 lesson explains how pipelines keep fitted transformers within each fold. This lesson sets out the selection reasoning and review record rather than duplicating that implementation.

## A feature audit worksheet

Use the following table before modelling:

| Candidate feature | Available at prediction? | Meaning understood? | Leakage risk? | Transformation | Decision |
|---|---:|---:|---:|---|---|
| distance_km | Yes | Yes | Low | Scale for distance model | Retain |
| region | Yes | Yes | Low | One-hot encode | Retain |
| order_id | Yes | Identifier only | Medium | None | Exclude by default |
| actual_arrival_time | No | Yes | High | None | Exclude |
| late_target | Outcome | Yes | Direct target | None | Target only |
| dispatch_hour | Yes | Yes | Low | Cyclical encoding candidate | Evaluate |

These decisions are illustrative. The decision for a real feature depends on the prediction question, production availability and how the source was generated.

![Feature audit gates invalid future information before checking redundancy, usefulness and documentation.](./07-feature-selection-audit.svg)

## Build a feature contract

A **feature contract** is a written specification for the inputs a model expects. It should include:

- Stable feature name and data type.
- Plain-language definition and unit.
- Source table and source columns.
- Formula or transformation rule.
- When the information becomes available.
- Missing-value behaviour.
- Allowed categories or range checks where relevant.
- Whether the transformation learns parameters from training data.
- Version and owner of the definition.

A contract prevents a common deployment failure: the training data contains one definition of a feature, while the prediction service calculates something slightly different.

## Hand off to the existing preprocessing workflow

Once the feature set is audited, the next implementation step is to assemble the chosen transformations and model. The main Machine Learning course already contains **Chapter 8, Lesson 2 — Preprocessing Pipelines**. It covers numerical and categorical branches, imputers, scaling, one-hot encoding, `ColumnTransformer`, `Pipeline` and cross-validation.

Use that existing lesson as the implementation reference. Do not create a second pipeline with a different sequence or slightly different feature definitions. The chapter project should deliver a clear feature contract that can be implemented there.

## Practical task — review a candidate delivery dataset

You receive these columns:

- `order_id`
- `dispatch_time`
- `region`
- `distance_km`
- `planned_stops`
- `actual_arrival_time`
- `actual_delivery_minutes`
- `late_target`
- `customer_previous_orders`

The task is to predict delay at dispatch.

Create a table with a decision for each column. Then propose three derived features and specify their formulas. Explain how you would test any target-informed feature selection without allowing the final test labels to influence the process.

**Answer guidance:** `order_id` is normally excluded as a predictor but may be retained as a key. `dispatch_time`, `region`, `distance_km`, `planned_stops` and a valid prior-order count may be allowed. Actual arrival time and delivery duration are future information and must be excluded. `late_target` is the target. Candidate derived features include dispatch hour, weekday/weekend, distance per planned stop and a peak-hour interaction. Target-informed selection belongs inside cross-validation or an equivalent training-only procedure.

![Filter, wrapper and model-based feature selection methods use different evaluation strategies.](./07-feature-selection-methods.svg)

## Knowledge check

1. Why should a constant feature usually be removed?
2. Why is a low-variance feature not automatically useless?
3. What does a high correlation between two columns tell you, and what does it not tell you?
4. Why must target-informed feature selection happen inside the training boundary?
5. What information should a feature contract contain?

## Summary

Feature selection begins by removing invalid inputs, not by chasing a score. Inspect constants, redundancy and usefulness, but understand the limits of each technique. Keep target-informed choices inside validation, document every retained feature and produce a contract that can be reproduced when the model is deployed.

## Glossary

- **Feature selection:** choosing the inputs supplied to a model.
- **Constant feature:** a feature with one value throughout the examined dataset.
- **Near-constant feature:** a feature with very little variation.
- **Filter method:** selecting features using a statistic or rule independent of a fitted predictive model.
- **Wrapper method:** evaluating feature subsets by training and comparing models.
- **Model-based selection:** using a fitted model to inform which features to retain.
- **Feature contract:** a specification describing the model's required inputs and their definitions.

## Further reading

- scikit-learn — feature selection: https://scikit-learn.org/stable/modules/feature_selection.html
- scikit-learn — common pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
