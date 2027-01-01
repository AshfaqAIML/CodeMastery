---
lesson_id: MACHINE-LEARNING-ENS-CH09-L02
title: "Bagging and Random Forest Classifiers"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 2
tags: "bagging,random-forest,bootstrap,classification,out-of-bag"
---

# Bagging and Random Forest Classifiers

## Why this matters

A decision tree can change substantially when a few training rows change. This is one reason a single tree may have unstable predictions. **Bagging** trains many learners on bootstrap samples and combines their predictions. A random forest adds random feature selection to make the trees less alike.

The regression version of random forests is developed in Chapter 7. This lesson focuses on the classification case: each tree predicts a class, and the forest combines class predictions or class probabilities.

## Learning objectives

- Explain bootstrap sampling with replacement.
- Describe how bagging combines classifier predictions.
- Explain the extra feature randomness in a random forest.
- Fit a RandomForestClassifier.
- Describe out-of-bag estimates and their limitations.
- Interpret feature importance cautiously.

## Prerequisites

Complete the ensemble foundations lesson and understand decision-tree classification, train/test separation and a basic classification report.

## Bootstrap sampling

A bootstrap sample is drawn from the training rows **with replacement**. A row may appear multiple times in one sample, while another row may not appear at all.

Imagine a training set with 100 examples. A tree receives a random sample of 100 selections from those rows, with replacement. The tree therefore sees a different version of the training data from another tree.

![Each tree is trained on its own bootstrap sample and contributes to a forest vote.](./02-bootstrap-voting.svg)

Bagging trains a learner on each bootstrap sample. For classification, the ensemble commonly uses a majority vote or aggregates class probabilities. Averaging can reduce the instability of a high-variance base learner such as an unconstrained decision tree.

## Why random forests also sample features

If all trees examine every feature at every split, they may repeatedly choose the same strong feature near the root. That can make their structures similar.

A random forest restricts the candidate features considered at a split. The setting `max_features` controls this choice. The random selection makes trees more diverse, although too little feature choice can also weaken each tree.

![Random forests consider a random feature subset at each candidate split.](./02-random-feature-subsets.svg)

The exact default for `max_features` depends on the estimator and version. Set it explicitly when teaching or comparing models, and consult the current scikit-learn documentation.

## Train a random forest classifier

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

forest = RandomForestClassifier(
    n_estimators=250,
    max_features="sqrt",
    min_samples_leaf=2,
    bootstrap=True,
    oob_score=True,
    random_state=42,
    n_jobs=-1,
)
forest.fit(X_train, y_train)

predicted = forest.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(
    y_test, predicted,
    target_names=data.target_names,
    zero_division=0,
))
print("Forest trees:", len(forest.estimators_))
print("OOB score:", round(forest.oob_score_, 3))
print("Class order:", forest.classes_)
~~~

This dataset is included with scikit-learn, so no download is required. The split is only a teaching demonstration. A real project should confirm the dataset's suitability, target meaning, feature availability and evaluation design.

## How the classifier combines trees

Each tree routes an example through its learned split rules and arrives at a predicted class. In the ordinary classifier vote, the forest uses the collection of tree predictions to choose a class.

The estimator can also return averaged class-probability estimates through `predict_proba`. These are averages of the trees' class probability outputs, not automatically calibrated probabilities. Probability quality is a separate evaluation question.

## Out-of-bag estimates

A bootstrap sample does not include every training row. For a given row, trees whose bootstrap samples omitted that row can produce an **out-of-bag (OOB)** prediction. The forest can combine those predictions into an internal estimate of performance.

Enable this with `oob_score=True` when using bootstrap sampling. OOB scoring is useful as an additional diagnostic, but it is not a replacement for a final test set. It also does not fix leakage in the features or a split that fails to represent the future use case.

## Important hyperparameters

| Parameter | Meaning | Main trade-off |
|---|---|---|
| `n_estimators` | Number of trees | More trees cost more but may stabilise the aggregate |
| `max_features` | Candidate features at each split | Changes diversity and individual tree strength |
| `max_depth` | Maximum tree depth | Limits complexity and memory |
| `min_samples_leaf` | Minimum rows in a leaf | Larger leaves smooth decisions |
| `bootstrap` | Whether each tree receives a bootstrap sample | Controls the usual bagging mechanism |
| `max_samples` | Number or fraction of rows sampled per tree | Changes tree diversity and training cost |

Tune a small, justified subset. Do not search every possible combination without considering training time and the amount of data available.

## Feature importance needs care

Random forests can report impurity-based feature importance, calculated from each feature's contribution to split criteria across the trees. This is a useful diagnostic, but it is not evidence that a feature causes the target.

Impurity importance can favour features with many possible split points. Correlated features can share or mask importance. Permutation importance asks a different question: how much a chosen validation metric changes when a feature is shuffled. Neither should be interpreted without feature definitions and domain context.

## Practical exercise

1. Fit a single decision tree and a random forest using the same training split.
2. Record class-level metrics and training time.
3. Enable OOB scoring and compare it with the validation estimate.
4. Vary `n_estimators` and `min_samples_leaf`.
5. Explain which setting changed the model size, stability or complexity.
6. Identify one limitation of impurity-based importance.

### Answer guidance

Keep the final test set untouched while selecting settings. OOB and cross-validation are development diagnostics; they answer related but not identical questions. More trees usually increase compute and memory, while a larger minimum leaf size generally makes each tree less detailed. There is no universal optimum.

## Common mistakes

- Sampling validation or test rows into the bootstrap training process.
- Assuming OOB scoring replaces all other evaluation.
- Using a large forest without measuring prediction cost.
- Treating feature importance as causal evidence.
- Assuming a forest automatically solves class imbalance.
- Confusing the regression average with the classification vote.

## Summary

Bagging fits learners on bootstrap samples and combines their predictions. A random forest adds random feature subsets to create tree diversity. RandomForestClassifier combines class predictions and can provide averaged class-probability estimates. OOB scores and feature importances are useful diagnostics, but neither removes the need for a sound evaluation design.

## Key terminology

- **Bootstrap sample:** A sample drawn with replacement from the training data.
- **Bagging:** Training learners on bootstrap samples and combining their outputs.
- **Random forest:** A bagging-style ensemble of trees with random feature selection.
- **Out-of-bag example:** A training example omitted from a particular tree's bootstrap sample.
- **OOB score:** An internal estimate based on trees that did not train on each row.
- **Impurity importance:** Importance based on split improvements accumulated across trees.
- **Permutation importance:** Change in a metric after randomly shuffling one feature.

## Knowledge check

1. What does “with replacement” mean?
2. Why does a random forest limit candidate features at a split?
3. How does a classification forest combine its trees?
4. What does an out-of-bag prediction use?
5. Why is OOB scoring not a full replacement for a test set?
6. Why should impurity importance not be read as causation?

**Answers:** 1. A selected row can be drawn again. 2. To increase tree diversity. 3. Usually by vote or aggregated class probabilities. 4. Trees whose bootstrap samples omitted that row. 5. It remains an internal estimate and cannot fix poor data or leakage. 6. Split association is not causal evidence and the importance measure has known biases.

## Further reading

- Scikit-learn, [Random forests and extra trees](https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees).
- Scikit-learn, [RandomForestClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html).
