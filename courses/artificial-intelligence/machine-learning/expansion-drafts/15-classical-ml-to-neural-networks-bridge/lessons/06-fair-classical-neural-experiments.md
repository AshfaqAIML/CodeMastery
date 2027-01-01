---
lesson_id: MACHINE-LEARNING-EXP15-L06
title: "Designing a Fair Classical-versus-Neural Experiment"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 65
order: 6
tags: "model-comparison,experimental-design,neural-networks,classical-models,reproducibility"
---

# Designing a Fair Classical-versus-Neural Experiment

## Why this matters

A comparison can be misleading even when every model has been trained successfully. One model may receive scaled inputs while another receives raw features. One may use more training data. One may be tuned for many hours while another receives default settings. A single random split may favour one method by chance.

A fair experiment does not require every model to use identical internal settings. It requires each candidate to receive an appropriate, documented procedure under a comparable information and tuning budget.

## Learning objectives

- Define a shared experimental protocol for several model families.
- Apply model-appropriate preprocessing without leaking information.
- Compare predictive quality alongside fit time and prediction time.
- Explain why training scores are not a fair final comparison.
- Record seeds, package versions and model settings.
- Keep model selection separate from the final evaluation.

## Prerequisites

You should understand train/validation/test splits, cross-validation, pipelines and classification metrics.

## The comparison protocol

A reliable comparison should establish the following before training:

1. **Target definition:** what exactly is being predicted?
2. **Population and split:** which examples are in development and which are held out?
3. **Preprocessing:** what does each model require?
4. **Baseline:** what simple strategy must be beaten?
5. **Metric:** which errors matter for the task?
6. **Tuning budget:** how many trials, how much compute and which validation data are permitted?
7. **Operational measures:** fit time, prediction latency, memory or model size.
8. **Selection rule:** what evidence determines the candidate to carry forward?

![A fair model comparison shares the dataset and evaluation rules while allowing suitable preprocessing for each candidate.](./06-fair-comparison-protocol.svg)

## Appropriate preprocessing is not identical preprocessing

A linear model and a neural network often benefit from scaled numeric inputs. A tree ensemble generally does not need the same scaling. Forcing all candidates through one identical preprocessing recipe can make the comparison less fair, not more fair.

Use pipelines so transformations are fitted on training data within each candidate. Fit encoders and imputers only on the permitted training fold. For time-dependent data, use chronological splits. For grouped observations, prevent the same entity from leaking across development and final evaluation when that would not reflect deployment.

## Compare quality and resource costs

The following synthetic example compares logistic regression, histogram gradient boosting and a small multilayer perceptron. The models share the same train/test split. Scaling is included where useful. The script measures fit and prediction time on the current machine.

```bash
python -m pip install numpy scikit-learn
```

```python
from time import perf_counter

from sklearn.datasets import make_classification
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    average_precision_score,
    balanced_accuracy_score,
)
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=2400,
    n_features=20,
    n_informative=8,
    n_redundant=4,
    weights=[0.82, 0.18],
    class_sep=1.0,
    random_state=61,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

candidates = {
    "logistic": make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
    "histogram boosting": HistGradientBoostingClassifier(
        max_iter=150,
        l2_regularization=1.0,
        random_state=42,
    ),
    "neural network": make_pipeline(
        StandardScaler(),
        MLPClassifier(
            hidden_layer_sizes=(64, 32),
            alpha=0.001,
            max_iter=400,
            early_stopping=True,
            random_state=42,
        ),
    ),
}

for name, model in candidates.items():
    start = perf_counter()
    model.fit(X_train, y_train)
    fit_seconds = perf_counter() - start

    start = perf_counter()
    probabilities = model.predict_proba(X_test)[:, 1]
    predict_seconds = perf_counter() - start

    predictions = (probabilities >= 0.5).astype(int)
    balanced = balanced_accuracy_score(y_test, predictions)
    average_precision = average_precision_score(
        y_test,
        probabilities,
    )

    print(
        f"{name:20s} "
        f"balanced_accuracy={balanced:.3f} "
        f"average_precision={average_precision:.3f} "
        f"fit_seconds={fit_seconds:.3f} "
        f"predict_seconds={predict_seconds:.4f}"
    )
```

With scikit-learn 1.8.0 and the fixed seed, the balanced accuracy values are approximately 0.811 for logistic regression, 0.913 for histogram boosting and 0.834 for the neural network. Average precision is approximately 0.808, 0.950 and 0.859 respectively. Timings depend on the current computer and are deliberately not fixed in the lesson.

This example is a single synthetic split. It teaches the comparison protocol; it does not replace cross-validation, repeated experiments or an untouched final test for a real project.

![A useful model comparison considers predictive quality together with resource and operating costs.](./06-metric-cost-tradeoff.svg)

## Avoid unfair tuning

The final test set is not a tuning set. Use development data for cross-validation and model selection. Give candidates a documented and reasonably comparable search budget. The search space may differ between model families because their meaningful hyperparameters differ, but the number of trials and compute allowance should be recorded.

A candidate that needs ten times as much tuning and compute to achieve a tiny improvement may not be the best practical choice.

## Repeatability and uncertainty

For methods that depend on random initialisation or stochastic sampling, use multiple seeds when the result is sensitive to randomness. Report the variation rather than only the best run.

Keep a record of:
- Dataset version and split identifiers.
- Target definition and label rules.
- Preprocessing and model pipeline.
- Hyperparameters and random seeds.
- Package and hardware versions.
- Metrics and confidence intervals where appropriate.
- Fit time, prediction time and memory observations.
- The reason the selected model was chosen.

## Common mistakes

- **Giving one candidate more labelled data.** Keep split rules fixed.
- **Forcing identical preprocessing.** Use fair model-specific pipelines.
- **Selecting from training scores.** Use development evidence.
- **Repeatedly checking the final test set.** This adapts the model to the test sample.
- **Comparing only accuracy.** Include metrics that reflect the target and costs.
- **Ignoring latency and maintenance.** A slightly stronger model may be impractical to operate.

## Practical exercise

Design a comparison for a customer-churn problem.

1. Specify the prediction time and target window.
2. Select a split that prevents future information from leaking into training.
3. Choose a linear baseline, a tree ensemble and a neural candidate.
4. Define preprocessing for each model.
5. Select a validation metric and a separate final test.
6. Set a tuning budget and a resource measure.
7. Write a model-selection rule before viewing final test performance.

### Answer guidance

The split should imitate the future prediction task and use only features available at that moment. Candidate pipelines can differ in preprocessing as long as the fitting rules are valid. Select using development evidence, then evaluate once on the final test. Record the tuning budget and operational constraints.

## Summary

A fair comparison gives candidates the same information, the same split discipline and a documented selection process. Preprocessing may differ when model requirements differ. Predictive metrics should be considered alongside fit time, latency, memory and maintenance. Keep validation decisions separate from the final evaluation.

## Key terminology

| Term | Meaning |
|---|---|
| Experimental protocol | A documented plan for data, models, tuning and evaluation. |
| Validation data | Development data used to compare and select candidate procedures. |
| Final test set | Held-out data used for a final assessment after selection. |
| Tuning budget | A defined allowance of trials, time or compute for model selection. |
| Fit time | Time taken to train a model. |
| Prediction latency | Time required to produce predictions. |
| Reproducibility | Ability to repeat an experiment using recorded data and settings. |

## Knowledge check

1. Why should candidates use the same split?
2. Why can preprocessing differ between model families?
3. Which dataset should be used to tune hyperparameters?
4. Why record fit and prediction time?
5. What is the danger of repeatedly checking final test performance?

### Answers

1. To make the comparison use the same examples.
2. Different algorithms have different requirements; fairness means a valid process, not identical operations.
3. Development or validation data, not the final test set.
4. Accuracy alone does not describe the cost of operating the model.
5. The model-selection process begins to adapt to the test set, making the final estimate optimistic.

## Further reading

- [Scikit-learn: Pipeline and composite estimators](https://scikit-learn.org/stable/modules/compose.html)
- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html)
- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html)
