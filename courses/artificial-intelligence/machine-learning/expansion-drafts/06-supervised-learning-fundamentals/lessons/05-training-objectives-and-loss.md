---
lesson_id: MACHINE-LEARNING-EXP06-L05
title: "Training Objectives and Loss"
chapter_id: MACHINE-LEARNING-EXP06
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 5
tags: "loss-function,objective,empirical-risk,optimisation,metrics"
---

# Training Objectives and Loss

## Why this matters

Imagine two delivery forecasts. One is usually very close but occasionally misses by a large amount. The other is slightly inaccurate on nearly every order but rarely makes a very large mistake. Which is better?

The answer depends on what the team wants to avoid. A training procedure needs a mathematical rule for how mistakes are penalised. That rule is part of the **training objective**. A project also needs measures for reporting how well predictions work. Those measures do not always have to be identical.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the role of a loss function during model fitting.
- Describe empirical risk as an aggregate of training losses.
- Distinguish a training objective from a reporting metric.
- Explain why different tasks and error costs may need different loss functions.
- Recognise that a model can optimise its objective and still be unsuitable for a business decision.
- Describe regularisation as an additional preference for some model solutions.

## What is a loss function?

A **loss function** assigns a penalty to the difference between a model's prediction and the known target. It gives the fitting procedure a consistent signal about which predictions are more or less acceptable under the chosen objective.

For one example, the model produces a prediction and the known label provides the reference outcome. The loss evaluates the prediction against that outcome.

A training process normally needs to combine losses across many training examples. One common idea is to calculate an average penalty across the observed examples. This aggregate is often called **empirical risk**.

`Empirical risk = average training loss across examples`

The precise formula depends on the task and model. The important idea is that fitting tries to find model parameters that make the chosen objective smaller.

![Training examples produce predictions; a loss compares them with known targets and contributes to an aggregate objective.](./05-training-objective-flow.svg)

## Different tasks need different loss ideas

A numerical prediction and a class prediction are not the same problem. Their losses should reflect the type of output.

For regression, common loss choices include:

- **Squared error:** gives disproportionately large penalties to large misses.
- **Absolute error:** penalises the size of a miss in direct proportion to its absolute magnitude.
- **Huber loss:** behaves quadratically for small errors and more like absolute error for larger errors.

The existing Chapter 3 lesson *Squared Error and What Minimising It Means* explains residuals, squared error, MSE, RMSE and MAE in detail. This chapter uses those ideas to understand the general purpose of an objective; it does not repeat the calculations.

For classification, loss functions compare predicted class scores or probabilities with the known class. A common choice for probabilistic classification is **log loss**, which penalises confident predictions that assign very low probability to the true class. The exact details depend on the classification setup.

The goal is not to memorise every loss at this stage. The goal is to recognise that the training objective must match the kind of prediction and the consequences of different errors.

## Loss and evaluation metric are not identical

A **training loss** guides the fitting procedure. An **evaluation metric** summarises how a model performs for a chosen purpose.

For example:

- A classification model may be fitted using log loss.
- The project may report recall because missing a true positive case is costly.
- A business may also report the number of cases sent for manual review.
- The final decision may depend on cost, capacity or safety limits, not one score alone.

The loss and the metric can differ because they answer different questions.

| Question | Training loss | Evaluation metric |
|---|---|---|
| Main role | Guide fitting | Describe performance |
| Used during parameter learning? | Usually yes | Not necessarily |
| Can be chosen for business interpretation? | It should reflect task needs but must be optimisable | Often chosen for operational meaning |
| Example | Log loss | Recall at an agreed threshold |

A metric may also guide model selection. When it does, calculate it using validation data or cross-validation, not the final test data repeatedly.

## Error costs can be asymmetric

Suppose a model predicts whether a delivery will be late. Two mistakes are possible:

- **False alarm:** predict late, but it arrives on time.
- **Missed delay:** predict on time, but it arrives late.

The costs may differ. A false alarm could trigger an unnecessary notification, while a missed delay could cause a customer complaint or a missed service-level agreement.

A single generic score may hide this difference. The team should discuss the action and the cost of each error before choosing its loss, metric and decision threshold.

![A prediction error can have different consequences depending on whether the model raises a false alarm or misses a real event.](./05-error-costs-matrix.svg)

The cost is not automatically encoded in the target label. It may enter through a weighted loss, a threshold decision, a ranking policy or the operational process. These are related but distinct design choices.

## A small cost illustration

Consider a simplified operation that assigns a penalty to two kinds of mistakes:

~~~python
# Illustrative business costs, not universal values.
false_alarm_cost = 2
missed_delay_cost = 12

predictions = [
    ("Order A", "on_time", "late"),
    ("Order B", "late", "on_time"),
    ("Order C", "late", "late"),
    ("Order D", "on_time", "on_time"),
]

total_cost = 0

for name, actual, predicted in predictions:
    if actual == "late" and predicted == "on_time":
        cost = missed_delay_cost
    elif actual == "on_time" and predicted == "late":
        cost = false_alarm_cost
    else:
        cost = 0

    total_cost += cost
    print(name, "cost:", cost)

print("Total illustrative cost:", total_cost)
~~~

This code is not a machine-learning loss implementation. It demonstrates why the business may care about error types differently. The actual costs must be estimated with the people who operate the process.

## Regularisation: prefer useful simplicity

Some models can represent very complicated patterns. A training objective may include an extra penalty that discourages unnecessarily large or complex parameter values. This idea is called **regularisation**.

Regularisation can help prevent a model from fitting accidental patterns in its training examples. It expresses a preference among candidate solutions: fit the data, but avoid some forms of complexity.

Regularisation is not the same as choosing a lower evaluation score, and it does not guarantee that a model will generalise. The course will examine it in more detail in the later generalisation and regularisation chapter.

## What happens when the objective is poorly chosen?

A model can faithfully optimise an objective that does not match the real need.

Examples:

- Optimising average error may hide a small group with very large errors.
- Maximising accuracy may reward a model that ignores a rare but important class.
- Penalising all errors equally may be wrong when false negatives and false positives have different consequences.
- Optimising a training objective may reward a proxy pattern that disappears in a new population.

This is why the team must connect the prediction task, loss, metric and decision policy.

## Practice exercise — choose the objective conversation

A hospital scheduling team wants to predict appointment no-shows. A missed appointment wastes a slot, but incorrectly flagging a patient may lead to an unnecessary reminder or penalty.

Write down:

1. Which mistake could be more costly and why?
2. Which metric would help reveal missed no-shows?
3. Why might accuracy alone be insufficient?
4. What operational policy could use a predicted probability?
5. What information is needed before assigning numerical costs?

**Answer guidance:** The team must consult operational and patient-care stakeholders. Recall may help describe how many actual no-shows are detected, while precision describes how many flagged appointments truly result in a no-show. The costs and policy should not be invented by the model developer. Accuracy alone can hide poor performance on an uncommon class.

![Training losses are aggregated into an objective that guides the fitting procedure.](./05-training-objective-flow.svg)

![False positives and false negatives may have different operational costs.](./05-error-costs-matrix.svg)

## Knowledge check

1. What does a loss function measure?
2. What is empirical risk?
3. How does a training loss differ from an evaluation metric?
4. Why might a false negative and false positive have different costs?
5. What does regularisation add to a training objective?

## Summary

A training objective gives the fitting procedure a rule for comparing model mistakes. The aggregate of training losses is often called empirical risk. Evaluation metrics describe performance from a chosen perspective, and operational decisions may need additional cost information. A model that optimises its loss is not automatically useful; the objective and evaluation must reflect the task.

## Glossary

- **Loss function:** rule assigning a penalty to a prediction error.
- **Empirical risk:** aggregate training loss over the observed training examples.
- **Training objective:** quantity the fitting procedure is designed to optimise.
- **Evaluation metric:** measure used to describe or compare predictive performance.
- **False positive:** predicted positive when the true label is negative.
- **False negative:** predicted negative when the true label is positive.
- **Regularisation:** an additional penalty or constraint that discourages certain forms of model complexity.

## Further reading

- scikit-learn — Model evaluation: https://scikit-learn.org/stable/model_evaluation.html
- scikit-learn — Loss functions and scoring: https://scikit-learn.org/stable/modules/model_evaluation.html
- Google ML Crash Course — Classification: https://developers.google.com/machine-learning/crash-course/classification
