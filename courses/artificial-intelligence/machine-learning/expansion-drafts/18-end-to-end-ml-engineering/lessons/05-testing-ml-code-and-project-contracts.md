---
lesson_id: MACHINE-LEARNING-EXP18-L05
title: "Testing ML Code and Project Contracts"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 70
order: 5
tags: "pytest,unit-tests,contract-tests,model-tests,software-quality"
---

# Testing ML Code and Project Contracts

## Why this matters

Machine-learning code contains ordinary software and statistical components. A data contract can fail, a feature transformation can change silently, a model can return the wrong output shape or a saved artifact can behave differently after loading.

A project needs tests that catch these failures early. The goal of this lesson is not to test a cloud pipeline or production system; the MLOps course covers that wider test scope. Here we test the functions and interfaces that make up a self-contained ML project.

## Learning objectives

- Distinguish unit, contract, integration and model-behaviour checks.
- Write tests for feature transformations and input validation.
- Test prediction output shape, type, range and determinism.
- Use small deterministic fixtures rather than relying on large external datasets.
- Identify why ordinary accuracy assertions can make brittle tests.
- Organise tests so failures identify the broken project boundary.

## Prerequisites

You should understand Python functions, exceptions, pandas, scikit-learn estimators and basic classification metrics.

## A testing pyramid for a model project

A small project benefits from several levels of checks:

- **Unit tests** check a small function in isolation, such as a feature builder or configuration validator.
- **Contract tests** check whether a component accepts and returns the documented structure.
- **Integration tests** check that a small set of components work together, such as loading a dataset, building features and training a model.
- **Model-behaviour checks** check important statistical expectations, such as finite probabilities, stable output shape or a score above a deliberately modest baseline on a fixed teaching fixture.

![Project-level tests cover small functions, component contracts and a small number of end-to-end local checks.](./05-testing-pyramid-for-ml-projects.svg)

Use many small fast tests and a smaller number of integration tests. A test should fail for a reason that the developer can understand and reproduce.

## Test the contract and transformation first

Consider a project feature builder that expects two numeric columns and creates a binary indicator. It should reject absent fields and return the documented columns in the documented order.

Save the function as `features.py`:

```python
import pandas as pd

OUTPUT_COLUMNS = ["distance_km", "order_hour", "is_peak"]

def build_features(records: pd.DataFrame) -> pd.DataFrame:
    required = {"distance_km", "order_hour"}
    missing = required - set(records.columns)
    if missing:
        raise ValueError(f"Missing columns: {sorted(missing)}")

    if records["distance_km"].isna().any():
        raise ValueError("distance_km cannot be missing.")
    if (records["distance_km"] < 0).any():
        raise ValueError("distance_km must be non-negative.")
    if not records["order_hour"].between(0, 23).all():
        raise ValueError("order_hour must be between 0 and 23.")

    result = pd.DataFrame(index=records.index)
    result["distance_km"] = records["distance_km"].astype(float)
    result["order_hour"] = records["order_hour"].astype(int)
    result["is_peak"] = (
        records["order_hour"].between(7, 10)
        | records["order_hour"].between(16, 19)
    ).astype(int)
    return result.loc[:, OUTPUT_COLUMNS]
```

Now save the tests as `tests/test_features.py`:

```python
import pandas as pd
import pytest

from features import build_features

def test_feature_columns_and_order():
    raw = pd.DataFrame({
        "distance_km": [3.5, 8.0],
        "order_hour": [8, 14],
    })
    result = build_features(raw)
    assert list(result.columns) == [
        "distance_km", "order_hour", "is_peak"
    ]
    assert result["is_peak"].tolist() == [1, 0]

def test_missing_required_column_fails():
    raw = pd.DataFrame({"distance_km": [3.5]})
    with pytest.raises(ValueError, match="Missing columns"):
        build_features(raw)

def test_negative_distance_fails():
    raw = pd.DataFrame({
        "distance_km": [-1.0],
        "order_hour": [8],
    })
    with pytest.raises(ValueError, match="non-negative"):
        build_features(raw)
```

Run the tests:

```bash
python -m pip install pandas pytest
python -m pytest -q
```

The tests check the contract and known edge cases. They do not prove that the feature is predictive or that the data represent a real delivery process.

## Test the model interface, not a fragile exact score

Model outputs can vary slightly across numerical libraries or hardware. Instead of asserting that a model's accuracy must equal a single exact decimal, test properties that should hold for every valid prediction.

For a binary classifier, useful invariants include:
- The output contains one probability per input row.
- Every probability is finite and between zero and one.
- Repeated inference with the same in-memory model and input returns the same result when determinism is expected.
- The model rejects missing required input columns.
- The output preserves a stable row identifier.
- An invalid model artifact or incompatible schema fails clearly.

These are interface guarantees. A performance threshold belongs in a separate evaluation gate with an appropriate tolerance, dataset fixture and explanation of expected variation.

![An ML prediction test checks schema, shape, finite values and meaningful output constraints.](./05-model-output-contract.svg)

## Add a small model-behaviour test

The example below trains on a fixed synthetic dataset and checks output invariants. It avoids exact coefficient or accuracy assertions.

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=500,
    n_features=6,
    n_informative=3,
    random_state=11,
)
model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000, random_state=11),
)
model.fit(X, y)

sample = X[:12]
probability_a = model.predict_proba(sample)[:, 1]
probability_b = model.predict_proba(sample)[:, 1]

assert probability_a.shape == (12,)
assert np.isfinite(probability_a).all()
assert ((probability_a >= 0.0) & (probability_a <= 1.0)).all()
assert np.allclose(probability_a, probability_b)

print("Model output contract: PASS")
print("Probability range:", probability_a.min(), probability_a.max())
```

For models that use stochastic inference, document the randomness and test the expected statistical behaviour rather than demanding identical predictions.

## Separate correctness from model quality

A model can pass every software test and still be a poor predictor. Conversely, a good held-out score cannot prove that code is correct for every input.

Keep separate records for:
- **Software correctness:** inputs, outputs, exceptions, determinism and serialization behaviour.
- **Data validity:** contract checks, missingness, units and target definition.
- **Predictive quality:** held-out metrics, uncertainty, calibration and subgroup results.
- **Operational readiness:** serving, monitoring, rollback and system tests (covered in MLOps).

This separation avoids one metric being used as a substitute for all quality checks.

## Common mistakes

- Writing only one test that checks model accuracy.
- Using a live or changing dataset in every unit test.
- Asserting exact floating-point scores without a strong reason.
- Testing internal implementation details instead of stable behaviour.
- Catching every exception and allowing a test to pass.
- Treating passing tests as proof of fairness or deployment readiness.

## Practical exercise

Add tests for the feature builder's order-hour boundaries, empty input and duplicate record IDs. Then add a model interface test for output length and finite probabilities. Keep each test focused on one contract and confirm that a deliberately broken implementation causes a clear failure.

## Knowledge check

1. How does a contract test differ from an integration test?
2. Why should most unit tests use small deterministic fixtures?
3. Why are exact floating-point score assertions often brittle?
4. What properties should binary prediction probabilities satisfy?
5. Why can passing software tests not prove predictive quality?

## Summary

Testing an ML project means checking the software interfaces and statistical expectations separately. Test data contracts, transformations, output shape and model-behaviour invariants with small controlled examples. Keep predictive evaluation and production-system testing as distinct layers.

## Further reading

- pytest documentation — writing and organising tests.
- scikit-learn documentation — estimator checks and common testing patterns.
- Martin Fowler, “Test Pyramid” — balancing fast isolated checks with integration tests.
