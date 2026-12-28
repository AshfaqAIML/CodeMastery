---
lesson_id: MACHINE-LEARNING-CH04-L04
title: "Comparing Classifiers"
chapter_id: MACHINE-LEARNING-CH04
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 45
order: 4
tags: "classifier-comparison,baseline,validation,precision,recall,f1,model-selection"
---

# Comparing Classifiers

## Why this matters

Imagine two mechanics inspect the same car. One checks the engine, the other checks the brakes. If they inspect different cars, you cannot fairly say which mechanic found more problems. To compare their work, they need the same vehicle and a clear definition of what counts as a problem.

Comparing machine-learning models works in the same way. If a logistic regression model and a decision tree are tested on different examples, different class definitions or different metrics, their scores are not a fair comparison.

This lesson brings the chapter together. You will compare classifiers on the same data, use a simple baseline, read the metrics in context, and choose a model based on the real task rather than a single attractive number.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why classifiers must be compared on the same data split.
- Describe the role of a simple baseline model.
- Compare logistic regression and decision trees using precision, recall, F1 and a confusion matrix.
- Explain why the positive class and evaluation metric must be consistent.
- Use validation data to select a model and reserve test data for one final evaluation.
- Consider interpretability, probability quality, speed, maintenance and error costs alongside predictive scores.
- Run a complete, reproducible classifier comparison with scikit-learn.

## Prerequisites

The earlier lessons in this chapter: Logistic Regression, Decision Trees, and Precision, Recall and the Trade-Off. You should understand a confusion matrix, precision, recall, F1, positive class, probability threshold and validation/test boundaries.

## What makes a comparison fair?

A fair comparison holds the important conditions constant. When comparing classifiers, use:

1. **The same prediction question.** Both models must predict the same target for the same type of example.
2. **The same positive class.** Precision and recall are meaningful only when the positive class is clearly defined.
3. **The same training and validation partitions.** One model should not receive easier examples than another.
4. **The same evaluation metrics.** Calculate precision, recall, F1 and other chosen measures for every model.
5. **The same permitted information.** Neither model should receive future information or data leakage.
6. **A consistent development process.** Choose settings with validation data; keep the final test set separate.

![A fair classifier comparison trains models on the same training set, compares them on validation data and evaluates the selected model once on test data.](./04-fair-classifier-comparison.svg)

If a model uses a different split, a different target definition or a different data-cleaning rule, the score difference may come from those changes rather than the algorithm.

## Start with a baseline

A **baseline** is a simple reference method that helps you judge whether a more complex model adds value.

For example, a classifier could always predict the most common class. If 80 percent of the training examples are negative, an always-negative model may achieve 80 percent accuracy without learning anything useful about the positive cases.

That is not a good final solution when the positive class matters, but it is a useful warning. If a sophisticated model cannot improve meaningfully on a simple baseline for the metric that matters, you need to investigate why.

A common scikit-learn tool is DummyClassifier. It can make simple predictions such as always choosing the most frequent class. A baseline should be evaluated on the same validation data and with the same metrics as the candidate models.

## Compare logistic regression and a decision tree

The two classifiers in this chapter make predictions in different ways:

| Logistic regression | Decision tree |
|---|---|
| Combines features into a weighted score. | Asks a sequence of feature questions. |
| Converts the score into class probabilities. | Uses the class mix in a leaf to make a prediction or probability estimate. |
| Often gives a smooth, linear decision boundary in the transformed feature space. | Can represent non-linear boundaries and feature interactions. |
| Benefits from scaling when features have different numerical ranges. | Usually does not need standardisation for numerical features. |
| Coefficients can help explain how inputs affect the score. | A small tree can be explained as a sequence of rules. |

Neither model is always better. The type of data, the amount of noise, feature relationships and the costs of errors all influence the result.

## A comparison procedure

A careful workflow looks like this:

### Step 1: Define the prediction

Write down the question, the unit represented by one row, the positive class, and when the prediction will be made.

Example: "Using information available when an order is dispatched, predict whether it will arrive later than its promised time."

### Step 2: Split the data once

Create training, validation and test partitions. Keep the same rows in each partition for every model being compared.

If examples are related by customer, patient, device or time, use a grouped or chronological split where appropriate. Chapter 2 explains why random splitting is not always suitable.

### Step 3: Fit preprocessing correctly

Fit learned preprocessing steps on training data only. For example, a logistic regression model may need numerical standardisation. Put scaling and the model inside a pipeline so the scaler is fitted within the training process.

A decision tree usually does not require numerical standardisation, but missing values and categorical columns still need a consistent, supported treatment.

### Step 4: Compare on validation data

Calculate the same metrics for every model. Look at the confusion matrix, precision, recall and F1 for the positive class. Also inspect accuracy or other measures when useful.

### Step 5: Choose based on the real requirement

If missing a positive case is especially costly, recall may be important. If false alarms are expensive, precision may matter more. If the task requires a balance, F1 may be useful. If the action depends on probabilities, calibration and threshold behaviour may also matter.

### Step 6: Evaluate once on test data

After choosing the model and finishing development decisions, evaluate the selected approach on the untouched test set. Report the metric values, the confusion matrix, the data period and limitations. Do not keep changing the model based on the test result.

## A complete comparison with scikit-learn

The following example creates a synthetic dataset with more negative examples than positive examples. This makes it possible to see why a baseline and class-aware metrics matter.

We will compare:

- A most-frequent baseline.
- Logistic regression.
- A limited-depth decision tree.

The split is 60 percent training, 20 percent validation and 20 percent test. Every model receives the same partitions.

Install the libraries if needed:

~~~bash
python -m pip install numpy scikit-learn
~~~

Run this complete program:

~~~python
from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

# Synthetic practice data: class 1 is the positive class.
X, y = make_classification(
    n_samples=1000,
    n_features=8,
    n_informative=5,
    n_redundant=1,
    n_classes=2,
    weights=[0.8, 0.2],
    flip_y=0.02,
    class_sep=0.9,
    random_state=42,
)

# First reserve 40 percent for validation and test.
X_train, X_temp, y_train, y_temp = train_test_split(
    X,
    y,
    test_size=0.40,
    random_state=42,
    stratify=y,
)

# Divide the remaining 40 percent equally.
X_valid, X_test, y_valid, y_test = train_test_split(
    X_temp,
    y_temp,
    test_size=0.50,
    random_state=42,
    stratify=y_temp,
)

models = {
    "Baseline": DummyClassifier(strategy="most_frequent"),
    "Logistic regression": make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=1000, random_state=42),
    ),
    "Decision tree": DecisionTreeClassifier(
        max_depth=4,
        min_samples_leaf=8,
        random_state=42,
    ),
}

validation_results = {}

# Fit every model on the same training rows.
for name, model in models.items():
    model.fit(X_train, y_train)
    prediction = model.predict(X_valid)

    results = {
        "accuracy": accuracy_score(y_valid, prediction),
        "precision": precision_score(
            y_valid, prediction, pos_label=1, zero_division=0
        ),
        "recall": recall_score(
            y_valid, prediction, pos_label=1, zero_division=0
        ),
        "f1": f1_score(
            y_valid, prediction, pos_label=1, zero_division=0
        ),
    }
    validation_results[name] = results

print("Validation results")
for name, results in validation_results.items():
    print(
        f"{name:22s} "
        f"accuracy={results['accuracy']:.3f} "
        f"precision={results['precision']:.3f} "
        f"recall={results['recall']:.3f} "
        f"F1={results['f1']:.3f}"
    )

# For this demonstration, select between the two trained models
# using validation F1. A real task may require another criterion.
candidate_names = ["Logistic regression", "Decision tree"]
selected_name = max(
    candidate_names,
    key=lambda name: validation_results[name]["f1"],
)
selected_model = models[selected_name]

# Choose a probability threshold on validation data only.
# F1 is used here as the teaching objective; a real project may
# select a threshold from the costs of false positives and negatives.
validation_probability = selected_model.predict_proba(X_valid)[:, 1]
threshold_candidates = [0.3, 0.4, 0.5, 0.6, 0.7]

threshold_f1 = {}
for threshold in threshold_candidates:
    validation_prediction = (
        validation_probability >= threshold
    ).astype(int)
    threshold_f1[threshold] = f1_score(
        y_valid,
        validation_prediction,
        zero_division=0,
    )

best_threshold = max(threshold_f1, key=threshold_f1.get)

print("\\nSelected using validation F1:", selected_name)
print("Selected threshold using validation F1:", best_threshold)

# Use the test set once, after model and threshold choices are complete.
test_probability = selected_model.predict_proba(X_test)[:, 1]
test_prediction = (test_probability >= best_threshold).astype(int)

print("\\nFinal test results")
print("Accuracy:", round(accuracy_score(y_test, test_prediction), 3))
print(
    "Precision:",
    round(precision_score(y_test, test_prediction, zero_division=0), 3),
)
print(
    "Recall:",
    round(recall_score(y_test, test_prediction, zero_division=0), 3),
)
print("F1:", round(f1_score(y_test, test_prediction, zero_division=0), 3))
print("Confusion matrix (labels [0, 1]):")
print(confusion_matrix(y_test, test_prediction, labels=[0, 1]))
~~~

The exact decimal scores are produced by your installed scikit-learn version. They may vary slightly across library versions. The important things to inspect are:

- Does either trained model improve on the baseline for the positive class?
- Is high accuracy hiding poor positive-class recall?
- Does one classifier make fewer false positives but more false negatives?
- Does the validation choice remain reasonable when evaluated once on test data?

After selecting the model, the code also tests a small set of probability thresholds using validation F1. The test probabilities are not inspected until both the model and threshold have been chosen. If false positives and false negatives have different business costs, replace this F1 selection with a calculation of the expected cost on validation data. In this demonstration, F1 is used to select between two models because the example treats precision and recall as equally important. It is a teaching choice, not a universal model-selection rule. If the task has unequal error costs, use a metric or cost calculation that reflects those costs.

## Look beyond one score

A model comparison should not end when you find the largest F1 number. Think about the full use of the model.

### Error costs

Inspect the confusion matrix. Ask what a false positive and false negative mean to the people affected. Estimate the cost of each where possible.

### Interpretability

A small decision tree may be easy to explain as rules. Logistic regression may be easier to operate in a compact, stable pipeline. Neither is automatically interpretable in every setting.

### Probability quality

If people take actions based on the predicted probability, check whether the probabilities are calibrated. A classifier with good class predictions may still have probability estimates that need calibration.

### Speed and maintenance

Consider training time, prediction speed, memory use, update frequency and the difficulty of keeping the data pipeline reliable.

### Fairness and coverage

Check whether performance differs across meaningful groups and whether the training data represents the population where the model will be used. A single overall score can hide important weaknesses.

### Stability

A model that performs well only after one fortunate random split may be unreliable. Cross-validation can help estimate how results vary across several training/validation partitions. Chapter 5 will study it in more detail.

## A model-choice example

Suppose two candidate models produce these validation results:

| Measure | Logistic regression | Decision tree |
|---|---:|---:|
| Precision | 0.82 | 0.74 |
| Recall | 0.61 | 0.80 |
| F1 | 0.70 | 0.77 |
| False negatives | 39 | 20 |
| False positives | 12 | 28 |

If missed positive cases are especially costly, the decision tree may be a better choice because it finds more positives and has fewer false negatives. If false alarms are very expensive, logistic regression may be preferable. The F1 score favours the tree in this illustration, but the error-cost requirement could still lead to a different decision.

These are illustrative results, not a real model experiment. The purpose is to show why the most appropriate classifier depends on the task.

## Practical exercise

A company compares two classifiers for predicting whether a customer will cancel. The positive class is Cancel.

| Measure | Model A | Model B |
|---|---:|---:|
| Precision | 0.85 | 0.72 |
| Recall | 0.55 | 0.82 |
| F1 | 0.67 | 0.77 |
| False positives | 9 | 24 |
| False negatives | 36 | 14 |

Complete the tasks:

1. Which model has higher precision?
2. Which model has higher recall?
3. Which model has the higher F1 score?
4. If missing a customer who cancels is much more expensive than contacting a customer who would have stayed, which model is a stronger candidate?
5. If unnecessary retention contacts become very expensive, which model might be preferred?
6. Name three conditions that must be kept the same when comparing models.
7. Why should the final test set not be used to select the winner?

### Answer guidance

1. Model A has higher precision (0.85).
2. Model B has higher recall (0.82).
3. Model B has higher F1 (0.77).
4. Model B is a stronger candidate because it has fewer false negatives and higher recall.
5. Model A may be preferred because it produces higher precision and fewer false positives.
6. Examples: same target and positive class; same training/validation/test partitions; same feature information and permitted prediction time; same metrics.
7. Repeatedly using the test set for choices turns it into part of development and makes its final score less independent.

## Common mistakes

- **Comparing scores from different splits.** The models must face the same examples.
- **Ignoring the baseline.** A complex model should demonstrate value over a simple reference.
- **Changing the positive class between models.** This changes the meaning of precision and recall.
- **Choosing from accuracy alone.** It can hide weak performance on a rare positive class.
- **Treating F1 as the only possible objective.** Error costs, calibration and operational constraints may matter more.
- **Tuning on test data.** Use validation data to choose models and thresholds.
- **Ignoring the people affected.** Compare errors and performance across relevant groups, not only overall metrics.

## Summary

Compare classifiers using the same target, positive class, data partitions and metrics. A simple baseline gives a reference point. Validation data supports model selection, while the test set is reserved for one final evaluation after development choices are complete.

Precision, recall, F1 and the confusion matrix reveal different aspects of model performance. A model with the highest single score is not automatically the best for every task. Consider the cost of errors, probability quality, interpretability, speed, stability, fairness and the people affected by the decisions.

## Key terminology

- **Classifier:** A model that predicts a category.
- **Baseline:** A simple reference method used to judge whether a more advanced model adds value.
- **Model comparison:** Evaluating candidate models under the same conditions.
- **Validation set:** Data used to compare models and make development choices.
- **Test set:** Data held back for a final evaluation after development is complete.
- **Decision threshold:** A cut-off used to convert a probability or score into a class prediction.
- **Interpretability:** How easily people can understand the model's behaviour and outputs.
- **Calibration:** Agreement between predicted probabilities and observed outcome frequencies.
- **Stability:** How consistently a model performs across different samples or time periods.
- **Fairness assessment:** Checking whether model performance and effects differ across relevant groups.
- **Generalisation:** Performing usefully on examples not used to fit the model.

## Knowledge assessment

1. Why must candidate classifiers use the same validation examples?
2. What is a baseline, and what can it reveal?
3. Why must the positive class stay consistent across a comparison?
4. Which metrics are useful when one class is rare?
5. Why might a team choose a model with lower F1?
6. What is the difference between validation and test data?
7. Name three non-score considerations when selecting a classifier.
8. Why should the test result be reported after model selection rather than used for repeated tuning?

## Further reading

- scikit-learn, [Model evaluation: quantifying the quality of predictions](https://scikit-learn.org/stable/modules/model_evaluation.html)
- scikit-learn, [DummyClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html)
- scikit-learn, [Logistic regression user guide](https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression)
- scikit-learn, [Decision Trees user guide](https://scikit-learn.org/stable/modules/tree.html)
- scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html)
