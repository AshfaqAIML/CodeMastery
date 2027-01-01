---
lesson_id: MACHINE-LEARNING-EXP19-L01
title: "Deployment Contracts and Release Readiness"
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 1
tags: "deployment-contract,release-readiness,model-artifact,inference,ml-systems"
---

# Deployment Contracts and Release Readiness

## Why this matters

A model can run successfully on a developer's laptop and still be unsuitable for another environment. The new process may use a different feature order, lack a fitted preprocessing step, interpret a probability as a final decision or load an artifact with incompatible dependencies.

Deployment starts by defining a contract between the model-development project and the software that will run it. The contract describes the artifact, the runtime, input and output behaviour, limits and checks required before release. It prevents a saved model file from being treated as a complete application.

This lesson is a deployment preflight. It does not repeat the MLOps course's general comparison of serving patterns, monitoring strategy or rollback design. Its focus is the exact information a software deployment needs from a model project.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a model artifact alone is not a deployment.
- Define an inference contract for a deployed model.
- Identify runtime, feature, output and resource requirements.
- Distinguish a model probability from a decision policy.
- Create a release-readiness manifest.
- Decide when an artifact must be rejected before deployment.

## Prerequisites

You should understand scikit-learn pipelines, saved model bundles, feature schemas and inference functions. Chapter 18's reusable inference component is a useful companion.

## The deployment unit is larger than a model file

A deployed ML component usually needs several pieces that must agree:

- **Model artifact:** the fitted estimator and its learned preprocessing steps.
- **Input contract:** feature names, order, types, units, allowed ranges and missing-value policy.
- **Output contract:** probability, score, class, identifier and version fields, with clear meanings.
- **Decision policy:** a threshold or downstream rule, when the system makes a decision rather than returning a score.
- **Runtime:** Python version, library dependencies, operating-system assumptions and resource requirements.
- **Configuration:** artifact location, allowed environment variables and non-secret runtime settings.
- **Evidence:** evaluation results, artifact integrity, smoke tests and approval status.

A serialized model file without the feature schema and dependency information is difficult to use safely. A prediction endpoint without an agreed output contract is difficult for a client application to consume correctly.

![A deployment package combines the model artifact with schema, runtime, policy and verification evidence.](./01-deployment-unit.svg)

## Write the inference contract

For a fictional service-request classifier, a request might contain a record identifier and three numerical features. The response might contain a probability, a decision and the model version.

| Contract area | Example |
|---|---|
| Model version | 0.3.0 |
| Input record | One service request |
| Required features | complexity, required_documents, previous_contacts |
| Feature units | Documented numeric scales from the training data |
| Output score | Probability of extended handling |
| Decision rule | Score at or above the configured threshold |
| Error behaviour | Reject missing, non-finite or out-of-range input |
| Runtime | Pinned Python and package versions |
| Artifact | Trusted, versioned model bundle |
| Health behaviour | Report process readiness separately from prediction |
| Evidence | Model evaluation report and inference smoke-test result |

The deployment contract should answer the question: “Can another process call this component without needing to know hidden details of the training notebook?”

## Separate score from decision

A model probability and a business decision are different outputs. A probability of 0.62 does not inherently mean “reject”, “approve” or “escalate”. The decision depends on the application, the cost of errors, constraints and the policy set by the responsible team.

Keep the threshold explicit and versioned. Do not bury it in a client application or silently change it when the model is replaced. A threshold may need separate approval from the model artifact because a policy change can alter decisions even when the model itself does not change.

![The model returns a score; a separately documented policy converts that score into a downstream action.](./01-score-versus-decision.svg)

## Build a release-readiness manifest

The following example uses a Python dataclass to validate required release evidence before a model can enter a deployment workflow. It does not prove that the evidence is correct; it checks that the release packet is complete enough for review.

~~~python
from dataclasses import dataclass
from pathlib import Path

@dataclass(frozen=True)
class ReleaseManifest:
    model_version: str
    artifact_path: str
    artifact_sha256: str
    feature_schema_path: str
    runtime_lock_path: str
    evaluation_report_path: str
    inference_smoke_test: bool
    approval_reference: str

    def validate(self) -> None:
        required = {
            "model_version": self.model_version,
            "artifact_path": self.artifact_path,
            "artifact_sha256": self.artifact_sha256,
            "feature_schema_path": self.feature_schema_path,
            "runtime_lock_path": self.runtime_lock_path,
            "evaluation_report_path": self.evaluation_report_path,
            "approval_reference": self.approval_reference,
        }
        empty = [key for key, value in required.items() if not value.strip()]
        if empty:
            raise ValueError(f"Missing release fields: {empty}")

        for label, raw_path in {
            "artifact": self.artifact_path,
            "schema": self.feature_schema_path,
            "runtime lock": self.runtime_lock_path,
            "evaluation report": self.evaluation_report_path,
        }.items():
            if not Path(raw_path).is_file():
                raise FileNotFoundError(f"{label} file not found: {raw_path}")

        if len(self.artifact_sha256) != 64:
            raise ValueError("SHA-256 must contain 64 hexadecimal characters.")
        try:
            int(self.artifact_sha256, 16)
        except ValueError as exc:
            raise ValueError("SHA-256 must be hexadecimal.") from exc

        if not self.inference_smoke_test:
            raise ValueError("Inference smoke test has not passed.")

print("Manifest contract definition loaded.")
~~~

A deployment pipeline should fill this object from real generated files and test records. Do not enter a made-up hash or approval reference to make validation pass.

## Verify artifact integrity

A checksum can detect accidental modification or transfer corruption. It does not prove the artifact is safe, trustworthy or produced by an approved pipeline. Trust still depends on who created it, where it came from and how the release process verifies provenance.

~~~python
import hashlib
from pathlib import Path

def sha256_file(path: str) -> str:
    digest = hashlib.sha256()
    with Path(path).open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()

# Example:
# print(sha256_file("artifacts/service_model.joblib"))
~~~

Only load serialized model files from trusted sources. Pickle-based formats such as joblib can execute code during loading if the file is malicious. A checksum supplied by the same untrusted source is not a complete security control.

## Resource and latency requirements

The contract should also specify the runtime constraints that matter to the caller: expected request size, concurrency assumptions, memory budget, CPU/GPU requirement and latency target. Avoid promising a latency value before measuring the real request path, including input validation, preprocessing, model execution and response serialization.

A useful deployment review distinguishes:
- **Correctness:** Does the component return a valid result?
- **Compatibility:** Does it load in the intended runtime?
- **Capacity:** Can it handle the expected request rate and data size?
- **Security:** Are inputs, artifacts and configuration handled safely?
- **Decision validity:** Is the output being used only for its documented purpose?

## Common mistakes

- Shipping a model file without its fitted preprocessing and schema.
- Treating a probability threshold as an intrinsic part of the trained estimator.
- Relying on a developer's undocumented local environment.
- Using a checksum as proof that an artifact is trustworthy.
- Claiming latency or capacity without measuring the full inference path.
- Approving a model because it loads, without checking intended use and evidence.

## Practical exercise

Create a deployment manifest for a model you built in Chapter 18. Record artifact version, SHA-256, feature schema, runtime lock, evaluation report and smoke-test status. Deliberately remove the evaluation report path and confirm that the manifest is rejected. Write a short note explaining which fields are evidence and which are only declarations.

## Knowledge check

1. Why is a model artifact alone not a complete deployment unit?
2. What is the difference between a model score and a decision policy?
3. What does an artifact checksum establish, and what does it not establish?
4. Which runtime details should accompany a model bundle?
5. Why should release evidence be checked before the artifact is loaded by a serving process?

## Summary

Deployment readiness requires a complete inference contract and verifiable release packet. The artifact, feature schema, output policy, runtime, configuration and evidence must agree. A manifest makes missing pieces visible, but a human or governed release process must still verify the evidence and approve the intended use.

## Further reading

- scikit-learn documentation — model persistence and supported runtime versions.
- Python documentation — hashing and file handling.
- Chip Huyen, Designing Machine Learning Systems — ML system requirements and deployment considerations.
