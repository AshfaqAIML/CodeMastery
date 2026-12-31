---
lesson_id: MACHINE-LEARNING-CLF-CH08-L01
title: "k-Nearest Neighbours for Classification"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 1
tags: "classification,knn,nearest-neighbours,distance,voting,scaling"
---

# k-Nearest Neighbours for Classification

## Why this matters

Imagine joining a new class and asking the students sitting nearest to you which study group a new topic belongs to. If most nearby students say “mathematics”, that is a reasonable first guess. A k-nearest-neighbours classifier uses the same idea: find the labelled training examples most similar to a new example, then let them vote on its category.

The earlier nearest-neighbour lesson used the neighbours' numerical answers to estimate a value. Classification is different: the neighbours vote for a label. The distance calculation may look familiar, but the output is a category.

## Learning objectives

By the end of this lesson, you should be able to:
- Explain how kNN classification assigns a label using neighbouring examples.
- Calculate a simple Euclidean distance and majority vote.
- Explain how the choice of k changes the model's behaviour.
- Distinguish uniform voting from distance-weighted voting.
- Explain why scaling matters when features use different units.
- Train a kNN classifier in scikit-learn and inspect its predictions.

## Prerequisites

You should understand rows, features and labels, the idea of a train/test split, and the introductory distance example in the nearest-neighbour regression lesson.

## From a numerical estimate to a class vote

Suppose a training set contains fruit measurements. Each row records weight and width, along with a known class: apple or orange. For a new fruit, kNN calculates its distance from each labelled training example.

With k = 3, it selects the three closest examples. If two are apples and one is an orange, the predicted class is apple.

![Three nearby labelled examples vote for the class of a new example.](./01-knn-class-vote.svg)

The algorithm does not first learn a short equation with a fixed number of coefficients. It stores the training examples and consults them when a new prediction arrives. This is why kNN is often called an instance-based or lazy-learning method.

## Calculate a neighbour vote by hand

For a simple one-dimensional illustration, suppose the distances from a new point to the nearest labelled examples are:

| Example | Distance | Known class |
|---|---:|---|
| A | 0.4 | Red |
| B | 0.7 | Blue |
| C | 0.9 | Red |
| D | 1.3 | Blue |
| E | 1.8 | Blue |

If k = 3, the selected neighbours are A, B and C. Red receives two votes and Blue receives one, so the predicted class is Red.

If k = 5, all examples vote: Red receives two votes and Blue receives three, so the prediction changes to Blue. The choice of k matters.

## What does k control?

A small k lets very local examples dominate. This can capture detailed patterns, but a single unusual or incorrectly labelled example may change the prediction. A large k averages over a wider region. It can make the boundary smoother, but may ignore a small genuine group.

There is no universally correct k. Select it using the development data, for example by cross-validation. Do not choose k by looking at final test performance.

![Smaller and larger neighbour counts produce different decision regions.](./01-knn-decision-regions.svg)

## Uniform and distance-weighted voting

In **uniform voting**, each selected neighbour contributes one vote. In **distance-weighted voting**, closer examples contribute more influence than examples near the edge of the neighbourhood.

Distance weighting can help when the nearest point is much closer than the other selected neighbours. It does not fix poor features or an inappropriate distance measure. If two classes overlap heavily, weighted voting may still be uncertain.

A practical caution: when a query point is exactly on top of a training point, implementations must handle zero distance sensibly. Scikit-learn's distance-weighted mode handles this case.

## Distance and feature scale

Euclidean distance is often calculated as:

\[
d(\mathbf{x},\mathbf{z})=\sqrt{\sum_{j=1}^{p}(x_j-z_j)^2}
\]

Suppose one feature measures age in years (0 to 100) and another measures annual income in rupees (0 to several million). The income difference can dominate the distance simply because its numerical scale is larger.

For numerical features, scaling can put values on comparable ranges. Fit the scaler on training folds only. A scikit-learn Pipeline keeps scaling and classification together during cross-validation.

Not every feature should automatically be scaled in the same way. Categorical values need an appropriate representation and a meaningful distance. Irrelevant or duplicated variables can distort which examples count as neighbours.

## Complete example with scikit-learn

This example uses the Iris dataset, which contains three flower classes and four numerical measurements. A pipeline standardises the features and then fits the neighbour classifier.

~~~python
import numpy as np
from sklearn.datasets import load_iris
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data,
    iris.target,
    test_size=0.25,
    stratify=iris.target,
    random_state=42,
)

model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=5, weights="distance"),
)
model.fit(X_train, y_train)

predictions = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predictions), 3))
print(classification_report(
    y_test, predictions,
    target_names=iris.target_names,
    zero_division=0,
))
print("First five predictions:", predictions[:5])
print("First five actual labels:", y_test[:5])
~~~

The score depends on the split and library version. Treat it as a reproducible demonstration, not a promise about every classification task.

To select k, compare a small candidate set using the same stratified folds on training data. Keep the test set untouched until the model choice is complete.

## When kNN can struggle

- **Many features:** distance becomes less informative when many dimensions contribute noise.
- **Large training sets:** prediction requires comparing a query with stored examples, which can be expensive.
- **Uneven feature scales:** a large-range variable can dominate the distance.
- **Uneven class density:** a larger class may dominate local votes in some regions.
- **Noisy labels:** a small k can follow incorrect local labels.
- **Unhelpful distance:** Euclidean distance may not match the true similarity of the problem.

These are reasons to test kNN against other algorithms, not reasons to reject it in advance.

## Practical exercise

Use Iris or another small labelled numerical dataset.

1. Split the data into training and test sets with stratification.
2. Fit a kNN classifier with k = 1, 3, 5, 9 and 15.
3. Compare uniform and distance-weighted voting.
4. Repeat the experiment with and without feature scaling.
5. Use cross-validation on training data to choose k.
6. Explain one example where the predicted class changes as k changes.

### Answer guidance

Keep the split fixed and make all transformations part of a pipeline. If scaling changes the result, identify which feature ranges may have influenced the unscaled distances. The cross-validation score is for selecting a candidate; the final test score is reported only after that selection. Do not assume that the highest single-fold result is reliable.

## Common mistakes

- Using a neighbour's numerical target average when the task requires a class vote.
- Choosing k on the final test set.
- Scaling the complete dataset before splitting.
- Treating a majority vote as a probability guarantee.
- Assuming distance-weighted voting is always better.
- Using Euclidean distance with raw mixed units without checking its meaning.

## Summary

kNN classification assigns a category by asking nearby labelled examples to vote. The number of neighbours, the distance measure, feature scale and voting rule all influence the prediction. Use a pipeline for scaling, choose settings with development data, and remember that kNN stores examples rather than learning a compact formula.

## Key terminology

- **Neighbour:** A training example close to the query under a chosen distance measure.
- **k:** Number of neighbours used to make a prediction.
- **Uniform vote:** Each selected neighbour has equal influence.
- **Distance weighting:** Closer neighbours contribute more influence.
- **Decision region:** An area of feature space assigned to a predicted class.
- **Instance-based learning:** A method that retains examples and uses them directly at prediction time.

## Knowledge check

1. How does a kNN classifier differ from a kNN regressor?
2. What prediction is made if k = 3 and the selected labels are A, B and A?
3. Why can increasing k change a prediction?
4. What is the difference between uniform and distance-weighted voting?
5. Why should a scaler be fitted within the training pipeline?
6. Give one reason kNN may be slow for a large dataset.

**Answers:** 1. Classification votes for a label; regression combines numerical targets. 2. A. 3. A wider neighbourhood may contain a different class balance. 4. Equal votes versus stronger influence from closer examples. 5. To avoid allowing validation/test information to influence fitted scaling values. 6. Each query may require distance calculations against many stored examples.

## Further reading

- Scikit-learn, [Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html).
- Scikit-learn, [KNeighborsClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html).
