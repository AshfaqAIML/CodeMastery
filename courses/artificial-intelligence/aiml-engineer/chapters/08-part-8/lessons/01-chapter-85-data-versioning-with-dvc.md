---
lesson_id: AIML-ENGINEER-CH08-L01
title: "Data Versioning with DVC"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 54
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-85-data-versioning-with-dvc"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Data Versioning with DVC

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why data versioning is as critical as code versioning in ML projects

- Install and configure DVC for any ML project from scratch

- Track datasets, model artifacts, and pipeline outputs with DVC

- Set up remote storage on AWS S3, Google Cloud Storage, and Azure Blob

- Build reproducible ML pipelines using DVC stages and dependencies

- Use DVC experiments to track and compare ML experiment results

- Integrate DVC with Git for complete project reproducibility

- Implement DVC in CI/CD pipelines for automated ML workflows

- Apply professional data versioning practices used at ML-driven companies

- Answer every DVC and data versioning interview question with depth and precision

### Introduction

In software engineering, version control with Git is non-negotiable. Every line of code is tracked, every change is recorded, every state of the project is recoverable. ML projects have this for code — but code is only one third of the reproducibility problem.

A trained model's behavior is determined by three things: the code that trained it, the data it was trained on, and the hyperparameters used during training. Git handles code. MLflow (Chapter 86) handles experiments and hyperparameters. DVC (Data Version Control) handles data — and everything that flows from it: processed datasets, feature stores, trained models, evaluation results, and the entire pipeline that produces them.

Without data versioning, ML projects accumulate a specific type of chaos: a model file named model_v3_final_REAL_v2.pkl, a dataset in a folder called data_processed_new_fixed, and no reliable way to answer the question "which data produced which model?" This is not just an organizational inconvenience — it makes debugging model regressions impossible, prevents reproducible research, blocks regulatory audits, and makes collaboration between ML engineers deeply painful.

DVC solves this by storing lightweight pointer files in Git (.dvc files, a few hundred bytes) while keeping the actual data in remote storage (S3, GCS, Azure). When someone clones your repository, they get the code and the pointers. Running dvc pull fetches exactly the data version those pointers reference. The result is complete, verifiable reproducibility.

### Why Data Versioning Matters

```py
print("The Data Versioning Problem in ML")
print("=" * 60)

print("""
THE COMMON SITUATION WITHOUT DVC:

ml_project/
├── data/
│   ├── dataset.csv              ← Which version is this?
│   ├── dataset_new.csv          ← Is this better or worse?
│   ├── dataset_final.csv        ← "final" until next time
│   ├── dataset_final_v2.csv     ← 
│   ├── dataset_cleaned.csv      ← Cleaned how exactly?
│   └── dataset_backup_jan.csv   ← January of which year?
├── models/
│   ├── model.pkl                ← Trained on which dataset?
│   ├── model_v2.pkl             ← What changed?
│   ├── model_best.pkl           ← Best by which metric?
│   └── model_production.pkl     ← Is this in prod right now?
└── notebooks/
    └── train.ipynb              ← Which of these datasets did this use?

CONSEQUENCES:
  ✗ Cannot reproduce a model from 3 months ago
  ✗ Cannot debug why production model behavior changed
  ✗ Cannot answer regulatory audit: "what data trained this model?"
  ✗ Cannot roll back to a previously working model+data combination
  ✗ New team member cannot run the project from a clean checkout
  ✗ Collaborators overwrite each other's data files

THE DVC SOLUTION:

ml_project/
├── data/
│   └── dataset.csv.dvc          ← 200-byte pointer file in Git
│                                   Contains hash of actual data
├── models/
│   └── model.pkl.dvc            ← Pointer to model artifact
├── dvc.yaml                     ← Pipeline definition
├── dvc.lock                     ← Locked pipeline state (in Git)
└── params.yaml                  ← Hyperparameters (in Git)

STORED IN REMOTE (S3/GCS/Azure):
  s3://my-bucket/
  └── files/md5/
      ├── a1b2c3d4.../            ← dataset.csv (version 1)
      ├── e5f6g7h8.../            ← dataset.csv (version 2)
      └── i9j0k1l2.../            ← model.pkl

RESULT:
  ✓ git checkout v1.0 && dvc pull → exact data from v1.0
  ✓ Every model traceable to exact dataset and code
  ✓ Team collaboration without data conflicts
  ✓ Regulatory compliance: full data lineage
  ✓ New team member: git clone + dvc pull = ready in minutes
""")
```

### Installation and Setup

```py
print("DVC Installation and Project Setup")
print("=" * 60)

SETUP_COMMANDS = """
# ── 1. Install DVC ────────────────────────────────────────────
pip install dvc                        # Core DVC
pip install dvc[s3]                    # + AWS S3 support
pip install dvc[gs]                    # + Google Cloud Storage
pip install dvc[azure]                 # + Azure Blob Storage
pip install dvc[all]                   # All remote storage backends
pip install dvc[ssh]                   # + SSH remote

# Verify installation
dvc --version                          # Should print version >= 3.0

# ── 2. Initialize DVC in a Git repository ─────────────────────
cd my_ml_project
git init                               # Must be a Git repo first
dvc init                               # Initialize DVC

# What dvc init creates:
# .dvc/
# ├── .gitignore                       # Ignores DVC cache from Git
# ├── config                           # DVC configuration
# └── tmp/                             # Temporary DVC files
# .dvcignore                           # Like .gitignore but for DVC

git add .dvc .dvcignore
git commit -m "Initialize DVC"

# ── 3. Project structure (professional ML standard) ───────────
mkdir -p data/raw data/processed data/features
mkdir -p models metrics reports
mkdir -p src/data src/features src/models src/evaluation

# Create initial config files
cat > params.yaml << 'EOF'
data:
  test_size: 0.2
  random_seed: 42
  min_samples: 100

features:
  max_features: 1000
  ngram_range: [1, 2]

model:
  n_estimators: 100
  max_depth: 6
  learning_rate: 0.1
  subsample: 0.8

evaluation:
  threshold: 0.5
  min_auc: 0.85
EOF

git add params.yaml
git commit -m "Add initial parameters"
"""

print(SETUP_COMMANDS)
```

### Tracking Files with DVC

```py
print("Tracking Data Files with DVC")
print("=" * 60)

FILE_TRACKING_GUIDE = """
# ── Adding files to DVC tracking ──────────────────────────────

# Track a single file
dvc add data/raw/customer_data.csv

# What happens:
# 1. DVC computes MD5 hash of the file
# 2. Copies file to .dvc/cache/ (content-addressed storage)
# 3. Creates data/raw/customer_data.csv.dvc (tiny pointer file)
# 4. Adds data/raw/customer_data.csv to .gitignore
#    (Git should NOT track the large file itself)

# The .dvc file looks like:
# outs:
# - md5: a1b2c3d4e5f6789012345678abcdef01
#   size: 52428800    # 50MB
#   path: customer_data.csv

# Track the .dvc file in Git (NOT the actual data)
git add data/raw/customer_data.csv.dvc data/raw/.gitignore
git commit -m "Track customer dataset v1 with DVC"

# Track a directory
dvc add data/raw/images/              # Tracks entire directory

# Track multiple files
dvc add data/raw/train.csv data/raw/test.csv data/raw/val.csv

# ── Viewing what DVC is tracking ──────────────────────────────
dvc status                    # Show which tracked files have changed
dvc ls                        # List all DVC-tracked files
dvc data status               # Detailed status of all data files

# ── Understanding the DVC cache ───────────────────────────────
# DVC cache: .dvc/cache/files/md5/
# Content-addressed: filename = MD5 hash of content
# Two files with same content → stored once (deduplication)
# Changing a file → new cache entry, old one preserved

# Cache structure:
# .dvc/cache/files/md5/
# ├── a1/
# │   └── b2c3d4e5f6789012345678abcdef01  ← customer_data.csv v1
# └── e5/
#     └── f6g7h8i9j0k1l2m3n4o5p6q7r8s9  ← customer_data.csv v2
"""

print(FILE_TRACKING_GUIDE)


# Python equivalent of DVC file tracking (for understanding)
import hashlib
import json
import os
from pathlib import Path
from datetime import datetime


def simulate_dvc_add(filepath: str, dvc_dir: str = ".dvc_sim") -> dict:
    """
    Simulate what 'dvc add' does internally.
    Shows the mechanics of content-addressed storage.
    """
    filepath = Path(filepath)

    if not filepath.exists():
        # Create a dummy file for demonstration
        filepath.parent.mkdir(parents=True, exist_ok=True)
        filepath.write_text("dummy,data\n1,a\n2,b\n3,c\n")

    # Step 1: Compute MD5 hash of file content
    hasher = hashlib.md5()
    with open(filepath, 'rb') as f:
        while chunk := f.read(8192):
            hasher.update(chunk)
    file_hash = hasher.hexdigest()

    # Step 2: Create cache path (first 2 chars = directory, rest = filename)
    cache_dir  = Path(dvc_dir) / "cache" / "files" / "md5"
    cache_path = cache_dir / file_hash[:2] / file_hash[2:]

    # Step 3: Copy file to cache (content-addressed)
    cache_path.parent.mkdir(parents=True, exist_ok=True)
    if not cache_path.exists():
        import shutil
        shutil.copy2(filepath, cache_path)
        action = "cached (new)"
    else:
        action = "cache hit (already stored)"

    # Step 4: Create .dvc pointer file
    dvc_pointer = {
        "outs": [{
            "md5":  file_hash,
            "size": filepath.stat().st_size,
            "path": filepath.name,
            "hash": "md5",
        }]
    }

    dvc_file_path = filepath.with_suffix(filepath.suffix + ".dvc")

    # Replace actual file with .dvc pointer
    # (In real DVC: original file moved to cache, symlink/hardlink created)
    print(f"    File: {filepath}")
    print(f"    MD5 hash: {file_hash}")
    print(f"    Cache: {cache_path} [{action}]")
    print(f"    DVC pointer: {dvc_file_path}")
    print(f"    File size: {filepath.stat().st_size:,} bytes")
    print(f"    Cache size: {cache_path.stat().st_size:,} bytes")

    return dvc_pointer


print("\nDVC Add Simulation:")
print("-" * 40)

# Simulate tracking a few files
for filename in [
    "data/raw/train.csv",
    "data/raw/test.csv",
    "models/model_v1.pkl"
]:
    Path(filename).parent.mkdir(parents=True, exist_ok=True)
    Path(filename).write_text(f"dummy content for {filename}\n" * 100)
    print(f"\n  dvc add {filename}")
    pointer = simulate_dvc_add(filename)
```

### Remote Storage Configuration

```py
print("\nRemote Storage Configuration")
print("=" * 60)

REMOTE_STORAGE_GUIDE = """
# ── AWS S3 Remote ─────────────────────────────────────────────

# Add S3 remote
dvc remote add -d myremote s3://my-ml-bucket/dvc-store
# -d flag: set as default remote

# Configure AWS credentials (multiple options)

# Option 1: AWS CLI credentials (recommended)
aws configure                           # Interactive setup
# Creates ~/.aws/credentials

# Option 2: DVC-level credentials
dvc remote modify myremote access_key_id     YOUR_ACCESS_KEY
dvc remote modify myremote secret_access_key YOUR_SECRET_KEY
dvc remote modify myremote region            us-east-1

# Option 3: Environment variables
export AWS_ACCESS_KEY_ID=your_key
export AWS_SECRET_ACCESS_KEY=your_secret
export AWS_DEFAULT_REGION=us-east-1

# Option 4: IAM Role (best for EC2/Lambda/ECS production)
# Attach IAM role with S3 access to the compute instance
# DVC automatically uses the instance role — no credentials needed

# S3 with KMS encryption
dvc remote modify myremote sse                aws:kms
dvc remote modify myremote sse_kms_key_id     your-kms-key-id

# S3 with custom endpoint (MinIO, LocalStack, etc.)
dvc remote add local_s3 s3://my-bucket/path
dvc remote modify local_s3 endpointurl http://localhost:9000
dvc remote modify local_s3 access_key_id     minioadmin
dvc remote modify local_s3 secret_access_key minioadmin

# ── Google Cloud Storage ───────────────────────────────────────
dvc remote add -d gcsremote gs://my-ml-bucket/dvc-store

# Authenticate via Application Default Credentials
gcloud auth application-default login
# OR use service account
dvc remote modify gcsremote credentialpath /path/to/service-account.json

# ── Azure Blob Storage ─────────────────────────────────────────
dvc remote add -d azureremote azure://mycontainer/dvc-store

dvc remote modify azureremote account_name   your_storage_account
dvc remote modify azureremote account_key    your_account_key
# OR use connection string
dvc remote modify azureremote connection_string "DefaultEndpointsProtocol=https;..."

# ── SSH Remote ────────────────────────────────────────────────
dvc remote add -d sshremote ssh://server.example.com/path/to/dvc-store
dvc remote modify sshremote user     your_username
dvc remote modify sshremote keyfile  ~/.ssh/id_rsa

# ── Local Remote (for testing without cloud) ──────────────────
dvc remote add -d localremote /tmp/dvc-store
# Or on a network drive:
dvc remote add -d nasremote /mnt/nas/dvc-store

# ── View remote configuration ─────────────────────────────────
dvc remote list                         # Show all configured remotes
cat .dvc/config                         # View raw config file

# Example .dvc/config content:
# [core]
#     remote = myremote
# ['remote "myremote"']
#     url = s3://my-ml-bucket/dvc-store

# Store non-sensitive remote config in Git
git add .dvc/config
git commit -m "Configure S3 remote storage"

# Store sensitive credentials in .dvc/config.local (NOT committed to Git)
# .dvc/config.local is gitignored by default
"""

print(REMOTE_STORAGE_GUIDE)


# Configuration file generator
def generate_dvc_config(
    remote_name: str,
    remote_type: str,
    bucket: str,
    path: str,
    region: str = "us-east-1"
) -> str:
    """Generate DVC configuration for different remote types"""

    configs = {
        "s3": f"""[core]
    remote = {remote_name}
    autostage = true

['remote "{remote_name}"']
    url = s3://{bucket}/{path}
    region = {region}
    # Credentials from AWS CLI / environment / IAM role""",

        "gcs": f"""[core]
    remote = {remote_name}
    autostage = true

['remote "{remote_name}"']
    url = gs://{bucket}/{path}
    # Credentials from gcloud auth / service account""",

        "azure": f"""[core]
    remote = {remote_name}
    autostage = true

['remote "{remote_name}"']
    url = azure://{bucket}/{path}
    # Credentials from Azure CLI / environment variables""",

        "local": f"""[core]
    remote = {remote_name}
    autostage = true

['remote "{remote_name}"']
    url = /path/to/local/storage/{path}"""
    }

    return configs.get(remote_type, "Unknown remote type")


print("\nDVC Config Examples:")
print("-" * 45)

for remote_type in ["s3", "gcs", "azure", "local"]:
    print(f"\n  {remote_type.upper()} Remote (.dvc/config):")
    config = generate_dvc_config(
        "myremote", remote_type,
        "ml-team-bucket", "dvc-store"
    )
    for line in config.split('\n'):
        print(f"    {line}")
```

### DVC Pipelines

```py
print("\nDVC Pipelines — Reproducible ML Workflows")
print("=" * 60)

print("""
DVC Pipelines define the DAG (Directed Acyclic Graph) of your ML workflow.
Each stage declares:
  - Command to run
  - Dependencies (data, code, parameters)
  - Outputs (artifacts produced)

DVC tracks the hash of all dependencies and outputs.
Running 'dvc repro' only re-runs stages whose dependencies have changed.
This gives you:
  ✓ Reproducibility: same inputs → same outputs
  ✓ Caching: unchanged stages are not re-run
  ✓ Dependency tracking: change a parameter → only affected stages re-run
  ✓ Pipeline documentation: dvc.yaml is self-documenting
""")

# ── dvc.yaml definition ───────────────────────────────────────
DVC_YAML_EXAMPLE = """
# dvc.yaml — Pipeline definition file

stages:

  # Stage 1: Data preprocessing
  preprocess:
    cmd: python src/data/preprocess.py
    deps:
      - src/data/preprocess.py          # Code dependency
      - data/raw/customer_data.csv      # Input data
    params:
      - params.yaml:                    # Parameters used
          - data.test_size
          - data.random_seed
          - data.min_samples
    outs:
      - data/processed/train.csv        # Tracked output (cached)
      - data/processed/test.csv
      - data/processed/val.csv
    metrics:
      - metrics/data_quality.json:      # Metrics (not cached, compared)
          cache: false

  # Stage 2: Feature engineering
  featurize:
    cmd: python src/features/featurize.py
    deps:
      - src/features/featurize.py
      - data/processed/train.csv        # Output of previous stage
      - data/processed/test.csv
    params:
      - params.yaml:
          - features.max_features
          - features.ngram_range
    outs:
      - data/features/X_train.npy
      - data/features/X_test.npy
      - data/features/y_train.npy
      - data/features/y_test.npy
      - data/features/vectorizer.pkl

  # Stage 3: Model training
  train:
    cmd: python src/models/train.py
    deps:
      - src/models/train.py
      - data/features/X_train.npy
      - data/features/y_train.npy
    params:
      - params.yaml:
          - model.n_estimators
          - model.max_depth
          - model.learning_rate
          - model.subsample
          - data.random_seed
    outs:
      - models/model.pkl                # Trained model artifact

  # Stage 4: Evaluation
  evaluate:
    cmd: python src/evaluation/evaluate.py
    deps:
      - src/evaluation/evaluate.py
      - models/model.pkl
      - data/features/X_test.npy
      - data/features/y_test.npy
    params:
      - params.yaml:
          - evaluation.threshold
    metrics:
      - metrics/evaluation.json:        # Evaluation metrics (in Git)
          cache: false
    plots:
      - metrics/roc_curve.csv:          # Plots for comparison
          cache: false
          x: fpr
          y: tpr
      - metrics/confusion_matrix.csv:
          cache: false
"""

print("dvc.yaml example:")
print(DVC_YAML_EXAMPLE)


# ── Pipeline scripts ──────────────────────────────────────────
PREPROCESS_SCRIPT = '''
# src/data/preprocess.py

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
import yaml
import json
from pathlib import Path


def load_params():
    with open("params.yaml") as f:
        return yaml.safe_load(f)


def validate_data(df: pd.DataFrame) -> dict:
    """Check data quality and return metrics"""
    return {
        "n_rows":          len(df),
        "n_features":      len(df.columns) - 1,
        "n_missing":       df.isnull().sum().sum(),
        "missing_pct":     df.isnull().mean().mean() * 100,
        "class_balance":   df.iloc[:, -1].value_counts().to_dict(),
        "duplicate_rows":  df.duplicated().sum(),
    }


def preprocess(df: pd.DataFrame, params: dict) -> pd.DataFrame:
    """Clean and preprocess the dataframe"""
    # Remove duplicates
    df = df.drop_duplicates()

    # Handle missing values
    numeric_cols   = df.select_dtypes(include=[np.number]).columns
    categorical_cols = df.select_dtypes(include=["object"]).columns

    df[numeric_cols]     = df[numeric_cols].fillna(df[numeric_cols].median())
    df[categorical_cols] = df[categorical_cols].fillna("unknown")

    # Remove tiny samples
    if len(df) < params["data"]["min_samples"]:
        raise ValueError(f"Too few samples: {len(df)} < {params['data']['min_samples']}")

    return df


def main():
    params = load_params()

    print("Loading raw data...")
    df = pd.read_csv("data/raw/customer_data.csv")

    print("Validating data quality...")
    quality_metrics = validate_data(df)

    print("Preprocessing...")
    df_clean = preprocess(df, params)

    print("Splitting into train/test/val...")
    # Stratified split on target variable
    target = df_clean.columns[-1]

    df_train, df_temp = train_test_split(
        df_clean,
        test_size=params["data"]["test_size"],
        random_state=params["data"]["random_seed"],
        stratify=df_clean[target]
    )
    df_val, df_test = train_test_split(
        df_temp,
        test_size=0.5,
        random_state=params["data"]["random_seed"],
        stratify=df_temp[target]
    )

    # Save outputs
    Path("data/processed").mkdir(parents=True, exist_ok=True)
    df_train.to_csv("data/processed/train.csv", index=False)
    df_test.to_csv("data/processed/test.csv", index=False)
    df_val.to_csv("data/processed/val.csv", index=False)

    # Save metrics
    Path("metrics").mkdir(exist_ok=True)
    quality_metrics["train_size"] = len(df_train)
    quality_metrics["test_size"]  = len(df_test)
    quality_metrics["val_size"]   = len(df_val)

    with open("metrics/data_quality.json", "w") as f:
        json.dump(quality_metrics, f, indent=2, default=str)

    print(f"✓ Preprocessed: {len(df_train)} train, "
          f"{len(df_test)} test, {len(df_val)} val samples")
    print(f"  Data quality metrics saved to metrics/data_quality.json")


if __name__ == "__main__":
    main()
'''

TRAIN_SCRIPT = '''
# src/models/train.py

import numpy as np
import pickle
import yaml
import json
from pathlib import Path
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
import mlflow
import mlflow.sklearn


def load_params():
    with open("params.yaml") as f:
        return yaml.safe_load(f)


def main():
    params = load_params()

    print("Loading features...")
    X_train = np.load("data/features/X_train.npy")
    y_train = np.load("data/features/y_train.npy")

    model_params = params["model"]
    print(f"Training GBM with params: {model_params}")

    # Optional: log to MLflow for experiment tracking
    with mlflow.start_run():
        mlflow.log_params(model_params)

        model = Pipeline([
            ("scaler", StandardScaler()),
            ("classifier", GradientBoostingClassifier(
                n_estimators=model_params["n_estimators"],
                max_depth=model_params["max_depth"],
                learning_rate=model_params["learning_rate"],
                subsample=model_params["subsample"],
                random_state=params["data"]["random_seed"],
            ))
        ])

        model.fit(X_train, y_train)
        train_accuracy = model.score(X_train, y_train)
        mlflow.log_metric("train_accuracy", train_accuracy)

        print(f"  Train accuracy: {train_accuracy:.4f}")

        # Save model
        Path("models").mkdir(exist_ok=True)
        with open("models/model.pkl", "wb") as f:
            pickle.dump(model, f)

        mlflow.sklearn.log_model(model, "model")
        print("✓ Model saved to models/model.pkl")


if __name__ == "__main__":
    main()
'''

EVALUATE_SCRIPT = '''
# src/evaluation/evaluate.py

import numpy as np
import pickle
import yaml
import json
from pathlib import Path
from sklearn.metrics import (
    accuracy_score, roc_auc_score, f1_score,
    precision_score, recall_score, confusion_matrix,
    roc_curve
)
import pandas as pd


def load_params():
    with open("params.yaml") as f:
        return yaml.safe_load(f)


def main():
    params    = load_params()
    threshold = params["evaluation"]["threshold"]

    print("Loading test features and model...")
    X_test = np.load("data/features/X_test.npy")
    y_test = np.load("data/features/y_test.npy")

    with open("models/model.pkl", "rb") as f:
        model = pickle.load(f)

    print("Computing evaluation metrics...")
    y_pred_proba = model.predict_proba(X_test)[:, 1]
    y_pred       = (y_pred_proba >= threshold).astype(int)

    metrics = {
        "accuracy":  round(accuracy_score(y_test, y_pred), 4),
        "auc_roc":   round(roc_auc_score(y_test, y_pred_proba), 4),
        "f1":        round(f1_score(y_test, y_pred), 4),
        "precision": round(precision_score(y_test, y_pred), 4),
        "recall":    round(recall_score(y_test, y_pred), 4),
        "threshold": threshold,
        "n_test":    len(y_test),
    }

    # Check quality gate
    min_auc = params["evaluation"]["min_auc"]
    metrics["passed_quality_gate"] = metrics["auc_roc"] >= min_auc

    Path("metrics").mkdir(exist_ok=True)
    with open("metrics/evaluation.json", "w") as f:
        json.dump(metrics, f, indent=2)

    # ROC curve for plotting
    fpr, tpr, _ = roc_curve(y_test, y_pred_proba)
    pd.DataFrame({"fpr": fpr, "tpr": tpr}).to_csv(
        "metrics/roc_curve.csv", index=False
    )

    # Confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    pd.DataFrame(
        cm,
        columns=["Pred_0", "Pred_1"],
        index=["True_0", "True_1"]
    ).reset_index().to_csv("metrics/confusion_matrix.csv", index=False)

    print(f"  Accuracy:  {metrics[\'accuracy\']:.4f}")
    print(f"  AUC-ROC:   {metrics[\'auc_roc\']:.4f}")
    print(f"  F1 Score:  {metrics[\'f1\']:.4f}")
    print(f"  Quality gate (AUC >= {min_auc}): "
          f"{\'✓ PASSED\' if metrics[\'passed_quality_gate\'] else \'✗ FAILED\'}")
    print("✓ Metrics saved to metrics/evaluation.json")


if __name__ == "__main__":
    main()
'''

print("Pipeline Scripts Overview:")
print(f"  src/data/preprocess.py   — {len(PREPROCESS_SCRIPT.split(chr(10)))} lines")
print(f"  src/models/train.py      — {len(TRAIN_SCRIPT.split(chr(10)))} lines")
print(f"  src/evaluation/evaluate.py — {len(EVALUATE_SCRIPT.split(chr(10)))} lines")

# Save the scripts to demonstrate file creation
import os
for path, content in [
    ("src/data/preprocess.py",       PREPROCESS_SCRIPT),
    ("src/models/train.py",          TRAIN_SCRIPT),
    ("src/evaluation/evaluate.py",   EVALUATE_SCRIPT),
]:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)
    print(f"  Created: {path}")
```

### Running DVC Pipelines

```py
print("\nRunning and Managing DVC Pipelines")
print("=" * 60)

PIPELINE_COMMANDS = """
# ── Running the pipeline ──────────────────────────────────────

# Run entire pipeline (only re-runs changed stages)
dvc repro

# Force re-run all stages
dvc repro --force

# Run a specific stage and its dependencies
dvc repro train

# Run pipeline without caching (always re-run)
dvc repro --no-cache

# Dry run: show what would be executed without running
dvc repro --dry

# ── Understanding dvc repro behavior ─────────────────────────

# Example scenario:
# 1. First run: all stages run
# 2. Change params.yaml: model.n_estimators = 200
#    → Only 'train' and 'evaluate' re-run (preprocess, featurize unchanged)
# 3. Change src/data/preprocess.py:
#    → All stages re-run (preprocessing change affects all downstream)
# 4. No changes:
#    → Stage 'preprocess': cache hit, skipping
#    → Stage 'featurize': cache hit, skipping
#    → Stage 'train': cache hit, skipping
#    → Stage 'evaluate': cache hit, skipping

# ── dvc.lock file ─────────────────────────────────────────────
# After dvc repro, DVC creates/updates dvc.lock
# This file records the exact state that produced the outputs:
# - Hash of every input file
# - Hash of every output file
# - Parameters used
# dvc.lock MUST be committed to Git — it's the reproducibility record

git add dvc.lock metrics/
git commit -m "Run pipeline: model v1, AUC=0.92"

# ── Checking pipeline status ──────────────────────────────────
dvc status                    # Changed stages / modified files
dvc dag                       # Visualize pipeline DAG as ASCII art
dvc dag --md                  # DAG in Markdown format

# DAG output example:
# +------------+
# | preprocess |
# +------------+
#       *
#       *
# +-----------+
# | featurize |
# +-----------+
#       *
#       *
#   +-------+
#   | train |
#   +-------+
#       *
#       *
# +----------+
# | evaluate |
# +----------+
"""

print(PIPELINE_COMMANDS)

METRICS_COMMANDS = """
# ── Viewing metrics ───────────────────────────────────────────

# Show current metrics
dvc metrics show

# Output:
# Path                      accuracy  auc_roc    f1  precision  recall
# metrics/evaluation.json      0.913    0.952  0.908      0.921   0.896

# Compare metrics between Git commits
dvc metrics diff HEAD~1 HEAD

# Output:
# Path                    Metric    HEAD~1    HEAD  Change  Relative
# metrics/evaluation.json accuracy  0.891     0.913  +0.022    +2.47%
# metrics/evaluation.json auc_roc   0.934     0.952  +0.018    +1.93%
# metrics/evaluation.json f1        0.886     0.908  +0.022    +2.48%

# Compare specific commits/tags
dvc metrics diff v1.0 v2.0

# ── Viewing plots ─────────────────────────────────────────────
dvc plots show metrics/roc_curve.csv   # Open in browser
dvc plots diff metrics/roc_curve.csv   # Compare between commits
"""

print(METRICS_COMMANDS)
```

### DVC Experiments

```py
print("\nDVC Experiments — Systematic Hyperparameter Tracking")
print("=" * 60)

print("""
DVC Experiments provide lightweight experiment tracking built on top of Git.
Each experiment is a Git stash + modified params + results.
No need for a separate MLflow server for simple experiment tracking.

Key commands:
  dvc exp run           — Run an experiment
  dvc exp show          — Show all experiments in a table
  dvc exp diff          — Compare experiments
  dvc exp apply         — Apply best experiment to workspace
  dvc exp branch        — Convert experiment to a Git branch
""")

EXPERIMENTS_GUIDE = """
# ── Running experiments ───────────────────────────────────────

# Run experiment with modified parameters (inline)
dvc exp run --set-param model.n_estimators=200

# Run experiment with multiple parameter changes
dvc exp run \\
    --set-param model.n_estimators=300 \\
    --set-param model.max_depth=8 \\
    --set-param model.learning_rate=0.05

# Name an experiment
dvc exp run --name "gbm-deep-trees" --set-param model.max_depth=10

# Run multiple experiments in parallel (grid search style)
dvc exp run --temp --set-param model.n_estimators=100 &
dvc exp run --temp --set-param model.n_estimators=200 &
dvc exp run --temp --set-param model.n_estimators=300 &
wait

# Queue experiments (run sequentially)
dvc exp save --name baseline               # Save current state
dvc exp run -S model.n_estimators=100 --queue
dvc exp run -S model.n_estimators=200 --queue
dvc exp run -S model.n_estimators=300 --queue
dvc queue start --jobs 2                   # Run 2 jobs in parallel

# ── Viewing experiment results ────────────────────────────────
dvc exp show

# Output (table):
# ┏━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
# ┃ Experiment        ┃ Created        auc_roc    f1  n_estimators  max_depth  lr      ┃
# ┡━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
# │ workspace         │ -              0.952   0.908          100          6  0.1     │
# │ main              │ Sep 15, 10:32  0.934   0.886          100          6  0.1     │
# │ ├── gbm-baseline  │ Sep 15, 10:45  0.934   0.886          100          6  0.1     │
# │ ├── gbm-200trees  │ Sep 15, 11:02  0.948   0.901          200          6  0.1     │
# │ ├── gbm-deep      │ Sep 15, 11:23  0.952   0.908          300          8  0.05    │
# │ └── gbm-deep-lr   │ Sep 15, 11:45  0.961   0.915          300         10  0.02    │
# └───────────────────┴────────────────────────────────────────────────────────────────┘

# Filter experiment display
dvc exp show --sort-by auc_roc --sort-order desc  # Sort by metric
dvc exp show --num 5                               # Show last 5 only

# ── Comparing experiments ─────────────────────────────────────
dvc exp diff gbm-baseline gbm-deep-lr

# Output:
# Path                       Metric     baseline  deep-lr  Change
# metrics/evaluation.json    auc_roc    0.934     0.961   +0.027
# metrics/evaluation.json    f1         0.886     0.915   +0.029
# params.yaml                n_estimators  100    300     +200
# params.yaml                max_depth     6      10      +4
# params.yaml                lr            0.1    0.02    -0.08

# ── Applying best experiment ──────────────────────────────────
dvc exp apply gbm-deep-lr              # Apply to current workspace
git add .
git commit -m "Apply best experiment: gbm-deep-lr (AUC=0.961)"

# OR promote to a permanent branch
dvc exp branch gbm-deep-lr feature/improved-gbm
git checkout feature/improved-gbm

# ── Cleaning up experiments ───────────────────────────────────
dvc exp remove gbm-baseline            # Remove specific experiment
dvc exp gc                             # Remove all but current experiments
"""

print(EXPERIMENTS_GUIDE)


# Python-based experiment tracking simulation
import json
import copy
from dataclasses import dataclass, field, asdict
from typing import Dict, Any, List, Optional
import time
import random


@dataclass
class ExperimentResult:
    """Represents a single DVC experiment result"""
    name:         str
    params:       Dict[str, Any]
    metrics:      Dict[str, float]
    timestamp:    str = ""
    git_hash:     str = ""
    duration_s:   float = 0.0

    def __post_init__(self):
        if not self.timestamp:
            self.timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
        if not self.git_hash:
            self.git_hash = hex(random.getrandbits(32))[2:10]


class ExperimentTracker:
    """
    Simulates DVC experiment tracking functionality.
    In production: use 'dvc exp run' commands.
    """

    def __init__(self, base_params: Dict[str, Any]):
        self.base_params  = base_params
        self.experiments: List[ExperimentResult] = []

    def simulate_model_performance(self, params: Dict) -> Dict[str, float]:
        """
        Simulate model performance based on hyperparameters.
        In practice: run actual training code.
        """
        random.seed(hash(json.dumps(params, sort_keys=True)) % 2**32)

        # More trees generally helps up to a point
        n_est   = params.get("n_estimators", 100)
        depth   = params.get("max_depth", 6)
        lr      = params.get("learning_rate", 0.1)

        # Simplified performance model
        base_auc = 0.88

        # Trees: improvement with diminishing returns
        est_boost = min(0.05, n_est / 5000)

        # Depth: sweet spot around 6-8
        depth_boost = max(0, -abs(depth - 7) * 0.005 + 0.025)

        # LR: lower LR with more trees works better
        lr_boost = max(0, (0.15 - lr) * 0.1)

        auc = base_auc + est_boost + depth_boost + lr_boost
        auc += random.gauss(0, 0.005)   # Add noise
        auc = min(0.99, max(0.80, auc))

        return {
            "auc_roc":   round(auc, 4),
            "accuracy":  round(auc - 0.03 + random.gauss(0, 0.005), 4),
            "f1":        round(auc - 0.04 + random.gauss(0, 0.005), 4),
        }

    def run_experiment(self, name: str,
                       param_overrides: Dict[str, Any]) -> ExperimentResult:
        """Run an experiment with modified parameters"""
        params = copy.deepcopy(self.base_params)
        params.update(param_overrides)

        start    = time.time()
        metrics  = self.simulate_model_performance(params)
        duration = time.time() - start

        exp = ExperimentResult(
            name=name, params=params,
            metrics=metrics, duration_s=round(duration, 3)
        )
        self.experiments.append(exp)
        return exp

    def show_table(self):
        """Display experiments as a comparison table"""
        if not self.experiments:
            print("No experiments yet")
            return

        print(f"\n{'Experiment':<20} {'AUC-ROC':>10} {'Accuracy':>10} "
              f"{'F1':>8} {'n_est':>8} {'depth':>7} {'lr':>8}")
        print("-" * 75)

        for exp in sorted(self.experiments,
                          key=lambda e: e.metrics["auc_roc"],
                          reverse=True):
            p = exp.params
            m = exp.metrics
            best_marker = " ★" if exp == max(
                self.experiments, key=lambda e: e.metrics["auc_roc"]
            ) else ""

            print(f"{exp.name:<20} {m['auc_roc']:>10.4f} "
                  f"{m['accuracy']:>10.4f} "
                  f"{m['f1']:>8.4f} "
                  f"{p.get('n_estimators',0):>8} "
                  f"{p.get('max_depth',0):>7} "
                  f"{p.get('learning_rate',0):>8.3f}"
                  f"{best_marker}")

    def best_experiment(self, metric: str = "auc_roc") -> ExperimentResult:
        """Return the best experiment by metric"""
        return max(self.experiments, key=lambda e: e.metrics.get(metric, 0))

    def diff(self, exp1_name: str, exp2_name: str):
        """Show differences between two experiments"""
        e1 = next((e for e in self.experiments if e.name == exp1_name), None)
        e2 = next((e for e in self.experiments if e.name == exp2_name), None)

        if not e1 or not e2:
            print("Experiment not found")
            return

        print(f"\n  Diff: {exp1_name} → {exp2_name}")
        print(f"  {'Parameter/Metric':<25} {exp1_name:>12} "
              f"{exp2_name:>12} {'Change':>10}")
        print("  " + "-" * 62)

        all_params = set(e1.params) | set(e2.params)
        for k in sorted(all_params):
            v1 = e1.params.get(k, "N/A")
            v2 = e2.params.get(k, "N/A")
            if v1 != v2:
                change = ""
                if isinstance(v1, (int, float)) and isinstance(v2, (int, float)):
                    diff = v2 - v1
                    change = f"{'+'if diff>0 else ''}{diff:.4g}"
                print(f"  {k:<25} {str(v1):>12} {str(v2):>12} {change:>10}")

        print()
        for metric in ["auc_roc", "accuracy", "f1"]:
            v1 = e1.metrics.get(metric, 0)
            v2 = e2.metrics.get(metric, 0)
            diff = v2 - v1
            change_str = f"{'+'if diff>0 else ''}{diff:.4f}"
            print(f"  {metric:<25} {v1:>12.4f} {v2:>12.4f} {change_str:>10}")


# Run a grid search simulation
base_params = {
    "n_estimators":  100,
    "max_depth":     6,
    "learning_rate": 0.1,
    "subsample":     0.8,
    "random_seed":   42,
}

tracker = ExperimentTracker(base_params)

experiments_to_run = [
    ("baseline",        {}),
    ("more-trees-200",  {"n_estimators": 200}),
    ("more-trees-300",  {"n_estimators": 300}),
    ("deeper-8",        {"max_depth": 8}),
    ("deeper-10",       {"max_depth": 10}),
    ("lr-005",          {"learning_rate": 0.05, "n_estimators": 300}),
    ("lr-002",          {"learning_rate": 0.02, "n_estimators": 500}),
    ("best-combo",      {"n_estimators": 300, "max_depth": 8,
                         "learning_rate": 0.05}),
]

print("Running DVC Experiment Simulation")
print("-" * 45)
for name, overrides in experiments_to_run:
    exp = tracker.run_experiment(name, overrides)
    print(f"  ✓ {name:<20}: AUC={exp.metrics['auc_roc']:.4f}")

tracker.show_table()

best = tracker.best_experiment()
print(f"\n  Best experiment: {best.name}")
print(f"  AUC-ROC: {best.metrics['auc_roc']:.4f}")
print(f"  Params:  {best.params}")

tracker.diff("baseline", "best-combo")
```

### DVC with Git — The Complete Workflow

```py
print("\nDVC + Git Complete Workflow")
print("=" * 60)

COMPLETE_WORKFLOW = """
# ═══════════════════════════════════════════════════════════════
# COMPLETE DVC + GIT WORKFLOW FOR ML PROJECTS
# ═══════════════════════════════════════════════════════════════

# ── Initial Setup (once per project) ──────────────────────────
git init
dvc init
dvc remote add -d s3remote s3://my-bucket/dvc-store
git add .dvc/config .dvcignore
git commit -m "chore: Initialize DVC with S3 remote"

# ── Daily Development Loop ─────────────────────────────────────

# Step 1: Get latest code + data pointers
git pull
dvc pull                      # Downloads data files matching .dvc pointers

# Step 2: Work on your feature/experiment
# Edit code, params, etc.

# Step 3: Track new/modified data files
dvc add data/raw/new_dataset.csv
git add data/raw/new_dataset.csv.dvc data/raw/.gitignore

# Step 4: Run pipeline
dvc repro                     # Only re-runs changed stages

# Step 5: Push data to remote storage
dvc push                      # Upload changed data files to S3

# Step 6: Commit everything to Git
git add dvc.lock metrics/ params.yaml
git commit -m "feat: Add new dataset, improve AUC from 0.934 to 0.952"
git push

# ── Tagging Versions ───────────────────────────────────────────
git tag -a v1.0 -m "Production model v1.0: AUC=0.952"
git push --tags

# To reproduce any version:
git checkout v1.0
dvc pull
dvc repro
# → Exact same model as v1.0, trained on exact same data

# ── Collaboration Workflow ─────────────────────────────────────

# Alice adds new training data:
dvc add data/raw/additional_data.csv
git add data/raw/additional_data.csv.dvc
git commit -m "data: Add Q4 training data (500K new samples)"
dvc push
git push

# Bob gets Alice's data:
git pull                      # Gets new .dvc pointer file
dvc pull                      # Downloads actual data from S3

# Bob runs pipeline with new data:
dvc repro
# → Only re-runs stages affected by the new data

# ── Branching Strategy ────────────────────────────────────────
git checkout -b feature/transformer-model

# Change params, run experiments
dvc exp run -S model.architecture=transformer --name tf-experiment
dvc exp show

# If experiment is good, apply it
dvc exp apply tf-experiment
git add dvc.lock params.yaml metrics/
git commit -m "feat: Transformer model, AUC=0.971"

# Merge to main
git checkout main
git merge feature/transformer-model
dvc push                      # Share new model artifacts

# ── Version Comparison ────────────────────────────────────────

# Compare metrics across Git tags
dvc metrics diff v1.0 v1.1 v2.0

# List all tracked data files across versions
git log --oneline *.dvc        # See history of data changes

# What data did v1.0 use?
git show v1.0:data/raw/training_data.csv.dvc
# → Shows exact MD5 hash → traces to exact file in S3

# ── Data Lineage ──────────────────────────────────────────────

# Show all artifacts and their dependencies
dvc dag --full

# Trace which model came from which data
dvc params diff v1.0 v2.0
dvc metrics diff v1.0 v2.0
"""

print(COMPLETE_WORKFLOW)


# Git + DVC integration helper class
class DVCProjectManager:
    """
    Helper class demonstrating DVC + Git integration patterns.
    In production, these are CLI commands — this shows the concepts.
    """

    def __init__(self, project_name: str):
        self.project_name = project_name
        self.versions:    List[Dict] = []
        self.current_branch: str    = "main"
        self.remote_url:     str    = "s3://ml-bucket/dvc-store"

    def record_version(self, tag: str, description: str,
                       metrics: Dict, params: Dict,
                       data_hash: str) -> Dict:
        """Record a project version with full lineage"""
        version = {
            "tag":          tag,
            "description":  description,
            "metrics":      metrics,
            "params":       params,
            "data_hash":    data_hash,
            "timestamp":    time.strftime("%Y-%m-%d %H:%M:%S"),
            "branch":       self.current_branch,
        }
        self.versions.append(version)
        return version

    def compare_versions(self, tag1: str, tag2: str):
        """Compare two project versions"""
        v1 = next((v for v in self.versions if v["tag"] == tag1), None)
        v2 = next((v for v in self.versions if v["tag"] == tag2), None)

        if not v1 or not v2:
            print("Version not found")
            return

        print(f"\n  Version Comparison: {tag1} → {tag2}")
        print(f"  {'='*55}")

        # Metrics comparison
        print(f"\n  Metrics:")
        all_metrics = set(v1["metrics"]) | set(v2["metrics"])
        for m in sorted(all_metrics):
            val1 = v1["metrics"].get(m, "N/A")
            val2 = v2["metrics"].get(m, "N/A")
            if isinstance(val1, float) and isinstance(val2, float):
                diff = val2 - val1
                arrow = "↑" if diff > 0 else "↓"
                print(f"    {m:<20}: {val1:.4f} → {val2:.4f}  "
                      f"{arrow} {abs(diff):.4f}")
            else:
                print(f"    {m:<20}: {val1} → {val2}")

        # Params comparison
        print(f"\n  Changed Parameters:")
        all_params = set(v1["params"]) | set(v2["params"])
        changed    = False
        for p in sorted(all_params):
            val1 = v1["params"].get(p)
            val2 = v2["params"].get(p)
            if val1 != val2:
                print(f"    {p:<20}: {val1} → {val2}")
                changed = True
        if not changed:
            print("    No parameter changes")

        # Data version
        if v1["data_hash"] != v2["data_hash"]:
            print(f"\n  Data Changed:")
            print(f"    v{tag1}: {v1['data_hash'][:12]}...")
            print(f"    v{tag2}: {v2['data_hash'][:12]}...")
        else:
            print(f"\n  Data: Same dataset (hash unchanged)")

    def lineage_report(self) -> str:
        """Generate a data lineage report"""
        report = [f"Data Lineage Report: {self.project_name}"]
        report.append("=" * 50)
        report.append(f"Remote: {self.remote_url}")
        report.append(f"Versions: {len(self.versions)}")
        report.append("")

        for v in self.versions:
            report.append(f"Version: {v['tag']}")
            report.append(f"  Date:     {v['timestamp']}")
            report.append(f"  Branch:   {v['branch']}")
            report.append(f"  Data:     {v['data_hash'][:16]}...")
            report.append(f"  AUC-ROC:  {v['metrics'].get('auc_roc', 'N/A')}")
            report.append(f"  Note:     {v['description']}")
            report.append("")

        return "\n".join(report)


# Demo the project manager
manager = DVCProjectManager("customer_churn_model")

manager.record_version(
    "v1.0", "Initial production model",
    metrics={"auc_roc": 0.921, "f1": 0.886, "accuracy": 0.901},
    params={"n_estimators": 100, "max_depth": 6, "learning_rate": 0.1},
    data_hash="a1b2c3d4e5f6789012345678abcdef01"
)

manager.record_version(
    "v1.1", "Improved model with more trees",
    metrics={"auc_roc": 0.941, "f1": 0.905, "accuracy": 0.918},
    params={"n_estimators": 300, "max_depth": 6, "learning_rate": 0.1},
    data_hash="a1b2c3d4e5f6789012345678abcdef01"  # Same data
)

manager.record_version(
    "v2.0", "New Q4 data + improved features",
    metrics={"auc_roc": 0.961, "f1": 0.928, "accuracy": 0.937},
    params={"n_estimators": 300, "max_depth": 8, "learning_rate": 0.05},
    data_hash="b9c8d7e6f5g4h3i2j1k0l9m8n7o6p5q4"  # New data!
)

manager.compare_versions("v1.0", "v2.0")
print("\n" + manager.lineage_report())
```

### DVC in CI/CD Pipelines

```py
print("\nDVC in CI/CD Pipelines")
print("=" * 60)

GITHUB_ACTIONS_CONFIG = """
# .github/workflows/ml_pipeline.yml
# Automated ML pipeline with DVC in GitHub Actions

name: ML Pipeline

on:
  push:
    branches: [main, develop]
    paths:
      - 'src/**'
      - 'params.yaml'
      - 'data/**/*.dvc'
      - 'dvc.yaml'
  pull_request:
    branches: [main]

env:
  PYTHON_VERSION: "3.11"

jobs:
  # ── Job 1: Run ML Pipeline ──────────────────────────────────
  ml-pipeline:
    runs-on: ubuntu-latest
    
    permissions:
      contents: read
      pull-requests: write     # For posting metric comments
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: ${{ env.PYTHON_VERSION }}
          cache: 'pip'

      - name: Install dependencies
        run: |
          pip install -r requirements.txt
          pip install dvc[s3]

      # Configure AWS credentials for DVC remote
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id:     ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region:            us-east-1

      # Pull data from DVC remote
      - name: Pull data with DVC
        run: dvc pull

      # Run the ML pipeline (only changed stages)
      - name: Run DVC pipeline
        run: dvc repro

      # Push new artifacts to remote
      - name: Push artifacts
        run: dvc push

      # Commit updated dvc.lock (records exact pipeline state)
      - name: Commit pipeline state
        run: |
          git config user.name "GitHub Actions"
          git config user.email "actions@github.com"
          git add dvc.lock metrics/
          git diff --staged --quiet || git commit -m "ci: Update pipeline state [skip ci]"
          git push

      # Post metrics as PR comment
      - name: Comment metrics on PR
        if: github.event_name == 'pull_request'
        uses: iterative/setup-cml@v1

      - name: Generate metric report
        if: github.event_name == 'pull_request'
        env:
          REPO_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          echo "## ML Pipeline Results" > report.md
          echo "" >> report.md
          echo "### Metrics" >> report.md
          echo "" >> report.md
          dvc metrics show --md >> report.md
          echo "" >> report.md
          echo "### Changes vs main" >> report.md
          dvc metrics diff main HEAD --md >> report.md
          cml comment create report.md

  # ── Job 2: Quality Gate ─────────────────────────────────────
  quality-gate:
    runs-on: ubuntu-latest
    needs: ml-pipeline
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Check quality gate
        run: |
          python -c "
          import json
          with open('metrics/evaluation.json') as f:
              metrics = json.load(f)
          
          min_auc = 0.85
          actual_auc = metrics['auc_roc']
          
          print(f'AUC-ROC: {actual_auc:.4f} (minimum: {min_auc})')
          
          if actual_auc < min_auc:
              print(f'QUALITY GATE FAILED: {actual_auc:.4f} < {min_auc}')
              exit(1)
          else:
              print(f'QUALITY GATE PASSED: {actual_auc:.4f} >= {min_auc}')
          "

  # ── Job 3: Deploy Model (on main branch only) ────────────────
  deploy:
    runs-on: ubuntu-latest
    needs: [ml-pipeline, quality-gate]
    if: github.ref == 'refs/heads/main'
    
    environment: production
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Configure AWS
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id:     ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region:            us-east-1
      
      - name: Pull model artifact
        run: |
          pip install dvc[s3]
          dvc pull models/model.pkl
      
      - name: Deploy to SageMaker
        run: |
          python scripts/deploy_to_sagemaker.py \\
            --model-path models/model.pkl \\
            --model-name customer-churn-predictor \\
            --region us-east-1
      
      - name: Tag successful deployment
        run: |
          git tag -a "prod-$(date +%Y%m%d-%H%M%S)" \\
            -m "Production deployment: AUC=$(cat metrics/evaluation.json | python -c 'import json,sys; print(json.load(sys.stdin)[\"auc_roc\"])')"
          git push --tags
"""

print("GitHub Actions CI/CD Pipeline for DVC:")
print(GITHUB_ACTIONS_CONFIG)

GITLAB_CI_CONFIG = """
# .gitlab-ci.yml (GitLab alternative)

stages:
  - data
  - train
  - evaluate
  - deploy

variables:
  DVC_REMOTE: s3://ml-bucket/dvc-store

pull-data:
  stage: data
  image: python:3.11
  script:
    - pip install dvc[s3]
    - dvc pull
  cache:
    key: dvc-cache
    paths: [.dvc/cache]

run-pipeline:
  stage: train
  image: python:3.11
  script:
    - pip install -r requirements.txt dvc[s3]
    - dvc pull
    - dvc repro
    - dvc push
  artifacts:
    reports:
      metrics: metrics/evaluation.json
    paths: [metrics/, dvc.lock]

quality-gate:
  stage: evaluate
  script:
    - python -c "
        import json
        m = json.load(open('metrics/evaluation.json'))
        assert m['auc_roc'] >= 0.85, f'AUC {m[\"auc_roc\"]} below threshold'
        print('Quality gate passed')
      "

deploy-production:
  stage: deploy
  script:
    - python scripts/deploy.py
  only:
    - main
  environment:
    name: production
"""

print("\nGitLab CI alternative:")
print(GITLAB_CI_CONFIG)
```

### Common Mistakes

```py
print("\nCommon DVC Mistakes and How to Avoid Them")
print("=" * 60)

print("""
1. COMMITTING DATA FILES DIRECTLY TO GIT

   WRONG:
   git add data/raw/large_dataset.csv   # 500MB file!
   git commit -m "Add training data"
   # Repository bloated, GitHub will reject files > 100MB
   # Everyone who clones gets 500MB download

   CORRECT:
   dvc add data/raw/large_dataset.csv   # Creates .dvc pointer
   git add data/raw/large_dataset.csv.dvc  # 200-byte pointer
   git add data/raw/.gitignore             # Ignores actual data
   git commit -m "Track training dataset with DVC"
   dvc push                                # Upload to S3
   # Clean repo, data in object storage, fully versioned

2. NOT COMMITTING dvc.lock AFTER dvc repro

   WRONG:
   dvc repro                  # Runs pipeline
   git add dvc.yaml params.yaml
   git commit -m "Update pipeline"
   # dvc.lock NOT committed → reproducibility broken!
   # Others cannot reproduce your exact pipeline state

   CORRECT:
   dvc repro
   git add dvc.lock dvc.yaml params.yaml metrics/
   git commit -m "Run pipeline: AUC improved to 0.952"
   # dvc.lock records exact hashes of all inputs+outputs

3. MIXING dvc add AND dvc run FOR PIPELINE OUTPUTS

   WRONG:
   dvc add models/model.pkl    # Manually tracking pipeline output
   # If you re-run the pipeline, model.pkl changes
   # but DVC thinks it was manually tracked!

   CORRECT:
   # Pipeline outputs are tracked via dvc.yaml outs:
   # DVC handles versioning automatically through dvc repro
   # Only use 'dvc add' for source data and external files
   # NOT for files produced by your pipeline stages

4. PUSHING CODE WITHOUT PUSHING DATA

   WRONG:
   git push                   # Pushed .dvc pointers
   # Forgot: dvc push         # Data still only local!
   # Teammates do: dvc pull → fails, data not in remote

   CORRECT:
   dvc push && git push       # Always push both together
   # Or use: git pre-push hook to enforce dvc push first
   # Or add dvc push to your CI/CD pipeline

5. WRONG CACHE CONFIGURATION FOR TEAMS

   WRONG:
   # Each team member has their own local cache
   # Everyone downloads the same data from S3 separately
   # Slow, wasteful, expensive

   CORRECT (for teams on same network/server):
   # Shared cache on NFS or shared volume
   dvc config cache.dir /shared/nfs/dvc-cache
   # All team members share the local cache
   # Once downloaded, everyone benefits immediately

6. IGNORING DVC STATUS BEFORE COMMITS

   WRONG:
   git add .
   git commit -m "Updated pipeline"
   # dvc.lock is stale — pipeline not actually re-run!

   CORRECT:
   dvc status              # Check for uncommitted changes first
   dvc repro               # Re-run pipeline if needed
   dvc push                # Push new artifacts
   git add dvc.lock
   git commit -m "Updated pipeline results"
""")
```

### Interview Questions

### Beginner Level

What is DVC and why do ML projects need data versioning?

DVC (Data Version Control) is an open-source tool that adds Git-like versioning to data files, models, and ML pipelines. ML projects need data versioning because a model's behavior is determined by three things: code, data, and hyperparameters. Git handles code, but without data versioning, teams cannot answer "which data produced this model?", cannot reproduce past results, cannot debug model regressions by rolling back to a previous data version, and cannot collaborate without data conflicts. DVC solves this by storing lightweight pointer files in Git (.dvc files containing MD5 hashes) while keeping the actual data in remote object storage (S3, GCS, Azure). Running dvc pull fetches exactly the data version referenced by the pointer files checked out in Git.

What is the DVC cache and how does content-addressed storage work?

The DVC cache is a local directory (.dvc/cache/) that stores files using content-addressed storage — the file name in the cache is the MD5 hash of its content, not its original name. When you run dvc add dataset.csv, DVC computes the MD5 hash of the file, copies it to .dvc/cache/XX/hash... (first two characters of hash become a subdirectory), and creates a lightweight dataset.csv.dvc pointer file containing the hash. This means identical files are stored only once (deduplication), the hash guarantees integrity (any modification produces a different hash), and any historical version can be retrieved by looking up its hash in the remote storage.

What is the difference between dvc push and git push?

git push sends code files, configuration, .dvc pointer files, dvc.lock, and params.yaml to the Git remote (GitHub, GitLab). It does NOT send actual data files. dvc push uploads the actual data files (and model artifacts) to the configured DVC remote storage (S3, GCS, Azure). Both must be run after changes — git push alone makes the pointers available but leaves collaborators unable to download the data. Best practice is always dvc push && git push together, or add dvc push to your CI/CD pipeline to ensure data is always synced.

### Intermediate Level

How does dvc repro know which pipeline stages to re-run?

DVC computes the MD5 hash of every dependency listed in dvc.yaml for each stage — input files, code files, and parameter values. After a successful run, it records all these hashes in dvc.lock. When dvc repro is called again, it recomputes hashes of all dependencies and compares them to the locked hashes. If any dependency hash has changed (a file was modified, a parameter changed, the code was updated), that stage and all downstream stages are re-run. Stages whose dependencies haven't changed are skipped (cache hit). This makes DVC pipelines both reproducible (same inputs → same outputs) and efficient (only run what changed).

What is the DVC experiment system and how does it differ from MLflow?

DVC experiments (dvc exp run) are Git-native: each experiment is stored as a Git reference (stash) that captures parameter changes, code state, and metric results without creating separate commits or branches. They are tightly coupled to your DVC pipeline — running dvc exp run -S model.n_estimators=200 modifies params.yaml, runs the pipeline, and records results, all atomically. MLflow experiments run separately from your pipeline, require a tracking server, and store metrics/artifacts in a separate database. DVC experiments are simpler for teams already using DVC and Git — no additional infrastructure needed. MLflow is better for large-scale experiment tracking, rich comparison UIs, model registry, and serving. Many teams use both: DVC for data versioning and pipeline reproducibility, MLflow for experiment tracking and model registry.

Explain how DVC handles large datasets that change frequently

DVC uses content-addressed storage, so only changed portions need to be uploaded on each push. For a large dataset where only new rows are added: if the file changes, DVC uploads the new version with its new hash, while the old version remains in remote storage (referenced by the old .dvc file hash). Storage grows but old versions remain accessible. For very large frequently-changing datasets, best practices include: splitting data into smaller files by partition (date, category) so only changed partitions need re-uploading; using DVC's directory tracking (dvc add data/) which tracks each file within the directory independently; configuring dvc remote modify myremote jobs 4 to parallelize uploads; and using dvc gc (garbage collect) periodically to remove unreferenced old versions from the cache while keeping all versions in remote storage for history.

### Advanced Level

How would you design a DVC-based ML platform for a team of 20 engineers working on 10 concurrent ML projects?

```py
The platform would have four layers. First, shared infrastructure: a central S3 bucket as the DVC remote with prefix-per-project organization (s3://ml-platform/project-name/), IAM roles per project for access control, and a shared NFS volume for local DVC cache (/shared/nfs/dvc-cache) so team members on the same network share downloaded files. Second, standardized project template: a cookiecutter template with DVC initialized, dvc.yaml with standard stages (preprocess, featurize, train, evaluate), params.yaml with standard parameter schema, and GitHub Actions workflow for automated pipeline execution. Third, CI/CD automation: every PR triggers dvc pull && dvc repro on a GPU runner, metrics are posted as PR comments using CML (Continuous Machine Learning), quality gates check minimum metric thresholds before merging, and dvc push + model tagging happens automatically on merge to main. Fourth, experiment management: a standard dvc exp run workflow with naming conventions, experiment results synced to a central MLflow server for cross-project comparison, and a Makefile with standard commands (make experiment name=exp-001 params="model.lr=0.01") to ensure consistency across teams.
```

### Practical Exercises

Exercise 1: Initialize a Git repository, set up DVC, and track a dataset through three versions. Use dvc add to track the initial dataset, modify it, track the new version, and demonstrate rolling back to the first version using git checkout and dvc pull. Verify the exact file hash is restored.

Exercise 2: Build a complete four-stage DVC pipeline (dvc.yaml) for a classification task: data preprocessing, feature engineering, training, and evaluation. Change a parameter in params.yaml and verify that dvc repro only re-runs the affected downstream stages. Show the DAG with dvc dag.

Exercise 3: Set up a local DVC remote and simulate a team collaboration workflow: (a) create the project and push data, (b) simulate a second team member by cloning to a different directory and pulling data, (c) have the "second member" add new data and push it, (d) pull the changes in the original directory.

Exercise 4: Use dvc exp run to run a grid search over three hyperparameters (learning rate: [0.01, 0.1, 0.3], n_estimators: [100, 200, 300]). Display the results table with dvc exp show, identify the best experiment, and apply it to the workspace with dvc exp apply.

Exercise 5: Write a GitHub Actions workflow that: pulls DVC data, runs dvc repro, checks a quality gate (minimum AUC threshold), pushes updated artifacts with dvc push, commits dvc.lock back to the repository, and posts a metric comparison comment on pull requests using dvc metrics diff.

### Mini Project: Complete DVC ML Project

```py
# complete_dvc_project/
# A fully reproducible ML project demonstrating all DVC features

import os
import json
import yaml
import pickle
import hashlib
import shutil
import numpy as np
import pandas as pd
from pathlib import Path
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.metrics import (roc_auc_score, f1_score,
                              accuracy_score, classification_report)
from typing import Dict, Any


class DVCMLProject:
    """
    Complete ML project with DVC-style reproducibility.

    Implements the full DVC workflow in pure Python:
    - Content-addressed file storage
    - Pipeline stage tracking with dependency hashing
    - Experiment management
    - Metrics comparison
    - Data lineage tracking
    """

    def __init__(self, project_dir: str = "./dvc_demo_project"):
        self.project_dir = Path(project_dir)
        self.project_dir.mkdir(parents=True, exist_ok=True)

        # Create DVC-like structure
        self.cache_dir   = self.project_dir / ".dvc_cache"
        self.data_dir    = self.project_dir / "data"
        self.model_dir   = self.project_dir / "models"
        self.metrics_dir = self.project_dir / "metrics"
        self.lock_file   = self.project_dir / "dvc.lock"
        self.params_file = self.project_dir / "params.yaml"

        for d in [self.cache_dir, self.data_dir / "raw",
                  self.data_dir / "processed", self.model_dir,
                  self.metrics_dir]:
            d.mkdir(parents=True, exist_ok=True)

        # Initialize default params
        self.params = {
            "data":  {"test_size": 0.2, "random_seed": 42, "n_samples": 5000},
            "model": {"n_estimators": 100, "max_depth": 6,
                      "learning_rate": 0.1, "subsample": 0.8},
            "eval":  {"threshold": 0.5, "min_auc": 0.85}
        }
        self._save_params()

        # Lock state: tracks hashes of all pipeline artifacts
        self.lock_state: Dict[str, Any] = {}
        self._load_lock()

        print(f"DVC ML Project initialized at: {self.project_dir}")

    def _file_hash(self, filepath: Path) -> str:
        """Compute MD5 hash of a file"""
        hasher = hashlib.md5()
        with open(filepath, 'rb') as f:
            while chunk := f.read(8192):
                hasher.update(chunk)
        return hasher.hexdigest()

    def _params_hash(self, params: Dict) -> str:
        """Hash a parameter dict"""
        return hashlib.md5(
            json.dumps(params, sort_keys=True).encode()
        ).hexdigest()[:8]

    def _save_params(self):
        with open(self.params_file, 'w') as f:
            yaml.dump(self.params, f)

    def _load_lock(self):
        if self.lock_file.exists():
            with open(self.lock_file) as f:
                self.lock_state = json.load(f)

    def _save_lock(self, stage: str, deps: Dict, outs: Dict):
        """Update pipeline lock file with new stage state"""
        self.lock_state[stage] = {
            "deps": deps,
            "outs": outs,
            "timestamp": pd.Timestamp.now().isoformat()
        }
        with open(self.lock_file, 'w') as f:
            json.dump(self.lock_state, f, indent=2)

    def _stage_changed(self, stage: str, dep_hashes: Dict) -> bool:
        """Check if a stage needs to be re-run"""
        if stage not in self.lock_state:
            return True
        locked_deps = self.lock_state[stage].get("deps", {})
        return dep_hashes != locked_deps

    # ── Stage 1: Generate/Load Data ──────────────────────────
    def generate_data(self) -> Path:
        """Generate synthetic dataset (replaces 'dvc add data.csv')"""
        params     = self.params["data"]
        dep_hashes = {"params": self._params_hash(params)}

        if not self._stage_changed("generate_data", dep_hashes):
            print("  Stage 'generate_data': cache hit, skipping")
            return self.data_dir / "raw" / "dataset.csv"

        print("  Stage 'generate_data': running...")
        X, y = make_classification(
            n_samples=params["n_samples"],
            n_features=20, n_informative=10,
            n_redundant=5, random_state=params["random_seed"]
        )
        df = pd.DataFrame(X, columns=[f"feature_{i}" for i in range(20)])
        df["target"] = y

        output = self.data_dir / "raw" / "dataset.csv"
        df.to_csv(output, index=False)

        out_hash = self._file_hash(output)
        self._save_lock("generate_data", dep_hashes,
                       {"dataset.csv": out_hash})
        print(f"    Generated {len(df)} samples, hash={out_hash[:8]}")
        return output

    # ── Stage 2: Preprocess ──────────────────────────────────
    def preprocess(self, dataset_path: Path) -> Dict[str, Path]:
        """Split data into train/test sets"""
        params     = self.params["data"]
        dep_hashes = {
            "dataset.csv": self._file_hash(dataset_path),
            "params":      self._params_hash(params)
        }

        train_path = self.data_dir / "processed" / "train.csv"
        test_path  = self.data_dir / "processed" / "test.csv"

        if not self._stage_changed("preprocess", dep_hashes):
            print("  Stage 'preprocess': cache hit, skipping")
            return {"train": train_path, "test": test_path}

        print("  Stage 'preprocess': running...")
        df = pd.read_csv(dataset_path)

        train_df, test_df = train_test_split(
            df, test_size=params["test_size"],
            random_state=params["random_seed"],
            stratify=df["target"]
        )

        train_df.to_csv(train_path, index=False)
        test_df.to_csv(test_path, index=False)

        out_hashes = {
            "train.csv": self._file_hash(train_path),
            "test.csv":  self._file_hash(test_path)
        }
        self._save_lock("preprocess", dep_hashes, out_hashes)
        print(f"    Train: {len(train_df)}, Test: {len(test_df)} samples")
        return {"train": train_path, "test": test_path}

    # ── Stage 3: Train ───────────────────────────────────────
    def train(self, train_path: Path) -> Path:
        """Train the model"""
        params     = self.params["model"]
        data_params = self.params["data"]
        dep_hashes = {
            "train.csv": self._file_hash(train_path),
            "params":    self._params_hash({**params, **data_params})
        }

        model_path = self.model_dir / "model.pkl"

        if not self._stage_changed("train", dep_hashes):
            print("  Stage 'train': cache hit, skipping")
            return model_path

        print("  Stage 'train': running...")
        df      = pd.read_csv(train_path)
        X_train = df.drop(columns=["target"]).values
        y_train = df["target"].values

        model = Pipeline([
            ("scaler", StandardScaler()),
            ("clf", GradientBoostingClassifier(
                n_estimators=params["n_estimators"],
                max_depth=params["max_depth"],
                learning_rate=params["learning_rate"],
                subsample=params["subsample"],
                random_state=data_params["random_seed"]
            ))
        ])
        model.fit(X_train, y_train)

        with open(model_path, 'wb') as f:
            pickle.dump(model, f)

        out_hash = self._file_hash(model_path)
        self._save_lock("train", dep_hashes, {"model.pkl": out_hash})
        print(f"    Model trained, hash={out_hash[:8]}")
        return model_path

    # ── Stage 4: Evaluate ────────────────────────────────────
    def evaluate(self, model_path: Path, test_path: Path) -> Dict:
        """Evaluate the model"""
        eval_params = self.params["eval"]
        dep_hashes  = {
            "model.pkl": self._file_hash(model_path),
            "test.csv":  self._file_hash(test_path),
            "params":    self._params_hash(eval_params)
        }

        metrics_path = self.metrics_dir / "evaluation.json"

        if not self._stage_changed("evaluate", dep_hashes):
            print("  Stage 'evaluate': cache hit, skipping")
            with open(metrics_path) as f:
                return json.load(f)

        print("  Stage 'evaluate': running...")

        with open(model_path, 'rb') as f:
            model = pickle.load(f)

        df     = pd.read_csv(test_path)
        X_test = df.drop(columns=["target"]).values
        y_test = df["target"].values

        y_proba = model.predict_proba(X_test)[:, 1]
        y_pred  = (y_proba >= eval_params["threshold"]).astype(int)

        metrics = {
            "auc_roc":  round(roc_auc_score(y_test, y_proba), 4),
            "accuracy": round(accuracy_score(y_test, y_pred), 4),
            "f1":       round(f1_score(y_test, y_pred), 4),
            "n_test":   len(y_test),
            "threshold": eval_params["threshold"],
            "passed_quality_gate": float(
                roc_auc_score(y_test, y_proba)
            ) >= eval_params["min_auc"]
        }

        with open(metrics_path, 'w') as f:
            json.dump(metrics, f, indent=2)

        out_hash = self._file_hash(metrics_path)
        self._save_lock("evaluate", dep_hashes,
                       {"evaluation.json": out_hash})
        return metrics

    def repro(self) -> Dict:
        """
        Reproduce the full pipeline — DVC's core command.
        Only re-runs stages whose dependencies have changed.
        """
        print("\nRunning DVC Pipeline (dvc repro):")
        print("=" * 45)

        dataset  = self.generate_data()
        splits   = self.preprocess(dataset)
        model    = self.train(splits["train"])
        metrics  = self.evaluate(model, splits["test"])

        print(f"\n  Pipeline complete!")
        print(f"  AUC-ROC:  {metrics['auc_roc']:.4f}")
        print(f"  Accuracy: {metrics['accuracy']:.4f}")
        print(f"  F1 Score: {metrics['f1']:.4f}")
        print(f"  Quality gate: {'✓ PASSED' if metrics['passed_quality_gate'] else '✗ FAILED'}")

        return metrics

    def run_experiment(self, name: str,
                       param_overrides: Dict) -> Dict:
        """
        Run an experiment with modified parameters.
        Equivalent to: dvc exp run --set-param ...
        """
        import copy

        # Save original params
        original_params = copy.deepcopy(self.params)
        original_lock   = copy.deepcopy(self.lock_state)

        print(f"\n  Experiment: {name}")
        print(f"  Overrides: {param_overrides}")

        # Apply overrides
        for key, value in param_overrides.items():
            parts = key.split(".")
            target = self.params
            for part in parts[:-1]:
                target = target[part]
            target[parts[-1]] = value
        self._save_params()

        # Run pipeline with new params
        metrics = self.repro()
        metrics["experiment_name"] = name
        metrics["param_overrides"] = param_overrides

        # Restore original params
        self.params     = original_params
        self.lock_state = original_lock
        self._save_params()
        self._save_lock("restore", {}, {})

        return metrics

    def show_experiments(self, experiments: list):
        """
        Display experiment results table.
        Equivalent to: dvc exp show
        """
        print(f"\n{'Experiment':<25} {'AUC-ROC':>10} "
              f"{'Accuracy':>10} {'F1':>8} {'Parameters'}")
        print("-" * 80)

        for exp in sorted(experiments,
                          key=lambda e: e["auc_roc"],
                          reverse=True):
            overrides = exp.get("param_overrides", {})
            params_str = ", ".join(f"{k}={v}" for k, v in overrides.items())
            best       = " ★" if exp == max(
                experiments, key=lambda e: e["auc_roc"]
            ) else ""
            print(f"{exp['experiment_name']:<25} "
                  f"{exp['auc_roc']:>10.4f} "
                  f"{exp['accuracy']:>10.4f} "
                  f"{exp['f1']:>8.4f}  "
                  f"{params_str}{best}")

    def metrics_diff(self, metrics1: Dict, metrics2: Dict,
                     name1: str = "v1", name2: str = "v2"):
        """
        Compare two metric sets.
        Equivalent to: dvc metrics diff
        """
        print(f"\n  Metrics Diff: {name1} → {name2}")
        print(f"  {'Metric':<20} {name1:>10} {name2:>10} {'Change':>10}")
        print("  " + "-" * 52)

        for metric in ["auc_roc", "accuracy", "f1"]:
            v1 = metrics1.get(metric, 0)
            v2 = metrics2.get(metric, 0)
            diff = v2 - v1
            arrow = "↑" if diff > 0 else "↓" if diff < 0 else "="
            print(f"  {metric:<20} {v1:>10.4f} {v2:>10.4f} "
                  f"  {arrow} {abs(diff):>.4f}")


def main():
    print("=" * 65)
    print("  COMPLETE DVC ML PROJECT DEMO")
    print("=" * 65)

    project = DVCMLProject("./dvc_demo_project")

    # ── Run 1: Initial pipeline ──────────────────────────────
    print("\n[RUN 1] Initial pipeline run")
    metrics_v1 = project.repro()

    # ── Run 2: Same params — should use cache ────────────────
    print("\n[RUN 2] No changes — testing cache hits")
    project.repro()

    # ── Run experiments ───────────────────────────────────────
    print("\n[EXPERIMENTS] Grid search over hyperparameters")
    experiments = []

    baseline_metrics = project.repro()
    baseline_metrics["experiment_name"] = "baseline"
    baseline_metrics["param_overrides"] = {}
    experiments.append(baseline_metrics)

    experiment_configs = [
        ("more-trees",  {"model.n_estimators": 200}),
        ("deeper",      {"model.max_depth": 8}),
        ("lower-lr",    {"model.learning_rate": 0.05,
                         "model.n_estimators": 300}),
        ("best-combo",  {"model.n_estimators": 300,
                         "model.max_depth": 8,
                         "model.learning_rate": 0.05}),
    ]

    for name, overrides in experiment_configs:
        m = project.run_experiment(name, overrides)
        experiments.append(m)

    # Show experiments
    project.show_experiments(experiments)

    # Best experiment
    best = max(experiments, key=lambda e: e["auc_roc"])
    print(f"\n  Best: {best['experiment_name']}")
    print(f"  AUC:  {best['auc_roc']:.4f}")

    # Metrics diff: baseline vs best
    project.metrics_diff(
        baseline_metrics, best,
        "baseline", best["experiment_name"]
    )

    # ── Show lock file ────────────────────────────────────────
    print(f"\n[DVC LOCK STATE]")
    print(f"  Stages tracked: {len(project.lock_state)}")
    for stage, state in project.lock_state.items():
        if "deps" in state:
            print(f"  {stage}:")
            for dep, hash_val in state.get("deps", {}).items():
                print(f"    dep: {dep} = {hash_val[:8]}...")
            for out, hash_val in state.get("outs", {}).items():
                print(f"    out: {out} = {hash_val[:8]}...")

    print(f"\n✓ DVC Demo project complete: {project.project_dir}")
    print(f"  Files created:")
    for f in sorted(project.project_dir.rglob("*")):
        if f.is_file() and ".dvc_cache" not in str(f):
            print(f"    {f.relative_to(project.project_dir)}")

    # Cleanup
    shutil.rmtree("./dvc_demo_project", ignore_errors=True)
    print("\n  Demo project cleaned up")


if __name__ == "__main__":
    main()


main()
```

### Chapter Summary

- DVC solves the three-part reproducibility problem in ML — code is handled by Git, hyperparameters by experiment trackers, but data requires DVC which stores lightweight pointer files in Git while keeping actual data in remote object storage

- dvc add file.csv creates a .dvc pointer file containing the MD5 hash of the file, moves the original to the content-addressed cache, and adds the original path to .gitignore — only the pointer is committed to Git

- DVC remote storage (dvc remote add -d) configures where data is pushed (dvc push) and pulled (dvc pull) — supports S3, GCS, Azure Blob, SSH, and local paths — credentials are stored in .dvc/config.local which is gitignored

- dvc.yaml defines the pipeline as a DAG of stages, each with a command, dependencies (code, data, parameters), and outputs — this is the self-documenting specification of the entire ML workflow

- dvc repro runs only the stages whose dependency hashes have changed since the last run recorded in dvc.lock — unchanged stages are skipped via caching, making iterative development fast

- dvc.lock must always be committed to Git after dvc repro — it records the exact hash of every input and output, enabling bit-perfect reproduction of any historical pipeline state

- DVC experiments (dvc exp run) provide Git-native experiment tracking without a separate server — each experiment is a stash with modified parameters and recorded metrics, comparable with dvc exp show and dvc exp diff

- dvc metrics show and dvc metrics diff compare JSON/YAML metric files across Git commits or tags, making model regression detection a single command

- In CI/CD pipelines, the standard pattern is: dvc pull → dvc repro → quality gate check → dvc push → commit dvc.lock → deploy — ensuring every merge to main has verified, reproducible artifacts

- The complete data versioning workflow is: dvc add new data → git add .dvc pointers → dvc push data to remote → git push pointers to Git — and for consumption: git pull → dvc pull → dvc repro

### Cheat Sheet

```py
# ── Installation ─────────────────────────────────────────────
pip install dvc dvc[s3]         # Core + S3 support
dvc --version                   # Verify

# ── Setup ────────────────────────────────────────────────────
dvc init                        # Initialize in Git repo
dvc remote add -d remote s3://bucket/path
git add .dvc/config && git commit -m "Add DVC remote"

# ── Track files ───────────────────────────────────────────────
dvc add data/raw/dataset.csv    # Track a file
dvc add data/raw/               # Track a directory
git add data/raw/dataset.csv.dvc data/raw/.gitignore
git commit -m "Track dataset with DVC"
dvc push                        # Upload to remote

# ── Pull data ─────────────────────────────────────────────────
git pull                        # Get pointer files
dvc pull                        # Download actual data
dvc pull data/raw/dataset.csv   # Pull specific file

# ── Pipeline ──────────────────────────────────────────────────
# dvc.yaml defines stages with cmd, deps, params, outs, metrics
dvc repro                       # Run changed stages only
dvc repro --force               # Force re-run all
dvc repro train                 # Run specific stage
dvc dag                         # Show pipeline DAG
dvc status                      # Check what changed

# ── Metrics ───────────────────────────────────────────────────
dvc metrics show                # Show current metrics
dvc metrics diff HEAD~1 HEAD    # Compare to last commit
dvc metrics diff v1.0 v2.0      # Compare tags

# ── Experiments ───────────────────────────────────────────────
dvc exp run --name exp-001 -S model.n_estimators=200
dvc exp show                    # Table of all experiments
dvc exp diff baseline exp-001   # Compare two experiments
dvc exp apply exp-001           # Apply best experiment
dvc exp branch exp-001 branch-name  # Convert to branch
dvc exp gc                      # Clean up old experiments

# ── Git + DVC workflow ────────────────────────────────────────
git checkout v1.0 && dvc pull   # Restore any version
dvc push && git push            # Always push both!
git add dvc.lock metrics/ && git commit -m "Run pipeline"

# ── Utilities ─────────────────────────────────────────────────
dvc ls                          # List tracked files
dvc data status                 # Detailed data status
dvc cache dir                   # Show cache location
dvc gc --cloud -w               # Remove unused remote files
dvc remote list                 # Show configured remotes
dvc params show                 # Show parameter values
dvc params diff HEAD~1 HEAD     # Compare parameters
```

### Revision Notes

- DVC = Git for data: pointers in Git, actual data in remote object storage (S3/GCS/Azure)

- .dvc files are tiny (200 bytes) and go in Git. Large data files go in DVC remote

- Content-addressed cache: filename = MD5(content) — deduplication, integrity, history

- dvc push = upload data to remote. git push = upload code+pointers. Both required

- dvc.lock records the exact hash of every dep and output after pipeline run — MUST commit to Git

- dvc repro = smart re-runner: compares current hashes to dvc.lock, skips unchanged stages

- Only use dvc add for source data and external files. Pipeline outputs are tracked via dvc.yaml automatically

- DVC experiments are Git stashes: lightweight, no server needed, but less feature-rich than MLflow for large teams

- dvc metrics diff v1.0 v2.0 = instant model regression detection across any two Git refs

- In CI/CD: dvc pull → dvc repro → quality gate → dvc push → commit dvc.lock

- autostage = true in .dvc/config automatically stages .dvc files after dvc add — quality of life improvement for teams

### Further Reading

- DVC Official Documentation: https://dvc.org/doc

- DVC Get Started Tutorial: https://dvc.org/doc/start

- DVC User Guide — Pipelines: https://dvc.org/doc/user-guide/pipelines

- DVC Experiments: https://dvc.org/doc/user-guide/experiment-management

- CML (Continuous Machine Learning): https://cml.dev — DVC's CI/CD companion for ML

- Iterative Studio: https://studio.iterative.ai — Visual interface for DVC experiments

- Made With ML — MLOps Tutorial (DVC section): https://madewithml.com/courses/mlops/versioning/

### Assignment

Build a complete Production ML Project with Full DVC Integration for a fraud detection system.

Setup: Create a Git repository, initialize DVC, configure a local remote (or S3 if available), and structure the project following professional standards.

Requirements:

- Create a four-stage DVC pipeline in dvc.yaml: (a) data generation/ingestion that creates a synthetic fraud dataset (10,000 transactions, 5% fraud rate) and tracks it with DVC; (b) preprocessing with stratified train/val/test split and class imbalance handling using SMOTE (save intermediate artifacts); (c) model training with XGBoost, tracking model parameters from params.yaml; (d) evaluation computing AUC-PR (better than AUC-ROC for imbalanced data), precision at 90% recall, and F1 score.

- Demonstrate full pipeline reproducibility: run dvc repro from scratch, change model.n_estimators in params.yaml, run again and verify only the train and evaluate stages re-run (preprocess should be a cache hit).

- Run a systematic experiment grid: test 9 combinations of n_estimators (100, 300, 500) × max_depth (4, 6, 8). Display results with dvc exp show equivalent, identify the best configuration, and compute the best/baseline metric diff.

- Simulate a data version update: add 2,000 new transactions to the dataset, track the new version with DVC, run the pipeline, and show that all stages re-run because the input data changed. Compare metrics between the small and large dataset versions.

- Write a CI/CD pipeline configuration (GitHub Actions or your preferred CI tool) that: authenticates with DVC remote, pulls data, runs the pipeline, enforces a quality gate (AUC-PR >= 0.70 for this imbalanced dataset), pushes artifacts, commits dvc.lock, and generates a metrics report. Include the full YAML configuration and explain each step.

Checkpoint

Current position: Part 12 → Chapter 87 Complete

Next: Part 12 → Chapter 88: Containerization with Docker

Type Continue to proceed to Chapter 88.

