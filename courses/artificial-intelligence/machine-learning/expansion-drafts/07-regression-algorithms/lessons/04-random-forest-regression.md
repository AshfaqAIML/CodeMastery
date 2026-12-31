---
lesson_id: MACHINE-LEARNING-EXP07-L04
title: "Random Forest Regression"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 4
tags: "random-forest-regression,bagging,bootstrap,ensemble,variance"
---

# Random Forest Regression

## Why this matters

A single decision tree can be easy to understand, but small changes in the training sample may create a very different tree. One tree might place a split at 10 kilometres; another might place it at 13 kilometres. The predictions can change even when the overall data pattern has not changed much.

A **random forest** combines predictions from many trees. Each tree is trained with a different randomised view of the training examples and features. Averaging their predictions can make the result more stable than relying on one tree.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain how a random forest combines multiple regression trees.
- Describe bootstrap sampling and random feature selection.
- Explain why averaging diverse trees can reduce prediction variance.
- Configure a random forest regressor with important hyperparameters.
- Interpret out-of-bag evaluation at a high level.
- Recognise the cost and interpretation limitations of random forests.

## From one tree to a forest

A random forest is an **ensemble**: a model that combines several individual learners.

For regression, each tree produces a numerical prediction. The forest combines these predictions, usually by taking their average:

`forest prediction = average of tree predictions`

Suppose five trees predict 32, 35, 33, 39 and 31 minutes. The forest prediction is the average of those five values, which is 34 minutes.

The trees are deliberately made different so that their errors are not identical. Averaging models that make different mistakes can reduce variance.

![A random forest trains diverse trees and averages their numerical predictions.](./04-random-forest-ensemble.svg)

## Where does the randomness come from?

Two important ideas introduce diversity.

### Bootstrap samples

Each tree is trained using a **bootstrap sample**: a sample drawn from the training data with replacement. Some original rows may appear more than once in a tree's sample; others may be left out.

### Random feature subsets

When a tree considers a split, it may examine only a random subset of available features. This reduces the tendency for every tree to choose exactly the same early splits.

The combination of bootstrapped rows and random feature choices creates a collection of related but different trees.

![Bootstrap sampling and random feature subsets give each tree a different view of the training set.](./04-bootstrap-and-feature-randomness.svg)

## Fit a random forest regressor

Install the libraries if required:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.datasets import make_friedman1
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import train_test_split

X, y = make_friedman1(
    n_samples=900,
    n_features=8,
    noise=2.0,
    random_state=42
)

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42
)

forest = RandomForestRegressor(
    n_estimators=200,
    max_features=0.8,
    min_samples_leaf=3,
    max_depth=None,
    bootstrap=True,
    random_state=42,
    n_jobs=-1
)

forest.fit(X_train, y_train)
predictions = forest.predict(X_valid)

mae = mean_absolute_error(y_valid, predictions)
rmse = mean_squared_error(y_valid, predictions) ** 0.5

print("Validation MAE:", round(mae, 3))
print("Validation RMSE:", round(rmse, 3))
print("Number of trees:", len(forest.estimators_))
~~~

A random forest usually does not need numerical feature scaling. It still needs a correct feature table, sensible missing-value handling, a valid split and a consistent representation of categorical variables.

## Important hyperparameters

| Setting | Meaning | Trade-off |
|---|---|---|
| `n_estimators` | Number of trees | More trees can stabilise results but cost more time and memory |
| `max_features` | Number or fraction of features considered at a split | Lower values may increase tree diversity but can make individual trees weaker |
| `max_depth` | Maximum depth of each tree | Restricts complexity |
| `min_samples_leaf` | Minimum examples per leaf | Larger leaves make predictions smoother |
| `max_samples` | Number or fraction of rows sampled for each tree | Changes diversity and per-tree training cost |
| `bootstrap` | Whether bootstrap samples are used | Enables the usual bootstrap ensemble design |

The best combination depends on the dataset. Tune a small, reasoned search space with validation or cross-validation.

## Out-of-bag evaluation

When bootstrap sampling is enabled, each tree leaves out some training rows. Those rows are called **out-of-bag** for that tree. A forest can use the trees that did not train on a particular row to produce an out-of-bag prediction for that row.

Out-of-bag scoring can provide a useful internal estimate without creating a separate validation fold for every tree. It does not replace a final test set, and it does not fix a poor dataset split or an invalid feature. Do not use it as a reason to ignore the real future prediction setting.

## Why a forest can improve stability

A single deep tree can react strongly to small sample changes. If many trees are trained on slightly different samples and then averaged, some of those individual variations can cancel.

The forest does not guarantee improvement. If every tree makes a similar systematic mistake, averaging will not remove that bias. If important features are missing or labels are wrong, adding more trees cannot fix the underlying problem.

## Feature importance: useful, but limited

Random forests expose impurity-based feature importance values. These are summaries of how much a feature contributed to split improvements across trees.

Use them as a diagnostic clue, not as a causal explanation. Impurity importance can favour variables with many possible split points or categories, and correlated features can share or mask importance. Permutation importance on a held-out validation set can answer a different question: how much a chosen metric changes when one feature is shuffled.

Always interpret importance alongside feature definitions, validation results and domain knowledge.

## Practical exercise

Fit one decision tree and random forests with 50, 150 and 300 trees. Keep the same split and compare MAE, RMSE, training time and prediction time. Then vary `min_samples_leaf` and explain how smoother leaf predictions affect validation behaviour.

**Answer guidance:** A larger forest may reduce randomness but gains often diminish. More trees cost more. Larger minimum leaf size generally smooths predictions but may introduce underfitting. Do not select a model using the final test set.

![A random forest averages predictions from many diverse regression trees.](./04-random-forest-ensemble.svg)

![Bootstrap samples and random feature subsets create diversity among trees.](./04-bootstrap-and-feature-randomness.svg)

## Knowledge check

1. Why does a random forest train many trees instead of one?
2. What is a bootstrap sample?
3. How does random feature selection create diversity?
4. Why can averaging reduce variance?
5. What does out-of-bag evaluation use?
6. Why should feature importance not be interpreted as causal impact?

## Summary

A random forest averages predictions from many randomized decision trees. Bootstrap samples and random feature subsets help create diversity, and averaging can improve stability. The main trade-offs are model size, training cost, hyperparameter selection and limited interpretability.

## Glossary

- **Ensemble:** a model combining predictions from multiple learners.
- **Random forest:** an ensemble of randomized decision trees.
- **Bootstrap sample:** sample drawn with replacement from a dataset.
- **Bagging:** training learners on bootstrap samples and combining their predictions.
- **Out-of-bag example:** training example omitted from a particular tree's bootstrap sample.
- **Variance:** sensitivity of a fitted model's predictions to changes in the training sample.

## Further reading

- scikit-learn — Random Forests: https://scikit-learn.org/stable/modules/ensemble.html#random-forests
- scikit-learn — RandomForestRegressor: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html
