---
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
title: "Real-World ML Capstone Projects"
status: review
difficulty: advanced
estimated_minutes: 545
order: 20
tags: "ml-capstone,portfolio,classification,forecasting,anomaly-detection,technical-defence"
---

# Chapter 20 — Real-World ML Capstone Projects

## Chapter purpose

The final chapter of the Machine Learning pathway turns earlier concepts into a portfolio of substantial projects. Rather than repeat the introductory Wine-classification capstone from Chapter 11, it guides learners through three different problem shapes: operational classification, time-aware demand forecasting and rare-event detection.

Each project asks learners to make a different set of engineering and evaluation decisions. Classification requires a useful ranking and error trade-off under a limited review capacity. Forecasting requires a clear prediction origin and chronological validation. Rare-event detection requires a reference baseline, independent threshold calibration, event grouping and evaluation of false-alert burden.

The portfolio is then reviewed across robustness, responsible use, explanation quality and evidence. Learners package the projects into a reproducible repository and defend their decisions in a technical showcase.

The worked examples use synthetic data so that every lesson can be executed without external downloads. A learner's own portfolio should replace the teaching data with appropriately licensed public data or data they are authorised to use, and must document provenance and limitations honestly.

## Learning outcomes

By the end of the chapter, learners should be able to:

- Design a portfolio that demonstrates different ML problem types.
- Write project charters with clear decisions, units, targets, prediction times and success criteria.
- Build a chronological operational classifier and evaluate it at a constrained human-review capacity.
- Develop a one-day-ahead demand forecast using lagged features and rolling evaluation.
- Build a rare-event detection workflow with separate reference, calibration and evaluation periods.
- Evaluate model errors, calibration, segments, event episodes and robustness.
- Produce a reproducible repository with project evidence and responsible-use notes.
- Present and defend technical choices with evidence, uncertainty and limitations.

## Chapter map

| Lesson | Focus | Practical output |
|---|---|---|
| 1. Design a Three-Project ML Portfolio | Portfolio planning, charters and scope | Three project charters |
| 2. Project A: Operational Classification | Imbalanced classification, chronological split and review capacity | Ranked service-request review model |
| 3. Project B: Time-Aware Demand Forecasting | Lag features, seasonal baseline and rolling one-step evaluation | Daily demand forecast |
| 4. Project C: Rare-Event Detection | Robust baseline, calibration, point alerts and event episodes | Sensor anomaly review workflow |
| 5. Cross-Project Audit: Robustness and Responsible Use | Segment checks, calibration, explanations and limitations | Audit summary for each project |
| 6. Package a Reproducible ML Portfolio | Repository structure, provenance and evidence manifest | Portfolio repository |
| 7. Portfolio Showcase and Technical Defence | Presentation, technical review and rubric | Evidence-backed portfolio defence |

## How this chapter differs from the earlier capstone

Machine Learning Chapter 11 introduces a single end-to-end Wine classification project: choosing a dataset and question, building and evaluating a model, then presenting the result. This final chapter assumes that foundation and asks learners to adapt their approach across different data structures and operational requirements.

The expansion chapters already contain focused capstones:
- Chapter 14 applies rare-event techniques to a detection and monitoring system.
- Chapter 15 compares classical and neural models.
- Chapter 16 selects among advanced methods.
- Chapter 17 reviews explainability, fairness and governance.
- Chapter 18 engineers a maintainable local ML project.
- Chapter 19 implements an inference API, batch scoring, container packaging and CI validation.

Chapter 20 does not repeat those tutorials. It asks learners to apply their evidence and deliverables across a coherent multi-project portfolio, then present and defend the work.

## Project portfolio

### Project A — Operational classification

Predict whether a service request will require extended handling at the moment it is accepted. The model ranks requests for a limited human review queue. Evaluation includes average precision, recall at the review budget, chronological holdout and error inspection.

### Project B — Time-aware demand forecasting

Forecast tomorrow's daily unit demand using only information available before the forecast origin. Compare a ridge regression model with a seasonal-naive baseline. Evaluate the final period chronologically and inspect errors by weekday. The worked project is a rolling one-day-ahead task, not a fixed multi-day forecast.

### Project C — Rare-event detection

Detect unusual sensor episodes for human maintenance review. Fit asset- and hour-specific robust baselines on a reference period, choose a threshold on a separate calibration period and evaluate later event episodes. Report event recall, false episodes and detection delay together.

## Prerequisites

Learners should have completed the main Machine Learning chapters and the expansion chapters on evaluation, advanced anomaly detection, explainability, engineering and deployment. They should be comfortable with Python, pandas, NumPy, scikit-learn, basic time-series analysis and the concept of a model evaluation protocol.

## Study guidance

Complete the projects in order, but preserve separate code and evaluation artefacts for each one. Do not compare unlike metrics as if they were one common leaderboard. Use the cross-project audit to show how each task's risks differ.

The synthetic examples are teaching exercises. Before making a real portfolio claim, replace the generator with a permitted dataset, verify the label and collection process, establish a credible split, record data provenance and repeat the validation on the actual project data.

## Completion standard

A complete portfolio contains three project charters; working code for the three task types; baselines and appropriate validation; error and robustness evidence; responsible-use notes; project READMEs and data provenance; reproducibility instructions; and a technical showcase that answers reviewer questions. Each project must clearly state what its evidence supports and what remains unknown.

## Publication and scope note

This is a review-stage expansion draft. It does not change canonical course outlines, stable lesson identifiers, registries, deployment seeds or live-site publication status.
