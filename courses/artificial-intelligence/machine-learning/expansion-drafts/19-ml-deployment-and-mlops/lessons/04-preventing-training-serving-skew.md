---
lesson_id: MACHINE-LEARNING-EXP19-L04
title: "Preventing Training–Serving Skew"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 4
tags: "training-serving-skew,feature-parity,preprocessing,feature-schema,parity-tests"
---

# Preventing Training–Serving Skew

## Why this matters

A model may perform well during evaluation and behave differently after deployment because the serving path prepares inputs differently from the training path. One system may encode a category differently, use a different unit, calculate a time window from another timezone or omit a transformation that the training notebook applied.

This mismatch is called **training–serving skew**. It is not necessarily caused by a change in the model. It can arise because two code paths implement different definitions of the same feature.

The strongest first defence is to reuse the fitted preprocessing pipeline and keep feature construction shared, versioned and testable. This lesson turns that principle into concrete checks.

## Learning objectives

- Explain training–serving skew and its common causes.
- Distinguish preprocessing fitted on training data from transformations applied at inference.
- Package fitted preprocessing with the estimator.
- Maintain a shared feature schema and ordering.
- Write parity tests for batch and API prediction paths.
- Identify time-dependent and online-data risks that need separate controls.

## Prerequisites

You should understand scikit-learn pipelines, preprocessing, train/test leakage, API input validation and batch inference. Lessons 2 and 3 provide the serving interfaces used here.

## Two code paths, one meaning

A model receives a numeric matrix, but a production client may submit a JSON object or a CSV row. Both inputs must be mapped to the same feature names, units, order, missing-value policy and transformations.

A fragile design duplicates the same preparation logic in a notebook, a batch script and an API. Those copies can drift independently. A more reliable design makes the feature builder and fitted pipeline shared components, then tests that each caller produces the same model input and output for a golden set of records.

![Training and serving paths should converge on the same feature schema and fitted preprocessing pipeline.](./04-shared-feature-path.svg)

## Fit once, transform consistently

A fitted scikit-learn Pipeline can contain imputers, encoders, scalers and the final estimator. Fit it using only the training data. At prediction time, call the fitted pipeline's prediction method; do not calculate new medians, category vocabularies or scaling statistics from the incoming request.

This is the same leakage-safe principle from earlier chapters applied to deployment: inference uses learned transformations, but does not refit them.

~~~python
import numpy as np
import pandas as pd
from sklearn.datasets import make_classification
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

FEATURES = [
    "complexity",
    "required_documents",
    "previous_contacts",
]

X, y = make_classification(
    n_samples=900,
    n_features=3,
    n_informative=3,
    n_redundant=0,
    random_state=51,
)
training = pd.DataFrame(X, columns=FEATURES)

model = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    LogisticRegression(max_iter=1200, random_state=51),
)
model.fit(training, y)

def prepare_features(records: pd.DataFrame) -> pd.DataFrame:
    missing = set(FEATURES) - set(records.columns)
    if missing:
        raise ValueError(f"Missing feature columns: {sorted(missing)}")
    prepared = records.loc[:, FEATURES].copy()
    values = prepared.to_numpy(dtype=float)
    if not np.isfinite(values[~np.isnan(values)]).all():
        raise ValueError("Features contain infinite values.")
    return prepared

def predict_records(records: pd.DataFrame) -> np.ndarray:
    prepared = prepare_features(records)
    return model.predict_proba(prepared)[:, 1]

sample = training.iloc[:8].copy()
print(np.round(predict_records(sample), 3))
~~~

The same prepare_features and predict_records functions can be imported by a batch worker and used by an API endpoint. A caller should not invent a second scaler or reorder columns independently.

## Keep a golden prediction fixture

A **golden fixture** is a small, versioned set of representative inputs with known expected behaviour. It can be used to check that a model bundle and inference interface have not changed unexpectedly.

Do not demand bit-for-bit equality if the model runtime has known numerical differences. Choose tolerances that are justified by the application and record the model version, runtime and fixture version.

~~~python
import numpy as np
import pandas as pd

golden_records = pd.DataFrame({
    "complexity": [0.2, -1.0, 1.4],
    "required_documents": [0.5, 0.0, -0.7],
    "previous_contacts": [1.0, 2.0, 0.0],
})

expected = predict_records(golden_records)
actual_from_batch = predict_records(golden_records.copy())
actual_from_api_adapter = predict_records(
    pd.DataFrame(golden_records.to_dict(orient="records"))
)

assert np.allclose(expected, actual_from_batch, rtol=1e-7, atol=1e-9)
assert np.allclose(expected, actual_from_api_adapter, rtol=1e-7, atol=1e-9)
print("Golden fixture parity: PASS")
~~~

This example checks two callers that share the exact same function. A full project should also test the real API endpoint and batch command through their public interfaces, not only the low-level prediction helper.

## Feature contracts must include meaning

A feature's name and type are not enough. If training expects distance in kilometres but serving sends miles, both inputs may be floats and yet represent different values. If training derives an hour in a fixed timezone but serving uses the host's local timezone, the same timestamp can map to different categories.

Document:
- Feature name, type, units and valid range.
- How the feature is derived and from which source.
- What event timestamp determines its value.
- How missing or late-arriving information is treated.
- Which version of the feature definition is used.

![Feature parity includes names, types, units, time semantics and fitted transformations.](./04-feature-parity-checklist.svg)

For time-dependent features, the system needs an as-of rule: only information available at the prediction moment may be used. A value that arrives later must not be backfilled into a historical prediction as though it had been known at the time.

## Detect skew through targeted tests

A small parity test suite should cover:
- Feature ordering and column names.
- Missing and extra fields.
- Numeric bounds and units.
- Categorical values and unseen categories where relevant.
- Timestamp, timezone and time-window boundaries.
- Golden prediction outputs for selected inputs.
- Behaviour after loading the saved model artifact.

A parity test cannot prove that incoming production data have the same distribution as training data. Distribution shift and model decay require separate monitoring, which are covered in the MLOps course.

## Common mistakes

- Reimplementing preprocessing separately in training, batch and API code.
- Refitting a scaler or imputer on individual inference requests.
- Assuming matching column names prove matching units or meaning.
- Forgetting timezone and event-time semantics.
- Comparing only a final class label and ignoring changed probabilities.
- Treating parity tests as a substitute for production drift monitoring.

## Practical exercise

Change the order of the feature columns in an input record and confirm that the feature adapter restores the documented order. Then deliberately convert one feature from its documented unit to another without conversion. Explain why a schema-only test would not catch this error and add a unit-level check to the contract.

## Knowledge check

1. What is training–serving skew?
2. Why should preprocessing statistics not be fitted on an inference request?
3. What does a golden fixture test?
4. Why do feature units and timestamps belong in the contract?
5. How is feature parity testing different from monitoring distribution drift?

## Summary

Training–serving skew occurs when the deployed feature path does not reproduce the meaning and transformations used during training. Reuse fitted pipelines, share feature interfaces, document units and time semantics, and test both the schema and predictions with golden fixtures. Parity is necessary, but does not replace monitoring live data.

## Further reading

- scikit-learn documentation — Pipeline and preprocessing.
- Google, Rules of Machine Learning — training-serving skew.
- Chip Huyen, Designing Machine Learning Systems — feature engineering and data distribution issues.
