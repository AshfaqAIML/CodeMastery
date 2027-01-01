---
lesson_id: MACHINE-LEARNING-EXP13-L02
title: "PCA Beyond the First Two Components"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 2
tags: "pca,components,loadings,reconstruction-error,whitening,dimensionality-reduction"
---

# PCA Beyond the First Two Components

## Why this matters

The introductory PCA lesson showed how a dataset can be projected onto two principal components. In practical work, however, the question is rarely just "Can I draw a two-dimensional scatter plot?"

You may need to decide how many components to keep, understand which original features contribute to them, measure how much information a reduced representation loses, or decide whether the reduced representation is suitable for a later model.

This lesson treats PCA as a practical representation tool. It does not assume that keeping 95 percent of the variance is automatically correct for every task.

![PCA represents a high-dimensional example with fewer component scores and can reconstruct an approximation of the original input.](./02-pca-compress-reconstruct.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain the difference between PCA components, component scores and loadings.
- Choose a component count using a stated purpose and cumulative explained variance.
- Inspect how original features contribute to components.
- Calculate reconstruction error after reducing and reconstructing data.
- Explain PCA whitening and its potential costs.
- Fit PCA without using held-out data to learn the components.
- Explain why explained variance is not the same as predictive usefulness.

## Prerequisites

You should understand PCA, principal components, explained variance and standardisation from Chapter 7, Lesson 3. This lesson expands those ideas into a component-selection workflow.

## Component scores and loadings

A **component score** is the coordinate of one example along a principal component. After fitting PCA, each original observation is represented by a set of component scores.

A **loading** describes how an original feature contributes to a principal component direction. A component is a weighted combination of the original features.

For example, a component with large positive loadings for monthly visits and orders may describe a direction in which both values increase together. A large negative loading for a different feature means that feature contributes in the opposite direction along that component.

Loadings must be interpreted together with the scaling method and the full feature set. They are not universal feature-importance scores and do not demonstrate causation.

## How many components should you keep?

PCA provides an explained-variance ratio for each component. The **cumulative explained variance** adds the ratios from the first component through the selected component.

A component-selection decision may consider:

- The cumulative variance retained.
- The reconstruction error.
- The number of features a downstream model can practically handle.
- Whether important low-variance signals might be discarded.
- Whether the goal is visualisation, compression, noise reduction or predictive modelling.
- The computational cost of the transformation.

A scree plot shows the variance explained by each component. A visible bend can help identify a point where additional components add less variance, but it is not a universal rule.

![A scree plot and cumulative curve help compare component count with retained variance.](./02-scree-and-cumulative-variance.svg)

## Reconstruction error

After reducing data to a smaller number of components, you can reconstruct an approximation of the original features.

**Reconstruction error** measures the difference between the original scaled observation and the reconstructed version. A common summary is mean squared reconstruction error.

As more components are retained, reconstruction error generally decreases. Keeping all possible components can reconstruct the centred training data exactly up to numerical precision, but then no dimensionality has been removed.

A low reconstruction error means that the reduced representation preserves much of the original numerical variation. It does not mean that the reduced representation preserves every feature relationship that matters for a downstream task.

## A leakage-safe component comparison

The following example uses the handwritten digits dataset. It reserves a test partition before fitting the scaler and PCA. Component selection and reconstruction comparisons are done on the training partition; the held-out test partition is transformed using the already fitted objects.

~~~bash
python -m pip install numpy scikit-learn matplotlib
~~~

~~~python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

digits = load_digits()
X = digits.data

X_train, X_test = train_test_split(
    X,
    test_size=0.25,
    random_state=42,
    stratify=digits.target,
)

# Fit transformations on training data only.
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

full_pca = PCA(
    svd_solver="full",
    random_state=42,
)
full_pca.fit(X_train_scaled)

cumulative = np.cumsum(full_pca.explained_variance_ratio_)

print("Components needed for 90% variance:",
      np.searchsorted(cumulative, 0.90) + 1)
print("Components needed for 95% variance:",
      np.searchsorted(cumulative, 0.95) + 1)

candidate_counts = [5, 10, 20, 30, 40, 50, 60]
for count in candidate_counts:
    pca = PCA(
        n_components=count,
        svd_solver="full",
        random_state=42,
    )
    train_scores = pca.fit_transform(X_train_scaled)
    reconstructed = pca.inverse_transform(train_scores)

    reconstruction_mse = np.mean(
        (X_train_scaled - reconstructed) ** 2
    )

    print(
        f"components={count:2d} "
        f"variance={pca.explained_variance_ratio_.sum():.3f} "
        f"reconstruction_MSE={reconstruction_mse:.4f}"
    )

# Plot a scree and cumulative variance curve from training data.
plt.figure(figsize=(8, 5))
plt.plot(
    np.arange(1, len(cumulative) + 1),
    full_pca.explained_variance_ratio_,
    marker=".",
    label="Per-component variance",
)
plt.plot(
    np.arange(1, len(cumulative) + 1),
    cumulative,
    label="Cumulative variance",
)
plt.axhline(0.90, linestyle="--", label="90% reference")
plt.xlabel("Number of components")
plt.ylabel("Explained variance ratio")
plt.title("PCA component retention on training data")
plt.grid(alpha=0.25)
plt.legend()
plt.tight_layout()
plt.show()

# Transform held-out data without refitting.
pca_30 = PCA(n_components=30, svd_solver="full")
X_train_30 = pca_30.fit_transform(X_train_scaled)
X_test_30 = pca_30.transform(X_test_scaled)

print("Training reduced shape:", X_train_30.shape)
print("Test reduced shape:", X_test_30.shape)
~~~

The example's component counts are candidates for inspection, not automatic recommendations. The correct number depends on whether the goal is storage, visualisation, denoising or a downstream task.

## Inspect loadings

In scikit-learn, `pca.components_` contains the component directions. Each row corresponds to one component, and each column corresponds to one original input feature.

~~~python
# pca_30 was fitted above.
loading_matrix = pca_30.components_

for component_index in range(3):
    largest = np.argsort(
        np.abs(loading_matrix[component_index])
    )[::-1][:5]

    print(f"Component {component_index + 1}")
    for feature_index in largest:
        print(
            f"  input {feature_index:2d}: "
            f"loading={loading_matrix[component_index, feature_index]:+.3f}"
        )
~~~

A loading's sign can flip together with the component direction without changing the PCA geometry. Focus on the relative contribution and the context of the original feature.

## Whitening: a different representation

PCA whitening rescales component scores so that they have unit variance in the fitted data. This can be useful for some downstream methods that assume similarly scaled inputs.

But whitening removes the relative variance scale across components. A component with low original variance is amplified relative to a high-variance component. That may amplify noise as well as signal.

Use whitening only when it suits the downstream objective. Compare the resulting representation rather than assuming it is an automatic improvement.

## PCA is not a predictive feature-importance method

PCA is unsupervised. It finds directions that explain variation in the input features, not directions that best predict a target.

A low-variance direction could contain the information needed to distinguish a rare class or detect a dangerous event. Removing it may reduce predictive performance even when the retained variance is high.

If PCA is part of a predictive pipeline, choose the number of components inside the development process using a validation design that measures the real downstream objective. Keep the final test set untouched.

## Exercise

A dataset has 100 original features. The first 10 principal components explain 92 percent of the variance.

1. Does this prove that the first 10 components preserve 92 percent of predictive accuracy?
2. What does reconstruction error measure?
3. Why might the 11th component still matter?
4. What information does a loading provide?
5. Why should the PCA directions be fitted on training data only?

### Answer guidance

The variance ratio measures retained input variation, not predictive accuracy. Reconstruction error measures how closely the original values can be approximated from the reduced coordinates. A later component may contain low-variance but task-relevant information. Loadings show how original features contribute to a component direction. Fitting on training only prevents held-out information influencing the learned representation.

## Common mistakes

- **Choosing components by a fixed 95 percent rule without a purpose.** The right count depends on the downstream use.
- **Calling component loadings predictive feature importance.** PCA does not use the target.
- **Equating explained variance with accuracy.** These are different quantities.
- **Ignoring reconstruction error.** Variance ratios alone do not describe the original-unit approximation.
- **Whitening without considering noise amplification.** Whitening rescales low-variance components upward.
- **Fitting PCA before the holdout split.** The held-out distribution influences the learned directions.

## Summary

PCA creates component scores from directions that explain input variance. Loadings describe how original features contribute, cumulative variance supports component selection, and reconstruction error measures information loss in the transformed space. Neither explained variance nor reconstruction error alone proves that the representation is useful for a predictive or anomaly-detection task. Fit PCA inside the development process and validate it against the intended objective.

## Key terminology

- **Component score:** an example's coordinate along a principal component.
- **Loading:** a weight showing how an original feature contributes to a component direction.
- **Cumulative explained variance:** the total variance ratio retained by the first several components.
- **Scree plot:** a plot of variance explained by each component.
- **Reconstruction:** an approximation of original input values from retained component scores.
- **Reconstruction error:** difference between the original input and its reconstructed approximation.
- **Whitening:** rescaling principal component scores to have unit variance.
- **Downstream objective:** the real task the reduced representation is intended to support.

## Knowledge check

1. What is the difference between a component score and a loading?
2. Does high explained variance imply high predictive accuracy?
3. What happens to reconstruction error as more components are retained?
4. What is one reason to use whitening, and one reason to avoid it?
5. How should component count be selected for a predictive workflow?

### Answers

1. A score is an example's coordinate; a loading is an original-feature weight in the component direction.
2. No.
3. It generally decreases as more components preserve more of the original data.
4. Whitening can equalise component scales for some methods, but may amplify low-variance noise.
5. Choose it within development data using validation evidence tied to the downstream metric.

## Further reading

- scikit-learn, PCA: https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html
- scikit-learn, Decomposition: https://scikit-learn.org/stable/modules/decomposition.html
- Chapter 7, Lesson 3 — Seeing Structure: PCA, Gently.
