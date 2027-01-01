---
chapter_id: MACHINE-LEARNING-EXP19
course_id: MACHINE-LEARNING
title: "ML Deployment and MLOps"
status: review
difficulty: advanced
estimated_minutes: 495
order: 19
tags: "ml-deployment,fastapi,batch-inference,docker,ci,model-serving,mlops"
---

# Chapter 19 — ML Deployment and MLOps

## Chapter purpose

A model is not available to another application merely because it can be loaded in a notebook. Deployment requires an explicit input and output contract, an inference interface, a repeatable runtime, tests, a packaged artifact and a release record.

This chapter takes the reusable model bundle from Chapter 18 and turns it into a locally deployable ML inference package. Learners build an HTTP API with FastAPI, implement a batch inference job, test training–serving parity, package the API as a Docker image, create CI validation and complete a deployment capstone.

This is an applied implementation chapter, not a second general MLOps course. It focuses on wiring and verifying the application boundary that consumes a trained model artifact. The dedicated MLOps course remains the place for deeper production architecture, data and model lineage, experiment tracking, orchestrated training, monitoring and drift, retraining, canary and shadow releases, rollback, cost management and ongoing operations.

## Learning outcomes

By the end of this chapter, learners should be able to:

- Define a deployment contract for a fitted model, including schema, output policy, runtime and release evidence.
- Expose a fitted estimator through a validated HTTP API.
- Implement chunked batch inference with traceable output and safe file promotion.
- Reuse the same fitted preprocessing and feature definitions across training, API and batch paths.
- Package a Python inference application in a Docker image with pinned dependencies and reduced privileges.
- Automate tests, artifact preflight and container builds in CI.
- Produce a deployment package and handoff record without claiming that local validation equals full production operation.

## Chapter map

| Lesson | Focus | Practical output |
|---|---|---|
| 1. Deployment Contracts and Release Readiness | Artifact, schema, policy, runtime and evidence | Deployment release manifest |
| 2. Building an HTTP Inference API with FastAPI | Pydantic request/response validation and prediction endpoint | Tested HTTP API |
| 3. Building a Reliable Batch Inference Job | Chunking, traceable results and atomic output | Batch scoring utility |
| 4. Preventing Training–Serving Skew | Shared features, fitted preprocessing and golden fixtures | Feature-parity tests |
| 5. Containerising an Inference Service with Docker | Dependency pins, non-root process and health check | Docker image definition |
| 6. Automating Deployment Validation with CI | Automated tests, artifact preflight and image build | Pull-request CI workflow |
| 7. Capstone: Deploy a Tested ML Service | API, batch, container, smoke tests and handoff | Locally deployable ML package |

## Recommended study sequence

Complete the lessons in order. Lesson 1 defines what must be delivered. Lessons 2 and 3 implement two inference interfaces. Lesson 4 ensures both interfaces use the same feature definitions and fitted transformations. Lesson 5 packages the HTTP service as a container. Lesson 6 automates repeatable checks. Lesson 7 integrates these components into a release candidate and a clear handoff.

## Prerequisites and companion material

Learners should understand Python, pandas, NumPy, scikit-learn pipelines, model serialization, HTTP requests, GitHub pull requests and basic command-line use.

The main prerequisites are:
- Machine Learning Chapter 18 — End-to-End ML Engineering.
- Machine Learning Chapter 8 — The Practical Workflow.
- Python Engineering — modules, dependencies and testing.
- Backend Systems — HTTP, REST API and container fundamentals.
- The CodeMastery MLOps course — for production operations after the local deployment package is ready.

## Scope boundary: deployment implementation versus MLOps operations

| This chapter | Dedicated MLOps course |
|---|---|
| Deployment contract and local model release manifest | Model governance, lineage and operating ownership |
| FastAPI request and response implementation | Serving architecture choices and operational service patterns |
| Chunked CSV inference implementation | Scheduling, orchestration and large-scale batch infrastructure |
| Training-serving feature parity tests | Feature stores, data versioning and production data quality gates |
| Docker image for the inference application | Production platform architecture, deployment strategies and rollback |
| CI tests, artifact preflight and image build | Full ML system testing, production experiments and release governance |
| Local smoke test and handoff packet | Monitoring, drift response, retraining and ongoing operations |

The chapter does not set up a cloud account, publish a public image or deploy to a real hosting platform. Those depend on environment-specific infrastructure and permissions. A locally running API or successfully built container is not by itself a production-ready ML system.

## Important limitations

Examples use a synthetic teaching classifier. Feature ranges, thresholds and output labels are illustrative and must not be copied into a real system without a matching training contract. Serialized model files must come from trusted sources. Production systems additionally need appropriate authentication, authorization, secret management, privacy controls, capacity testing, operational monitoring and accountable release approval.

## Chapter completion standard

A learner completes the chapter by producing a package with a tested API, a batch inference utility, shared feature transformations, a Dockerfile, automated CI checks, smoke-test evidence and a release manifest. The learner must be able to explain what has actually been verified and what still requires the MLOps operating lifecycle.

## Source and review note

This is an expansion draft staged for editorial and technical review. It does not change canonical course outlines, stable lesson identifiers, registries, deployment seeds or live-site publication status.
