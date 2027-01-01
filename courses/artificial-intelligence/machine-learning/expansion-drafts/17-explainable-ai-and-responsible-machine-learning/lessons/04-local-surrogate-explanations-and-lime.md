---
lesson_id: MACHINE-LEARNING-EXP17-L04
title: "Local Surrogate Explanations and LIME"
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 65
order: 4
tags: "lime,local-surrogate,model-agnostic,local-fidelity"
---

# Local Surrogate Explanations and LIME

## Why this matters

A complex model may be hard to inspect directly. Sometimes the reviewer needs a simple account of one prediction: which nearby input changes are associated with a higher or lower model score?

LIME—Local Interpretable Model-agnostic Explanations—approaches this by creating perturbed examples near the record being explained, querying the original model, and fitting a simple interpretable model that gives more weight to nearby examples. The simple model is a local approximation, not a replacement for the original model.

## Prerequisites

You should understand supervised prediction, numeric feature matrices, scaling and model scores.

## Learning objectives

- Describe the perturbation-and-fit strategy behind LIME.
- Explain why proximity weights matter.
- Build a small local surrogate for a tabular classifier.
- Measure local surrogate fidelity.
- Identify off-manifold perturbations and unstable explanations.
- State the neighbourhood in which an explanation is intended to apply.

## The local approximation idea

Suppose a forest gives a complex prediction for one customer record. LIME samples nearby records, asks the forest for its predictions and fits a small linear model weighted by proximity to the chosen customer.

The local linear coefficients are easy to inspect. However, the explanation is only trustworthy in the region where the surrogate approximates the original model well. If the sampled neighbourhood is too large, too small or unrealistic, the explanation can be misleading.

![LIME creates nearby perturbations, queries the original model and fits a weighted local surrogate.](./04-local-surrogate-neighborhood.svg)

## A LIME-inspired tabular demonstration

The following code implements the core idea with standard scikit-learn tools. It is LIME-inspired rather than an exact reproduction of the LIME package: it uses Gaussian perturbations in standardised numeric space and a distance kernel. This makes the procedure executable and inspectable.

Install:

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=1800,
    n_features=6,
    n_informative=4,
    n_redundant=1,
    class_sep=0.9,
    random_state=31,
)
names = [f"feature_{i}" for i in range(X.shape[1])]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

scaler = StandardScaler().fit(X_train)
Z_train = scaler.transform(X_train)
Z_test = scaler.transform(X_test)

model = RandomForestClassifier(
    n_estimators=250,
    min_samples_leaf=4,
    random_state=42,
    n_jobs=-1,
)
model.fit(Z_train, y_train)

# Explain one held-out row in standardised coordinates.
rng = np.random.default_rng(7)
instance = Z_test[0]
n_samples = 3000
perturbations = rng.normal(
    loc=instance,
    scale=0.65,
    size=(n_samples, Z_train.shape[1]),
)
perturbations[0] = instance

distances = np.linalg.norm(perturbations - instance, axis=1)
kernel_width = np.sqrt(Z_train.shape[1]) * 0.75
weights = np.exp(-0.5 * (distances / kernel_width) ** 2)

black_box_probability = model.predict_proba(perturbations)[:, 1]
surrogate = Ridge(alpha=1.0)
surrogate.fit(
    perturbations,
    black_box_probability,
    sample_weight=weights,
)

surrogate_prediction = surrogate.predict(perturbations)
weighted_mean = np.average(
    black_box_probability, weights=weights
)
weighted_sse = np.sum(
    weights * (black_box_probability - surrogate_prediction) ** 2
)
weighted_sst = np.sum(
    weights * (black_box_probability - weighted_mean) ** 2
)
local_r2 = 1.0 - weighted_sse / weighted_sst

for name, coefficient in sorted(
    zip(names, surrogate.coef_),
    key=lambda item: abs(item[1]),
    reverse=True,
):
    print(f"{name:12s} {coefficient:+.3f}")

print("Black-box probability:", round(float(black_box_probability[0]), 3))
print("Surrogate probability:", round(float(surrogate.predict(instance.reshape(1, -1))[0]), 3))
print("Weighted local fidelity R2:", round(float(local_r2), 3))
```

The coefficient signs describe the local surrogate. The fidelity value indicates how closely the surrogate follows the black-box outputs over the weighted perturbation sample; it is not the classifier's test-set accuracy. A negative local (R^2) is possible and signals that the chosen linear approximation is poor.

## The neighbourhood is a modelling choice

The perturbation scale and kernel width decide what “nearby” means. A narrow neighbourhood may describe a tiny region and produce unstable coefficients. A broad neighbourhood may include examples where the black-box model behaves very differently.

![The local surrogate is an approximation around a chosen instance; outside the neighbourhood it may not describe the black box.](./04-local-fidelity-boundary.svg)

For mixed data, independent Gaussian noise is often inappropriate. Categorical values should remain valid categories. Related features should not be perturbed into impossible combinations. Images and text require domain-specific perturbation schemes. The LIME package includes modality-specific strategies, but the same central limitation remains: the sampled neighbourhood must be meaningful.

## What to report

Record the explained record identifier (with privacy safeguards), predicted class or score, feature representation, sampling method, number of perturbations, kernel, surrogate family, regularisation strength and weighted fidelity. Also record the stability of the explanation across repeated runs or reasonable parameter changes.

Do not show a coefficient ranking without reporting local fidelity. If the surrogate does not approximate the black box in the selected region, the explanation should be labelled inconclusive.

## Common mistakes

- Calling any local linear regression “LIME” without describing the actual sampling and weighting method.
- Perturbing features independently when the resulting records are implausible.
- Reporting local coefficients without fidelity.
- Treating the surrogate as the model that made the original decision.
- Ignoring sensitivity to random seed, neighbourhood size and kernel width.
- Applying tabular perturbation logic directly to images or text without adaptation.

## Practical exercise

Run the example with two different kernel widths and two perturbation scales. Compare the top three coefficients and weighted fidelity. Explain why a different local explanation does not necessarily mean the original model changed. Decide which configuration, if any, gives a useful approximation and justify the choice.

## Knowledge check

1. Why does LIME fit a surrogate around one instance?
2. What is the purpose of proximity weights?
3. What does local fidelity measure?
4. How can off-manifold samples mislead an explanation?
5. Why should the sampling and kernel settings be recorded?

## Summary

LIME makes a complex prediction easier to inspect by approximating model behaviour locally. The approximation is only useful when the neighbourhood is meaningful and fidelity is adequate. Treat the sampling procedure, kernel and surrogate as part of the explanation—not as hidden implementation details.

## Further reading

- Ribeiro, Singh and Guestrin, “Why Should I Trust You? Explaining the Predictions of Any Classifier”.
- LIME documentation and examples.
- Molnar, *Interpretable Machine Learning*, “Local Surrogate Models”.
