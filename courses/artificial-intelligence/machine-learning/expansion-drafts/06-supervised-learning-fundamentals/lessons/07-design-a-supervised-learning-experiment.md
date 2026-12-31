---
lesson_id: MACHINE-LEARNING-EXP06-L07
title: "Design a Supervised Learning Experiment"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 7
tags: "experiment-design,problem-brief,supervised-learning,reproducibility"
---

# Design a Supervised Learning Experiment

## Why this matters

A machine-learning project can fail before anyone imports a Python library. The target may be ambiguous, the prediction time may be unclear, the features may include future information or the evaluation may not match the way the model will be used.

An experiment brief turns an idea into a sequence of decisions that can be reviewed, implemented and reproduced. It helps the team agree what success means before a model score creates pressure to accept a weak design.

## Learning objectives

By the end of this lesson, you should be able to:

- Translate a business or research question into a supervised-learning problem.
- Write the prediction unit, moment, event, horizon and label rule.
- Specify allowed and forbidden inputs.
- Choose a data split and evaluation plan that match the problem.
- Record the model candidate, objective, baseline reference and intended decision.
- Produce a reproducible experiment brief with risks and limitations.

## The experiment begins with a question

A useful supervised-learning experiment begins with a question that is narrow enough to answer.

Weak question:

> Can we use AI to improve deliveries?

This does not say what the system predicts, for whom, when, or what action follows.

A more testable question:

> Using information available when a parcel is dispatched, can we estimate whether that parcel will arrive after its promised delivery deadline, so that the operations team can prioritise a limited number of interventions?

This version identifies a prediction moment, a possible target and a decision. It still needs a precise target contract and a practical evaluation plan.

## The supervised experiment sequence

![A supervised experiment moves from problem definition to label and feature design, splitting, fitting, validation and final evaluation.](./07-supervised-experiment-sequence.svg)

A defensible sequence is:

1. Define the business or research question.
2. Specify the prediction unit, moment, target event and horizon.
3. Verify label sources and edge-case rules.
4. Select features available at the prediction moment.
5. Choose a split strategy that reflects future use.
6. Establish a simple baseline reference.
7. Fit candidate models on training data.
8. Compare choices using validation data or cross-validation.
9. Freeze the selected approach and evaluate it on final test data once.
10. Document limitations, deployment assumptions and the next review trigger.

This is a conceptual workflow, not a replacement for the detailed implementation lessons. Chapter 2 explains data splitting; Chapter 5 covers evaluation and leakage; Chapter 8, Lesson 2 explains preprocessing pipelines; Chapter 9, Lesson 1 explains baselines.

## Worked project brief — delivery delay at dispatch

### Problem statement

At dispatch, estimate whether a parcel will arrive after its promised delivery deadline. The operations team may use the estimate to prioritise a manual review or a customer update.

### Prediction contract

| Item | Agreed definition |
|---|---|
| Prediction unit | One parcel delivery |
| Prediction moment | Dispatch confirmation |
| Target event | Arrival after promised deadline |
| Horizon | Dispatch to promised deadline plus an approved grace period |
| Positive class | Late under the written label rule |
| Negative class | Arrived within the deadline |
| Unknown | In transit, outcome missing or event not verified |
| Cancelled | Excluded or handled by a separately approved rule |

The grace period and treatment of cancelled deliveries must come from the organisation's actual policy. They must not be invented to make a demonstration dataset easier.

### Feature eligibility

| Candidate field | Allowed? | Reason |
|---|---:|---|
| Dispatch hour | Yes | Known at the prediction moment |
| Route distance | Yes | Known if route is assigned before prediction |
| Destination region | Yes | Known at dispatch |
| Weather forecast issued before dispatch | Yes | Available information at the prediction moment |
| Prior delivery history | Conditional | Must include only events completed before the current dispatch |
| Actual arrival time | No | Created after the prediction |
| Actual delivery duration | No | Depends on the future outcome |
| Final late-status field | No | It is the target or a direct proxy |
| Customer review after delivery | No | Post-outcome information |

Eligibility is not permanent. If the prediction moment changes, the feature set must be reviewed again.

### Evaluation plan

The split must reflect how the service will encounter new parcels. If the intended task is to predict future deliveries, a chronological holdout may be more appropriate than a random split. If multiple parcels share customers, routes or depots, group relationships may also matter. The design should prevent related records from making the evaluation unrealistically easy.

A baseline is required before interpreting a candidate model score. The existing Chapter 9 lesson *Baselines First* explains how to choose a credible regression or classification reference. A model must be compared on the same held-out development data and with a metric that reflects the task.

The final test set should remain separate from repeated development choices. Once it is repeatedly consulted to alter the model, it no longer provides an untouched final estimate.

### Intended decision

The model should support an operations decision, not automatically cancel an order or penalise a customer. The team must decide how many orders can be reviewed, what probability or ranking rule is useful and what happens when the model is uncertain.

A threshold or capacity policy should be selected using validation data and operational cost information. It should be documented separately from the model's predicted probability.

## A reusable supervised experiment brief

Copy and complete this template before implementing a new supervised project.

### Experiment identity

- **Project name:**
- **Owner:**
- **Dataset/version:**
- **Date and code version:**
- **Intended users:**

### Problem definition

- **Question to answer:**
- **Prediction unit:**
- **Prediction moment:**
- **Target event:**
- **Target horizon:**
- **Label rule:**
- **Unknown, missing and excluded outcomes:**

### Input definition

- **Allowed features:**
- **Forbidden or post-outcome features:**
- **Feature availability evidence:**
- **Known data-quality limitations:**
- **Preprocessing decisions:**

### Experiment design

- **Task type:** regression / binary classification / multi-class / multi-label / other
- **Split strategy and reason:**
- **Baseline reference:**
- **Candidate model families:**
- **Training objective or loss:**
- **Validation metric(s) and reason:**
- **Final test plan:**
- **Random seed and environment record:**

### Decision and risk

- **What decision will use the prediction?**
- **What are the costs of different errors?**
- **Who can review or override an output?**
- **What groups or conditions may be poorly represented?**
- **What would make the model unsafe or unsuitable to use?**
- **When must the target, features or model be reviewed again?**

## Reproducibility is part of the experiment

A model score without context is difficult to reproduce or trust. Record at least:

- Version or identifier of the input data.
- Target definition and label guideline version.
- Feature list and transformation rules.
- Split method and random seed, where relevant.
- Model family and hyperparameters.
- Training objective and evaluation metrics.
- Software and library versions.
- Code revision and saved model identifier.
- Known limitations and review date.

The report should make it possible for another developer to understand what was trained and why. A random seed alone does not guarantee full reproducibility across every hardware, library or distributed environment, but recording it still helps repeat controlled experiments.

## Common reasons to stop before training

Pause and resolve the issue when:

- The target cannot be described in one unambiguous rule.
- The outcome is not yet mature for a required prediction horizon.
- Critical input data is created after the prediction moment.
- Training and test examples share entities in a way that makes the test unrealistically easy.
- The label source is known to be unreliable and there is no audit plan.
- The intended action is undefined, so a score has no clear operational meaning.
- The dataset does not represent the population or period in which the model will be used.

Stopping to improve the problem definition is not wasted effort. It prevents a technically correct model from answering the wrong question.

## Practice task — produce a churn experiment brief

A subscription provider wants to identify accounts at risk of cancelling within 30 days. Retention staff can contact only a limited number of accounts each day.

Prepare an experiment brief that includes:

1. Whether one row represents an account or an account-month.
2. When the prediction is made.
3. The precise definition of cancellation and the 30-day horizon.
4. How to treat suspended accounts and accounts with incomplete follow-up.
5. Which historical customer activity is available at prediction time.
6. Which cancellation or account-closure fields are forbidden inputs.
7. A split strategy that respects time and repeated accounts.
8. A simple baseline, candidate model families and validation metrics.
9. How the daily contact limit will affect the decision policy.
10. What fairness, privacy or operational review is needed before using the predictions.

**Answer guidance:** Many designs are possible. Choose one and justify it. If each account receives a monthly score, historical activity must be calculated as of each scoring date and the same account may appear in multiple periods. The evaluation must prevent future information and repeated-account overlap from overstating performance. A daily capacity limit suggests a ranking or top-K review policy, not necessarily a fixed 0.5 threshold.

![A supervised experiment moves from problem definition through fitting and validation to a final test.](./07-supervised-experiment-sequence.svg)

![An experiment brief records the problem, target, inputs, model and evaluation plan.](./07-experiment-brief-canvas.svg)

## Knowledge check

1. Why is “use AI to improve deliveries” too vague for an experiment?
2. What must be defined before constructing the target?
3. Why should candidate models be compared on the same validation design?
4. What makes a final test set no longer untouched?
5. Why should the intended operational action be recorded before model development?

## Summary

A good supervised experiment begins with a clearly framed question and a target contract. It documents feature availability, label reliability, split design, baseline, candidate models, objective, evaluation, intended action and known risks. This discipline makes model development easier to review and harder to misinterpret.

## Glossary

- **Experiment brief:** a written plan describing a predictive task and how it will be evaluated.
- **Baseline:** a credible simple reference method for comparison.
- **Validation:** development-stage evaluation used to compare approaches.
- **Final test:** held-back evaluation used after development choices are complete.
- **Top-K policy:** a decision policy that selects a fixed number of highest-ranked cases.
- **Reproducibility:** ability to understand and repeat an experiment using recorded data, code and configuration.

## Further reading

- scikit-learn — Model selection and evaluation: https://scikit-learn.org/stable/model_selection.html
- Google ML Crash Course — Framing: https://developers.google.com/machine-learning/crash-course/framing
- scikit-learn — Common pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
