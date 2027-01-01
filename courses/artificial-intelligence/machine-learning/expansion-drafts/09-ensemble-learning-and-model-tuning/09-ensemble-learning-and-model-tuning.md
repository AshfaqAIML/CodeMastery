---
chapter_id: MACHINE-LEARNING-ENS-CH09
chapter_number: 9
title: "Ensemble Learning and Model Tuning"
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
order: 9
---

# Chapter 9 — Ensemble Learning and Model Tuning

## Chapter overview

A single model can be useful, but its predictions may be unstable, too simple, or too closely fitted to the examples it has seen. **Ensemble learning** combines several learners so that their collective prediction can be more reliable than an individual member. **Model tuning** then selects settings that help the chosen approach work well on new examples.

This chapter concentrates on classification ensembles. You will first understand why models are combined, then study bagging and random forests, extremely randomised trees, AdaBoost, gradient boosting, voting and stacking. The final lesson brings these ideas together with systematic hyperparameter search and nested cross-validation.

The course already introduces decision trees, basic classification algorithms, comparison principles and evaluation metrics. Chapter 7 also develops regression trees, random-forest regression and gradient-boosting regression. This chapter builds on those foundations rather than repeating them. Examples here use classification estimators and focus on what changes when the target is a category.

## Scope boundaries

- Existing Chapter 4 remains the introductory home for logistic regression, decision trees, confusion matrices, precision/recall, thresholds and a first fair classifier comparison.
- Existing Chapter 5 and the planned Chapter 10 cover evaluation design and metrics in depth. This chapter uses metrics as search objectives but does not re-teach their derivation.
- Existing Chapter 9 material on class imbalance remains responsible for class weighting and resampling strategies. Do not treat an ensemble as an automatic solution to imbalance.
- Chapter 7's staged regression lessons explain the shared random-forest and gradient-boosting foundations. Here the code and worked examples use classifiers.
- Deep neural ensembles and production-scale distributed tuning are outside this chapter.

## Prerequisites

Learners should understand labelled data, training and validation splits, decision trees, a simple baseline, classification metrics, Python functions and scikit-learn's `fit`, `predict` and Pipeline patterns.

## Learning outcomes

By the end of this chapter, learners should be able to:

1. Explain why a group of diverse learners may improve stability or predictive strength.
2. Distinguish bagging, random forests, boosting, voting and stacking.
3. Train and tune RandomForestClassifier and ExtraTreesClassifier.
4. Explain how AdaBoost and gradient boosting build an ensemble in stages.
5. Combine different classifiers through hard voting, soft voting and stacking.
6. Build a search procedure with GridSearchCV or RandomizedSearchCV and keep preprocessing inside the searched estimator.
7. Explain why repeatedly selecting settings on the same validation data can produce optimistic results, and describe the role of nested cross-validation.
8. Report model quality alongside computational cost, stability and limitations.

## Lesson sequence

1. [Ensemble Learning: Why Combine Models?](./lessons/01-ensemble-learning-foundations.md)
2. [Bagging and Random Forest Classifiers](./lessons/02-bagging-random-forest-classifiers.md)
3. [Extra Trees: More Randomness in the Forest](./lessons/03-extra-trees-classification.md)
4. [AdaBoost: Learning from Earlier Mistakes](./lessons/04-adaboost-classification.md)
5. [Gradient Boosting for Classification](./lessons/05-gradient-boosting-classification.md)
6. [Voting and Stacking Classifiers](./lessons/06-voting-and-stacking.md)
7. [Hyperparameter Search and Reliable Tuning](./lessons/07-hyperparameter-search.md)

## Chapter practical project

Build a reproducible classification experiment on one labelled, multi-class dataset. Compare a single decision tree, random forest, Extra Trees and at least one boosting method. Add a voting or stacking classifier only after recording the individual candidates. Search a small, justified set of hyperparameters with cross-validation on development data. Record the primary metric, variation across folds, fit time, prediction time and model complexity. Keep a final test set untouched until the model and settings are selected.

A suitable starting dataset is the Iris dataset for a short demonstration. For a more substantial portfolio exercise, choose a documented tabular dataset with enough examples in each class and a clear prediction question. The dataset must be split in a way that reflects how future examples will arrive.

## Assessment

Suggested assessment: 40 points.

- 10 points: explain the mechanisms and differences among ensemble families.
- 10 points: interpret a controlled classifier comparison.
- 10 points: design a leakage-safe hyperparameter search.
- 10 points: write a model-selection record that accounts for quality, stability, cost and limitations.

A strong submission explains why the experiment was designed as it was. The highest score is not automatically the best operational choice.

## Key concepts

Ensemble; diversity; bagging; bootstrap sample; out-of-bag prediction; random forest; Extra Trees; boosting; weak learner; AdaBoost; gradient boosting; learning rate; voting; stacking; out-of-fold prediction; hyperparameter; search space; GridSearchCV; RandomizedSearchCV; nested cross-validation; selection optimism.

## Further reading

- Scikit-learn, [Ensemble methods](https://scikit-learn.org/stable/modules/ensemble.html).
- Scikit-learn, [Random forests](https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees).
- Scikit-learn, [AdaBoost](https://scikit-learn.org/stable/modules/ensemble.html#adaboost).
- Scikit-learn, [Gradient boosting](https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting).
- Scikit-learn, [Voting classifier](https://scikit-learn.org/stable/modules/ensemble.html#voting-classifier).
- Scikit-learn, [Stacking](https://scikit-learn.org/stable/modules/ensemble.html#stacking).
- Scikit-learn, [Tuning the hyperparameters of an estimator](https://scikit-learn.org/stable/modules/grid_search.html).
- An Introduction to Statistical Learning, [Free books and resources](https://www.statlearning.com/).

## Integration note

This chapter is staged under `expansion-drafts/` while the complete course is being reorganised into the approved 20-chapter structure. Existing chapter directories, lesson IDs and website routes are not moved or overwritten here. The staged identifier `MACHINE-LEARNING-ENS-CH09` is intentionally distinct from current canonical chapter identifiers. This manuscript is not yet registered in the website and is not published.
