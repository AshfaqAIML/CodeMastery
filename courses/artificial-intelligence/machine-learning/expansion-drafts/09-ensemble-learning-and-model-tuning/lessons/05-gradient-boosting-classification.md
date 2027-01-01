---
lesson_id: MACHINE-LEARNING-ENS-CH09-L05
title: "Gradient Boosting for Classification"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 5
tags: "gradient-boosting,classification,histogram-boosting,loss,learning-rate"
---

# Gradient Boosting for Classification

## Why this matters

AdaBoost changes the emphasis placed on training examples after each stage. Gradient boosting takes a broader optimisation view: each new learner is fitted to information about how the current ensemble should change to reduce a chosen loss function.

For classification, gradient-boosted trees build an additive model of class scores. Each stage adds a small correction. The resulting boundary can model complex feature interactions, but the method needs careful control of learning rate, tree size and number of stages.

Chapter 7 explains the regression form of gradient boosting. This lesson focuses on classification probabilities, class decisions and the classifier estimators in scikit-learn.

## Learning objectives

- Explain gradient boosting as an additive sequence of learners.
- Describe the role of a loss function and a learning rate.
- Distinguish gradient boosting from random-forest averaging.
- Train GradientBoostingClassifier and HistGradientBoostingClassifier.
- Explain why the number and size of trees affect overfitting.
- Identify the role and limitations of early stopping.

## Prerequisites

Complete the ensemble foundations and random forest lessons. You should understand decision trees, validation data and the idea of a loss function.

## Build an additive classifier

A gradient-boosting classifier begins with an initial score. A small tree is fitted to information about the current model's loss. Its contribution is added to the ensemble. The process repeats, each time updating the model's prediction scores.

![Gradient boosting adds successive tree contributions to an evolving classification score.](./05-gradient-boosting-additive.svg)

A simplified description is:
1. Start with an initial prediction score.
2. Calculate how the score should change to reduce the loss.
3. Fit a small tree to that correction signal.
4. Add a scaled version of the tree's output.
5. Repeat for further stages.

The learner added at a stage depends on the model already built. This sequential relationship distinguishes boosting from the independent trees of a random forest.

## Learning rate and tree complexity

Important settings include:

- `learning_rate`: scales the contribution of each new tree.
- `n_estimators` or `max_iter`: number of boosting stages.
- `max_depth` or `max_leaf_nodes`: controls the complexity of each tree.
- `min_samples_leaf`: controls the minimum examples in a leaf.
- `l2_regularization`: regularisation setting in histogram-based gradient boosting.

A small learning rate often requires more stages. Deep trees can create complex interactions, but too much complexity can fit noise. A controlled search should vary a few related settings, not every parameter at once.

## Histogram-based gradient boosting

Histogram-based methods group feature values into bins, then use these bins when searching candidate split points. This can reduce the work required for large tabular datasets.

![Histogram binning groups feature values into ranges before split search.](./05-histogram-binning.svg)

Binning is a computational representation. It does not mean that the original training data is replaced permanently by a coarse table for every downstream task. It is part of how the estimator searches for splits.

## Train a histogram gradient boosting classifier

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, stratify=data.target, random_state=42
)

model = HistGradientBoostingClassifier(
    learning_rate=0.08,
    max_iter=150,
    max_leaf_nodes=15,
    min_samples_leaf=15,
    l2_regularization=1.0,
    early_stopping=True,
    random_state=42,
)
model.fit(X_train, y_train)

predicted = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, predicted), 3))
print(classification_report(
    y_test, predicted,
    target_names=data.target_names,
    zero_division=0,
))
print("Iterations used:", model.n_iter_)
~~~

This example demonstrates the API and workflow. In a model-selection exercise, use cross-validation on development data and keep the final test set untouched until settings are fixed. The built-in early stopping uses an internal validation strategy; it does not replace a separate evaluation design.

## Compare gradient boosting and random forest

| Aspect | Random forest | Gradient boosting |
|---|---|---|
| Tree relationship | Trees are generally independent | Trees are added sequentially |
| Main goal | Stabilise predictions through averaging | Improve an additive model stage by stage |
| Main controls | Tree count, depth, feature randomness, leaf size | Learning rate, stages, tree size, regularisation |
| Parallel training | Trees can often be trained in parallel | Boosting stages depend on previous stages |
| Common risk | Cost and correlated tree errors | Overfitting or sensitivity to tuning |

Neither approach is universally better. A random forest is often a good robust starting point. Gradient boosting can be highly effective on structured data, but its tuning and operational profile should be justified.

## Avoid tuning against the test set

If you repeatedly change learning rate, tree size and stage count after viewing test results, the test set has become part of model development. Use a development split or cross-validation to select settings. Evaluate the final selected model once on the held-out test set.

The later hyperparameter-search lesson shows how to automate this process while keeping the search inside a cross-validation design.

## Practical exercise

1. Train RandomForestClassifier and HistGradientBoostingClassifier on the same development split.
2. Compare class-level metrics and training time.
3. Try two or three learning rates and maximum leaf counts.
4. Record the number of boosting iterations used.
5. Explain why a small learning rate may need more iterations.
6. Describe one situation where the forest may be preferable.

### Answer guidance

Keep the evaluation design fixed and select settings using validation data. A lower learning rate reduces each stage's influence, so more stages may be needed. A forest may be preferred for its simpler tuning behaviour, parallel tree training or stable baseline performance. The decision depends on evidence and constraints.

## Common mistakes

- Describing boosting as averaging independent trees.
- Increasing the number of iterations without controlling tree complexity.
- Assuming early stopping removes the need for an untouched test set.
- Treating histogram bins as labels or target categories.
- Selecting settings from repeated final-test experiments.
- Assuming gradient boosting is always stronger than a random forest.

## Summary

Gradient boosting builds a classifier by adding small trees sequentially to improve a loss function. The learning rate, number of stages, tree size and regularisation influence its behaviour. Histogram-based gradient boosting can make split search efficient for tabular data. Compare it with a random forest using the same validation design and retain a final untouched test set.

## Key terminology

- **Gradient boosting:** A sequential additive ensemble that uses loss-gradient information to guide new learners.
- **Additive model:** A prediction formed by adding contributions from multiple components.
- **Learning rate:** A scale applied to each stage's contribution.
- **Boosting stage:** One iteration that adds a new learner.
- **Histogram binning:** Grouping feature values into ranges for efficient split search.
- **Early stopping:** Ending training when a validation criterion stops improving.

## Knowledge check

1. What guides the next learner in gradient boosting?
2. Why are new trees added sequentially?
3. What does the learning rate change?
4. How does a random forest differ from gradient boosting?
5. What is histogram binning used for?
6. Why does early stopping not replace final testing?

**Answers:** 1. Information about how the current model's loss should change. 2. Each new learner improves the existing additive model. 3. The contribution size of each stage. 4. Forest trees are generally independent and averaged; boosting adds trees sequentially. 5. Efficiently searching split thresholds. 6. It is part of training/model development and does not independently estimate final future performance.

## Further reading

- Scikit-learn, [Gradient boosting](https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting).
- Scikit-learn, [HistGradientBoostingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingClassifier.html).
- Scikit-learn, [GradientBoostingClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html).
