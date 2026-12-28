---
lesson_id: MACHINE-LEARNING-CH11-L02
title: "Build and Evaluate"
chapter_id: MACHINE-LEARNING-CH11
course_id: MACHINE-LEARNING
status: completed
order: 2
---

# Build and Evaluate

## Lesson Overview

You have selected a dataset and written a project brief. Now you must turn the plan into a working model and collect honest evidence about its performance.

Think of a cooking competition. The recipe is prepared using known ingredients, but the final judges' tasting should not influence the recipe while it is being developed. Machine learning needs the same separation: use development data to build and compare models, and keep the final test data aside until the important choices are complete.

## Learning Objectives

By the end of this lesson, you should be able to:

- Organise a project folder so another person can reproduce the work.
- Create a stratified development/test split for a classification task.
- Build a preprocessing and modelling pipeline.
- Compare a baseline and candidate model using the same cross-validation folds.
- Select model settings using development data only.
- Evaluate the selected model on an untouched final test set.
- Save a model and machine-readable evaluation results.
- Inspect model errors and record limitations.

## The Capstone Workflow

We continue the Wine cultivar project. The dataset contains 178 samples, 13 numeric measurements and three classes. Our question is whether a model can predict the recorded cultivar label from those measurements.

The project will:

1. Load and inspect the dataset.
2. Reserve a final test set.
3. Evaluate a simple baseline.
4. Put feature scaling and the classifier inside one pipeline.
5. Compare model settings using cross-validation on training data.
6. Fit the selected workflow on all training data.
7. Evaluate it once on the test set.
8. Save the model and results for the final report.

![Capstone development, model selection and final evaluation workflow](./02-build-evaluate-workflow.svg)

## Prepare the Project Folder

Create a folder named `wine-capstone`:

~~~text
wine-capstone/
├── README.md
├── requirements.txt
├── data/
│   └── README.md
├── src/
│   └── train_and_evaluate.py
└── outputs/
    ├── evaluation.json
    └── model.joblib
~~~

The data folder contains notes about the dataset rather than a private or copied source file. The script loads the Wine dataset from scikit-learn. The outputs folder is created by the script.

Create `requirements.txt`:

~~~text
scikit-learn
pandas
numpy
joblib
~~~

Install the packages:

~~~bash
python -m pip install -r requirements.txt
~~~

## Keep the Final Test Set Separate

A **test set** is a group of examples kept aside for a final evaluation after model choices are complete. It is like a final examination: you should not use its answers to prepare for the examination.

We use a stratified split because this is a small classification dataset. Stratification aims to keep similar class proportions in the training and test partitions. It does not guarantee that the split represents every future sample; it helps prevent a random split from accidentally excluding or over-representing a class.

## Build a Baseline

A **baseline** is a simple reference method. We will use DummyClassifier with its prior strategy. It predicts the most frequent class in the training data without learning patterns from the chemical measurements.

The main selection metric will be macro F1. It calculates F1 separately for each class and averages the three values, giving each class equal weight. We will also report accuracy, balanced accuracy and a confusion matrix.

## Put Preprocessing and the Model Together

A **pipeline** joins preparation steps and a predictor into one fitted workflow. We will scale the 13 measurements before logistic regression because they have different numerical ranges and logistic regression is sensitive to feature scale.

The scaler belongs inside the pipeline. During cross-validation, each training fold learns its own scaling values. The corresponding validation fold is transformed using those values; it does not contribute to fitting the scaler.

## Select Settings with Cross-Validation

**Cross-validation** divides development data into several training and validation rounds. Each round fits a model on some folds and scores it on a different fold.

We will test a small group of regularisation strengths, represented by the parameter C. GridSearchCV tests each setting using the same five stratified folds and selects the highest mean validation macro F1. With refit enabled, the chosen pipeline is then fitted on all the training data.

Do not use the final test set to choose C, change features or switch algorithms. Those decisions belong inside the development process.

## Complete Python Project Script

Save this as `src/train_and_evaluate.py`:

~~~python
import json
from pathlib import Path

import joblib
import sklearn
from sklearn.datasets import load_wine
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    balanced_accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score
)
from sklearn.model_selection import (
    GridSearchCV,
    StratifiedKFold,
    cross_val_score,
    train_test_split
)
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler


# 1. Load the real teaching dataset.
wine = load_wine(as_frame=True)
X = wine.data
y = wine.target
target_names = [str(name) for name in wine.target_names]

print("Dataset shape:", X.shape)
print("Class counts:")
print(y.value_counts().sort_index())


# 2. Reserve the final test set.
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)


# 3. Reuse the same development folds for each candidate.
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)


# 4. Evaluate a simple baseline on development folds.
baseline = DummyClassifier(strategy="prior")

baseline_scores = cross_val_score(
    baseline,
    X_train,
    y_train,
    cv=cv,
    scoring="f1_macro"
)

baseline.fit(X_train, y_train)
baseline_test_predictions = baseline.predict(X_test)
baseline_test_macro_f1 = f1_score(
    y_test,
    baseline_test_predictions,
    average="macro"
)


# 5. Define preprocessing and the candidate model together.
pipeline = Pipeline(
    steps=[
        ("scale", StandardScaler()),
        (
            "classifier",
            LogisticRegression(
                max_iter=5000,
                random_state=42
            )
        )
    ]
)


# 6. Select the regularisation setting using training data only.
parameter_grid = {
    "classifier__C": [0.01, 0.1, 1.0, 10.0, 100.0]
}

search = GridSearchCV(
    estimator=pipeline,
    param_grid=parameter_grid,
    scoring="f1_macro",
    cv=cv,
    n_jobs=-1,
    refit=True,
    return_train_score=True
)

search.fit(X_train, y_train)
best_model = search.best_estimator_


# 7. Evaluate the selected model once on the untouched test set.
test_predictions = best_model.predict(X_test)

test_accuracy = accuracy_score(y_test, test_predictions)
test_balanced_accuracy = balanced_accuracy_score(
    y_test,
    test_predictions
)
test_macro_f1 = f1_score(
    y_test,
    test_predictions,
    average="macro"
)

matrix = confusion_matrix(
    y_test,
    test_predictions,
    labels=[0, 1, 2]
)

per_class_report = classification_report(
    y_test,
    test_predictions,
    labels=[0, 1, 2],
    target_names=target_names,
    output_dict=True,
    zero_division=0
)

print("\nBaseline mean CV macro F1:",
      round(float(baseline_scores.mean()), 3))
print("Baseline test macro F1:",
      round(float(baseline_test_macro_f1), 3))
print("Selected settings:", search.best_params_)
print("Model mean CV macro F1:",
      round(float(search.best_score_), 3))
print("Test accuracy:", round(float(test_accuracy), 3))
print("Test balanced accuracy:",
      round(float(test_balanced_accuracy), 3))
print("Test macro F1:", round(float(test_macro_f1), 3))
print("\nConfusion matrix:")
print(matrix)
print("\nPer-class report:")
print(classification_report(
    y_test,
    test_predictions,
    target_names=target_names,
    zero_division=0
))


# 8. Save the fitted model and its evaluation record.
output_dir = Path("outputs")
output_dir.mkdir(parents=True, exist_ok=True)

joblib.dump(best_model, output_dir / "model.joblib")

evaluation = {
    "project": "Wine cultivar classification",
    "dataset": "scikit-learn Wine dataset",
    "dataset_rows": int(len(X)),
    "feature_count": int(X.shape[1]),
    "target_names": target_names,
    "prediction_unit": "one measured wine sample",
    "target": "recorded cultivar class",
    "baseline": "DummyClassifier with prior strategy",
    "baseline_cv_macro_f1_mean": float(baseline_scores.mean()),
    "baseline_cv_macro_f1_std": float(baseline_scores.std()),
    "baseline_test_macro_f1": float(baseline_test_macro_f1),
    "selected_model": "StandardScaler + LogisticRegression",
    "best_parameters": {
        key: float(value) if isinstance(value, (int, float)) else value
        for key, value in search.best_params_.items()
    },
    "model_cv_macro_f1_mean": float(search.best_score_),
    "model_cv_macro_f1_std": float(
        search.cv_results_["std_test_score"][search.best_index_]
    ),
    "test_accuracy": float(test_accuracy),
    "test_balanced_accuracy": float(test_balanced_accuracy),
    "test_macro_f1": float(test_macro_f1),
    "confusion_matrix": matrix.tolist(),
    "classification_report": per_class_report,
    "random_seed": 42,
    "scikit_learn_version": sklearn.__version__
}

with (output_dir / "evaluation.json").open(
    "w",
    encoding="utf-8"
) as file:
    json.dump(evaluation, file, indent=2)

print("\nSaved outputs/model.joblib")
print("Saved outputs/evaluation.json")
~~~

Run the script from the project root:

~~~bash
python src/train_and_evaluate.py
~~~

The exact scores may differ slightly across software versions and environments. The important result is the process: the candidate is compared with a baseline, model selection uses development data, and the final test set is evaluated only after the workflow is chosen.

## Read the Results

The script reports:

- Baseline cross-validation macro F1.
- Baseline test macro F1.
- The selected regularisation setting.
- Best mean cross-validation macro F1.
- Final test accuracy, balanced accuracy and macro F1.
- A confusion matrix and per-class precision, recall and F1.

A **confusion matrix** shows which classes the model predicted correctly and which it confused. Its rows represent actual classes and its columns represent predicted classes. A cell away from the main diagonal is a prediction error.

Do not claim that the model is good simply because accuracy is high. Ask which classes it confuses, whether it beats the baseline, and whether the evaluation represents the intended use.

### What If the Model Does Not Beat the Baseline?

Do not change the test set or keep trying settings against it. Return to development data and investigate:

- Is the question measurable and is the target correct?
- Are the labels aligned with the feature rows?
- Do the features contain information related to the target?
- Is the evaluation metric appropriate?
- Is the model too simple or too flexible?
- Is the cross-validation strategy suitable for the data?

Record each change and compare again on the same development folds.

## Reproducibility and Saved Models

The script saves two outputs:

- `model.joblib`: the fitted preprocessing and classification pipeline.
- `evaluation.json`: the settings, software version and evaluation results.

A **reproducible project** records enough information for another person to understand how the result was produced. A random seed helps repeat random operations, but it does not guarantee identical results on every machine. Library versions and numerical environments can also matter.

Only load model files from sources you trust. Loading a saved Python model can execute code. Do not download and load unknown model files simply because they have a familiar extension.

A model file is not a replacement for code and data documentation. Keep the training script and project instructions so another learner can reproduce the workflow.

## Common Mistakes

- **Using the test set during model selection:** It stops being an independent final check.
- **Scaling before splitting:** The transformation learns from held-out data.
- **Comparing models on different folds:** The results are not a fair comparison.
- **Reporting only accuracy:** Class-level errors may be hidden.
- **Ignoring the baseline:** A candidate score has no reference.
- **Changing settings without recording them:** You cannot explain why results changed.
- **Saving a model without recording versions and settings:** It becomes difficult to reproduce.
- **Promising real-world performance from a teaching dataset:** A classroom result does not prove suitability for deployment.

## Practical Exercise

Extend the capstone model:

1. Add a decision-tree classifier as another candidate.
2. Compare it with logistic regression and the dummy baseline using the same training folds and macro F1.
3. Keep the same held-out test set.
4. Select the candidate using cross-validation results, not test results.
5. Evaluate the chosen model once on the test set.
6. Save its parameters and results to the evaluation file.
7. Write a short error analysis from the confusion matrix.

### Answer Guidance

Put the tree in a pipeline or compare it under the same StratifiedKFold object and scoring metric. If you tune tree depth, perform the search on training data only. Choose the model from cross-validation evidence, then use the final test set once. Report per-class results and explain the errors rather than stating only which model won.

## Knowledge Check

1. Why is the final test set kept separate?
2. What does stratification preserve?
3. Why is StandardScaler inside the pipeline?
4. What does GridSearchCV select?
5. Why are the same cross-validation folds used for the baseline and candidate?
6. What information does a confusion matrix show?
7. Why is macro F1 useful for a three-class task?
8. What should be saved so another person can reproduce the project?
9. Why is the saved model file not enough to reproduce the project?
10. What should you do when the candidate does not beat the baseline?

## Summary

Building a capstone model means creating a repeatable workflow, not merely fitting an algorithm. Split the data honestly, compare a baseline and candidate on the same development folds, keep learned preprocessing inside a pipeline and use cross-validation for selection. Evaluate the chosen model on the untouched test set, inspect class-level errors and save the model with its evaluation record.

## Key Terminology

- **Development data:** The data used for training and model selection.
- **Test set:** Data held aside for the final evaluation after model choices are complete.
- **Stratified split:** A split that aims to preserve class proportions in each partition.
- **Pipeline:** A sequence of preparation steps and a final model fitted as one workflow.
- **Cross-validation:** Repeated evaluation across different training and validation folds.
- **Grid search:** Testing a defined set of model settings using cross-validation.
- **Hyperparameter:** A model setting chosen before or during model selection rather than learned as an ordinary model coefficient.
- **Macro F1:** The average of per-class F1 scores, giving each class equal weight.
- **Confusion matrix:** A table that counts actual and predicted class combinations.
- **Model artifact:** A saved output such as a fitted model, plot or evaluation file.
- **Reproducibility:** The ability to understand and repeat the project using recorded data, code, settings and environment information.

## Further Reading

- [Scikit-learn: Pipeline](https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html).
- [Scikit-learn: GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).
- [Scikit-learn: StratifiedKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.StratifiedKFold.html).
- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- [Scikit-learn: Model persistence](https://scikit-learn.org/stable/model_persistence.html).
