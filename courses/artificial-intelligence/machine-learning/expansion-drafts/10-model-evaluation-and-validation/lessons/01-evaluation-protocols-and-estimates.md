---
lesson_id: MACHINE-LEARNING-EXP10-L01
title: "Evaluation Protocols and Performance Estimates"
chapter_id: MACHINE-LEARNING-EXP10
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 1
tags: "evaluation-protocol,population,estimand,holdout,metrics"
---

# Evaluation Protocols and Performance Estimates

## Why this matters

A delivery company says its model predicts arrival times with an average error of 12 minutes. The number is incomplete. Was the test set drawn from the same week as training? Were repeated orders from one customer split across both sets? Does the claim apply to one city or every city? Was the test set used repeatedly while choosing the model?

A metric is evidence about a particular sample and evaluation design. It does not automatically describe every future setting. This lesson turns evaluation from a final code cell into a planned experiment.

## Learning objectives

- Define a prediction contract and evaluation population.
- Explain the idea of an estimand.
- Choose a split strategy from the way future predictions will arrive.
- Pre-specify a primary metric and supporting metrics.
- Separate model development from final evidence collection.
- Report sample size and limitations without overstating a score.

## Define the prediction contract

Before fitting a model, record:

1. **Unit of prediction:** What does one row represent: a patient, transaction, image, customer-month or machine-day?
2. **Target:** What outcome is predicted, in what units and over what horizon?
3. **Prediction moment:** At what exact point must the prediction be made?
4. **Eligible population:** Which people, devices, locations or events are in scope?
5. **Available inputs:** Which values are genuinely known at prediction time?
6. **Action:** What will a person or system do with the output?

This prevents testing a model on a convenient dataset that does not represent its intended use.

![A prediction contract connects the unit, target, prediction moment, population, inputs and action.](./01-prediction-contract.svg)

## What does a score estimate?

Suppose a classifier achieves 0.91 accuracy on a held-out sample. The observed number is the accuracy of that fitted model on those particular records. We hope it provides evidence about future examples from a target population.

An **estimand** is the quantity an evaluation is trying to estimate. For example: expected mean absolute error for future orders dispatched from the North region during the next quarter. Defining it makes the evaluation question concrete.

The estimate depends on assumptions. If test records are independent and representative of future examples, the score may be informative. If they contain duplicate entities or come from a different time period, the number may answer another question.

## Match the split to future use

| Intended prediction | Evaluation design to consider |
|---|---|
| New independent rows from the same process | Random holdout or shuffled cross-validation |
| New customers or patients | Group-aware split by customer or patient |
| Future events | Chronological split or rolling-origin evaluation |
| New hospitals, branches or devices | Hold out sites or devices |
| Rare positive outcomes | Stratification, while preserving group/time constraints |

The original course teaches k-fold and stratified k-fold and explains group/time leakage. The key here is to choose the design from the deployment question, not from whichever split gives the highest score.

## Pre-specify metrics

Choose a primary metric before inspecting final test results. Add supporting metrics to reveal important failure modes.

- Regression: MAE as a primary measure in target units, with RMSE and residual analysis as supporting evidence.
- Rare-event classification: average precision or recall at a fixed review capacity, with precision and false-alert volume as supporting evidence.
- Probability-based decisions: log loss or Brier score plus a calibration analysis.
- Safety-sensitive use: class-specific errors, subgroup slices and explicit error-cost assumptions.

Do not list ten metrics and then highlight whichever looks most impressive. Explain which decision each metric informs.

## A reproducible protocol

~~~text
Prediction question:
Unit of prediction:
Target and horizon:
Prediction moment:
Target population:
Allowed input features:
Split design and rationale:
Primary metric:
Supporting metrics:
Model-selection procedure:
Final test access rule:
Subgroup analyses:
Uncertainty method:
Known exclusions and limitations:
~~~

![The evaluation protocol fixes the question and metric before development, then isolates final testing.](./01-evaluation-evidence-flow.svg)

## Example: make assumptions visible

~~~python
protocol = {
    "question": "Predict whether a service request will breach its deadline",
    "unit": "one service request",
    "prediction_moment": "when the request is first accepted",
    "population": "requests from participating service centres",
    "split": "chronological holdout by request creation date",
    "primary_metric": "average precision",
    "supporting_metrics": ["precision at review capacity", "recall", "Brier score"],
    "test_rule": "open final holdout once after model and policy are fixed",
}
for key, value in protocol.items():
    print(f"{key}: {value}")
~~~

This dictionary is not a statistical method; it is a lightweight way to make assumptions reviewable. A real project should also record dataset version, date range, exclusions, code revision and library versions.

## Avoid false precision

A score such as 0.9137 may look more certain than 0.91, but decimal places do not remove sampling uncertainty. Test sample size, number of positive cases, dependence between observations and sampling design all affect how much confidence is justified. Later lessons introduce bootstrap intervals and subgroup counts.

## Practical exercise

Choose a prediction problem such as late delivery, equipment failure or image classification. Write a prediction contract and evaluation protocol. Explain what one row represents, when the prediction is made, which features exist at that moment, which future population the score should represent, why the split matches that population, and which metric is primary.

### Answer guidance

A good protocol defines a specific prediction moment and future population. If several rows belong to one person or machine, consider a group boundary. If the task is forecasting, use future periods for evaluation. The primary metric should represent the operational objective, with supporting measures to expose trade-offs.

## Common mistakes

- Treating a test score as a property of a model independent of the test population.
- Randomly splitting repeated entities when the goal is new-entity generalisation.
- Using features only known after the prediction moment.
- Selecting the primary metric after seeing the test results.
- Reporting many decimal places without sample size or uncertainty.
- Repeatedly consulting the final test set during development.

## Summary

Evaluation begins with a prediction contract and a clearly defined population. A score estimates performance under a particular sampling and split design; it does not automatically generalise to every future setting. Match the split to the intended prediction process, pre-specify metrics and protect the final test set.

## Key terminology

- **Prediction contract:** Description of unit, target, prediction moment, population and allowed inputs.
- **Estimand:** Population quantity an evaluation seeks to estimate.
- **Evaluation protocol:** Pre-defined plan for splitting data, selecting metrics and reporting results.
- **Final holdout:** Data reserved for evaluation after development decisions are fixed.
- **External validity:** How well evidence applies beyond the sample and setting studied.

## Knowledge check

1. Why is a score incomplete without a description of the test population?
2. What is an estimand?
3. When should group-aware splitting be considered?
4. Why choose the primary metric before final testing?
5. What is the difference between a metric and an evaluation protocol?

**Answers:** 1. The score describes the evaluated sample and may not represent the intended future population. 2. The population quantity being estimated. 3. When rows belong to the same entity and new-entity performance is the goal. 4. To avoid choosing a metric based on the result. 5. A metric measures performance; a protocol defines the experiment and evidence rules.

## Further reading

- Scikit-learn, [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- Scikit-learn, [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
