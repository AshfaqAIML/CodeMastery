---
lesson_id: MACHINE-LEARNING-EXP19-L07
title: "Capstone: Deploy a Tested ML Service"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 90
order: 7
tags: "capstone,fastapi,docker,ci,model-serving,release-readiness"
---

# Capstone: Deploy a Tested ML Service

## Why this matters

The earlier lessons introduced the pieces of a deployment: a release contract, an HTTP API, a batch scorer, feature parity checks, a container image and CI validation. The capstone joins them into one deployment package that another developer can build and test.

A completed capstone is not merely a model responding to one request. It is a coherent software artifact with a documented interface, repeatable build steps, tests and evidence. It should also state what remains outside its scope. Production monitoring, drift response, ongoing retraining, canary strategy and rollback operations remain part of the dedicated MLOps course.

## Learning objectives

- Assemble a deployable local inference application.
- Connect the model artifact to a validated API and batch interface.
- Package the service in a Docker image.
- Add smoke tests and CI validation.
- Produce a release manifest and deployment handoff.
- Distinguish a locally runnable service from a fully operated production system.

## Prerequisites

You should have completed Lessons 1–6 and understand the Chapter 18 model bundle, FastAPI, batch inference, feature parity, Docker and GitHub Actions.

## Capstone brief

Deploy the fictional service-request classifier created in the previous chapter. The service must accept one record over HTTP, return a prediction probability and model version, and support batch scoring of a CSV file. Its image must be buildable from a documented Dockerfile, and pull requests must run the relevant tests before the image build is accepted.

The capstone uses synthetic data and a teaching artifact. Do not connect it to real customer records or expose it publicly as a decision service.

![The capstone connects a fitted model artifact to API and batch interfaces, a container and CI checks.](./07-capstone-release-architecture.svg)

## Required project structure

~~~text
service-risk/
├── README.md
├── Dockerfile
├── .dockerignore
├── requirements.lock
├── requirements-test.lock
├── artifacts/
│   └── service_model.joblib
├── src/
│   └── ml_service/
│       ├── __init__.py
│       ├── api.py
│       ├── main.py
│       └── batch.py
├── tests/
│   ├── test_api.py
│   ├── test_batch.py
│   └── test_artifact.py
├── scripts/
│   ├── check_bundle.py
│   └── smoke_test.py
└── .github/
    └── workflows/
        └── inference-ci.yml
~~~

The structure separates the runtime service from its tests, release scripts and model artifact. The model bundle should be generated and reviewed through the previous ML engineering work; do not create a new, undocumented estimator directly inside the serving process.

## Implement the release workflow

Complete these steps in order:

1. **Select the model bundle.** Use a trusted artifact with a recorded model version, feature schema, threshold and evaluation report.
2. **Connect the application.** Load the artifact in the application entry point and pass the fitted pipeline to the API factory.
3. **Verify one-record inference.** Test valid, missing, unexpected and out-of-range request fields.
4. **Verify batch inference.** Score a CSV in chunks and confirm record IDs and model version appear in the output.
5. **Check parity.** Use a golden fixture to compare the API and batch output probabilities within a justified tolerance.
6. **Build the container.** Use the Dockerfile from Lesson 5 and make sure required source, dependencies and artifact are included.
7. **Run a smoke test.** Check health and a valid prediction request against the running local container.
8. **Run CI.** Open a pull request and confirm that tests, artifact preflight and image build use the same code revision.
9. **Prepare the handoff.** Record the image tag, model artifact checksum, dependencies, evaluation report and unresolved production tasks.

![The capstone sequence moves from artifact selection to tests, image build, smoke test and release evidence.](./07-capstone-validation-sequence.svg)

## Local API smoke test

The following script tests an already running local service. It is deliberately separate from the in-process TestClient tests: it verifies that an HTTP listener is available at the expected host and port.

~~~python
# scripts/smoke_test.py
import httpx

BASE_URL = "http://127.0.0.1:8000"
TIMEOUT = 5.0

def main():
    with httpx.Client(base_url=BASE_URL, timeout=TIMEOUT) as client:
        health = client.get("/healthz")
        health.raise_for_status()
        assert health.json()["status"] == "ok"

        prediction = client.post(
            "/v1/predict",
            json={
                "record_id": "CAPSTONE-001",
                "complexity": 0.5,
                "required_documents": 0.2,
                "previous_contacts": 1.0,
            },
        )
        prediction.raise_for_status()
        result = prediction.json()

        assert result["record_id"] == "CAPSTONE-001"
        assert 0.0 <= result["probability"] <= 1.0
        assert result["predicted_class"] in (0, 1)
        assert result["model_version"]

        print("HTTP smoke test: PASS")
        print({
            "model_version": result["model_version"],
            "probability": round(result["probability"], 4),
            "predicted_class": result["predicted_class"],
        })

if __name__ == "__main__":
    main()
~~~

Start the service using the documented container command, then run:

~~~bash
python scripts/smoke_test.py
~~~

The example assumes that the request schema and the model artifact use the same feature definitions. If the model expects a different scale or feature list, change the contract to match the real bundle rather than modifying values until the request happens to pass.

## Build and run the container

From the repository root:

~~~bash
docker build -t service-risk:0.1.0 .
docker run --rm --name service-risk -p 8000:8000 service-risk:0.1.0
~~~

In a second terminal, run the smoke test. If it passes, record the image tag and the exact model artifact version. The tag is a human-readable label; in a registry-backed system, record the immutable image digest as well.

## Release manifest

A compact release record should contain:

| Field | Example value |
|---|---|
| Source revision | Git commit SHA |
| Image tag | service-risk:0.1.0 |
| Image digest | Registry digest, when published |
| Model version | Version from the model bundle |
| Artifact checksum | SHA-256 digest |
| Feature contract | Versioned schema path |
| Runtime | Python version and dependency lock |
| Automated checks | Test, artifact preflight, image build |
| Smoke test | Timestamp and result |
| Evaluation evidence | Report path and dataset snapshot |
| Intended use | Precisely stated supported task |
| Known limits | Population and data limits |
| Approval | Named release owner or approval record |

Do not invent an image digest or approval record before the relevant release stage has occurred.

## What is still required for production?

A local API and a passing container build are necessary deployment evidence, but they do not provide every capability of a production ML system. Before real use, an organisation must decide and implement:
- Authentication, authorization, network restrictions and TLS.
- Secret management and artifact provenance.
- Resource sizing, concurrency limits, timeouts and capacity testing.
- Logging and privacy controls.
- Service-level objectives and incident ownership.
- Monitoring of inputs, outputs, errors, latency and model quality.
- Drift investigation, retraining, approval and rollback processes.
- Human review and appeal paths where the decision context requires them.

These tasks are addressed in the MLOps course. This capstone should hand over the exact package and evidence needed to begin that work, not claim it has already been done.


## Assessment rubric

| Area | Evidence |
|---|---|
| Prediction contract | Input/output schema, threshold meaning and intended use |
| API | Valid response and correct rejection behaviour |
| Batch job | Chunking, identifiers, failure handling and output integrity |
| Feature parity | Shared fitted preprocessing and golden fixture comparison |
| Container | Pinned dependencies, non-root user and health check |
| CI | Automated tests and build from the same source revision |
| Security | No secrets in source or image; trusted model artifact |
| Release record | Artifact, image and source versions with evidence |
| Handoff | Explicit limits and outstanding production tasks |

A capstone is not complete if the image builds but the API contract is undocumented, the batch output cannot be traced to input rows or the model artifact cannot be identified.

## Common mistakes

- Treating the capstone as a Docker-only exercise.
- Using a different feature transformation in API and batch code.
- Omitting a model version from the prediction response.
- Running production secrets in a pull-request workflow.
- Claiming that a successful local smoke test proves production capacity.
- Calling the service production-ready without monitoring, ownership and incident response.
- Hiding unverified items in the release manifest.

## Practical exercise

Implement the complete project using the model bundle from Chapter 18. Add the API, batch job, Dockerfile, CI workflow and smoke test. Run the tests locally, build the image and compare one golden record through the API and batch interfaces. Complete a release manifest and write a one-page handoff note to the MLOps team.

## Knowledge check

1. What evidence should accompany a deployed model artifact?
2. Why are in-process API tests and HTTP smoke tests both useful?
3. What does the batch job need to preserve for traceability?
4. Why should CI build the same source revision that was tested?
5. Which production capabilities remain outside this capstone?

## Summary

The capstone assembles a local ML inference service with an API, batch scoring, feature parity checks, container packaging and CI validation. The result is a release-ready development package with an explicit evidence trail and a clear handoff. It is not yet a fully operated production ML system.

## Further reading

- FastAPI documentation — application deployment.
- Docker documentation — image build, run and security guidance.
- GitHub Actions documentation — CI workflows and deployment environments.
- The CodeMastery MLOps course — production monitoring, retraining, release governance and rollback.
