---
lesson_id: MACHINE-LEARNING-EXP17-L01
title: "What Explainability Can and Cannot Tell Us"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 1
tags: "explainable-ai,interpretability,global-explanations,local-explanations,model-transparency"
---

# What Explainability Can and Cannot Tell Us

## Why this matters

A model can predict accurately and still be difficult to trust. A loan-risk model might rely on an unexpected proxy. A medical triage model might perform well on one hospital's data but use image markings that happen to correlate with a diagnosis. A demand forecast might be strongly influenced by a feature that changes after deployment.

Explainability is the set of methods used to make some aspect of a model's behaviour easier to inspect. It helps people ask better questions about a prediction, model, dataset or workflow. It does not automatically make a model correct, fair, causal or safe.

The aim of this lesson is to choose an explanation that answers a specific question, rather than to produce a colourful plot and assume the model has been understood.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish interpretability from post-hoc explainability.
- Separate global explanations from local explanations.
- Match explanation methods to the question being asked.
- Explain fidelity, stability and scope in plain language.
- Identify common ways an explanation can mislead.
- State what an explanation does not establish.

## Prerequisites

You should understand supervised learning, held-out evaluation, features, predictions and basic model families. Chapter 10's subgroup evaluation is useful background for reading performance evidence.

## The question comes before the method

Start by writing the question in one sentence. Examples include:

- **Model-level:** Which input variables does this fitted model rely on across the evaluated population?
- **Prediction-level:** Which input changes most influenced this one prediction?
- **Behaviour-level:** How does the prediction change as one feature moves through a meaningful range?
- **Example-level:** Which real cases are most similar to this case, and how did their outcomes differ?
- **Recourse-level:** What feasible changes could alter the decision, and what constraints apply?

These questions are not interchangeable. A global ranking cannot explain every individual prediction. A local explanation near one record does not describe the entire model. A counterfactual is not a feature-importance ranking.

![Different explainability questions require different evidence, not one universal plot.](./01-explainability-question-map.svg)

## Interpretable models and post-hoc explanations

An **intrinsically interpretable model** has a structure that can be examined directly for the task at hand. Examples include a small decision tree, a sparse linear model or a short rule list. Interpretability is relative to the audience and model complexity: a linear model with thousands of strongly correlated features is not automatically easy to understand.

A **post-hoc explanation** is produced after a model has been trained. It describes selected aspects of the fitted model without changing its internal structure. Examples include permutation feature importance, SHAP attributions, local surrogate explanations and counterfactual methods.

The distinction matters because a post-hoc explanation can simplify or approximate a complicated model. It is evidence about selected behaviour, not a transparent view of every internal computation.

![An intrinsic model exposes a readable structure, while a post-hoc method analyses a fitted model from the outside.](./01-intrinsic-vs-posthoc.svg)

## Global and local explanations

A **global explanation** describes behaviour over a reference population. It may summarise average feature contributions, response curves or overall feature reliance.

A **local explanation** describes one prediction or a small neighbourhood around it. It may identify features that moved a prediction above or below a baseline, or approximate the model near one record.

A global average can hide important subgroups. A local explanation can be unstable when a tiny change to the input or reference data changes the result. Use the explanation scope that matches the decision being reviewed, and report the population or neighbourhood to which it applies.

## Three quality questions

Before using an explanation, ask:

1. **Fidelity:** Does the explanation accurately describe the original model for the cases and region it claims to cover? A simple surrogate may be understandable but inaccurate.
2. **Stability:** Do small, unimportant changes in the input or sampling procedure produce radically different explanations? Unstable explanations should not be treated as dependable evidence.
3. **Usefulness:** Can the intended reviewer understand the explanation and use it to investigate an error, communicate a decision or identify a limitation?

Also record the reference population, model version, feature transformations, explanation method and parameters. Without these, a plot may not be reproducible.

## A small example: directly inspect a linear model

For a linear classifier, the fitted coefficients expose the direction and strength of each feature's contribution on the model's input scale. The code below standardises numeric features inside a pipeline, fits a logistic regression model and prints its coefficients.

Install the required packages:

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=1200,
    n_features=5,
    n_informative=3,
    n_redundant=1,
    class_sep=1.0,
    random_state=17,
)
feature_names = [
    "account_age",
    "monthly_activity",
    "support_contacts",
    "payment_delay",
    "usage_change",
]

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=2000, random_state=17),
)
model.fit(X, y)

classifier = model.named_steps["logisticregression"]
for name, coefficient in zip(feature_names, classifier.coef_[0]):
    print(f"{name:20s} {coefficient:+.3f}")

print("Intercept:", round(float(classifier.intercept_[0]), 3))
```

A positive coefficient raises the model's log-odds for class 1 when the feature increases and the other model inputs are held fixed. A negative coefficient lowers them. Because the features are standardised, a one-unit change corresponds to one training-set standard deviation before the classifier.

Do not read a coefficient as a causal effect. Strong correlation between features can make individual coefficients unstable or difficult to interpret. The coefficient describes this fitted model, this encoding and this dataset—not a universal relationship in the world.

## Common mistakes: explanation failures

- **Treating an explanation as proof:** a plausible explanation can still be incomplete or misleading.
- **Confusing association with cause:** feature contribution is not a causal effect.
- **Ignoring the reference population:** changing the background dataset can change an explanation.
- **Showing only favourable examples:** explanation reports should include errors, unusual cases and limitations.
- **Equating simplicity with truth:** an easy-to-read surrogate can poorly approximate the model.
- **Ignoring feature dependence:** methods that vary one feature independently can generate unrealistic combinations.

## Practical exercise

Choose a model from a previous chapter. Write three different questions about its behaviour: one global, one local and one operational. For each question, name a method that could help, identify the data or reference population it needs, and state one limitation. Explain why one explanation plot cannot answer all three questions.

## Knowledge check

1. How does an intrinsically interpretable model differ from a post-hoc explanation?
2. Why can a global explanation fail to describe one unusual prediction?
3. What does fidelity mean for a local surrogate?
4. Why is a feature attribution not a causal effect?
5. What model and reference details should accompany an explanation report?

## Summary

Explainability is a way to inspect selected aspects of model behaviour. Begin with the question, choose the right scope, and evaluate the explanation's fidelity, stability and usefulness. An explanation can support investigation and communication, but it does not replace predictive validation, causal reasoning, fairness analysis or human accountability.

## Further reading

- Molnar, *Interpretable Machine Learning* — a free online book covering model-agnostic and model-specific methods.
- Ribeiro, Singh and Guestrin, “Why Should I Trust You?” — the LIME paper.
- Lundberg and Lee, “A Unified Approach to Interpreting Model Predictions” — the SHAP paper.
- scikit-learn documentation, “Inspection” — practical model-inspection tools.
