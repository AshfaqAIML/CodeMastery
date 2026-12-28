---
lesson_id: MACHINE-LEARNING-CH09-L03
title: "Class Imbalance"
chapter_id: MACHINE-LEARNING-CH09
course_id: MACHINE-LEARNING
status: completed
order: 3
---

# Class Imbalance

## Lesson Overview

Imagine a security team checking thousands of ordinary transactions to find a small number of suspicious ones. If a model says every transaction is ordinary, it may be correct most of the time and still be useless.

This happens when one class appears far more often than another. **Class imbalance** means that the categories in a classification dataset have very different numbers of examples. This lesson explains how to recognise the problem, evaluate it and try reasonable remedies without making the test results misleading.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain class imbalance and why accuracy can hide a weak model.
- Establish a majority-class baseline and inspect class-level metrics.
- Use class weights as one possible response.
- Explain oversampling and undersampling.
- Keep any resampling operation inside the training process.
- Evaluate on data that retains the natural class distribution.

## What Does Imbalance Look Like?

Suppose a bank has one thousand transactions:

- 990 are ordinary.
- 10 are fraudulent.

A model that predicts “ordinary” for every transaction is correct on 990 rows. Its accuracy is 99%.

But it catches zero fraudulent transactions. For a fraud-detection task, that result is unacceptable even though the accuracy looks impressive.

The less common category is often called the **minority class**. The more common category is called the **majority class**. The minority class is not automatically more important; importance comes from the real decision and the consequences of errors.

![An imbalanced class distribution and several ways to respond safely](./03-class-imbalance.svg)

## Start by Counting the Classes

Before training:

1. Count the examples in each class.
2. Calculate each class's proportion.
3. Use a stratified split when a random split is appropriate, so each partition keeps a similar class proportion.
4. Establish a majority-class baseline.
5. Inspect precision, recall, F1 and balanced accuracy, not only ordinary accuracy.

A stratified split does not solve imbalance. It helps keep the evaluation partitions representative of the original class proportions.

For time-dependent or grouped data, use a split that respects time or groups rather than choosing a random split only to preserve class proportions.

## Why Accuracy Can Be Misleading

For binary classification, accuracy is the proportion of all predictions that are correct. It treats both classes equally at the level of individual examples, but a large majority class can dominate the total.

Useful class-aware measures include:

- **Precision:** Of the examples predicted as positive, how many really are positive?
- **Recall:** Of all positive examples, how many did the model find?
- **F1:** A combined measure of precision and recall using their harmonic mean.
- **Balanced accuracy:** The average recall across the classes.
- **Average precision:** A summary of precision-recall performance across score thresholds.

A rare-class project should also report the number of positive examples and the confusion matrix. A percentage can hide whether a result is based on five positive cases or five thousand.

## A Runnable Example: Baseline and Class Weights

A **class weight** tells a model to give different importance to errors from different classes during training. It does not create new minority examples; it changes how the learning algorithm treats the classes.

Scikit-learn's balanced class-weight setting calculates weights inversely related to class frequencies in the data supplied to fit. This is a useful starting experiment, not a universal solution.

Install the required libraries:

~~~bash
python -m pip install numpy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    average_precision_score,
    balanced_accuracy_score,
    classification_report,
    confusion_matrix
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=2000,
    n_features=12,
    n_informative=6,
    n_redundant=2,
    weights=[0.95, 0.05],
    class_sep=1.0,
    random_state=42
)

print("Class counts:", np.bincount(y))

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42
)

baseline = DummyClassifier(strategy="most_frequent")

weighted_model = make_pipeline(
    StandardScaler(),
    LogisticRegression(
        class_weight="balanced",
        max_iter=1000,
        random_state=42
    )
)

models = [
    ("Majority baseline", baseline),
    ("Class-weighted logistic regression", weighted_model)
]

for name, model in models:
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)

    print("\n", name)
    print("Accuracy:", round(accuracy_score(y_test, predictions), 3))
    print(
        "Balanced accuracy:",
        round(balanced_accuracy_score(y_test, predictions), 3)
    )
    print("Confusion matrix:")
    print(confusion_matrix(y_test, predictions, labels=[0, 1]))
    print(
        classification_report(
            y_test,
            predictions,
            labels=[0, 1],
            target_names=["majority", "minority"],
            zero_division=0
        )
    )

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(X_test)[:, 1]
        print(
            "Average precision:",
            round(average_precision_score(y_test, probabilities), 3)
        )
~~~

The test set retains the original class proportions. The code compares a majority-class baseline with a class-weighted candidate. It does not promise that class weighting will improve every metric. The model may find more positive examples while also producing more false positives. You must decide whether that trade-off is useful.

## Two Resampling Strategies

**Resampling** means changing the class counts used during model fitting.

### Oversampling

Oversampling increases the number of minority-class training examples. The simplest approach duplicates existing minority examples. This gives the learner more opportunities to see them, but it does not add genuinely new information.

More advanced methods create synthetic examples by combining information from nearby minority examples. These methods need extra care because a synthetic record may be unrealistic or cross a class boundary.

### Undersampling

Undersampling reduces the number of majority-class training examples. It can make training faster and reduce the dominance of the majority class, but it discards some information.

Neither method is automatically best. Compare a resampling method with a baseline and class weighting using an appropriate validation plan.

## The Critical Rule: Resample Training Data Only

Do not balance the entire dataset before splitting it. If duplicated or synthetic samples influence both training and test partitions, the test result no longer represents an untouched sample from the real distribution.

The safe approach is:

1. Split the original dataset first.
2. Keep validation and test data in their original class proportions.
3. Apply resampling only to the training portion of each fold.
4. Evaluate on the untouched validation or test records.

When using cross-validation, place the sampler inside an imbalanced-learn pipeline. The sampler then runs during fitting for each training fold rather than on the complete dataset.

Optional example using imbalanced-learn:

~~~bash
python -m pip install imbalanced-learn
~~~

~~~python
from imblearn.over_sampling import RandomOverSampler
from imblearn.pipeline import Pipeline as ImbalancedPipeline
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.preprocessing import StandardScaler

resampled_model = ImbalancedPipeline(
    steps=[
        ("scale", StandardScaler()),
        ("oversample", RandomOverSampler(random_state=42)),
        ("classifier", LogisticRegression(max_iter=1000))
    ]
)

cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

scores = cross_val_score(
    resampled_model,
    X_train,
    y_train,
    cv=cv,
    scoring="average_precision"
)

print("Average precision by fold:", np.round(scores, 3))
print("Mean average precision:", round(scores.mean(), 3))
~~~

The sampler is part of the pipeline, so it is applied as part of fitting each training fold. Validation folds are not oversampled. The final test set remains untouched as well. This is an important reason to use the pipeline implementation provided by imbalanced-learn when a resampling step is required.

## A Second Example: When the Minority Class Is Not the Main Concern

Suppose a hospital is predicting whether a patient will need an additional review. The event may be uncommon, but false alerts also consume staff time and can worry patients. Simply maximising recall may produce too many alerts.

The right solution is not “always oversample.” Instead, ask:

- How costly is a missed case?
- How costly is an unnecessary alert?
- How many cases can staff review?
- Does the model's score remain useful across patient groups and time periods?
- Is there enough labelled data to estimate performance reliably?

Class imbalance is a data property. The correct model behaviour is a decision shaped by real-world consequences.

## Common Mistakes

- **Reporting accuracy alone:** A model can ignore the minority class and still have a high score.
- **Balancing the whole dataset before splitting:** This leaks information and changes the evaluation distribution.
- **Resampling validation or test data:** Evaluation should represent the distribution where the model will be used.
- **Assuming oversampling creates new knowledge:** Simple random oversampling duplicates existing examples.
- **Assuming class weights are always better:** Weighting changes the trade-off and may increase false positives.
- **Ignoring the number of positive cases:** A metric based on very few events can be unstable.
- **Choosing a technique before defining the cost of errors:** The method should follow the problem.

## Practical Exercise

Use the generated dataset or a public dataset with an uncommon class.

1. Count each class and record the proportions.
2. Evaluate a majority-class baseline.
3. Train logistic regression without class weights.
4. Train logistic regression with balanced class weights.
5. Compare accuracy, balanced accuracy, precision, recall and average precision.
6. Explain what changed and which kind of error increased or decreased.
7. Describe how you would place random oversampling inside cross-validation without touching validation or test folds.

### Answer Guidance

The class-weighted model should be treated as another candidate, not an automatic winner. Compare its confusion matrix and class-level metrics with the unweighted model. For resampling, split the original data first and use an imbalanced-learn pipeline so the sampler is fitted only inside each training fold. Keep the evaluation folds and final test set in their natural class proportions.

## Knowledge Check

1. What does class imbalance mean?
2. Why can a majority-class predictor achieve high accuracy and still be useless?
3. What is the difference between precision and recall?
4. What does balanced class weighting change?
5. What is oversampling?
6. What is undersampling?
7. Why must resampling happen after splitting?
8. How does an imbalanced-learn pipeline help during cross-validation?

## Summary

Class imbalance occurs when one category appears much more often than another. A high accuracy score can hide a model that never identifies the minority class. Count the classes, create a majority baseline and inspect class-aware metrics. Try class weighting or resampling as controlled experiments. Most importantly, resample training data only and preserve the real class distribution in validation and test data.

## Key Terminology

- **Class imbalance:** A situation where classification categories have very different numbers of examples.
- **Majority class:** The class with more examples.
- **Minority class:** The class with fewer examples.
- **Class weight:** A training weight that changes the influence of each class on the model's fitting objective.
- **Resampling:** Changing the class counts in the training data.
- **Oversampling:** Increasing the number of minority-class training examples.
- **Undersampling:** Reducing the number of majority-class training examples.
- **Synthetic example:** An artificially created data point generated from existing data or a defined process.
- **Average precision:** A summary of precision-recall performance across score thresholds.
- **Balanced accuracy:** The average recall across classes.

## Further Reading

- [Scikit-learn: Precision-recall metrics](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html).
- [Scikit-learn: Class weights and sample weights](https://scikit-learn.org/stable/modules/generated/sklearn.utils.class_weight.compute_sample_weight.html).
- [Imbalanced-learn: Common pitfalls and recommended practices](https://imbalanced-learn.org/stable/common_pitfalls.html).
- [Imbalanced-learn: Pipeline API](https://imbalanced-learn.org/stable/references/generated/imblearn.pipeline.Pipeline.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
