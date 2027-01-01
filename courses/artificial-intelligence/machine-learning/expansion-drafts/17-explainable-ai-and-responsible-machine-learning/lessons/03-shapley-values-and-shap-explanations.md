---
lesson_id: MACHINE-LEARNING-EXP17-L03
title: "Shapley Values and SHAP Explanations"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 70
order: 3
tags: "shap,shapley-values,feature-attribution,explainable-ai"
---

# Shapley Values and SHAP Explanations

## Why this matters

A model prediction is produced from several inputs working together. A reviewer may want to understand how each input contributed to a prediction relative to a reference prediction. SHAP uses ideas from cooperative game theory to allocate a prediction difference among features.

The method is powerful, but its answer depends on choices about the reference data and how missing or hidden features are handled. A SHAP value is an attribution under a defined explanation setup, not a causal effect.

## Prerequisites

You should understand features, model outputs, train/test splits and basic probability.

## Learning objectives

- Explain the Shapley-value idea using a simple coalition example.
- Interpret the additive SHAP equation.
- Distinguish a baseline prediction from a model output.
- Explain why the background dataset matters.
- Run a small exact Shapley calculation.
- Identify model-specific and computational limitations of SHAP.

## The cooperative-game intuition

Imagine a group of players producing a shared reward. A Shapley value allocates the reward by considering how much each player adds when joining every possible ordering of the group. For a prediction, the “players” are the input features and the reward is the model output relative to a baseline.

A feature's attribution is averaged over the different feature coalitions in which it could join. This helps account for interactions more fairly than assigning a contribution from one arbitrary feature order.

For a chosen explanation setup, SHAP expresses a prediction as:

[
f(x) = phi_0 + sum_{j=1}^{p}phi_j
]

Here, (f(x)) is the explained model output, (phi_0) is the baseline output, and (phi_j) is the attribution assigned to feature (j). The exact output scale matters: it may be a probability, raw score or log-odds depending on the model and explainer configuration.

![SHAP explains a prediction as a baseline plus feature attributions that add to the explained output.](./03-shap-additive-attribution.svg)

## A tiny exact calculation

The following example calculates exact Shapley values for a three-feature function by enumerating every coalition. It is intentionally small so that the allocation rule is visible. The function includes an interaction between features A and B.

Install nothing: this example uses only the Python standard library.

```python
from itertools import combinations
from math import factorial

feature_names = ("A", "B", "C")

def model_output(present):
    """A tiny model; absent features are treated as zero."""
    a = 1.0 if "A" in present else 0.0
    b = 1.0 if "B" in present else 0.0
    c = 1.0 if "C" in present else 0.0
    return 2.0 * a + 3.0 * b + 4.0 * c + 6.0 * a * b

n = len(feature_names)
baseline = model_output(set())
attributions = {}

for feature in feature_names:
    others = [name for name in feature_names if name != feature]
    value = 0.0

    for size in range(len(others) + 1):
        weight = (
            factorial(size)
            * factorial(n - size - 1)
            / factorial(n)
        )
        for subset_tuple in combinations(others, size):
            subset = set(subset_tuple)
            marginal = (
                model_output(subset | {feature})
                - model_output(subset)
            )
            value += weight * marginal

    attributions[feature] = value

full_output = model_output(set(feature_names))
print("Baseline:", baseline)
print("Attributions:", attributions)
print("Explained output:", baseline + sum(attributions.values()))
print("Actual output:", full_output)
```

The contributions add to the difference between the full prediction and the baseline. In this example the A–B interaction is shared between the two features according to the Shapley allocation. Exact enumeration becomes expensive as the number of features grows because the number of coalitions increases exponentially.

## The reference population is not a neutral detail

SHAP needs a baseline or background distribution to define what “missing” features mean. A background dataset might represent the training population, a deployment population, a particular site or a carefully chosen reference group.

Changing that population can change the baseline and attributions. For example, explaining a patient's risk relative to a general population answers a different question from explaining it relative to a specialist clinic population.

![Different background populations can lead to different baselines and therefore different attributions.](./03-background-data-changes-baseline.svg)

Record:
- Which rows formed the background data.
- Whether they were sampled and how.
- Whether the values were transformed before explanation.
- Which output was explained (probability, log-odds or raw score).
- The explainer class, package version and settings.
- Whether the method assumes independent features or uses a dependence-aware approximation.

When features are dependent, treating them as independently replaceable can produce unrealistic feature combinations. Different SHAP variants may answer different attribution questions. Choose deliberately and explain the choice.

## Optional SHAP package demonstration

For a tree model, Tree SHAP can calculate attributions efficiently. This optional demonstration requires the SHAP package. Run it in an isolated environment and record the version used.

```bash
python -m pip install numpy pandas scikit-learn shap matplotlib
```

```python
import shap
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

data = load_breast_cancer(as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    data.data,
    data.target,
    test_size=0.25,
    stratify=data.target,
    random_state=42,
)

model = RandomForestClassifier(
    n_estimators=200,
    min_samples_leaf=3,
    random_state=42,
    n_jobs=-1,
)
model.fit(X_train, y_train)

explainer = shap.TreeExplainer(model)
values = explainer(X_test.iloc[:20])

print("SHAP package:", shap.__version__)
print("Explanation shape:", values.values.shape)
print("Base values shape:", values.base_values.shape)
```

For a binary classifier, output dimensions can vary by SHAP version and model interface. Inspect the returned shape and documented output semantics before selecting a class or making a plot. Do not assume that every explainer returns a single two-dimensional array.

## Reading a SHAP plot responsibly

A summary plot often combines two pieces of information: the magnitude of each feature's attributions across examples and the feature values associated with those attributions. A local waterfall plot describes one prediction against a baseline.

Neither plot demonstrates causation. A feature may receive a high attribution because it is a proxy, a correlated measurement or a consequence of a process that also affects the target. Investigate data collection, target construction and operational context before drawing conclusions.

## Common mistakes

- Treating the SHAP baseline as a universal “average person” or “normal case”.
- Mixing probability-scale and log-odds attributions.
- Ignoring correlated inputs and dependence assumptions.
- Reporting a local explanation as if it described the whole model.
- Forgetting that approximate explainers can have estimation error.
- Treating a large positive attribution as proof that changing the feature will change the outcome by that amount.

## Practical exercise

Change the background sample used in the optional SHAP example. Compare explanations for the same held-out rows. Write down which parts changed and which remained similar. Explain what the comparison says about the reference population and what it does not say about causal relationships.

## Knowledge check

1. What is a feature coalition in the Shapley-value idea?
2. What does the baseline represent?
3. Why does the output scale need to be documented?
4. Why can dependent features complicate attribution?
5. Why is a SHAP value not a causal effect?

## Summary

SHAP allocates a prediction difference among features through a principled coalition-based framework. The additive explanation is useful only when the baseline, output scale, background population and dependence assumptions are clear. Use SHAP to inspect model behaviour—not to infer what would happen under an intervention.

## Further reading

- Lundberg and Lee, “A Unified Approach to Interpreting Model Predictions”.
- SHAP documentation, “An introduction to explainable AI with Shapley values”.
- Molnar, *Interpretable Machine Learning*, “Shapley Values”.
