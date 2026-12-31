---
lesson_id: MACHINE-LEARNING-CLF-CH08-L03
title: "Linear Support Vector Machines"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 3
tags: "svm,support-vector-machine,margin,hyperplane,regularisation"
---

# Linear Support Vector Machines

## Why this matters

Imagine separating two teams standing in a field with a rope. Many rope positions may separate the teams, but some leave one team extremely close to the rope. A support vector machine (SVM) looks for a separating boundary that leaves as wide a margin as possible around the closest training examples.

The closest examples matter most to the location of this boundary. They are called **support vectors**. A linear SVM is useful when a straight boundary in the chosen feature space is a reasonable model of the class separation.

## Learning objectives

By the end of this lesson, you should be able to:
- Explain a hyperplane, margin and support vector.
- Describe the role of the regularisation parameter C.
- Explain why SVMs are sensitive to feature scale.
- Train a linear support vector classifier in scikit-learn.
- Distinguish a decision score from a probability.
- Identify situations where a linear boundary is too simple.

## Prerequisites

You should understand a decision boundary, basic vectors and the idea of model generalisation. The algebra is kept at an introductory level.

## A line that separates two classes

With two numerical features, a linear decision boundary is a line. With three features, it is a plane. With more features, the general term is a **hyperplane**.

A linear classifier can be written as:

\[
w_1x_1+w_2x_2+\cdots+w_px_p+b=0
\]

The vector w controls the direction of the boundary, while b shifts its position. One side is assigned to one class and the other side to the second class.

Many separating lines may classify the training data correctly. SVM chooses a boundary that tries to maximise the margin: the distance from the boundary to the closest examples on either side.

![The support vectors are the closest examples that determine the separating margin.](./03-svm-margin-and-support-vectors.svg)

## What are support vectors?

Support vectors are training examples that are most influential in positioning the margin and boundary. Moving a point far away from the boundary often changes little. Moving a support vector can change the fitted classifier.

This gives an important intuition: SVM does not treat every training point as equally important in determining the final boundary. The examples near the edge of the class separation carry special influence.

Real datasets are rarely perfectly separable. Some examples overlap, labels may contain errors, and a straight boundary may not fit the pattern. The regularisation setting controls how the model handles margin violations.

## Understand C

The parameter C controls the penalty for training examples that lie on the wrong side of the margin or are incorrectly classified.

- Larger C places stronger pressure on the training objective to avoid violations. The boundary may fit the training data more closely.
- Smaller C allows more violations in exchange for a wider, more regularised margin.

Do not memorise “large C is bad” or “small C is good”. The suitable value depends on the dataset and should be selected with development data. An overly large C can fit noise; an overly small C can underfit.

![Changing C changes how strongly margin violations are penalised.](./03-svm-regularisation-c.svg)

## Feature scaling matters

SVM optimisation depends on distances and dot products in feature space. If one feature ranges from 0 to 1 and another from 0 to 100,000, the large-scale feature can dominate the geometry.

For most numerical SVM workflows, standardise features within a pipeline. Do not fit the scaler on the full dataset before splitting. If some columns are categorical, transform them appropriately and keep all learned transformations inside the pipeline.

## Train a linear SVM

The example creates a two-feature classification problem and trains a linear kernel SVC. A Pipeline keeps standardisation within the training process.

~~~python
from sklearn.datasets import make_classification
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_classification(
    n_samples=900,
    n_features=2,
    n_informative=2,
    n_redundant=0,
    n_clusters_per_class=1,
    class_sep=1.1,
    random_state=42,
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

model = make_pipeline(
    StandardScaler(),
    SVC(kernel="linear", C=1.0),
)
model.fit(X_train, y_train)

predicted = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(y_test, predicted, zero_division=0))

# The decision function returns signed scores, not probabilities.
scores = model.decision_function(X_test[:5])
print("First five decision scores:", scores.round(3))
~~~

A positive or negative score indicates which side of the learned boundary the example falls on. The magnitude expresses distance-like confidence in the decision function's scale, but it is not automatically a calibrated probability. The existing evaluation chapter covers probability and threshold decisions.

## Linear SVM and sparse data

A linear SVM can work well with many features, including sparse representations. That is why it is often used as a strong traditional baseline for text. The existing text-classification lesson applies a linear SVM after TF-IDF feature extraction; this lesson explains the classifier itself.

For dense small datasets, compare it with other suitable methods. For high-dimensional sparse data, linear methods can be computationally practical where nonlinear kernel SVMs are too expensive.

## Practical exercise

1. Train a linear SVM with C values 0.01, 0.1, 1 and 10.
2. Keep the train/test split fixed.
3. Compare training and test performance.
4. Record the number of support vectors when using SVC.
5. Explain how the boundary might respond to a noisy point close to the margin.
6. Repeat with a pipeline that standardises features and compare with an unscaled experiment.

### Answer guidance

Use cross-validation on training data for selecting C; the held-out test score is for the final report. A higher training score with a weaker validation score may indicate that the model is fitting development noise. The exact number of support vectors depends on the dataset, split and hyperparameter.

## Common mistakes

- Thinking an SVM always produces probabilities. Standard SVC decision scores are not probabilities.
- Ignoring feature scale.
- Assuming the largest C must produce the best model.
- Believing only the support vectors are used anywhere in model training.
- Applying nonlinear kernels before checking whether a linear baseline is adequate.
- Selecting C by repeated inspection of final test performance.

## Summary

A linear SVM learns a separating hyperplane with a large margin. Support vectors are the nearby training examples that help determine the margin. The C parameter controls the penalty for margin violations, creating a trade-off between fit and regularisation. Scaling is important, and decision scores should not be confused with calibrated probabilities.

## Key terminology

- **Hyperplane:** A linear boundary in a feature space.
- **Margin:** The gap between a decision boundary and its closest training examples.
- **Support vector:** A training example that influences the fitted margin and boundary.
- **C:** A parameter controlling the penalty for margin violations.
- **Decision function:** A numerical score used to determine which side of a classifier boundary an example falls on.
- **Linear kernel:** A kernel based on the dot product, producing a linear boundary in the original feature space.

## Knowledge check

1. What does an SVM try to maximise?
2. Which examples are called support vectors?
3. What happens to the penalty for margin violations as C increases?
4. Why is scaling usually important?
5. Are SVC decision scores automatically probabilities?
6. Why should C be selected without using the final test set?

**Answers:** 1. The margin. 2. Examples that help determine the margin/boundary. 3. Violations are penalised more strongly. 4. Feature scale changes the geometry. 5. No. 6. Repeated test-based selection leaks information into model development.

## Further reading

- Scikit-learn, [Support Vector Machines](https://scikit-learn.org/stable/modules/svm.html).
- Scikit-learn, [SVC API](https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html).
- Scikit-learn, [LinearSVC API](https://scikit-learn.org/stable/modules/generated/sklearn.svm.LinearSVC.html).
