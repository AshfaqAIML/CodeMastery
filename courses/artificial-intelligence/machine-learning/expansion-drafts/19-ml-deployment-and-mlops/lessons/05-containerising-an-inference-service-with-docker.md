---
lesson_id: MACHINE-LEARNING-EXP19-L05
title: "Containerising an Inference Service with Docker"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 5
tags: "docker,containers,inference-service,non-root,dependency-pinning"
---

# Containerising an Inference Service with Docker

## Why this matters

A local API can work because a developer's machine already has the right Python packages, paths and files. Another machine may have a different operating system, a different library version or no model artifact at all.

A **container image** packages the application code and runtime dependencies into a repeatable unit. It does not remove every environment difference, and it does not automatically make an application secure. The image must still be built carefully, run with limited privileges and receive its configuration and model artifact from trusted sources.

This lesson builds a local Docker image for the FastAPI inference service. It focuses on the deployment package rather than re-teaching general ML deployment strategy.

## Learning objectives

- Explain what a container image packages.
- Create a reproducible dependency file for an inference service.
- Write a Dockerfile for a small Python ML API.
- Run the process as a non-root user.
- Add a health check and configure the container's listening address.
- Avoid baking secrets or untrusted artifacts into an image.

## Prerequisites

You should understand the FastAPI service from Lesson 2, Python dependencies, model bundles, environment variables and basic command-line use. Docker Desktop or Docker Engine is needed to execute the local container commands.

## What belongs in the image?

A useful inference image includes:
- Application source code.
- A pinned runtime dependency set.
- The model artifact, when the release process intentionally packages it with the image.
- A clear startup command.
- A process user with only the permissions it needs.
- A health endpoint that reports application readiness.

The exact artifact distribution strategy depends on the organisation. This lesson copies a teaching model artifact into the image for a simple self-contained demonstration. Larger systems may store artifacts separately and retrieve them through an authenticated, integrity-checked mechanism during deployment.

![A container image contains code, dependencies and the selected model artifact, while runtime secrets remain outside it.](./05-container-image-boundary.svg)

## Create an application package

Use a project structure such as:

~~~text
service-risk/
├── Dockerfile
├── .dockerignore
├── requirements.lock
├── artifacts/
│   └── service_model.joblib
└── src/
    └── ml_service/
        ├── __init__.py
        ├── api.py
        └── main.py
~~~

The reusable create_app function from Lesson 2 belongs in api.py. The main.py entry point loads the trusted model bundle and constructs the application.

~~~python
# src/ml_service/main.py
import os
from pathlib import Path

import joblib

from ml_service.api import create_app

model_path = Path(
    os.environ.get("MODEL_PATH", "/app/artifacts/service_model.joblib")
)
if not model_path.is_file():
    raise RuntimeError(f"Model artifact not found: {model_path}")

bundle = joblib.load(model_path)

app = create_app(
    model=bundle["model"],
    model_version=bundle["model_version"],
    threshold=float(bundle["threshold"]),
)
~~~

This file expects the artifact to use the bundle keys described in Chapter 18. Never load a model artifact supplied by an untrusted user or arbitrary URL. Loading pickle-based model files can execute code.

## Pin application dependencies

For a controlled teaching example, the dependency file can contain explicit versions:

~~~text
fastapi==0.128.2
uvicorn[standard]==0.48.0
pydantic==2.13.5
numpy==2.3.5
scikit-learn==1.8.0
joblib==1.5.3
~~~

These are example pins for the chapter's verified Python environment, not a universal recommendation for every project. A production lock should be generated and tested for the actual Python version, operating system, architecture and dependency constraints. Do not copy package versions into unrelated projects without compatibility checks.

## Write the Dockerfile

~~~dockerfile
FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PYTHONPATH=/app/src
ENV MODEL_PATH=/app/artifacts/service_model.joblib

WORKDIR /app

RUN groupadd --system app && useradd --system --gid app app

COPY requirements.lock ./requirements.lock
RUN pip install --no-cache-dir --requirement requirements.lock

COPY --chown=app:app src/ ./src/
COPY --chown=app:app artifacts/service_model.joblib ./artifacts/service_model.joblib

USER app

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD python -c "from urllib.request import urlopen; urlopen('http://127.0.0.1:8000/healthz', timeout=2)"

CMD ["uvicorn", "ml_service.main:app", "--host", "0.0.0.0", "--port", "8000"]
~~~

The application runs as a non-root user. The process binds to all interfaces inside the container so Docker's port mapping can expose it to the host. The container itself should not be given more network exposure or filesystem privileges than necessary.

## Exclude unnecessary files

A .dockerignore file keeps local data, notebooks, virtual environments and secrets out of the build context.

~~~text
.git
.venv
__pycache__
.pytest_cache
.ipynb_checkpoints
notebooks/
data/raw/
reports/private/
.env
.env.*
*.pem
*.key
~~~

Review this list carefully. Do not exclude required model artifacts or source modules by mistake. Never add API tokens, passwords or private keys to a Dockerfile, image layer or copied environment file.

![A Docker build copies a curated context, installs pinned dependencies and runs the inference process with limited privileges.](./05-docker-build-and-run.svg)

## Build and run locally

From the project root:

~~~bash
docker build -t service-risk:0.1.0 .
docker run --rm -p 8000:8000 service-risk:0.1.0
~~~

Check the health endpoint from another terminal:

~~~bash
curl http://127.0.0.1:8000/healthz
~~~

Then call the prediction endpoint with a valid request:

~~~bash
curl -X POST http://127.0.0.1:8000/v1/predict \
  -H "Content-Type: application/json" \
  -d '{"record_id":"REQ-200","complexity":0.5,"required_documents":0.2,"previous_contacts":1.0}'
~~~

The values must match the actual model's documented feature scale. A 200 response confirms the endpoint handled that request; it does not establish that the model is accurate, fair, secure or ready for a real use case.

## Runtime configuration and secrets

Environment variables are suitable for non-secret runtime configuration such as a model version or a feature flag. Secrets should be supplied by a trusted runtime secret mechanism, not written into an image or source-controlled file. Restrict who can read runtime logs and avoid logging full request records when they may contain sensitive data.

For local development, use a protected environment file that is excluded from version control. For shared environments, use the platform's secret-management feature and least-privilege identity. Rotate credentials through the approved process when exposure is suspected.

## Common mistakes

- Building an image that accidentally copies raw datasets, virtual environments or secrets.
- Running the service as root without a justified requirement.
- Using floating dependency versions for a release artifact.
- Assuming a healthy process means the model is accurate.
- Binding only to localhost inside a container.
- Loading untrusted model files or accepting arbitrary model paths.
- Treating Docker as a replacement for monitoring, access control or release governance.

## Practical exercise

Build an image for the service from Lesson 2. Inspect the image configuration and confirm the process runs as a non-root user. Stop the model artifact from being copied and observe the startup failure. Restore the artifact and verify both health and prediction endpoints. Record the image tag and dependency pins.

## Knowledge check

1. What does a container image make more repeatable?
2. Why should the inference process run as a non-root user?
3. Why are secrets excluded from the image?
4. Why must the service bind to 0.0.0.0 inside the container?
5. What does a successful health check not prove?

## Summary

A Docker image packages an inference application with its selected runtime dependencies and artifact. A responsible container uses pinned dependencies, a curated build context, a non-root user, an explicit startup command and an honest health check. Containers improve packaging consistency; they do not replace security controls or ML system operations.

## Further reading

- Docker documentation — Dockerfile reference and build context.
- FastAPI documentation — deployment and server workers.
- OWASP Docker Security Cheat Sheet.
