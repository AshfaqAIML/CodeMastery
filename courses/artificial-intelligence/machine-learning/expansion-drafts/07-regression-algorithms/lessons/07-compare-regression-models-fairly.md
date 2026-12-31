---
lesson_id: MACHINE-LEARNING-EXP07-L07
title: "Compare Regression Models Fairly"
chapter_id: MACHINE-LEARNING-EXP07
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 45
order: 7
tags: "regression-model-selection,model-comparison,mae,rmse,r2,validation"
---

# Compare Regression Models Fairly

## Why this matters

A model comparison is only useful when the models are evaluated fairly. If one model receives cleaner data, a different split or information from the test set, its score cannot be compared honestly with the others.

This lesson brings the regression algorithms together under one experiment design. You will compare a simple baseline, polynomial Ridge, a decision tree, a random forest and histogram gradient boosting. The goal is to select a model using development evidence and then evaluate the chosen approach on a final test set once.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why regression candidates need the same prediction task and evaluation design.
- Establish a baseline before comparing advanced models.
- Compare regression models using MAE, RMSE and R² with correct interpretation.
- Keep model selection separate from final test evaluation.
- Include residual checks, runtime and complexity in a model-selection decision.
- Write a reproducible record explaining why a model was selected.

## Begin with the prediction contract

Before fitting candidate algorithms, define:

- What one row represents.
- The target quantity and its unit.
- The moment at which the prediction must be available.
- Which features are allowed at that moment.
- The population and time period to which the model should generalise.

For example, when predicting delivery duration at dispatch, actual arrival time and final delivery duration are target sources, not valid input features. All models must receive the same permitted input columns.

## Use a credible baseline

A baseline is a simple reference that helps answer whether a more complex model adds value. For regression, a common starting point is a constant prediction such as the training-set median or mean.

The canonical Chapter 9 lesson *Baselines First* covers baseline design and the business reasoning behind it. In this comparison, the median baseline gives a common reference point for every candidate.

A baseline is not an opponent chosen to make the model look impressive. It should be a sensible simple alternative.

## Compare the same partitions

A fair model comparison uses the same training and validation examples for every candidate.

A simple three-way design is:

- **Training:** fit candidate models.
- **Validation:** compare settings and select a candidate.
- **Final test:** estimate the selected model's performance after the decision is fixed.

For time-dependent data, replace random splitting with chronological validation. For repeated customers, devices or routes, consider a group-aware design. The split should match the way genuinely new examples will arrive.

## Choose metrics that answer the question

Regression metrics describe different aspects of error.

| Metric | What it tells you | Important limitation |
|---|---|---|
| MAE | Average absolute error in target units | Gives a similar linear penalty to every absolute error |
| RMSE | Error in target units with stronger emphasis on large misses | Can be dominated by a few extreme errors |
| R² | Improvement relative to a mean-prediction reference under its definition | Can be negative and does not describe error in the target's units |

Do not choose a metric merely because it gives the largest-looking score. For delivery duration, MAE can be easy to explain as an average number of minutes missed. RMSE may be important when very large errors are particularly harmful. R² can offer supporting context but should not replace an interpretable error measure.

## Complete comparison example

The example uses the Friedman synthetic regression dataset. It contains a known mixture of linear and non-linear relationships plus random noise. The purpose is to demonstrate the comparison workflow, not to claim that one algorithm always wins.

Install packages if needed:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
from sklearn.base import clone
from sklearn.datasets import make_friedman1
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import (
    HistGradientBoostingRegressor,
    RandomForestRegressor
)
from sklearn.linear_model import Ridge
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.tree import DecisionTreeRegressor

# Reproducible synthetic numerical-prediction task.
X, y = make_friedman1(
    n_samples=1800,
    n_features=8,
    noise=1.5,
    random_state=42
)

# Reserve the final test set first.
X_development, X_test, y_development, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

# Use part of development data for model comparison.
X_train, X_valid, y_train, y_valid = train_test_split(
    X_development,
    y_development,
    test_size=0.25,
    random_state=42
)

models = {
    "Median baseline": DummyRegressor(strategy="median"),

    "Polynomial Ridge": make_pipeline(
        PolynomialFeatures(degree=2, include_bias=False),
        StandardScaler(),
        Ridge(alpha=5.0)
    ),

    "Decision tree": DecisionTreeRegressor(
        max_depth=6,
        min_samples_leaf=10,
        random_state=42
    ),

    "Random forest": RandomForestRegressor(
        n_estimators=150,
        max_features=0.8,
        min_samples_leaf=3,
        random_state=42,
        n_jobs=-1
    ),

    "Histogram gradient boosting": HistGradientBoostingRegressor(
        max_iter=150,
        learning_rate=0.08,
        max_leaf_nodes=15,
        min_samples_leaf=15,
        l2_regularization=1.0,
        random_state=42
    )
}

validation_results = []

for name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_valid)

    mae = mean_absolute_error(y_valid, predictions)
    rmse = mean_squared_error(y_valid, predictions) ** 0.5
    r2 = r2_score(y_valid, predictions)

    validation_results.append({
        "model": name,
        "MAE": mae,
        "RMSE": rmse,
        "R2": r2
    })

# Sort using the primary metric selected for this example.
validation_results.sort(key=lambda row: row["MAE"])

for row in validation_results:
    print(
        row["model"],
        "MAE:", round(row["MAE"], 3),
        "RMSE:", round(row["RMSE"], 3),
        "R2:", round(row["R2"], 3)
    )

# Select one model using validation MAE.
best_name = validation_results[0]["model"]
selected_model = clone(models[best_name])

# Refit the selected model on all development examples.
selected_model.fit(X_development, y_development)

# Use the final test set once, after model selection is complete.
test_predictions = selected_model.predict(X_test)

print("\nSelected model:", best_name)
print("Final test MAE:", round(
    mean_absolute_error(y_test, test_predictions), 3
))
print("Final test RMSE:", round(
    mean_squared_error(y_test, test_predictions) ** 0.5, 3
))
print("Final test R2:", round(
    r2_score(y_test, test_predictions), 3
))
~~~

On the documented environment used for this chapter, the validation results were:

| Candidate | Validation MAE | Validation RMSE | Validation R² |
|---|---:|---:|---:|
| Median baseline | 4.218 | 5.131 | -0.002 |
| Polynomial Ridge | 1.597 | 2.051 | 0.840 |
| Decision tree | 2.462 | 3.044 | 0.648 |
| Random forest | 1.783 | 2.259 | 0.806 |
| Histogram gradient boosting | 1.418 | 1.809 | 0.876 |

Histogram gradient boosting had the lowest validation MAE in this run. After selecting it, the model was refitted on the full development data and evaluated once on the final test set. The observed final test metrics were MAE 1.463, RMSE 1.874 and R² 0.865.

These values are reproducibility checks for this generated dataset and specified random seed. They are not expected performance levels for a real delivery dataset, and the result does not establish that gradient boosting is universally best.

## Why the winner is not always the best operational choice

A small validation improvement may not justify a major increase in training time, memory use, prediction latency or maintenance complexity.

Model selection should consider:

- Validation performance and variation across folds.
- Error patterns for important ranges and groups.
- Model size, training time and prediction time.
- Interpretability and the need to explain individual predictions.
- Availability of required features at prediction time.
- Ease of retraining and monitoring.
- Stability when the training sample changes.

For a regulated or highly interpretable use case, a slightly weaker regularised linear model may be preferred. For a high-volume tabular prediction service, an ensemble may be appropriate if it meets operational constraints. The task owner must decide which trade-offs matter.

## Residual analysis before final acceptance

For the selected model, calculate validation residuals and review:

- Residuals against predicted values.
- Residuals against important numerical features.
- Errors by meaningful groups and time windows.
- The largest positive and negative residuals.
- Cases where prediction errors exceed an operational tolerance.

Chapter 6 of this chapter explains how to interpret these patterns. Do not accept a model just because one aggregate metric is low. A model may have a small average error while failing badly for a group that matters.

## A model-selection record

Complete a table like this before final evaluation:

| Item | Record |
|---|---|
| Prediction question | What is being predicted and for whom? |
| Prediction moment | When must the estimate be produced? |
| Target unit | Minutes, rupees, units or other quantity |
| Feature contract | Inputs available at prediction time |
| Split design | Random, chronological or group-aware and why |
| Baseline | Simple reference method |
| Primary metric | Chosen measure and business reason |
| Supporting metrics | Additional views of model behaviour |
| Selected model | Candidate chosen using validation only |
| Rejected alternatives | Why they were not selected |
| Residual findings | Important patterns and unresolved issues |
| Test result | Final one-time estimate |
| Limitations | Known conditions where performance may be weaker |

## Common comparison mistakes

- **Different data splits:** scores are no longer directly comparable.
- **Different features without explanation:** one model may receive information another does not.
- **Tuning on the test set:** the final test set becomes part of development.
- **Reporting one metric only:** the model's error pattern remains hidden.
- **Ignoring the baseline:** the candidate's extra complexity may add little value.
- **Choosing the most complex model automatically:** complexity brings operational costs and additional failure modes.

## Practical exercise

Replace the synthetic data with a documented regression dataset. Create the prediction contract, choose an appropriate split and compare at least four model families. Keep a copy of the baseline and report validation metrics before opening the final test set.

Write a short decision memo that answers:

1. Which candidate gave the strongest validation result?
2. Did residual plots reveal weaknesses?
3. Was the performance difference large enough to justify the complexity?
4. What is the final test result after selection?
5. What evidence would make you reconsider the choice later?

**Answer guidance:** There is no universal winner. A strong submission explains the split, metrics, residual behaviour, model costs and why the selected model meets the task requirements.

![A fair regression comparison uses shared partitions and a separate final test set.](./07-model-comparison-workflow.svg)

![Validation guides model selection while final test data remains isolated until the end.](./07-validation-versus-test.svg)

## Knowledge check

1. Why must all models use the same training and validation partitions?
2. What is the role of a baseline?
3. How does MAE differ from RMSE?
4. Why is R² insufficient as the only regression measure?
5. When should the final test set be used?
6. What other considerations may outweigh a small validation-score improvement?

## Summary

Compare regression algorithms under the same prediction contract, feature set, split and evaluation criteria. Establish a baseline, use validation evidence to select a candidate, inspect residuals and account for operational cost. Refit the selected approach on development data and evaluate the final test set only after the choice is fixed.

## Glossary

- **Model comparison:** evaluating candidate models under a common experimental design.
- **Baseline:** simple reference method used to judge whether added model complexity provides value.
- **Validation set:** held-out development data used for model and setting selection.
- **Final test set:** data kept aside for a final performance estimate.
- **Model selection:** choosing a candidate based on defined validation criteria.
- **Residual review:** inspection of prediction errors to find systematic weaknesses.

## Further reading

- scikit-learn — Model evaluation: https://scikit-learn.org/stable/modules/model_evaluation.html
- scikit-learn — Cross-validation: https://scikit-learn.org/stable/modules/cross_validation.html
- scikit-learn — Common pitfalls: https://scikit-learn.org/stable/common_pitfalls.html
