---
lesson_id: MACHINE-LEARNING-EXP18-L07
title: "Capstone: Deliver a Tested End-to-End ML Project"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 90
order: 7
tags: "capstone,end-to-end-project,model-engineering,release-handoff"
---

# Capstone: Deliver a Tested End-to-End ML Project

## Why this matters

A machine-learning project is more than a notebook that prints a score. A useful engineering deliverable has a defined prediction task, understandable source structure, checked input data, explicit experiment settings, evaluation evidence, tests and a reusable inference artifact.

This capstone brings the chapter together. You will build a small classification project from a written contract to a locally reusable model bundle. The objective is not to deploy a service. It is to produce an engineered model-development deliverable that another team can inspect and hand over to the MLOps stage.

## Learning objectives

By the end of the capstone, you should be able to:

- Translate a prediction contract into a small project plan.
- Organise a project into modules and generated artifacts.
- Validate the dataset and separate inputs from the target.
- Train a model using named configuration and a held-out evaluation set.
- Test model and inference contracts.
- Package a fitted pipeline with metadata.
- Prepare a clear handoff to a production/MLOps team.

## Prerequisites

You should have completed Lessons 1–6 and understand classification, train/test splitting, scikit-learn pipelines, pandas, pytest and model persistence.

## Project brief

Build a demonstration model that predicts whether a synthetic service request will require extended handling. The dataset is generated locally and contains three numeric features:

- Request complexity.
- Number of required documents.
- Previous contact count.

The binary label represents extended handling in the synthetic data generator. It is not a real operational target and must not be interpreted as evidence about any actual customer group.

The project must produce:
1. A written prediction contract.
2. A clear project structure.
3. A validated dataset and explicit feature list.
4. A configured training run with a fixed split seed.
5. Evaluation metrics that are written to a report.
6. A serialised pipeline with metadata.
7. Tests for input validation and prediction output.
8. A handoff note stating limitations and what MLOps must still implement.

![The capstone joins project contracts, code modules, model evaluation, tests and a reusable artifact.](./07-end-to-end-project-deliverable.svg)

## Suggested project structure

```text
service-risk/
├── README.md
├── pyproject.toml
├── configs/
│   └── baseline.json
├── src/
│   └── service_risk/
│       ├── __init__.py
│       ├── contracts.py
│       ├── data.py
│       ├── training.py
│       └── inference.py
├── tests/
│   ├── test_contracts.py
│   └── test_inference.py
├── artifacts/
│   └── service_risk.joblib
└── reports/
    └── evaluation.json
```

The code below is a compact single-file capstone runner so it can be executed without creating multiple modules first. After it works, move each responsibility into the project structure above.

## Run the integrated project

Install:

```bash
python -m pip install numpy pandas scikit-learn joblib
```

Save as `build_project.py`:

```python
from pathlib import Path
from datetime import datetime, timezone
import json

import joblib
import numpy as np
import pandas as pd
from sklearn.datasets import make_classification
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    average_precision_score,
    balanced_accuracy_score,
    classification_report,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

CONFIG = {
    "random_state": 27,
    "test_size": 0.25,
    "threshold": 0.50,
    "model_version": "0.1.0",
    "feature_columns": [
        "complexity",
        "required_documents",
        "previous_contacts",
    ],
}
TARGET = "extended_handling"

def make_dataset(seed: int) -> pd.DataFrame:
    X, y = make_classification(
        n_samples=1800,
        n_features=3,
        n_informative=3,
        n_redundant=0,
        weights=[0.72, 0.28],
        class_sep=0.85,
        random_state=seed,
    )
    frame = pd.DataFrame(X, columns=CONFIG["feature_columns"])
    frame[TARGET] = y
    frame["record_id"] = [f"REQ-{i:05d}" for i in range(len(frame))]
    return frame

def validate_dataset(frame: pd.DataFrame) -> None:
    required = set(CONFIG["feature_columns"]) | {TARGET, "record_id"}
    missing = required - set(frame.columns)
    if missing:
        raise ValueError(f"Missing fields: {sorted(missing)}")
    if frame.empty:
        raise ValueError("Dataset is empty.")
    if frame["record_id"].isna().any() or frame["record_id"].duplicated().any():
        raise ValueError("record_id must be present and unique.")
    if not set(frame[TARGET].unique()).issubset({0, 1}):
        raise ValueError("Target must be binary.")
    values = frame[CONFIG["feature_columns"]].to_numpy(dtype=float)
    if not np.isfinite(values).all():
        raise ValueError("Features must be finite.")

def build_model(seed: int):
    return make_pipeline(
        SimpleImputer(strategy="median"),
        StandardScaler(),
        LogisticRegression(max_iter=1500, random_state=seed),
    )

def predict_records(bundle: dict, frame: pd.DataFrame) -> pd.DataFrame:
    features = bundle["feature_columns"]
    missing = set(features) - set(frame.columns)
    if missing:
        raise ValueError(f"Missing input features: {sorted(missing)}")
    values = frame[features].to_numpy(dtype=float)
    if not np.isfinite(values).all():
        raise ValueError("Inference features must be finite.")

    probability = bundle["model"].predict_proba(frame[features])[:, 1]
    return pd.DataFrame({
        "record_id": frame["record_id"].to_numpy(),
        "extended_handling_probability": probability,
        "predicted_extended_handling": (
            probability >= bundle["threshold"]
        ).astype(int),
    })

def main():
    seed = int(CONFIG["random_state"])
    frame = make_dataset(seed)
    validate_dataset(frame)

    features = CONFIG["feature_columns"]
    X = frame[features]
    y = frame[TARGET]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=float(CONFIG["test_size"]),
        stratify=y,
        random_state=seed,
    )

    model = build_model(seed)
    model.fit(X_train, y_train)
    probability = model.predict_proba(X_test)[:, 1]
    prediction = (probability >= CONFIG["threshold"]).astype(int)

    evaluation = {
        "balanced_accuracy": float(
            balanced_accuracy_score(y_test, prediction)
        ),
        "average_precision": float(
            average_precision_score(y_test, probability)
        ),
        "test_rows": int(len(y_test)),
        "classification_report": classification_report(
            y_test, prediction, output_dict=True, zero_division=0
        ),
    }

    bundle = {
        "model": model,
        "model_version": CONFIG["model_version"],
        "feature_columns": features,
        "threshold": float(CONFIG["threshold"]),
        "target": TARGET,
    }

    output_root = Path("artifacts")
    report_root = Path("reports")
    output_root.mkdir(parents=True, exist_ok=True)
    report_root.mkdir(parents=True, exist_ok=True)

    model_path = output_root / "service_risk.joblib"
    joblib.dump(bundle, model_path)

    manifest = {
        "created_at_utc": datetime.now(timezone.utc).isoformat(),
        "config": CONFIG,
        "evaluation": evaluation,
        "artifact": str(model_path),
        "limitations": [
            "Synthetic teaching dataset only.",
            "No real-world deployment approval.",
            "Threshold requires a decision-cost justification.",
        ],
    }
    (report_root / "evaluation.json").write_text(
        json.dumps(manifest, indent=2),
        encoding="utf-8",
    )

    # Verify the saved artifact by loading it again.
    loaded = joblib.load(model_path)
    preview = frame.iloc[:8].copy()
    output = predict_records(loaded, preview)
    assert len(output) == len(preview)
    assert output["extended_handling_probability"].between(0, 1).all()

    print("Evaluation:", {
        key: round(value, 3)
        for key, value in evaluation.items()
        if isinstance(value, float)
    })
    print("Saved model:", model_path)
    print("Saved report:", report_root / "evaluation.json")
    print("Reloaded inference contract: PASS")
    print(output.head().to_string(index=False))

if __name__ == "__main__":
    main()
```

Run the project:

```bash
python build_project.py
```

The exact metric values depend on the fixed synthetic generator and library versions. The important result is that the project produces a model artifact, a machine-readable report and a separate inference result after reloading the saved bundle.

## Verify the deliverable

Use the following review checklist.

| Area | Evidence required |
|---|---|
| Problem | Prediction contract with unit, target, prediction moment and intended decision |
| Data | Source or generator, schema, target definition and validation results |
| Code | Reusable functions and clear module boundaries |
| Configuration | Named settings and effective configuration recorded |
| Evaluation | Held-out metrics, split details, baseline and limitations |
| Tests | Contract tests, transformation tests and inference output checks |
| Artifact | Saved complete pipeline, metadata and reload parity |
| Documentation | Setup, run commands, outputs and known limitations |
| Ownership | Named person/team responsible for the next stage |

A score alone is not a release decision. A review packet should explain whether the model is fit for its stated purpose and where evidence is still missing.

## Handoff to MLOps

The capstone ends with a local model-development artifact. The next team should receive:
- The prediction contract and approved intended use.
- The model bundle and its exact input/output schema.
- The training configuration, code revision and dataset snapshot identifier.
- The evaluation report, baseline and known failure modes.
- Package versions and the command needed to reproduce the build.
- The test suite and serialization-parity result.
- Known limitations and any unresolved decisions.

The MLOps work that follows is different: versioning and lineage, orchestrated training, serving patterns, production monitoring, retraining, system-level testing, release gates and rollback. Do not claim those capabilities exist merely because a local Python artifact can be loaded.

![The local ML engineering deliverable is handed to MLOps for production integration, serving and operation.](./07-ml-project-to-mlops-handoff.svg)

## Common mistakes

- Delivering a notebook without an executable project entry point.
- Omitting the prediction contract or target definition.
- Reporting training metrics as final evaluation.
- Saving a model without fitted preprocessing or metadata.
- Testing only that a file exists rather than reloading and using it.
- Calling a local artifact a production deployment.
- Hiding limitations because the synthetic example has a strong score.

## Practical exercise

Turn the single-file runner into the suggested module structure. Add at least three tests: invalid dataset rejection, deterministic feature order and inference probability bounds. Re-run the project from a clean environment. Write a README that lets another learner reproduce the artifact and identify exactly what remains for MLOps.

## Knowledge check

1. What must be included in a local ML engineering deliverable?
2. Why does the capstone save both a model bundle and an evaluation report?
3. What should be checked after reloading the artifact?
4. Which details should accompany the handoff to MLOps?
5. Why is a local inference component not equivalent to a deployed model service?

## Summary

An end-to-end ML engineering project links a defined prediction contract to maintainable code, validated data, explicit configuration, evaluation evidence, tests and a reusable model artifact. The capstone produces a handoff-ready local deliverable. Production deployment and operation remain a distinct next stage.

## Further reading

- scikit-learn documentation — pipelines, model evaluation and persistence.
- Python Packaging User Guide — project structure and packaging.
- Chip Huyen, *Designing Machine Learning Systems* — the transition from model development to production systems.
