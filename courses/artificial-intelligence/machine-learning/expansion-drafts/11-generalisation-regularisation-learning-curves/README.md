# Chapter 11 — Generalisation, Regularisation and Learning Curves

> **Status:** Review draft · **Chapter ID:** `MACHINE-LEARNING-EXP11` · **Course:** Machine Learning  
> **Target position:** Chapter 11 in the proposed 20-chapter curriculum  
> **Canonical integration:** Not performed. This chapter remains in `expansion-drafts/` until the complete lesson-migration map is approved.

## Purpose

This chapter moves learners from simply recognising underfitting and overfitting to diagnosing why a model may fail on new data and choosing a proportionate response. It explains the bias–variance–noise picture, teaches learning curves and validation curves as different diagnostic instruments, connects regularisation to model capacity across model families, and introduces model stability under changes to the training sample.

The chapter does **not** replace the earlier lessons on train/validation/test splitting, cross-validation, regression algorithms, ensembles, hyperparameter search, calibration, confidence intervals or distribution shift. It links back to those lessons and concentrates on interpretation.

## Learner profile and prerequisites

- Beginner-to-intermediate learner who has trained at least one supervised model.
- Understands features, targets, training and validation partitions, regression/classification, a loss or metric, and the basic meaning of underfitting and overfitting.
- Has encountered scikit-learn estimators, pipelines and cross-validation.
- No advanced calculus or statistical learning theory is required.

## Measurable chapter outcomes

A learner completing this chapter should be able to:

1. Explain why training performance is not the same as expected performance on future examples.
2. Interpret the generalisation gap without treating one validation score as an exact measure of future performance.
3. Explain bias, variance and irreducible noise as different contributors to prediction error.
4. Build and interpret learning curves that vary training-set size.
5. Build and interpret validation curves that vary one model-complexity setting.
6. Explain how regularisation and structural constraints express a preference for simpler fitted solutions.
7. Distinguish instability in learned patterns from uncertainty in an aggregate evaluation metric.
8. Write a diagnostic plan that connects observed evidence to an appropriate next experiment.

## Lesson sequence

| Lesson | Title | Main question | Practical output |
|---:|---|---|---|
| 1 | Generalisation: Beyond the Training Score | What does it mean to perform well on unseen examples? | A documented train/validation gap comparison |
| 2 | Bias, Variance and Irreducible Noise | Why do different models make different kinds of errors? | A repeated-sample bias–variance simulation |
| 3 | Learning Curves: Does More Data Help? | How do training and validation scores change as sample size grows? | A cross-validated learning-curve plot |
| 4 | Validation Curves: Is the Model Too Simple or Too Flexible? | How does one capacity setting change fit and generalisation? | A validation curve with a selected complexity region |
| 5 | Regularisation: Penalising Unnecessary Complexity | How can a learner express a preference for simpler solutions? | A model-family regularisation map and penalty interpretation |
| 6 | Model Stability: Would a Different Sample Teach the Same Thing? | Do predictions and learned patterns change when the sample changes? | A repeated-subsample stability analysis |
| 7 | A Generalisation Diagnostic Playbook | What should be tested next when evidence suggests a problem? | A reproducible diagnostic report |

## Boundaries and links to existing material

- Chapter 3, Lesson 4 already introduces underfitting, overfitting and the training/validation contrast. This chapter formalises the reasoning and adds diagnostic tools; it does not repeat the introductory polynomial demonstration.
- Chapter 7, Lesson 2 already teaches Ridge, Lasso and Elastic Net. This chapter treats regularisation as a general modelling principle and connects penalties, structural constraints and early stopping without re-teaching those estimators.
- Chapter 7, Lessons 3–5 already teach regression trees, random forests and gradient boosting. Tree depth, leaf size and boosting controls appear here only as examples of capacity control.
- Chapter 9, Lesson 7 already teaches hyperparameter search and selection optimism. The validation-curve lesson is a visual diagnostic for one controlled parameter, not another search tutorial.
- Chapter 10 already teaches performance-estimation protocols, bootstrap intervals and distribution shift. This chapter does not present its stability analysis as a confidence interval for the final score or a drift detector.
- Chapter 6 already demonstrates validation monitoring and early stopping for a small neural network. Early stopping is mentioned as a regularisation mechanism, with implementation details linked back rather than reproduced.

## Required teaching and asset standard

Each lesson contains accessible explanations, measurable objectives, prerequisites, at least one worked example, a runnable or clearly bounded practical demonstration, exercises, answer guidance, common mistakes, a summary, key terminology, a knowledge check and further reading. Each lesson has two original SVG assets with embedded `<title>`, `<desc>`, `aria-labelledby` and a consistent `viewBox`.

All examples use synthetic data unless stated otherwise. Synthetic scores illustrate behaviour; they are not claims about real-world performance.

## Completion state

- [x] Chapter purpose, prerequisites and outcomes written.
- [x] Seven lesson manuscripts and fourteen topic-specific SVG assets drafted.
- [x] Chapter and lesson indexes created.
- [ ] Repository-pinned environment verified against the full project environment.
- [ ] Full SVG XML and browser visual review.
- [ ] Canonical chapter outline, IDs, routes and content registration updated after curriculum migration approval.
- [ ] Website build, route verification and publication.

**Status rule:** manuscript review does not mean platform integration or publication.
