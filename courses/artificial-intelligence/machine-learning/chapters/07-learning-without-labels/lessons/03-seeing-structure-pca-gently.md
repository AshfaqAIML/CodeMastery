---
lesson_id: MACHINE-LEARNING-CH07-L03
title: "Seeing Structure: PCA, Gently"
chapter_id: MACHINE-LEARNING-CH07
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 50
order: 3
tags: "pca,principal-component-analysis,dimensionality-reduction,explained-variance,visualisation,scaling"
---

# Seeing Structure: PCA, Gently

## Why this matters

Imagine describing a town with 30 different measurements: the height of its buildings, road lengths, population, number of parks, average rainfall and many more. You may be able to understand much of the overall variation using a smaller set of carefully chosen summaries.

**Principal Component Analysis (PCA)** is a method for making a high-dimensional dataset easier to explore. It creates new directions in the data and represents each example using a smaller number of values along those directions.

PCA is not simply deleting columns. It combines information from the original features into new measurements called principal components. It can help with visualisation, compression and some modelling workflows, but reducing dimensions always risks losing information.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what dimensionality reduction is and why it may be useful.
- Describe what a principal component represents.
- Explain the idea of maximum variance without requiring matrix algebra.
- Distinguish original features from principal components.
- Explain explained variance and cumulative explained variance.
- Recognise why scaling matters before PCA when feature units differ.
- Fit PCA on training data and transform held-out data without fitting on the test set.
- Plot a two-component projection and explain its limitations.

## Prerequisites

You should know what features and observations are, and understand feature scaling from earlier chapters. Lesson 1 introduced dimensionality reduction; this lesson explains PCA as one concrete method.

## What is dimensionality?

A **dimension** is one numerical feature used to describe an example.

A customer dataset with monthly visits, average order value, number of support calls and account age has four dimensions. An image with many pixel values may have thousands of dimensions.

More features can provide more information, but they can also make data harder to inspect and model. Some features may be repetitive or highly related. A plot on a screen is usually limited to two or three axes.

Dimensionality reduction tries to create a simpler representation with fewer values.

## What is a principal component?

A **principal component** is a new direction formed by combining the original features. PCA finds directions that capture as much variation in the data as possible, one after another.

Imagine a cloud of points stretched diagonally across a page. The original horizontal and vertical axes do not describe its main direction very efficiently. PCA finds a new first axis that points along the longest spread of the cloud. A second component points in an orthogonal direction and captures as much of the remaining variation as possible.

The word **orthogonal** means at right angles. In PCA, components are perpendicular to each other in the mathematical space.

![PCA rotates the view to a direction that captures the largest spread of points, then represents each example by its position on a smaller number of components.](./03-pca-projection.svg)

PCA does not know which feature is important to a business. It only looks for directions with high variance. A high-variance direction is not automatically the most useful for predicting an outcome.

## Maximum variance, in everyday language

Suppose you measure the height and weight of a group of people. The values may vary together: taller people may often weigh more.

PCA searches for a direction in which the data points are spread out the most. That direction becomes the first principal component, or PC1.

Then it searches for another direction at a right angle to PC1 that captures as much of the remaining variation as possible. That becomes PC2.

The process can continue for more components. Each later component captures less remaining variance than the preceding components.

This gives a sequence:

- PC1 explains the largest share of variance.
- PC2 explains the largest share of what remains, while being perpendicular to PC1.
- PC3 explains the largest share of what remains after PC1 and PC2, and so on.

You can keep fewer components to create a compressed representation.

## How do original features contribute?

Each principal component is calculated using a weighted combination of the original features. The weights in that combination are often called **loadings**.

A loading indicates how strongly an original feature contributes to a component direction:

- A larger absolute loading means a stronger contribution to that direction.
- The sign indicates the direction of the relationship with the component.
- A loading is not a universal measure of feature importance. Its meaning depends on the component, scaling choices and the other features.

For example, if a component has large positive loadings for page count and reading time, those features both contribute strongly in the positive direction of that component. A negative loading for another feature means that higher values of that feature point in the opposite direction along that component.

Inspect loadings when you need to understand what a component represents. Do not assign a business name to a component from its explained variance alone.

## Explained variance

**Explained variance** describes how much of the dataset's variation is represented by a component.

PCA provides an **explained variance ratio** for each component. The ratio is a proportion, usually displayed between 0 and 1 or as a percentage.

Suppose the first two components explain:

- PC1: 60 percent.
- PC2: 25 percent.

Together they explain 85 percent of the variance in the data. A two-dimensional plot using PC1 and PC2 retains most of the measured variation in this example, but it still discards the other 15 percent.

A larger explained variance percentage does not guarantee that the projection preserves every detail important for a particular task. PCA does not use class labels, and low-variance features can still be important for prediction.

## Why scaling matters

PCA centres each input feature by subtracting its mean. However, it does not automatically scale each feature to unit variance.

Suppose one feature is measured in rupees and ranges into thousands, while another is a rating from 1 to 5. The rupee feature may dominate the directions found by PCA because its numerical variation is much larger.

A common approach is to use **standardisation** before PCA:

[
z = rac{x-	ext{mean}}{	ext{standard deviation}}
]

This transforms each feature to a comparable scale. It is often sensible when the features use different units and you want each standardised feature to have equal initial scale.

But scaling is a modelling decision, not a universal law. If the units or variances have meaningful importance, standardisation may change the question you are asking. Document the choice.

## Fit PCA without leaking test information

A PCA transformation learns its directions from data. Therefore, if you are building a predictive workflow, fit the scaler and PCA using the training portion only. Then reuse the fitted transformations to convert validation and test examples.

The following example uses the Wine dataset, which has 13 numerical features. The known wine categories are used only to colour the final plot. PCA itself is not given those categories when it learns the components.

The test data is held aside before the scaler and PCA are fitted.

Install the packages:

```bash
python -m pip install numpy matplotlib scikit-learn
```

```python
import matplotlib.pyplot as plt

from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

wine = load_wine()
X = wine.data
y = wine.target  # Kept for plot colouring only.

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

# Fit the scaler using training examples only.
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Learn the two PCA directions from training data only.
pca = PCA(
    n_components=2,
    random_state=42,
)
X_train_pca = pca.fit_transform(X_train_scaled)
X_test_pca = pca.transform(X_test_scaled)

print("Explained variance ratio:")
print(pca.explained_variance_ratio_)

print(
    "Combined variance explained:",
    pca.explained_variance_ratio_.sum(),
)

# Colour the held-out points using known categories for visual inspection.
# The labels were not passed to StandardScaler or PCA.
plt.figure(figsize=(8, 6))

for class_id, class_name in enumerate(wine.target_names):
    mask = y_test == class_id
    plt.scatter(
        X_test_pca[mask, 0],
        X_test_pca[mask, 1],
        label=class_name,
        s=35,
    )

plt.xlabel("Principal component 1")
plt.ylabel("Principal component 2")
plt.title("Wine data projected onto two PCA components")
plt.legend()
plt.tight_layout()
plt.show()
```

With scikit-learn 1.8.0 and the fixed split, the first two components explain about 55 percent of the variance. The plot may show visible separation between some categories, but the categories were not used to fit PCA. They were added afterwards to help a human inspect the projection.

The exact axes can be reversed in sign without changing the underlying PCA solution. A component direction and its opposite describe the same mathematical axis.

## What can PCA help with?

PCA may be useful for:

- Visualising a dataset with many numerical features.
- Compressing features before storage or a later model.
- Reducing repeated information when features are strongly correlated.
- Exploring broad patterns before a more detailed analysis.
- Reducing noise when low-variance directions mostly contain measurement noise.

PCA may also make interpretation more difficult. A component can combine many original features, so it may be less obvious what a high component value means in practical terms.

## What PCA does not do

PCA does not:

- Use target labels to find directions that best separate classes.
- Guarantee that a two-dimensional plot preserves all important structure.
- Automatically remove irrelevant features for a specific business task.
- Discover non-linear curves or complicated manifolds in the way a non-linear method may.
- Prove that examples close together in the plot are identical in every original feature.

PCA is a linear method. It finds straight directions and projects the data onto them. Complex curved structure may not be represented well by a small number of principal components.

## Common mistakes

- **Calling principal components original features.** They are new combinations of the original features.
- **Assuming PCA uses the target labels.** Standard PCA is unsupervised and ignores them.
- **Forgetting to scale when units differ.** Large numerical ranges may dominate the result.
- **Fitting PCA before the train/test split.** The directions would be learned using test information.
- **Treating 90 percent explained variance as 90 percent predictive accuracy.** These are different measurements.
- **Assuming two dimensions show everything.** A plot is a compressed view and can hide information.
- **Calling a component a business concept without inspecting its loadings.** A component may combine several features in a way that needs interpretation.

## Practical exercise

A dataset contains these five numerical features for 200 books:

- Page count.
- Publication year.
- Average reader rating.
- Number of reviews.
- Average reading time in hours.

1. Explain why plotting all five dimensions at once is difficult.
2. Explain what PCA's first principal component represents.
3. Suppose PC1 explains 50 percent and PC2 explains 25 percent of the variance. What percentage do they explain together?
4. Explain why page count and number of reviews may need scaling.
5. Describe how you would fit a scaler and PCA without using test information.
6. Explain why a plot with two PCA components cannot prove that two books are identical.

### Answer guidance

Two components explain 75 percent of the variance together. Page count and number of reviews may have different scales and units, so standardisation can prevent a large numerical range from dominating. Split the data first, fit the scaler and PCA on the training portion, then transform held-out data with those fitted objects. A two-component projection discards information from later components, so books that appear close in the plot may still differ in the original features.

## Summary

PCA creates new, perpendicular directions that capture as much variance as possible. The first component explains the most variation, the next explains the most remaining variation, and so on. Keeping fewer components creates a lower-dimensional representation. Explained variance tells you how much variation is retained, not how accurate a prediction will be. Scale features thoughtfully, fit PCA only on training data in a predictive workflow, and remember that a two-dimensional plot is only a partial view.

## Key terminology

| Term | Meaning |
|---|---|
| Dimensionality | The number of features used to describe each example. |
| Dimensionality reduction | Representing data with fewer numerical dimensions. |
| PCA | Principal Component Analysis, a linear dimensionality-reduction method. |
| Principal component | A new direction formed from the original features. |
| Variance | A measure of how spread out numerical values are. |
| Explained variance ratio | The proportion of total variance represented by a component. |
| Orthogonal | At right angles to another direction in the mathematical space. |
| Projection | Representing a point using its position along selected directions. |
| Loading | A feature's contribution to a principal component direction. |
| Standardisation | Transforming features using their mean and standard deviation. |

## Knowledge assessment

1. What is dimensionality reduction?
2. What does PC1 represent?
3. Why are PCA components orthogonal?
4. What does an explained variance ratio measure?
5. Does PCA use the target label in ordinary unsupervised form?
6. Why should PCA be fitted only on training data in a predictive workflow?
7. Why may standardisation be useful before PCA?
8. What is one limitation of representing a dataset using only two components?

## Further reading

- Scikit-learn, [Principal Component Analysis (PCA)](https://scikit-learn.org/stable/modules/decomposition.html#pca).
- Scikit-learn, [PCA API](https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html).
- Scikit-learn, [StandardScaler API](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html).
- An Introduction to Statistical Learning, [free book and resources](https://www.statlearning.com/).
