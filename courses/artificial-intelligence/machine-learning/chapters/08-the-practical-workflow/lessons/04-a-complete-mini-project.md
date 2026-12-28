---
lesson_id: MACHINE-LEARNING-CH08-L04
title: "A Complete Mini-Project"
chapter_id: MACHINE-LEARNING-CH08
course_id: MACHINE-LEARNING
status: completed
order: 4
---

# A Complete Mini-Project

## Lesson Overview

You have learned to define a prediction problem, prepare data without leakage and record experiments. Now you will connect those skills in one complete project.

The example uses a fictional online shop that wants to identify customers who may stop ordering. The dataset is generated for teaching, so no real customers or private records are involved. The goal is to practise the workflow, not to create a production churn system.

## Learning Objectives

By the end of this lesson, you should be able to:

- Turn a business request into a clear prediction task.
- Generate or load a dataset and document what its columns mean.
- Establish a baseline before evaluating a more involved model.
- Keep preprocessing inside a pipeline and use cross-validation on development data.
- Evaluate the selected model once on a final test set.
- Record the configuration and results so another person can understand the project.
- Communicate limitations and next steps honestly.

## Project Brief: Early Warning for Customer Churn

A shop wants to contact customers who may stop ordering. For this exercise:

- **Prediction unit:** One customer.
- **Target:** Whether the customer becomes inactive during a defined future period.
- **Prediction time:** At the end of the current observation period.
- **Features:** Summary measures calculated only from the observation period.
- **User:** The customer-support or retention team.
- **Possible action:** Review an account and decide whether a helpful, appropriate contact is warranted.

In a real business project, the team must define exactly how long “inactive” means, ensure that customer histories are built only from information available at prediction time, and verify that the target is measured consistently. Here, the labels are generated artificially to demonstrate the coding workflow.

## What We Will Build

![Complete mini-project workflow from framing through final test and project handoff](./04-mini-project-workflow.svg)

The workflow has six stages:

1. Frame the question and define the target.
2. Create or inspect the data and write data notes.
3. Split off the final test data.
4. Compare a simple baseline and a model using the same cross-validation folds.
5. Fit the selected model on all development data and evaluate once on the test set.
6. Save the experiment record and explain limitations.

The final test set is not used to choose the model. The evaluation is only meaningful if the target definition and feature availability match the intended real-world use.

## Install the Required Libraries

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

## Complete Project Code

The following script creates a repeatable synthetic dataset, compares a majority-class baseline with logistic regression, evaluates the chosen model and writes an experiment record.

~~~python
import csv
import platform
from pathlib import Path

import numpy as np
import pandas as pd
import sklearn

from sklearn.datasets import make_classification
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score
)
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# ---------------------------------------------------------
# 1. Create a fictional dataset
# ---------------------------------------------------------

X_values, y = make_classification(
    n_samples=1200,
    n_features=6,
    n_informative=4,
    n_redundant=1,
    weights=[0.82, 0.18],
    class_sep=1.0,
    flip_y=0.02,
    random_state=42
)

feature_names = [
    "recent_orders",
    "order_change",
    "support_contacts",
    "late_deliveries",
    "account_age_days",
    "discount_share"
]

X = pd.DataFrame(X_values, columns=feature_names)
y = pd.Series(y, name="will_become_inactive")

print("Dataset shape:", X.shape)
print("Class counts:")
print(y.value_counts().sort_index())

# ---------------------------------------------------------
# 2. Split off the final test set
# ---------------------------------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    stratify=y,
    random_state=42
)

# ---------------------------------------------------------
# 3. Define a baseline and a candidate model
# ---------------------------------------------------------

baseline = DummyClassifier(strategy="prior")

logistic_model = make_pipeline(
    StandardScaler(),
    LogisticRegression(
        max_iter=1000,
        random_state=42
    )
)

# ---------------------------------------------------------
# 4. Compare candidates on the same development folds
# ---------------------------------------------------------

cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

baseline_scores = cross_val_score(
    baseline,
    X_train,
    y_train,
    cv=cv,
    scoring="f1"
)

model_scores = cross_val_score(
    logistic_model,
    X_train,
    y_train,
    cv=cv,
    scoring="f1"
)

print("Baseline mean CV F1:", round(baseline_scores.mean(), 3))
print("Logistic mean CV F1:", round(model_scores.mean(), 3))
print("Logistic CV F1 standard deviation:", round(model_scores.std(), 3))

# The CV comparison favours logistic regression in this example.
# In a real project, state the selection rule before looking at results.
selected_model = logistic_model

# ---------------------------------------------------------
# 5. Fit on all development data and test once
# ---------------------------------------------------------

selected_model.fit(X_train, y_train)

test_predictions = selected_model.predict(X_test)
test_probabilities = selected_model.predict_proba(X_test)[:, 1]

test_results = {
    "accuracy": accuracy_score(y_test, test_predictions),
    "precision": precision_score(
        y_test, test_predictions, zero_division=0
    ),
    "recall": recall_score(
        y_test, test_predictions, zero_division=0
    ),
    "f1": f1_score(
        y_test, test_predictions, zero_division=0
    ),
    "roc_auc": roc_auc_score(y_test, test_probabilities)
}

print("\nFinal test results:")
for metric_name, value in test_results.items():
    print(f"{metric_name}: {value:.3f}")

print("\nConfusion matrix:")
print(confusion_matrix(y_test, test_predictions))

# ---------------------------------------------------------
# 6. Save the experiment record
# ---------------------------------------------------------

run_record = {
    "run_id": "customer-inactivity-demo-001",
    "dataset_version": "synthetic-customer-v1",
    "prediction_unit": "one synthetic customer",
    "target": "will_become_inactive",
    "feature_set": ",".join(feature_names),
    "split": "stratified 80/20; random_state=42",
    "cross_validation": "StratifiedKFold-5; random_state=42",
    "baseline": "DummyClassifier(strategy=prior)",
    "selected_model": "StandardScaler + LogisticRegression",
    "selection_metric": "mean cross-validation F1",
    "baseline_cv_f1": round(float(baseline_scores.mean()), 5),
    "model_cv_f1": round(float(model_scores.mean()), 5),
    "model_cv_f1_std": round(float(model_scores.std()), 5),
    "test_accuracy": round(float(test_results["accuracy"]), 5),
    "test_precision": round(float(test_results["precision"]), 5),
    "test_recall": round(float(test_results["recall"]), 5),
    "test_f1": round(float(test_results["f1"]), 5),
    "test_roc_auc": round(float(test_results["roc_auc"]), 5),
    "random_seed": 42,
    "python_version": platform.python_version(),
    "scikit_learn_version": sklearn.__version__,
    "code_version": "chapter-08-mini-project-v1"
}

log_path = Path("mini_project_results.csv")

with log_path.open("w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(
        file,
        fieldnames=list(run_record.keys())
    )
    writer.writeheader()
    writer.writerow(run_record)

print("\nSaved project record to:", log_path.resolve())
~~~

In the tested environment (scikit-learn 1.8.0), the baseline predicted only the majority class and had an F1 score of 0.000 for the minority class. The logistic-regression pipeline achieved a mean cross-validation F1 of about 0.524 and a final test F1 of about 0.543 on the fixed synthetic example. Its test precision was about 0.760 and recall about 0.422. These values are educational example outputs, not expected performance on real customer data.

## Read the Results Properly

The baseline is important because it shows what happens when the model predicts the most common class every time. In an imbalanced dataset, it can have reasonable accuracy while completely missing the minority class.

The logistic-regression model found some of the minority-class examples, but it still missed many. Its recall was lower than its precision in this run. That means it was relatively selective when it raised an alert, but it failed to identify every positive example.

The confusion matrix has four cells:

| | Predicted inactive | Predicted active |
|---|---:|---:|
| Actually inactive | True positive | False negative |
| Actually active | False positive | True negative |

A false negative is an inactive customer the model failed to flag. A false positive is an active customer the model flagged unnecessarily. The business must decide how costly each kind of error is. A higher recall may require accepting more false alerts; this is a decision to study using validation data, not a reason to repeatedly adjust the final test result.

ROC-AUC measures how well scores rank positive examples above negative examples across thresholds. It does not select the operational threshold, and it can look acceptable even when the minority-class precision is not useful. Read it alongside class-aware metrics and the real review capacity.

## Turn the Code into a Project Handoff

A project is not complete when a notebook displays a score. Another person should be able to understand the question, data, method and limitations.

Create a small project folder:

~~~text
customer-inactivity-project/
├── README.md
├── requirements.txt
├── src/
│   └── train_and_evaluate.py
├── reports/
│   └── mini_project_results.csv
└── data/
    └── README.md
~~~

A simple requirements file can list the packages used:

~~~text
numpy
pandas
scikit-learn
~~~

The project README should include:

- **Problem:** What decision the project is intended to support.
- **Target definition:** The exact event and observation window.
- **Prediction time:** When features must be available.
- **Data notes:** Source, version, row meaning, feature definitions, missing values and known limitations.
- **Method:** Split strategy, baseline, pipeline and model-selection rule.
- **Results:** Cross-validation summary and the final test metrics.
- **Limitations:** What the generated or real data cannot establish.
- **Reproduction:** Installation steps, run command, random seeds and software versions.
- **Next steps:** What evidence is needed before the model could be used.

Do not publish confidential customer records, credentials, access tokens or personally identifying data in a project repository. For a real dataset, document how access and privacy are protected.

## What Would Change for Real Customer Data?

The synthetic example is intentionally simple. A real project would require additional work:

- Define inactivity using a specific future time window.
- Build features from a historical observation window that ends before prediction time.
- Split by time so that the model is evaluated on a later period.
- Consider multiple rows for the same customer and prevent identity leakage across splits.
- Inspect missingness and changes in data collection.
- Evaluate performance across relevant customer groups without exposing private information.
- Decide who reviews alerts and how customers are treated fairly.
- Monitor changes in data and model behaviour after deployment.
- Establish a retraining and rollback process.

A model that performs well on one historical dataset may become less reliable when customer behaviour, products or business operations change.

## Common Mistakes

- **Skipping the target definition:** A vague target makes the evaluation impossible to interpret.
- **Using future information:** The features must be available at prediction time.
- **Comparing a model with no baseline:** The score may not add value beyond a trivial rule.
- **Preprocessing before cross-validation:** Learned transformations must be fitted within each fold.
- **Using the final test set for tuning:** Keep model choices inside the development process.
- **Reporting only accuracy:** Report the metrics that show the errors that matter.
- **Hiding weak results:** A useful project explains limitations instead of disguising them.
- **Calling a teaching dataset production-ready:** Synthetic data cannot establish real-world usefulness, fairness or operational safety.

## Practical Exercise

Build a second version of the project with a decision-tree classifier.

1. Keep the same training and test split.
2. Use the same cross-validation folds and F1 metric.
3. Compare its mean cross-validation F1 with the baseline and logistic-regression model.
4. Record the tree settings and software version.
5. Decide which model you would carry forward based on the stated selection rule.
6. Do not inspect the test results until the model choice is made.
7. Write a short report with the metric, limitations and next evidence needed.

### Answer Guidance

Use a Pipeline even if the tree does not require scaling; keeping the workflow structure consistent makes the comparison easier to inspect. A simple decision tree can be created with DecisionTreeClassifier(max_depth=...). Choose its depth using development data only. Record the chosen depth, cross-validation scores and run configuration. A different model may win, but the choice should follow the same predeclared metric and constraints.

## Knowledge Check

1. What is the prediction unit in this mini-project?
2. Why is the dataset described as synthetic?
3. What does the majority-class baseline reveal?
4. Why is cross-validation performed only on the development data?
5. Which test metrics describe precision and recall?
6. What does a false negative mean in this project?
7. Why should the final project include data notes and software versions?
8. Name two additional steps required before a real customer model could be used.

## Summary

An end-to-end project connects a well-defined question, documented data, a leakage-safe pipeline, a baseline, consistent cross-validation, a final test evaluation and an experiment record. A responsible handoff explains the result and its limits. A model score is one part of the project; it is not proof that a real organisation should deploy the model.

## Key Terminology

- **End-to-end workflow:** The connected steps from defining a problem to evaluating and communicating a result.
- **Synthetic dataset:** Artificially generated data used for development or teaching.
- **Baseline model:** A simple reference method used to judge a more advanced model.
- **Development data:** Data used for model training and selection, including cross-validation.
- **Final test set:** A held-out dataset used for the final evaluation after choices are complete.
- **Confusion matrix:** A table showing correct and incorrect classification counts.
- **True positive:** A positive case correctly predicted as positive.
- **False positive:** A negative case incorrectly predicted as positive.
- **False negative:** A positive case incorrectly predicted as negative.
- **True negative:** A negative case correctly predicted as negative.
- **Project handoff:** The files and explanation another person needs to understand and reproduce the work.

## Further Reading

- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- [Scikit-learn: Pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
