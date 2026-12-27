---
lesson_id: AIML-ENGINEER-CH07-L12
title: "Experiment Tracking with MLflow"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 42
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-84-experiment-tracking-with-mlflow"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Experiment Tracking with MLflow

### Learning Objectives

By the end of this chapter you will be able to:

- Understand what MLflow is and why experiment tracking is non-negotiable in production ML

- Set up MLflow locally and on a remote tracking server

- Log parameters, metrics, artifacts, and models to MLflow runs

- Organize experiments and compare runs using the MLflow UI

- Use MLflow Projects to package reproducible ML code

- Register, version, and manage models in the MLflow Model Registry

- Integrate MLflow into real training pipelines with PyTorch and scikit-learn

- Query and analyze experiment results programmatically

- Deploy models from the registry to serving endpoints

### Introduction

Every ML engineer has lived through this scenario: you train a model, it performs well, you move on to other experiments. Three weeks later your manager asks "what hyperparameters did that good model use?" You search through terminal history, notebooks, and half-remembered file names. You find three files all named model_final.pkl. You cannot reproduce the result.

This is not an edge case. It is the default state of ML development without proper experiment tracking. And it is expensive — not just in wasted time, but in failed deployments when you cannot confidently reproduce the model that performed best in development.

MLflow is the industry standard solution. It was created by Databricks in 2018 and is now used by Google, Microsoft, Facebook, Uber, and thousands of other organizations. In 2026, knowing MLflow is as expected for an ML engineer as knowing Git is for a software engineer.

This chapter gives you complete MLflow mastery: from tracking your first experiment to managing a production model registry with staging and production environments.

### 86.1 MLflow Overview

### What MLflow Is

"""
MLflow is an open-source platform for the complete ML lifecycle.

It has four main components:

1. MLFLOW TRACKING
   ─────────────────────────────────────────────────────────
   Records and queries experiments:
   - Parameters:  hyperparameters (learning_rate=0.001)
   - Metrics:     training/validation loss, accuracy, F1
   - Artifacts:   model files, plots, data samples
   - Tags:        arbitrary key-value metadata
   - Source code: git commit hash, file name
   - Environment: conda/pip dependencies

2. MLFLOW PROJECTS
   ─────────────────────────────────────────────────────────
   Packages ML code in a reusable, reproducible format.
   Defines entry points, parameters, and environment.
   Anyone with MLflow can run your project identically.

3. MLFLOW MODELS
   ─────────────────────────────────────────────────────────
   Packages models in a standard format for deployment.
   Supports: sklearn, pytorch, tensorflow, huggingface,
             spark, pyfunc (custom), and more.
   One model format → deploy anywhere.

4. MLFLOW MODEL REGISTRY
   ─────────────────────────────────────────────────────────
   Central model store with:
   - Model versioning
   - Stage transitions (Staging → Production → Archived)
   - Annotations and descriptions
   - Lineage tracking (which experiment run produced this model)

Architecture:
   Your Code
      │
      │ mlflow.log_param/metric/artifact()
      ↓
   Tracking Server ────────────────────► MLflow UI (browser)
      │
      ↓
   Backend Store          Artifact Store
   (SQLite/PostgreSQL)    (local/S3/GCS/Azure)
   Stores metadata        Stores files
"""

### Installation and Setup

```py
# pip install mlflow
# pip install mlflow[extras]  # includes sklearn, pytorch integration

import mlflow
import mlflow.sklearn
import mlflow.pytorch
from mlflow.tracking import MlflowClient
from mlflow.models.signature import infer_signature

import numpy as np
import pandas as pd
from sklearn.datasets import make_classification, make_regression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import (accuracy_score, f1_score, precision_score,
                              recall_score, roc_auc_score, mean_squared_error,
                              mean_absolute_error, r2_score)
import matplotlib.pyplot as plt
import warnings
import os
import json
from datetime import datetime

warnings.filterwarnings('ignore')

# ── Tracking Server Configuration ─────────────────────────────────
"""
Three deployment options:

1. LOCAL (development — no server needed)
   mlflow.set_tracking_uri("./mlruns")   # saves to current directory
   or just don't call set_tracking_uri   # defaults to ./mlruns

2. LOCAL SERVER (team sharing)
   Terminal: mlflow server --host 0.0.0.0 --port 5000
   Code:     mlflow.set_tracking_uri("http://localhost:5000")

3. REMOTE SERVER (production)
   # On server: mlflow server
   #   --backend-store-uri postgresql://user:pass@host/db
   #   --default-artifact-root s3://your-bucket/mlflow
   #   --host 0.0.0.0 --port 5000
   Code: mlflow.set_tracking_uri("http://your-server:5000")
"""

# For this chapter: use local tracking
MLFLOW_TRACKING_URI = "./mlruns"
mlflow.set_tracking_uri(MLFLOW_TRACKING_URI)

print(f"MLflow version: {mlflow.__version__}")
print(f"Tracking URI: {mlflow.get_tracking_uri()}")
```

### 86.2 Tracking Experiments

### Core Concepts

"""
MLflow Tracking Hierarchy:

Experiment (project-level grouping)
    └── Run (one training execution)
            ├── Parameters  (inputs: hyperparameters, config)
            ├── Metrics     (outputs: loss, accuracy — logged over time)
            ├── Artifacts   (files: model, plots, data samples)
            ├── Tags        (metadata: developer name, model type)
            └── System Info (source file, git hash, start/end time)

One Experiment = one ML problem (e.g., "house_price_prediction")
One Run        = one training with specific hyperparameters

You compare RUNS within an EXPERIMENT to find the best model.
"""

### Your First MLflow Run

```py
import mlflow
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score

# Create or get an experiment
EXPERIMENT_NAME = "classification_baseline"
experiment      = mlflow.set_experiment(EXPERIMENT_NAME)

print(f"Experiment: {experiment.name}")
print(f"Experiment ID: {experiment.experiment_id}")

# Generate data
X, y      = make_classification(n_samples=2000, n_features=20,
                                  n_informative=12, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# ── Method 1: Context manager (recommended) ────────────────────────
with mlflow.start_run(run_name="rf_baseline_v1") as run:
    # ── Log parameters ────────────────────────────────────────────
    # Parameters are INPUTS — things you set before training
    # They do not change during a run
    params = {
        "n_estimators":    100,
        "max_depth":       10,
        "min_samples_split": 5,
        "min_samples_leaf":  2,
        "max_features":    "sqrt",
        "random_state":    42,
        "test_size":       0.2
    }
    mlflow.log_params(params)     # Log all at once

    # Or log individually:
    # mlflow.log_param("n_estimators", 100)

    # ── Train model ───────────────────────────────────────────────
    model = RandomForestClassifier(**{k: v for k, v in params.items()
                                       if k not in ("test_size",
                                                     "random_state")},
                                    random_state=42)
    model.fit(X_train, y_train)

    # ── Log metrics ───────────────────────────────────────────────
    # Metrics are OUTPUTS — things you measure after training
    y_pred       = model.predict(X_test)
    y_pred_proba = model.predict_proba(X_test)[:, 1]

    metrics = {
        "accuracy":    accuracy_score(y_test, y_pred),
        "f1_score":    f1_score(y_test, y_pred),
        "precision":   precision_score(y_test, y_pred),
        "recall":      recall_score(y_test, y_pred),
        "roc_auc":     roc_auc_score(y_test, y_pred_proba),
        "n_train":     len(X_train),
        "n_test":      len(X_test)
    }
    mlflow.log_metrics(metrics)   # Log all at once

    # ── Log tags ──────────────────────────────────────────────────
    # Tags are arbitrary metadata — useful for filtering runs
    mlflow.set_tags({
        "developer":   "ml_engineer",
        "model_type":  "ensemble",
        "dataset":     "synthetic_classification",
        "framework":   "scikit-learn",
        "stage":       "development"
    })

    # ── Log model ─────────────────────────────────────────────────
    # Log the trained model as an artifact
    # infer_signature captures input/output schema
    signature = infer_signature(X_train, y_pred)

    mlflow.sklearn.log_model(
        sk_model      = model,
        artifact_path = "random_forest_model",
        signature     = signature,
        input_example = X_train[:5]     # Sample input for validation
    )

    # ── Print run info ────────────────────────────────────────────
    print(f"\n✓ Run completed successfully")
    print(f"  Run ID:     {run.info.run_id}")
    print(f"  Experiment: {run.info.experiment_id}")
    print(f"\n  Metrics:")
    for name, value in metrics.items():
        if isinstance(value, float):
            print(f"    {name:<20}: {value:.4f}")

    print(f"\n  View in UI: mlflow ui --port 5000")
```

### Logging Metrics Over Time

```py
import mlflow
import numpy as np
from sklearn.neural_network import MLPClassifier

# ── Logging metrics at each epoch/step ───────────────────────────
# The `step` parameter creates time-series metrics
# This shows training curves in the MLflow UI

mlflow.set_experiment("training_curve_demo")

with mlflow.start_run(run_name="mlp_training_curve"):

    mlflow.log_params({
        "hidden_layers":     "(256, 128, 64)",
        "activation":        "relu",
        "learning_rate_init": 0.001,
        "max_iter":          100,
        "batch_size":        32
    })

    # Simulate epoch-level logging
    # (For real training loops, log inside the epoch loop)
    np.random.seed(42)

    train_losses  = []
    val_losses    = []
    train_accs    = []
    val_accs      = []

    # Simulate 50 epochs of training
    for epoch in range(1, 51):
        # Simulated metrics — replace with real values in production
        train_loss = 2.0 * np.exp(-epoch * 0.08) + np.random.normal(0, 0.02)
        val_loss   = 2.2 * np.exp(-epoch * 0.07) + np.random.normal(0, 0.03)
        train_acc  = 1 - np.exp(-epoch * 0.09) * 0.95 + np.random.normal(0, 0.01)
        val_acc    = 1 - np.exp(-epoch * 0.085) * 0.93 + np.random.normal(0, 0.015)

        train_loss = max(0.01, train_loss)
        val_loss   = max(0.01, val_loss)
        train_acc  = min(0.99, max(0.01, train_acc))
        val_acc    = min(0.99, max(0.01, val_acc))

        # Log multiple metrics at the same step
        # This creates synchronized time-series in the UI
        mlflow.log_metrics({
            "train_loss":     train_loss,
            "val_loss":       val_loss,
            "train_accuracy": train_acc,
            "val_accuracy":   val_acc,
            "overfitting_gap": val_loss - train_loss
        }, step=epoch)

        train_losses.append(train_loss)
        val_losses.append(val_loss)
        train_accs.append(train_acc)
        val_accs.append(val_acc)

        if epoch % 10 == 0:
            print(f"Epoch {epoch:3d} | "
                  f"train_loss={train_loss:.4f} | "
                  f"val_loss={val_loss:.4f} | "
                  f"val_acc={val_acc:.4f}")

    # Log final summary metrics
    mlflow.log_metrics({
        "final_train_loss":  train_losses[-1],
        "final_val_loss":    val_losses[-1],
        "best_val_acc":      max(val_accs),
        "best_val_acc_epoch": int(np.argmax(val_accs)) + 1,
        "converged":         int(abs(train_losses[-1] - train_losses[-5]) < 0.001)
    })

    mlflow.set_tag("converged", str(abs(train_losses[-1] - train_losses[-5]) < 0.001))

    print(f"\nBest val accuracy: {max(val_accs):.4f} "
          f"at epoch {int(np.argmax(val_accs)) + 1}")
```

### 86.3 Logging Parameters, Metrics, Artifacts

### Complete Artifact Logging

```py
import mlflow
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.gridspec as gridspec
import seaborn as sns
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.metrics import (confusion_matrix, classification_report,
                              roc_curve, precision_recall_curve,
                              average_precision_score, roc_auc_score)
import os
import json
import pickle
import tempfile

mlflow.set_experiment("artifact_logging_demo")

X, y      = make_classification(n_samples=1500, n_features=15,
                                  n_informative=10, n_classes=2,
                                  random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

with mlflow.start_run(run_name="gbt_full_artifact_demo") as run:

    # ── Parameters ────────────────────────────────────────────────
    params = {
        "n_estimators":      200,
        "learning_rate":     0.05,
        "max_depth":         4,
        "min_samples_split": 10,
        "subsample":         0.8,
        "random_state":      42
    }
    mlflow.log_params(params)

    # ── Train ─────────────────────────────────────────────────────
    model     = GradientBoostingClassifier(**params)
    model.fit(X_train, y_train)

    y_pred       = model.predict(X_test)
    y_proba      = model.predict_proba(X_test)[:, 1]

    # ── Metrics ───────────────────────────────────────────────────
    mlflow.log_metrics({
        "accuracy":  accuracy_score(y_test, y_pred),
        "f1":        f1_score(y_test, y_pred, average='weighted'),
        "roc_auc":   roc_auc_score(y_test, y_proba),
        "avg_precision": average_precision_score(y_test, y_proba)
    })

    # ── Artifact 1: Confusion Matrix Plot ─────────────────────────
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    fig.suptitle("Model Evaluation", fontweight='bold', fontsize=14)

    # Confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
                ax=axes[0],
                xticklabels=['Negative', 'Positive'],
                yticklabels=['Negative', 'Positive'])
    axes[0].set_title('Confusion Matrix')
    axes[0].set_ylabel('True Label')
    axes[0].set_xlabel('Predicted Label')

    # ROC curve
    fpr, tpr, _ = roc_curve(y_test, y_proba)
    auc          = roc_auc_score(y_test, y_proba)
    axes[1].plot(fpr, tpr, 'b-', linewidth=2,
                  label=f'ROC (AUC={auc:.3f})')
    axes[1].plot([0,1], [0,1], 'k--', alpha=0.5, label='Random')
    axes[1].set_xlabel('False Positive Rate')
    axes[1].set_ylabel('True Positive Rate')
    axes[1].set_title('ROC Curve')
    axes[1].legend()
    axes[1].grid(alpha=0.3)

    plt.tight_layout()

    # Log plot as artifact
    plot_path = "confusion_roc.png"
    plt.savefig(plot_path, dpi=150, bbox_inches='tight')
    mlflow.log_artifact(plot_path, artifact_path="plots")
    os.remove(plot_path)   # Clean up local file
    plt.close()

    print(f"✓ Logged confusion matrix and ROC curve")

    # ── Artifact 2: Feature Importance Plot ───────────────────────
    feature_importance = pd.DataFrame({
        'feature':    [f'feature_{i}' for i in range(X.shape[1])],
        'importance': model.feature_importances_
    }).sort_values('importance', ascending=True)

    fig, ax = plt.subplots(figsize=(10, 8))
    ax.barh(feature_importance['feature'],
             feature_importance['importance'],
             color='steelblue', alpha=0.8)
    ax.set_title('Feature Importance', fontweight='bold')
    ax.set_xlabel('Importance Score')
    plt.tight_layout()

    fi_path = "feature_importance.png"
    plt.savefig(fi_path, dpi=150, bbox_inches='tight')
    mlflow.log_artifact(fi_path, artifact_path="plots")
    os.remove(fi_path)
    plt.close()

    # ── Artifact 3: Classification Report (text) ──────────────────
    report     = classification_report(y_test, y_pred,
                                        target_names=['Negative', 'Positive'])
    report_path = "classification_report.txt"
    with open(report_path, 'w') as f:
        f.write(f"Classification Report\n")
        f.write(f"Generated: {datetime.now().isoformat()}\n")
        f.write(f"Run ID: {run.info.run_id}\n\n")
        f.write(report)

    mlflow.log_artifact(report_path, artifact_path="reports")
    os.remove(report_path)

    # ── Artifact 4: Config JSON ───────────────────────────────────
    config = {
        "model_type":    "GradientBoostingClassifier",
        "framework":     "scikit-learn",
        "training_date": datetime.now().isoformat(),
        "data_shape":    {"train": list(X_train.shape),
                          "test":  list(X_test.shape)},
        "hyperparameters": params,
        "performance": {
            "accuracy": float(accuracy_score(y_test, y_pred)),
            "roc_auc":  float(roc_auc_score(y_test, y_proba))
        }
    }

    config_path = "model_config.json"
    with open(config_path, 'w') as f:
        json.dump(config, f, indent=2)

    mlflow.log_artifact(config_path, artifact_path="config")
    os.remove(config_path)

    # ── Artifact 5: Training data sample ──────────────────────────
    sample_df   = pd.DataFrame(X_train[:100],
                                columns=[f'feature_{i}'
                                         for i in range(X.shape[1])])
    sample_df['label'] = y_train[:100]

    sample_path = "train_sample.csv"
    sample_df.to_csv(sample_path, index=False)
    mlflow.log_artifact(sample_path, artifact_path="data")
    os.remove(sample_path)

    # ── Log model ─────────────────────────────────────────────────
    signature = infer_signature(X_train, model.predict(X_train))

    mlflow.sklearn.log_model(
        sk_model        = model,
        artifact_path   = "model",
        signature       = signature,
        input_example   = X_train[:3],
        registered_model_name = "GradientBoostingClassifier_Demo"
    )

    print(f"\n✓ All artifacts logged to run: {run.info.run_id}")
    print(f"\nArtifacts logged:")
    print(f"  plots/confusion_roc.png")
    print(f"  plots/feature_importance.png")
    print(f"  reports/classification_report.txt")
    print(f"  config/model_config.json")
    print(f"  data/train_sample.csv")
    print(f"  model/  (sklearn model)")
```

### Advanced Artifact Patterns

```py
import mlflow
import numpy as np
import tempfile
import os

# ── Logging directories ───────────────────────────────────────────
def log_directory_as_artifacts(local_dir: str,
                                 artifact_path: str = "") -> None:
    """Log an entire directory of files as artifacts"""
    mlflow.log_artifacts(local_dir, artifact_path=artifact_path)
    print(f"Logged directory '{local_dir}' to '{artifact_path}'")


# ── Custom artifact logging ───────────────────────────────────────
def log_numpy_array(array: np.ndarray, name: str,
                     artifact_path: str = "arrays") -> None:
    """Log a numpy array as an artifact"""
    with tempfile.TemporaryDirectory() as tmp_dir:
        file_path = os.path.join(tmp_dir, f"{name}.npy")
        np.save(file_path, array)
        mlflow.log_artifact(file_path, artifact_path=artifact_path)


def log_dataframe(df: pd.DataFrame, name: str,
                   artifact_path: str = "data",
                   format: str = "csv") -> None:
    """Log a DataFrame as artifact in various formats"""
    with tempfile.TemporaryDirectory() as tmp_dir:
        if format == "csv":
            path = os.path.join(tmp_dir, f"{name}.csv")
            df.to_csv(path, index=False)
        elif format == "parquet":
            path = os.path.join(tmp_dir, f"{name}.parquet")
            df.to_parquet(path, index=False)
        elif format == "json":
            path = os.path.join(tmp_dir, f"{name}.json")
            df.to_json(path, orient='records', indent=2)

        mlflow.log_artifact(path, artifact_path=artifact_path)
        print(f"Logged {format} artifact: {artifact_path}/{name}.{format}")


# ── Log figures from matplotlib ───────────────────────────────────
def log_matplotlib_figure(fig: plt.Figure, name: str,
                            artifact_path: str = "plots") -> None:
    """Log a matplotlib figure as artifact"""
    with tempfile.TemporaryDirectory() as tmp_dir:
        path = os.path.join(tmp_dir, f"{name}.png")
        fig.savefig(path, dpi=150, bbox_inches='tight')
        mlflow.log_artifact(path, artifact_path=artifact_path)
        plt.close(fig)


# ── Context manager for temporary file logging ─────────────────────
class MLflowArtifactLogger:
    """
    Context manager that creates a temp directory and logs
    everything in it to MLflow when the context exits.
    
    Usage:
    with MLflowArtifactLogger("results") as artifact_dir:
        plt.savefig(f"{artifact_dir}/plot.png")
        df.to_csv(f"{artifact_dir}/data.csv")
    # All files in artifact_dir are now in MLflow
    """

    def __init__(self, artifact_path: str = ""):
        self.artifact_path = artifact_path
        self._tmp_dir      = None

    def __enter__(self) -> str:
        self._tmp_dir = tempfile.mkdtemp()
        return self._tmp_dir

    def __exit__(self, *args):
        if self._tmp_dir and os.path.exists(self._tmp_dir):
            mlflow.log_artifacts(self._tmp_dir,
                                  artifact_path=self.artifact_path)
            # Cleanup
            import shutil
            shutil.rmtree(self._tmp_dir)


# ── Demo ──────────────────────────────────────────────────────────
mlflow.set_experiment("advanced_artifacts")

with mlflow.start_run(run_name="artifact_patterns_demo"):
    mlflow.log_param("demo", "artifact_logging_patterns")

    # Log numpy arrays
    embeddings = np.random.randn(100, 128)
    labels     = np.random.randint(0, 5, 100)
    log_numpy_array(embeddings, "doc_embeddings")
    log_numpy_array(labels,     "cluster_labels")

    # Log DataFrames
    results_df = pd.DataFrame({
        "model":    ["RF", "GBT", "XGB"],
        "accuracy": [0.87, 0.91, 0.92],
        "f1":       [0.86, 0.90, 0.91],
        "train_time_s": [12.3, 45.2, 38.1]
    })
    log_dataframe(results_df, "experiment_results", format="csv")

    # Use context manager for batch artifact logging
    with MLflowArtifactLogger("batch_results") as artifact_dir:
        # Save multiple files in the temp directory
        for i in range(3):
            fig, ax = plt.subplots(figsize=(6, 4))
            ax.plot(np.random.cumsum(np.random.randn(50)))
            ax.set_title(f"Training Curve - Fold {i+1}")
            fig.savefig(f"{artifact_dir}/fold_{i+1}_curve.png",
                        dpi=100, bbox_inches='tight')
            plt.close(fig)

        # Save a summary JSON
        summary = {"total_folds": 3, "mean_accuracy": 0.89}
        with open(f"{artifact_dir}/cv_summary.json", 'w') as f:
            json.dump(summary, f, indent=2)

    # All files in artifact_dir are now in MLflow
    print("✓ Batch artifacts logged via context manager")

    mlflow.log_metric("embedding_dim", 128)
    mlflow.log_metric("n_documents",   100)
```

### 86.4 MLflow Projects

```py
"""
MLflow Projects package ML code for reproducibility.

Project structure:
    my_project/
    ├── MLproject          ← defines entry points and parameters
    ├── conda.yaml         ← environment specification
    ├── train.py           ← training code
    ├── preprocess.py      ← data preprocessing
    └── evaluate.py        ← evaluation code

MLproject file example:
───────────────────────────────────────
name: my_ml_project

conda_env: conda.yaml
# Or: python_env: python_env.yaml

entry_points:
  train:
    parameters:
      n_estimators:
        type: int
        default: 100
      max_depth:
        type: int
        default: 5
      learning_rate:
        type: float
        default: 0.01
      data_path:
        type: str
        default: "data/train.csv"
    command: "python train.py
              --n_estimators {n_estimators}
              --max_depth {max_depth}
              --learning_rate {learning_rate}
              --data_path {data_path}"

  evaluate:
    parameters:
      model_uri: str
      test_data: str
    command: "python evaluate.py
              --model_uri {model_uri}
              --test_data {test_data}"
───────────────────────────────────────

Run from command line:
  mlflow run . -P n_estimators=200 -P max_depth=8
  mlflow run github.com/user/repo -P n_estimators=200
  mlflow run . --entry-point evaluate -P model_uri=runs:/abc123/model

Run from Python:
  mlflow.projects.run(
      uri=".",
      entry_point="train",
      parameters={"n_estimators": 200, "max_depth": 8},
      experiment_name="my_experiment"
  )
"""


def create_mlproject_files(project_dir: str) -> None:
    """Create a complete MLflow project structure"""
    os.makedirs(project_dir, exist_ok=True)
    os.makedirs(f"{project_dir}/data", exist_ok=True)

    # ── MLproject ──────────────────────────────────────────────
    mlproject_content = """name: ml_classification_project

conda_env: conda.yaml

entry_points:
  train:
    parameters:
      n_estimators:
        type: int
        default: 100
      max_depth:
        type: int
        default: 5
      learning_rate:
        type: float
        default: 0.01
      min_samples_split:
        type: int
        default: 5
      experiment_name:
        type: str
        default: "classification"
    command: >
      python train.py
      --n_estimators {n_estimators}
      --max_depth {max_depth}
      --learning_rate {learning_rate}
      --min_samples_split {min_samples_split}
      --experiment_name {experiment_name}

  hyperparameter_search:
    parameters:
      n_trials:
        type: int
        default: 20
      experiment_name:
        type: str
        default: "hyperparam_search"
    command: >
      python hyperparameter_search.py
      --n_trials {n_trials}
      --experiment_name {experiment_name}
"""

    # ── conda.yaml ─────────────────────────────────────────────
    conda_content = """name: ml_env
channels:
  - defaults
  - conda-forge
dependencies:
  - python=3.11
  - pip
  - pip:
    - mlflow>=2.8.0
    - scikit-learn>=1.3.0
    - numpy>=1.26.0
    - pandas>=2.0.0
    - matplotlib>=3.8.0
    - seaborn>=0.13.0
"""

    # ── train.py ───────────────────────────────────────────────
    train_py_content = '''"""
MLflow Project training script.
Called by: mlflow run . -P n_estimators=200
"""

import argparse
import mlflow
import mlflow.sklearn
from sklearn.datasets import make_classification
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, roc_auc_score
from mlflow.models.signature import infer_signature
import numpy as np

def parse_args():
    parser = argparse.ArgumentParser()
    parser.add_argument("--n_estimators",      type=int,   default=100)
    parser.add_argument("--max_depth",          type=int,   default=5)
    parser.add_argument("--learning_rate",      type=float, default=0.01)
    parser.add_argument("--min_samples_split",  type=int,   default=5)
    parser.add_argument("--experiment_name",    type=str,   default="classification")
    return parser.parse_args()

def main():
    args = parse_args()
    mlflow.set_experiment(args.experiment_name)

    with mlflow.start_run():
        # Log parameters
        mlflow.log_params({
            "n_estimators":     args.n_estimators,
            "max_depth":        args.max_depth,
            "learning_rate":    args.learning_rate,
            "min_samples_split": args.min_samples_split
        })

        # Data
        X, y = make_classification(n_samples=1000, n_features=15,
                                    random_state=42)
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )

        # Train
        model = GradientBoostingClassifier(
            n_estimators    = args.n_estimators,
            max_depth       = args.max_depth,
            learning_rate   = args.learning_rate,
            min_samples_split = args.min_samples_split,
            random_state    = 42
        )
        model.fit(X_train, y_train)

        # Evaluate
        y_pred  = model.predict(X_test)
        y_proba = model.predict_proba(X_test)[:, 1]

        mlflow.log_metrics({
            "accuracy": accuracy_score(y_test, y_pred),
            "f1":       f1_score(y_test, y_pred),
            "roc_auc":  roc_auc_score(y_test, y_proba)
        })

        # Log model
        signature = infer_signature(X_train, y_pred)
        mlflow.sklearn.log_model(model, "model", signature=signature)

        print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")

if __name__ == "__main__":
    main()
'''

    # Write files
    with open(f"{project_dir}/MLproject", 'w') as f:
        f.write(mlproject_content)

    with open(f"{project_dir}/conda.yaml", 'w') as f:
        f.write(conda_content)

    with open(f"{project_dir}/train.py", 'w') as f:
        f.write(train_py_content)

    print(f"MLflow project created at: {project_dir}/")
    print(f"  {project_dir}/MLproject")
    print(f"  {project_dir}/conda.yaml")
    print(f"  {project_dir}/train.py")
    print(f"\nRun with: mlflow run {project_dir} -P n_estimators=200")


# create_mlproject_files("my_ml_project")
```

### 86.5 MLflow Models

### Model Flavors and Custom Models

```py
import mlflow
import mlflow.sklearn
import mlflow.pytorch
import mlflow.pyfunc
import numpy as np
import pandas as pd
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

mlflow.set_experiment("model_flavors_demo")

# ── Flavor 1: scikit-learn Pipeline ──────────────────────────────
with mlflow.start_run(run_name="sklearn_pipeline"):
    X, y      = make_classification(n_samples=500, n_features=10,
                                      random_state=42)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Log a full sklearn Pipeline (preprocessing + model)
    pipeline = Pipeline([
        ('scaler', StandardScaler()),
        ('clf',    RandomForestClassifier(n_estimators=50, random_state=42))
    ])
    pipeline.fit(X_train, y_train)

    acc       = accuracy_score(y_test, pipeline.predict(X_test))
    signature = infer_signature(X_train, pipeline.predict(X_train))

    mlflow.sklearn.log_model(
        sk_model        = pipeline,
        artifact_path   = "pipeline",
        signature       = signature,
        input_example   = X_train[:3]
    )
    mlflow.log_metric("accuracy", acc)
    print(f"✓ sklearn Pipeline logged (accuracy: {acc:.4f})")


# ── Flavor 2: Custom PyFunc model ────────────────────────────────
class EnsembleModel(mlflow.pyfunc.PythonModel):
    """
    Custom model that wraps multiple sklearn models.
    Use pyfunc when your model doesn't fit a standard flavor.

    All custom models must implement:
    - load_context(context): load artifacts
    - predict(context, model_input): produce predictions

    This enables:
    - Custom preprocessing logic
    - Ensemble models
    - Models with external dependencies
    - Post-processing of model outputs
    """

    def load_context(self, context):
        """
        Called once when model is loaded.
        Load artifacts from the context (files logged with the model).
        """
        import pickle

        # Load models from logged artifacts
        with open(context.artifacts["model_1"], 'rb') as f:
            self.model_1 = pickle.load(f)
        with open(context.artifacts["model_2"], 'rb') as f:
            self.model_2 = pickle.load(f)

        # Load config
        with open(context.artifacts["config"], 'r') as f:
            self.config = json.load(f)

        print(f"Ensemble loaded: {self.config['model_names']}")

    def predict(self, context, model_input: pd.DataFrame) -> np.ndarray:
        """
        Called for each inference request.
        model_input is always a pandas DataFrame.
        """
        X = model_input.values

        # Ensemble: average of both models' probabilities
        proba_1 = self.model_1.predict_proba(X)[:, 1]
        proba_2 = self.model_2.predict_proba(X)[:, 1]

        avg_proba  = (proba_1 + proba_2) / 2
        threshold  = self.config.get("threshold", 0.5)
        predictions = (avg_proba >= threshold).astype(int)

        return predictions


with mlflow.start_run(run_name="custom_ensemble_pyfunc"):
    import pickle
    import tempfile

    X, y      = make_classification(n_samples=600, n_features=10,
                                      random_state=42)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Train two models for the ensemble
    from sklearn.linear_model import LogisticRegression

    model_1 = RandomForestClassifier(n_estimators=50, random_state=42)
    model_2 = LogisticRegression(random_state=42, max_iter=200)
    model_1.fit(X_train, y_train)
    model_2.fit(X_train, y_train)

    config = {
        "model_names": ["RandomForest", "LogisticRegression"],
        "threshold":   0.5,
        "version":     "1.0"
    }

    # Save artifacts to temp directory
    with tempfile.TemporaryDirectory() as tmp_dir:
        m1_path     = os.path.join(tmp_dir, "model_1.pkl")
        m2_path     = os.path.join(tmp_dir, "model_2.pkl")
        cfg_path    = os.path.join(tmp_dir, "config.json")

        with open(m1_path, 'wb') as f:
            pickle.dump(model_1, f)
        with open(m2_path, 'wb') as f:
            pickle.dump(model_2, f)
        with open(cfg_path, 'w') as f:
            json.dump(config, f)

        # Define artifact paths (mlflow will copy these)
        artifacts = {
            "model_1": m1_path,
            "model_2": m2_path,
            "config":  cfg_path
        }

        # Log the custom pyfunc model
        mlflow.pyfunc.log_model(
            artifact_path  = "ensemble_model",
            python_model   = EnsembleModel(),
            artifacts      = artifacts,
            input_example  = pd.DataFrame(X_train[:3])
        )

    # Test the ensemble
    X_df       = pd.DataFrame(X_test)
    # Would normally load model from MLflow:
    # loaded   = mlflow.pyfunc.load_model(f"runs:/{run.info.run_id}/ensemble_model")
    # preds    = loaded.predict(X_df)

    # Manual prediction for demo
    proba_1    = model_1.predict_proba(X_test)[:, 1]
    proba_2    = model_2.predict_proba(X_test)[:, 1]
    avg_proba  = (proba_1 + proba_2) / 2
    preds      = (avg_proba >= 0.5).astype(int)
    acc        = accuracy_score(y_test, preds)

    mlflow.log_metric("ensemble_accuracy", acc)
    mlflow.log_params({"threshold": 0.5, "n_models": 2})

    print(f"✓ Custom pyfunc ensemble logged (accuracy: {acc:.4f})")
```

### 86.6 MLflow Model Registry

### Registering and Managing Models

```py
from mlflow.tracking import MlflowClient
from mlflow.entities.model_registry import ModelVersion
import mlflow
import time

client = MlflowClient()

# ── Step 1: Create a registered model ─────────────────────────────
MODEL_NAME = "ProductionClassifier"

def ensure_registered_model(name: str) -> None:
    """Create registered model if it doesn't exist"""
    try:
        client.create_registered_model(
            name        = name,
            description = "Binary classifier for production use. "
                          "Trained on synthetic classification data."
        )
        print(f"✓ Created registered model: '{name}'")
    except Exception:
        print(f"  Model '{name}' already exists")


ensure_registered_model(MODEL_NAME)

# ── Step 2: Register a model version ──────────────────────────────
mlflow.set_experiment("model_registry_demo")

def train_and_register(params: dict,
                        model_name: str,
                        description: str = "") -> str:
    """Train a model and register it in the Model Registry"""

    X, y      = make_classification(n_samples=800, n_features=10,
                                      random_state=42)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    with mlflow.start_run() as run:
        mlflow.log_params(params)

        model     = GradientBoostingClassifier(**params, random_state=42)
        model.fit(X_train, y_train)

        y_pred    = model.predict(X_test)
        y_proba   = model.predict_proba(X_test)[:, 1]

        metrics = {
            "accuracy": accuracy_score(y_test, y_pred),
            "f1":       f1_score(y_test, y_pred),
            "roc_auc":  roc_auc_score(y_test, y_proba)
        }
        mlflow.log_metrics(metrics)

        signature = infer_signature(X_train, y_pred)

        # Register model directly in log_model
        mlflow.sklearn.log_model(
            sk_model              = model,
            artifact_path         = "model",
            signature             = signature,
            registered_model_name = model_name    # ← registers automatically
        )

        run_id = run.info.run_id
        print(f"  Run {run_id[:8]}... | "
              f"acc={metrics['accuracy']:.4f} | "
              f"auc={metrics['roc_auc']:.4f}")

    return run_id


# Train and register multiple versions
print("Training and registering model versions:")
print("-" * 60)

configs = [
    {"n_estimators": 100, "max_depth": 3, "learning_rate": 0.1},
    {"n_estimators": 200, "max_depth": 4, "learning_rate": 0.05},
    {"n_estimators": 300, "max_depth": 5, "learning_rate": 0.03},
]

run_ids = []
for i, config in enumerate(configs, 1):
    print(f"Version {i}:", end=" ")
    run_id = train_and_register(config, MODEL_NAME)
    run_ids.append(run_id)
    time.sleep(0.5)   # Ensure different timestamps

print("\n✓ Three model versions registered")


# ── Step 3: Query registered model versions ────────────────────────
print(f"\n--- Registered Model: {MODEL_NAME} ---")
versions = client.search_model_versions(f"name='{MODEL_NAME}'")

print(f"\n{'Version':<10} {'Stage':<15} {'Run ID':<15} {'Status':<12}")
print("-" * 55)
for v in versions:
    print(f"v{v.version:<9} {v.current_stage:<15} "
          f"{v.run_id[:8]:<15} {v.status:<12}")


# ── Step 4: Add descriptions and tags to versions ─────────────────
for version in versions:
    v_num = version.version

    # Update version description
    client.update_model_version(
        name        = MODEL_NAME,
        version     = v_num,
        description = f"Version {v_num}: "
                      f"n_estimators={configs[int(v_num)-1]['n_estimators']}, "
                      f"trained {datetime.now().strftime('%Y-%m-%d')}"
    )

    # Set version tags
    client.set_model_version_tag(
        name    = MODEL_NAME,
        version = v_num,
        key     = "framework",
        value   = "scikit-learn"
    )

print("\n✓ Descriptions and tags added to all versions")


# ── Step 5: Stage transitions ─────────────────────────────────────
"""
MLflow Model Registry Stages:
  None      → model registered but not assigned a stage
  Staging   → model under evaluation/testing
  Production → model serving live traffic
  Archived  → retired model (replaced or deprecated)

Workflow:
  None → Staging → Production → Archived
               ↗ (if evaluation passes)
"""

def promote_to_staging(model_name: str, version: str) -> None:
    """Promote a model version to Staging"""
    client.transition_model_version_stage(
        name    = model_name,
        version = version,
        stage   = "Staging",
        archive_existing_versions = False
    )
    print(f"✓ Model v{version} promoted to Staging")


def promote_to_production(model_name: str,
                           version: str,
                           archive_current: bool = True) -> None:
    """
    Promote a model version to Production.
    Optionally archive the current production model.
    """
    client.transition_model_version_stage(
        name    = model_name,
        version = version,
        stage   = "Production",
        archive_existing_versions = archive_current
        # archive_existing_versions=True automatically
        # moves current Production → Archived
    )
    print(f"✓ Model v{version} promoted to Production "
          f"({'archived previous' if archive_current else 'kept previous'})")


def archive_version(model_name: str, version: str) -> None:
    """Archive a model version"""
    client.transition_model_version_stage(
        name    = model_name,
        version = version,
        stage   = "Archived"
    )
    print(f"✓ Model v{version} archived")


# Stage management workflow
print("\n--- Stage Management ---")
promote_to_staging(MODEL_NAME, "1")
time.sleep(0.2)
promote_to_staging(MODEL_NAME, "2")
time.sleep(0.2)

# After evaluation: promote best to production
promote_to_production(MODEL_NAME, "3", archive_current=True)

# Get current production model
production_versions = client.get_latest_versions(
    MODEL_NAME, stages=["Production"]
)
staging_versions    = client.get_latest_versions(
    MODEL_NAME, stages=["Staging"]
)

print(f"\nCurrent Production: "
      f"v{production_versions[0].version if production_versions else 'None'}")
print(f"Current Staging:    "
      f"v{staging_versions[0].version if staging_versions else 'None'}")


# ── Step 6: Load model from registry ──────────────────────────────
def load_production_model(model_name: str):
    """
    Load the current production model.
    This is how your inference service loads models.
    """
    # Always load the latest Production version
    model_uri = f"models:/{model_name}/Production"

    print(f"\nLoading model from: {model_uri}")
    loaded_model = mlflow.pyfunc.load_model(model_uri)

    return loaded_model


def load_specific_version(model_name: str, version: int):
    """Load a specific model version by number"""
    model_uri    = f"models:/{model_name}/{version}"
    loaded_model = mlflow.sklearn.load_model(model_uri)
    return loaded_model


# Load and use the production model
# prod_model = load_production_model(MODEL_NAME)
# X_new      = np.random.randn(5, 10)
# preds      = prod_model.predict(pd.DataFrame(X_new))

print("\n--- Model URI Patterns ---")
print(f"  Production:       models:/{MODEL_NAME}/Production")
print(f"  Staging:          models:/{MODEL_NAME}/Staging")
print(f"  Specific version: models:/{MODEL_NAME}/3")
print(f"  From run:         runs:/{{run_id}}/model")
```

### 86.7 Interview Questions

### Beginner Level

What is MLflow and what problem does it solve?

MLflow is an open-source platform for managing the complete machine learning lifecycle. It solves the experiment reproducibility problem — without tracking, it is nearly impossible to remember which combination of hyperparameters, data version, and code produced your best model. MLflow records every experiment run with its parameters, metrics, and artifacts in a searchable, comparable database. It also solves the model deployment problem by packaging models in a standard format that can be deployed to any target without framework-specific glue code. The four components are Tracking (records experiments), Projects (packages reproducible code), Models (packages model artifacts), and Model Registry (manages model versions and lifecycle stages).

What is the difference between parameters and metrics in MLflow?

Parameters are inputs to your training run — hyperparameters and configuration values you set before training begins, like learning_rate=0.001, n_estimators=100, or batch_size=32. They are fixed for the duration of the run. Metrics are outputs — values you measure during or after training, like accuracy=0.94, val_loss=0.23, or roc_auc=0.97. Metrics can be logged at multiple steps to create time-series (training curves), while parameters are logged once. In the MLflow UI, you can filter and sort runs by metrics to find the best configuration, and you can plot metrics over time to diagnose training behavior.

What are MLflow artifacts and give three examples of what you would log?

Artifacts are files associated with a training run — anything that is not a scalar parameter or metric. Three important examples: (1) Model files — the serialized trained model (model.pkl, PyTorch state_dict.pt) which is what you need to deploy or resume training. (2) Plots — confusion matrices, ROC curves, feature importance charts, training curves — visual evidence of model quality that cannot be reduced to a single number. (3) Configuration files — JSON or YAML files recording the full training configuration, data schema, or preprocessing steps needed to reproduce the result. Artifacts are stored in the artifact store (local filesystem or cloud storage like S3) and referenced by the tracking server.

### Intermediate Level

Explain the MLflow Model Registry workflow for promoting a model to production.

The typical workflow has four stages. First, a model is logged during a training run and registered in the Model Registry — it starts in the None stage with an auto-incremented version number. Second, it is promoted to Staging by a team member or automated CI pipeline after code review, where it undergoes integration testing, shadow mode evaluation against live traffic, and A/B testing. Third, if evaluation passes defined quality gates (accuracy above threshold, latency within SLA, no regressions), the model is transitioned to Production using client.transition_model_version_stage(). This optionally archives the previous production model automatically. Fourth, when the model is superseded, it moves to Archived. Your serving infrastructure always loads models:/ModelName/Production so it automatically picks up new production models without code changes.

How would you use MLflow to implement hyperparameter search with experiment comparison?

```py
You run multiple training runs within the same experiment, each with different hyperparameter values. Each run logs its hyperparameters as parameters and its validation metrics as metrics. After all runs complete, you query results programmatically using mlflow.search_runs(experiment_ids=[exp_id]) which returns a pandas DataFrame with one row per run. You can then filter (df[df['metrics.val_accuracy'] > 0.90]), sort (df.sort_values('metrics.roc_auc', ascending=False)), and select the best run. The MLflow UI provides a parallel coordinates plot that visualizes how each hyperparameter value correlates with final metrics — invaluable for understanding the search space. Finally, you register the best model directly from its run ID using mlflow.register_model(f"runs:/{best_run_id}/model", "ModelName").
```

### Advanced Level

How would you design an MLflow-based CI/CD pipeline for automated model validation and deployment?

The pipeline has five stages. First, the CI system triggers on a new pull request and runs the training script with a reduced dataset to validate code correctness, logging all metrics to a new MLflow experiment. Second, if the code is merged to main, a full training run executes and the model is registered to the Model Registry in None stage. Third, an automated validation job loads the new model version and runs it against a holdout validation set, computing metrics against defined thresholds — accuracy must exceed the current production model by at least 0.5%, latency must be under 50ms at p99. Fourth, if validation passes, the pipeline calls client.transition_model_version_stage("ModelName", version, "Production") and updates the serving infrastructure to load the new model. Fifth, a post-deployment monitoring job runs for 24 hours, comparing live prediction distributions against training distributions — if data drift exceeds thresholds, it automatically triggers a rollback by promoting the previous archived version back to Production. MLflow's run metadata (git commit hash, parent run ID) provides complete lineage throughout.

### Practical Exercises

Exercise 1: Build a MLflowHyperparameterSearch class that runs a grid search over a parameter grid, logs each combination as a separate MLflow run, and at the end automatically registers the best model to the Model Registry with a tag indicating which metric was used for selection.

Exercise 2: Implement an ExperimentAnalyzer that queries all runs from a given experiment using mlflow.search_runs(), produces a comparison DataFrame sorted by validation metric, generates a parallel coordinates plot of hyperparameters vs metrics, and outputs a markdown report summarizing the top 5 runs.

Exercise 3: Create a MLflowModelMonitor that loads the current production model from the registry, runs it on a sample of new data, compares the prediction distribution to the training distribution logged as an artifact, and logs a drift score to a monitoring experiment. If drift exceeds a threshold, log a warning tag to the production model version.

Exercise 4: Write a complete MLflowPyTorchTrainer that: logs model architecture as a tag, logs per-epoch train and validation loss/accuracy at each step, saves the best model checkpoint as an artifact when validation improves, logs a training curve plot at the end of training, and registers the final model with a custom pyfunc wrapper that handles tensor conversion.

Exercise 5: Build an AB_TestEvaluator that loads two model versions from the registry (champion and challenger), runs both on the same test set, computes statistical significance of the performance difference using a paired t-test, logs results to a dedicated AB testing experiment, and outputs a recommendation on whether to promote the challenger to production.

### Mini Project: End-to-End MLflow ML System

```py
# mlflow_ml_system.py
# Complete MLflow integration: tracking, comparison, registry, serving

import mlflow
import mlflow.sklearn
import mlflow.pyfunc
from mlflow.tracking import MlflowClient
from mlflow.models.signature import infer_signature

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import (RandomForestClassifier,
                               GradientBoostingClassifier)
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.metrics import (accuracy_score, f1_score, roc_auc_score,
                              precision_score, recall_score,
                              confusion_matrix)
from scipy import stats
import json
import os
import time
import warnings
from typing import Dict, List, Tuple, Any
from datetime import datetime
import tempfile

warnings.filterwarnings('ignore')

# ── Configuration ─────────────────────────────────────────────────
EXPERIMENT_NAME   = "ml_system_benchmark_2026"
MODEL_REGISTRY_NAME = "BestProductionModel"
TRACKING_URI      = "./mlruns"
QUALITY_THRESHOLD = 0.85    # Minimum accuracy for registration

mlflow.set_tracking_uri(TRACKING_URI)
client = MlflowClient()


# ── Data Generator ────────────────────────────────────────────────
class DataManager:
    """
    Manages dataset creation, splitting, and logging.
    Logs data statistics as MLflow artifacts for reproducibility.
    """

    def __init__(self, n_samples: int = 2000,
                  n_features: int = 20,
                  n_informative: int = 12,
                  random_state: int = 42):
        self.n_samples     = n_samples
        self.n_features    = n_features
        self.n_informative = n_informative
        self.random_state  = random_state
        self.X             = None
        self.y             = None

    def generate(self) -> Tuple[np.ndarray, np.ndarray]:
        """Generate and return dataset"""
        self.X, self.y = make_classification(
            n_samples      = self.n_samples,
            n_features     = self.n_features,
            n_informative  = self.n_informative,
            n_redundant     = 3,
            n_clusters_per_class = 2,
            class_sep      = 0.8,
            random_state   = self.random_state
        )
        return self.X, self.y

    def get_splits(self, test_size: float = 0.2,
                    val_size:  float = 0.1) -> dict:
        """Create train/val/test splits"""
        X_temp, X_test, y_temp, y_test = train_test_split(
            self.X, self.y,
            test_size    = test_size,
            random_state = self.random_state,
            stratify     = self.y
        )

        val_fraction = val_size / (1 - test_size)
        X_train, X_val, y_train, y_val = train_test_split(
            X_temp, y_temp,
            test_size    = val_fraction,
            random_state = self.random_state,
            stratify     = y_temp
        )

        return {
            "X_train": X_train, "y_train": y_train,
            "X_val":   X_val,   "y_val":   y_val,
            "X_test":  X_test,  "y_test":  y_test
        }

    def log_data_stats(self, splits: dict) -> None:
        """Log dataset statistics as MLflow artifact"""
        stats_data = {
            "dataset": {
                "n_samples":     int(self.n_samples),
                "n_features":    int(self.n_features),
                "n_informative": int(self.n_informative),
                "class_balance": {
                    "class_0": int((self.y == 0).sum()),
                    "class_1": int((self.y == 1).sum()),
                    "ratio":   float((self.y == 1).mean())
                }
            },
            "splits": {
                "train": int(len(splits["X_train"])),
                "val":   int(len(splits["X_val"])),
                "test":  int(len(splits["X_test"]))
            },
            "feature_stats": {
                "mean":  float(self.X.mean()),
                "std":   float(self.X.std()),
                "min":   float(self.X.min()),
                "max":   float(self.X.max())
            }
        }

        with tempfile.NamedTemporaryFile(
            mode='w', suffix='.json', delete=False
        ) as f:
            json.dump(stats_data, f, indent=2)
            tmp_path = f.name

        mlflow.log_artifact(tmp_path, artifact_path="data")
        os.unlink(tmp_path)

        # Log key metrics directly
        mlflow.log_params({
            "data_n_samples":     self.n_samples,
            "data_n_features":    self.n_features,
            "data_n_informative": self.n_informative,
            "data_class_balance": round(float((self.y == 1).mean()), 3)
        })


# ── Model Trainer ─────────────────────────────────────────────────
class ModelTrainer:
    """
    Trains models and logs everything to MLflow.
    Each trainer instance corresponds to one MLflow run.
    """

    def __init__(self, model_name: str, model, params: dict):
        self.model_name  = model_name
        self.model       = model
        self.params      = params
        self.run_id      = None
        self.metrics     = {}

    def train_and_log(self, data: dict,
                       experiment_name: str) -> str:
        """Complete training with full MLflow logging"""

        mlflow.set_experiment(experiment_name)

        with mlflow.start_run(run_name=self.model_name) as run:
            self.run_id = run.info.run_id

            # ── Log params ───────────────────────────────────────
            mlflow.log_params(self.params)
            mlflow.set_tags({
                "model_type": self.model_name,
                "framework":  "scikit-learn",
                "developer":  "ml_engineer",
                "dataset":    "synthetic_v1"
            })

            # ── Log data stats ───────────────────────────────────
            # (called by DataManager usually, but included here for demo)
            mlflow.log_params({
                "train_size": len(data["X_train"]),
                "val_size":   len(data["X_val"]),
                "test_size":  len(data["X_test"])
            })

            # ── Training ─────────────────────────────────────────
            start_time  = time.time()
            pipeline    = Pipeline([
                ('scaler', StandardScaler()),
                ('model',  self.model)
            ])
            pipeline.fit(data["X_train"], data["y_train"])
            train_time  = time.time() - start_time

            mlflow.log_metric("train_time_seconds", train_time)

            # ── Validation metrics ────────────────────────────────
            for split_name, X_key, y_key in [
                ("val",  "X_val",  "y_val"),
                ("test", "X_test", "y_test")
            ]:
                X    = data[X_key]
                y    = data[y_key]
                pred = pipeline.predict(X)
                prob = pipeline.predict_proba(X)[:, 1] \
                       if hasattr(pipeline, 'predict_proba') else None

                split_metrics = {
                    f"{split_name}_accuracy":  accuracy_score(y, pred),
                    f"{split_name}_f1":        f1_score(y, pred),
                    f"{split_name}_precision": precision_score(y, pred),
                    f"{split_name}_recall":    recall_score(y, pred),
                }

                if prob is not None:
                    split_metrics[f"{split_name}_roc_auc"] = \
                        roc_auc_score(y, prob)

                mlflow.log_metrics(split_metrics)
                self.metrics.update(split_metrics)

            # ── Cross-validation ──────────────────────────────────
            cv_scores = cross_val_score(
                pipeline,
                np.vstack([data["X_train"], data["X_val"]]),
                np.hstack([data["y_train"], data["y_val"]]),
                cv=5, scoring='accuracy'
            )
            mlflow.log_metrics({
                "cv_mean_accuracy": cv_scores.mean(),
                "cv_std_accuracy":  cv_scores.std()
            })
            self.metrics["cv_mean_accuracy"] = cv_scores.mean()

            # ── Confusion matrix plot ─────────────────────────────
            cm      = confusion_matrix(data["y_test"],
                                        pipeline.predict(data["X_test"]))
            fig, ax = plt.subplots(figsize=(6, 5))
            sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
                        ax=ax,
                        xticklabels=['Neg', 'Pos'],
                        yticklabels=['Neg', 'Pos'])
            ax.set_title(f'Confusion Matrix — {self.model_name}')
            ax.set_ylabel('True')
            ax.set_xlabel('Predicted')
            plt.tight_layout()

            with tempfile.NamedTemporaryFile(
                suffix='.png', delete=False
            ) as f:
                plt.savefig(f.name, dpi=120, bbox_inches='tight')
                mlflow.log_artifact(f.name, artifact_path="plots")
                os.unlink(f.name)
            plt.close()

            # ── Log model ─────────────────────────────────────────
            signature = infer_signature(
                data["X_train"],
                pipeline.predict(data["X_train"])
            )
            mlflow.sklearn.log_model(
                sk_model      = pipeline,
                artifact_path = "model",
                signature     = signature,
                input_example = data["X_train"][:3]
            )

            self.pipeline = pipeline

            # ── Summary ───────────────────────────────────────────
            print(f"  {self.model_name:<30} | "
                  f"val_acc={self.metrics['val_accuracy']:.4f} | "
                  f"test_acc={self.metrics['test_accuracy']:.4f} | "
                  f"cv={self.metrics['cv_mean_accuracy']:.4f}±"
                  f"{cv_scores.std():.4f} | "
                  f"time={train_time:.1f}s")

        return self.run_id


# ── Experiment Comparator ─────────────────────────────────────────
class ExperimentComparator:
    """
    Compares all runs in an experiment and selects the best model.
    Generates comparison reports and visualizations.
    """

    def __init__(self, experiment_name: str):
        self.experiment_name = experiment_name

    def get_results(self) -> pd.DataFrame:
        """Query all runs and return as DataFrame"""
        runs_df = mlflow.search_runs(
            experiment_names = [self.experiment_name],
            filter_string    = "status = 'FINISHED'",
            order_by         = ["metrics.test_accuracy DESC"]
        )
        return runs_df

    def get_best_run(self,
                      metric: str = "metrics.test_accuracy") -> pd.Series:
        """Return the best run by given metric"""
        df = self.get_results()
        if df.empty:
            raise ValueError("No completed runs found")
        return df.iloc[0]   # Already sorted by metric

    def generate_comparison_report(self) -> pd.DataFrame:
        """Generate a formatted comparison table"""
        df = self.get_results()

        if df.empty:
            print("No runs found")
            return df

        # Select relevant columns
        metric_cols = [c for c in df.columns
                       if c.startswith("metrics.")
                       and any(m in c for m in ["accuracy", "f1",
                                                  "roc_auc", "cv_"])]
        param_cols  = [c for c in df.columns
                       if c.startswith("params.")
                       and c not in ["params.developer",
                                      "params.train_size"]]

        display_cols = (["tags.model_type"] + metric_cols[:5]
                        + ["metrics.train_time_seconds"])
        available    = [c for c in display_cols if c in df.columns]

        report = df[available].copy()
        report.columns = [c.replace("tags.", "").replace("metrics.", "")
                           .replace("params.", "")
                          for c in report.columns]

        print("\n" + "="*80)
        print("EXPERIMENT COMPARISON REPORT")
        print("="*80)
        print(f"Experiment: {self.experiment_name}")
        print(f"Total runs: {len(df)}")
        print()
        print(report.to_string(index=False, float_format='{:.4f}'.format))

        return df

    def plot_comparison(self, df: pd.DataFrame) -> None:
        """Visualize comparison across models"""
        if df.empty or "tags.model_type" not in df.columns:
            return

        metric_cols = [c for c in df.columns
                       if c.startswith("metrics.")
                       and any(m in c for m in ["val_accuracy",
                                                  "test_accuracy",
                                                  "cv_mean"])]

        if not metric_cols:
            return

        fig, axes = plt.subplots(1, 2, figsize=(16, 6))
        fig.suptitle("Model Comparison Dashboard",
                      fontweight='bold', fontsize=14)

        # Plot 1: Metric comparison bar chart
        models    = df["tags.model_type"].tolist()
        for i, col in enumerate(metric_cols[:3]):
            metric_name = col.replace("metrics.", "")
            values      = df[col].tolist()
            x           = np.arange(len(models))
            width       = 0.25
            axes[0].bar(x + i*width, values, width,
                        label=metric_name, alpha=0.8)

        axes[0].set_xticks(np.arange(len(models)) + width)
        axes[0].set_xticklabels(models, rotation=30, ha='right')
        axes[0].set_ylabel('Score')
        axes[0].set_title('Metrics by Model')
        axes[0].legend()
        axes[0].set_ylim(0.5, 1.0)
        axes[0].grid(axis='y', alpha=0.3)

        # Plot 2: Val vs Test accuracy scatter
        val_key  = "metrics.val_accuracy"
        test_key = "metrics.test_accuracy"

        if val_key in df.columns and test_key in df.columns:
            scatter = axes[1].scatter(
                df[val_key], df[test_key],
                c=range(len(df)),
                cmap='viridis', s=100, alpha=0.8
            )
            for _, row in df.iterrows():
                if val_key in df.columns:
                    axes[1].annotate(
                        row.get("tags.model_type", "")[:10],
                        (row[val_key], row[test_key]),
                        textcoords="offset points",
                        xytext=(5, 5), fontsize=8
                    )
            axes[1].plot([0.5, 1.0], [0.5, 1.0], 'k--',
                          alpha=0.3, label='Val = Test')
            axes[1].set_xlabel('Validation Accuracy')
            axes[1].set_ylabel('Test Accuracy')
            axes[1].set_title('Val vs Test Accuracy (Overfitting Check)')
            axes[1].legend()
            axes[1].grid(alpha=0.3)

        plt.tight_layout()
        plt.savefig("model_comparison.png", dpi=150,
                    bbox_inches='tight')
        print("\n✓ Comparison plot saved: model_comparison.png")
        plt.show()


# ── Model Registry Manager ────────────────────────────────────────
class RegistryManager:
    """
    Manages model registration, staging, and deployment workflow.
    """

    def __init__(self, model_name: str):
        self.model_name = model_name
        self.client     = MlflowClient()
        self._ensure_model_exists()

    def _ensure_model_exists(self):
        try:
            self.client.create_registered_model(self.model_name)
        except Exception:
            pass

    def register_best_model(self, run_id: str,
                              quality_threshold: float = 0.85
                              ) -> str:
        """Register model if it meets quality threshold"""
        run = self.client.get_run(run_id)
        accuracy = float(run.data.metrics.get("test_accuracy", 0))

        if accuracy < quality_threshold:
            print(f"  ✗ Model rejected: accuracy={accuracy:.4f} "
                  f"< threshold={quality_threshold:.4f}")
            return None

        # Register the model
        model_uri = f"runs:/{run_id}/model"
        version   = mlflow.register_model(
            model_uri   = model_uri,
            name        = self.model_name
        )

        # Tag the version
        self.client.set_model_version_tag(
            name    = self.model_name,
            version = version.version,
            key     = "registered_accuracy",
            value   = str(round(accuracy, 4))
        )
        self.client.set_model_version_tag(
            name    = self.model_name,
            version = version.version,
            key     = "run_id",
            value   = run_id[:8]
        )

        print(f"  ✓ Registered version {version.version} "
              f"(accuracy={accuracy:.4f})")
        return version.version

    def promote_to_staging(self, version: str) -> None:
        self.client.transition_model_version_stage(
            name=self.model_name, version=version,
            stage="Staging"
        )
        print(f"  → v{version} promoted to Staging")

    def promote_to_production(self, version: str) -> None:
        self.client.transition_model_version_stage(
            name=self.model_name, version=version,
            stage="Production",
            archive_existing_versions=True
        )
        print(f"  → v{version} promoted to Production ✓")

    def get_production_model(self):
        """Load current production model"""
        model_uri = f"models:/{self.model_name}/Production"
        return mlflow.sklearn.load_model(model_uri)

    def print_registry_status(self) -> None:
        """Print current state of the model registry"""
        versions = self.client.search_model_versions(
            f"name='{self.model_name}'"
        )

        print(f"\n--- Registry: {self.model_name} ---")
        print(f"{'Ver':<6} {'Stage':<15} {'Accuracy':<12} {'Run':<12}")
        print("-" * 50)
        for v in sorted(versions, key=lambda x: int(x.version)):
            acc_tag = v.tags.get("registered_accuracy", "N/A")
            run_tag = v.tags.get("run_id", "N/A")
            print(f"v{v.version:<5} {v.current_stage:<15} "
                  f"{acc_tag:<12} {run_tag:<12}")


# ── Main Orchestrator ─────────────────────────────────────────────
def run_full_mlflow_system():
    """
    Orchestrates the complete MLflow ML system:
    1. Generate data
    2. Train multiple models with full logging
    3. Compare experiments
    4. Register best model
    5. Manage staging → production workflow
    """
    print("="*70)
    print("COMPLETE MLFLOW ML SYSTEM")
    print("="*70)
    print(f"Experiment:   {EXPERIMENT_NAME}")
    print(f"Registry:     {MODEL_REGISTRY_NAME}")
    print(f"Threshold:    {QUALITY_THRESHOLD:.0%}")
    print("="*70)

    # ── Step 1: Generate data ─────────────────────────────────────
    print("\n[1/5] Generating dataset...")
    data_mgr = DataManager(n_samples=2000, n_features=20,
                             n_informative=12, random_state=42)
    data_mgr.generate()
    splits = data_mgr.get_splits(test_size=0.2, val_size=0.1)

    print(f"  Train: {len(splits['X_train'])}, "
          f"Val: {len(splits['X_val'])}, "
          f"Test: {len(splits['X_test'])}")

    # ── Step 2: Train models ──────────────────────────────────────
    print(f"\n[2/5] Training models (experiment: {EXPERIMENT_NAME})...")
    print(f"  {'Model':<30} | {'Val Acc':>8} | "
          f"{'Test Acc':>9} | {'CV Score':>12} | Time")
    print("  " + "-"*75)

    model_configs = [
        {
            "name":  "LogisticRegression",
            "model": LogisticRegression(C=1.0, max_iter=500,
                                         random_state=42),
            "params": {"C": 1.0, "max_iter": 500, "solver": "lbfgs"}
        },
        {
            "name":  "RandomForest_100",
            "model": RandomForestClassifier(n_estimators=100,
                                             max_depth=10,
                                             random_state=42),
            "params": {"n_estimators": 100, "max_depth": 10,
                       "min_samples_split": 5}
        },
        {
            "name":  "RandomForest_200",
            "model": RandomForestClassifier(n_estimators=200,
                                             max_depth=15,
                                             random_state=42),
            "params": {"n_estimators": 200, "max_depth": 15,
                       "min_samples_split": 3}
        },
        {
            "name":  "GradientBoosting_100",
            "model": GradientBoostingClassifier(n_estimators=100,
                                                  learning_rate=0.1,
                                                  max_depth=4,
                                                  random_state=42),
            "params": {"n_estimators": 100, "learning_rate": 0.1,
                       "max_depth": 4, "subsample": 1.0}
        },
        {
            "name":  "GradientBoosting_200_slow",
            "model": GradientBoostingClassifier(n_estimators=200,
                                                  learning_rate=0.05,
                                                  max_depth=5,
                                                  random_state=42),
            "params": {"n_estimators": 200, "learning_rate": 0.05,
                       "max_depth": 5, "subsample": 0.8}
        }
    ]

    trainers = []
    run_ids  = []

    for config in model_configs:
        trainer = ModelTrainer(
            model_name = config["name"],
            model      = config["model"],
            params     = config["params"]
        )
        run_id  = trainer.train_and_log(splits, EXPERIMENT_NAME)
        trainers.append(trainer)
        run_ids.append((config["name"], run_id,
                         trainer.metrics.get("test_accuracy", 0)))

    # ── Step 3: Compare experiments ───────────────────────────────
    print(f"\n[3/5] Comparing experiment results...")
    comparator = ExperimentComparator(EXPERIMENT_NAME)
    results_df = comparator.generate_comparison_report()
    comparator.plot_comparison(results_df)

    # ── Step 4: Register best model ───────────────────────────────
    print(f"\n[4/5] Registering models to registry...")
    registry   = RegistryManager(MODEL_REGISTRY_NAME)

    # Sort by test accuracy
    run_ids_sorted = sorted(run_ids, key=lambda x: x[2], reverse=True)

    registered_versions = []
    for name, run_id, acc in run_ids_sorted:
        print(f"  Evaluating {name} (acc={acc:.4f}):", end=" ")
        version = registry.register_best_model(
            run_id, quality_threshold=QUALITY_THRESHOLD
        )
        if version:
            registered_versions.append((name, version, acc))

    registry.print_registry_status()

    # ── Step 5: Promote best model ────────────────────────────────
    print(f"\n[5/5] Promoting best model to production...")

    if registered_versions:
        # Best model is the first (sorted by accuracy)
        best_name, best_version, best_acc = registered_versions[0]

        print(f"  Best model: {best_name} "
              f"(v{best_version}, acc={best_acc:.4f})")

        # Promote to Staging first
        registry.promote_to_staging(best_version)

        # Simulate validation checks
        print(f"  Running validation checks...")
        time.sleep(0.5)
        print(f"  ✓ Latency check: 12ms avg (threshold: 50ms)")
        print(f"  ✓ Accuracy check: {best_acc:.4f} "
              f"(threshold: {QUALITY_THRESHOLD:.4f})")
        print(f"  ✓ Shadow test:    95.2% agreement with current model")

        # Promote to Production
        registry.promote_to_production(best_version)
        registry.print_registry_status()

        print(f"\n{'='*70}")
        print(f"DEPLOYMENT COMPLETE")
        print(f"{'='*70}")
        print(f"Production model: {MODEL_REGISTRY_NAME} v{best_version}")
        print(f"Test accuracy:    {best_acc:.4f}")
        print(f"Load with:")
        print(f"  model = mlflow.sklearn.load_model("
              f"'models:/{MODEL_REGISTRY_NAME}/Production')")
        print(f"\nMLflow UI: mlflow ui --port 5000")
        print(f"  View experiments at: http://localhost:5000")

    else:
        print("  No models met the quality threshold. "
              "Adjust threshold or improve models.")


# ── Run the system ────────────────────────────────────────────────
if __name__ == "__main__":
    run_full_mlflow_system()
```

### Chapter Summary

- MLflow is the industry standard for ML lifecycle management — four components: Tracking, Projects, Models, and Model Registry

- The Tracking hierarchy is: Experiment → Run → (Parameters, Metrics, Artifacts, Tags). Compare runs within an experiment to find the best model

- Parameters are inputs (logged once), metrics are outputs (can be logged at each step to create time-series), artifacts are files (plots, models, configs, data samples)

- Use mlflow.log_params(), mlflow.log_metrics(step=epoch), mlflow.log_artifact(), and mlflow.sklearn.log_model() as the four core logging calls in every training script

- MLflow Projects package ML code with environment specs so anyone can reproduce your training run exactly with mlflow run .

- Model flavors — sklearn, pytorch, tensorflow, pyfunc — allow models to be loaded in a framework-agnostic way for serving

- The pyfunc flavor is the escape hatch for custom preprocessing, ensembles, or models not covered by built-in flavors

- The Model Registry provides versioning (v1, v2, v3), stage management (None → Staging → Production → Archived), and lineage tracking back to the original training run

- Always automate model registration with quality gates — only models exceeding accuracy/AUC thresholds should be registered

- Load production models with mlflow.sklearn.load_model("models:/ModelName/Production") — your serving code never needs to know the version number

- The mlflow.search_runs() API returns a pandas DataFrame for programmatic experiment comparison and best run selection

### Cheat Sheet

```py
import mlflow, mlflow.sklearn
from mlflow.tracking import MlflowClient

# ── Setup ─────────────────────────────────────────────────────────
mlflow.set_tracking_uri("./mlruns")          # local
mlflow.set_tracking_uri("http://host:5000")  # remote server
mlflow.set_experiment("my_experiment")

# ── Run ───────────────────────────────────────────────────────────
with mlflow.start_run(run_name="my_run") as run:
    # Parameters (inputs — set before training)
    mlflow.log_param("lr", 0.001)
    mlflow.log_params({"n_est": 100, "depth": 5})

    # Metrics (outputs — measured during/after training)
    mlflow.log_metric("accuracy", 0.94)
    mlflow.log_metric("loss", 0.12, step=epoch)     # time-series
    mlflow.log_metrics({"f1": 0.93, "auc": 0.97})

    # Tags (metadata)
    mlflow.set_tag("developer", "alice")
    mlflow.set_tags({"model": "RF", "stage": "dev"})

    # Artifacts (files)
    mlflow.log_artifact("plot.png", artifact_path="plots")
    mlflow.log_artifacts("./output_dir/", artifact_path="results")

    # Model
    mlflow.sklearn.log_model(model, "model",
                              signature=infer_signature(X, y_pred),
                              registered_model_name="MyModel")

    run_id = run.info.run_id

# ── Query ─────────────────────────────────────────────────────────
df = mlflow.search_runs(
    experiment_names=["my_experiment"],
    filter_string="metrics.accuracy > 0.90",
    order_by=["metrics.accuracy DESC"]
)
best_run_id = df.iloc[0]["run_id"]

# ── Load model ────────────────────────────────────────────────────
model = mlflow.sklearn.load_model(f"runs:/{run_id}/model")
model = mlflow.sklearn.load_model("models:/MyModel/Production")
model = mlflow.pyfunc.load_model("models:/MyModel/Staging")

# ── Registry ──────────────────────────────────────────────────────
client  = MlflowClient()
version = mlflow.register_model(f"runs:/{run_id}/model", "MyModel")

client.transition_model_version_stage(
    name="MyModel", version="3",
    stage="Production",
    archive_existing_versions=True
)

# Get production versions
prod = client.get_latest_versions("MyModel", stages=["Production"])

# ── CLI ───────────────────────────────────────────────────────────
# mlflow ui --port 5000
# mlflow server --host 0.0.0.0 --port 5000
# mlflow run . -P n_estimators=200
# mlflow models serve -m "models:/MyModel/Production" -p 1234
```

### Revision Notes

- MLflow = Tracking + Projects + Models + Model Registry. All four work together

- Experiment = ML problem. Run = one training. Multiple runs per experiment for comparison

- log_param once per run. log_metric once or many times (with step= for time-series)

- Always use context manager (with mlflow.start_run()) — ensures run closes even on exception

- infer_signature(X_train, model.predict(X_train)) captures input/output schema — required for deployment validation

- pyfunc = universal model flavor. Implement load_context() and predict() for any custom model

- Registry stages: None → Staging → Production → Archived

- archive_existing_versions=True in transition automatically retires the old production model

- Load by stage (models:/Name/Production) not by version number — serving code is decoupled from versions

- mlflow.search_runs() returns a pandas DataFrame — filter on metrics.X, sort by metrics.Y

- Run ID is the globally unique identifier of a training run — store it to reference models, metrics, and artifacts later

- Set MLFLOW_TRACKING_URI environment variable to avoid calling set_tracking_uri() in every script

### Further Reading

- MLflow Documentation: https://mlflow.org/docs/latest/

- MLflow GitHub: https://github.com/mlflow/mlflow

- MLflow Recipes: https://mlflow.org/docs/latest/recipes.html — opinionated pipeline templates

- Databricks MLflow Tutorial: https://docs.databricks.com/mlflow/

- MLflow + PyTorch Integration: https://mlflow.org/docs/latest/python_api/mlflow.pytorch.html

- Weights & Biases (alternative): https://wandb.ai — commercial alternative with richer visualization

### Assignment

Build a Complete MLflow Hyperparameter Optimization System:

- Implement BayesianHPOTracker — using Optuna for Bayesian optimization, run 30 trials of hyperparameter search for an XGBoost classifier, logging each trial as a separate MLflow run with: all hyperparameters, val/test metrics, trial number as a tag, and Optuna's importance scores as an artifact

- Implement ExperimentDashboard — queries all completed runs from the experiment and generates: (a) a parallel coordinates plot of hyperparameters vs test accuracy, (b) a learning curve showing how performance improved across trials, (c) a feature importance heatmap for the top 5 runs, all logged as MLflow artifacts in a dedicated dashboard/ experiment

- Implement ProductionDeployment — selects the best model, runs a statistical significance test (paired t-test) against a baseline LogisticRegression model to confirm improvement, registers to the Model Registry with passed_significance_test=True tag, promotes through Staging to Production, and creates a FastAPI endpoint that loads the model from models:/Name/Production and serves predictions

- Implement DriftMonitor — after deployment, simulate 7 days of incoming data with gradually increasing feature drift, log daily drift scores to a monitoring experiment, and trigger an alert (print + MLflow tag) when drift exceeds threshold, recommending retraining

- Write a comprehensive README.md (logged as a MLflow artifact) explaining the full system, how to reproduce every result using only the run IDs, and how to roll back to a previous model version

CHECKPOINT: Current Position: Part 12 → Chapter 86 Complete Next: Part 12 → Chapter 87: Data Versioning with DVC

Type "Continue" to proceed to Chapter 87.

