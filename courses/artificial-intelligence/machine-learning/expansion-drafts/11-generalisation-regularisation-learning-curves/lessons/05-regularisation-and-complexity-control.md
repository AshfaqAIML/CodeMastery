---
lesson_id: MACHINE-LEARNING-EXP11-L05
title: "Regularisation: Penalising Unnecessary Complexity"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 5
tags: "regularisation,complexity-control,penalty,early-stopping,model-capacity"
---

# Regularisation: Penalising Unnecessary Complexity

## Why this matters

Imagine two explanations for the same set of observations. One is short and captures the main relationship. The other uses many adjustments to explain every small detail in the sample. The longer explanation may fit the known examples slightly better, but it may also be harder to trust on new examples.

In machine learning, **regularisation** expresses a preference for fitted solutions that avoid unnecessary complexity. It is one way to manage the balance between fitting the training data and keeping the learned solution controlled.

You have already learned Ridge, Lasso and Elastic Net in Chapter 7. This lesson does not repeat how to fit those estimators. Instead, it connects regularisation to a broader principle shared by several model families.

![Regularisation adds a complexity term to the data-fitting objective.](./05-fit-plus-complexity-penalty.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain regularisation as a preference or constraint on model complexity.
- Describe the general form of a data-loss-plus-penalty objective.
- Distinguish explicit penalties from structural complexity controls.
- Recognise early stopping as a possible form of implicit regularisation.
- Explain why regularisation strength and feature scaling matter.
- Avoid treating a penalty setting as a universal measure of model simplicity.

## Prerequisites

You should understand loss functions, model parameters, hyperparameters, model capacity and the bias–variance idea. Chapter 7, Lesson 2 covers Ridge, Lasso and Elastic Net in detail; use it for estimator-specific fitting instructions.

## Fit the data and control complexity

A model is usually trained to reduce a loss on its training examples. A regularised objective adds another term:

`Objective = data-fitting loss + λ × complexity penalty`

Here:

- **Data-fitting loss** measures the model's errors on the training examples.
- **Complexity penalty** measures some property of the fitted solution that the method is designed to discourage.
- **λ (lambda)** controls the strength of the penalty in the objective.

With a very small penalty, the fitting procedure focuses more strongly on the data loss. With a larger penalty, the procedure accepts more data error when doing so reduces the penalised complexity measure. The best balance depends on the task, data, model family and metric.

This is a general pattern, not one formula that every algorithm implements in the same way.

## Different model families control complexity differently

| Model family | Example control | What it discourages or limits |
|---|---|---|
| Linear models | L1 or L2 coefficient penalty | Large coefficient values; L1 can produce zero coefficients |
| Decision trees | Maximum depth, minimum leaf size or pruning | Very detailed partitions supported by few examples |
| Support vector machines | Margin/penalty settings such as C | Different balances between margin size and training violations |
| Gradient boosting | Small learning rate, shallow component learners or early stopping | Rapid accumulation of overly detailed corrections |
| Neural networks | Weight penalties, dropout or early stopping | Different forms of excessive reliance on fitted parameters or training progress |

The controls are not numerically interchangeable. A Ridge alpha of 2 and a tree depth of 2 do not represent the same amount of complexity. Even the same-named setting can behave differently across libraries and loss normalisations.

![Different model families use different controls to restrict fitted complexity.](./05-model-family-complexity-controls.svg)

## Explicit penalties and structural constraints

An **explicit penalty** adds a mathematical term to the objective. Ridge uses a squared-coefficient penalty, while Lasso uses an absolute-coefficient penalty. Chapter 7 explains their coefficient behaviour and practical comparison.

A **structural constraint** restricts what the model is allowed to represent. A tree with a low maximum depth cannot create an unlimited number of split levels. A minimum leaf size prevents a leaf from being supported by only a tiny number of training examples.

These controls can reduce variance, but they may also increase bias if they are too restrictive. The aim is not to make every model as simple as possible. It is to avoid complexity that does not improve useful performance on unseen examples.

## Early stopping as implicit regularisation

Some models are trained in stages. As training continues, the fitted model may become more detailed. A validation measure can be monitored and training stopped when additional stages no longer improve the selected criterion.

**Early stopping** can act as a form of implicit regularisation because the model is not allowed to continue fitting indefinitely. It must be applied with a proper validation process; repeatedly checking the final test set defeats its purpose.

You already encountered early stopping in Chapter 6's neural-network lesson and Chapter 7's gradient-boosting lesson. Revisit those implementations for code. The transferable idea is that training duration itself can control how much the model learns from the sample.

## A small objective comparison

The next snippet uses two illustrative candidate solutions. Their data losses and penalty values are supplied as example numbers; they are not fitted on a real dataset. The purpose is to see how changing lambda changes the balance.

~~~python
candidates = {
    "solution A": {"data_loss": 9.0, "coefficients": [3.8, -0.1, 0.05]},
    "solution B": {"data_loss": 9.7, "coefficients": [3.2, 0.0, 0.0]},
}

def objective(data_loss, coefficients, strength, penalty="l2"):
    if penalty == "l2":
        complexity = sum(value**2 for value in coefficients)
    elif penalty == "l1":
        complexity = sum(abs(value) for value in coefficients)
    else:
        raise ValueError("penalty must be 'l1' or 'l2'")

    return data_loss + strength * complexity

for strength in [0.05, 0.20]:
    print(f"lambda = {strength}")
    for name, candidate in candidates.items():
        score = objective(
            candidate["data_loss"],
            candidate["coefficients"],
            strength,
            penalty="l2",
        )
        print(f"  {name}: penalised objective = {score:.3f}")
~~~

At a small penalty strength, solution A may be preferred because its data loss is lower. With a stronger penalty, solution B may become preferable because its coefficients have a smaller squared magnitude, even though its data loss is slightly higher.

This is a teaching illustration. In real model fitting, the algorithm searches for parameters using its objective; you do not normally choose coefficient vectors by hand.

## Why scaling and penalty strength matter

A coefficient penalty depends on the numerical scale of the coefficients. If one input feature is measured in metres and another in millimetres, equal-sized real-world changes can have very different numerical representations. A penalty can therefore affect them differently.

For methods that penalise coefficients, scale numerical inputs using a leakage-safe pipeline as taught in Chapter 8. Do not fit a scaler on the full dataset before cross-validation.

Also remember:

- A stronger penalty is not always better.
- A zero coefficient does not prove that a feature has no real-world relationship with the target.
- Correlated features can make individual coefficient interpretations unstable.
- Penalty strength should be selected inside development data.
- A penalty can reduce complexity but cannot repair a wrongly defined target or a missing critical input.

## Exercise

A model's validation error is lowest at a moderate regularisation strength. At a much stronger setting, training and validation errors both become high. At a very weak setting, training error is extremely low while validation error is higher.

1. What might the very weak setting indicate?
2. What might the very strong setting indicate?
3. Why can the moderate setting be preferable?
4. Why should the value of lambda not be compared directly with a tree's maximum depth?

### Answer guidance

The weak setting may allow the model to fit sample-specific detail, producing a large training/validation gap. The strong setting may restrict the model too much and increase bias. A moderate value may balance fit and complexity. Lambda and maximum depth control different things and are measured on different scales.

## Common mistakes

- **Thinking regularisation always improves performance.** A penalty can be too strong or inappropriate for the model.
- **Comparing settings across different algorithms by their numbers.** Their meanings and scales differ.
- **Forgetting input scaling.** Coefficient penalties can be affected by feature units.
- **Treating an L1 zero coefficient as proof of no relationship.** It is a result of the fitted penalised solution.
- **Using the final test set to choose penalty strength.** Use development validation evidence.
- **Assuming regularisation removes all risk.** It cannot fix data leakage, poor labels or a wrong prediction question.

## Summary

Regularisation adds a preference for controlled fitted solutions. It may appear as an explicit mathematical penalty, a structural constraint or an early-stopping rule. Different model families use different controls, and their numerical settings are not directly comparable. The right level is selected using development evidence, a suitable metric and an honest validation design.

## Key terminology

- **Regularisation:** a method that discourages or restricts unnecessary fitted complexity.
- **Penalty:** a term added to the fitting objective to discourage a chosen property.
- **Penalty strength:** the value controlling how strongly the penalty affects the objective.
- **Structural constraint:** a rule that limits the model structure, such as maximum tree depth.
- **Early stopping:** ending iterative training based on a monitored criterion.
- **Implicit regularisation:** a training procedure or design choice that limits effective complexity without adding one explicit penalty term.

## Knowledge check

1. What is the purpose of adding a complexity penalty?
2. Why are Ridge alpha and tree maximum depth not comparable as numbers?
3. What is one example of a structural complexity constraint?
4. Why can strong regularisation cause underfitting?
5. Why must learned preprocessing be fitted inside cross-validation?

### Answers

1. To balance data fit against a chosen measure of model complexity.
2. They control different properties on different scales.
3. Maximum tree depth or minimum samples per leaf.
4. The model may become too restricted to represent useful patterns.
5. So validation-fold information does not influence the fitted transformation.

## Further reading

- scikit-learn, Linear models and regularisation: https://scikit-learn.org/stable/modules/linear_model.html
- scikit-learn, Decision-tree complexity and pruning: https://scikit-learn.org/stable/modules/tree.html
- Chapter 7 — Regression Algorithms, Lesson 2.
