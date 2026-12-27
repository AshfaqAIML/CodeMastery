---
lesson_id: AIML-ENGINEER-CH08-L06
title: "CI/CD for ML"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 27
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-90-ci-cd-for-ml"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# CI/CD for ML

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Explain CI/CD concepts as they specifically apply to machine learning systems

- Build GitHub Actions workflows that automate ML pipeline steps

- Write automated tests appropriate for ML code and models

- Implement model validation gates that prevent bad models from reaching production

- Design automated deployment pipelines for ML services

- Understand how CI/CD for ML differs from traditional software CI/CD

### Introduction

Traditional software CI/CD answers the question: "does this code change break anything, and can we safely ship it?" ML systems must answer a harder, additional question: "does this code change (or this new data, or this retrained model) produce a model that is actually good enough to serve users?"

This is the central complication of CI/CD for ML. A pull request that passes every unit test can still ship a model that is 15% less accurate than the one currently in production, because unit tests check code correctness, not model quality — and model quality depends on data the tests never see. This chapter builds the automation pipelines that catch both categories of failure: broken code and degraded models, before either reaches your users.

By 2026, "has this candidate built CI/CD for an ML pipeline" is one of the most common ways interviewers separate engineers who have only trained models in notebooks from engineers who have shipped ML systems that stay reliable over time.

### CI/CD Concepts for ML

### Traditional CI/CD Recap

Continuous Integration (CI): every code change is automatically built, tested, and validated, catching integration problems early rather than at a large, risky merge.

Continuous Deployment/Delivery (CD): validated changes are automatically (or semi-automatically, with an approval gate) pushed to production, reducing the manual toil and risk of release.

### What Changes for ML

Traditional Software CI/CD Pipeline:
Code Change → Build → Unit Tests → Integration Tests → Deploy

ML CI/CD Pipeline:
Code Change AND/OR Data Change AND/OR Scheduled Retrain
        │
        ▼
   Build + Unit Tests (test code logic, not model quality)
        │
        ▼
   Data Validation (schema checks, drift detection)
        │
        ▼
   Model Training (reproducible, tracked with MLflow — Chapter 86)
        │
        ▼
   Model Validation Gate (does the new model beat the baseline?)
        │
        ▼
   Deploy (only if validation gate passes)
        │
        ▼
   Monitor in Production (Chapter 94)

The key structural difference: ML pipelines have three independent triggers for a pipeline run — a code change (like traditional software), a data change (new training data arrives), or a scheduled interval (nightly/weekly retraining to capture drift) — and a model validation gate that has no equivalent in traditional software CI/CD, since traditional software doesn't need to ask "is this build smarter than the last one?"

### GitHub Actions for ML Pipelines

GitHub Actions is the most commonly used CI/CD platform for ML projects hosted on GitHub, due to tight integration, a large marketplace of pre-built actions, and free tier minutes for public repositories.

### Basic Workflow Structure

# .github/workflows/ml_pipeline.yml
name: ML Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]
  schedule:
    - cron: "0 2 * * 0"   # Weekly retrain, every Sunday at 2 AM UTC
  workflow_dispatch:        # Allows manual triggering from the GitHub UI

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.11"

      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt
          pip install -r requirements-dev.txt

      - name: Run unit tests
        run: pytest tests/unit --cov=src --cov-report=xml

      - name: Run linting
        run: |
          pip install flake8 black
          flake8 src/ --max-line-length=100
          black --check src/

### Multi-Job Pipeline with Dependencies

```py
# .github/workflows/ml_pipeline.yml (continued)
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - run: pip install -r requirements.txt
      - run: pytest tests/unit

  data-validation:
    needs: test    # Only runs if 'test' job succeeds
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - name: Validate data schema and check for drift
        run: python src/validate_data.py --data-path data/latest_batch.csv

  train-model:
    needs: data-validation
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - run: pip install -r requirements.txt
      - name: Train model
        run: python src/train.py --config configs/production.yaml
        env:
          MLFLOW_TRACKING_URI: ${{ secrets.MLFLOW_TRACKING_URI }}
      - name: Upload model artifact
        uses: actions/upload-artifact@v4
        with:
          name: trained-model
          path: models/latest_model.pkl

  validate-model:
    needs: train-model
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          name: trained-model
          path: models/
      - name: Compare against production baseline
        run: python src/validate_model.py --new-model models/latest_model.pkl --min-accuracy 0.90

  deploy:
    needs: validate-model
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'   # Only deploy from main branch
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          name: trained-model
          path: models/
      - name: Deploy to production
        run: |
          echo "Deploying model to production endpoint..."
          # Real deployment: push to model registry, trigger container rebuild,
          # update Kubernetes deployment, etc.
```

Why needs: matters: each job only runs if its dependency succeeded, creating an explicit, visualized pipeline in the GitHub Actions UI. A failure at data-validation correctly prevents an expensive model training run on bad data, and a failure at validate-model correctly blocks deployment of a model that doesn't meet quality bars — this ordering is what turns a collection of scripts into an actual safety pipeline.

### Caching Dependencies for Speed

```py
- name: Cache pip dependencies
  uses: actions/cache@v4
  with:
    path: ~/.cache/pip
    key: ${{ runner.os }}-pip-${{ hashFiles('requirements.txt') }}
    restore-keys: |
      ${{ runner.os }}-pip-
```

This avoids re-downloading identical dependencies on every pipeline run, meaningfully cutting workflow runtime — increasingly important as ML dependency lists (torch, transformers, etc.) grow into gigabytes.

### Automated Testing for ML

ML systems need a different, expanded testing taxonomy beyond traditional unit and integration tests, because "the code runs" and "the model is good" are separate, independently verifiable claims.

### The ML Testing Pyramid

┌─────────────────────────────────────┐
│   Model Validation Tests            │  ← Is the model good enough?
│   (accuracy, fairness, robustness)  │
├─────────────────────────────────────┤
│   Data Validation Tests             │  ← Is the data what we expect?
│   (schema, distributions, drift)    │
├─────────────────────────────────────┤
│   Integration Tests                 │  ← Do components work together?
│   (pipeline end-to-end, API tests)  │
├─────────────────────────────────────┤
│   Unit Tests                        │  ← Does each function work correctly?
│   (preprocessing logic, utilities)  │
└─────────────────────────────────────┘

### Unit Tests for ML Code

```py
# tests/unit/test_preprocessing.py
import pytest
import pandas as pd
import numpy as np
from src.preprocessing import clean_data, normalize_features

def test_clean_data_removes_nulls():
    df = pd.DataFrame({"age": [25, None, 35], "income": [50000, 60000, None]})
    cleaned = clean_data(df)
    assert cleaned.isnull().sum().sum() == 0

def test_clean_data_preserves_valid_rows():
    df = pd.DataFrame({"age": [25, 30, 35], "income": [50000, 60000, 70000]})
    cleaned = clean_data(df)
    assert len(cleaned) == 3

def test_normalize_features_produces_zero_mean():
    data = np.array([[1.0], [2.0], [3.0], [4.0], [5.0]])
    normalized = normalize_features(data)
    assert abs(normalized.mean()) < 1e-6

def test_normalize_features_handles_empty_input():
    with pytest.raises(ValueError):
        normalize_features(np.array([]))

@pytest.mark.parametrize("input_val,expected", [
    (0, 0.0),
    (100, 1.0),
    (50, 0.5),
])
def test_min_max_scaling(input_val, expected):
    from src.preprocessing import min_max_scale
    result = min_max_scale(input_val, data_min=0, data_max=100)
    assert abs(result - expected) < 1e-6
```

### Model Behavioral Tests

Beyond testing preprocessing code, professional ML testing includes behavioral tests that probe whether the model handles known edge cases and invariances correctly — these catch a category of bug that accuracy metrics alone can miss.

```py
# tests/model/test_model_behavior.py
import pytest
import joblib
import numpy as np

@pytest.fixture(scope="module")
def model():
    return joblib.load("models/sentiment_model.pkl")

def test_invariance_to_capitalization(model):
    """A well-generalizing sentiment model should not flip prediction due to casing alone"""
    lower_pred = model.predict(["this product is amazing"])[0]
    upper_pred = model.predict(["This Product Is Amazing"])[0]
    assert lower_pred == upper_pred

def test_negation_flips_sentiment(model):
    """Sanity check: negation should meaningfully change the prediction"""
    positive_pred = model.predict_proba(["I love this product"])[0][1]
    negated_pred = model.predict_proba(["I do not love this product"])[0][1]
    assert positive_pred > negated_pred  # Negation should reduce positive probability

def test_minimum_confidence_on_clear_examples(model):
    """Obviously positive/negative examples should be classified with high confidence"""
    clear_positive_proba = model.predict_proba(["Absolutely fantastic, best purchase ever!"])[0]
    assert max(clear_positive_proba) > 0.85

def test_handles_empty_string_gracefully(model):
    """The model or its pipeline should not crash on edge-case input"""
    try:
        model.predict([""])
    except Exception as e:
        pytest.fail(f"Model crashed on empty string input: {e}")
```

Why behavioral tests matter: a model can achieve 95% accuracy on a held-out test set while still failing embarrassingly on simple invariance checks (flipping predictions due to capitalization, punctuation, or irrelevant reordering) if those patterns happen to be underrepresented in the test set. These tests, popularized by frameworks like CheckList (Ribeiro et al.), catch systematic model weaknesses that a single aggregate accuracy number hides.

### Model Validation Gates

A validation gate is an automated check that compares a newly trained model against defined quality thresholds — often including comparison against the currently deployed production model — and blocks deployment if the new model does not clear the bar.

```py
# src/validate_model.py
import argparse
import joblib
import json
import sys
from sklearn.metrics import accuracy_score, f1_score
import pandas as pd

def load_test_set():
    return pd.read_csv("data/holdout_test_set.csv")

def evaluate_model(model, test_df):
    X_test = test_df.drop(columns=["label"])
    y_test = test_df["label"]
    predictions = model.predict(X_test)

    return {
        "accuracy": accuracy_score(y_test, predictions),
        "f1_score": f1_score(y_test, predictions, average="weighted")
    }

def load_production_baseline_metrics():
    """Loads the metrics of the currently deployed production model for comparison"""
    try:
        with open("production_model_metrics.json") as f:
            return json.load(f)
    except FileNotFoundError:
        return None   # No production model yet — first deployment

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--new-model", required=True)
    parser.add_argument("--min-accuracy", type=float, default=0.85)
    parser.add_argument("--max-regression", type=float, default=0.02,
                        help="Maximum allowed accuracy drop vs production baseline")
    args = parser.parse_args()

    model = joblib.load(args.new_model)
    test_df = load_test_set()
    new_metrics = evaluate_model(model, test_df)

    print(f"New model metrics: {new_metrics}")

    # Gate 1: Absolute minimum quality bar
    if new_metrics["accuracy"] < args.min_accuracy:
        print(f"FAILED: Accuracy {new_metrics['accuracy']:.4f} below minimum {args.min_accuracy}")
        sys.exit(1)

    # Gate 2: Regression check against current production model
    baseline = load_production_baseline_metrics()
    if baseline is not None:
        accuracy_drop = baseline["accuracy"] - new_metrics["accuracy"]
        if accuracy_drop > args.max_regression:
            print(f"FAILED: New model regresses accuracy by {accuracy_drop:.4f}, "
                  f"exceeding allowed {args.max_regression}")
            sys.exit(1)

    print("PASSED: Model meets all validation criteria")

    # Save metrics for the next run's comparison
    with open("production_model_metrics.json", "w") as f:
        json.dump(new_metrics, f)

    sys.exit(0)

if __name__ == "__main__":
    main()
```

The gate's exit code is the mechanism that stops the pipeline: sys.exit(1) causes the GitHub Actions step (and therefore the entire job, and by needs: dependency, the downstream deploy job) to fail, automatically preventing a degraded model from ever reaching the deploy step — no human needs to remember to manually check a dashboard before every release.

### Fairness and Robustness Gates

Production-grade validation gates increasingly include checks beyond raw accuracy:

```py
def check_fairness_across_groups(model, test_df, sensitive_column, min_group_accuracy=0.80):
    """
    Ensures the model does not perform substantially worse for any
    demographic or business-relevant subgroup, even if overall accuracy is high.
    """
    results = {}
    for group_value in test_df[sensitive_column].unique():
        group_df = test_df[test_df[sensitive_column] == group_value]
        X_group = group_df.drop(columns=["label", sensitive_column])
        y_group = group_df["label"]
        predictions = model.predict(X_group)
        accuracy = accuracy_score(y_group, predictions)
        results[group_value] = accuracy

        if accuracy < min_group_accuracy:
            print(f"FAIRNESS WARNING: Group '{group_value}' accuracy {accuracy:.4f} "
                  f"below minimum {min_group_accuracy}")

    return results
```

### Automated Deployment Pipelines

Once a model passes all validation gates, the deployment stage pushes it into production — typically involving a model registry, containerization, and a controlled rollout strategy.

### Complete Deploy Job with Model Registry

```py
deploy:
  needs: validate-model
  runs-on: ubuntu-latest
  if: github.ref == 'refs/heads/main'
  steps:
    - uses: actions/checkout@v4

    - uses: actions/download-artifact@v4
      with:
        name: trained-model
        path: models/

    - name: Register model in MLflow Model Registry
      run: |
        python src/register_model.py \
          --model-path models/latest_model.pkl \
          --model-name "sentiment-classifier" \
          --stage "Staging"
      env:
        MLFLOW_TRACKING_URI: ${{ secrets.MLFLOW_TRACKING_URI }}

    - name: Build and push Docker image
      run: |
        docker build -t myregistry/sentiment-api:${{ github.sha }} .
        echo "${{ secrets.DOCKER_PASSWORD }}" | docker login -u "${{ secrets.DOCKER_USERNAME }}" --password-stdin
        docker push myregistry/sentiment-api:${{ github.sha }}

    - name: Deploy to Kubernetes
      run: |
        kubectl set image deployment/sentiment-api \
          sentiment-api=myregistry/sentiment-api:${{ github.sha }} \
          --record

    - name: Verify deployment health
      run: |
        sleep 30  # Allow rollout to begin
        kubectl rollout status deployment/sentiment-api --timeout=120s

    - name: Promote model to Production stage on success
      if: success()
      run: |
        python src/register_model.py \
          --model-name "sentiment-classifier" \
          --promote-to-production
```

### Rollout Strategies

# Conceptual shadow deployment logic in a serving endpoint
def predict(input_data):
    production_result = production_model.predict(input_data)

    # Shadow model runs in parallel — its output is logged, never returned to the user
    try:
        shadow_result = candidate_model.predict(input_data)
        log_shadow_comparison(input_data, production_result, shadow_result)
    except Exception as e:
        log_shadow_error(e)   # Shadow failures must never affect the real response

    return production_result   # Only the production model's output is ever returned

Shadow deployment is particularly valuable for ML specifically, since it lets a team observe how a candidate model would have behaved on real, live production traffic (which is often subtly different from any static test set) with zero risk to actual users — a technique with no clean equivalent need in most traditional software deployments.

### Common Mistakes

Treating passing unit tests as sufficient evidence a new model is ready to deploy. Unit tests verify code correctness, not model quality — a validation gate comparing against held-out data and a production baseline is a separate, mandatory check.

Not gating deployment on data validation. Training on silently corrupted or drifted data (Chapter 94) can produce a model that passes code tests perfectly while making systematically worse predictions in production.

Skipping behavioral/invariance tests in favor of only tracking aggregate accuracy. A model with excellent overall accuracy can still have serious, embarrassing failure modes (sensitivity to irrelevant text changes, poor performance on specific subgroups) that a single metric hides.

Hardcoding secrets (API keys, database credentials, cloud tokens) directly in workflow YAML files. Always use the CI/CD platform's secrets management (GitHub Actions Secrets, environment-scoped secrets) rather than committing credentials to version control.

Using direct replacement deployment for models where a regression would be costly or hard to detect quickly. Canary or shadow deployment strategies provide a much safer path for validating real-world model behavior before committing to full traffic exposure.

Not versioning or tagging deployed models against the exact code, data version, and config that produced them. Without this traceability (typically provided by combining Git commit SHAs, DVC data versions from Chapter 87, and MLflow run IDs from Chapter 86), diagnosing a production regression becomes a much harder investigation than it needs to be.

### Interview Questions

### Beginner Level

What is the key difference between CI/CD for traditional software and CI/CD for machine learning systems?

Traditional software CI/CD primarily validates that code changes do not break functionality, using deterministic tests with clear pass/fail outcomes. ML CI/CD must additionally validate model quality, which depends on data (not just code) and involves a probabilistic, threshold-based validation gate — a code change, a data change, or simply the passage of time (triggering a scheduled retrain) can each independently trigger a pipeline run, and the pipeline must determine not just "does this run without errors" but "is the resulting model good enough to serve users."

Why can't traditional unit tests alone verify that a machine learning model is ready for production?

Unit tests verify that code executes correctly and produces expected outputs for known inputs, but they cannot evaluate whether a trained model's learned behavior meets a quality bar, since model quality is a statistical property that depends on the specific data used for training and evaluation, not just the correctness of the training code itself. A model can pass every unit test (the training function runs, returns an object of the correct type, doesn't crash) while still being significantly worse than the currently deployed production model — this requires a separate model validation step that evaluates actual predictive performance against held-out data.

What does the needs: keyword do in a GitHub Actions workflow, and why is it important for ML pipelines?

The needs: keyword specifies that a job depends on one or more other jobs completing successfully before it will run. This is important for ML pipelines because it enforces the correct sequential safety checks — for example, ensuring model training only begins after data validation has passed, and ensuring deployment only occurs after the model validation gate has passed — preventing wasted compute on bad data and preventing a degraded model from ever reaching the deployment step.

### Intermediate Level

Explain what a model validation gate is and describe two different types of checks it might perform.

A model validation gate is an automated check in the ML CI/CD pipeline that evaluates a newly trained model against defined quality criteria and blocks deployment if the model fails to meet them. One type of check is an absolute quality threshold, such as requiring accuracy above a fixed minimum (e.g., 90%) regardless of any other model. A second type is a regression check against the current production model's metrics, ensuring the new model does not perform meaningfully worse than what is already live, even if it clears the absolute minimum threshold — this catches cases where a new model is technically "acceptable" in isolation but still represents a step backward compared to what users currently experience.

What is a behavioral or invariance test for an ML model, and why is it a necessary complement to standard accuracy metrics?

A behavioral test checks whether a model's predictions respond correctly to specific, targeted input variations — for example, verifying that a sentiment model's prediction does not flip due to irrelevant changes like capitalization, or verifying that negation in text meaningfully shifts the predicted sentiment in the expected direction. These tests are necessary because a single aggregate accuracy metric can mask systematic weaknesses: a model can achieve high overall accuracy on a test set while still failing consistently on specific, important patterns that happen to be underrepresented in that test set, and these failures often only surface once users encounter them in production.

Describe the shadow deployment strategy and explain why it is particularly valuable for machine learning systems specifically.

In a shadow deployment, a candidate model runs in parallel with the current production model on real, live traffic, but its predictions are only logged for comparison and never actually returned to users — the production model's output remains the only one served. This is particularly valuable for ML because model behavior often depends heavily on the actual distribution of real-world input data, which can differ meaningfully from any static offline test set; shadow deployment allows a team to observe exactly how a candidate model would have performed on genuine production traffic, with zero risk of a bad prediction reaching a real user, before committing to any actual traffic exposure through a canary or full rollout.

### Advanced Level

Design a complete CI/CD pipeline for a fraud detection model that must retrain weekly, and explain how you would handle the tension between rapid iteration and the high cost of a false negative regression in this domain.

The pipeline would trigger on a weekly schedule (via cron in GitHub Actions) as well as on code changes to training logic, beginning with automated data validation checks (schema conformance, distribution drift detection against a reference window, and specifically monitoring for shifts in the fraud rate itself, since this is a highly imbalanced and non-stationary problem) before any training occurs. Model training would run with a fixed random seed and be fully tracked in MLflow, capturing the exact data version (via DVC) and code commit used. The validation gate would apply multiple thresholds beyond simple accuracy given the class imbalance inherent to fraud detection: precision and recall at the specific operating threshold used in production, with particular emphasis on recall (catching actual fraud) not regressing below the current production baseline by more than a very small tolerance, since a regression here directly represents increased financial loss; a stricter regression tolerance than a typical classification problem would be justified given this asymmetric cost. Given the high cost of a false negative regression, deployment would use a shadow deployment stage lasting several days on live traffic before even a canary rollout, allowing the team to compare the new model's real-world fraud-catching behavior against the current production model on genuine, current fraud patterns before any user-facing traffic is exposed to the new model at all, followed by a small-percentage canary with automated rollback if key fraud-catching metrics degrade during the canary window.

Discuss the tradeoffs of running the full model training step within the CI/CD pipeline itself (as shown in this chapter's examples) versus triggering training on separate, specialized infrastructure and having the CI/CD pipeline only orchestrate and validate.

Running training directly within CI/CD runner infrastructure (as in the chapter's GitHub Actions examples) is simple to set up and keeps the entire pipeline logic in one place, but standard CI/CD runners are typically resource-constrained (limited CPU, no GPU access on free/standard tiers, time limits per job) making this approach impractical for any non-trivial deep learning training job, and it also conflates two very different infrastructure needs — CI/CD orchestration logic (lightweight, frequent, needs to run quickly) and ML training compute (potentially expensive, GPU-bound, long-running). The alternative — having the CI/CD pipeline trigger training on separate specialized infrastructure (a dedicated GPU cluster, a managed training service like SageMaker or Vertex AI training jobs, or a Kubernetes job with GPU node pools) and then poll or receive a callback for completion before proceeding to validation — decouples these concerns, allows training infrastructure to be scaled and provisioned independently of CI/CD runner capacity, and avoids CI/CD platform time/resource limits entirely, at the cost of additional integration complexity (the pipeline must reliably track and retrieve the external job's status and output artifact) and the operational overhead of maintaining that separate training infrastructure. In practice, the right choice depends heavily on model size and training cost: small classical ML models are often fine trained directly in CI/CD runners, while deep learning and LLM fine-tuning workloads almost always warrant this separation.

### Practical Exercises

Exercise 1: Write a GitHub Actions workflow for a small ML project of your own that runs unit tests and linting on every push and pull request.

Exercise 2: Extend Exercise 1's workflow to add a data validation job that checks a CSV file has the expected columns and no more than 5% missing values in any critical column, failing the pipeline if this is violated.

Exercise 3: Write a validate_model.py script (following the pattern in this chapter) for a model you have trained previously, including both an absolute minimum accuracy threshold and a regression check against a saved baseline metrics file.

Exercise 4: Add at least 3 behavioral/invariance tests for a classification model of your choice, testing for at least one input invariance (e.g., irrelevant formatting changes should not change the prediction) and one expected sensitivity (e.g., a clearly meaningful input change should change the prediction in the expected direction).

Exercise 5: Design (on paper, as a diagram or written description) a complete rollout strategy for a recommendation model update, choosing and justifying either canary, blue-green, or shadow deployment given a scenario of your choosing.

### Mini Project: Complete ML CI/CD Pipeline

```py
# .github/workflows/complete_ml_pipeline.yml
# A realistic, complete CI/CD pipeline combining testing, validation gates, and deployment

name: Complete ML CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  schedule:
    - cron: "0 3 * * 1"   # Weekly retrain, Monday 3 AM UTC
  workflow_dispatch:

env:
  PYTHON_VERSION: "3.11"

jobs:
  lint-and-unit-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ env.PYTHON_VERSION }}
      - name: Cache dependencies
        uses: actions/cache@v4
        with:
          path: ~/.cache/pip
          key: ${{ runner.os }}-pip-${{ hashFiles('requirements.txt') }}
      - name: Install dependencies
        run: pip install -r requirements.txt -r requirements-dev.txt
      - name: Lint
        run: flake8 src/ --max-line-length=100
      - name: Unit tests
        run: pytest tests/unit --cov=src --cov-report=term-missing

  data-validation:
    needs: lint-and-unit-test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ env.PYTHON_VERSION }}
      - run: pip install -r requirements.txt
      - name: Validate training data schema and drift
        run: python src/validate_data.py --data-path data/train.csv --reference-path data/reference_stats.json

  train-and-behavioral-test:
    needs: data-validation
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ env.PYTHON_VERSION }}
      - run: pip install -r requirements.txt
      - name: Train model
        run: python src/train.py --output models/candidate_model.pkl
      - name: Run behavioral tests on trained model
        run: pytest tests/model/test_model_behavior.py --model-path models/candidate_model.pkl
      - uses: actions/upload-artifact@v4
        with:
          name: candidate-model
          path: models/candidate_model.pkl

  validation-gate:
    needs: train-and-behavioral-test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          name: candidate-model
          path: models/
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ env.PYTHON_VERSION }}
      - run: pip install -r requirements.txt
      - name: Run validation gate
        run: |
          python src/validate_model.py \
            --new-model models/candidate_model.pkl \
            --min-accuracy 0.88 \
            --max-regression 0.015

  deploy:
    needs: validation-gate
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with:
          name: candidate-model
          path: models/
      - name: Deploy via shadow rollout
        run: |
          echo "Registering model as shadow candidate..."
          python src/deploy_shadow.py --model models/candidate_model.pkl
      - name: Notify team
        run: |
          echo "Model deployed in shadow mode. Monitor for 48 hours before promoting to canary."
```

What this project teaches:

- A complete, realistic multi-stage pipeline combining every concept from this chapter: linting, unit tests, data validation, training, behavioral testing, a validation gate, and a safe (shadow) deployment

- The explicit needs: chain that enforces correct ordering and stops unsafe changes from propagating further

- A structure directly adaptable to a real portfolio project — this exact pipeline shape is what interviewers mean when they ask "have you built CI/CD for ML"

### Chapter Summary

- ML CI/CD extends traditional CI/CD with data validation, model training as a pipeline stage, and model validation gates — none of which have a clean equivalent in standard software CI/CD

- GitHub Actions workflows use needs: to enforce a safe sequential pipeline: lint/test → data validation → train → validate → deploy

- The ML testing pyramid adds data validation tests and model validation tests on top of traditional unit and integration tests

- Behavioral/invariance tests catch systematic model weaknesses that a single aggregate accuracy metric can hide

- Model validation gates use exit codes to automatically block deployment of models that fail absolute quality thresholds or regress against the production baseline

- Rollout strategies (direct, canary, blue-green, shadow) offer different risk/complexity tradeoffs; shadow deployment is especially valuable for ML since it validates real-world behavior with zero user-facing risk

- Secrets (API keys, credentials) must always use the CI/CD platform's secrets management, never be committed to version control

### Cheat Sheet

```py
# GitHub Actions ML pipeline skeleton
name: ML Pipeline
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
  schedule: [{ cron: "0 2 * * 0" }]   # weekly retrain

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.11" }
      - run: pip install -r requirements.txt
      - run: pytest tests/unit

  train:
    needs: test
    # ... training steps

  validate:
    needs: train
    # ... validation gate (exit 1 on failure blocks deploy)

  deploy:
    needs: validate
    if: github.ref == 'refs/heads/main'
    # ... deployment steps
 # Validation gate pattern
if new_metrics["accuracy"] < min_threshold:
    sys.exit(1)   # Blocks downstream 'deploy' job automatically

if baseline_accuracy - new_metrics["accuracy"] > max_allowed_regression:
    sys.exit(1)
```

### Revision Notes

- ML CI/CD triggers: code change, data change, AND scheduled retrain — three triggers, not just one

- ML testing pyramid: unit tests → integration tests → data validation tests → model validation tests

- needs: in GitHub Actions enforces safe job ordering (test → data validation → train → validate → deploy)

- Behavioral/invariance tests catch failures that aggregate accuracy metrics hide

- Validation gates use exit codes (sys.exit(1)) to automatically block bad models from deploying

- Shadow deployment = candidate model runs on live traffic, predictions logged only, zero user risk

- Canary = small % of real traffic; Blue-green = instant switch with instant rollback capability

- Never hardcode secrets in workflow YAML — always use platform secrets management

### Further Reading

- GitHub Actions Documentation: https://docs.github.com/actions

- Google's Rules of Machine Learning (includes CI/CD-relevant practices): https://developers.google.com/machine-learning/guides/rules-of-ml

- CheckList: Behavioral Testing of NLP Models (Ribeiro et al., 2020)

- MLOps: Continuous Delivery and Automation Pipelines in Machine Learning (Google Cloud whitepaper)

- Continuous Delivery for Machine Learning (Sato, Wider, Windheuser — martinfowler.com)

### Assignment

Build a Complete CI/CD Pipeline for a Model of Your Choice:

- Set up a GitHub repository with a simple ML model (classification or regression) and organize it using the professional folder structure from Chapter 1

- Write unit tests for your preprocessing functions and at least 3 behavioral tests for your trained model

- Build a GitHub Actions workflow implementing the full chain: lint → unit test → data validation → train → behavioral test → validation gate → deploy (deployment can be simulated/logged rather than a real production system)

- Configure the validation gate with both an absolute minimum accuracy threshold and a regression check against a saved baseline

- Intentionally introduce a bug (e.g., lower the accuracy threshold artificially, or corrupt a small amount of training data) and confirm your pipeline correctly fails and blocks the deploy job

- Write a short README section explaining your pipeline's stages and what each validation gate protects against

CHECKPOINT: Current Position: Part 12 → Chapter 92 Complete Next: Part 12 → Chapter 93: Cloud Platforms for ML

Type "Continue" to proceed to Chapter 93.

================================================

