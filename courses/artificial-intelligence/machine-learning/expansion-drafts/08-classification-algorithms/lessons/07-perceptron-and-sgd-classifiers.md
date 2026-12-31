---
lesson_id: MACHINE-LEARNING-CLF-CH08-L07
title: "Perceptron and SGD Classifiers"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 7
tags: "perceptron,sgdclassifier,linear-model,online-learning,hinge-loss"
---

# Perceptron and SGD Classifiers

## Why this matters

Imagine learning to throw a ball at a target. After each throw, you compare where it landed with where you wanted it to land, then adjust your next attempt. A Perceptron learns a linear classification rule through updates influenced by examples it currently misclassifies.

Stochastic Gradient Descent (SGD) classifiers use a related iterative idea. Instead of computing an update from the entire training dataset at once, they update model parameters using individual examples or small batches. This can make linear models practical for large or continuously arriving datasets.

## Learning objectives

- Explain the Perceptron as a trainable linear classifier.
- Describe how a misclassified example changes its weights.
- Explain stochastic gradient descent and mini-batch updates.
- Distinguish the Perceptron update from a general SGD objective.
- Train an SGDClassifier in scikit-learn.
- Explain the purpose and limitations of incremental learning with partial_fit.

## Prerequisites

You should understand a linear decision boundary, feature vectors, labels and the idea of reducing a loss function.

## A linear score

A linear classifier calculates a score:

\[
s=\mathbf{w}\cdot\mathbf{x}+b
\]

The sign of the score determines which side of the boundary the example belongs to. The weights w control the orientation of the boundary and b controls its position.

The Perceptron starts with weights and bias, then processes labelled examples. When a point is classified correctly, a simple Perceptron update leaves the parameters unchanged. When a point is misclassified, the weights are adjusted in a direction that moves the example towards the correct side.

![A Perceptron update changes the weight vector after a classification mistake.](./07-perceptron-update.svg)

In a binary setup with labels encoded as -1 and +1, an update can be written:

\[
\mathbf{w}\leftarrow\mathbf{w}+\eta y\mathbf{x}
\]

\[
b\leftarrow b+\eta y
\]

where eta is the learning rate and y is the true label. This compact rule illustrates the direction of the adjustment; practical implementations include choices about shuffling, stopping and regularisation.

## What does SGD change?

Stochastic Gradient Descent is an optimisation procedure. It estimates a gradient from a small part of the training data and uses it to update the parameters. A mini-batch may contain one example or a small group.

A linear SGD classifier is not one single loss function. It is a training procedure that can optimise different objectives. For example, hinge loss produces a linear support-vector-style classifier, while log loss trains a logistic classifier. The earlier classification lesson explains logistic regression itself; here the emphasis is on the iterative optimisation method.

![SGD processes examples in mini-batches and updates the model repeatedly.](./07-sgd-mini-batches.svg)

The learning rate and regularisation strength affect training. Scaling numerical features is usually important because large values can produce large updates for their corresponding weights.

## Train an SGD classifier

The example uses a synthetic two-class dataset. Standardisation and SGD are placed inside a pipeline so the scaling values are learned from training data only.

~~~python
from sklearn.datasets import make_classification
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import SGDClassifier

X, y = make_classification(
    n_samples=1200,
    n_features=12,
    n_informative=7,
    n_redundant=2,
    class_sep=1.0,
    random_state=42,
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

model = make_pipeline(
    StandardScaler(),
    SGDClassifier(
        loss="hinge",
        alpha=0.0005,
        max_iter=2000,
        tol=1e-3,
        random_state=42,
    ),
)
model.fit(X_train, y_train)

predicted = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(y_test, predicted, zero_division=0))
~~~

The result can vary with the dataset, split, feature scale and optimiser settings. Do not compare one model's score with another unless the split and evaluation procedure are consistent.

## Incremental learning with partial_fit

Some estimators support incremental updates through `partial_fit`. Rather than fitting on the complete training dataset in one call, the model receives a sequence of batches.

The following example demonstrates the mechanics. The scaler is fitted on the development training data first; only training values are then transformed and passed in batches.

~~~python
import numpy as np
from sklearn.linear_model import SGDClassifier
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler().fit(X_train)
X_train_scaled = scaler.transform(X_train)
X_test_scaled = scaler.transform(X_test)

incremental = SGDClassifier(
    loss="hinge", alpha=0.0005, random_state=42
)
classes = np.unique(y_train)

batch_size = 100
for start in range(0, len(X_train_scaled), batch_size):
    stop = start + batch_size
    incremental.partial_fit(
        X_train_scaled[start:stop],
        y_train[start:stop],
        classes=classes,
    )

incremental_predictions = incremental.predict(X_test_scaled)
print(
    "Incremental accuracy:",
    round(accuracy_score(y_test, incremental_predictions), 3),
)
~~~

This example demonstrates incremental training, not a fully memory-free data pipeline: the training array is already in memory and the scaler was fitted on the training partition. A production streaming system must define how scaling, feature updates, class discovery and monitoring work as new data arrives.

The first call to partial_fit must know the complete class set when it cannot infer all classes from the first batch. Passing the classes explicitly avoids a batch that happens to omit one class from causing a problem.

## Perceptron versus SGDClassifier

A classic Perceptron has a mistake-driven update rule. SGDClassifier is more flexible because the loss function and regularisation can be configured. Both can learn linear decision boundaries, but their training objectives and stopping behaviour are not identical.

| Method | Training idea | Useful note |
|---|---|---|
| Perceptron | Update when an example is misclassified | Simple linear learning rule. |
| SGDClassifier with hinge loss | Stochastic optimisation of hinge-loss objective | Similar margin-oriented goal to a linear SVM. |
| SGDClassifier with log loss | Stochastic optimisation of logistic loss | A linear probabilistic classification model. |

Do not choose a loss only because its name sounds familiar. Match the objective to the task and evaluate the resulting model using the established validation process.

## Practical exercise

1. Train Perceptron and SGDClassifier on the same training split.
2. Use the same scaling pipeline for each model.
3. Record class-level metrics and training time.
4. Change the SGD loss from `hinge` to `log_loss`.
5. Explain which part of the code controls the learning objective.
6. Use partial_fit with several batches and describe what information the model must know at the first call.
7. Identify one challenge in updating a live model as the input distribution changes.

### Answer guidance

Keep the split and feature preparation the same. The Perceptron uses a mistake-driven linear update; SGDClassifier allows the chosen loss to define the objective being optimised. Incremental training does not remove the need for validation, monitoring, versioning or a policy for changes in the feature distribution.

## Common mistakes

- Treating SGD as one classifier rather than an optimisation procedure.
- Forgetting to scale features for a linear iterative model.
- Assuming partial_fit automatically handles changing feature definitions.
- Forgetting to provide the full class set on the first partial_fit call.
- Comparing results from different data splits.
- Assuming every sequence of mini-batches will produce an identical parameter path.

## Summary

The Perceptron learns a linear decision rule through updates when examples are misclassified. SGDClassifier uses stochastic optimisation and can train different linear objectives, such as hinge loss or log loss. Incremental fitting can support batches of new data, but preprocessing, class definitions and monitoring still require careful design.

## Key terminology

- **Perceptron:** A simple linear classifier with a mistake-driven update rule.
- **Weight vector:** Model parameters that determine how features contribute to a score.
- **Bias:** An adjustable offset in the linear score.
- **Stochastic Gradient Descent:** An optimisation method that updates parameters using a subset of examples.
- **Mini-batch:** A small group of examples used to estimate an update.
- **Loss:** A numerical objective used to guide parameter updates.
- **partial_fit:** An estimator method for incremental training on batches.
- **Online learning:** A learning setup in which new examples are processed over time.

## Knowledge check

1. What causes a classic Perceptron update?
2. What does the weight vector control?
3. Is SGD itself a single loss function?
4. What is a mini-batch?
5. Why should the feature scaler be fitted on training data?
6. Why should the class list be provided to the first partial_fit call?
7. Does incremental training remove the need for validation?

**Answers:** 1. A classification mistake. 2. The contribution and direction of features in the linear score. 3. No, it is an optimisation procedure. 4. A small group of examples used for one update. 5. To avoid leakage and keep evaluation honest. 6. The first batch may not contain every class. 7. No.

## Further reading

- Scikit-learn, [SGDClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.SGDClassifier.html).
- Scikit-learn, [Perceptron API](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Perceptron.html).
- Scikit-learn, [Stochastic Gradient Descent](https://scikit-learn.org/stable/modules/sgd.html).
