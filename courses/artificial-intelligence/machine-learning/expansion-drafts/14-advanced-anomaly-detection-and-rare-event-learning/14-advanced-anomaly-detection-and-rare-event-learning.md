---
chapter_id: MACHINE-LEARNING-EXP14
course_id: MACHINE-LEARNING
title: "Advanced Anomaly Detection and Rare-Event Learning"
status: review
order: 14
difficulty: advanced
estimated_minutes: 420
tags: "rare-events,anomaly-detection,extreme-value-theory,positive-unlabelled-learning"
---

# Chapter 14 — Advanced Anomaly Detection and Rare-Event Learning

## Chapter purpose

This chapter develops the statistical and operational skills needed when important events are rare, labels are incomplete, normal behaviour depends on context and alerts arrive over time. It assumes that learners already understand introductory anomaly detection and the detector families discussed in Chapter 13.

The focus is not on finding another universal anomaly algorithm. It is on defining the event correctly, estimating what an alert means at the real population prevalence, comparing observations with the right conditional baseline, turning point scores into event episodes, modelling extreme score tails, learning from incomplete labels and combining detector evidence without overwhelming reviewers.

## Prerequisites

- Chapter 7, Lesson 4: Anomaly Detection.
- Chapter 10: evaluation, chronological splitting and forecasting foundations.
- Chapter 13: detector assumptions, score direction, threshold calibration, precision-at-k and human review.
- Python, NumPy, pandas, SciPy, scikit-learn and introductory probability.

## Learning outcomes

By the end of this chapter, learners should be able to:

1. Define a rare event at the correct observation, entity and time-window level.
2. Explain how prevalence and selective evaluation sampling affect precision and operational value.
3. Build conditional robust baselines for entities and operating regimes.
4. Convert noisy point scores into event episodes with explicit persistence and cooldown rules.
5. Fit a Peaks-Over-Threshold model to an anomaly-score tail and state its assumptions.
6. Explain positive–unlabelled learning under a stated labelling mechanism.
7. Combine heterogeneous detector rankings and construct a diverse review queue.
8. Design a rare-event workflow with time-safe evaluation, review records and monitoring.

## Lesson sequence

| Lesson | Title | Main skill |
|---|---|---|
| 1 | Defining Rare Events and Correcting the Base-Rate Illusion | Event definitions, prevalence and case-control evaluation |
| 2 | Conditional Normality: Baselines by Entity and Operating Regime | Robust group baselines and hierarchical fallbacks |
| 3 | From Point Scores to Temporal Event Episodes | Hysteresis, episode matching and alert workload |
| 4 | Extreme-Value Theory for Anomaly Score Tails | Peaks-Over-Threshold and Generalized Pareto tails |
| 5 | Learning from Incomplete Labels: Positive–Unlabelled Data | SCAR assumptions, label propensity and contaminated references |
| 6 | Score Fusion and Diverse Rare-Event Review Queues | Rank aggregation, detector diversity and queue design |
| 7 | Capstone: A Rare-Event Detection and Monitoring System | Integrating conditional scores, calibration, episodes and review |

## Capstone brief

Build a monitoring system for two assets with different normal operating levels and repeating daily patterns. Fit the conditional baseline on an earlier reference period, calibrate an alert threshold on a later normal period, score an untouched evaluation period and group alerts into event episodes. Evaluate event detection separately from point detection. Include at least one false alert and explain how a reviewer would record its outcome.

## Assessment evidence

Submit an event definition and denominator; a prevalence-aware evaluation calculation; a conditional baseline and fallback policy; a point-to-event conversion rule; a tail-threshold diagnostic or documented reason not to use EVT; a note explaining PU assumptions; a detector-fusion comparison; and a capstone report with package versions, temporal splits, event-level results and limitations.

## Important limitation

All examples are synthetic teaching experiments. Their metrics are not claims about production performance. An alert is evidence for investigation, not proof of fault, fraud or misconduct. High-impact actions require appropriate human review and governance.
