---
lesson_id: MACHINE-LEARNING-EXP17-L05
title: "Counterfactual Explanations and Recourse"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 5
tags: "counterfactuals,recourse,actionability,constrained-optimisation"
---

# Counterfactual Explanations and Recourse

## Why this matters

A feature-attribution plot might say which inputs contributed to a prediction. A person affected by a decision may ask a different question: “What would need to be different for the model to return another result?”

A **counterfactual explanation** describes a nearby alternative input for which the model's prediction changes. **Recourse** goes further: it asks whether the proposed changes are feasible, permitted, understandable and likely to remain useful over time.

A mathematically small change is not necessarily a fair or realistic action. The method must respect the real process, constraints and rights of people affected by the model.

## Prerequisites

You should understand binary classifiers, decision thresholds, feature constraints and basic optimisation.

## Learning objectives

- Distinguish a counterfactual from a feature attribution.
- Define validity, proximity, sparsity and actionability.
- Search for a simple feasible counterfactual.
- Separate mutable, immutable and conditionally mutable features.
- Identify unrealistic or harmful recourse suggestions.
- Explain why a model counterfactual is not a guarantee about the real world.

## From prediction to alternative

For a record (x), a counterfactual method searches for an alternative (x') such that:

[
f(x') 
e f(x)
]

The search often tries to keep (x') close to (x), but “close” must be defined with domain knowledge. A one-unit change in age is not comparable to a one-unit change in annual income. Some variables cannot or should not be changed, and other features are linked by physical, financial or policy constraints.

![A counterfactual search starts from the observed record and looks for a valid, feasible alternative.](./05-counterfactual-search-space.svg)

A useful counterfactual should be assessed on several dimensions:

- **Validity:** Does the model actually produce the desired target output?
- **Proximity:** Is the change small under a meaningful cost function?
- **Sparsity:** Does it require changing only a manageable number of features?
- **Plausibility:** Could the alternative occur in the real data-generating process?
- **Actionability:** Can the affected person or responsible organisation actually make the change?
- **Robustness:** Does the result persist under small perturbations or model uncertainty?

There may be many possible alternatives. Show more than one when the trade-offs differ, and explain why a particular solution was selected.

## A constrained search on synthetic data

This teaching example models a hypothetical eligibility score using three numeric inputs. It allows debt ratio to decrease and savings months to increase, while treating income stability as fixed. These are demonstration variables only; the example is not a lending recommendation or a model for real-world credit decisions.

Install:

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np
from sklearn.linear_model import LogisticRegression

rng = np.random.default_rng(29)
n = 5000
debt_ratio = rng.uniform(0.05, 1.0, n)
savings_months = rng.uniform(0.0, 12.0, n)
income_stability = rng.uniform(0.0, 1.0, n)

latent = (
    -2.6 * debt_ratio
    + 0.72 * savings_months
    + 1.1 * income_stability
    + rng.normal(0.0, 0.65, n)
)
y = (latent > 1.45).astype(int)
X = np.column_stack([debt_ratio, savings_months, income_stability])

model = LogisticRegression(max_iter=2000, random_state=29)
model.fit(X, y)

# An example starting point; stability is immutable in this exercise.
start = np.array([0.78, 1.0, 0.72])
start_probability = float(model.predict_proba(start.reshape(1, -1))[0, 1])
print("Starting positive-class probability:", round(start_probability, 3))

candidates = []
for new_debt in np.linspace(0.05, start[0], 60):
    for new_savings in np.linspace(start[1], 12.0, 90):
        candidate = np.array([new_debt, new_savings, start[2]])

        # Only accept changes in the permitted directions.
        probability = float(
            model.predict_proba(candidate.reshape(1, -1))[0, 1]
        )
        if probability >= 0.5:
            # A documented, unit-normalised teaching cost.
            cost = (
                (start[0] - new_debt) / 0.95
                + (new_savings - start[1]) / 12.0
            )
            candidates.append((cost, candidate, probability))

if not candidates:
    print("No feasible counterfactual found in the search grid.")
else:
    cost, best, probability = min(candidates, key=lambda item: item[0])
    print("Chosen alternative:", np.round(best, 3))
    print("New positive-class probability:", round(probability, 3))
    print("Normalised change cost:", round(float(cost), 3))
```

The grid search is simple and approximate. It only searches the allowed directions and ranges, and it may miss a better solution between grid points. A production method would need a justified cost function, constraints, feasibility checks, uncertainty analysis and domain review.

## Recourse is not just optimisation

An optimiser can propose a mathematically valid point that is impossible to achieve. For example, it might suggest changing a protected characteristic, an immutable history variable or a feature that is only a proxy for a structural barrier. A plausible alternative may also depend on actions outside the affected person's control.

![A counterfactual is not accepted until it passes model validity, feasibility, actionability and robustness checks.](./05-recourse-validation-gates.svg)

Before presenting a proposed change, classify features:

| Feature class | Examples | Typical treatment |
|---|---|---|
| Immutable | Historical age at an event, past transaction date | Hold fixed |
| Sensitive or protected | Protected demographic attributes | Do not propose as recourse |
| Conditionally mutable | Debt balance, savings, training completion | Require feasibility and policy review |
| Dependent | Monthly payment depends on debt and term | Enforce consistency constraints |
| Proxy or unknown | Feature with unclear meaning or hidden policy role | Investigate before use |

A decision-support team should also check whether the model's score is calibrated and sufficiently reliable near the decision boundary. A counterfactual one thousandth above a threshold is not a robust promise.

## Common mistakes

- Calling any nearest point a useful recourse option.
- Changing protected or immutable attributes.
- Ignoring dependencies between features.
- Presenting the model's decision as a guaranteed real-world outcome.
- Omitting the threshold, model version and cost function.
- Providing only one solution without explaining trade-offs.
- Shifting the burden of structural unfairness onto an individual.

## Practical exercise

Modify the search so that savings can increase but debt ratio cannot decrease by more than 0.10. Compare the result with the unconstrained search. Then add a maximum change cost and identify when no feasible counterfactual exists. Explain why “no feasible recourse found” is different from “the person cannot improve their situation”.

## Knowledge check

1. How does a counterfactual differ from a SHAP attribution?
2. What do validity and actionability mean?
3. Why should immutable and protected attributes be constrained?
4. Why can a tiny change across a threshold be unreliable?
5. What additional checks are needed before offering recourse to a person?

## Summary

Counterfactual explanations search for alternative inputs that change a model's output. Recourse requires much more: feasible actions, meaningful costs, plausible records, fairness review and robust results. Never present a mathematical alternative as a guaranteed or morally appropriate instruction.

## Further reading

- Wachter, Mittelstadt and Russell, “Counterfactual Explanations without Opening the Black Box”.
- Ustun, Spangher and Liu, “Actionable Recourse in Linear Classification”.
- Molnar, *Interpretable Machine Learning*, “Counterfactual Explanations”.
