---
lesson_id: MACHINE-LEARNING-CLF-CH08-L06
title: "Linear Discriminant Analysis"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 6
tags: "lda,linear-discriminant-analysis,generative-classifier,covariance"
---

# Linear Discriminant Analysis

## Why this matters

Imagine two groups of students whose test scores are recorded in mathematics and science. Their scores overlap, but the average pattern for each group is different. A classifier could try to draw a boundary directly between the groups. Another approach is to model how each group tends to generate its measurements, then compare how well a new student fits each group.

Linear Discriminant Analysis (LDA) follows the second approach. It estimates a distribution for each class and uses those distributions to make a classification decision. Under its standard assumptions, the resulting boundary is linear.

## Learning objectives

- Explain the difference between directly learning a boundary and modelling class distributions.
- Describe LDA's assumptions about class distributions and shared covariance.
- Explain how class means and covariance influence the boundary.
- Fit LDA in scikit-learn.
- Recognise conditions where LDA may be a poor fit.
- Distinguish LDA as a classifier from PCA as an unsupervised dimensionality-reduction method.

## Prerequisites

You should understand class labels, means, variance, the idea of a bell-shaped distribution and a linear decision boundary.

## Model each class, then compare

LDA is a **generative classifier**: it models how feature values are distributed within each class. A simplified view is:

1. Estimate the prior probability of each class.
2. Estimate a mean feature vector for each class.
3. Estimate a shared covariance matrix describing how features vary and move together.
4. For a new example, calculate how compatible it is with each class.
5. Choose the class with the strongest discriminant score.

![LDA models class distributions and uses their differences to form a linear boundary.](./06-lda-class-distributions.svg)

A Gaussian distribution is assumed within each class. The standard LDA model also assumes the classes share the same covariance matrix. Their mean vectors may differ, but their covariance structure is treated as common.

## Why does shared covariance create a linear boundary?

For two classes, each class has a mean vector. Covariance describes how the features vary together. If the class covariance matrices are assumed equal, the quadratic terms that would otherwise appear in the log-likelihood comparison cancel. The remaining discriminant score is linear in the features.

![LDA assumes a shared covariance structure while allowing class means to differ.](./06-lda-shared-covariance.svg)

This assumption can be useful when each class has an approximately bell-shaped distribution and similar spread/correlation structure. If the classes have very different covariance patterns, the shared-covariance assumption may be too simple. Quadratic Discriminant Analysis (QDA) relaxes that shared-covariance assumption, but it needs more parameters and often more data.

## LDA is not PCA

Both LDA and Principal Component Analysis (PCA) can produce lower-dimensional representations, but they answer different questions:

- PCA is unsupervised. It finds directions that explain variation in the feature data without using class labels.
- LDA is supervised. It uses class labels to find directions that help separate the classes, under its modelling assumptions.

The name “Linear Discriminant Analysis” is sometimes used for both the classifier and its projection. In this lesson, LDA refers to the classifier unless explicitly discussing the projection.

## Train LDA with scikit-learn

Iris is a small dataset with three flower species and four numerical measurements.

~~~python
from sklearn.datasets import load_iris
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target,
    test_size=0.25, stratify=iris.target, random_state=42
)

# Standardisation is not a mathematical requirement of every LDA setup,
# but a pipeline makes preprocessing decisions explicit and repeatable.
model = make_pipeline(
    StandardScaler(),
    LinearDiscriminantAnalysis(solver="svd"),
)
model.fit(X_train, y_train)

predicted = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(
    y_test, predicted,
    target_names=iris.target_names,
    zero_division=0,
))

lda = model.named_steps["lineardiscriminantanalysis"]
print("Class priors:", lda.priors_.round(3))
print("Class means shape:", lda.means_.shape)
~~~

LDA does not require the same standardisation as distance-based methods in every case. The pipeline is included to make the data-processing step explicit; test whether scaling changes behaviour for the actual dataset. For small sample sizes or collinear features, solver and shrinkage choices deserve attention.

## When LDA can be useful

- Numerical features have class-conditional distributions that are reasonably close to Gaussian.
- Class covariance patterns are not radically different.
- A linear boundary is appropriate.
- A relatively simple model is desirable.
- The dataset is not so high-dimensional and small-sample that covariance estimation becomes unstable.

LDA can struggle with strong non-Gaussian shapes, severe outliers, very different class covariance structures or many features relative to the number of examples. These are clues to compare other methods, not reasons to assume failure without testing.

## Practical exercise

1. Fit LDA on Iris with the provided split.
2. Inspect the three class means.
3. Compare its class-level report with a linear SVM on the same split.
4. Describe whether the class distributions appear equally spread in a pair of features.
5. Explain how PCA would differ from LDA in its use of labels.
6. Name one reason the shared-covariance assumption might be unrealistic.

### Answer guidance

Class means show the centre of each class in feature space. The shared covariance assumption is about the pattern of variability and correlation, not identical class averages. PCA ignores class labels when identifying its principal directions; LDA uses the labels to find separation.

## Common mistakes

- Assuming LDA is the same as PCA because both can reduce dimensions.
- Forgetting that the usual LDA model assumes shared class covariance.
- Believing the class distributions must have identical means.
- Assuming Gaussian assumptions guarantee a good classifier.
- Treating results on Iris as proof that LDA suits every numerical dataset.
- Confusing discriminant scores with calibrated probability estimates.

## Summary

LDA estimates class priors, class means and a shared covariance structure. It models each class with a Gaussian distribution and compares how well a new example fits each class. The equal-covariance assumption leads to a linear decision boundary. LDA is supervised, unlike PCA, and its suitability depends on whether its distributional assumptions are reasonable.

## Key terminology

- **Generative classifier:** A classifier that models the distribution of features within each class.
- **Class prior:** The probability assigned to a class before seeing the feature values.
- **Mean vector:** The average value of each feature within a class.
- **Covariance:** A measure of how features vary together.
- **Shared covariance:** An assumption that classes have the same covariance matrix.
- **Discriminant score:** A score used to compare how well an example fits each class.
- **PCA:** An unsupervised method that finds directions of greatest overall feature variation.

## Knowledge check

1. Does LDA use class labels?
2. What does the mean vector describe?
3. What does the shared-covariance assumption mean?
4. Why does standard LDA produce a linear boundary?
5. How does LDA differ from PCA?
6. What is one reason covariance estimates may be unreliable?

**Answers:** 1. Yes. 2. The average value of each feature in a class. 3. Classes are modelled with a common covariance matrix. 4. The shared covariance terms cancel in the class-score comparison, leaving a linear expression. 5. LDA uses labels for separation; PCA does not. 6. Too few examples relative to the number of features, collinearity or outliers.

## Further reading

- Scikit-learn, [Linear and Quadratic Discriminant Analysis](https://scikit-learn.org/stable/modules/lda_qda.html).
- Scikit-learn, [LinearDiscriminantAnalysis API](https://scikit-learn.org/stable/modules/generated/sklearn.discriminant_analysis.LinearDiscriminantAnalysis.html).
