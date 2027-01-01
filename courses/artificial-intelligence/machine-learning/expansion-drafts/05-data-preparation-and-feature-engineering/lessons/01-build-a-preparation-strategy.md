---
lesson_id: MACHINE-LEARNING-EXP05-L01
title: "Build a Data Preparation Strategy"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 35
order: 1
tags: "data-preparation,transformation-boundary,data-leakage,feature-availability"
---

# Build a Data Preparation Strategy

## Why this matters

Before building a house, an architect decides what the building must do, which materials are available and what constraints must be respected. It would be wasteful to start cutting materials before understanding the design.

Data preparation needs the same discipline. A developer may know how to fill missing values or scale a column, but that does not mean every column should be transformed. The correct decision depends on the prediction question, the information available at prediction time and the behaviour of the intended model.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish data cleaning from model-oriented preparation.
- Describe raw, validated and model-ready data representations.
- Identify the moment at which a prediction is made.
- Separate fixed transformations from transformations that learn values from data.
- Explain why learned transformations must be fitted only on training data.
- Write a short preparation plan before modifying a dataset.

## Prerequisites

You should understand rows, columns, features and targets, and should have completed the lesson on honest training, validation and test splits.

## Cleaning and preparation solve different problems

**Data cleaning** asks whether the records faithfully represent what happened. Examples include correcting a date format, resolving a duplicate order line using its identifier, or investigating a negative quantity that violates a documented business rule.

**Model-oriented preparation** asks how legitimate information should be represented for a learning algorithm. Examples include encoding a valid region name, scaling a distance measurement, imputing a missing feature or deriving a weekday from a timestamp.

The two activities are related, but they should not be confused. A valid order value of ₹18,000 does not become an error merely because most orders are smaller. Likewise, a model may require a numerical representation of a perfectly valid text category.

The previous data-cleaning lesson explains record-level quality checks. This lesson begins after the table's meaning and obvious data-quality problems have been investigated.

## Three representations of data

A useful way to organise the work is to distinguish three representations:

1. **Raw source:** the original file or event records, preserved without overwriting.
2. **Validated analytical table:** records whose meaning, units, keys and known quality issues have been checked and documented.
3. **Model-ready features:** the selected columns in representations suitable for a particular model and prediction task.

These are logical stages, not necessarily three separate saved files. In a well-engineered project, transformations are reproducible steps rather than a collection of undocumented edits in a spreadsheet.

![Three data representations: raw source, validated table and model-ready features.](./01-data-representation-stages.svg)

## Start with the prediction moment

Every supervised prediction has a moment when an answer must be produced. Call this the **prediction moment**.

Imagine predicting whether a courier order will be delayed. The prediction is requested when the parcel is dispatched. At that moment, the system may know the destination, distance, dispatch time, promised window, region and a traffic forecast. It does not know the actual arrival time, final delivery duration or whether the parcel eventually arrived late.

A feature can be strongly correlated with the target and still be invalid. Actual delivery duration may predict whether an order was late almost perfectly, but that value is not available at dispatch. Using it would give the model information from the future.

Ask these questions for every candidate feature:

- Does this information exist when the prediction is made?
- Is it measured before the outcome, or is it created after the outcome?
- Could it indirectly reveal the target?
- Will the same field be available in the production system?
- Is its meaning stable across training and future data?

![Prediction-time boundary separating available features from future or outcome information.](./01-prediction-time-boundary.svg)

A useful feature contract records not only the feature's name and data type, but also its source and availability time.

## Fixed rules versus learned transformations

Some transformations apply a rule that is known before inspecting the training data.

Examples include:

- Converting a documented distance unit from metres to kilometres.
- Extracting the calendar month from a valid timestamp.
- Mapping a documented Yes/No field to 1/0.
- Calculating a ratio from two values that are available at prediction time.

Other transformations estimate a value or pattern from the supplied examples.

Examples include:

- Replacing missing numerical values with the training median.
- Standardising a column using its training mean and standard deviation.
- Learning the category vocabulary for one-hot encoding.
- Choosing features based on their relationship with the target.
- Finding a clipping threshold from the training distribution.

A **learned transformation** has a fit stage. Its parameters must be estimated using training data only. Validation and test records may be transformed using the learned parameters, but they must not be used to calculate them.

This rule is the practical continuation of the honest-splitting lesson. It is not a new kind of split; it is the correct way to respect the split you already created.

## A small example: fit a median on training data

~~~python
import numpy as np
from sklearn.impute import SimpleImputer

# Training values contain one missing distance.
X_train = np.array([[2.0], [4.0], [8.0], [np.nan], [10.0]])

# Validation and test data are kept separate.
X_valid = np.array([[np.nan], [6.0]])
X_test = np.array([[3.0], [np.nan]])

imputer = SimpleImputer(strategy="median")

# Learn the median from training data only.
X_train_ready = imputer.fit_transform(X_train)

# Apply that already learned median to other sets.
X_valid_ready = imputer.transform(X_valid)
X_test_ready = imputer.transform(X_test)

print("Learned training median:", imputer.statistics_[0])
print("Training:", X_train_ready.ravel())
print("Validation:", X_valid_ready.ravel())
print("Test:", X_test_ready.ravel())
~~~

The key distinction is not the particular imputer. It is the boundary: `fit_transform` is used for the training data; `transform` is used for validation and test.

Do not fit a new imputer separately on the validation or test data. Doing so would create different rules for each set and allow evaluation data to influence the preparation.

## Plan transformations before implementing them

A preparation plan can be a small table.

| Column | Meaning and type | Available at prediction? | Proposed action | Learned from data? |
|---|---|---:|---|---:|
| distance_km | Numerical distance | Yes | Check range; consider scaling | Scaling: yes |
| region | Nominal category | Yes | One-hot encode | Category vocabulary: yes |
| dispatch_time | Timestamp | Yes | Extract hour and weekday | No, if the rule is fixed |
| customer_orders_before_dispatch | Historical count | Yes, if correctly timestamped | Retain or derive a rate | Aggregation may depend on data |
| actual_delivery_minutes | Numerical outcome | No | Exclude from inputs | Not applicable |
| is_late | Target label | Known only after outcome | Keep as target, not feature | Not applicable |

This table forces important questions into the open. If you cannot explain what a column means or when it becomes available, do not quietly include it in the model.

## A defensible order of work

A practical order for a typical tabular supervised-learning task is:

1. Confirm the prediction question and the prediction moment.
2. Preserve the raw source and verify the table's meaning and units.
3. Exclude identifiers, target columns and unavailable future information from the feature set.
4. Choose a split strategy that matches how new examples will arrive.
5. Design feature transformations using domain knowledge and training data.
6. Fit learned transformations on training data and apply them consistently.
7. Evaluate alternatives using validation or cross-validation, not the final test set.
8. Record the chosen transformations and verify that production can provide the required inputs.

The exact implementation may be a scikit-learn pipeline, a feature store or a controlled data-processing job. The principle is the same: the system must reproduce the same legitimate transformations at training and prediction time.

## Common mistakes

- **Transforming before defining the prediction moment:** a future field can slip into the feature table.
- **Fitting on all rows before splitting:** summary statistics from validation or test data influence training.
- **Changing raw source values in place:** the original record and the transformation become difficult to audit.
- **Applying every possible transformation:** more complexity does not guarantee better predictions.
- **Treating a high validation score as proof of a valid feature:** leakage can produce impressive but unusable performance.

## Worked exercise — classify the fields

A retailer wants to predict whether an order will be returned at the moment the order is placed. Candidate columns are:

- Item category
- Basket value
- Customer's previous return count
- Return request timestamp
- Final return outcome
- Product review written after delivery

Decide which can be used directly, which need transformation and which must be excluded.

**Answer guidance:** Item category and basket value are available at order time, subject to ordinary validation and suitable representation. Previous return count may be usable if it is computed only from events before the current order. The return request timestamp, final outcome and post-delivery review occur after the prediction moment and must not be used as inputs. The final outcome is the target, not a feature.

## Practice task

Create a table with at least eight columns from a project dataset. For each column, record its meaning, type, availability time, transformation idea, whether the transformation learns parameters and one possible leakage risk.

## Knowledge check

1. Why is an actual delivery duration an invalid input when predicting delay at dispatch?
2. Which is learned from training data: extracting a weekday from a timestamp or calculating a median imputation value?
3. Why should the raw source be preserved?
4. What is the difference between fitting and transforming?
5. Why is feature preparation not simply a sequence of cosmetic changes?

## Summary

Data preparation begins with the prediction question, not with a list of transformations. First decide what information is legitimate and available. Then distinguish fixed rules from transformations that estimate parameters. Fit the latter on training data only, preserve the source and document every decision.

## Glossary

- **Prediction moment:** the time at which the system must produce a prediction.
- **Validated analytical table:** a dataset whose meaning and known quality issues have been checked.
- **Model-ready feature:** an input represented in a form suitable for a particular learning algorithm.
- **Learned transformation:** a transformation that estimates parameters from a dataset.
- **Point-in-time correctness:** the requirement that input data was genuinely available at the prediction moment.

## Further reading

- scikit-learn — preprocessing data: https://scikit-learn.org/stable/modules/preprocessing.html
- scikit-learn — common pitfalls and data leakage: https://scikit-learn.org/stable/common_pitfalls.html
