---
lesson_id: MACHINE-LEARNING-EXP19-L06
title: "Automating Deployment Validation with CI"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 6
tags: "ci,github-actions,release-gates,container-build,artifact-validation"
---

# Automating Deployment Validation with CI

## Why this matters

A developer may verify a model API on one laptop and forget a dependency, a test file or a model artifact when preparing a change for review. Continuous integration (CI) runs a repeatable set of checks when code is pushed or a pull request is opened. It helps detect problems before a change is approved for release.

For an ML inference project, CI should test more than whether the Python code imports. It should validate the API contract, exercise the model bundle where appropriate, check batch inference behaviour and build the container image. The result is deployment evidence tied to a specific code revision.

This lesson implements a CI workflow that tests and builds an image. It does not configure a cloud release pipeline, promote models automatically or re-teach the MLOps course's broader continuous-training and monitoring topics.

## Learning objectives

- Explain the role of CI in an ML deployment project.
- Define repeatable checks for API, batch and artifact behaviour.
- Create a GitHub Actions workflow that runs tests on pull requests.
- Build a Docker image as a release-readiness check.
- Keep secrets out of untrusted pull-request workflows.
- Separate CI validation from protected deployment approval.

## Prerequisites

You should understand Git branches and pull requests, pytest, the FastAPI app, the Dockerfile and the model bundle used in the previous lessons.

## The CI workflow

A simple deployment-validation workflow should:

1. Check out the exact source revision.
2. Set up the intended Python runtime.
3. Install the declared dependencies.
4. Run unit, API and batch tests.
5. Validate the model bundle and its feature schema.
6. Build the container image.
7. Store a concise result that can be reviewed alongside the code change.

![A pull request triggers repeatable tests and a container build before a release can be considered.](./06-ci-validation-flow.svg)

The workflow should be deterministic enough that another developer can understand why it passed or failed. It should not depend on a hidden local file or a developer's personal environment.

## Create a test dependency file

Keep test-only dependencies separate from the application dependencies if you prefer a smaller runtime image. An example test requirements file is:

~~~text
pytest==9.0.2
httpx==0.28.1
~~~

The workflow can install both dependency files. In a real project, create a tested lock for the complete environment rather than treating a short list of pins as a full dependency-resolution record.

## Create the GitHub Actions workflow

Save the following as .github/workflows/inference-ci.yml:

~~~yaml
name: Inference service CI

on:
  pull_request:
    paths:
      - "src/**"
      - "tests/**"
      - "artifacts/**"
      - "Dockerfile"
      - "requirements.lock"
      - "requirements-test.lock"
      - ".github/workflows/inference-ci.yml"
  push:
    branches: ["main"]
    paths:
      - "src/**"
      - "tests/**"
      - "artifacts/**"
      - "Dockerfile"
      - "requirements.lock"
      - "requirements-test.lock"
      - ".github/workflows/inference-ci.yml"

permissions:
  contents: read

jobs:
  test-and-build:
    runs-on: ubuntu-latest
    steps:
      - name: Check out source
        uses: actions/checkout@v7.0.1
        with:
          persist-credentials: false

      - name: Set up Python
        uses: actions/setup-python@v7.1.0
        with:
          python-version: "3.13"
          cache: "pip"
          cache-dependency-path: |
            requirements.lock
            requirements-test.lock

      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          python -m pip install -r requirements.lock
          python -m pip install -r requirements-test.lock

      - name: Run tests
        run: python -m pytest -q

      - name: Build inference image
        run: docker build --tag "service-risk:${{ github.sha }}" .

      - name: Record image reference
        run: echo "Validated image tag - service-risk:${GITHUB_SHA}" >> "$GITHUB_STEP_SUMMARY"
~~~

This example pins the GitHub-maintained actions to the official releases checked when the chapter was authored: checkout v7.0.1 and setup-python v7.1.0. For stricter supply-chain controls, pin verified full commit SHAs and update them through a reviewed process. The Node 24-based action releases require a sufficiently recent runner; GitHub-hosted ubuntu-latest runners satisfy the modern runner requirement. The Python and package versions must also be tested with the chosen runner image and target architecture.

## What the workflow does not do

The example builds an image but does not push it to a public or private registry and does not deploy it to a running environment. This separation is deliberate.

A pull-request workflow should not receive production deployment credentials. Pull requests can include changes from contributors who should not have access to protected environments. A deployment step should run only through an explicitly protected environment, trusted source revision, approved release event and least-privilege identity.

![CI proves a candidate can be tested and built; a protected release process controls publication and deployment.](./06-ci-versus-release-boundary.svg)

## Validate an artifact manifest without deserialising the model

A pull-request workflow may execute code and process files supplied by an untrusted contributor. Do not call joblib.load or pickle.load on a model artifact from an untrusted pull request: deserialising a malicious pickle-based artifact can execute code.

For CI, validate a plain JSON manifest and compute the artifact checksum as bytes. This verifies that the file exists and matches the declared digest without running deserialization code. The trusted release workflow can load the artifact only after provenance checks and protected approval.

An example manifest is:

~~~json
{
  "artifact_path": "artifacts/service_model.joblib",
  "artifact_sha256": "REPLACE_WITH_THE_REAL_64_CHARACTER_SHA256",
  "model_version": "0.1.0",
  "feature_columns": [
    "complexity",
    "required_documents",
    "previous_contacts"
  ],
  "threshold": 0.5
}
~~~

Save this script as scripts/check_bundle_manifest.py:

~~~python
import hashlib
import json
import sys
from pathlib import Path

manifest_path = Path(
    sys.argv[1] if len(sys.argv) > 1 else "artifacts/model-manifest.json"
)
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

required = {
    "artifact_path",
    "artifact_sha256",
    "model_version",
    "feature_columns",
    "threshold",
}
missing = required - set(manifest)
if missing:
    raise ValueError(f"Manifest is missing fields: {sorted(missing)}")

root = Path.cwd().resolve()
artifact = (root / manifest["artifact_path"]).resolve()
if root not in artifact.parents:
    raise ValueError("Artifact path must remain inside the repository.")
if not artifact.is_file():
    raise FileNotFoundError(artifact)

expected = str(manifest["artifact_sha256"])
if len(expected) != 64:
    raise ValueError("SHA-256 must contain 64 hexadecimal characters.")
int(expected, 16)

digest = hashlib.sha256()
with artifact.open("rb") as handle:
    for block in iter(lambda: handle.read(1024 * 1024), b""):
        digest.update(block)

if digest.hexdigest().lower() != expected.lower():
    raise ValueError("Artifact checksum does not match the manifest.")

features = manifest["feature_columns"]
if not isinstance(features, list) or not features:
    raise ValueError("feature_columns must be a non-empty list.")
if len(features) != len(set(features)):
    raise ValueError("feature_columns must be unique.")

threshold = float(manifest["threshold"])
if not 0.0 < threshold < 1.0:
    raise ValueError("Decision threshold must be between zero and one.")

print("Artifact manifest and checksum: PASS")
print("Version:", manifest["model_version"])
print("Feature count:", len(features))
~~~

Add a workflow step before the image build:

~~~yaml
      - name: Validate model artifact manifest
        run: python scripts/check_bundle_manifest.py artifacts/model-manifest.json
~~~

This script checks metadata and file integrity; it does not establish model quality or trust. The release pipeline must verify the artifact's origin and approval before deserialising it. A checksum protects against mismatches, not against a malicious artifact supplied together with its own matching manifest.

## Protect the release boundary

A later release workflow may publish an image to a registry and deploy it to an environment. Use a protected environment with required reviewers, scoped permissions and secrets supplied only to the trusted deployment job. Do not expose credentials to ordinary pull-request jobs.

The release record should identify:
- Source revision.
- Container image tag or digest.
- Model artifact version and checksum.
- Runtime and dependency lock.
- Evaluation and smoke-test evidence.
- Approval reference and deployment target.

The CI workflow is a gate, not a substitute for an accountable release decision.

## Common mistakes

- Giving pull-request jobs access to production secrets.
- Running only linting while never testing prediction behaviour.
- Building an image from a different source revision than the tests.
- Deserialising untrusted model artifacts inside CI.
- Automatically deploying every branch after a successful build.
- Treating a green CI badge as proof of model quality or fairness.
- Failing to record which code and artifact passed validation.

## Practical exercise

Extend the workflow to run the batch-inference tests and the API TestClient suite. Add the artifact preflight step, then deliberately remove one required bundle key and verify that CI fails. Explain why the test workflow should not contain a production token or a public registry push command.

## Knowledge check

1. What is the difference between CI validation and deployment?
2. Why should pull-request jobs have read-only repository permissions by default?
3. Which checks are specific to a model inference project?
4. Why must the image be built from the same revision that was tested?
5. Why is a successful image build not proof of model quality?

## Summary

CI makes inference validation repeatable. A useful workflow checks application tests, artifact structure and container build from the same source revision. It deliberately keeps untrusted pull-request jobs away from production credentials and separates a green build from a protected, accountable deployment decision.

## Further reading

- GitHub Actions documentation — workflow syntax and secure use.
- Docker documentation — image build and tagging.
- OWASP CI/CD Security Cheat Sheet.
