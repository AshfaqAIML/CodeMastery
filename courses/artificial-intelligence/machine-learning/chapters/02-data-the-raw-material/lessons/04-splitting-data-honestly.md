---
lesson_id: MACHINE-LEARNING-CH02-L04
title: "Splitting Data Honestly"
chapter_id: MACHINE-LEARNING-CH02
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 4
tags: "train-test-split,validation,data-leakage,stratification,scikit-learn"
---

# Splitting Data Honestly

## Why this matters

Imagine preparing for an examination. You study with practice questions, use a separate set of questions to decide which topics need more work, and finally sit an examination containing questions you have not used before. If you read the answer key for the final examination while studying, your score no longer tells anyone how well you can solve new questions.

Machine learning needs the same separation. A model must learn from some examples, development decisions must be checked on other examples, and the final performance must be measured on data that was kept aside.

This lesson explains how to divide data so that your reported result is a fair test rather than a score the model has indirectly practised for.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why model development needs separate training, validation and test data.
- Describe the role of each split and when it may be used.
- Create a reproducible random split with scikit-learn.
- Explain stratified, grouped and time-based splitting at a beginner level.
- Recognise data leakage caused by using evaluation data during preparation or model selection.
- Choose a split strategy that matches how new examples will arrive in the real world.

## Prerequisites

Lessons 1–3 of this chapter: What Data Looks Like, Features and Labels, and Cleaning Real Data. You should understand X (features), y (target), missing values and the need to preserve raw data.

## Why one dataset is divided

A model is trained using examples. If you measure its performance on the same examples it studied, the result may be too optimistic. The model may have learned details specific to those examples instead of a pattern that works on new cases.

To check whether it can generalise, keep some examples separate. The common three-way division uses:

- **Training data:** examples the model uses to learn.
- **Validation data:** examples used during development to compare approaches and make choices.
- **Test data:** examples held back for a final, less-biased evaluation after development decisions are finished.

![A dataset is divided into training, validation and test sets, each with a separate role.](./04-train-validation-test-split.svg)

Think of the training set as your practice material, the validation set as a mock examination, and the test set as the final examination. The analogy is not perfect, but it captures the different roles.

## What each split is allowed to do

| Split | What it is for | What it must not become |
|---|---|---|
| Training | Fit the model and learn preprocessing values | A substitute for new, unseen examples |
| Validation | Compare model choices, settings and development decisions | A source of examples for fitting the final model during each comparison |
| Test | Estimate final performance after choices are complete | Another development set used repeatedly to improve the result |

The test set is not a magical guarantee. It is a sample from a particular data source and time period. A small or unrepresentative test set may still give a noisy picture of real performance.

### Common proportions

A common starting arrangement is 70% training, 15% validation and 15% test. Other arrangements are also reasonable. For example, 80/10/10 or 80/20 may be useful depending on the amount of data and the development process.

There is no universal percentage that is best for every project. The important point is to keep enough examples for learning and enough genuinely unseen examples for evaluation. With a very small dataset, a separate validation and test set may leave too little data for training; cross-validation is one alternative that Chapter 5 will introduce.

## Make a reproducible random split

For ordinary independent examples, a random split is often a reasonable starting point. **Random** means that rows are assigned to sets using a random process rather than by choosing only the first or last rows.

A fixed random seed lets you reproduce the same split when you rerun the code. In scikit-learn, the random_state argument controls this behaviour.

Install the required libraries if needed:

~~~bash
python -m pip install pandas scikit-learn
~~~

The following example creates a small classification dataset and divides it into 70% training, 15% validation and 15% test data:

~~~python
import pandas as pd
from sklearn.model_selection import train_test_split

# A simple, reproducible example with 200 order records.
records = pd.DataFrame({
    "distance_km": [1 + (i * 7) % 30 for i in range(200)],
    "dispatch_hour": [i % 24 for i in range(200)],
    "rain_at_dispatch": ["Yes" if i % 3 == 0 else "No" for i in range(200)],
    "late": ["Yes" if i % 4 == 0 else "No" for i in range(200)],
})

feature_columns = [
    "distance_km",
    "dispatch_hour",
    "rain_at_dispatch",
]

X = records[feature_columns]
y = records["late"]

# First reserve 30% for validation plus test.
X_train, X_temp, y_train, y_temp = train_test_split(
    X,
    y,
    test_size=0.30,
    random_state=42,
    stratify=y,
)

# Divide that 30% equally: 15% validation and 15% test.
X_valid, X_test, y_valid, y_test = train_test_split(
    X_temp,
    y_temp,
    test_size=0.50,
    random_state=42,
    stratify=y_temp,
)

print("Training rows:", len(X_train))
print("Validation rows:", len(X_valid))
print("Test rows:", len(X_test))

print("\nTraining target proportions:")
print(y_train.value_counts(normalize=True).round(2))

print("\nValidation target proportions:")
print(y_valid.value_counts(normalize=True).round(2))

print("\nTest target proportions:")
print(y_test.value_counts(normalize=True).round(2))
~~~

The split is reproducible because the same random_state values are supplied. The input table X and target y are split together, so the correct answer stays aligned with each feature row.

The code uses stratification, explained below. The dataset has enough examples of each class for this small demonstration. With very rare classes or tiny datasets, a stratified split may be impossible because there may not be enough examples to place in every set.

## Why stratification can help

Suppose only 5% of orders are late and 95% are on time. A random split may accidentally place very few late orders in one set. The score measured on that set could then be unstable or misleading.

**Stratification** tries to preserve approximately the same class proportions in each split. In scikit-learn, the stratify argument can receive the target labels.

For example, if 5 out of every 100 orders are late, a stratified split aims to keep a similar percentage of late orders in training, validation and test data.

Stratification is not a way to make the dataset balanced. It preserves the existing proportions so that each split reflects them. Later, in the classification and evaluation chapters, you will learn why rare classes need special metric choices.

## When a random split is the wrong choice

Random splitting assumes that examples can reasonably be treated as independent for the purpose of evaluation. Many real datasets do not satisfy that assumption.

### Repeated people, devices or organisations: grouped splits

Imagine a medical dataset with ten scans from each patient. If scans from the same patient appear in both training and test sets, the model may recognise patient-specific patterns rather than learn a general pattern that works for new patients.

A similar problem occurs when:

- The same customer has many transactions.
- The same machine produces repeated sensor readings.
- A student appears in records from several terms.
- Several photographs come from the same original video.

In such cases, split by the group that should be unseen. If the real aim is to handle new patients, keep each patient's records in only one split. If the aim is to predict later records for already-known patients, a different evaluation design may be appropriate. The split must match the real question.

A **group** is a set of related rows that should remain together during splitting. The group may be a patient ID, customer ID, device ID or source document ID. Do not confuse the group column with a feature: it may be used to control the split without being supplied to the model.

### Time-dependent records: chronological splits

Suppose you want to predict next month's electricity demand using historical readings. A random split can put future dates into training while earlier dates are in test. That allows the model to learn from information that would not have existed at the time of the prediction.

For time-dependent data, sort records by time and split chronologically:

| Period | Role |
|---|---|
| January–September | Training |
| October | Validation |
| November–December | Test |

The dates here are only an illustration. The size of each period depends on the amount of data and the forecasting task.

The key rule is that the test period must occur after the training and validation periods. Do not shuffle time records when doing so would break the real order of events.

## Keep preprocessing inside the training boundary

Splitting rows is only half the job. Some preparation steps learn values from data.

Suppose a distance column contains missing values. You decide to replace them with the median distance. The median is calculated from the examples, so it is a learned preprocessing value.

The correct order is:

1. Split the original examples into training, validation and test.
2. Calculate the median using the training set only.
3. Use that training median to fill missing values in all three sets.
4. Train on the training set.
5. Use validation data to compare development choices.
6. Use test data only for final evaluation.

If you calculate the median using every row before splitting, the test set has influenced the preparation. That is a form of **data leakage**.

The same principle applies to standardising numerical columns, selecting features based on statistical patterns, reducing dimensions, and other transformations that learn from the data.

Here is a small illustration of the fit-versus-transform idea:

~~~python
import pandas as pd
from sklearn.impute import SimpleImputer

X_train = pd.DataFrame({"distance_km": [2.0, 5.0, None, 9.0]})
X_valid = pd.DataFrame({"distance_km": [None, 7.0]})
X_test = pd.DataFrame({"distance_km": [4.0, None]})

imputer = SimpleImputer(strategy="median")

# Learn the median from training data, then apply it consistently.
X_train_filled = imputer.fit_transform(X_train)
X_valid_filled = imputer.transform(X_valid)
X_test_filled = imputer.transform(X_test)

print("Training median:", imputer.statistics_[0])
print("Training:", X_train_filled.ravel())
print("Validation:", X_valid_filled.ravel())
print("Test:", X_test_filled.ravel())
~~~

The fit method learns the replacement value. The transform method applies that already-learned value. Do not call fit on the validation or test data.

In larger projects, scikit-learn pipelines can keep the preparation steps and model together so that the correct fitting boundaries are easier to maintain. You will use that idea later in the practical-workflow chapter.

## The test set is not a scoreboard to keep checking

Imagine you evaluate a model on the test set, notice weak performance, change the model, and evaluate on the same test set again. You repeat this many times until the score improves.

Even though the model was not directly fitted on test rows, your choices have now been influenced by the test results. You have gradually used the test set as a validation set.

Use validation data during development. When decisions are complete, evaluate on the test set and report the result, the dataset's limits and the date or period it represents. If the model changes substantially after that, plan a fresh evaluation with new or properly reserved data.

## A worked decision: choose the right split

Consider three projects:

| Project | Data structure | Suitable first approach |
|---|---|---|
| Predict the species of one independently collected flower | One row per flower | Random split; stratify by species if needed |
| Predict disease status for new patients, with several scans per patient | Many rows per patient | Grouped split by patient |
| Forecast next week's electricity use from years of hourly readings | Time-ordered measurements | Chronological split |

The same percentage does not make these evaluations equally fair. The split strategy matters as much as the size of the split.

## Practical exercise

A company wants to predict whether a customer will cancel a subscription next month. It has 10,000 monthly customer records. Many customers appear in several months, and every row includes the month of observation.

Answer these questions:

1. What are the three purposes of training, validation and test data?
2. Would a random row split always be suitable? Explain.
3. If the company wants to predict cancellation for customers it has never seen before, what grouping decision should it consider?
4. If the company wants to predict next month for existing customers, why might time order be important?
5. A median is used to fill missing income values. Which data should be used to calculate it?
6. Why should the test set not be repeatedly used to choose the best model?
7. Suggest a reasonable first split strategy and explain what assumption it makes.

### Answer guidance

1. Training fits the model and learned preprocessing; validation guides development choices; test estimates final performance after choices are complete.
2. Not necessarily. Records from the same customer may be closely related, and random splitting can put that customer's records into several sets.
3. Group by customer so that one customer's records are kept in only one partition. This tests performance on unseen customers.
4. Earlier records should be used to develop the model and later records to simulate future predictions. A random split could let future information influence training.
5. Calculate the median from training rows only, then apply that value to validation and test rows.
6. Repeated decisions based on test scores turn the test set into part of model development and make the final score less independent.
7. A grouped split is suitable if the goal is new customers; a chronological split is suitable if the goal is future months for known customers. The correct answer depends on the business question.

## Common mistakes

- **Training and testing on the same rows.** This does not measure performance on unseen examples.
- **Using the test set to tune the model.** Keep development decisions on training and validation data.
- **Fitting a cleaning step on all records.** Learn medians, averages and transformations from training data only.
- **Randomly splitting related rows.** Patients, customers and devices may need grouped splits.
- **Shuffling a time series without a reason.** Future information can flow into earlier predictions.
- **Assuming 70/15/15 is a law.** Percentages depend on dataset size, task and evaluation needs.
- **Ignoring rare classes.** Check class representation and consider stratification where appropriate.
- **Forgetting reproducibility.** Record the split method, seed and data version.

## Summary

Training data is used to fit the model and learn preprocessing values. Validation data supports development decisions. Test data is held back for a final evaluation. A random split is often a useful starting point for independent examples, while stratified, grouped or chronological splits may be needed for particular data structures.

The split must imitate the way the model will face new information. Keep evaluation data out of fitting and preprocessing, and do not repeatedly use the test set to improve the model. An honest evaluation is more valuable than an impressive score that was obtained by allowing information to leak.

## Key terminology

- **Training set:** The examples used to fit a model and learn preprocessing values.
- **Validation set:** Data used during development to compare approaches and make choices.
- **Test set:** Data held back for a final evaluation after development is complete.
- **Data split:** Dividing a dataset into separate groups for training and evaluation.
- **Random state / seed:** A value used to make a random process reproducible.
- **Stratification:** Splitting data while preserving approximate class proportions.
- **Group split:** Keeping related records together in the same partition.
- **Chronological split:** Dividing time-ordered data so earlier records precede later ones.
- **Data leakage:** Information from outside the permitted training boundary influencing model development or evaluation.
- **Preprocessing:** Preparing data before it is supplied to a model.
- **Imputer:** A tool that fills missing values using a defined strategy.

## Knowledge assessment

1. Why can a score on training data give an overly optimistic picture?
2. Explain the separate roles of training, validation and test data.
3. What does a fixed random_state help you achieve?
4. What is stratification, and when might it help?
5. Why should scans from the same patient often remain in one partition?
6. Why is a chronological split often needed for forecasting?
7. What is wrong with calculating a median on the full dataset before splitting?
8. When should the test set be used, and what should happen if you keep changing the model after seeing its score?

## Further reading

- scikit-learn, [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)
- scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
- scikit-learn, [Imputation of missing values](https://scikit-learn.org/stable/modules/impute.html)
- scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html)
