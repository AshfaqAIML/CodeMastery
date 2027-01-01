---
lesson_id: MACHINE-LEARNING-ENV-CH03-L04
title: "Inspecting Tabular Data with pandas"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 4
tags: "pandas,dataframe,series,csv,inspection,features,target"
---

# Inspecting Tabular Data with pandas

## Why this matters

Most beginner machine-learning projects start with a table. Each row represents an example, and each column records one property of that example. Before choosing a model, you need to understand what the rows and columns mean.

pandas provides labelled tables that make it easier to read and inspect structured data. This lesson is an ML-focused first look, not a complete course on cleaning, transforming or analysing data.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a pandas DataFrame and Series represent.
- Load a CSV file into a DataFrame.
- Inspect row counts, column names, data types and sample records.
- Select feature columns and a target column.
- Count missing values without immediately changing them.
- Explain why the meaning of each row must be known before modelling.

## Prerequisites

Basic Python and Lesson 3 — NumPy Arrays for Machine Learning.

## A DataFrame is a labelled table

A **DataFrame** is a two-dimensional table with labelled rows and columns. A **Series** is a one-dimensional labelled sequence, commonly one column of a DataFrame.

For example:

| order_id | distance_km | parcel_weight_kg | delivery_charge |
|---:|---:|---:|---:|
| 101 | 3.2 | 1.5 | 55 |
| 102 | 7.1 | 2.0 | 92 |
| 103 | 2.4 | 0.8 | 48 |

Each row is one order. The columns describe the order and its delivery charge. The table is a DataFrame. The `distance_km` column by itself is a Series.

![A DataFrame organises examples into rows and variables into labelled columns.](./04-dataframe-rows-columns.svg)

## Create and load a small table

First, create a tiny CSV file so the example can run without downloading a dataset:

~~~python
import pandas as pd

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105],
    "distance_km": [3.2, 7.1, 2.4, 5.0, 8.2],
    "parcel_weight_kg": [1.5, 2.0, 0.8, 1.2, 3.1],
    "delivery_charge": [55, 92, 48, 70, 110],
})

orders.to_csv("orders.csv", index=False)

df = pd.read_csv("orders.csv")
print(df.head())
~~~

In a real project, the CSV would usually come from a dataset source rather than be created in the notebook. Keep a note of the source, date and licence.

## Inspect before modelling

Useful first inspection commands include:

~~~python
print(df.shape)
print(df.columns)
print(df.dtypes)
print(df.info())
print(df.describe(numeric_only=True))
print(df.isna().sum())
~~~

These commands answer different questions:

- `shape`: how many rows and columns?
- `columns`: what are the column names?
- `dtypes`: what kinds of values are stored?
- `info()`: how much data is present in each column and what are the types?
- `describe()`: a numerical summary of selected columns.
- `isna().sum()`: how many missing values are present in each column?

Inspection is not the same as cleaning. If a column contains missing values, count and understand them first. The next data-preparation chapter will teach appropriate strategies.

![A first inspection panel summarises the shape, types and missing-value counts of a table.](./04-pandas-first-inspection.svg)

## Select features and target

Suppose we want to estimate delivery charge. The input features are distance and parcel weight. The target is the charge.

~~~python
feature_columns = ["distance_km", "parcel_weight_kg"]

X = df[feature_columns]
y = df["delivery_charge"]

print("Feature shape:", X.shape)
print("Target shape:", y.shape)
~~~

For this table, X has shape `(5, 2)` and y has shape `(5,)`. Each of the five rows has two input values and one target value.

Do not include an identifier such as `order_id` as a feature simply because it is numeric. An ID usually names a record; it may not represent a meaningful quantity available for prediction. Feature choice requires reasoning about the task.

## Select and filter records

pandas supports selecting one or several columns:

~~~python
one_column = df["distance_km"]
two_columns = df[["distance_km", "parcel_weight_kg"]]
~~~

You can also select rows using a condition:

~~~python
long_deliveries = df[df["distance_km"] > 5]
print(long_deliveries)
~~~

This example filters records for inspection. It is not an instruction to remove shorter deliveries from the training data.

## Avoid accidental target leakage

A feature must be available at the time the model is expected to make a prediction. If you are predicting a delivery charge before the order is completed, a column recorded only after delivery may reveal information that would not be available at prediction time.

The target column must also stay out of the feature matrix. If `delivery_charge` appears inside X while y is also `delivery_charge`, the model is being shown the answer it is supposed to predict.

![Feature columns are separated from the target column before modelling.](./04-features-target-separation.svg)

This lesson introduces the distinction. Later chapters examine leakage and feature availability in depth.

## Practical exercise

A school dataset has columns:

- `student_id`
- `study_hours`
- `practice_questions`
- `attendance_percent`
- `final_score`

1. Load the file `students.csv` with pandas.
2. Print its shape, column names and data types.
3. Display the first five rows.
4. Count missing values in each column.
5. Select `study_hours`, `practice_questions` and `attendance_percent` into X.
6. Select `final_score` into y.
7. Explain why `student_id` is not automatically a useful model feature.

### Answer guidance

~~~python
import pandas as pd

df = pd.read_csv("students.csv")

print(df.shape)
print(df.columns)
print(df.dtypes)
print(df.head())
print(df.isna().sum())

feature_columns = [
    "study_hours",
    "practice_questions",
    "attendance_percent",
]
X = df[feature_columns]
y = df["final_score"]

print(X.shape, y.shape)
~~~

The identifier generally distinguishes records rather than describing a learnable property. It should be included only when there is a defensible prediction reason, not by default.

## Common mistakes

- Assuming one row means one person without checking the dataset definition.
- Treating every numeric column as a meaningful feature.
- Including the target in the feature matrix.
- Ignoring data types and missing values.
- Cleaning values before understanding what they mean.
- Assuming a DataFrame's row index is a model feature.
- Forgetting that features must be available at prediction time.

## Summary

pandas DataFrames represent labelled tables and Series represent one-dimensional labelled data. Load data, inspect its shape and types, view sample rows and count missing values before modelling. Separate inputs X from the target y, and check that every candidate feature makes sense for the prediction time.

This lesson prepares you to explore data. Detailed cleaning and feature engineering belong to the next stage of the course.

## Key terminology

- **pandas:** A Python library for working with labelled tables and structured data.
- **DataFrame:** A two-dimensional labelled table.
- **Series:** A one-dimensional labelled data structure.
- **CSV:** A text file format that stores tabular data as comma-separated values.
- **Feature:** An input variable supplied to a model.
- **Target:** The value the supervised model is asked to predict.
- **Missing value:** A value that is absent or recorded as missing.
- **Data type:** The kind of value stored in a column, such as integer, decimal or text.

## Knowledge check

1. What is the difference between a DataFrame and a Series?
2. Which command shows the number of rows and columns?
3. Which command counts missing values per column?
4. Why should an ID column not automatically become a feature?
5. Why must the target not be included in X?
6. What question should you ask about a feature's availability?

**Answers:** 1. A DataFrame is two-dimensional; a Series is one-dimensional. 2. `df.shape`. 3. `df.isna().sum()`. 4. It may only identify a record rather than describe it. 5. It would reveal the answer during fitting. 6. Would it be known at the time the prediction is made?

## Further reading

- [pandas: Getting started](https://pandas.pydata.org/docs/getting_started/)
- [pandas: IO tools — CSV and text files](https://pandas.pydata.org/docs/user_guide/io.html)
