---
lesson_id: MACHINE-LEARNING-ENS-CH09-L07
title: "Hyperparameter Search and Reliable Tuning"
chapter_id: MACHINE-LEARNING-ENS-CH09
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 7
tags: "hyperparameter,tuning,grid-search,randomized-search,cross-validation,nested-cv"
---

# Hyperparameter Search and Reliable Tuning

## Why this matters

A model has settings that are learned from data, such as tree split values, and settings chosen before training, such as the maximum depth of a tree. The second group are **hyperparameters**. Their values can strongly influence how well a model generalises.

Trying settings by hand can become confusing. An automated search can compare a defined set of candidates using cross-validation. But search itself can overfit: the more configurations you try against the same validation results, the more likely you are to select one that benefited from chance.

## Learning objectives

- Distinguish learned model parameters from hyperparameters.
- Design a small and meaningful search space.
- Use GridSearchCV and RandomizedSearchCV.
- Place preprocessing and estimators inside the searched pipeline.
- Explain how cross-validation is used during search.
- Describe selection optimism and nested cross-validation.
- Separate model selection, refitting and final test evaluation.

## Parameters and hyperparameters

A **model parameter** is learned from the training examples. For a linear model, its coefficients are parameters. A decision tree learns its feature thresholds and leaf predictions.

A **hyperparameter** is selected by the practitioner or search process before the estimator learns its parameters. Examples include:
- Maximum tree depth.
- Number of trees in a forest.
- Minimum samples in a leaf.
- Learning rate in boosting.
- Number of neighbours in kNN.
- Regularisation strength.

A hyperparameter search does not magically know which model is best. It compares the candidates you allow it to consider, using the scoring rule and data partitions that you specify.

## Design a search space first

A search space should be:
- **Relevant:** vary settings that matter for the estimator.
- **Small enough to compute:** avoid a huge grid without a reason.
- **Plausible:** use values that are sensible for the data size and task.
- **Reproducible:** record the candidates, scoring, folds, random seed and library versions.

A grid search tests every combination in a finite set. If four settings have 3, 4, 2 and 3 candidate values, the total is 3 × 4 × 2 × 3 = 72 combinations. With five-fold cross-validation, that can mean 360 candidate fits before the final refit.

A randomised search samples a fixed number of combinations from the candidate distributions or lists. It is useful when the space is large or some settings have many possible values.

![Grid search evaluates every specified combination; randomized search samples a fixed number of combinations.](./07-search-workflow.svg)

## Use RandomizedSearchCV

The example tunes a random forest classifier on the development training data. The final test set is split off before searching and is not used to choose settings.

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import (
    GridSearchCV,
    RandomizedSearchCV,
    StratifiedKFold,
    train_test_split,
)

data = load_breast_cancer()
X_dev, X_test, y_dev, y_test = train_test_split(
    data.data, data.target,
    test_size=0.20, stratify=data.target, random_state=42
)

parameter_space = {
    "n_estimators": [100, 200, 300],
    "max_depth": [None, 4, 7, 12],
    "min_samples_leaf": [1, 2, 4],
    "max_features": ["sqrt", 0.5, 0.8],
}

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
search = RandomizedSearchCV(
    estimator=RandomForestClassifier(
        random_state=42, n_jobs=1
    ),
    param_distributions=parameter_space,
    n_iter=12,
    scoring="f1_macro",
    cv=cv,
    refit=True,
    random_state=42,
    n_jobs=-1,
)
search.fit(X_dev, y_dev)

print("Best settings:", search.best_params_)
print("Best mean CV score:", round(search.best_score_, 3))

# refit=True has fitted the best candidate on all development rows.
test_prediction = search.predict(X_test)
print("Final test accuracy:", round(
    accuracy_score(y_test, test_prediction), 3
))

# A deliberately small grid: every listed combination is evaluated.
small_grid = {
    "max_depth": [None, 6],
    "min_samples_leaf": [1, 2],
}
grid = GridSearchCV(
    estimator=RandomForestClassifier(random_state=42, n_jobs=1),
    param_grid=small_grid,
    scoring="f1_macro",
    cv=cv,
    refit=True,
    n_jobs=1,
)
grid.fit(X_dev, y_dev)
print("Grid best settings:", grid.best_params_)
print("Grid best mean CV score:", round(grid.best_score_, 3))
~~~

The code keeps the test set separate. In a real project, report the metric chosen for the task rather than relying only on accuracy; the existing evaluation lessons explain how metrics should reflect error consequences.

## Grid search or randomised search?

| Search | Behaviour | Suitable situation |
|---|---|---|
| GridSearchCV | Tries every specified combination | Small, carefully selected set of values |
| RandomizedSearchCV | Samples a fixed number of combinations | Larger spaces or limited compute budget |

Both use cross-validation when configured with a CV splitter. Both can refit the selected estimator on all data passed to `fit` when `refit=True`. Both can overfit the search procedure if the search space is repeatedly changed after inspecting the same results.

## Why tuning can overfit

Suppose you try 1000 configurations. Even if many perform similarly, some may receive unusually high validation scores by chance. Selecting the maximum score tends to select a candidate with both genuine quality and some positive random fluctuation.

This is sometimes called **selection optimism**. Cross-validation reduces dependence on one split, but the best result from a large search can still be optimistic. Repeatedly changing the search after seeing results can increase this effect.

![Nested cross-validation separates hyperparameter selection from outer performance estimation.](./07-nested-cross-validation.svg)

## Nested cross-validation

Nested cross-validation uses two levels:
- **Inner loop:** search for hyperparameters.
- **Outer loop:** estimate how well the entire selection procedure generalises.

Each outer fold is held out from the inner search. The search only sees the outer training portion, chooses settings within it, then the selected estimator is evaluated on the outer validation fold. The outer scores summarise the model-selection procedure.

For a final applied project, you can also keep a completely separate test set. Nested CV is especially useful when a reliable performance estimate is needed and the dataset is not large enough to reserve a large independent test set.

~~~python
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import (
    RandomizedSearchCV,
    StratifiedKFold,
    cross_val_score,
)

# Iris keeps this nested-search demonstration small enough to run quickly.
iris = load_iris()
X, y = iris.data, iris.target

space = {
    "n_estimators": [30, 50],
    "max_depth": [None, 4, 8],
    "min_samples_leaf": [1, 2],
    "max_features": ["sqrt", 0.5],
}

inner = StratifiedKFold(n_splits=3, shuffle=True, random_state=10)
outer = StratifiedKFold(n_splits=3, shuffle=True, random_state=20)

search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42, n_jobs=1),
    param_distributions=space,
    n_iter=3,
    scoring="f1_macro",
    cv=inner,
    refit=True,
    random_state=42,
    n_jobs=1,
)

outer_scores = cross_val_score(
    search, X, y,
    scoring="f1_macro",
    cv=outer,
    n_jobs=1,
)
print("Outer scores:", outer_scores.round(3))
print("Nested-CV mean:", round(outer_scores.mean(), 3))
print("Nested-CV standard deviation:", round(outer_scores.std(), 3))
~~~

The nested result estimates the generalisation of the full search procedure on this dataset and setup. It is not a guarantee of future performance and may still have uncertainty, especially with limited examples or unstable splits.

## Search pipelines, not isolated steps

If the model needs imputation, encoding or scaling, place those transformations inside a Pipeline and search the full pipeline. Then each cross-validation training fold fits its own transformation. The validation fold is transformed using the training-fold values only.

This is especially important for scaling, imputation, feature selection and text-vectoriser vocabulary. Searching a model after preprocessing the entire dataset can leak information before the search begins.

## Make tuning reproducible and affordable

Record:
- Dataset version and split strategy.
- Estimator and parameter search space.
- Scoring function and why it was selected.
- Cross-validation splitter and number of folds.
- Random seeds and library versions.
- Number of candidate configurations and total fit count.
- Best settings, mean and spread of validation scores.
- Fit time, prediction time and final test result.

Use parallelism carefully. Setting all nested searches and all estimators to use every processor can oversubscribe the machine and make the run slower. Choose one level for parallel work or keep inner estimators single-threaded while the search parallelises candidates.

## Practical exercise

1. Create a train/test split before tuning.
2. Search a random forest with RandomizedSearchCV and at least three hyperparameters.
3. Record the best settings and the distribution of candidate scores.
4. Repeat with a smaller search budget and compare runtime.
5. Use a GridSearchCV on a smaller subset of the search space.
6. Explain how nested cross-validation differs from ordinary cross-validation used inside search.
7. State when you would prefer an independent test set.

### Answer guidance

There is no requirement that the best hyperparameters be identical across repeated splits. Search outputs depend on the training data, folds, scoring function and random seed. A nested design evaluates the selection procedure using outer folds that the inner search never sees. A separate final test set remains valuable when enough data is available and the test set can remain untouched.

## Common mistakes

- Confusing model parameters with hyperparameters.
- Creating an enormous grid without considering the number of model fits.
- Using the final test set to choose hyperparameters.
- Preprocessing the full dataset before cross-validation.
- Reporting only the maximum fold score rather than the distribution.
- Repeatedly altering the search after inspecting the same validation results.
- Running nested parallelism that oversubscribes the computer.
- Assuming nested cross-validation removes all uncertainty.

## Summary

Hyperparameter search compares candidate settings using a defined scoring rule and cross-validation procedure. GridSearchCV tests every specified combination; RandomizedSearchCV samples a fixed number. Search can overfit its validation results, especially after many candidates or repeated redesigns. Nested cross-validation separates inner selection from outer performance estimation. Keep preprocessing inside the searched pipeline and reserve final test evaluation for the selected model.

## Key terminology

- **Model parameter:** A value learned from training data.
- **Hyperparameter:** A setting selected before model fitting.
- **Search space:** Candidate values or distributions considered by the search.
- **GridSearchCV:** Exhaustive search over a finite parameter grid with cross-validation.
- **RandomizedSearchCV:** Search over sampled parameter combinations.
- **Selection optimism:** Overly positive performance estimate caused by selecting the best among noisy validation results.
- **Nested cross-validation:** An inner selection loop inside an outer evaluation loop.
- **Refit:** Fitting the selected estimator on all data supplied to the search.
- **Out-of-fold:** Predictions for examples held out from the base model's corresponding fit.

## Knowledge check

1. What is the difference between a model parameter and a hyperparameter?
2. How many combinations are tested by a four-setting grid with 3, 4, 2 and 3 values?
3. When is RandomizedSearchCV useful?
4. What does refit=True do after the search?
5. Why can selecting the best of many validation scores be optimistic?
6. What happens in the inner and outer loops of nested CV?
7. Why should preprocessing be inside the searched Pipeline?

**Answers:** 1. Parameters are learned; hyperparameters are selected before fitting. 2. 72 combinations. 3. When the space is large or a fixed compute budget is preferred. 4. Fits the selected estimator on all data passed to search.fit. 5. The maximum may include positive random fluctuation. 6. Inner selects settings; outer estimates the whole selection procedure. 7. So each fold learns transformations only from its training portion.

## Further reading

- Scikit-learn, [Grid search and randomised parameter optimisation](https://scikit-learn.org/stable/modules/grid_search.html).
- Scikit-learn, [GridSearchCV API](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).
- Scikit-learn, [RandomizedSearchCV API](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html).
- Scikit-learn, [Nested versus non-nested cross-validation example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html).
