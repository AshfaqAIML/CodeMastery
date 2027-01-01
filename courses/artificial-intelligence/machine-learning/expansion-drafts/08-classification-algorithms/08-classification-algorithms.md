---
chapter_id: MACHINE-LEARNING-CLF-CH08
chapter_number: 8
title: "Classification Algorithms"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
order: 8
---

# Chapter 8 — Classification Algorithms

## Chapter Overview

A classification model predicts a category: whether a message is spam, which type of plant appears in a photograph, whether a machine needs inspection, or which support team should receive a request. The previous classification chapter introduced the central task, logistic regression, decision trees, confusion-matrix metrics, threshold trade-offs and a fair first comparison. This chapter moves beyond those foundations and studies additional algorithm families.

You will learn how a neighbour vote can assign a class, how Bayes' rule combines prior knowledge with observed features, and how support vector machines find a boundary with a useful margin. You will also study kernel methods for nonlinear boundaries, strategies for problems with more than two classes, Linear Discriminant Analysis, and linear classifiers trained with stochastic updates.

The aim is not to memorise a list of algorithms. It is to understand what each method assumes, what kind of data it handles well, which settings matter, and what can go wrong. Each lesson connects the idea to a small reproducible scikit-learn example.

## Scope and boundaries

This chapter deliberately extends rather than repeats the existing course material.

- The existing Chapter 4, **Classification, Properly**, remains the home for logistic regression, decision trees, confusion-matrix metrics, precision, recall, thresholds and the first fair classifier comparison.
- The existing Chapter 3 lesson on nearest-neighbour learning teaches kNN **regression**. This chapter develops the separate classification vote and its decision regions.
- The existing Chapter 9 lesson on class imbalance remains the place for class weights, resampling and class-aware evaluation.
- The existing Chapter 10 text-classification lesson remains the applied home for tokenisation, bag-of-words, TF-IDF and the SMS example. Linear SVM appears here as an algorithm; the text lesson applies it to sparse text.
- Ensemble methods are reserved for the later ensemble-learning chapter in the proposed 20-chapter structure.
- Probability calibration and operational threshold choice belong with evaluation and decision analysis, not as a repeated algorithm tutorial here.

No existing chapter or lesson is moved by this staged draft.

## Prerequisites

Learners should have completed the introductory classification chapter and understand:
- Features, labels and a supervised train/validation/test split.
- The difference between regression and classification.
- Logistic-regression scores and the idea of a decision boundary.
- The basic confusion matrix and why accuracy alone may be misleading.
- Basic Python, NumPy arrays, pandas tables and scikit-learn's fit/predict workflow.
- Euclidean distance and feature scaling at an introductory level.

## Learning outcomes

By the end of this chapter, learners should be able to:

1. Explain the difference between a neighbour-based vote and a fitted parametric classifier.
2. Train a k-nearest-neighbour classifier and explain how k, distance weighting and feature scale affect its predictions.
3. Apply Gaussian and multinomial Naive Bayes to data types that match their assumptions.
4. Explain the separating margin, support vectors, the C parameter and the effect of feature scaling in a support vector classifier.
5. Explain the role of a kernel and compare linear and radial-basis-function SVMs without treating a kernel as magic.
6. Describe one-vs-rest and one-vs-one multiclass strategies and inspect class-specific predictions.
7. Explain the assumptions behind Linear Discriminant Analysis and recognise when those assumptions are doubtful.
8. Train Perceptron and SGD-based linear classifiers and explain the trade-offs of incremental learning.
9. Select a small set of candidate classifiers for a problem by considering data size, feature shape, interpretability, speed and assumptions.

## Lesson sequence

1. [k-Nearest Neighbours for Classification](./lessons/01-knn-classification.md) — turn nearby labelled examples into a class vote.
2. [Naive Bayes: Learning with Probabilities](./lessons/02-naive-bayes-classification.md) — combine class priors and feature likelihoods.
3. [Linear Support Vector Machines](./lessons/03-linear-support-vector-machines.md) — learn a boundary that aims for a wide margin.
4. [Kernel Support Vector Machines](./lessons/04-kernel-support-vector-machines.md) — represent nonlinear boundaries through kernel similarities.
5. [Multiclass Classification Strategies](./lessons/05-multiclass-classification.md) — extend binary decision methods to three or more labels.
6. [Linear Discriminant Analysis](./lessons/06-linear-discriminant-analysis.md) — model class distributions and derive a linear boundary.
7. [Perceptron and SGD Classifiers](./lessons/07-perceptron-and-sgd-classifiers.md) — train linear decision rules with iterative updates.

## Practical chapter project

Build a reproducible classifier laboratory using a labelled, multi-class dataset. Begin with a documented target and a stratified development/test split. Standardise only inside a pipeline where the chosen algorithm requires it. Compare kNN, Gaussian Naive Bayes, linear SVM, RBF SVM, LDA and an SGD classifier on identical development folds. Use the same primary metric for the initial comparison, record training and prediction time, and inspect a confusion matrix only after the candidate set has been narrowed. Do not tune against the final test set.

The project is a study of algorithm behaviour, not a leaderboard exercise. A candidate that trains quickly or is easy to explain may be preferable to a marginally higher score, depending on the application's needs.

## Assessment

Suggested assessment: 40 points.

- 14 points: explain algorithm assumptions and mechanisms.
- 10 points: select suitable methods for stated data and constraints.
- 10 points: interpret a controlled experiment and identify a likely failure mode.
- 6 points: produce a reproducible comparison note with limitations.

A strong answer names the assumptions, describes evidence that would test them, and avoids claiming that one classifier is universally best.

## Key concepts

Neighbour voting; distance weighting; class priors; likelihood; conditional independence; Gaussian Naive Bayes; multinomial Naive Bayes; margin; support vector; regularisation parameter C; kernel; RBF gamma; one-vs-rest; one-vs-one; class covariance; discriminant score; stochastic gradient; hinge loss; partial fitting.

## Further reading

- Scikit-learn, [Nearest Neighbors](https://scikit-learn.org/stable/modules/neighbors.html).
- Scikit-learn, [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html).
- Scikit-learn, [Support Vector Machines](https://scikit-learn.org/stable/modules/svm.html).
- Scikit-learn, [Multiclass and multilabel algorithms](https://scikit-learn.org/stable/modules/multiclass.html).
- Scikit-learn, [Linear and Quadratic Discriminant Analysis](https://scikit-learn.org/stable/modules/lda_qda.html).
- Scikit-learn, [Perceptron](https://scikit-learn.org/stable/modules/linear_model.html#perceptron).
- An Introduction to Statistical Learning, [Free books and resources](https://www.statlearning.com/).

## Integration note

This chapter is staged under `expansion-drafts/` because the existing canonical course still has its original 12-chapter numbering. The approved expansion plan targets a coherent 20-chapter course, but the full mapping of existing lesson paths and stable IDs must be completed before any chapter is relocated or registered. The staged chapter identifier is intentionally distinct from existing `MACHINE-LEARNING-CH08` identifiers. This manuscript is not yet integrated into the website and is not published.
