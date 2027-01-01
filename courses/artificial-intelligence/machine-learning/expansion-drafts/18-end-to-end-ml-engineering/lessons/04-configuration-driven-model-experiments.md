---
lesson_id: MACHINE-LEARNING-EXP18-L04
title: "Configuration-Driven Model Experiments"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 4
tags: "configuration,experiment-design,cli,hyperparameters,reproducibility"
---

# Configuration-Driven Model Experiments

## Why this matters

A training script often starts with a few constants near the top of a file. As the project grows, settings become scattered across notebooks, helper functions and command-line snippets. One run uses a different split seed, another changes a model parameter, and the team later cannot tell which settings produced a saved result.

Configuration-driven experiments move changeable settings into a named, validated configuration. The training code reads those settings rather than hiding them in implementation details. This makes a model run easier to review, reproduce and compare.

This lesson focuses on configuration as a software design practice. It does not teach tracking servers, workflow orchestrators or experiment dashboards; those belong to MLOps.

## Learning objectives

- Distinguish configuration from core model logic.
- Place important experiment settings in a readable configuration file.
- Parse and validate configuration before fitting a model.
- Use a command-line entry point to select a configuration.
- Record the effective settings with the run output.
- Avoid unsafe or ambiguous configuration behaviour.

## Prerequisites

You should understand Python functions, dictionaries, JSON, scikit-learn estimators and train/test splitting.

## Keep settings separate from implementation

A configuration may contain:
- Dataset location or an approved dataset identifier.
- Target and feature names.
- Split proportion and random seed.
- Model family and its permitted parameters.
- Evaluation metric and decision threshold.
- Output directory and report name.

A configuration should not contain executable Python code. Do not use unrestricted `eval`, dynamic imports or arbitrary object constructors to turn text into code. Prefer a small, explicit set of allowed model names and parameters.

![A configuration file supplies validated settings to a training workflow without changing its core logic.](./04-config-to-run-flow.svg)

## Create a readable configuration

A simple JSON file can be versioned next to the project code:

```json
{
  "model": "logistic_regression",
  "test_size": 0.25,
  "random_state": 42,
  "max_iter": 1500,
  "C": 1.0,
  "threshold": 0.5,
  "output_dir": "artifacts/run-001"
}
```

The file names a particular run setup. It should be reviewed like code, especially when a parameter changes the target, population or decision rule.

## Parse and validate before training

The example below accepts a JSON configuration from the command line, checks ranges and chooses from a fixed allow-list of model families. It then trains a classifier on a synthetic dataset and writes the effective settings and evaluation score into a run manifest.

Install:

```bash
python -m pip install numpy scikit-learn
```

Save as `run_experiment.py`:

```python
import argparse
import json
from pathlib import Path

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

def load_config(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as handle:
        config = json.load(handle)

    required = {
        "model", "test_size", "random_state",
        "threshold", "output_dir",
    }
    missing = required - set(config)
    if missing:
        raise ValueError(f"Missing config keys: {sorted(missing)}")

    if not 0.1 <= float(config["test_size"]) <= 0.5:
        raise ValueError("test_size must be between 0.1 and 0.5.")
    if not 0.0 < float(config["threshold"]) < 1.0:
        raise ValueError("threshold must be between 0 and 1.")
    if int(config["random_state"]) < 0:
        raise ValueError("random_state must be non-negative.")

    return config

def build_model(config: dict):
    name = config["model"]
    if name == "logistic_regression":
        return make_pipeline(
            StandardScaler(),
            LogisticRegression(
                C=float(config.get("C", 1.0)),
                max_iter=int(config.get("max_iter", 1500)),
                random_state=int(config["random_state"]),
            ),
        )
    if name == "random_forest":
        return RandomForestClassifier(
            n_estimators=int(config.get("n_estimators", 200)),
            min_samples_leaf=int(config.get("min_samples_leaf", 2)),
            random_state=int(config["random_state"]),
            n_jobs=-1,
        )
    raise ValueError(f"Unsupported model: {name}")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, required=True)
    args = parser.parse_args()

    config = load_config(args.config)
    X, y = make_classification(
        n_samples=1600,
        n_features=12,
        n_informative=6,
        weights=[0.78, 0.22],
        random_state=int(config["random_state"]),
    )
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=float(config["test_size"]),
        stratify=y,
        random_state=int(config["random_state"]),
    )

    model = build_model(config)
    model.fit(X_train, y_train)
    probabilities = model.predict_proba(X_test)[:, 1]
    predictions = (probabilities >= float(config["threshold"])).astype(int)
    score = balanced_accuracy_score(y_test, predictions)

    output_dir = Path(config["output_dir"])
    output_dir.mkdir(parents=True, exist_ok=True)
    manifest = {
        "effective_config": config,
        "balanced_accuracy": float(score),
        "train_rows": int(len(y_train)),
        "test_rows": int(len(y_test)),
    }
    (output_dir / "run_manifest.json").write_text(
        json.dumps(manifest, indent=2),
        encoding="utf-8",
    )
    print(json.dumps(manifest, indent=2))

if __name__ == "__main__":
    main()
```

Run it with:

```bash
python run_experiment.py --config configs/baseline.json
```

This script uses generated data so the example is self-contained. In a real project, the dataset snapshot and target definition must also be identified in the run manifest. A random seed alone does not make a run reproducible if the underlying data, library versions or code change.

## Configuration should be validated, not trusted

A JSON parser checks whether the file is valid JSON; it does not check whether the choices make sense. Validate:
- Required keys and allowed model names.
- Numeric ranges and integer-only fields.
- Compatible parameter combinations.
- Existing input paths and safe output locations.
- Feature and target names against the dataset contract.
- Whether the requested run would overwrite an earlier result.

Prefer failing before a long training run over silently substituting a default that changes the experiment.

![Configuration validation catches missing or unsafe settings before an experiment consumes time and compute.](./04-validation-before-training.svg)

## Record effective settings

The configuration file is the requested setup. The effective run record should capture what the program actually used after defaults and validation. Include the code revision, data snapshot identifier, package versions, split strategy, model parameters, threshold and key metrics when those values are available.

Do not rewrite a historical configuration to describe a newer experiment. Create a new named run configuration or save a copy of the effective configuration with its results.

## Common mistakes

- Scattering important settings through notebooks and source files.
- Using unsafe dynamic execution to construct arbitrary Python objects.
- Accepting invalid parameter values until a model throws a distant error.
- Recording only a seed and calling the run fully reproducible.
- Overwriting earlier results without warning.
- Changing a configuration without recording the effective values used.

## Practical exercise

Add a configuration field for a class weight strategy. Accept only `null` or `"balanced"` and reject any other value. Run the same configuration twice, compare the manifests and explain which other information would be needed to claim full reproducibility on another machine.

## Knowledge check

1. What belongs in a configuration file?
2. Why should model choices use an allow-list?
3. What is the difference between requested and effective configuration?
4. Why is a random seed insufficient for reproducibility?
5. Why should invalid settings fail before training starts?

## Summary

Configuration-driven experiments make important choices visible and reviewable. Parse settings safely, validate them before training, keep model construction explicit and record the effective run configuration with the results. This reduces hidden changes without requiring an experiment-tracking platform.

## Further reading

- Python documentation — `argparse`, `json` and `pathlib`.
- scikit-learn documentation — estimator parameters and model selection.
- PyPA documentation — project configuration and dependency management.
