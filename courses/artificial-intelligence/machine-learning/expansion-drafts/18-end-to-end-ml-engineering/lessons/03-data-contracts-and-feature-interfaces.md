---
lesson_id: MACHINE-LEARNING-EXP18-L03
title: "Data Contracts and Feature Interfaces"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 65
order: 3
tags: "data-contracts,feature-interfaces,schema-validation,temporal-leakage"
---

# Data Contracts and Feature Interfaces

## Why this matters

A model can be trained successfully on data that is malformed, inconsistent or impossible to obtain at prediction time. A feature column may silently change from kilometres to miles, a target may contain unexpected values, or duplicated records may inflate the training sample.

An ML project needs explicit **data contracts**: rules that define the shape and meaning of the records accepted by each stage. These contracts do not replace statistical exploration or full data quality engineering. They give the code a clear boundary and make important assumptions testable.

This lesson concentrates on the interfaces inside a model-development project. Feature engineering concepts and leakage-safe scikit-learn preprocessing pipelines were introduced earlier; here the focus is on validation before a record reaches those components.

## Learning objectives

- Explain the role of a data contract in an ML project.
- Validate required columns, types, missing values and ranges.
- Separate identifiers, features and labels.
- Check feature availability against the prediction moment.
- Design a feature function with an explicit input and output.
- Decide what should happen when a contract is violated.

## Prerequisites

You should know pandas DataFrames, feature and target separation, missing values and train/test splits.

## Contracts belong at boundaries

A contract is a set of assumptions that can be checked at a boundary. For a tabular classification task, it may specify:

- Required input columns and their meaning.
- Permitted types and units.
- Which fields may be missing.
- Valid ranges or allowed categories.
- A unique record identifier.
- Which column is the target and its allowed values.
- The prediction timestamp and feature availability rules.
- The model-ready feature columns in a stable order.

![Data contracts validate raw records before feature construction and model fitting.](./03-contract-at-project-boundaries.svg)

Do not confuse a schema check with a complete quality check. A column can have the correct type and still contain incorrect values. A dataset can pass every structural check and still be unrepresentative, biased or unsuitable for the task.

## Validate raw records before model logic

The following example validates an order table. It checks required fields, duplicate identifiers, valid target labels, missingness and non-negative distances. It also verifies that every feature timestamp is no later than the prediction timestamp.

Install the dependencies:

```bash
python -m pip install pandas numpy
```

```python
import numpy as np
import pandas as pd

REQUIRED_COLUMNS = {
    "order_id",
    "prediction_time",
    "distance_km",
    "order_hour",
    "late_label",
    "distance_recorded_at",
}

def validate_order_records(frame: pd.DataFrame) -> None:
    missing_columns = REQUIRED_COLUMNS - set(frame.columns)
    if missing_columns:
        raise ValueError(
            f"Missing required columns: {sorted(missing_columns)}"
        )

    if frame.empty:
        raise ValueError("The dataset contains no records.")

    if frame["order_id"].isna().any():
        raise ValueError("order_id cannot be missing.")
    if frame["order_id"].duplicated().any():
        raise ValueError("order_id must be unique in this snapshot.")

    if frame["late_label"].isna().any():
        raise ValueError("Target labels cannot be missing.")
    if not set(frame["late_label"].unique()).issubset({0, 1}):
        raise ValueError("late_label must contain only 0 or 1.")

    if frame["distance_km"].isna().any():
        raise ValueError("distance_km is required by this contract.")
    if (frame["distance_km"] < 0).any():
        raise ValueError("distance_km cannot be negative.")
    if not np.isfinite(frame["distance_km"].to_numpy(dtype=float)).all():
        raise ValueError("distance_km must be finite.")
    if not pd.api.types.is_integer_dtype(frame["order_hour"]):
        raise ValueError("order_hour must contain integers.")
    if not frame["order_hour"].between(0, 23).all():
        raise ValueError("order_hour must be between 0 and 23.")

    prediction_time = pd.to_datetime(
        frame["prediction_time"], utc=True, errors="raise"
    )
    distance_time = pd.to_datetime(
        frame["distance_recorded_at"], utc=True, errors="raise"
    )
    future_features = distance_time > prediction_time
    if future_features.any():
        rows = frame.loc[future_features, "order_id"].tolist()
        raise ValueError(
            f"distance_km was recorded after prediction time for: {rows}"
        )

records = pd.DataFrame({
    "order_id": ["A-100", "A-101", "A-102"],
    "prediction_time": [
        "2026-04-01T10:00:00Z",
        "2026-04-01T10:05:00Z",
        "2026-04-01T10:10:00Z",
    ],
    "distance_km": [3.2, 8.1, 5.4],
    "order_hour": [10, 10, 10],
    "late_label": [0, 1, 0],
    "distance_recorded_at": [
        "2026-04-01T09:59:10Z",
        "2026-04-01T10:04:00Z",
        "2026-04-01T10:09:20Z",
    ],
})
validate_order_records(records)
print("Contract passed for", len(records), "records.")
```

The validator rejects a future-dated feature even if its numerical value looks reasonable. Add tests for timezone assumptions, stale values and unit conversions where those risks exist. Do not silently coerce invalid values into apparently valid records without recording the rule.

## Separate identifiers, inputs and target

Identifiers help trace records but normally should not be passed to a model as predictive features. A unique order ID can accidentally encode time, location or a data-collection process. Keep identifiers for audits and joins, but explicitly select the feature columns.

A target field should be created using a documented label definition and removed from model inputs. Avoid automatically selecting “all columns except ID” because a new outcome or post-decision field could silently enter the model.

![Identifiers, targets and features have different roles and should be separated deliberately.](./03-record-fields-roles.svg)

## Make feature interfaces explicit

A feature builder should accept a documented record structure and return a predictable table. For a small example, it could derive a distance band or weekday from approved input fields. It should not read an undisclosed global DataFrame or consult the target.

```python
import pandas as pd

FEATURE_COLUMNS = [
    "distance_km",
    "order_hour",
    "is_peak_period",
]

def build_model_features(records: pd.DataFrame) -> pd.DataFrame:
    required = {"distance_km", "order_hour"}
    missing = required - set(records.columns)
    if missing:
        raise ValueError(f"Missing feature inputs: {sorted(missing)}")
    if not pd.api.types.is_integer_dtype(records["order_hour"]):
        raise ValueError("order_hour must contain integers.")
    if not records["order_hour"].between(0, 23).all():
        raise ValueError("order_hour must be between 0 and 23.")

    features = pd.DataFrame(index=records.index)
    features["distance_km"] = records["distance_km"].astype(float)
    features["order_hour"] = records["order_hour"].astype(int)
    features["is_peak_period"] = (
        records["order_hour"].between(7, 10)
        | records["order_hour"].between(16, 19)
    ).astype(int)

    return features.loc[:, FEATURE_COLUMNS]

feature_table = build_model_features(records)
print(feature_table.head())
```

A good interface has a fixed column order, documented units and explicit failure behaviour. In a larger project, place the contract and feature-builder tests alongside the modules that implement them.

## Fail loudly or apply an approved repair

There is no universal policy for invalid records. A missing optional category may be handled by a trained imputer; a negative distance may indicate corrupted source data; a future-dated feature may indicate a serious leakage problem. The response should be decided and documented for each field.

Use clear exceptions during model development when an assumption is violated. If a project later supports an approved repair or quarantine process, record counts, reasons and the resulting dataset version. Avoid silent row drops, arbitrary clipping or broad exception handling that hides an upstream defect.

## Common mistakes

- Treating correct column names as proof of data quality.
- Passing identifiers or target-derived fields into model features.
- Ignoring feature timestamps and units.
- Allowing a feature builder to read global data or hidden state.
- Silently dropping invalid records without recording how many and why.
- Changing feature order or meaning without updating the contract.

## Practical exercise

Extend the validator to check that `order_hour` is an integer from 0 through 23 and that all distances use kilometres. Add a test case with a duplicate ID and another with a feature timestamp after the prediction moment. Confirm that each invalid dataset fails with an informative error.

## Knowledge check

1. What is a data contract?
2. Why should identifiers normally be kept separate from model features?
3. How can a feature timestamp reveal target leakage?
4. What makes a feature-builder interface predictable?
5. Why is silently dropping invalid rows risky?

## Summary

Data contracts make assumptions explicit at project boundaries. They validate structure, field meaning, ranges and time availability before records reach model logic. Separate IDs, features and targets, make feature interfaces stable, and define whether invalid input should fail, be quarantined or be repaired under an approved rule.

## Further reading

- pandas User Guide — data structures, missing data and validation operations.
- Great Expectations documentation — examples of declarative data expectations.
- Chip Huyen, *Designing Machine Learning Systems* — data distributions and data quality.
