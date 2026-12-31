---
chapter_id: MACHINE-LEARNING-EXP07
title: "Regression Algorithms"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 290
order: 7
tags: "regression,polynomial-regression,ridge,lasso,decision-tree,random-forest,gradient-boosting"
---

# Chapter 7 — Regression Algorithms

## Chapter purpose

The first regression chapter introduced numerical prediction through nearest neighbours and a straight-line model. It also explained residuals, squared error and the way model complexity can lead to underfitting or overfitting. This chapter builds on those foundations by studying a wider set of regression algorithms and learning when each model family is useful.

Learners will extend a linear model with polynomial features, control complexity with Ridge and Lasso regularisation, and compare single decision trees with ensemble regressors. The final lessons examine residual diagnostics and build a fair comparison workflow. The emphasis is not on memorising a leaderboard. It is on understanding the kinds of relationships each model can represent, the trade-offs they introduce and the evidence needed to choose one.

## Scope boundary: what is already taught

The canonical Chapter 3 lessons already teach nearest-neighbour regression, the basics of simple and multiple linear regression, slope and intercept, least-squares fitting, residuals, SSE/MSE/RMSE/MAE, and an introductory polynomial-complexity experiment. This chapter does not repeat those first-principles explanations.

Instead, it deepens the polynomial example into feature-basis design and practical model selection, introduces regularised linear models, adds tree-based regression algorithms, and extends residual analysis into diagnostic reasoning. The canonical Chapter 9 material on baselines and metric choice remains the reference for baseline construction and metric selection. Data splitting, preprocessing pipelines and leakage-safe validation remain in their existing lessons.

## Learner profile and prerequisites

Learners should understand numerical targets, feature tables, train/validation/test separation, linear-regression predictions, residuals and basic model generalisation. They should be comfortable with NumPy, pandas and scikit-learn estimator syntax.

**Prerequisites:** Chapter 3 — Your First Learning Algorithms; Chapter 2 — Data: The Raw Material; and the Chapter 5 evaluation material when integrated.

## Learning outcomes

By the end of this chapter, learners will be able to:

- Extend a linear model with polynomial and interaction features while explaining how feature expansion changes model flexibility.
- Explain the purpose and trade-offs of Ridge, Lasso and Elastic Net regression.
- Fit and interpret a decision-tree regressor, including its piecewise predictions and complexity controls.
- Explain how random forests combine trees and why averaging can reduce prediction variance.
- Explain how gradient boosting builds an additive sequence of models to correct earlier errors.
- Inspect residual plots for patterns that suggest nonlinearity, unequal spread, group effects or unusual observations.
- Compare regression algorithms using a common split, training-only preprocessing and metrics that match the target's units and error costs.
- Select a model based on validation evidence, interpretability, computational needs and deployment constraints rather than one score alone.

## Chapter map

| Lesson | Title | Main competency |
|---|---|---|
| 1 | Polynomial Regression in Practice | Expand features to model curved relationships without losing the training boundary |
| 2 | Regularised Linear Regression | Use Ridge, Lasso and Elastic Net to control coefficient size and complexity |
| 3 | Decision Tree Regression | Learn threshold-based, piecewise numerical predictions and control tree complexity |
| 4 | Random Forest Regression | Combine many decorrelated trees to improve stability |
| 5 | Gradient Boosting Regression | Build a sequence of small trees that correct previous prediction errors |
| 6 | Regression Diagnostics and Residual Analysis | Use residual patterns to investigate model assumptions and failure modes |
| 7 | Compare Regression Models Fairly | Build a reproducible comparison and justify the selected model |

## Detailed lesson specifications

### Lesson 1 — Polynomial Regression in Practice

**Purpose:** Deepen the earlier polynomial-curve preview. Learners understand polynomial feature expansion, interactions, degree choice, feature growth, extrapolation and the need to combine flexible features with validation and regularisation when appropriate.

**Topics:** basis expansion; polynomial powers; pairwise interactions; feature-count growth; data leakage during feature selection; pipeline placement; scaling expanded features; degree selection using validation; extrapolation risk; interpreting transformed coefficients cautiously.

**Practical work:** Compare degree-one, degree-two and degree-three polynomial models on a known curved synthetic relationship. Plot fitted predictions and compare training and validation errors.

**Assessment evidence:** A short model note explaining why the chosen degree is appropriate and where extrapolation is unsafe.

### Lesson 2 — Regularised Linear Regression

**Purpose:** Explain why a linear model may benefit from penalising large coefficients and how Ridge, Lasso and Elastic Net differ.

**Topics:** ordinary least squares recap; coefficient instability; multicollinearity intuition; L2 penalty; L1 penalty; Elastic Net combination; standardisation; alpha as a hyperparameter; coefficient shrinkage; Lasso selection instability; cross-validation for alpha selection.

**Practical work:** Fit Ridge, Lasso and Elastic Net on a dataset with correlated inputs. Compare coefficients and validation error while keeping scaling inside the pipeline.

**Assessment evidence:** A recommendation of a regularisation method supported by coefficient behaviour, validation results and the project's interpretation needs.

### Lesson 3 — Decision Tree Regression

**Purpose:** Introduce tree-based numerical prediction. Learners see how a tree divides feature space into regions and predicts a typical target value within each terminal leaf.

**Topics:** threshold splits; feature and threshold search; leaf predictions; mean squared error reduction; tree depth; minimum samples per leaf; piecewise-constant predictions; instability; extrapolation limits; interpretability.

**Practical work:** Fit shallow and deep decision-tree regressors to a curved dataset and compare the resulting step-like predictions and generalisation gaps.

**Assessment evidence:** A diagram and explanation of a tree's prediction path, plus a justified complexity setting.

### Lesson 4 — Random Forest Regression

**Purpose:** Show how an ensemble of trees can reduce the instability of one tree by combining predictions from trees trained on different bootstrap samples and feature subsets.

**Topics:** ensemble learning; bootstrap samples; random feature selection; averaging regression predictions; tree diversity; variance reduction; number of trees; depth and leaf size; out-of-bag evaluation concept; feature importance limitations; compute and memory costs.

**Practical work:** Compare one decision tree with a random forest over repeated samples and inspect prediction stability and validation performance.

**Assessment evidence:** A comparison explaining how bagging and feature randomness change the model's behaviour.

### Lesson 5 — Gradient Boosting Regression

**Purpose:** Explain boosting as a sequential process in which each new small tree attempts to improve the ensemble's current predictions.

**Topics:** additive models; residual/error correction intuition; learning rate; number of boosting stages; tree depth or leaf count; regularisation; early stopping; histogram-based gradient boosting; training/validation curves; sensitivity to noisy targets and parameter choices.

**Practical work:** Fit a histogram gradient boosting regressor and compare learning-rate and iteration settings using validation data.

**Assessment evidence:** A tuning note that describes the trade-off between learning rate, number of stages, model complexity and validation behaviour.

### Lesson 6 — Regression Diagnostics and Residual Analysis

**Purpose:** Move beyond one aggregate score and teach learners to inspect how prediction errors behave across the feature range and important groups.

**Topics:** residual definition recap; residual-versus-predicted plots; residual-versus-feature plots; systematic curvature; non-constant error spread; grouped error patterns; influential observations; temporal residual structure; error distributions; limits of diagnostic plots; model assumptions versus predictive performance.

**Practical work:** Inspect residual plots for a deliberately misspecified regression dataset and identify which patterns suggest that the model is missing structure.

**Assessment evidence:** A diagnostic report with observed pattern, plausible explanation, next investigation and caution against unsupported causal conclusions.

### Lesson 7 — Compare Regression Models Fairly

**Purpose:** Assemble the chapter's algorithms into an honest comparison workflow. Learners compare models under a shared split and feature contract, select using validation evidence and reserve final test data.

**Topics:** baseline reference; consistent feature sets; training-only preprocessing; cross-validation; metric selection; MAE/RMSE/R² interpretation; timing and model size; stability; error slices; model selection record; final test discipline.

**Practical work:** Compare a median baseline, polynomial Ridge, decision tree, random forest and histogram gradient boosting regressor on a synthetic regression dataset. Use one held-out test set only once after model selection.

**Assessment evidence:** A comparison table, a residual diagnostic summary and a written model-selection decision.

## Chapter project — Estimate a numerical outcome

### Scenario

A delivery service wants to estimate delivery duration using information known when a parcel is dispatched. The dataset includes route distance, planned stops, dispatch hour, region and verified historical route summaries. Actual arrival time is the target source, not a permissible feature.

Learners build and compare several regression approaches. The goal is not to find the model with the largest apparent score at any cost. The selected model must use valid inputs and produce errors that the operations team can interpret.

### Required outputs

1. A prediction contract specifying one delivery per prediction and the dispatch-time feature cutoff.
2. A feature table that excludes actual arrival and any post-dispatch outcome information.
3. A simple median baseline.
4. At least three regression model families from this chapter.
5. A validation comparison using MAE and RMSE, with R² as a supporting measure when appropriate.
6. At least two residual plots and a short interpretation.
7. A model-selection note covering performance, stability, complexity, prediction speed and interpretability.
8. A final test result obtained only after the model and selection criteria are fixed.

### Suggested rubric

| Criterion | Weight |
|---|---:|
| Prediction-time correctness and feature validity | 20% |
| Correct implementation of model families | 20% |
| Fair validation and baseline comparison | 20% |
| Residual analysis and error interpretation | 15% |
| Model choice and trade-off reasoning | 15% |
| Reproducibility and documentation | 10% |

## Assessment blueprint

- 12 concept questions covering polynomial features, regularisation, trees, forests, boosting and diagnostics.
- 3 algorithm-selection scenarios requiring learners to justify a model family.
- 1 coefficient/regularisation interpretation task.
- 1 residual-diagnostic interpretation task.
- 1 integrated regression comparison project.

## Key terminology

| Term | Meaning |
|---|---|
| Polynomial feature | A feature created by raising an existing input to a power |
| Interaction feature | A feature representing a combined effect of two or more inputs |
| Regularisation | A penalty or constraint that discourages certain model complexity |
| Ridge regression | Linear regression with an L2 coefficient penalty |
| Lasso regression | Linear regression with an L1 coefficient penalty |
| Elastic Net | Linear regression combining L1 and L2 penalties |
| Decision tree regressor | A tree model that predicts a numerical value in each terminal region |
| Random forest regressor | An ensemble that averages predictions from multiple randomized trees |
| Gradient boosting regressor | An additive ensemble that builds successive learners to reduce an objective |
| Residual | Actual target minus predicted target |
| Heteroscedasticity | A pattern in which error spread changes with fitted values or another variable |
| Extrapolation | Prediction outside the range or support represented in training data |
| Validation | Development-stage evaluation used to compare models or settings |

## References and further learning

- scikit-learn — Linear models: https://scikit-learn.org/stable/modules/linear_model.html
- scikit-learn — Polynomial and spline interpolation: https://scikit-learn.org/stable/modules/preprocessing.html#polynomial-features
- scikit-learn — Decision trees: https://scikit-learn.org/stable/modules/tree.html
- scikit-learn — Ensemble methods: https://scikit-learn.org/stable/modules/ensemble.html
- scikit-learn — Regression metrics: https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics

## Existing course material and boundaries

- **Chapter 3 — Your First Learning Algorithms:** first-principles kNN regression, linear regression, least squares, residuals, squared-error metrics, underfitting, overfitting and a polynomial-complexity preview.
- **Chapter 5 — Evaluation, Properly:** cross-validation and leakage-safe evaluation.
- **Chapter 8, Lesson 2 — Preprocessing Pipelines:** fitted preprocessing inside a pipeline.
- **Chapter 9, Lesson 1 — Baselines First:** baseline construction.
- **Chapter 9, Lesson 4 — Choosing the Metric That Matters:** regression metrics and metric selection.

Chapter 7 extends rather than replaces those materials. It does not move, overwrite or renumber existing canonical lessons.

## Status and integration note

This is a review-stage expansion draft under `expansion-drafts/`. Its lesson IDs are provisional until the full 20-chapter migration map is approved. It does not edit the canonical chapter outline, lesson registry, generated deployment seeds or website routes and does not claim publication.
