---
lesson_id: MACHINE-LEARNING-CH08-L02
title: "Preprocessing Pipelines"
chapter_id: MACHINE-LEARNING-CH08
course_id: MACHINE-LEARNING
status: completed
order: 2
---

# Preprocessing Pipelines

## Lesson Overview

A real dataset rarely arrives ready for a model. Some numbers are missing, categories are written as words, and measurements may use very different scales. These issues need a consistent solution.

This lesson shows how to join those preparation steps into a safe workflow. The most important rule is simple: learn preprocessing rules from the training data only. Apply those learned rules to validation and test data without fitting them again.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain the difference between fitting and transforming data.
- Build a preprocessing pipeline for numerical and categorical columns.
- Use missing-value imputation, scaling and one-hot encoding.
- Place preprocessing inside cross-validation so each fold learns from its own training portion.
- Explain why validation and test data must not influence preprocessing.

## What Is Preprocessing?

**Preprocessing** means preparing raw data so a learning algorithm can use it. Imagine preparing ingredients for a recipe: washing, measuring and cutting happen before cooking, and the same preparation rules should be followed consistently.

Common preprocessing operations include:

- Filling missing values.
- Converting categories into numerical representations.
- Scaling numerical measurements.
- Removing or correcting invalid records.
- Extracting useful values from dates or text.

These operations can learn information from the data. For example, a median imputer learns the median of a numerical column. A scaler learns the training mean and standard deviation. If those values are calculated using the test set, information from the test set has entered model development.

## Fit and Transform Are Different Actions

A **transformer** is a component that learns a preparation rule and applies it to data.

- **fit** learns the rule from a supplied dataset.
- **transform** applies an already learned rule to another dataset.
- **fit_transform** learns the rule and applies it to the same supplied training data.

For example, a standard scaler learns the mean and standard deviation of a numerical feature during fitting. Later, it uses those same learned values to transform new records. It must not calculate a new mean from the test records.

The correct pattern is:

1. Split the original data into development data and a final test set.
2. During training, fit each preprocessing step using only the current training portion.
3. Transform that training portion and its corresponding validation portion using the fitted steps.
4. After model selection, fit the chosen complete pipeline on all development data.
5. Transform and score the final test set without fitting or changing anything on it.

![Training, validation and test data passing through a leakage-safe preprocessing pipeline](./02-pipeline-fit-transform.svg)

## Build the Pipeline in Layers

A **pipeline** is a sequence of preparation steps followed by a model. It behaves like a single estimator: you call fit on the pipeline, and each step is fitted in order. During prediction, the already fitted preparation steps transform the new data before the final estimator produces an answer.

A **ColumnTransformer** sends different columns through different preparation paths. This is useful because a distance in kilometres and a region name need different treatment.

We will use a small fictional delivery dataset containing:

- Numerical values: distance, order hour, recent order count and customer tenure.
- A categorical value: region.
- Missing values in both numerical and categorical columns.
- A binary target indicating a delivery outcome.

The data is generated locally, so the example does not need a downloaded dataset.

## Complete Example: Mixed Numerical and Categorical Data

Install the libraries if needed:

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

Now run the complete example:

~~~python
import numpy as np
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.datasets import make_classification
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# Create a repeatable fictional classification dataset.
X_values, y = make_classification(
    n_samples=600,
    n_features=4,
    n_informative=3,
    n_redundant=0,
    weights=[0.75, 0.25],
    random_state=42
)

rng = np.random.default_rng(42)

X = pd.DataFrame(
    X_values,
    columns=[
        "distance_km",
        "order_hour",
        "recent_orders",
        "tenure_days"
    ]
)

# Add a categorical column.
X["region"] = rng.choice(
    ["North", "South", "West"],
    size=len(X)
)

# Add missing values deliberately.
missing_distance = rng.choice(X.index, size=35, replace=False)
missing_region = rng.choice(X.index, size=25, replace=False)

X.loc[missing_distance, "distance_km"] = np.nan
X.loc[missing_region, "region"] = np.nan

numeric_features = [
    "distance_km",
    "order_hour",
    "recent_orders",
    "tenure_days"
]
categorical_features = ["region"]

# Numerical columns: fill missing values, then scale.
numeric_pipeline = Pipeline(
    steps=[
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ]
)

# Categorical columns: fill missing values, then encode.
categorical_pipeline = Pipeline(
    steps=[
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("one_hot", OneHotEncoder(handle_unknown="ignore"))
    ]
)

# Send each column group through its own preparation path.
preprocessor = ColumnTransformer(
    transformers=[
        ("numeric", numeric_pipeline, numeric_features),
        ("categorical", categorical_pipeline, categorical_features)
    ]
)

# The final model is part of the same pipeline.
model = Pipeline(
    steps=[
        ("preprocess", preprocessor),
        ("classifier", LogisticRegression(max_iter=1000))
    ]
)

# Split first. The test set is kept aside until final evaluation.
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

# Cross-validation sees only the development data.
cv_scores = cross_val_score(
    model,
    X_train,
    y_train,
    cv=5,
    scoring="balanced_accuracy"
)

print("Cross-validation scores:", np.round(cv_scores, 3))
print("Mean validation score:", round(cv_scores.mean(), 3))
print("Score variation:", round(cv_scores.std(), 3))

# Fit the complete pipeline on all development data.
model.fit(X_train, y_train)

# The test set is transformed and predicted, but never fitted.
test_predictions = model.predict(X_test)
test_score = balanced_accuracy_score(y_test, test_predictions)

print("Final test balanced accuracy:", round(test_score, 3))
~~~

In the tested environment (scikit-learn 1.8.0), this fixed example produced a mean cross-validation balanced accuracy of approximately 0.816 and a final test balanced accuracy of approximately 0.853. Small differences can occur across library versions and environments. These figures demonstrate execution; they are not a promise about another dataset.

### Understand the Components

**SimpleImputer** fills missing values using a rule learned from the training data. We use the median for numerical columns because a few unusually large or small values have less influence on the median than on the mean. For categories, we use the most frequent value.

**StandardScaler** centres numerical values and scales them using statistics learned during fitting. Scaling is useful for models whose behaviour depends on feature magnitude or distance. It is not required for every algorithm.

**OneHotEncoder** creates indicator columns for categories. A region such as North becomes a numerical representation instead of being treated as a meaningful numeric rank. The option `handle_unknown="ignore" allows prediction to continue when a category appears at prediction time that was not present in the fitting data.

**ColumnTransformer** keeps the numerical and categorical paths separate, then joins their transformed outputs.

**Pipeline** places preprocessing and the model under one object. During cross-validation, scikit-learn fits a fresh copy of the pipeline on each training fold. The corresponding validation fold is transformed using the rules learned from that fold's training portion.

## Why Cross-Validation Changes the Rule

Suppose you scale the full dataset first and then run cross-validation. The validation folds have already influenced the scaling values. Even if the labels were not used, this is still information sharing across the evaluation boundary.

Putting the scaler inside the pipeline avoids that problem. Each fold learns its own medians, category vocabulary and scaling values from its training records.

The same principle applies to:

- Missing-value imputation.
- Feature selection.
- Dimensionality reduction.
- Text vocabulary construction.
- Resampling methods.
- Any transformation that estimates information from the data.

Operations that only apply a fixed, pre-defined rule may be different, but you should still check whether they depend on information unavailable at prediction time.

## Validation and Test Are Not the Same

The **validation data** helps compare candidate models or settings during development. The **test data** provides a final estimate after those choices are complete.

Do not repeatedly inspect the test score and then change the model to improve it. Once you use test results to make decisions, the test set has become part of development.

For independent, similarly distributed records, a stratified random split can help preserve class proportions. For time-dependent records, train on earlier periods and validate on later periods. For repeated customers or devices, consider group-aware splitting so that one entity does not appear in both training and validation folds.

The random split in our code is appropriate only as an instructional example with generated independent records. It is not a universal choice.

## A Second Example: A New Category Appears

Imagine the model is trained with North, South and West as known delivery regions. A new delivery record arrives with region East.

Without a plan for unknown categories, the encoder may fail because it has never seen East. With `handle_unknown="ignore", the new category is represented without creating a new learned category during prediction. This option prevents an error; it does not guarantee that the model understands the new region. You should monitor how often unseen categories occur and decide whether the data or model needs updating.

## Common Mistakes

- **Preprocessing before splitting:** Statistics from the test set can influence the learned transformations.
- **Fitting the transformer separately on test data:** The test set must receive the training transformations, not learn new ones.
- **Leaving preprocessing outside cross-validation:** Validation folds can influence imputation, scaling or feature selection.
- **Scaling category labels as if they were measurements:** Category names are not quantities with a meaningful distance.
- **Forgetting missing values:** Many estimators reject missing values unless you handle them.
- **Ignoring unseen categories:** Production data can contain categories that were absent during training.
- **Choosing a random split for every problem:** Time and entity relationships may require a different strategy.

## Practical Exercise

Modify the example:

1. Add another categorical column named courier_type with three possible values.
2. Add at least ten missing values to that column.
3. Add it to the categorical feature list.
4. Run the pipeline again.
5. Explain why the imputer and encoder are fitted inside the cross-validation process.
6. Write down how you would split the data if each row represented a customer order over six months.

### Answer Guidance

Create courier_type with a repeatable random generator, add missing values, and include the new column in categorical_features. The categorical pipeline automatically imputes and encodes both categorical columns. For a six-month history where the goal is to predict future orders, use a chronological split rather than allowing later records to help fit a model evaluated on earlier records. If multiple orders from a customer are closely related, consider a group-aware design as well.

## Knowledge Check

1. What is the difference between fit and transform?
2. Why is the median imputer fitted only on training data?
3. What problem does OneHotEncoder solve?
4. Why use ColumnTransformer?
5. How does a Pipeline help during cross-validation?
6. Why should the final test set not influence model selection?
7. What is one reason to use a time-based or group-based split?

## Summary

Preprocessing is part of the model-building process, not a harmless step that can always be performed on the full dataset. Split the data first. Put learned transformations and the predictor in a pipeline. Use ColumnTransformer when columns need different treatment. During cross-validation, the pipeline makes each fold learn preprocessing rules from its own training portion. Fit the final chosen pipeline on development data and evaluate the test set only after decisions are complete.

## Key Terminology

- **Preprocessing:** Preparing raw data for a machine-learning method.
- **Transformer:** A component that learns and applies a data transformation.
- **Fit:** Learning rules or parameters from supplied data.
- **Transform:** Applying already learned rules to data.
- **Imputation:** Filling missing values using a defined rule.
- **Scaling:** Changing numerical feature scales using a consistent transformation.
- **One-hot encoding:** Representing categories with indicator columns.
- **Pipeline:** A sequence of transformations and a final estimator that is fitted and used as one object.
- **ColumnTransformer:** A component that applies different transformations to different column groups.
- **Data leakage:** Unwanted information sharing that makes evaluation misleading.

## Further Reading

- [Scikit-learn: Pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html).
- [Scikit-learn: ColumnTransformer API](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html).
- [Scikit-learn: Common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls.html).
- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
