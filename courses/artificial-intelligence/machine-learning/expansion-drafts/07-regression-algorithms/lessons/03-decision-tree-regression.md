---
lesson_id: MACHINE-LEARNING-EXP07-L03
title: "Decision Tree Regression"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 3
tags: "decision-tree-regression,tree-splits,leaf-nodes,model-complexity"
---

# Decision Tree Regression

## Why this matters

A linear model describes a relationship using a weighted combination of features. But the relationship between inputs and a numerical outcome may change abruptly across different ranges.

For example, a delivery route may take a different amount of time once the number of planned stops passes a certain level. A tree model can represent this by dividing the feature space into regions and predicting a value for each region.

This lesson focuses on regression trees. The classification chapter already introduced decision-tree structure. Here we concentrate on how leaves produce numerical predictions and how tree complexity affects regression performance.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain how a regression tree divides examples into regions.
- Describe how a leaf node produces a numerical prediction.
- Explain how a split can reduce squared prediction error.
- Use depth and minimum-leaf settings to control tree complexity.
- Recognise why one deep tree can be unstable.
- Identify limitations of tree regression, including step-like predictions and weak extrapolation.

## How a regression tree makes a prediction

A **decision tree regressor** asks a sequence of questions about feature values. Each question divides the training examples into smaller groups.

A simplified route-time tree might ask:

1. Is the route distance greater than 12 kilometres?
2. If not, are there more than 5 planned stops?
3. If yes, which terminal leaf contains the example?

Each terminal region is called a **leaf**. For a regression tree using squared-error criterion, the prediction in a leaf is the average target value of the training examples that reached that leaf.

![A regression tree follows feature threshold questions into a leaf that returns a numerical prediction.](./03-regression-tree-path.svg)

For example, if a leaf contains training delivery times of 24, 28, 30 and 34 minutes, the mean prediction is 29 minutes. A new example that follows the same path receives the leaf's learned prediction.

## How are splits chosen?

A tree considers candidate splits. A split is useful when the resulting groups have less target variation than the parent group under the selected criterion.

For squared error, the tree tries to reduce the total squared deviation of target values within the child regions. A split is not chosen because a human thinks it is meaningful; it is selected according to the training objective and the available feature values.

A tree can represent non-linear patterns and feature interactions without requiring polynomial expansion. But its prediction surface is piecewise constant: within a leaf, every input receives the same prediction.

![A regression tree divides the input range into regions with constant predictions.](./03-piecewise-regression-regions.svg)

## Train a regression tree

Install the packages if required:

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

~~~python
import numpy as np

from sklearn.datasets import make_friedman1
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeRegressor

X, y = make_friedman1(
    n_samples=800,
    n_features=6,
    noise=2.0,
    random_state=42
)

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42
)

tree = DecisionTreeRegressor(
    criterion="squared_error",
    max_depth=5,
    min_samples_leaf=8,
    random_state=42
)

tree.fit(X_train, y_train)
predictions = tree.predict(X_valid)

print("Validation MAE:", round(
    mean_absolute_error(y_valid, predictions), 3
))
print("Number of leaves:", tree.get_n_leaves())
print("Tree depth:", tree.get_depth())
~~~

The data is generated locally for teaching. In this example, no feature scaling is required for a tree's threshold comparisons. However, missing-value handling, categorical representation and data leakage still need attention.

## Control tree complexity

A fully grown tree can create many small leaves. It may fit training examples closely but react strongly to small changes in the sample.

Common controls include:

| Setting | Meaning | Typical effect of increasing it |
|---|---|---|
| `max_depth` | Maximum number of levels | Restricts the number of sequential decisions |
| `min_samples_split` | Minimum examples needed to split a node | Prevents splitting very small groups |
| `min_samples_leaf` | Minimum examples in a terminal leaf | Produces broader, less local predictions |
| `max_leaf_nodes` | Maximum number of terminal leaves | Limits total tree regions |
| `ccp_alpha` | Cost-complexity pruning strength | Prunes branches that add too little value |

These settings are hyperparameters. Choose them using validation or cross-validation, not by repeatedly checking the final test set.

## A depth experiment

~~~python
from sklearn.metrics import mean_absolute_error
from sklearn.tree import DecisionTreeRegressor

for depth in [2, 4, 6, 10, None]:
    model = DecisionTreeRegressor(
        max_depth=depth,
        min_samples_leaf=5,
        random_state=42
    )
    model.fit(X_train, y_train)

    train_pred = model.predict(X_train)
    valid_pred = model.predict(X_valid)

    print(
        "depth:", depth,
        "train MAE:", round(mean_absolute_error(y_train, train_pred), 3),
        "validation MAE:", round(mean_absolute_error(y_valid, valid_pred), 3)
    )
~~~

A deeper tree can reduce training error, but validation error may stop improving or become worse. The exact pattern depends on the dataset. The right depth is not necessarily the deepest one.

## Strengths and limitations

**Strengths**

- Captures non-linear relationships and interactions.
- Does not require numerical features to be scaled.
- Can be visualised and explained as a sequence of feature questions.
- Can model different local patterns in separate regions.

**Limitations**

- A single tree can be unstable: small changes in training data may change its splits.
- Predictions are piecewise constant and may show abrupt jumps.
- A tree generally does not extrapolate a smooth trend beyond observed target patterns.
- Deep trees can overfit.
- Feature importance from a tree should not be treated as proof of causation or as an unbiased ranking.

A tree may be a useful interpretable model, but a single tree is not always the best predictive choice. Ensembles such as random forests and gradient boosting combine many trees in different ways.

## Practical exercise

Use the same training and validation partitions to fit trees with depths 2, 4, 6 and unrestricted depth. Plot predicted values against one feature while holding the other features fixed at a chosen example. Explain the step-like changes and identify where the tree appears to fit noise.

**Answer guidance:** More depth generally allows more regions, but validation evidence determines whether those regions help. Avoid interpreting a tree path as a causal explanation.

![A regression tree follows threshold questions to a numerical leaf prediction.](./03-regression-tree-path.svg)

![A regression tree creates piecewise constant predictions across input regions.](./03-piecewise-regression-regions.svg)

## Knowledge check

1. What does a leaf node return in a regression tree?
2. Why can a split reduce squared-error loss?
3. What is the effect of increasing `min_samples_leaf`?
4. Why can a fully grown tree overfit?
5. Why does a regression tree produce step-like predictions?
6. Why is a tree weak at extrapolating a smooth trend?

## Summary

A regression tree divides feature space using threshold questions and predicts a numerical value in each leaf. Tree depth, leaf size and pruning control complexity. Trees can represent non-linear patterns and interactions, but a single tree can be unstable and produce step-like predictions.

## Glossary

- **Regression tree:** a decision tree that predicts a numerical target.
- **Split:** a feature threshold that divides examples into child groups.
- **Leaf:** terminal node that stores a prediction.
- **Piecewise-constant prediction:** prediction that remains constant within each region.
- **Pruning:** removing branches to reduce tree complexity.
- **Minimum leaf size:** minimum number of training examples allowed in a terminal leaf.

## Further reading

- scikit-learn — Decision Trees: https://scikit-learn.org/stable/modules/tree.html
- scikit-learn — DecisionTreeRegressor: https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeRegressor.html
