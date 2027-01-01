---
lesson_id: MACHINE-LEARNING-EXP12-L04
title: "Probabilistic Clustering with Gaussian Mixtures"
chapter_id: MACHINE-LEARNING-EXP12
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 4
tags: "gaussian-mixture-models,soft-clustering,expectation-maximisation,bic,aic"
---

# Probabilistic Clustering with Gaussian Mixtures

## Why this matters

Imagine grouping people by their travel habits. One person may have a pattern that looks partly like two groups: they commute frequently during the week but also make longer weekend trips. A hard clustering method assigns one group label, even when the person sits between groups.

A **Gaussian mixture model (GMM)** offers another view. It represents the data as a mixture of probability distributions and can report how strongly each example belongs to each component. These are called **soft membership probabilities**.

This does not mean that a mixture model knows the true identity of every group. It makes a set of distributional assumptions about the numerical data and estimates a mixture that fits those assumptions.

![A Gaussian mixture model represents data with overlapping probability components and soft membership.](./04-mixture-components.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a Gaussian mixture model as a combination of probability distributions.
- Distinguish hard cluster assignment from soft membership.
- Explain the roles of component means, covariance and mixture weights.
- Describe expectation–maximisation at a conceptual level.
- Fit a GMM and inspect posterior membership probabilities.
- Use AIC or BIC as one form of model comparison while explaining their limits.

## Prerequisites

You should understand basic clustering, standardisation, averages, variance and the idea of a probability. This lesson does not assume that you can derive the Gaussian probability density formula.

## What is a Gaussian mixture?

A **Gaussian distribution** is a bell-shaped probability distribution. A Gaussian mixture model assumes that the observed data can be represented as a weighted combination of several Gaussian components.

Each component has:

- A **mean vector**, which describes its centre.
- A **covariance matrix**, which describes its spread and relationships between features.
- A **mixture weight**, which describes its share of the overall mixture.

The model does not require every observation to belong completely to only one component. It estimates the probability that each component could have generated the observation.

For example, an observation might have membership probabilities:

| Component | Membership probability |
|---|---:|
| 0 | 0.72 |
| 1 | 0.23 |
| 2 | 0.05 |

The probabilities sum to 1. The model's most likely component is 0, but it also indicates some uncertainty between components 0 and 1.

## Hard labels and soft membership

A hard clustering method gives one identifier to each example, such as cluster 0 or cluster 1.

A GMM can also produce a hard label by selecting the component with the largest probability. But the probabilities contain more information than that final label.

The distinction is useful when the data contains overlapping regions. An example with probabilities 0.51 and 0.49 is not as clearly associated with one component as an example with probabilities 0.99 and 0.01.

A membership probability is conditional on the fitted mixture model. It is not automatically a calibrated probability that a real-world category is true.

![Soft membership expresses how an observation is distributed across mixture components.](./04-soft-membership.svg)

## How expectation–maximisation works

GMM fitting commonly uses the **expectation–maximisation (EM)** algorithm. At a simplified level, it alternates between two steps:

1. **Expectation step:** using the current component parameters, estimate how likely each component is to have generated each observation.
2. **Maximisation step:** update component means, covariances and mixture weights using those estimated memberships.

The steps repeat until the model's improvement becomes small or a stopping condition is reached.

The process can depend on initial values and may reach a local optimum. Multiple initialisations are therefore useful. In scikit-learn, `n_init` controls how many initialisations are attempted.

## Covariance shapes

A covariance matrix describes spread and relationships between features. GMM implementations offer covariance structures with different levels of flexibility.

- **Full:** each component can have its own general covariance matrix.
- **Tied:** all components share one covariance matrix.
- **Diagonal:** each component has separate variances for each feature, but feature covariance within a component is constrained to zero.
- **Spherical:** each component has one variance value shared across feature dimensions.

More flexible covariance structures can describe richer shapes but need more parameters and may be harder to estimate from small samples.

## Fit a mixture model and compare component counts

This example generates three overlapping groups. The reference labels are not used during fitting. We compare several component counts using the Bayesian Information Criterion (BIC) and inspect soft membership for a selected model.

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import make_blobs
from sklearn.mixture import GaussianMixture
from sklearn.preprocessing import StandardScaler

X, reference_labels = make_blobs(
    n_samples=600,
    centers=3,
    cluster_std=[1.0, 1.25, 0.9],
    random_state=42,
)

X_scaled = StandardScaler().fit_transform(X)

candidate_components = range(1, 7)
bic_values = []

for components in candidate_components:
    model = GaussianMixture(
        n_components=components,
        covariance_type="full",
        n_init=5,
        random_state=42,
    )
    model.fit(X_scaled)
    bic_values.append(model.bic(X_scaled))

    print(
        f"components={components}: "
        f"BIC={bic_values[-1]:.2f}"
    )

best_components = list(candidate_components)[
    int(np.argmin(bic_values))
]

selected = GaussianMixture(
    n_components=best_components,
    covariance_type="full",
    n_init=10,
    random_state=42,
)
selected.fit(X_scaled)

membership = selected.predict_proba(X_scaled)
hard_labels = selected.predict(X_scaled)

print("Selected component count by minimum BIC:", best_components)
print("First five membership rows:")
print(np.round(membership[:5], 3))
print("Row probability sums:")
print(np.round(membership[:5].sum(axis=1), 3))

plt.figure(figsize=(7, 4))
plt.plot(
    list(candidate_components),
    bic_values,
    marker="o",
)
plt.xlabel("Number of mixture components")
plt.ylabel("BIC (lower is preferred among candidates)")
plt.title("Gaussian mixture model selection")
plt.tight_layout()
plt.show()
~~~

BIC balances model fit with a penalty related to the number of estimated parameters. Lower BIC is preferred among the candidate models you tested under the assumed distribution family. It does not prove that the selected number of components is the true number of real-world groups.

## Interpret membership carefully

A mixture model's probabilities describe the fitted statistical components. They do not automatically describe real-world identity or a person's permanent category.

Use the probabilities to identify examples with ambiguous membership, inspect overlapping groups and communicate uncertainty. If a downstream workflow needs a single cluster label, document how the hard label is selected and what happens when the top membership probability is low.

## Exercise

A GMM assigns an observation probabilities of 0.49, 0.46 and 0.05 across three components.

1. Which component receives the hard label?
2. Does the probability vector show a clear membership?
3. Why should the membership probability not be described as the probability that the person truly belongs to a real-world category?
4. What does BIC help compare?
5. Why might repeated initialisations matter?

### Answer guidance

The hard label is the first component because it has the largest estimated probability. But the 0.49 and 0.46 values are close, so membership is ambiguous. The probabilities are conditional on a fitted Gaussian mixture assumption, not verified real-world categories. BIC compares candidate fitted mixture models while accounting for model complexity. Different initial values can lead to different local solutions.

## Common mistakes

- **Calling a mixture component a proven population segment.** It is a statistical component under model assumptions.
- **Discarding membership probabilities immediately.** They can reveal uncertain assignments.
- **Assuming more components always improve the model.** Additional components add parameters and may fit sample-specific detail.
- **Using BIC as a truth detector.** It compares candidate models, not real-world category definitions.
- **Ignoring covariance structure.** It controls the shapes the components can represent.
- **Interpreting probability as a calibrated real-world risk.** The probability is conditional on the fitted mixture.

## Summary

A Gaussian mixture model represents data as a weighted combination of Gaussian components. It estimates component means, covariance structures and mixture weights, and it can return membership probabilities rather than only hard labels. EM alternates between estimating memberships and updating parameters. AIC or BIC can help compare candidate model sizes, but the result remains conditional on the feature representation and distribution assumptions.

## Key terminology

- **Gaussian mixture model:** a probabilistic model that represents data as a mixture of Gaussian distributions.
- **Component:** one Gaussian distribution within the mixture.
- **Mixture weight:** the estimated proportion associated with one component.
- **Covariance:** a measure of how features vary together.
- **Soft membership:** estimated probabilities across mixture components.
- **Hard assignment:** choosing one component, usually the one with the highest membership probability.
- **Expectation–maximisation:** an iterative method that alternates between estimating memberships and updating model parameters.
- **BIC:** Bayesian Information Criterion, a score used to compare model fit while penalising complexity.

## Knowledge check

1. What information does a Gaussian component contain?
2. How does soft membership differ from a hard assignment?
3. What are the two conceptual steps of EM?
4. Why is covariance structure important?
5. Does the minimum BIC prove that the chosen component count matches real-world categories?

### Answers

1. A mean, covariance structure and mixture weight.
2. Soft membership gives probabilities across components; hard assignment selects one component.
3. Estimate memberships, then update mixture parameters.
4. It controls how spread and feature relationships are represented.
5. No. BIC compares candidate models under the assumed distribution family.

## Further reading

- scikit-learn, Gaussian mixture models: https://scikit-learn.org/stable/modules/mixture.html
- scikit-learn, GaussianMixture: https://scikit-learn.org/stable/modules/generated/sklearn.mixture.GaussianMixture.html
