---
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
title: "End-to-End ML Engineering"
status: review
difficulty: advanced
estimated_minutes: 475
order: 18
tags: "ml-engineering,project-architecture,data-contracts,configuration,testing,model-packaging,capstone"
---

# Chapter 18 — End-to-End ML Engineering

## Chapter purpose

A model that achieves a good score in a notebook is not yet an engineered project. A useful deliverable begins with a precise prediction task, has understandable source code, validates its inputs, exposes important experiment settings, includes tests and evaluation evidence, and provides a reusable inference artifact.

This chapter teaches the engineering discipline around a self-contained machine-learning project. Learners move from a written prediction contract to a maintainable codebase, explicit data and feature interfaces, configuration-driven experiments, project-level tests, a reusable local inference component and a capstone handoff.

The chapter stops before production operations. It does not teach orchestration, experiment-tracking platforms, data/model lineage systems, cloud deployment, online serving, production monitoring, continuous retraining or rollback. Those subjects are covered in the MLOps course.

## Learning outcomes

By the end of the chapter, learners should be able to:

- Convert a loosely worded use case into a prediction contract with defined timing, target, features, outputs and acceptance criteria.
- Organise model-development code into proportionate, reusable Python modules.
- Define and validate data and feature interfaces at important project boundaries.
- Make experiment settings explicit and validate them before model training.
- Test project functions, data contracts and prediction behaviour with small deterministic fixtures.
- Save a complete fitted pipeline with a stable inference interface and metadata.
- Produce an end-to-end model-development deliverable that can be reviewed and handed over to MLOps.

## Chapter map

| Lesson | Focus | Practical output |
|---|---|---|
| 1. From Use Case to a Prediction Contract | Decision, prediction unit, target, time boundary and acceptance criteria | Written prediction contract |
| 2. Designing a Maintainable ML Project | Module boundaries, project layout and notebook-to-source transition | Project architecture |
| 3. Data Contracts and Feature Interfaces | Schema, feature availability, identifiers and target separation | Validated feature interface |
| 4. Configuration-Driven Model Experiments | Safe configuration, CLI settings and run manifests | Configuration-driven training run |
| 5. Testing ML Code and Project Contracts | Unit, contract, integration and model-behaviour checks | Project-level test suite |
| 6. Packaging a Reusable Inference Component | Complete fitted pipeline, serialization and output contract | Reloadable model bundle |
| 7. Capstone: Deliver a Tested End-to-End ML Project | Integrate project components and prepare a handoff | Tested local ML project |

## Recommended sequence

Complete the lessons in order. Lessons 1–3 define the problem and the boundaries between data, features and code. Lesson 4 makes model choices explicit. Lesson 5 protects the project interfaces with tests. Lesson 6 packages the fitted model as a reusable Python component. Lesson 7 joins those parts into a reviewable project and handoff packet.

## Scope boundary and relationship to MLOps

The ML course focuses on constructing a coherent, locally reproducible model-development project. The MLOps course then extends that artifact into a managed production system.

| This chapter | MLOps companion course |
|---|---|
| Prediction contract and model-development acceptance criteria | Production system design and operational ownership |
| Maintainable Python module boundaries | Notebook-to-orchestrated training pipeline |
| Input and feature interfaces inside the project | Data lineage, versioning and feature-store patterns |
| Named local experiment configuration | Experiment tracking and orchestration |
| Unit and contract checks for project functions | ML-system, pre-production and production tests |
| Reusable local model bundle and inference function | Serving patterns, deployment, monitoring and retraining |
| Handoff packet | Release gates, operational monitoring and rollback |

The distinction is intentional. A local model bundle is not a deployed service. A successful unit test is not production-system validation. A repeatable local script is not an orchestrated training platform.

## Prerequisites and companion material

Learners should be comfortable with Python, virtual environments, modules, pandas, NumPy, scikit-learn, supervised learning, preprocessing pipelines, held-out evaluation and basic classification metrics.

The chapter builds on:
- Machine Learning Chapter 8 — The Practical Workflow.
- Machine Learning Chapters 4–5 — data understanding and feature preparation.
- Machine Learning Chapter 10 — evaluation and validation.
- Python Engineering — modules, packaging, environments and testing.
- MLOps Chapters 2–8 — the next stage for production system architecture and operations.

## Chapter completion standard

A learner completes the chapter by producing a local project with a written prediction contract, documented data schema, reusable modules, named configuration, held-out evaluation report, project tests, saved fitted pipeline and inference interface. The handoff must describe its intended use, data limitations, model version, feature schema, dependencies, evaluation evidence and outstanding production work.

## Important limitations

The examples use generated teaching data. Their metrics are not evidence about actual customers, patients, businesses or any real operational population. The chapter teaches software boundaries and model-development practice; it does not certify a model as safe, fair, secure or suitable for deployment.

## Source and review note

This is an expansion draft staged for editorial and technical review. It does not change canonical course outlines, stable lesson identifiers, registries, deployment seeds or live-site publication status.
