---
lesson_id: MACHINE-LEARNING-EXP11-L06
title: "Model Stability: Would a Different Sample Teach the Same Thing?"
chapter_id: MACHINE-LEARNING-EXP11
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 45
order: 6
tags: "model-stability,sampling-sensitivity,prediction-variability,robustness"
---

# Model Stability: Would a Different Sample Teach the Same Thing?

## Why this matters

Imagine two analysts receive slightly different samples from the same customer population. Both follow the same modelling procedure, but their fitted models make noticeably different predictions for the same new customers.

That difference is a warning. The learned result may depend strongly on the particular examples that happened to be collected.

**Model stability** asks how much a model's predictions or learned patterns change when the training sample changes. It is closely related to variance, but it gives you a practical way to inspect sample sensitivity.

![Repeated training samples create separate fitted models whose predictions can be compared on the same anchor examples.](./06-repeated-samples-stability.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain model stability in terms of repeated training samples.
- Distinguish prediction stability from metric uncertainty.
- Compare model predictions on the same anchor examples after repeated fitting.
- Explain why unstable feature explanations can exist even when predictions are similar.
- Identify limitations of stability experiments.
- Design a fair comparison that keeps the anchor examples and modelling procedure consistent.

## Prerequisites

You should understand the bias–variance distinction, training samples and validation performance. Chapter 10 discusses bootstrap uncertainty for evaluation metrics; this lesson examines changes in the fitted model rather than confidence intervals for one reported score.

## What can be stable or unstable?

Stability can refer to different properties:

- **Prediction stability:** does the model return similar predictions for the same examples after being trained on slightly different samples?
- **Decision stability:** do predicted classes or actions change when the sample changes?
- **Parameter stability:** do fitted coefficients or other learned parameters change?
- **Pattern stability:** do the features, splits or explanations emphasised by the model remain similar?

These properties are related but not identical. Two linear models can have quite different coefficients when two features are strongly correlated, yet make similar predictions because the features contain overlapping information. A model can therefore have stable predictions but unstable individual coefficients.

Similarly, a model that produces consistent predictions is not automatically accurate or fair. It may be stably wrong. Stability is one diagnostic dimension, not a substitute for evaluation.

## Compare repeated fitted models

A stability experiment needs a fixed set of **anchor examples**—examples on which every fitted model will be evaluated. The training sample changes across repetitions, but the anchor examples stay the same.

The following example compares a single decision tree with a random forest on a synthetic regression problem. Each model is trained on repeated subsets of the same training pool. The same anchor inputs are used for every fitted model.

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.datasets import make_friedman1
from sklearn.ensemble import RandomForestRegressor
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(42)

X_pool, y_pool = make_friedman1(
    n_samples=1200,
    n_features=8,
    noise=2.0,
    random_state=42,
)

X_anchor, _ = make_friedman1(
    n_samples=160,
    n_features=8,
    noise=2.0,
    random_state=202,
)

repetitions = 40
subset_size = int(0.70 * len(X_pool))

models = {
    "decision tree": lambda: DecisionTreeRegressor(
        max_depth=5,
        min_samples_leaf=3,
        random_state=42,
    ),
    "random forest": lambda: RandomForestRegressor(
        n_estimators=120,
        max_depth=5,
        min_samples_leaf=3,
        random_state=42,
        n_jobs=-1,
    ),
}

for name, build_model in models.items():
    prediction_runs = []

    for _ in range(repetitions):
        selected = rng.choice(
            len(X_pool),
            size=subset_size,
            replace=False,
        )

        model = build_model()
        model.fit(X_pool[selected], y_pool[selected])

        prediction_runs.append(model.predict(X_anchor))

    prediction_runs = np.asarray(prediction_runs)

    # One standard deviation across fitted models for each anchor example.
    spread_per_example = prediction_runs.std(axis=0, ddof=1)

    print(
        f"{name:14s} "
        f"mean prediction SD={spread_per_example.mean():.3f} "
        f"90th percentile={np.quantile(spread_per_example, 0.90):.3f}"
    )
~~~

The output summarises how much predictions changed across repeated fitted models for the same anchor examples. The random forest may show lower variation than the individual tree in this setup, but that is an empirical result, not a universal guarantee. Different datasets, model settings and sample sizes can change the comparison.

## Keep the comparison fair

To interpret a stability experiment:

1. **Keep anchor examples fixed.** If the evaluation examples change, you mix model variation with data variation.
2. **Use the same training pool.** Each model should be exposed to comparable opportunities.
3. **Vary the sample in a documented way.** State whether you sample without replacement or bootstrap with replacement.
4. **Keep the modelling procedure fixed.** Do not quietly tune every model separately unless that is the question you are testing.
5. **Control random seeds deliberately.** Model algorithms may include internal randomness as well as sample variation.
6. **Report the spread, not only the average.** A small average spread can hide a few anchor examples with large instability.

![Stability comparison uses one fixed anchor set and a series of different training subsets.](./06-stability-experiment-design.svg)

## What instability may tell you

A fitted model that changes substantially between samples may be sensitive to:

- A small effective training-set size.
- Outliers or influential observations.
- Correlated or redundant features.
- A model with high capacity relative to the available evidence.
- Rare categories or sparse regions of the feature space.
- A noisy or inconsistently defined target.

Possible next steps include reviewing the data collection process, checking influential observations, simplifying the model, collecting more representative examples or testing a model family with a more appropriate inductive bias.

Do not use stability as an excuse to remove legitimate difficult examples. If one subgroup produces unstable predictions, investigate whether that group is underrepresented or measured differently. Responsible model review requires asking who is affected, not simply hiding inconvenient rows.

## Stability is not the same as a confidence interval for a metric

Chapter 10 taught bootstrap confidence intervals for performance metrics. That asks how uncertain an estimated metric may be under a specified resampling design.

This lesson asks a different question: how different are the fitted models' predictions or learned patterns when the training sample changes?

You should not label the prediction standard deviation in this exercise as a confidence interval for the model's future error. It is a descriptive stability measure for the chosen anchor examples and resampling procedure.

## Exercise

Two models are evaluated on the same 100 anchor examples after 30 repeated training samples.

- Model A has a mean prediction standard deviation of 0.4.
- Model B has a mean prediction standard deviation of 2.1.
- Model A has much higher validation MAE than Model B.

1. Which model has more stable predictions in this experiment?
2. Which model has better validation performance?
3. Does the more stable model automatically become the better model?
4. What further checks would you perform?

### Answer guidance

Model A has more stable predictions, but Model B has lower validation error. Stability alone does not establish usefulness. Inspect the prediction metric, baseline, subgroup behaviour, data quality and whether the repeated samples represent plausible changes in the training data.

## Common mistakes

- **Confusing stability with accuracy.** A stable model can be consistently wrong.
- **Changing the anchor set between repetitions.** That mixes model and evaluation-sample changes.
- **Calling prediction spread a confidence interval for test error.** It measures a different quantity.
- **Ignoring internal algorithm randomness.** Record or control random seeds.
- **Assuming an ensemble is always more stable.** Verify the claim under the current dataset and settings.
- **Interpreting coefficient changes without checking prediction changes.** Correlated features can make coefficients unstable while predictions remain similar.

## Summary

Model stability examines whether predictions or learned patterns change when the training sample changes. Repeatedly fit a fixed modelling procedure on different samples, then compare predictions on the same anchor examples. Interpret the result alongside accuracy, data quality and model purpose. Stability is not a performance metric and not a confidence interval for future error.

## Key terminology

- **Model stability:** consistency of a model's predictions or learned patterns across changes to its training sample.
- **Anchor examples:** fixed inputs used to compare repeated fitted models.
- **Sample sensitivity:** the degree to which a fitted result changes because the training sample changes.
- **Prediction spread:** variation in predictions across fitted models for the same input.
- **Parameter stability:** consistency of learned numerical parameters across samples.
- **Pattern stability:** consistency of model structures or highlighted relationships across samples.

## Knowledge check

1. Why are anchor examples kept fixed?
2. What is the difference between prediction stability and metric uncertainty?
3. Can coefficients be unstable while predictions remain similar?
4. Why is internal algorithm randomness important?
5. Does low prediction spread prove that a model is accurate?

### Answers

1. To compare fitted models on the same inputs.
2. Prediction stability studies variation in fitted predictions; metric uncertainty studies variation in an evaluation estimate under a specified design.
3. Yes, especially when features are correlated or redundant.
4. It can create variation beyond the change in training sample.
5. No. A model can make consistently inaccurate predictions.

## Further reading

- ISLR, *An Introduction to Statistical Learning*: https://www.statlearning.com/
- scikit-learn, Ensemble methods: https://scikit-learn.org/stable/modules/ensemble.html
- Chapter 10 — Model Evaluation and Validation, for metric uncertainty and external validation.
