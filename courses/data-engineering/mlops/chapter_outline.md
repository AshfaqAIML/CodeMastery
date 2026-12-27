# MLOps — Chapter Outline

> Course ID `MLOPS` · domain `data-engineering` · 11 chapters · 42 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master MLOps: experiment tracking, model registries, reproducible pipelines, deployment patterns, monitoring, and the engineering of reliable ML systems. Shipping and operating ML in production. The course is designed as a complete beginner-to-competency journey: What MLOps Is → ML Systems in Production → Versioning Data and Code → Training Pipelines → Deployment Patterns → Monitoring and Drift → Continuous Training → Testing ML Systems → Governance, Cost and the Long Run → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain why ML systems break in production and what an MLOps practice puts around them.
- Build reproducible training pipelines: versioned data and code, experiment tracking and evaluation gates.
- Deploy models with production patterns: serving options, progressive rollouts and safe rollbacks.
- Operate models honestly: monitoring, drift detection, retraining triggers, documentation and cost control.

## Complete Chapter Index

### Chapter 1 — What MLOps Is

- **Directory:** `chapters/01-what-mlops-is`
- **Purpose:** Define the discipline by its problem — ML systems fail differently from software — and map the practice it creates.
- **Learning objectives:**
  - Explain what MLOps is and the production failures it exists to prevent.
  - Explain data drift, silent degradation and the silent-failure modes unique to ML.
  - Explain the MLOps lifecycle as a closed loop rather than a pipeline that ends.
  - Adopt a small real model and carry it through the whole course.
- **Concepts:** why ML systems fail differently; the MLOps loop; ML ops vs classic ops.
- **Lessons:**
  - 1. Introduction to MLOps *(published)*
  - 2. Why ML Breaks Differently in Production *(planned)*
  - 3. The Loop: Train, Deploy, Monitor, Retrain *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners list every artefact a single prediction depends on, then tick which ones a fresh teammate could reproduce today.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what MLOps is and the production failures it exists to prevent?

### Chapter 2 — ML Systems in Production

- **Directory:** `chapters/02-ml-systems-in-production`
- **Purpose:** See the whole machine around the model: the hidden-debt idea, the components a real system needs, and designing for retraining.
- **Learning objectives:**
  - Explain why the model is a small part of a production ML system.
  - Name data collection, validation, serving and monitoring as first-class components.
  - Explain skew between what training did and what serving sees.
  - Build so retraining is normal operation, not an emergency.
- **Concepts:** hidden technical debt; system components; training versus serving; retraining-first design.
- **Lessons:**
  - 1. The Hidden Debt around a Model *(planned)*
  - 2. Components of a Real ML System *(planned)*
  - 3. Training versus Serving *(planned)*
  - 4. Designing for Retraining from Day One *(planned)*
- **Practical work:** Learners draw the full architecture around their course model, then add the three components they forgot.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What MLOps Is)
- **Expected competencies:** Can you, in your own words and without notes, explain why the model is a small part of a production ML system?

### Chapter 3 — Versioning Data and Code

- **Directory:** `chapters/03-versioning-data-and-code`
- **Purpose:** Make results reproducible: version datasets and code together, treat features as engineered artefacts and gate data quality.
- **Learning objectives:**
  - Pin datasets, code and environments so any score can be reproduced.
  - Snapshot, hash and document every training dataset's origin.
  - Explain sharing and reusing feature definitions between training and serving.
  - Stop bad data from reaching training with automated validation.
- **Concepts:** artefact versioning; dataset lineage; feature stores; data quality gates.
- **Lessons:**
  - 1. Versioning Data and Code Together *(planned)*
  - 2. Datasets as Versioned Artefacts *(planned)*
  - 3. Feature Stores, Gently *(planned)*
  - 4. Data Quality Gates before Training *(planned)*
- **Practical work:** Learners reproduce last week's model score exactly from a versioned snapshot, then break it with an unversioned change.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (ML Systems in Production)
- **Expected competencies:** Can you, in your own words and without notes, pin datasets, code and environments so any score can be reproduced?

### Chapter 4 — Training Pipelines

- **Directory:** `chapters/04-training-pipelines`
- **Purpose:** Turn notebooks into pipelines: orchestrated, tracked, reproducible training with hardware budgets understood.
- **Learning objectives:**
  - Move training into steps an orchestrator can run and retry.
  - Record parameters, metrics and artefacts so runs are comparable.
  - Make the same inputs produce the same artefact, and prove it.
  - Choose compute deliberately and track cost per training run.
- **Concepts:** pipeline orchestration; experiment tracking; reproducible training; compute budgets.
- **Lessons:**
  - 1. From Notebook to Pipeline *(planned)*
  - 2. Tracking Every Experiment *(planned)*
  - 3. Reproducible Training *(planned)*
  - 4. Hardware Budgets, Honestly *(planned)*
- **Practical work:** Learners convert their model's notebook into an orchestrated pipeline with tracked runs and a cost note.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Versioning Data and Code)
- **Expected competencies:** Can you, in your own words and without notes, move training into steps an orchestrator can run and retry?

### Chapter 5 — Deployment Patterns

- **Directory:** `chapters/05-deployment-patterns`
- **Purpose:** Ship models like software: serving options, batch versus online, and progressive rollouts with real rollbacks.
- **Learning objectives:**
  - Compare embedded, service and batch scoring with latency and cost.
  - Match the serving mode to how fresh a prediction must be.
  - Prove a new model on real traffic before it owns the traffic.
  - Design rollback so a bad model is a five-minute fix, not a crisis.
- **Concepts:** serving options; batch vs online; canary and shadow; rollbacks.
- **Lessons:**
  - 1. Ways to Serve a Model *(planned)*
  - 2. Batch versus Online Decisions *(planned)*
  - 3. Canary and Shadow Deployments *(planned)*
  - 4. Rolling a Model Back *(planned)*
- **Practical work:** Learners deploy their model behind an endpoint, shadow it against the old rule-based system, then canary 5% of traffic.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Training Pipelines)
- **Expected competencies:** Can you, in your own words and without notes, compare embedded, service and batch scoring with latency and cost?

### Chapter 6 — Monitoring and Drift

- **Directory:** `chapters/06-monitoring-and-drift`
- **Purpose:** Watch what matters in production: the metric families for ML health, drift detection and alerting without noise.
- **Learning objectives:**
  - Monitor inputs, outputs, latency and the business metric, not just uptime.
  - Spot input distribution changes before accuracy quietly collapses.
  - Track prediction quality over time and define staleness honestly.
  - Design thresholds and severity so every alert earns a response.
- **Concepts:** ML monitoring metrics; data drift; model decay; alert design.
- **Lessons:**
  - 1. What to Monitor for ML *(planned)*
  - 2. Detecting Data Drift *(planned)*
  - 3. Model Decay and Freshness *(planned)*
  - 4. Alerts People Don't Ignore *(planned)*
- **Practical work:** Learners instrument their deployed model and inject drift deliberately to watch the alarm fire correctly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Deployment Patterns)
- **Expected competencies:** Can you, in your own words and without notes, monitor inputs, outputs, latency and the business metric, not just uptime?

### Chapter 7 — Continuous Training

- **Directory:** `chapters/07-continuous-training`
- **Purpose:** Automate the loop: retraining triggers, evaluation gates and the human oversight that keeps automation honest.
- **Learning objectives:**
  - Choose schedule, drift and performance triggers deliberately.
  - Block promotion until the new model beats the champion on the gate.
  - Match automation to the model's risk and the team's maturity.
  - Insert review where errors are expensive or sensitive.
- **Concepts:** retraining triggers; evaluation gates; automation levels; human oversight.
- **Lessons:**
  - 1. What Should Trigger Retraining *(planned)*
  - 2. Evaluation Gates before Promotion *(planned)*
  - 3. Levels of Automation, Honestly *(planned)*
  - 4. Human-in-the-Loop Where It Counts *(planned)*
- **Practical work:** Learners wire a scheduled retraining job with gates and write the runbook for its failures.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Monitoring and Drift)
- **Expected competencies:** Can you, in your own words and without notes, choose schedule, drift and performance triggers deliberately?

### Chapter 8 — Testing ML Systems

- **Directory:** `chapters/08-testing-ml-systems`
- **Purpose:** Extend testing beyond code: data tests, model tests and production experiments that survive non-determinism.
- **Learning objectives:**
  - Build a test pyramid adapted to ML's three layers.
  - Control seeds and tolerances so tests fail for real reasons.
  - Validate a candidate model on held-out slices and edge groups.
  - Run honest online comparisons with guardrail metrics.
- **Concepts:** testing levels for ML; non-determinism; pre-production validation; online experiments.
- **Lessons:**
  - 1. Testing Data, Models and Pipelines *(planned)*
  - 2. Non-determinism and Flaky Tests *(planned)*
  - 3. Pre-production Validation *(planned)*
  - 4. Experiments in Production *(planned)*
- **Practical work:** Learners write tests at all three levels and stabilise one flaky test without weakening it.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Continuous Training)
- **Expected competencies:** Can you, in your own words and without notes, build a test pyramid adapted to ML's three layers?

### Chapter 9 — Governance, Cost and the Long Run

- **Directory:** `chapters/09-governance-cost-and-the-long-run`
- **Purpose:** Close the loop responsibly: model documentation, auditing, privacy awareness and the cost discipline that keeps systems alive.
- **Learning objectives:**
  - Record intended use, performance slices and known limits.
  - Answer 'which data and code produced this prediction' for any point in time.
  - Apply data minimisation and consent awareness through the loop.
  - Forecast training, serving and retraining costs and act on the levers.
- **Concepts:** model documentation; audit trails; privacy in ML; cost control.
- **Lessons:**
  - 1. Documenting Models (Model Cards) *(planned)*
  - 2. Auditing and Lineage *(planned)*
  - 3. Privacy and Responsible Practice *(planned)*
  - 4. The Long-Run Cost Model *(planned)*
- **Practical work:** Learners write a model card for their course model and produce a month's cost forecast with two savings levers.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Testing ML Systems)
- **Expected competencies:** Can you, in your own words and without notes, record intended use, performance slices and known limits?

### Chapter 10 — Capstone Project

- **Directory:** `chapters/10-capstone-project`
- **Purpose:** Take the course model through the entire loop and run one complete retraining cycle with evidence.
- **Learning objectives:**
  - Deploy the course model with gates, monitoring and rollback.
  - Prove the monitoring catches the drift you inject.
  - Run trigger, gate, promotion and rollback end to end with evidence.
- **Concepts:** productionising a model; instrumentation; retraining cycle.
- **Lessons:**
  - 1. Productionise a Real Model *(planned)*
  - 2. Instrument It *(planned)*
  - 3. Operate a Retraining Cycle *(planned)*
- **Practical work:** Learners productionise, instrument, trigger and evaluate one full retraining cycle, writing the incident story honestly.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Governance, Cost and the Long Run)
- **Expected competencies:** Can you, in your own words and without notes, deploy the course model with gates, monitoring and rollback?

### Chapter 11 — Final Assessment and Next Steps

- **Directory:** `chapters/11-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to platform specialisation or the DevOps course for the surrounding craft.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue to platform engineering or the DevOps course with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where MLOps Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and present their capstone's cycle evidence.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What MLOps Is
  ↓ 2. ML Systems in Production
  ↓ 3. Versioning Data and Code
  ↓ 4. Training Pipelines
  ↓ 5. Deployment Patterns
  ↓ 6. Monitoring and Drift
  ↓ 7. Continuous Training
  ↓ 8. Testing ML Systems
  ↓ 9. Governance, Cost and the Long Run
  ↓ 10. Capstone Project
  ↓ 11. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners list every artefact a single prediction depends on, then tick which ones a fresh teammate could reproduce today.
- Chapter 2: Learners draw the full architecture around their course model, then add the three components they forgot.
- Chapter 3: Learners reproduce last week's model score exactly from a versioned snapshot, then break it with an unversioned change.
- Chapter 4: Learners convert their model's notebook into an orchestrated pipeline with tracked runs and a cost note.
- Chapter 5: Learners deploy their model behind an endpoint, shadow it against the old rule-based system, then canary 5% of traffic.
- Chapter 6: Learners instrument their deployed model and inject drift deliberately to watch the alarm fire correctly.
- Chapter 7: Learners wire a scheduled retraining job with gates and write the runbook for its failures.
- Chapter 8: Learners write tests at all three levels and stabilise one flaky test without weakening it.
- Chapter 9: Learners write a model card for their course model and produce a month's cost forecast with two savings levers.
- Chapter 10: Learners productionise, instrument, trigger and evaluate one full retraining cycle, writing the incident story honestly.
- Chapter 11: Learners complete the consolidated assessment and present their capstone's cycle evidence.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important MLOps terminology (for example: why ML systems fail differently, the MLOps loop, ML ops vs classic ops, hidden technical debt, system components, training versus serving, retraining-first design, artefact versioning) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Machine Learning Engineering, by Andriy Burkov — a practical, compact reference.
- Designing Machine Learning Systems, by Chip Huyen — the production-ML book.
- Google's Rules of Machine Learning (developers.google.com/machine-learning/guides/rules-of-ml) — free, field-tested guidance.
- MLflow documentation (mlflow.org) for tracking and pipeline hands-on work.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches operating ML in production. Model building belongs to the Machine Learning and Deep Learning courses; general DevOps and CI/CD belong to the DevOps course — this course owns the ML-specific layer on top of both.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **11** (programme limit is 25 — within limit).
