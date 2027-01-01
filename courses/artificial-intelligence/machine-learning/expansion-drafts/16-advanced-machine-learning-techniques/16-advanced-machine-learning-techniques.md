---
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
title: "Advanced Machine Learning Techniques"
status: review
order: 16
difficulty: advanced
estimated_minutes: 420
tags: "bayesian-learning,gaussian-processes,semi-supervised-learning,active-learning,causal-inference,survival-analysis"
---

# Chapter 16 — Advanced Machine Learning Techniques

## Chapter purpose

This chapter introduces advanced methods for problems where ordinary supervised prediction is not enough. Some tasks need an estimate of uncertainty, some have very few labels, some need to choose which examples humans should label, some ask whether an intervention caused an outcome, and others ask how long it takes before an event occurs.

The six method lessons have deliberately different purposes. Bayesian regression and Gaussian processes model uncertainty in predictions. Semi-supervised learning uses both labelled and unlabelled examples. Active learning chooses which unlabelled examples should be labelled next. Causal inference estimates the effect of an action rather than merely predicting an outcome. Survival analysis models event timing while accounting for people or objects whose event has not yet been observed.

## Prerequisites

- Supervised learning, regression and classification.
- Probability, sampling, distributions and basic statistical inference.
- Feature preprocessing, cross-validation and leakage-safe workflows.
- Generalisation, evaluation and model selection.
- Introductory Python, NumPy, pandas and scikit-learn.

## Learning outcomes

By the end of this chapter, learners should be able to:

1. Explain posterior uncertainty in Bayesian regression and distinguish it from a guaranteed prediction interval.
2. Describe a Gaussian process as a probability distribution over functions and fit a small Gaussian process regressor.
3. Use labelled and unlabelled examples in a semi-supervised classifier while checking pseudo-label quality.
4. Design a pool-based active-learning loop under a fixed human-labelling budget.
5. Distinguish prediction from causal-effect estimation and explain confounding, overlap and censoring of treatment outcomes.
6. Analyse right-censored time-to-event data using Kaplan–Meier estimates and a Cox proportional-hazards model.
7. Select an advanced method by matching the method to the question, data, assumptions and operational constraints.

## Lesson sequence

| Lesson | Title | Core question |
|---|---|---|
| 1 | Bayesian Machine Learning and Predictive Uncertainty | How can a model express uncertainty about its prediction? |
| 2 | Gaussian Processes: Learning Functions with Uncertainty | How can we model a smooth relationship and its uncertainty over a small dataset? |
| 3 | Semi-Supervised Learning and Pseudo-Labels | Can unlabelled examples help when only a subset has labels? |
| 4 | Active Learning: Choosing Which Examples to Label | Which examples should a human label next? |
| 5 | Causal Machine Learning: Estimating Effects, Not Just Predictions | Did an intervention change the outcome? |
| 6 | Survival Analysis: Time-to-Event and Censoring | How do we model when an event happens when some event times are unknown? |
| 7 | Capstone: Select and Validate an Advanced Method | Can we choose a method whose assumptions fit the real question? |

## Important scope boundaries

- Chapter 8 already introduces support-vector machines and kernel classification. Lesson 2 focuses on Gaussian-process regression and its probabilistic function model, not a repeat of kernel SVMs.
- Chapter 9 already teaches bagging, random forests, Extra Trees, boosting, voting, stacking and hyperparameter search. This chapter does not teach another ensemble or model-search chapter.
- Chapter 10 covers probability calibration and conformal prediction. Bayesian posterior uncertainty and Gaussian-process predictive distributions are taught here as model-based uncertainty methods, not as replacements for calibration or conformal evaluation.
- Chapter 14 introduces positive–unlabelled data. Lesson 3 covers the broader semi-supervised setting where a labelled subset and an unlabelled pool are used together; it does not treat every unlabelled example as a negative.
- Chapter 15 bridges classical models and neural networks. This chapter focuses on specialised statistical and data-acquisition problems rather than repeating model-family comparisons.

## Capstone brief

Choose one real problem in which an advanced method is genuinely justified. Examples include a regression task with limited data and a need to quantify uncertainty, a classification task with many unlabelled examples, a costly labelling process, an intervention-effect question or a time-to-event dataset with censoring.

Submit a problem definition, data description, method assumptions, a credible baseline, a leakage-safe experiment, results, failure analysis and a decision memo explaining what the method can and cannot establish.

## Assessment evidence

- A clear statement of the statistical question.
- A method-selection rationale and baseline.
- A record of the key assumptions and how they were checked.
- A reproducible Python analysis with package versions and split definitions.
- An uncertainty, labelling, causal or time-to-event analysis appropriate to the selected method.
- Limitations and a plan for independent validation.

## Safety and interpretation

Predictions, treatment-effect estimates and survival curves can affect important decisions. Synthetic examples are for learning, not clinical, financial or operational recommendations. Causal claims require a defensible identification strategy; statistical adjustment alone cannot guarantee that all confounding has been removed. Human review and subject-matter oversight remain necessary for high-impact applications.
