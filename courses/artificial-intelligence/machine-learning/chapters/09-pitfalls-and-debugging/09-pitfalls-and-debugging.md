---
chapter_id: MACHINE-LEARNING-CH09
chapter_number: 9
title: "Pitfalls and Debugging"
course_id: MACHINE-LEARNING
status: completed
difficulty: intermediate
order: 9
---

# Chapter 9 — Pitfalls and Debugging

## Chapter Overview

Build the diagnostic instincts needed to recognise when a model is not adding value, why its training may fail, how class imbalance changes evaluation, and which metrics should guide a real decision. Learners practise treating weak results as evidence to investigate rather than a reason to reach immediately for a more complex algorithm.

## Why This Chapter Matters

A high model score can be misleading when it is not compared with a baseline, the training process has failed, one class dominates the data, or the metric does not reflect the cost of mistakes. This chapter builds a repeatable diagnostic approach so that learners can find the cause of weak or misleading results before trusting a model.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Establish a sensible baseline for regression or classification and compare it fairly with a candidate model.
- Interpret training and validation behaviour as evidence about underfitting, overfitting, data errors and optimisation.
- Diagnose common problems in data, labels, loss functions, feature scales, learning rates and model capacity.
- Explain class imbalance and recognise why accuracy can hide poor minority-class performance.
- Compare class weighting, oversampling and undersampling while avoiding leakage.
- Select metrics and decision thresholds based on the task and the consequences of false positives and false negatives.
- Choose a threshold using validation data and evaluate it once on untouched test data.

## Prerequisites

Chapter 8 (The Practical Workflow). Learners should understand project framing, features and targets, data splits, pipelines, cross-validation, experiment logs and basic classification metrics. Each lesson revisits the ideas it needs.

## Chapter Concepts

1. Baselines and meaningful model comparison
2. Debugging data, labels, losses and optimisation
3. Underfitting, overfitting and learning behaviour
4. Class imbalance and class-aware evaluation
5. Class weighting, oversampling and undersampling
6. Confusion matrix, precision, recall, F1 and balanced accuracy
7. Ranking metrics, threshold selection and expected error cost

## Lessons

1. [Baselines First](./lessons/01-baselines-first.md) — completed manuscript
2. [Debugging a Model That Won't Learn](./lessons/02-debugging-a-model-that-wont-learn.md) — completed manuscript
3. [Class Imbalance](./lessons/03-class-imbalance.md) — completed manuscript
4. [Choosing the Metric That Matters](./lessons/04-choosing-the-metric-that-matters.md) — completed manuscript

## Practical Activities

Learners will:

1. Compare a dummy baseline with a candidate model on identical cross-validation folds and final test data.
2. Diagnose a deliberately weak neural-network training run using feature checks, loss behaviour and learning-rate experiments.
3. Compare class weighting and training-only oversampling on a rare-class dataset.
4. Build a confusion matrix and explain the operational meaning of each error.
5. Choose a metric and a decision threshold from stated error-cost assumptions using validation data only.
6. Write a short post-mortem for three deliberately broken modelling exercises.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- Why must a candidate model be compared with a credible baseline?
- What can poor training and validation results indicate?
- What does a large gap between training and validation performance suggest?
- How can an excessive learning rate affect training?
- Why is a small-subset fit a useful diagnostic?
- Why can accuracy be misleading when classes are imbalanced?
- What is the difference between class weighting and resampling?
- Why must resampling happen only within training folds?
- What do precision and recall measure?
- Why should a decision threshold be selected on validation data rather than test data?

## Key Takeaways

- A model should earn its complexity by improving on a credible baseline.
- Verify the data, labels, objective and split before changing algorithms.
- Training and validation patterns provide clues about underfitting, overfitting and optimisation.
- Class imbalance makes class-aware metrics essential.
- Class weights and resampling are experiments, not universal fixes.
- Resampling belongs inside the training process; evaluation data should retain the real distribution.
- Metric and threshold choices should reflect the real consequences of errors.
- The final test set is reserved for the final evaluation after development decisions are complete.

## Further Reading

- Scikit-learn, [Dummy estimators](https://scikit-learn.org/stable/api/sklearn.dummy.html).
- Scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html).
- Scikit-learn, [Learning curves](https://scikit-learn.org/stable/modules/learning_curve.html).
- Scikit-learn, [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- Imbalanced-learn, [Common pitfalls and recommended practices](https://imbalanced-learn.org/stable/common_pitfalls.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
