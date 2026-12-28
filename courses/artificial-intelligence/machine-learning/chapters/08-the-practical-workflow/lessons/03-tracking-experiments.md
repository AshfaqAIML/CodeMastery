---
lesson_id: MACHINE-LEARNING-CH08-L03
title: "Tracking Experiments"
chapter_id: MACHINE-LEARNING-CH08
course_id: MACHINE-LEARNING
status: completed
order: 3
---

# Tracking Experiments

## Lesson Overview

A machine-learning project usually involves many attempts. You may change a model, add a feature, alter a setting or use a different split. If you record only the final score, you may not know which change produced it or how to reproduce it.

**Experiment tracking** means recording what was done in each model run and what happened as a result. Think of a laboratory notebook: a scientist records the materials, method and observations so that another person can understand the experiment rather than relying on memory.

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain why every model run should have a record.
- Identify the information needed to reproduce and compare experiments.
- Keep the dataset, split strategy, features, parameters and metric consistent.
- Save experiment results in a machine-readable log.
- Explain why a recorded score is not enough to prove a model is useful.

## Why Memory Is Not a Tracking System

Imagine that you test three logistic-regression settings on Monday and one decision tree on Tuesday. You remember that one run scored best, but you did not record the random seed, feature set or data split. You cannot be sure that the comparison was fair, and you may not be able to recreate the best run.

A run should answer:

- What question was being investigated?
- Which dataset and dataset version were used?
- Which rows were used for training and evaluation?
- Which features were included?
- Which preprocessing steps were used?
- Which model and settings were used?
- Which metric was calculated?
- What were the score and its variation?
- Which source-code version and software environment produced the result?

The more important the project, the more carefully these details should be recorded.

## A Run Is a Complete Set of Conditions

An **experiment run** is one execution with a defined configuration. A run ID is a unique label for that execution. It lets you connect a score to the exact settings and output files that produced it.

![Experiment runs record their data, code, configuration, metrics and outputs](./03-experiment-tracking-record.svg)

A practical record can include the following fields:

| Field | Example | Why it matters |
|---|---|---|
| Run ID | run-001 | Identifies one execution |
| Dataset version | deliveries-v3 | Identifies the data used |
| Split strategy | stratified 5-fold | Describes evaluation |
| Feature set | order-v2 | Identifies model inputs |
| Model | LogisticRegression | Names the algorithm |
| Parameters | C=1.0, max_iter=1000 | Records its settings |
| Metric | F1 | Makes the score interpretable |
| Result | mean 0.78, standard deviation 0.05 | Records performance and variation |
| Random seed | 42 | Helps reproduce random operations |
| Code version | a Git commit or release label | Identifies the source code |
| Environment | Python and package versions | Helps explain differences |

A record can also include start time, run duration, warnings, failed status, model file location, owner and notes. The fields should be useful for the project, not merely numerous.

## Make Comparisons Fair

Suppose you want to compare three values of the regularisation setting C in logistic regression. A fair comparison should keep the dataset, target, feature preparation, cross-validation folds and scoring metric the same.

The model setting is the part you are deliberately changing.

If one candidate uses a different test split, another has extra features, and a third is evaluated with a different metric, it becomes difficult to know why the scores differ.

### Use Cross-Validation Consistently

Cross-validation repeats the evaluation across several training and validation folds. It produces a set of scores rather than one lucky or unlucky split.

The mean score gives a summary. The standard deviation describes how much the scores vary across folds. A high mean with high variation may be less dependable than a slightly lower mean with much smaller variation.

This variation is not a complete measure of uncertainty: folds overlap in their training data, and the result depends on the dataset and split strategy. It is still more informative than recording one score without context.

## A Complete, Runnable Run Log

The following example compares three logistic-regression settings using the same synthetic dataset and the same five cross-validation folds. It writes a row for each run to a CSV file.

~~~bash
python -m pip install numpy pandas scikit-learn
~~~

~~~python
import csv
import json
import platform
from pathlib import Path
from uuid import uuid4

import sklearn
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# Create one fixed dataset for this tracking exercise.
X, y = make_classification(
    n_samples=600,
    n_features=8,
    n_informative=5,
    n_redundant=1,
    weights=[0.75, 0.25],
    random_state=42
)

# Reuse the same folds for every candidate.
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)

run_log = Path("runs.csv")
run_records = []

for run_number, c_value in enumerate([0.1, 1.0, 10.0], start=1):
    model = make_pipeline(
        StandardScaler(),
        LogisticRegression(
            C=c_value,
            max_iter=1000,
            random_state=42
        )
    )

    scores = cross_val_score(
        model,
        X,
        y,
        cv=cv,
        scoring="f1"
    )

    record = {
        "run_id": f"run-{uuid4().hex[:8]}",
        "dataset_version": "synthetic-classification-v1",
        "model": "LogisticRegression",
        "parameters": json.dumps({
            "C": c_value,
            "max_iter": 1000
        }),
        "cv_strategy": "StratifiedKFold-5-shuffled-seed-42",
        "metric": "f1",
        "mean_f1": round(float(scores.mean()), 5),
        "std_f1": round(float(scores.std()), 5),
        "random_seed": 42,
        "sklearn_version": sklearn.__version__,
        "python_version": platform.python_version(),
        "code_version": "chapter-08-tracking-example-v1"
    }

    run_records.append(record)

# Save the records as a table that spreadsheet software can open.
fieldnames = list(run_records[0].keys())

write_header = not run_log.exists()

with run_log.open("a", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=fieldnames)
    if write_header:
        writer.writeheader()
    writer.writerows(run_records)

for record in run_records:
    print(
        record["run_id"],
        "C =", json.loads(record["parameters"])["C"],
        "mean F1 =", record["mean_f1"],
        "variation =", record["std_f1"]
    )

print("Saved experiment records to:", run_log.resolve())
~~~

In the tested environment (scikit-learn 1.8.0), the three mean F1 values were approximately 0.773, 0.779 and 0.786. The exact values are specific to this fixed synthetic example and environment.

Open runs.csv in a spreadsheet editor to inspect the table. The parameters are stored as JSON text so that more than one setting can be recorded in a single column. The package versions are saved alongside the scores.

### What the Example Records—and What It Does Not

The example records the important conditions for this small comparison. In a real project, add the dataset's actual version or fingerprint, the feature-generation version, the Git commit, the machine or environment details that matter, and the location of any saved model or plots.

The example uses a generated dataset, so its version is a descriptive label. For a real file, calculate and record a cryptographic hash or use a versioned data store so that you can identify the exact input data.

A random seed is useful, but it does not guarantee identical results in every possible environment. Library versions, numerical libraries, hardware, thread scheduling and algorithm implementation may affect results. Reproducibility means recording enough information to explain and repeat the process as closely as the environment allows.

## Compare Results Without Chasing One Number

A tracking table should help you answer a question, not merely identify the largest score.

Before selecting the winner, check:

1. Were the same data and folds used?
2. Was the metric chosen before looking at the results?
3. Is the difference larger than the variation between folds?
4. Is the result useful for the real decision?
5. Does the model meet constraints such as response time, memory, interpretability and maintenance?
6. Were any failed runs or warnings hidden from the summary?

Do not keep trying settings until one happens to look excellent on the final test set. Keep model selection inside the development process. Save the test set for the final check.

## From a Small CSV to a Tracking Tool

A CSV file is enough for a beginner project. Larger teams may need a tool that stores parameters, metrics, artifacts and run history in a shared place. MLflow is one example of an experiment-tracking platform; it can record parameters and metrics and organise experiment runs.

A tool does not replace good experiment design. If the dataset changes without being recorded, or the evaluation split is contaminated, a dashboard only makes the unreliable results easier to browse.

Start with a clear manual record. Move to a dedicated platform when the number of runs, collaborators or stored artifacts makes a simple file difficult to manage.

## Common Mistakes

- **Saving only the best score:** Without its configuration, the score cannot be interpreted or repeated.
- **Changing many things at once:** You cannot identify which change caused the result.
- **Comparing different folds:** A score difference may come from the split rather than the model.
- **Ignoring the metric:** A high accuracy score may not reflect the errors that matter.
- **Deleting failed runs:** Failures teach you about data and model constraints; record them.
- **Treating the random seed as a complete guarantee:** Record versions and environment details too.
- **Tuning against the final test set:** This gradually turns the test set into part of development.
- **Recording a score without data identity:** A dataset label or hash helps distinguish one version from another.

## Practical Exercise

Extend the example:

1. Add a fourth candidate with C equal to 100.
2. Record the number of folds and scoring metric as separate columns.
3. Add a note explaining whether the new candidate improves the mean F1 score meaningfully.
4. Change the dataset-generation seed and run the experiment again.
5. Compare the records from the two dataset versions.
6. Explain why the two result groups should not be mixed without recording their dataset identity.

### Answer Guidance

Use the same folds for all four candidates within a single dataset version. Give the changed dataset a new version label and store the seed. Compare mean and standard deviation within each dataset version. A result from another generated dataset is a separate experiment, not an additional fold of the original one.

## Knowledge Check

1. What is an experiment run?
2. Why should a dataset version be stored?
3. What is the purpose of a run ID?
4. Why should candidate models use consistent folds and metrics?
5. What does the standard deviation of fold scores describe?
6. Why does a random seed not guarantee exact results in every environment?
7. When might a CSV log stop being sufficient?

## Summary

Experiment tracking makes model development understandable and repeatable. Give every run an identity and record its data, features, split, model, settings, metric, result, random seed, software versions and code version. Compare candidates under consistent conditions. Preserve failed runs and do not tune against the final test set. A simple CSV log is a useful starting point; a platform such as MLflow becomes useful as a project grows.

## Key Terminology

- **Experiment tracking:** Recording the conditions and results of model runs.
- **Experiment run:** One execution of a defined configuration.
- **Run ID:** A unique label for a run.
- **Hyperparameter:** A model setting selected before or during model training, rather than learned as an ordinary model coefficient.
- **Cross-validation:** Repeated evaluation using different training and validation folds.
- **Metric:** A numerical measure used to describe model behaviour.
- **Artifact:** A saved output such as a model file, plot, report or prediction file.
- **Reproducibility:** The ability to understand and repeat an analysis using recorded data, code, settings and environment details.
- **Dataset version:** A label or fingerprint that identifies a particular dataset state.

## Further Reading

- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- [MLflow: Tracking](https://mlflow.org/docs/latest/ml/tracking/).
- [An Introduction to Statistical Learning](https://www.statlearning.com/).
