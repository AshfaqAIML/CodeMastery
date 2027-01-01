---
lesson_id: MACHINE-LEARNING-EXP18-L06
title: "Packaging a Reusable Inference Component"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 65
order: 6
tags: "model-serialization,joblib,inference-interface,artifact,model-bundle"
---

# Packaging a Reusable Inference Component

## Why this matters

A model that works only in the training notebook is not yet a reusable project component. Another script or teammate needs a clear way to load the fitted model, provide valid records and receive predictions in a documented format.

An **inference component** is the part of the project that accepts new examples and applies the already fitted transformations and model. Packaging it means preserving the complete fitted object and its interface so that a separate process can use it consistently.

This lesson stops at a local, reusable Python artifact. It does not deploy an API, choose a serving architecture or create online infrastructure; those are MLOps topics.

## Learning objectives

- Explain why the complete fitted preprocessing-and-model pipeline must be saved.
- Define a stable inference input and output contract.
- Save and reload a model bundle using joblib.
- Verify prediction parity after serialization.
- Record model metadata and dependency information.
- Identify serialization security and compatibility risks.

## Prerequisites

You should understand scikit-learn pipelines, pandas DataFrames, model fitting and basic file handling.

## Save the complete fitted pipeline

A common mistake is to save only the final estimator while forgetting the imputer, encoder, scaler or feature transformations it expects. If the training pipeline includes learned preprocessing, the reusable inference artifact should contain those fitted steps as well.

A clear local bundle can contain:
- The fitted preprocessing-and-model pipeline.
- A version identifier.
- The ordered input feature list and expected types.
- The output definition.
- The training configuration identifier.
- Package and code revision information.
- The evaluation report location.

![The local model bundle preserves the fitted preprocessing steps, estimator and inference contract together.](./06-model-bundle-contents.svg)

## Create a small reusable inference interface

The code below defines a pipeline, trains it on synthetic data, saves it and provides one function for scoring a batch of new rows. It keeps the input and output schemas explicit.

Install:

```bash
python -m pip install numpy pandas scikit-learn joblib
```

```python
from pathlib import Path
import json

import joblib
import numpy as np
import pandas as pd
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

FEATURES = ["distance_km", "order_hour", "recent_orders"]
MODEL_VERSION = "0.1.0"

def validate_inference_input(records: pd.DataFrame) -> None:
    missing = set(FEATURES) - set(records.columns)
    if missing:
        raise ValueError(f"Missing input features: {sorted(missing)}")
    if records.empty:
        raise ValueError("At least one record is required.")
    if records[FEATURES].isna().any().any():
        raise ValueError("Input features cannot contain missing values.")
    if not np.isfinite(records[FEATURES].to_numpy(dtype=float)).all():
        raise ValueError("Input features must be finite.")
    if (records["distance_km"] < 0).any():
        raise ValueError("distance_km must be non-negative.")
    if not records["order_hour"].between(0, 23).all():
        raise ValueError("order_hour must be between 0 and 23.")

def predict_records(bundle: dict, records: pd.DataFrame) -> pd.DataFrame:
    validate_inference_input(records)
    model = bundle["model"]
    probability = model.predict_proba(records[FEATURES])[:, 1]
    return pd.DataFrame({
        "late_probability": probability,
        "predicted_late": (probability >= bundle["threshold"]).astype(int),
    }, index=records.index)

X, y = make_classification(
    n_samples=900,
    n_features=3,
    n_informative=3,
    n_redundant=0,
    random_state=19,
)
training = pd.DataFrame(X, columns=FEATURES)
model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1500, random_state=19),
)
model.fit(training, y)

bundle = {
    "model": model,
    "model_version": MODEL_VERSION,
    "feature_columns": FEATURES,
    "threshold": 0.5,
}
artifact_path = Path("artifacts/delivery_model.joblib")
artifact_path.parent.mkdir(parents=True, exist_ok=True)
joblib.dump(bundle, artifact_path)

# Reload the exact saved artifact before a separate prediction call.
loaded_bundle = joblib.load(artifact_path)
new_records = training.iloc[:5].copy()
predictions = predict_records(loaded_bundle, new_records)

print("Model version:", loaded_bundle["model_version"])
print(predictions.to_string(index=False))
```

This example assumes the training feature table and inference records have the same documented columns and meanings. In a real project, feature transformation should be fitted and saved with the model when it is part of the training procedure. The model bundle should not rely on the caller to repeat an undocumented scaling or encoding step.

## Verify the saved artifact

A saved model should be loaded in a clean process and tested through the public inference function. Compare predictions before and after saving on a fixed fixture. Allow a small numerical tolerance where appropriate.

```python
import numpy as np
import joblib

before = bundle["model"].predict_proba(new_records[FEATURES])[:, 1]
after_bundle = joblib.load(artifact_path)
after = after_bundle["model"].predict_proba(
    new_records[after_bundle["feature_columns"]]
)[:, 1]

assert np.allclose(before, after, rtol=1e-7, atol=1e-9)
assert len(after) == len(new_records)
assert np.isfinite(after).all()
print("Serialization parity: PASS")
```

If this check fails, investigate package-version differences, missing preprocessing, feature order, data types, random state and the actual artifact path.

![A serialized artifact is not accepted until a fresh load passes the same inference contract.](./06-save-load-parity-check.svg)

## Metadata is part of the artifact handoff

Keep a small metadata file next to the model bundle. Record:
- Model name, version and creation date.
- Input feature names, order, units and expected types.
- Output field definitions and threshold.
- Dataset snapshot and training configuration identifiers.
- Source-code revision and library versions.
- Evaluation report and known limitations.
- Intended and out-of-scope use.

The metadata does not replace the model card or experiment record, but it prevents a file named `model.joblib` from becoming an unexplained binary.

## Security and compatibility

Joblib and pickle-based formats can execute arbitrary code when loading a malicious artifact. Only load model files from trusted sources with verified integrity. Do not accept user uploads and immediately pass them to `joblib.load`.

Serialized estimators may also depend on specific Python and library versions. Record the environment and test loading under the target supported versions. If long-term portability is important, evaluate an interchange format such as ONNX where the estimator and operations are supported, and still test numerical and behavioural parity.

## Keep the inference contract stable

A caller should know:
- Which feature columns are required.
- Whether extra columns are ignored or rejected.
- How missing, non-finite and out-of-range values are handled.
- What each prediction field means.
- Whether probabilities are calibrated and what threshold is applied.
- How record IDs are carried into the result when needed.

Do not expose a raw class label without explaining the threshold or the intended use of the output. A probability is not automatically calibrated simply because it lies between zero and one.

## Common mistakes

- Saving only the final estimator and losing fitted preprocessing.
- Depending on undocumented feature order or units.
- Failing to test the saved artifact in a fresh process.
- Loading serialized models from untrusted sources.
- Omitting model, data and environment metadata.
- Treating local serialization as a deployed serving system.

## Practical exercise

Extend the bundle with an explicit output schema and configuration ID. Add a test that passes the wrong feature order and one that includes an infinite value. Confirm that the inference contract responds clearly. Then reload the artifact in a new Python process and verify prediction parity on a fixed sample.

## Knowledge check

1. Why should fitted preprocessing be saved with the estimator?
2. What is an inference contract?
3. Why test the model after serialization?
4. What is the security risk of loading an untrusted pickle-based artifact?
5. Why does local inference packaging not equal production deployment?

## Summary

A reusable model component needs a complete fitted artifact, a stable input/output contract and enough metadata to identify its assumptions. Save preprocessing with the estimator, test a fresh load, protect serialized files and document dependency compatibility. This is the handoff object that later MLOps work can serve and operate.

## Further reading

- joblib documentation — persistence utilities.
- scikit-learn documentation — model persistence and version compatibility.
- ONNX documentation — model interchange and supported operators.
