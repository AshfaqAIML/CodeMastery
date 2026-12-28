---
lesson_id: MACHINE-LEARNING-CH05-L01
title: "Cross-Validation, Properly"
chapter_id: MACHINE-LEARNING-CH05
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 1
tags: "cross-validation,k-fold,stratified-k-fold,validation,variance,pipeline"
---

# Cross-Validation, Properly

## Why this matters

Imagine that a teacher has 25 learners and wants to estimate how well a new lesson works. The teacher could teach it to 20 learners and ask the remaining five to take a test. But the result might depend on which five learners happened to be selected. A different group of five could produce a different result.

Machine learning faces the same problem. A model's score can change depending on which examples are used for training and which are held aside for evaluation. **Cross-validation** is a careful way to repeat that train-and-check process across several different parts of the available data.

It makes better use of a limited dataset than relying on one arbitrary validation split. It does not make a small dataset magically large, and it does not replace a genuinely untouched final test set. This lesson explains what it does, how to read the scores, and when ordinary k-fold splitting is the wrong choice.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a fold and the steps in k-fold cross-validation.
- Calculate how many examples are used for training and validation in a fold.
- Use stratified cross-validation for a classification problem.
- Report the individual fold scores, their mean and their spread.
- Put preprocessing inside a pipeline so each fold learns preprocessing from its own training portion.
- Recognise when grouped or time-ordered data needs a different splitting method.
- Explain why cross-validation does not give permission to inspect the final test set repeatedly.

## Prerequisites

You should know the difference between features and labels, and understand the purpose of training, validation and test data. Chapter 2 introduced honest splitting; Chapter 4 used validation data to compare classifiers.

## One split can tell an incomplete story

Suppose a dataset contains 100 examples. You use 80 to train a model and 20 to validate it. The model achieves 85 percent accuracy.

That is useful information, but ask one question: would a different selection of 20 examples produce the same score?

Perhaps the first validation group contains mostly easy examples. Another group may contain more unusual cases. The score from one split is therefore an estimate based on one particular division of the data.

Cross-validation repeats the division in a planned way. It helps you see whether the result is reasonably consistent or changes greatly when the held-out examples change.

## What is a fold?

A **fold** is one part of a dataset created for cross-validation.

In **k-fold cross-validation**, the available development data is divided into k roughly equal parts. The letter k simply means the number of parts.

For five-fold cross-validation:

1. Divide the development data into five folds.
2. Train the model on folds 2, 3, 4 and 5; validate it on fold 1.
3. Train on folds 1, 3, 4 and 5; validate on fold 2.
4. Continue until each fold has served as the validation fold once.
5. Calculate a score for each round and summarise the scores.

Every example is used for validation once and is part of the training data in the other rounds.

![Five-fold cross-validation: each fold takes one turn as the validation set while the other four folds train the model.](./01-k-fold-validation.svg)

With 100 examples and five folds, each validation fold contains about 20 examples. Each round trains on about 80 examples. The exact sizes can differ by one when the number of examples cannot be divided evenly.

The five models are not one model being tested five times. Each round fits a separate model using a different training portion.

## Work through a small example

A library has 50 book records. You want to predict whether a book will be returned late. Use five-fold cross-validation.

- Total records: 50.
- Number of folds: 5.
- Records per validation fold: 50 / 5 = 10.
- Training records per round: 50 - 10 = 40.

Imagine the validation accuracies are:

| Round | Validation fold | Accuracy |
|---:|---|---:|
| 1 | Fold 1 | 0.80 |
| 2 | Fold 2 | 0.90 |
| 3 | Fold 3 | 0.80 |
| 4 | Fold 4 | 0.70 |
| 5 | Fold 5 | 0.90 |

The mean is:

(0.80 + 0.90 + 0.80 + 0.70 + 0.90) / 5 = 0.82

The average accuracy is 0.82, or 82 percent. But do not hide the individual scores. They range from 0.70 to 0.90. That spread tells you the result changed noticeably across folds.

A good report might say: **mean accuracy 0.82, with fold scores from 0.70 to 0.90**. A more formal report can include the standard deviation.

## Mean and standard deviation

The **mean** is the average of the fold scores. It gives a compact summary of typical performance across the chosen folds.

The **standard deviation** describes how spread out the fold scores are around their average. A small value means the fold scores were close together. A larger value means they varied more.

For example:

- Model A: 0.84, 0.83, 0.85, 0.84, 0.84.
- Model B: 0.95, 0.72, 0.88, 0.81, 0.84.

Both models have averages near 0.84, but Model A is more consistent in these folds. Model B's performance changes more depending on which examples are held out.

Do not call the standard deviation a confidence interval. The folds are not fully independent experiments: their training portions overlap. The spread is a useful description of variation across these particular folds, not a guarantee about every future dataset.

## K-fold or stratified k-fold?

For classification, one class may be much less common than the other. A dataset might contain 900 ordinary transactions and 100 fraudulent transactions.

A plain split can accidentally put very few positive examples into one fold. If a validation fold contains no positive examples, measurements such as recall or ROC AUC may be undefined or unhelpful.

**Stratified k-fold** tries to preserve approximately the same class proportions in each fold as in the full dataset. If the whole dataset is about 90 percent negative and 10 percent positive, each fold should be close to that ratio, where the available counts allow it.

Stratification is a practical way to create usable classification folds. It does not solve every statistical problem. In particular, it can make the folds more alike and may hide some variability in a small dataset. The split must still match how the model will be used.

## Keep preprocessing inside the fold

Suppose your feature values have very different scales. You decide to standardise them before training.

Standardisation calculates a mean and standard deviation from data, then uses those values to transform the features. If you calculate those values once using the entire dataset before cross-validation, information from each validation fold has influenced the transformation used for its own evaluation.

That is a small but real form of leakage.

Use a **pipeline**: a sequence that joins preprocessing and the model into one object. When cross-validation fits the pipeline, the scaler is fitted only on that round's training portion. It then transforms that round's validation portion using the training values.

## A complete Python example

The following example creates a reproducible classification dataset, reserves a final test set, and uses five-fold stratified cross-validation on the development data. The scaler is safely inside a pipeline.

Install the packages if needed:

```bash
python -m pip install numpy scikit-learn
```

```python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import (
    train_test_split,
    StratifiedKFold,
    cross_validate,
)
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

# Create an example dataset.
X, y = make_classification(
    n_samples=1000,
    n_features=12,
    n_informative=6,
    n_redundant=2,
    n_classes=2,
    weights=[0.65, 0.35],
    class_sep=0.9,
    flip_y=0.03,
    random_state=42,
)

# Keep the final test examples outside the model-development process.
X_dev, X_test, y_dev, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42,
)

# Each fold fits its own scaler and logistic-regression model.
model = Pipeline(
    steps=[
        ("scale", StandardScaler()),
        ("classifier", LogisticRegression(max_iter=1000)),
    ]
)

folds = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42,
)

scores = cross_validate(
    model,
    X_dev,
    y_dev,
    cv=folds,
    scoring={
        "accuracy": "accuracy",
        "precision": "precision",
        "recall": "recall",
        "f1": "f1",
        "roc_auc": "roc_auc",
    },
)

for metric in ("accuracy", "precision", "recall", "f1", "roc_auc"):
    values = scores[f"test_{metric}"]
    mean_score = values.mean()
    spread = values.std(ddof=1)

    print(
        f"{metric:10s}: {mean_score:.3f} "
        f"+/- {spread:.3f}"
    )

# After development decisions are complete, fit on all development data.
model.fit(X_dev, y_dev)

# Use the final test set for a final, once-only evaluation.
test_probabilities = model.predict_proba(X_test)[:, 1]
test_predictions = (test_probabilities >= 0.50).astype(int)

print("Final test accuracy:", model.score(X_test, y_test))
```

The scores printed by the cross-validation loop describe five validation rounds. The final test accuracy is a separate result from the untouched test examples. Do not change the model because of a disappointing test score and then continue reporting that same test score as an unbiased final evaluation. Once you use test results to make a decision, the test set has become part of development.

## Choose a splitter that respects the data

Ordinary shuffled folds assume examples can reasonably be treated as separate observations. Real projects often break that assumption.

### Repeated people, customers or devices

Suppose one patient has several medical scans. If scans from the same patient appear in both training and validation folds, the model may recognise patient-specific details rather than learn a pattern that works for a new patient.

Use a group-aware method such as **GroupKFold** when all records belonging to one group must stay together. The group might be a patient, customer, household, machine or source document.

### Data that has a time order

Suppose you are predicting next month's demand. Randomly mixing older and newer observations can let the model train on information from the future and validate on the past.

Use a chronological evaluation strategy. Scikit-learn provides **TimeSeriesSplit**, which trains on earlier observations and validates on later observations. The validation window moves forward over successive rounds.

### Very rare classes

Stratification cannot create positive examples that do not exist. Check the number of positive examples before choosing the number of folds. If there are only three positive examples, five-fold stratification cannot place a positive example in every validation fold.

### When you are selecting many settings

If you repeatedly try models and hyperparameters and choose the best result from the same cross-validation scores, the winning score can become too optimistic. The process has adapted to the validation results.

For a more rigorous estimate during extensive model selection, use **nested cross-validation**. An inner set of folds chooses model settings; an outer set evaluates the complete selection process. This is more expensive because many more models must be fitted.

## Common mistakes

- **Using cross-validation on the final test set.** Keep the final test data outside model selection and threshold decisions.
- **Preprocessing before splitting.** Put learned transformations such as scaling, imputation and feature selection inside a pipeline.
- **Ignoring the individual fold scores.** A mean alone can hide instability.
- **Using shuffled folds for time-dependent data.** The split must reflect the order in which predictions will be made.
- **Splitting related records independently.** Keep related groups together when the real task involves new groups.
- **Treating the standard deviation as a promise.** It describes observed fold variation; it is not a guarantee about future performance.

## Practical exercise

A dataset contains 600 customer records. You want to predict whether a customer will leave the service. Only 12 percent of customers leave.

1. Explain why one random validation split might give a misleading picture.
2. Choose a five-fold strategy and explain why you would stratify it.
3. Write down how many validation records each fold would contain, approximately.
4. Run the Python example with five folds and report all five F1 scores, their mean and their standard deviation.
5. Imagine each customer has multiple monthly rows. Explain why you might need group-aware splitting instead of ordinary stratified folds.
6. Imagine the records are monthly and the goal is to predict future months. Explain why a chronological split is more appropriate.

### Answer guidance

For 600 records and five folds, each validation fold has about 120 records and each training portion has about 480. Stratification is sensible because the leaving class is less common and should be represented in each fold where possible. If a customer appears in multiple rows, all rows from one customer should stay together when evaluating generalisation to unseen customers. If the task is forecasting future months, training should use earlier data and validation should use later data.

## Summary

Cross-validation divides development data into folds and rotates the validation role. K-fold cross-validation gives several scores instead of one split-dependent score. Their mean summarises the typical result, and their spread shows how much the result changed across folds. For classification, stratified folds preserve class proportions approximately. Preprocessing belongs inside a pipeline, and the splitting strategy must respect groups or time where needed. A separate final test set remains untouched until model development is complete.

## Key terminology

| Term | Meaning |
|---|---|
| Fold | One portion of the data used in a cross-validation round. |
| K-fold cross-validation | A process that rotates each fold through the validation role. |
| Stratified k-fold | A classification splitter that approximately preserves class proportions. |
| Standard deviation | A measure of how spread out scores are around their mean. |
| Pipeline | A sequence of preprocessing steps and a model fitted together. |
| GroupKFold | A splitter that keeps each group out of both training and validation at the same time. |
| TimeSeriesSplit | A splitter that evaluates on later observations after training on earlier ones. |
| Nested cross-validation | An outer evaluation loop around an inner model-selection loop. |

## Knowledge assessment

1. What happens to the role of each fold during k-fold cross-validation?
2. In five-fold cross-validation, what proportion of the data is used for training in each round?
3. Why can stratified folds help with an imbalanced classification dataset?
4. Why should a scaler be inside the pipeline?
5. Does a low standard deviation prove that a model will perform consistently in production?
6. Why is random shuffling often inappropriate for future prediction from time-ordered records?
7. What is the difference between cross-validation and a final held-out test set?

## Further reading

- Scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html).
- Scikit-learn, [StratifiedKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.StratifiedKFold.html).
- Scikit-learn, [cross_validate](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.cross_validate.html).
- Scikit-learn, [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html).
- Scikit-learn, [Pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html).
