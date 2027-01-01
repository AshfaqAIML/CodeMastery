---
lesson_id: MACHINE-LEARNING-EXP19-L02
title: "Building an HTTP Inference API with FastAPI"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 70
order: 2
tags: "fastapi,rest-api,inference-endpoint,pydantic,http"
---

# Building an HTTP Inference API with FastAPI

## Why this matters

A fitted model inside a Python process is useful to a developer, but another application may need to submit records over a network. An HTTP inference API provides a defined request and response format so a web application, internal service or client script can call the model without importing its training code.

FastAPI is a Python framework for building APIs with typed request validation and generated OpenAPI documentation. In this lesson, you will expose a fitted classifier through one prediction endpoint, validate requests and test the endpoint locally.

This is an implementation exercise. The MLOps course separately compares serving architectures and deployment patterns; here we build one small API so the model-development project has a concrete callable interface.

## Learning objectives

- Explain the parts of a minimal inference API.
- Define request and response schemas with Pydantic.
- Validate values before passing them to a model.
- Inject a model into an application factory.
- Return a documented prediction response.
- Test endpoint success and input rejection with FastAPI TestClient.

## Prerequisites

You should understand Python functions, HTTP requests, scikit-learn predict_proba and model input schemas. Basic JSON knowledge is also required.

## Request path

The client sends a JSON record. The API validates the structure and values, passes an ordered feature array to the model, applies the configured decision threshold and returns a versioned response.

The API should not train a model when a prediction request arrives. Training and inference have different responsibilities and resource needs. The service should load a trusted, already-fitted artifact during application startup or through a controlled factory.

![An HTTP prediction request passes through validation, model scoring and a versioned response.](./02-http-inference-flow.svg)

## Define request and response models

Pydantic models describe which fields are accepted, their types and validation constraints. A clear schema helps prevent malformed records from reaching the estimator.

Save this as app.py:

~~~python
from typing import Any

import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field

class PredictionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    record_id: str = Field(min_length=1, max_length=80)
    complexity: float = Field(ge=-5.0, le=5.0)
    required_documents: float = Field(ge=-5.0, le=5.0)
    previous_contacts: float = Field(ge=-5.0, le=5.0)

class PredictionResponse(BaseModel):
    record_id: str
    probability: float = Field(ge=0.0, le=1.0)
    predicted_class: int = Field(ge=0, le=1)
    model_version: str

def create_app(
    model: Any,
    model_version: str,
    threshold: float = 0.5,
) -> FastAPI:
    if not 0.0 < threshold < 1.0:
        raise ValueError("threshold must be between 0 and 1.")

    app = FastAPI(
        title="Service Risk Inference API",
        version=model_version,
        description="A teaching API for a fitted binary classifier.",
    )

    @app.get("/healthz")
    def health():
        return {"status": "ok", "model_version": model_version}

    @app.post(
        "/v1/predict",
        response_model=PredictionResponse,
    )
    def predict(request: PredictionRequest):
        values = np.asarray([[
            request.complexity,
            request.required_documents,
            request.previous_contacts,
        ]], dtype=float)

        if not np.isfinite(values).all():
            raise ValueError("All model inputs must be finite.")

        probability = float(model.predict_proba(values)[0, 1])
        predicted_class = int(probability >= threshold)

        return PredictionResponse(
            record_id=request.record_id,
            probability=probability,
            predicted_class=predicted_class,
            model_version=model_version,
        )

    return app
~~~

The range limits in this teaching schema reflect the synthetic feature scaling used later. A real service must use the actual training feature units and approved ranges; do not copy these limits to an unrelated dataset.

## Attach a fitted model

The application factory accepts a fitted model as an argument. This keeps model loading separate from endpoint logic and makes the API easier to test.

A production entry point can load a trusted model bundle and pass its estimator, version and threshold to create_app. For a simple local test, use a small fitted model.

~~~python
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=600,
    n_features=3,
    n_informative=3,
    n_redundant=0,
    random_state=41,
)
model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000, random_state=41),
)
model.fit(X, y)

from app import create_app
app = create_app(model, model_version="0.1.0", threshold=0.5)
~~~

In a real package, keep model loading in a small application entry point rather than in the reusable endpoint module. Never accept an arbitrary model path from an unauthenticated request.

## Test the endpoint without starting a network server

FastAPI's TestClient exercises the ASGI application in-process. It is useful for checking request validation and response structure without launching Uvicorn or opening a public port.

Install:

~~~bash
python -m pip install fastapi uvicorn pydantic numpy scikit-learn httpx
~~~

Save this as test_api.py:

~~~python
import numpy as np
from fastapi.testclient import TestClient

from app import create_app

class DemoPredictor:
    def predict_proba(self, values):
        score = 1.0 / (1.0 + np.exp(-values[:, 0]))
        return np.column_stack([1.0 - score, score])

client = TestClient(
    create_app(DemoPredictor(), model_version="test-1", threshold=0.5)
)

def test_prediction_response_contract():
    response = client.post("/v1/predict", json={
        "record_id": "REQ-100",
        "complexity": 1.2,
        "required_documents": 0.5,
        "previous_contacts": 1.0,
    })
    assert response.status_code == 200
    body = response.json()
    assert body["record_id"] == "REQ-100"
    assert 0.0 <= body["probability"] <= 1.0
    assert body["predicted_class"] in (0, 1)
    assert body["model_version"] == "test-1"

def test_invalid_input_is_rejected():
    response = client.post("/v1/predict", json={
        "record_id": "REQ-101",
        "complexity": 1.2,
        "required_documents": 0.5,
        "previous_contacts": 1.0,
        "unexpected_field": True,
    })
    assert response.status_code == 422
~~~

Run:

~~~bash
python -m pytest -q
~~~

The second test verifies that an undeclared field is rejected. Pydantic also rejects a missing required field or a value outside the declared range. Test the exact validation behaviour expected by the client applications that will call the API.

## Run locally with Uvicorn

For a small local demonstration, make sure your entry point exports the app object after loading a trusted model bundle. Start the service with:

~~~bash
uvicorn app:app --host 127.0.0.1 --port 8000
~~~

Open the generated API documentation at /docs, or call the health endpoint:

~~~bash
curl http://127.0.0.1:8000/healthz
~~~

When the service is inside a container, it typically needs to bind to 0.0.0.0 inside that container. The host's port mapping controls how a local client reaches it. Do not expose a development service publicly without adding appropriate authentication, network controls, TLS termination and request limits.

## API design and failure behaviour

A small API should define:
- Required fields and input constraints.
- Maximum request size and batch size.
- Response schema and model version.
- Timeout and error behaviour.
- Authentication and authorization expectations.
- Logging policy that avoids writing sensitive request data unnecessarily.

Do not return stack traces, internal file paths or raw model exceptions to untrusted callers. Translate expected validation failures into clear client responses and log unexpected server failures through a controlled mechanism.

![The API boundary rejects invalid input before it reaches the model and returns a stable response schema.](./02-api-contract-boundary.svg)

## Common mistakes

- Loading or training the model inside every request.
- Accepting arbitrary fields and silently ignoring typos.
- Returning an unexplained score without a model version or output meaning.
- Using feature limits that do not match the training schema.
- Exposing a local development server without security controls.
- Testing the model directly but never testing the HTTP request/response contract.

## Practical exercise

Extend the API with a /v1/model-info endpoint that returns model version, expected input names and the output definition. Add tests for a missing field, an out-of-range feature and a valid request. Do not return the local model file path or any secrets.

## Knowledge check

1. What does Pydantic validate before a prediction request reaches the model?
2. Why is the application factory useful?
3. Why should the model be loaded once rather than once per request?
4. What does HTTP 422 indicate in this example?
5. Why is a local TestClient test not the same as a full deployment test?

## Summary

A FastAPI inference service exposes a fitted model through a defined HTTP contract. Pydantic validates incoming JSON, the application factory keeps dependencies explicit and TestClient verifies the endpoint without starting a network server. Real deployments still require secure artifact loading, authentication, network protection, runtime packaging and an operational release process.

## Further reading

- FastAPI documentation — request bodies, response models and testing.
- Pydantic documentation — field constraints and model validation.
- Starlette documentation — ASGI TestClient behaviour.
