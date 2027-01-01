---
chapter_id: MACHINE-LEARNING-EXP10
chapter_number: 10
title: "Model Evaluation and Validation"
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
order: 10
---

# Chapter 10 — Model Evaluation and Validation

## Chapter overview

A model score is evidence, not a guarantee. This chapter develops a more rigorous evaluation practice: define what performance estimate is needed, examine precision–recall behaviour when positive cases are uncommon, test whether probabilities are trustworthy, quantify uncertainty in measured metrics, construct prediction intervals, validate on genuinely external data, and inspect performance across meaningful slices of a population.

The chapter builds on the original course's foundations in train/validation/test separation, confusion matrices, ROC/AUC, cross-validation and leakage. It does not repeat those introductory lessons. Instead, it addresses questions that arise after a learner can already train a model and calculate standard metrics.

## Why this chapter matters

A model can have a high ROC AUC while producing too many false alerts for a small review team. It can rank examples well but provide unreliable probabilities. A reported score can look precise even though the test sample is small. A model can perform well on a random split but fail at a new hospital, branch, region or future time period. An overall average can hide poor performance for a subgroup.

Evaluation must therefore describe not only a number, but also the population, prediction moment, data design, uncertainty and limits behind that number.

## Learning objectives

By the end of this chapter, learners should be able to:
- Define an evaluation protocol that matches the real prediction population and time of use.
- Interpret precision–recall curves and average precision for rare-positive tasks.
- Assess probability calibration using reliability diagrams and proper scoring rules.
- Estimate uncertainty in a metric with a bootstrap interval and explain its limitations.
- Construct and evaluate a simple split-conformal prediction interval.
- Distinguish internal validation from external validation and investigate distribution shift.
- Compare performance across meaningful data slices while reporting sample sizes and uncertainty.
- Write a reproducible evaluation report that separates evidence from claims.

## Prerequisites

Learners should understand supervised learning, train/validation/test partitions, confusion-matrix metrics, ROC/AUC, basic cross-validation, model pipelines and probability predictions. Relevant foundations are linked in the original course chapters on evaluation, classification and leakage.

## Chapter lessons

1. [Evaluation Protocols and Performance Estimates](./lessons/01-evaluation-protocols-and-estimates.md) — define the prediction task, population, metric and evidence plan before inspecting results.
2. [Precision–Recall Curves and Average Precision](./lessons/02-precision-recall-curves-and-average-precision.md) — evaluate positive-class retrieval when positives are uncommon.
3. [Probability Calibration and Proper Scoring Rules](./lessons/03-probability-calibration-and-scoring-rules.md) — distinguish ranking from reliable probability estimates.
4. [Bootstrap Confidence Intervals for Model Metrics](./lessons/04-bootstrap-confidence-intervals.md) — quantify sampling uncertainty and compare models with paired resampling.
5. [Prediction Intervals and Split Conformal Prediction](./lessons/05-prediction-intervals-and-conformal-prediction.md) — produce intervals rather than only point predictions and inspect empirical coverage.
6. [External Validation and Distribution Shift](./lessons/06-external-validation-and-distribution-shift.md) — test transfer to a new source or time period and diagnose changes in data.
7. [Subgroup Evaluation and Evidence-Based Reporting](./lessons/07-subgroup-evaluation-and-reporting.md) — examine slices, report uncertainty and communicate limits responsibly.

## Practical project

Evaluate a binary classifier or regression model on a documented dataset. Write a prediction contract, preserve a final holdout, and complete at least four analyses: precision–recall curve, calibration assessment, bootstrap interval, conformal interval, external or shifted-data evaluation, and subgroup slice evaluation. Produce a report containing dataset description, split design, metrics, uncertainty, subgroup counts, limitations and a clear statement of what results do and do not establish.

## Assessment

A learner should be able to defend why the evaluation population and split strategy match intended use; why the primary metric answers the operational question; whether probabilities are calibrated enough for the proposed use; how much uncertainty remains; whether the model transfers to a new source or time period; and whether the aggregate score conceals poor performance in an important slice.

## Scope boundaries

This chapter links rather than repeats existing lessons on cross-validation, confusion matrices, ROC/AUC, leakage, threshold choice and basic metric selection. Learning curves and regularisation are developed in Chapter 11. Fairness frameworks, explainability and governance are treated in the responsible-ML chapter. Deployment monitoring belongs to later ML engineering and MLOps chapters.

## Further reading

- Scikit-learn, [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- Scikit-learn, [Precision–recall](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html).
- Scikit-learn, [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html).
- Angelopoulos and Bates, [A Gentle Introduction to Conformal Prediction](https://arxiv.org/abs/2107.07511).
