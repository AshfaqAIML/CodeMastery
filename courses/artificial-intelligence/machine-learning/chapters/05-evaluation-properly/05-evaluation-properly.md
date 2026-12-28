---
chapter_id: MACHINE-LEARNING-CH05
chapter_number: 5
title: "Evaluation, Properly"
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
order: 5
---

# Chapter 5 — Evaluation, Properly

## Chapter Overview

Learn to evaluate a model across more than one convenient split, understand exactly which classification errors it makes, compare ranking quality across decision thresholds, and detect information leakage before it inflates a score. The chapter moves from cross-validation to the confusion matrix, ROC/AUC and a practical leakage audit.

## Why This Chapter Matters

A model can look excellent in a report and still fail when it meets new examples. One validation split may be unusually easy. A single accuracy score can hide a serious class-specific error. A classifier may rank examples well but use a poor threshold. A feature may quietly reveal information that would not exist when a real prediction is made.

This chapter develops the habits that make evaluation more trustworthy: repeat validation fairly, understand the measurements, interpret ranking rather than only one decision threshold, and protect the boundary between information available before prediction and information created afterward.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Use k-fold and stratified k-fold validation to estimate performance across several splits.
- Report the individual fold scores, mean and standard deviation without treating fold variation as a formal confidence interval.
- Choose group-aware or time-aware splitting when examples are related or ordered.
- Read every cell of a confusion matrix and calculate the principal binary classification metrics.
- Explain the difference between precision, recall, specificity, accuracy, F1 and negative predictive value.
- Interpret the ROC curve and ROC AUC as ranking behaviour across thresholds.
- Explain why AUC is not accuracy, calibration or a threshold-selection rule.
- Detect target, preprocessing, group, time and selection leakage.
- Place transformations and feature selection inside a pipeline.
- Design an honest workflow that reserves the final test set for a final evaluation.

## Prerequisites

Chapters 1–4. Learners should understand features and labels, training/validation/test partitions, classifier probabilities and thresholds, and the basic confusion-matrix outcomes. Each lesson revisits the required terms before using them.

## Chapter Concepts

1. k-fold cross-validation, stratification and fold-to-fold variation
2. confusion-matrix orientation and binary classification metrics
3. ROC curves, thresholds, ranking and area under the curve
4. target, preprocessing, group, time and selection leakage
5. pipelines and honest final evaluation

## Lessons

1. [Cross-Validation, Properly](./lessons/01-cross-validation-properly.md) — **completed manuscript**
2. [The Confusion Matrix](./lessons/02-the-confusion-matrix.md) — **completed manuscript**
3. [ROC and AUC, Gently](./lessons/03-roc-and-auc-gently.md) — **completed manuscript**
4. [Leakage: The Silent Killer](./lessons/04-leakage-the-silent-killer.md) — **completed manuscript**

## Practical Activities

Use a classification dataset from an earlier chapter or a small dataset of your own.

1. Create a development/test split, then run five-fold stratified cross-validation on the development data.
2. Record every fold score, the mean and standard deviation for at least accuracy, F1 and ROC AUC.
3. Draw a confusion matrix and calculate precision, recall, specificity, F1 and the false-positive and false-negative rates by hand.
4. Calculate an ROC curve from probability scores and explain two points that represent different thresholds.
5. Compare ROC AUC with precision and recall at one chosen operating threshold.
6. Create a feature-availability table that records when each feature becomes known.
7. Break a feature-selection workflow by selecting features before cross-validation, then correct it by putting feature selection inside a pipeline.
8. Identify whether your dataset needs group-aware or chronological splitting.
9. Write a short evaluation note that states the prediction moment, positive class, split strategy, metrics, major error risks and known limitations.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What happens to each fold during k-fold cross-validation?
- Why can a fold score's standard deviation be useful, and why is it not a confidence interval?
- Why are stratified, group-aware and time-aware splitters different tools?
- In scikit-learn, what do the rows and columns of a confusion matrix represent?
- Which denominator belongs to precision, recall and specificity?
- What does the false-positive rate measure?
- What does ROC AUC say about the ranking of positive and negative examples?
- Why is an AUC value not the same as accuracy?
- What is the prediction-time test for a feature?
- Why must scaling, imputation and feature selection be fitted inside a training fold?
- How can related records or future observations create leakage?
- Why should a final test set remain untouched until model development is complete?

## Key Takeaways

- Cross-validation estimates performance across multiple training/validation divisions; report both the average and the fold variation.
- A confusion matrix is not just a picture: its cells are the counts from which classification metrics are derived.
- ROC AUC summarises ranking across thresholds, but it does not choose a business threshold or measure probability calibration.
- A feature is legitimate only when it is available at the prediction moment and does not expose the target.
- Pipelines and task-appropriate splitters help keep evaluation information separate from model training.

## Further Reading

- Scikit-learn, [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- Scikit-learn, [Confusion matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).
- Scikit-learn, [ROC curve](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_curve.html).
- Scikit-learn, [ROC AUC score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html).
- Scikit-learn, [Common pitfalls and data leakage](https://scikit-learn.org/stable/common_pitfalls.html).
