---
lesson_id: MACHINE-LEARNING-CH05-L04
title: "Leakage: The Silent Killer"
chapter_id: MACHINE-LEARNING-CH05
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 50
order: 4
tags: "data-leakage,target-leakage,preprocessing,pipeline,time-series,groups,validation"
---

# Leakage: The Silent Killer

## Why this matters

Imagine an exam in which a learner is allowed to read the answer key before taking the test. The learner may earn a perfect score, but the result says nothing about whether they understood the subject.

A machine-learning evaluation can accidentally do the same thing. **Data leakage** happens when information that would not legitimately be available for a prediction influences model training, preprocessing, feature selection or evaluation. The model may receive an unfair hint about the answer, and its score may look much better than its real-world performance.

Leakage is dangerous because the numbers can look convincing. A polished report with a high score is still misleading when the experiment allowed the model to see information it would not have at prediction time.

## Learning objectives

By the end of this lesson, you should be able to:

- Define data leakage and explain why it creates overly optimistic evaluation.
- Identify target leakage, preprocessing leakage, time leakage, group leakage and selection leakage.
- Use the prediction-time question to decide whether a feature is legitimate.
- Split data before fitting transformations that learn from the data.
- Put feature selection and preprocessing inside a pipeline during cross-validation.
- Deliberately create a leakage error, observe an inflated score and correct the procedure.
- Create a practical checklist for auditing a dataset and evaluation design.

## Prerequisites

You should understand features and labels, train/validation/test partitions, pipelines and cross-validation. Earlier lessons introduced why data must be split honestly. This lesson connects those ideas into one leakage audit.

## The most important question: when is the prediction made?

Before checking a feature, write down the exact moment when the model must make its prediction.

Suppose a delivery company wants to predict whether an order will arrive late at the moment the parcel is dispatched. A feature that says "delivery delay recorded after completion" is not available at dispatch time. Using it during training would give the model future information.

For every feature, ask:

**Would this value be known, correctly measured and available at the exact time the prediction is supposed to happen?**

A feature can be strongly related to the target and still be invalid. Predictive power alone does not make a feature legitimate.

![A prediction-time boundary separates permitted information available before dispatch from later events that would leak the outcome into training.](./04-prediction-time-leakage.svg)

## Target leakage: the answer is hidden in a feature

**Target leakage** occurs when a feature contains the answer directly or indirectly.

Examples:

- A hospital model predicts whether a patient will need intensive care but uses a field entered only after the transfer has happened.
- A fraud model predicts whether a transaction is fraudulent but includes a final investigation outcome.
- A delivery model predicts whether a parcel will be late but includes the actual delivery timestamp.
- A customer churn model predicts whether a customer will cancel but includes a cancellation date or a post-cancellation account status.

The model is not discovering an early warning signal. It is reading a consequence of the event it is supposed to predict.

A useful warning sign is an extremely predictive feature that would only be created after the target event. Investigate it rather than celebrating it.

## Preprocessing leakage: letting the validation data help

A transformation may learn information from the data before a model is trained. Examples include:

- Standardisation, which learns feature means and standard deviations.
- Imputation, which learns replacement values for missing entries.
- Feature selection, which chooses columns based on their relationship with the target.
- Dimensionality reduction, which learns directions from the feature values.
- Outlier thresholds, which may be estimated from a dataset.

If you fit one of these transformations on the entire dataset before splitting, the validation or test portion influences what the model sees during training.

For a fair evaluation:

1. Split the data first.
2. Fit each learned transformation only on the training portion.
3. Apply the fitted transformation to validation data without refitting it.
4. During cross-validation, fit the transformation separately inside each fold.
5. Use a pipeline to keep the order correct.

This is why pipelines are not only a code convenience. They help enforce the information boundary.

## Group leakage: the same source appears on both sides

Suppose a dataset contains many medical images from each patient. Images from one patient may share details such as body structure, scanner settings or acquisition conditions.

If some images from a patient are in training and other images from the same patient are in validation, the validation score may partly measure how well the model recognises that patient. It may not measure performance on a new patient.

The same issue appears with:

- Many orders from the same customer.
- Several photos of the same object.
- Multiple measurements from the same machine.
- Several pages from one scanned book.
- Repeated recordings from the same speaker.

When the real goal is to generalise to new groups, keep each group entirely inside one side of the split. Use GroupKFold or another group-aware strategy that matches the task.

## Time leakage: the future enters the past

Suppose a model is trained to predict next week's sales. If the data is randomly shuffled, some training rows may contain dates later than the validation rows.

The model may learn patterns from the future and then be evaluated on the past. That is not the intended prediction task.

For time-dependent tasks:

- Sort or identify records by time.
- Train on earlier periods.
- Validate on later periods.
- Keep an appropriate gap if information is delayed or labels take time to settle.
- Do not use random folds unless the time structure is genuinely irrelevant to the deployment task.

Scikit-learn's TimeSeriesSplit provides an expanding-window approach for ordered observations. Real forecasting projects may need more careful rules for seasonality, delayed labels and overlapping prediction windows.

## Selection leakage: repeatedly choosing from the same validation answers

Suppose you test 100 feature sets and keep the one with the highest validation score. Even if none of the features truly contains a useful signal, one may look good by chance.

The more experiments you run against the same validation set, the more likely you are to adapt to quirks in that set. This is sometimes called validation overfitting or selection bias.

Keep a record of experiments, limit unnecessary trial-and-error and reserve a test set for final evaluation. When an estimate must include a complex model-selection process, nested cross-validation can evaluate that process more honestly.

## A deliberately broken example

We will now create a dataset containing random noise. The labels are also random, so the features have no meaningful relationship with the target.

We then select the 20 features that appear most associated with the labels. The incorrect approach selects them using the entire dataset before cross-validation. It has already inspected every validation fold while choosing the columns.

The correct approach puts feature selection inside a pipeline. Each fold chooses features using only its training portion.

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np

from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline

rng = np.random.default_rng(42)

# Random features and random labels: there is no real signal.
X = rng.normal(size=(240, 500))
y = rng.integers(0, 2, size=240)

folds = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42,
)

# WRONG: feature selection sees all labels, including validation folds.
selector = SelectKBest(score_func=f_classif, k=20)
X_selected = selector.fit_transform(X, y)

wrong_scores = cross_val_score(
    LogisticRegression(max_iter=1000),
    X_selected,
    y,
    cv=folds,
    scoring="accuracy",
)

# CORRECT: feature selection is fitted separately inside each fold.
safe_model = Pipeline(
    steps=[
        ("select", SelectKBest(score_func=f_classif, k=20)),
        ("classifier", LogisticRegression(max_iter=1000)),
    ]
)

safe_scores = cross_val_score(
    safe_model,
    X,
    y,
    cv=folds,
    scoring="accuracy",
)

print("Leaking scores:", np.round(wrong_scores, 3))
print("Leaking mean:", round(wrong_scores.mean(), 3))

print("Safe scores:", np.round(safe_scores, 3))
print("Safe mean:", round(safe_scores.mean(), 3))
```

With the fixed random seed, a typical run of this example produces an inflated mean near 0.71 for the leaking method and a result near chance, around 0.45, for the safe pipeline. The exact values depend on the library implementation and environment, but the important point is the difference in procedure.

The first method is wrong even though the model itself is simple. The feature selector used the labels from every row, including the rows that were supposed to be unseen during each validation round. The pipeline fixes the order: the selector sees only the training portion in each fold.

## A second leakage warning: a feature created after the answer

Imagine a table with these columns:

| Feature | Available at dispatch? | Legitimate for a dispatch-time prediction? |
|---|---|---|
| Distance to destination | Yes | Yes, assuming the value is known then. |
| Weather forecast | Yes, if stored at dispatch time | Usually yes. |
| Driver's planned route | Yes, if recorded then | Usually yes. |
| Actual delivery timestamp | No | No. |
| Customer complaint after delivery | No | No. |
| Final late-delivery code | No | No. |

The last three columns reveal information produced after the prediction moment. Remove them from the features for a dispatch-time model. A feature dictionary should record both the meaning of each column and when it becomes available.

Even a timestamp can be dangerous. A record's creation timestamp may encode an operational process that occurs after the target event. Do not assume a column is safe just because it looks like ordinary metadata.

## A leakage-prevention workflow

A robust workflow uses an explicit information boundary:

1. Define the prediction moment and the target window.
2. Audit every feature for availability at that moment.
3. Decide whether records are independent, grouped or time ordered.
4. Split the records using the correct strategy.
5. Build preprocessing, feature selection and modelling in a pipeline.
6. Use cross-validation on the development data only.
7. Make model and threshold decisions from development results.
8. Evaluate the selected procedure on the untouched test set.
9. Document limitations, including any delayed labels, duplicates or sampling issues.

![A safe evaluation workflow fits transformations only on training folds, chooses the model from development data and reserves the final test set for one evaluation.](./04-leakage-safe-workflow.svg)

## Common mistakes

- **Including a post-outcome field.** A feature must be available at the prediction moment, not merely present in the historical data.
- **Selecting features before cross-validation.** Put supervised feature selection inside the pipeline.
- **Scaling or imputing the full dataset before splitting.** Fit learned transformations only on the training data.
- **Allowing one patient or customer on both sides.** Use group-aware splitting when the goal is generalisation to new groups.
- **Shuffling time-dependent rows.** Preserve the direction of time when predicting future events.
- **Repeatedly tuning against the test set.** Once test results influence a decision, that test set is no longer untouched.
- **Trusting an extremely high score without investigation.** Check whether the model has access to information that would not exist in use.

## Practical exercise: leakage audit

Choose a real dataset from your own project and create a table with these columns:

| Column name | What does it mean? | When is it first available? | Can it be used? | Reason |
|---|---|---|---|---|
| customer_age | Age recorded in profile | At prediction time | Usually | Check that it is updated correctly. |
| final_refund_status | Final refund decision | After the purchase review | No | It contains future outcome information. |
| total_items | Number of items in the order | At checkout | Usually | Available before delivery prediction. |

Then:

1. Write a one-sentence definition of the exact prediction task.
2. Mark every feature that is created after the target event.
3. Find repeated people, devices, customers or source files.
4. Decide whether a chronological or grouped split is required.
5. Run the deliberately broken feature-selection experiment above.
6. Replace the leaking code with the safe pipeline and compare the fold scores.
7. Write a short note explaining why the first score was not a valid estimate.

### Answer guidance

The final refund decision must not be used to predict whether a refund will be approved before the decision has happened. It is a post-outcome feature. The safe code fits feature selection independently within each training fold. If the dataset contains repeated customers and the goal is performance on new customers, use group-aware splitting. If the goal is future periods, use a chronological evaluation.

## Summary

Data leakage lets information cross a boundary where it does not belong. It can come from a feature created after the outcome, from preprocessing that sees validation data, from repeated groups split across training and validation, from time order being ignored, or from excessive selection against the same validation results. Define the prediction moment, split data correctly, and use a pipeline for learned transformations. A high score is trustworthy only when the evaluation resembles the information available in real use.

## Key terminology

| Term | Meaning |
|---|---|
| Data leakage | Information unavailable or improperly used at prediction time influences the model or evaluation. |
| Target leakage | A feature contains the target or information created after the outcome. |
| Preprocessing leakage | A transformation learns from validation or test data. |
| Group leakage | Related records from one group appear in both training and evaluation. |
| Time leakage | Future observations influence a model evaluated on earlier or otherwise unavailable data. |
| Selection leakage | Repeated choices overfit a validation set. |
| Prediction time | The moment when the deployed model must produce its prediction. |
| Pipeline | A fitted sequence that keeps transformations and model training together. |

## Knowledge assessment

1. Why must every feature be checked against the prediction time?
2. Give one example of a feature that would cause target leakage in a delivery prediction task.
3. Why is fitting SelectKBest on the full dataset before cross-validation incorrect?
4. How does a pipeline help prevent preprocessing leakage?
5. When would GroupKFold be more appropriate than StratifiedKFold?
6. Why can random shuffling produce an unrealistic score for a forecasting task?
7. What happens when you use a final test set repeatedly to choose model settings?

## Further reading

- Scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html).
- Scikit-learn, [Data leakage](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage).
- Scikit-learn, [Pipeline and composite estimators](https://scikit-learn.org/stable/modules/compose.html).
- Scikit-learn, [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- Scikit-learn, [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html).
