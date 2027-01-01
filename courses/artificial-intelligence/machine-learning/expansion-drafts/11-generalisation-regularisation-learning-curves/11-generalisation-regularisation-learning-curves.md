---
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
title: "Generalisation, Regularisation and Learning Curves"
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 330
order: 11
tags: "generalisation,bias-variance,learning-curves,validation-curves,regularisation,model-stability"
---

# Chapter 11 — Generalisation, Regularisation and Learning Curves

## Why this chapter matters

A model can look excellent while it is being trained and still disappoint when new examples arrive. The challenge is not merely to make the training score larger or smaller. It is to understand what the available evidence says about the model's ability to learn patterns that repeat beyond its training sample.

In earlier chapters, you saw the first signs of underfitting and overfitting. You trained algorithms with different levels of flexibility, compared models with metrics, and learned why validation and test data must be kept separate. This chapter turns those ideas into a practical diagnostic method.

You will learn to ask four connected questions:

1. **How well might the model generalise?** Compare training and validation behaviour without confusing either score with certainty about the future.
2. **What kind of error dominates?** Separate systematic misspecification, sample sensitivity and noise that the available inputs cannot explain.
3. **Would more data or a different capacity help?** Use learning curves and validation curves to investigate instead of guessing.
4. **Is the fitted solution stable?** Check whether a small change in the training sample changes predictions or learned patterns substantially.

The aim is not to find the most complicated model or the smallest training error. It is to build a model whose performance and behaviour are defensible for the intended task.

## Learning objectives

By the end of this chapter, you should be able to:

- Define generalisation, generalisation gap, model capacity, bias, variance and irreducible noise.
- Explain why a single training or validation score is incomplete evidence.
- Describe the bias–variance–noise decomposition for squared prediction error at a conceptual level.
- Generate learning curves with cross-validation and interpret their training and validation trends.
- Generate validation curves by varying a model-complexity setting while holding the rest of the experiment fixed.
- Compare explicit penalties, structural constraints and early stopping as ways to discourage unnecessary complexity.
- Assess how sensitive fitted predictions or selected patterns are to changes in the training sample.
- Choose a next experiment that is consistent with the evidence and does not use the final test set for repeated tuning.

## Prerequisites

You should already understand the following ideas:

- Features, targets, training data, validation data and a final test set.
- Regression and classification as different prediction tasks.
- A model's parameters versus hyperparameters.
- Basic losses and metrics, including mean absolute error and mean squared error.
- Underfitting and overfitting at an introductory level.
- A scikit-learn estimator, a pipeline and the purpose of cross-validation.

Revisit Chapter 3, Lesson 4 for the first explanation of underfitting and overfitting; Chapter 7 for regression algorithms and regularised linear regression; Chapter 9 for ensemble models and hyperparameter search; and Chapter 10 for reliable evaluation and uncertainty.

## Chapter roadmap

| Lesson | What you will learn |
|---:|---|
| 1. Generalisation: Beyond the Training Score | The difference between fitting known examples and performing on future examples; the generalisation gap; assumptions behind validation evidence. |
| 2. Bias, Variance and Irreducible Noise | Why a model can be systematically wrong, sample-sensitive or limited by noisy outcomes. |
| 3. Learning Curves: Does More Data Help? | How training and validation scores behave as the number of training examples grows. |
| 4. Validation Curves: Is the Model Too Simple or Too Flexible? | How a controlled change in model capacity affects the training and validation scores. |
| 5. Regularisation: Penalising Unnecessary Complexity | How penalties and structural constraints limit fitted complexity, and why they must be interpreted in context. |
| 6. Model Stability: Would a Different Sample Teach the Same Thing? | How to examine prediction and pattern stability across repeated training samples. |
| 7. A Generalisation Diagnostic Playbook | How to turn evidence into a responsible next experiment and a concise technical report. |

## Chapter project: diagnose a model before changing it

Use one reproducible regression dataset to complete a generalisation investigation. Define the prediction task, create a development partition and a final holdout before model comparison, and keep the final holdout untouched while diagnosing.

Your report must include:

1. A concise statement of the prediction task and the data-generating assumptions.
2. A baseline and a candidate model.
3. Training and validation evidence with the selected metric clearly identified.
4. A learning curve and a validation curve, each labelled with what changed and what stayed fixed.
5. A written bias/variance diagnosis supported by the observed patterns.
6. A regularisation or complexity-control experiment with a reason for the chosen range.
7. A stability check using repeated training samples, with its limitations explained.
8. One recommended next action and at least one plausible alternative.
9. A record confirming that the final test partition was not used to choose the model or its settings.

### Assessment

The project is marked out of 100:

| Component | Points |
|---|---:|
| Prediction question, data split and leakage controls | 10 |
| Correct explanation of generalisation and the generalisation gap | 10 |
| Bias–variance–noise interpretation | 15 |
| Learning curve construction and interpretation | 15 |
| Validation curve construction and interpretation | 15 |
| Regularisation and capacity-control reasoning | 10 |
| Stability analysis and its limitations | 10 |
| Evidence-based next action and reproducible report | 10 |
| Clear communication, labels and terminology | 5 |
| **Total** | **100** |

A strong report does not merely state that one model is better. It explains what the evidence supports, what remains uncertain and what experiment should happen next.

## Key terminology preview

- **Generalisation:** the ability to make useful predictions on examples not used to fit the model.
- **Generalisation gap:** the difference between training performance and an estimate of performance on unseen examples, expressed using a consistent metric.
- **Bias:** systematic error caused by a model or learning procedure that cannot represent the relevant pattern well.
- **Variance:** sensitivity of a fitted model to the particular training sample.
- **Irreducible noise:** variation in outcomes that cannot be explained by the available inputs under the assumed prediction setup.
- **Learning curve:** a plot showing how model performance changes as the training-set size changes.
- **Validation curve:** a plot showing how training and validation performance change as a selected hyperparameter changes.
- **Regularisation:** a modelling preference or constraint that discourages unnecessarily complex fitted solutions.
- **Stability:** the degree to which predictions or learned patterns remain similar when the training sample changes.

## Further reading

- Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani and Jonathan Taylor, *An Introduction to Statistical Learning*, especially the chapters on resampling, linear model selection and tree-based methods: https://www.statlearning.com/
- scikit-learn, Learning curve: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.learning_curve.html
- scikit-learn, Validation curve: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.validation_curve.html
- scikit-learn, Model complexity and validation: https://scikit-learn.org/stable/auto_examples/model_selection/plot_validation_curve.html
- scikit-learn, Decision trees and complexity pruning: https://scikit-learn.org/stable/modules/tree.html

## Chapter status

This is a complete learner-facing review draft in the expansion area. It is not yet a canonical course chapter and is not published on the CodeMastery website.
