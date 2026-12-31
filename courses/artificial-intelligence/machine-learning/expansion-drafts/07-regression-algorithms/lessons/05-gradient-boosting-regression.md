---
lesson_id: MACHINE-LEARNING-EXP07-L05
title: "Gradient Boosting Regression"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 5
tags: "gradient-boosting,boosted-trees,histogram-gradient-boosting,learning-rate"
---

# Gradient Boosting Regression

## Why this matters

A random forest builds many trees that can be trained independently and then averages their predictions. Gradient boosting follows a different strategy: it builds an additive model in stages. Each new small tree is trained to improve the current ensemble according to a chosen loss function.

This sequential process can create a highly accurate regression model, but its behaviour depends on settings such as learning rate, tree size and number of boosting stages.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain gradient boosting as a sequence of additive learners.
- Describe the idea of a new tree correcting patterns left by the current model.
- Distinguish boosting from the parallel tree-building idea in random forests.
- Explain learning rate, number of boosting stages and tree complexity.
- Fit a histogram-based gradient boosting regressor.
- Use validation evidence and early stopping to control training.

## The boosting idea

A gradient boosting model begins with a simple prediction, such as a constant value. It then adds a sequence of small models, often shallow decision trees.

At each stage, the new learner is fitted to information about the errors or loss gradients of the current ensemble. The combined model gradually improves according to its training objective.

A simplified view is:

1. Start with an initial prediction.
2. Calculate how the current predictions should change to reduce the loss.
3. Fit a small tree to that correction information.
4. Add a scaled contribution from the new tree.
5. Repeat for more stages.

![Gradient boosting adds small trees sequentially so later trees improve the current ensemble.](./05-gradient-boosting-stages.svg)

This is not the same as training a collection of unrelated trees and averaging them. The order of the trees matters because each stage depends on the current ensemble.

## Learning rate and number of stages

Two important settings control how boosting develops:

- **Learning rate:** how strongly each new tree contributes to the ensemble.
- **Number of boosting stages:** how many successive learners are added.

A smaller learning rate makes each step more cautious. It often needs more stages to reach a similar training fit. A larger rate can learn quickly but may overshoot or fit noise when combined with too much complexity.

The relationship between learning rate and number of stages should be tuned together. There is no universal best value.

## Control the size of each tree

Boosting commonly uses small trees rather than unrestricted deep trees. Important controls include:

- Maximum number of leaves.
- Maximum depth, where supported.
- Minimum number of samples in a leaf.
- L2 regularisation.
- Early stopping when validation improvement no longer continues.

Small learners encourage the ensemble to build complexity gradually. If each learner is too flexible, the ensemble can overfit more quickly.

## Fit a histogram gradient boosting regressor

Histogram-based gradient boosting groups numerical feature values into bins before finding split thresholds. This can make training efficient for many tabular datasets.

Install the packages if required:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.datasets import make_friedman1
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import train_test_split

X, y = make_friedman1(
    n_samples=1000,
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

model = HistGradientBoostingRegressor(
    learning_rate=0.08,
    max_iter=180,
    max_leaf_nodes=15,
    min_samples_leaf=15,
    l2_regularization=1.0,
    early_stopping=True,
    random_state=42
)

model.fit(X_train, y_train)
predictions = model.predict(X_valid)

mae = mean_absolute_error(y_valid, predictions)
rmse = mean_squared_error(y_valid, predictions) ** 0.5

print("Validation MAE:", round(mae, 3))
print("Validation RMSE:", round(rmse, 3))
print("Iterations used:", model.n_iter_)
~~~

The `early_stopping` option uses an internal validation portion of the training data when supported by the estimator. The outer validation set in this lesson remains available for model comparison. Do not pass the final test data into the fit call.

## Compare learning-rate choices

The following experiment keeps tree settings broadly similar and varies the learning rate. It is a controlled demonstration, not an exhaustive hyperparameter search.

~~~python
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error

for rate in [0.03, 0.08, 0.15]:
    model = HistGradientBoostingRegressor(
        learning_rate=rate,
        max_iter=200,
        max_leaf_nodes=15,
        min_samples_leaf=15,
        early_stopping=True,
        random_state=42
    )

    model.fit(X_train, y_train)
    predictions = model.predict(X_valid)

    print(
        "learning rate:", rate,
        "iterations:", model.n_iter_,
        "validation MAE:", round(
            mean_absolute_error(y_valid, predictions), 3
        )
    )
~~~

A lower learning rate may need more iterations. An aggressive rate may reach a strong training fit quickly but can become less stable. Compare validation performance and training behaviour rather than assuming a fixed rate is best.

## Boosting versus random forests

| Aspect | Random forest | Gradient boosting |
|---|---|---|
| Main strategy | Train many randomized trees and average | Add trees sequentially to improve the current ensemble |
| Tree relationship | Trees can usually be trained independently | Each stage depends on the current model |
| Main control ideas | Number of trees, depth, feature randomness, leaf size | Learning rate, number of stages, leaf count, regularisation |
| Training | Often parallelisable across trees | Sequential across boosting stages |
| Common strength | Stable strong baseline for tabular tasks | Can model complex patterns with careful tuning |
| Common risk | Larger forests use more memory and can be less interpretable | Can be sensitive to tuning and noisy labels |

Neither approach is always better. Data size, noise, feature quality, training constraints and validation results matter.

## Early stopping and overfitting

As more trees are added, training loss often continues to decrease. Validation performance may improve initially, then level off or worsen. Early stopping aims to stop training when additional stages no longer improve the estimator's internal validation criterion.

Early stopping is a training control, not a substitute for an outer evaluation design. Keep a final test set separate and use the same test set only after the model selection process is complete.

## Strengths and limitations

**Strengths**

- Captures non-linear relationships and interactions.
- Often performs strongly on structured tabular data.
- Handles mixed scales without requiring standard scaling for tree splits.
- Can model complex patterns using relatively small trees.

**Limitations**

- Training is sequential and may be slower than parallel forest training.
- Results can depend on tuning choices.
- Noisy labels and outliers can mislead some loss settings.
- The fitted ensemble is harder to explain than one shallow tree.
- Like many tree ensembles, it does not naturally extrapolate smooth trends far beyond the training support.

## Practical exercise

Compare a random forest and histogram gradient boosting regressor on the same training and validation partitions. Vary learning rate and maximum leaf count for boosting. Record validation MAE, RMSE, training time and model complexity. Explain which model you would choose under a limited training-time budget.

**Answer guidance:** Select based on the task and validation evidence. A slightly weaker model may be preferable when it is faster, easier to maintain or more stable. Do not use the final test score to tune the settings.

![Gradient boosting adds successive learners to improve the current prediction.](./05-gradient-boosting-stages.svg)

![Random forests average independent trees while boosting adds trees sequentially.](./05-random-forest-vs-boosting.svg)

## Knowledge check

1. How does gradient boosting differ from random forest averaging?
2. What does a boosting stage add?
3. What is the effect of learning rate?
4. Why are small trees often used as boosting learners?
5. What does early stopping attempt to prevent?
6. Why does a final test set remain necessary?

## Summary

Gradient boosting builds an additive sequence of small learners. Later trees improve the current ensemble according to the training objective. Learning rate, number of stages and tree complexity control the process. Tune using validation data and keep the final test set untouched until the selected approach is fixed.

## Glossary

- **Boosting:** sequentially adding learners to improve an existing ensemble.
- **Additive model:** prediction formed by adding contributions from multiple components.
- **Learning rate:** scale applied to each new boosting contribution.
- **Boosting stage:** one step that adds a learner to the ensemble.
- **Early stopping:** stopping training when validation improvement no longer continues.
- **Histogram gradient boosting:** gradient boosting that groups numerical feature values into bins for split search.

## Further reading

- scikit-learn — Gradient Boosting: https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting
- scikit-learn — HistGradientBoostingRegressor: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingRegressor.html
