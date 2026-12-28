---
chapter_id: MACHINE-LEARNING-CH02
chapter_number: 2
title: "Data: The Raw Material"
course_id: MACHINE-LEARNING
status: completed
difficulty: "beginner"
order: 2
---

# Chapter 2 — Data: The Raw Material

## Chapter Overview

Learn to inspect data as a structured collection of records, choose legitimate prediction inputs, repair quality problems responsibly, and preserve a genuinely unseen evaluation set. This chapter turns the machine-learning idea from Chapter 1 into a trustworthy dataset that is ready for the first algorithms in Chapter 3.

## Why This Chapter Matters

A model is only as useful as the examples and measurements it receives. A large table can contain duplicated records, missing values, misleading identifiers, future information or records that do not represent the real task. The model cannot reliably correct those mistakes on its own. This chapter teaches you to understand and prepare the data before choosing an algorithm.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain a dataset's rows, columns, data types and level of detail (grain).
- Separate feature inputs (X) from the target label (y) using a clear prediction question.
- Identify identifiers, future information and other columns that should not automatically become model inputs.
- Inspect and handle missing values, duplicates, inconsistent categories, invalid values and unusual measurements.
- Keep an original copy and record cleaning decisions in an audit trail.
- Choose a random, stratified, grouped or chronological split that reflects how predictions will be used.
- Keep validation and test information outside model fitting, preprocessing and development decisions.

## Prerequisites

Chapter 1 — A Tour of Machine Learning. No prior Python or statistics knowledge is assumed. The lessons introduce the libraries they use and provide complete examples.

## Chapter Concepts

1. datasets, rows, columns, grain and common data types
2. features, labels, identifiers and prediction-time boundaries
3. missing values, duplicates, inconsistent formats and invalid measurements
4. training, validation and test partitions
5. stratified, grouped and chronological splitting
6. data leakage and honest evaluation boundaries

## Lessons

1. [What Data Looks Like](./lessons/01-what-data-looks-like.md) — **completed manuscript**
2. [Features and Labels](./lessons/02-features-and-labels.md) — **completed manuscript**
3. [Cleaning Real Data](./lessons/03-cleaning-real-data.md) — **completed manuscript**
4. [Splitting Data Honestly](./lessons/04-splitting-data-honestly.md) — **completed manuscript**

## Practical Activities

Learners take a small, messy shop or library spreadsheet through a documented preparation exercise:

1. State exactly what one row represents and write a short data dictionary.
2. Choose a prediction question and identify its features, target and prediction moment.
3. Inspect missing values, repeated keys, inconsistent categories and values that violate known rules.
4. Preserve the raw data, make a cleaned copy and record every correction, flag or removal with a reason.
5. Divide the examples using a split strategy appropriate to the task; explain why the final test data remains unseen.
6. Present the prepared table, feature/label definition, split method and cleaning log to another learner for review.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What does one row represent, and how can you tell whether a repeated ID is a duplicate?
- What is the difference between a feature, a label and an identifier?
- Why must a feature be available at the moment the prediction is made?
- Why should an absent value not be replaced with zero automatically?
- How do you distinguish a verified invalid value from a rare but legitimate outlier?
- Why should the original data and a cleaning log be preserved?
- When should you choose a random, stratified, grouped or chronological split?
- Why must a median or other learned preprocessing value be fitted on training data only?
- What is the role of validation data, and why should the test set not guide repeated model changes?

## Key Takeaways

- Understand what each row represents before counting or modelling records.
- A column's presence in a spreadsheet does not make it a valid feature.
- Define the target and prediction time before selecting inputs.
- Missing values, duplicates and unusual observations require evidence-based decisions.
- Preserve raw data and document changes so the work can be audited.
- Split before learning preprocessing values; keep test data outside development decisions.
- Choose a split that imitates the way the model will meet new examples in practice.

## Further Reading

- pandas, [Intro to data structures](https://pandas.pydata.org/docs/user_guide/dsintro.html)
- pandas, [Working with missing data](https://pandas.pydata.org/docs/user_guide/missing_data.html)
- scikit-learn, [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html)
- scikit-learn, [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
- scikit-learn, [Imputation of missing values](https://scikit-learn.org/stable/modules/impute.html)
