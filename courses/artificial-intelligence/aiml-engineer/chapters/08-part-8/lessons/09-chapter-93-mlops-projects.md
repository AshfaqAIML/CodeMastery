---
lesson_id: AIML-ENGINEER-CH08-L09
title: "MLOps Projects"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 22
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-93-mlops-projects"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# MLOps Projects

### Learning Objectives

By the end of this chapter you will be able to:

- Architect and build four complete, portfolio-ready MLOps systems

- Combine experiment tracking, containerization, CI/CD, serving, and monitoring into working end-to-end pipelines

- Structure an MLOps project the way it's expected to look in a professional GitHub repository

- Write resume-ready descriptions of your own MLOps projects

- Understand how the individual tools from Chapters 85-95 fit together as one coherent system, not isolated pieces

### Introduction

Every chapter in Part 12 covered one piece of the MLOps puzzle in isolation — MLflow for tracking, Docker for packaging, FastAPI for serving, CI/CD for automation, monitoring for observability, LLMOps for GenAI-specific concerns. This chapter is where those pieces get assembled into complete, working systems.

MLOps skill is disproportionately valuable precisely because so few candidates can demonstrate it convincingly. Anyone can show a Jupyter notebook with a trained model; far fewer can show a pipeline that tracks experiments, packages the model, serves it behind an API, tests and deploys it automatically, and monitors it once live. These four projects are designed to prove exactly that — and are among the highest-leverage additions you can make to a fresher/intern portfolio in 2026's job market, where deployment and production knowledge are explicitly called out as differentiators.

### Project 1: End-to-End ML Pipeline with MLflow + DVC + FastAPI + Docker

### Overview

A complete pipeline that takes raw data through preprocessing, experiment-tracked training, containerized serving, and reproducible versioning — the canonical "full MLOps stack" project that demonstrates every core skill from this Part working together.

### Architecture

Raw Data (versioned with DVC)
      │
Preprocessing Pipeline (versioned as a DVC stage)
      │
Training Script (parameters/metrics/artifacts logged to MLflow)
      │
Model Registry (MLflow — best model promoted to "staging"/"production")
      │
FastAPI Service (loads the registered model, exposes /predict endpoint)
      │
Docker Container (packages the API + model + dependencies)
      │
docker-compose (orchestrates API + MLflow tracking server together)

### Tech Stack

### Dataset

Any moderately sized tabular dataset works well here — the point of this project is the pipeline, not model complexity. A public dataset like the UCI Adult Income dataset or a Kaggle tabular competition dataset is a good fit.

### Implementation Sketch: DVC Pipeline Stages

# dvc.yaml
stages:
  preprocess:
    cmd: python src/preprocess.py
    deps:
      - data/raw/dataset.csv
      - src/preprocess.py
    outs:
      - data/processed/train.csv
      - data/processed/test.csv

  train:
    cmd: python src/train.py
    deps:
      - data/processed/train.csv
      - src/train.py
    params:
      - train.learning_rate
      - train.n_estimators
    outs:
      - models/model.pkl
    metrics:
      - metrics.json:
          cache: false

### Implementation Sketch: MLflow-Tracked Training

```py
# src/train.py
import mlflow
import mlflow.sklearn
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, f1_score
import pandas as pd
import json

mlflow.set_experiment("income_classifier")

def train():
    train_df = pd.read_csv("data/processed/train.csv")
    test_df = pd.read_csv("data/processed/test.csv")

    X_train, y_train = train_df.drop("target", axis=1), train_df["target"]
    X_test, y_test = test_df.drop("target", axis=1), test_df["target"]

    with mlflow.start_run():
        params = {"n_estimators": 200, "max_depth": 10}
        mlflow.log_params(params)

        model = RandomForestClassifier(**params)
        model.fit(X_train, y_train)

        preds = model.predict(X_test)
        metrics = {
            "accuracy": accuracy_score(y_test, preds),
            "f1_score": f1_score(y_test, preds),
        }
        mlflow.log_metrics(metrics)
        mlflow.sklearn.log_model(model, "model", registered_model_name="income_classifier")

        with open("metrics.json", "w") as f:
            json.dump(metrics, f)

        print(f"Run complete — accuracy: {metrics['accuracy']:.4f}")

if __name__ == "__main__":
    train()
```

### Implementation Sketch: FastAPI Serving the Registered Model

```py
# app/main.py
from fastapi import FastAPI
from pydantic import BaseModel
import mlflow.sklearn

app = FastAPI(title="Income Classifier API")

# Load the latest "production" stage model directly from the MLflow registry
model = mlflow.sklearn.load_model("models:/income_classifier/Production")

class PredictionRequest(BaseModel):
    age: int
    education_num: int
    hours_per_week: int
    # ... remaining features

@app.post("/predict")
def predict(request: PredictionRequest):
    features = [[request.age, request.education_num, request.hours_per_week]]
    prediction = model.predict(features)[0]
    return {"prediction": int(prediction)}

@app.get("/health")
def health():
    return {"status": "ok"}
```

### Docker Compose: Wiring It All Together

```py
# docker-compose.yml
version: "3.8"
services:
  mlflow-server:
    image: python:3.11-slim
    command: >
      bash -c "pip install mlflow && mlflow server --host 0.0.0.0 --port 5000
      --backend-store-uri sqlite:///mlflow.db --default-artifact-root /mlruns"
    ports:
      - "5000:5000"
    volumes:
      - ./mlruns:/mlruns

  api:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - mlflow-server
    environment:
      - MLFLOW_TRACKING_URI=http://mlflow-server:5000
```

### Folder Structure

end_to_end_ml_pipeline/
├── data/
│   ├── raw/
│   └── processed/
├── src/
│   ├── preprocess.py
│   └── train.py
├── app/
│   └── main.py
├── models/
├── dvc.yaml
├── params.yaml
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── tests/
│   └── test_api.py
└── README.md

### Resume Description

Built an end-to-end ML pipeline with DVC-versioned data, MLflow-tracked training and model registry, and a Dockerized FastAPI serving layer orchestrated via docker-compose — enabling fully reproducible retraining and deployment from raw data to live prediction endpoint.

### Project 2: Automated Retraining Pipeline

### Overview

A pipeline that detects when a deployed model's performance has degraded (simulating data/concept drift, per Chapter 94) and automatically triggers retraining, evaluation, and conditional redeployment — demonstrating the "operations" half of MLOps, not just the initial deployment.

### Architecture

Scheduled Trigger (cron / GitHub Actions schedule)
      │
Fetch new/recent data
      │
Run drift detection (compare new data distribution to training baseline)
      │
    Drift detected?
      │           │
     Yes          No
      │           │
Retrain model   Exit — no action needed
      │
Evaluate new model against current production model (on a held-out set)
      │
   New model better?
      │           │
     Yes          No
      │           │
Promote to      Keep current production
production      model, log the rejection
      │
Log the retraining decision and outcome

### Tech Stack

### Implementation Sketch: Drift-Triggered Retraining Logic

```py
# src/retraining_pipeline.py
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset
import mlflow
import pandas as pd
import subprocess
import sys

def check_drift(reference_data, current_data, drift_threshold=0.3):
    report = Report(metrics=[DataDriftPreset()])
    report.run(reference_data=reference_data, current_data=current_data)
    result = report.as_dict()

    drift_share = result["metrics"][0]["result"]["share_of_drifted_columns"]
    print(f"Share of drifted columns: {drift_share:.2%}")

    return drift_share > drift_threshold


def evaluate_candidate_vs_production(candidate_metrics, production_metrics, metric_key="f1_score"):
    improvement = candidate_metrics[metric_key] - production_metrics[metric_key]
    print(f"Candidate {metric_key}: {candidate_metrics[metric_key]:.4f} | "
          f"Production {metric_key}: {production_metrics[metric_key]:.4f} | "
          f"Delta: {improvement:+.4f}")
    return improvement > 0   # Simple rule; production systems often require a larger margin


def run_pipeline():
    reference_data = pd.read_csv("data/reference/training_baseline.csv")
    current_data = pd.read_csv("data/incoming/latest_batch.csv")

    if not check_drift(reference_data, current_data):
        print("No significant drift detected. Skipping retraining.")
        sys.exit(0)

    print("Drift detected — triggering retraining...")
    subprocess.run(["python", "src/train.py"], check=True)

    client = mlflow.tracking.MlflowClient()
    candidate_run = client.search_runs(
        experiment_ids=["1"], order_by=["start_time DESC"], max_results=1
    )[0]
    candidate_metrics = candidate_run.data.metrics

    production_version = client.get_latest_versions("income_classifier", stages=["Production"])[0]
    production_run = client.get_run(production_version.run_id)
    production_metrics = production_run.data.metrics

    if evaluate_candidate_vs_production(candidate_metrics, production_metrics):
        client.transition_model_version_stage(
            name="income_classifier",
            version=candidate_run.info.run_id,
            stage="Production"
        )
        print("New model promoted to Production.")
    else:
        print("Candidate did not outperform production model. No promotion.")


if __name__ == "__main__":
    run_pipeline()
```

### Scheduling via GitHub Actions

# .github/workflows/retraining.yml
name: Automated Retraining Check
on:
  schedule:
    - cron: "0 6 * * *"   # Runs daily at 6 AM
  workflow_dispatch:        # Also allows manual triggering

jobs:
  check-and-retrain:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - run: pip install -r requirements.txt
      - run: python src/retraining_pipeline.py

### Folder Structure

automated_retraining_pipeline/
├── data/
│   ├── reference/
│   └── incoming/
├── src/
│   ├── train.py
│   └── retraining_pipeline.py
├── .github/
│   └── workflows/
│       └── retraining.yml
├── requirements.txt
└── README.md

### Resume Description

Built an automated retraining pipeline that detects data drift using Evidently AI, conditionally triggers retraining, and promotes new models to production via MLflow's model registry only when they outperform the current production model — scheduled via GitHub Actions.

### Project 3: LLM Application Deployment on Cloud

### Overview

A RAG-based LLM application (building directly on Chapter 76 and 84's PDF chatbot pattern) deployed to a real cloud platform, with the LLMOps concerns from Chapter 95 — cost tracking, basic monitoring, and guardrails — built in from the start rather than bolted on afterward.

### Architecture

User Query (via web frontend or API)
      │
FastAPI Backend
      │
Input Guardrails (Chapter 95)
      │
RAG Pipeline: Retrieve relevant chunks (vector DB) → Augment prompt → Generate (LLM API)
      │
Output Guardrails + Cost/Token Logging
      │
Response returned to user
      │
(Deployed on: Cloud Run / AWS Lambda+API Gateway / Azure Container Apps)

### Tech Stack

### Implementation Sketch: Containerized RAG Service

```py
# app/main.py
from fastapi import FastAPI
from pydantic import BaseModel
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_chroma import Chroma
from langchain.chains import RetrievalQA
import time

app = FastAPI(title="Cloud-Deployed RAG Assistant")

embeddings = OpenAIEmbeddings()
vectorstore = Chroma(persist_directory="./chroma_db", embedding_function=embeddings)
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)

qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vectorstore.as_retriever(search_kwargs={"k": 4}),
    return_source_documents=True
)

class QueryRequest(BaseModel):
    question: str

@app.post("/ask")
def ask(request: QueryRequest):
    start = time.time()

    if len(request.question) > 1000:
        return {"error": "Question too long"}

    result = qa_chain.invoke({"query": request.question})
    latency_ms = round((time.time() - start) * 1000, 2)

    return {
        "answer": result["result"],
        "sources": [doc.metadata.get("source", "unknown") for doc in result["source_documents"]],
        "latency_ms": latency_ms,
    }

@app.get("/health")
def health():
    return {"status": "ok"}
```

### Deployment Sketch (Google Cloud Run)

# Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080"]
 # Build, push, and deploy to Cloud Run
gcloud builds submit --tag gcr.io/PROJECT_ID/rag-assistant
gcloud run deploy rag-assistant \
    --image gcr.io/PROJECT_ID/rag-assistant \
    --platform managed \
    --region us-central1 \
    --set-env-vars OPENAI_API_KEY=$OPENAI_API_KEY \
    --allow-unauthenticated

### Folder Structure

cloud_rag_assistant/
├── app/
│   ├── main.py
│   └── guardrails.py
├── data/
│   └── source_documents/
├── chroma_db/
├── Dockerfile
├── requirements.txt
├── tests/
│   └── test_endpoints.py
└── README.md

### Resume Description

Deployed a RAG-based LLM assistant to Google Cloud Run using a containerized FastAPI backend, ChromaDB for retrieval, and input/output guardrails; instrumented with latency and source-attribution logging for every response.

### Project 4: Model Monitoring Dashboard

### Overview

A standalone monitoring dashboard that visualizes data drift, prediction distribution shifts, and performance metrics over time for a deployed model — turning the concepts from Chapter 94 into a tangible, demonstrable artifact rather than a described concept.

### Architecture

Production Predictions Log (simulated or real, with features + predictions + timestamps)
      │
Scheduled Monitoring Job
   - Compute drift metrics (Evidently AI) vs. training baseline
   - Compute prediction distribution shift over time
   - Compute performance metrics (if ground truth becomes available with delay)
      │
Store computed metrics (time-series — even a simple CSV/SQLite works for a portfolio project)
      │
Streamlit Dashboard
   - Drift over time (chart)
   - Feature distribution comparisons (reference vs. current)
   - Alert banner if drift/performance crosses a threshold

### Tech Stack

### Implementation Sketch

```py
# src/compute_monitoring_metrics.py
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset, RegressionPreset
import pandas as pd
import sqlite3
from datetime import datetime

def compute_and_store_metrics(reference_path, current_path, db_path="monitoring.db"):
    reference = pd.read_csv(reference_path)
    current = pd.read_csv(current_path)

    report = Report(metrics=[DataDriftPreset()])
    report.run(reference_data=reference, current_data=current)
    result = report.as_dict()

    drift_share = result["metrics"][0]["result"]["share_of_drifted_columns"]
    num_drifted = result["metrics"][0]["result"]["number_of_drifted_columns"]

    conn = sqlite3.connect(db_path)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS drift_history (
            timestamp TEXT, drift_share REAL, num_drifted_columns INTEGER
        )
    """)
    conn.execute(
        "INSERT INTO drift_history VALUES (?, ?, ?)",
        (datetime.now().isoformat(), drift_share, num_drifted)
    )
    conn.commit()
    conn.close()

    print(f"Logged: drift_share={drift_share:.3f}, num_drifted_columns={num_drifted}")


if __name__ == "__main__":
    compute_and_store_metrics("data/reference.csv", "data/current_batch.csv")
 # dashboard/app.py
import streamlit as st
import pandas as pd
import sqlite3
import plotly.express as px

st.set_page_config(page_title="Model Monitoring Dashboard", layout="wide")
st.title("📊 Model Monitoring Dashboard")

conn = sqlite3.connect("monitoring.db")
history = pd.read_sql("SELECT * FROM drift_history ORDER BY timestamp", conn)

if history.empty:
    st.warning("No monitoring data yet. Run compute_monitoring_metrics.py first.")
else:
    latest_drift = history.iloc[-1]["drift_share"]

    col1, col2 = st.columns(2)
    col1.metric("Latest Drift Share", f"{latest_drift:.1%}")
    col2.metric("Total Monitoring Runs", len(history))

    if latest_drift > 0.3:
        st.error("⚠️ Significant drift detected — consider retraining.")
    else:
        st.success("✓ No significant drift detected.")

    fig = px.line(history, x="timestamp", y="drift_share", title="Drift Share Over Time")
    fig.add_hline(y=0.3, line_dash="dash", line_color="red", annotation_text="Alert Threshold")
    st.plotly_chart(fig, use_container_width=True)

    st.dataframe(history)
```

### Folder Structure

model_monitoring_dashboard/
├── src/
│   └── compute_monitoring_metrics.py
├── dashboard/
│   └── app.py
├── data/
│   ├── reference.csv
│   └── current_batch.csv
├── monitoring.db
├── requirements.txt
└── README.md

### Resume Description

Built a model monitoring dashboard using Evidently AI and Streamlit that tracks data drift over time against a reference baseline, with automated alerting when drift exceeds a configurable threshold — visualizing production model health as a time series.

### Common Mistakes Across All Four Projects

Building each tool in isolation without wiring them together. The entire point of these projects is demonstrating integration — an MLflow run that never connects to a served model, or a Docker container that was never actually tested running the full pipeline, undermines the project's core value.

Forgetting to document the "why," not just the "what." A strong MLOps README explains why a retraining trigger was set at a particular drift threshold, or why a particular cloud platform was chosen — this reasoning is exactly what interviewers probe on in follow-up questions.

Using toy/simulated data everywhere without acknowledging it. It's fine to simulate drift or use synthetic monitoring data for a portfolio project, but be explicit about this in the README rather than implying it reflects real production traffic.

Neglecting tests entirely. Even a small tests/ folder with a few API endpoint tests (using pytest + FastAPI's TestClient) meaningfully strengthens these projects and directly demonstrates CI/CD readiness from Chapter 92.

Skipping cost/resource awareness in the cloud deployment project. Leaving a cloud service running unnecessarily (and accumulating cost) is a common and avoidable mistake — set up billing alerts and tear down resources when not actively demonstrating the project.

### Interview Questions

### Beginner Level

Why is a complete end-to-end pipeline project (Project 1) more valuable in a portfolio than four separate small scripts demonstrating MLflow, Docker, DVC, and FastAPI individually?

A complete pipeline demonstrates integration skill — understanding how these tools connect and depend on each other in a working system — which is what real MLOps work actually requires. Four isolated scripts only prove familiarity with each tool's basic API, not the ability to design and operate a coherent production system.

What is the purpose of comparing a newly retrained model against the current production model before promoting it (Project 2)?

Retraining doesn't guarantee improvement — new data could be noisier, smaller, or reflect a temporary anomaly rather than genuine drift. Automatically promoting every retrained model without comparison risks silently degrading production performance; explicit evaluation against the current production model ensures only genuine improvements get deployed.

### Intermediate Level

In Project 3, why are input and output guardrails included in the cloud deployment from the start rather than added later?

Guardrails address correctness, safety, and cost concerns that exist from the very first real user request — deploying without them, even temporarily, exposes the application to prompt injection, excessive costs from abusive input, or unsafe outputs with no safety net. Building them in from the start also avoids the common anti-pattern of treating safety/quality controls as an afterthought bolted onto an already-live system.

Why does Project 4 store drift metrics over time in a database rather than just computing and displaying the latest drift report?

A single point-in-time drift report only shows the current state, but meaningful monitoring requires observing trends — is drift gradually increasing, stable, or did it spike suddenly? Storing historical metrics enables trend visualization and makes it possible to correlate drift changes with external events (a new data source, a seasonal pattern, an upstream data pipeline change), which a single snapshot cannot reveal.

### Advanced Level

How would you extend Project 2's retraining pipeline to avoid a scenario where the model gets stuck retraining repeatedly on the same drifted-but-not-yet-labeled data, without any real improvement?

Add a cooldown/rate limit on retraining frequency regardless of drift signal (e.g., no more than once per day) to avoid wasted compute on noisy, rapidly fluctuating drift signals; require a minimum volume of new labeled data (not just drifted features) before retraining, since retraining without updated ground truth may not actually help; and log every retraining attempt's outcome (promoted or rejected) so that a pattern of repeated rejections becomes visible and investigable, rather than silently consuming compute indefinitely.

What are the key operational differences between deploying Project 3's RAG application versus Project 1's classical ML pipeline, from a monitoring perspective?

Project 1's classical pipeline has well-defined, structured outputs and can be monitored with standard drift/performance metrics (Chapter 94) against clear ground truth once labels arrive. Project 3's RAG application requires LLMOps-specific monitoring (Chapter 95): token-based cost tracking per request, retrieval quality assessment (are the right documents being retrieved, independent of generation quality), and often LLM-as-judge or human evaluation for output quality, since there's no simple ground-truth label to compare against for most free-text responses — the entire evaluation and monitoring approach is qualitatively different, not just a different set of metrics on the same framework.

### Practical Exercises

Exercise 1: Complete Project 1 first — it's the most foundational and reinforces the largest number of concepts from this Part. Verify the full loop works: train → track in MLflow → serve via FastAPI → confirm the API returns predictions matching what you'd expect from the tracked model.

Exercise 2: For Project 2, deliberately create two synthetic datasets — one nearly identical to the reference data (no drift) and one substantially different (clear drift) — and verify the pipeline correctly skips retraining in the first case and triggers it in the second.

Exercise 3: For Project 3, test the deployed guardrails explicitly: send a prompt injection attempt and confirm it's blocked, then send a valid question and confirm sources are correctly returned alongside the answer.

Exercise 4: For Project 4, simulate three consecutive "current_batch" datasets with increasing levels of drift, run the monitoring script on each, and verify the dashboard's line chart correctly shows an upward trend.

Exercise 5: Write a short comparison (4-5 sentences) of which of these four projects you would present first in a fresher-role interview if only given time to discuss one, and justify your choice based on what it demonstrates most directly about production readiness.

### Mini Project: MLOps Portfolio Integration Script

Since this chapter is itself composed of four projects, the mini project here is a meta-tool that verifies your completed projects are genuinely wired together correctly — a lightweight integration check you can run before claiming a project "works."

```py
# portfolio_integration_check.py
# Verifies that key components of an MLOps project are actually connected,
# not just present as separate files

import requests
import subprocess
import os
import sys

class IntegrationChecker:
    def __init__(self, api_base_url="http://localhost:8000"):
        self.api_base_url = api_base_url
        self.results = []

    def _log(self, check_name, passed, detail=""):
        status = "✓ PASS" if passed else "✗ FAIL"
        self.results.append((check_name, passed, detail))
        print(f"{status} | {check_name}" + (f" — {detail}" if detail else ""))

    def check_api_health(self):
        try:
            response = requests.get(f"{self.api_base_url}/health", timeout=5)
            passed = response.status_code == 200
            self._log("API health endpoint reachable", passed)
        except requests.exceptions.RequestException as e:
            self._log("API health endpoint reachable", False, str(e))

    def check_prediction_endpoint(self, sample_payload, endpoint="/predict"):
        try:
            response = requests.post(f"{self.api_base_url}{endpoint}",
                                       json=sample_payload, timeout=10)
            passed = response.status_code == 200 and "prediction" in response.json()
            self._log(f"Prediction endpoint {endpoint} returns valid response", passed,
                       detail=str(response.json()) if passed else f"status={response.status_code}")
        except requests.exceptions.RequestException as e:
            self._log(f"Prediction endpoint {endpoint} returns valid response", False, str(e))

    def check_dockerfile_exists(self, project_root="."):
        exists = os.path.isfile(os.path.join(project_root, "Dockerfile"))
        self._log("Dockerfile present", exists)

    def check_requirements_file(self, project_root="."):
        exists = os.path.isfile(os.path.join(project_root, "requirements.txt"))
        self._log("requirements.txt present", exists)

    def check_readme_completeness(self, project_root=".", required_sections=None):
        required_sections = required_sections or ["## Overview", "## Setup", "## Results"]
        readme_path = os.path.join(project_root, "README.md")

        if not os.path.isfile(readme_path):
            self._log("README.md present with required sections", False, "README.md not found")
            return

        with open(readme_path) as f:
            content = f.read()

        missing = [section for section in required_sections if section not in content]
        passed = len(missing) == 0
        self._log("README.md present with required sections", passed,
                   detail=f"Missing: {missing}" if missing else "")

    def check_tests_exist(self, project_root="."):
        tests_dir = os.path.join(project_root, "tests")
        has_tests = os.path.isdir(tests_dir) and len(os.listdir(tests_dir)) > 0
        self._log("Tests directory present with at least one test file", has_tests)

    def summary(self):
        total = len(self.results)
        passed = sum(1 for _, p, _ in self.results if p)
        print(f"\n{'='*60}")
        print(f"  INTEGRATION CHECK SUMMARY: {passed}/{total} passed")
        print(f"{'='*60}")
        if passed < total:
            print("\nFailed checks:")
            for name, p, detail in self.results:
                if not p:
                    print(f"  - {name}: {detail}")
        return passed == total


def main():
    checker = IntegrationChecker(api_base_url="http://localhost:8000")

    print("Running MLOps portfolio integration checks...\n")

    checker.check_dockerfile_exists()
    checker.check_requirements_file()
    checker.check_readme_completeness()
    checker.check_tests_exist()
    checker.check_api_health()
    checker.check_prediction_endpoint(
        sample_payload={"age": 35, "education_num": 12, "hours_per_week": 40}
    )

    all_passed = checker.summary()
    sys.exit(0 if all_passed else 1)


if __name__ == "__main__":
    main()
```

What this project teaches:

- Treating "does it actually work end-to-end" as a checkable, automatable question rather than an assumption

- A reusable integration-check pattern you can adapt and run against any of the four projects in this chapter before presenting them

- The habit of verifying claims (a Dockerfile that exists but was never built, a README that describes results never actually reproduced) — exactly the kind of scrutiny a technical interviewer will apply

### Chapter Summary

- Four complete MLOps projects were specified: an end-to-end pipeline (MLflow+DVC+FastAPI+Docker), an automated drift-triggered retraining pipeline, a cloud-deployed LLM RAG application, and a model monitoring dashboard

- Each project integrates multiple tools from this Part into one working system — integration, not isolated tool familiarity, is what these projects are designed to prove

- Automated retraining requires comparing candidate models against production before promotion, not blind redeployment

- Cloud-deployed LLM applications need LLMOps-specific concerns (guardrails, cost tracking) built in from the start, not retrofitted

- Monitoring is fundamentally about trends over time, not single snapshots — persistent storage of metrics is what makes a monitoring dashboard actually useful

- Strong MLOps portfolio projects include tests, honest documentation of simulated vs. real data, and explicit reasoning for design choices (thresholds, platform choice)

### Cheat Sheet

Project 1 - End-to-End Pipeline: DVC (data) -> MLflow (track/registry) -> FastAPI (serve) -> Docker (package)
Project 2 - Automated Retraining: Drift check (Evidently) -> retrain -> compare vs prod -> conditional promote
Project 3 - Cloud LLM App:        RAG (LangChain+VectorDB) -> Guardrails -> FastAPI -> Cloud Run/App Runner
Project 4 - Monitoring Dashboard: Compute drift (Evidently) -> store time-series (SQLite) -> visualize (Streamlit)

Portfolio integration checklist:
[ ] Components actually call each other (not just present as separate files)
[ ] At least a few automated tests exist
[ ] README documents setup, results, and honest limitations
[ ] Simulated/synthetic data is explicitly labeled as such
[ ] Cloud resources are torn down when not actively demoed (cost hygiene)

### Revision Notes

- Integration is the core value proposition of these four projects — isolated tool demos are much weaker portfolio evidence

- Always compare a retrained candidate model against current production before promoting — never auto-promote blindly

- LLM cloud deployments need guardrails and cost tracking from day one, not as an afterthought

- Monitoring dashboards need persisted, time-series metrics — a single snapshot report isn't a monitoring system

- Tests + honest documentation + clear reasoning for design choices meaningfully differentiate a portfolio project from a tutorial copy

- Tear down cloud resources after demoing — cost hygiene is itself a professional signal

### Recommended Free Resources

- MLflow Documentation: https://mlflow.org/docs/latest/index.html

- DVC Documentation: https://dvc.org/doc

- Evidently AI Documentation: https://docs.evidentlyai.com

- Google Cloud Run Quickstart: https://cloud.google.com/run/docs/quickstarts

- FastAPI + Docker Official Guide: https://fastapi.tiangolo.com/deployment/docker/

- Streamlit Documentation: https://docs.streamlit.io

### Assignment

Complete Project 1 and one other project of your choice from this chapter fully, then:

- Run the portfolio_integration_check.py script (adapted to your specific endpoints/structure) against both projects and fix any failing checks before considering them "done"

- Push both to GitHub with complete READMEs following the checklist in this chapter's cheat sheet

- For Project 1 specifically, record a short screen capture (even just for yourself, to rehearse) showing the full flow: triggering a training run, viewing it in the MLflow UI, then calling the live /predict endpoint and getting a result from that exact tracked model

- Write the 60-90 second verbal walkthrough for each project, following the same practice pattern established in Chapter 65's assignment

- In your README for the retraining or monitoring project, explicitly state one threshold or design decision you made (e.g., the drift threshold, the retraining cooldown) and justify it in 2-3 sentences — this is exactly the kind of detail interviewers probe on, and having it ready in writing makes the verbal answer far stronger

CHECKPOINT: Current Position: Part 12 → Chapter 96 Complete — 🎉 Part 12: MLOps & Deployment is now finished! Next: Part 13 → Chapter 97: ML System Design Fundamentals

Type "Continue" to proceed to Chapter 97.

