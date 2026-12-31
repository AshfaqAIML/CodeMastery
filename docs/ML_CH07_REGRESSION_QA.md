# ML Chapter 7 — Regression Algorithms QA

**Branch:** `content/ml-ch07-regression-algorithms`  
**Course:** `courses/artificial-intelligence/machine-learning/`  
**Status:** Review-stage draft; pre-integration audit  
**Scope:** Seven lesson manuscripts, fourteen SVG diagrams, chapter overview and indexes.

## Deliverables

| Asset | Count | Status |
|---|---:|---|
| Chapter overview | 1 | Created |
| Chapter README | 1 | Created |
| Lesson manuscripts | 7 | Created |
| Lesson index | 1 | Created |
| Topic-specific SVGs | 14 | Created |
| QA report | 1 | Created |
| **Total files** | **25** | **Staged for review** |

## Lesson inventory

1. Polynomial Regression in Practice
2. Regularised Linear Regression
3. Decision Tree Regression
4. Random Forest Regression
5. Gradient Boosting Regression
6. Regression Diagnostics and Residual Analysis
7. Compare Regression Models Fairly

## Visual inventory

Each lesson has exactly two topic-specific SVG diagrams. They are stored beside the lesson manuscript and embedded with descriptive Markdown alt text.

| Lesson | Diagrams |
|---|---|
| 1 | `01-polynomial-feature-expansion.svg`; `01-polynomial-interactions.svg` |
| 2 | `02-ridge-coefficient-shrinkage.svg`; `02-l1-l2-elastic-net.svg` |
| 3 | `03-regression-tree-path.svg`; `03-piecewise-regression-regions.svg` |
| 4 | `04-random-forest-ensemble.svg`; `04-bootstrap-and-feature-randomness.svg` |
| 5 | `05-gradient-boosting-stages.svg`; `05-random-forest-vs-boosting.svg` |
| 6 | `06-residuals-versus-fitted.svg`; `06-residual-patterns.svg` |
| 7 | `07-model-comparison-workflow.svg`; `07-validation-versus-test.svg` |

All SVGs were checked for a single SVG root and closing tag, one `title`, one `desc`, `aria-labelledby` and the expected viewBox. Full XML parser validation and browser rendering review remain pending.

## Scope and overlap review

The canonical Chapter 3 already teaches the first-principles foundations:
- Nearest-neighbour regression and distance-based numerical prediction.
- Simple and multiple linear regression, least-squares fitting, slope and intercept.
- Residuals, SSE, MSE, RMSE and MAE.
- Underfitting, overfitting and an introductory polynomial-degree experiment.

This chapter does not repeat those lessons. It extends the polynomial example into feature expansion and interactions, then covers regularised linear models, regression trees, random forests, gradient boosting, residual diagnostics and fair model comparison.

Other retained reference lessons:
- **Chapter 5 — Evaluation, Properly:** cross-validation and leakage-safe evaluation.
- **Chapter 8, Lesson 2 — Preprocessing Pipelines:** learned transformations inside a pipeline.
- **Chapter 9, Lesson 1 — Baselines First:** regression baseline construction.
- **Chapter 9, Lesson 4 — Choosing the Metric That Matters:** MAE, RMSE, R² and metric selection.

No canonical lesson is moved, overwritten or renumbered.

## Validation performed

### Repository and manuscript checks

- Verified PRs #76, #77 and #78 remain open and unmerged before starting this chapter.
- Verified the current `main` branch remained at `a093eee10c999e1b714d0421c7c0e253b855b461`.
- Created the Chapter 7 branch from that current `main` commit.
- Created seven lesson manuscripts with distinct provisional IDs under `MACHINE-LEARNING-EXP07`.
- Created fourteen SVG diagrams and two indexes.
- Added exactly two distinct relative SVG references per lesson.
- Kept all new content under `expansion-drafts/07-regression-algorithms/`; no canonical lesson, course outline, registry or generated deployment seed was overwritten.
- Kept the separate Machine Learning Foundations course untouched.

### Python execution checks

Environment observed during the checks:
- scikit-learn 1.8.0
- NumPy 2.3.5
- Matplotlib 3.10.8

Representative examples from all seven lessons were executed:

| Lesson | Executed check | Observed result |
|---|---|---|
| 1 — Polynomial | Compare degrees 1, 2, 3 and 5 on the generated quadratic data | Validation MAE: 2.543, 1.359, 1.375 and 1.358 respectively |
| 2 — Regularisation | Five-fold MAE comparison for Ridge, Lasso and Elastic Net with scaling inside pipelines | Mean CV MAE: 2.451, 2.446 and 2.449 respectively |
| 3 — Decision tree | Compare depths 2, 4, 6, 10 and unrestricted | Validation MAE: 3.061, 2.740, 2.567, 2.543 and 2.569 |
| 4 — Random forest | Fit a 200-tree random forest with feature subsampling and minimum leaf size | Validation MAE: 2.029 |
| 5 — Gradient boosting | Fit histogram gradient boosting with early stopping | Validation MAE: 1.959; 116 iterations used |
| 6 — Diagnostics | Fit a linear model to a curved synthetic relationship and inspect validation residuals | Mean residual: -0.328; validation MAE: 3.394; 75 validation residuals |
| 7 — Model comparison | Compare median baseline, Polynomial Ridge, tree, forest and histogram gradient boosting on common train/validation partitions | See detailed table below |

#### Chapter comparison experiment

For the fixed 1,800-row Friedman synthetic dataset with eight input features, noise 1.5 and random seed 42:

| Candidate | Validation MAE | Validation RMSE | Validation R² |
|---|---:|---:|---:|
| Median baseline | 4.218 | 5.131 | -0.002 |
| Polynomial Ridge | 1.597 | 2.051 | 0.840 |
| Decision tree | 2.462 | 3.044 | 0.648 |
| Random forest | 1.783 | 2.259 | 0.806 |
| Histogram gradient boosting | 1.418 | 1.809 | 0.876 |

Histogram gradient boosting had the lowest validation MAE in this run. It was then refitted on all development examples and evaluated once on the reserved final test set:

- Final test MAE: 1.463
- Final test RMSE: 1.874
- Final test R²: 0.865

These figures are reproducibility results for the stated synthetic dataset, versions and seed. They are not expected performance levels for a real dataset and do not imply that gradient boosting is always the best regression algorithm.

## Known limitations and remaining checks

- The chapter remains staged; provisional lesson IDs are not registered on the website.
- The canonical 12-chapter outline has not been renumbered. The full 20-chapter migration map must account for existing lesson IDs and dependencies before paths are moved.
- No generated `content/` deployment seed files were edited.
- No production route, deployment or website publication is claimed.
- SVGs have authored titles and descriptions and were structurally checked; full XML parsing, browser/document visual inspection and final platform accessibility review remain pending.
- Full repository type checks, unit tests, production build and live-route verification are outside this manuscript-only PR.

## Acceptance assessment

| Criterion | Result |
|---|---|
| Seven coherent lesson manuscripts | Pass |
| Distinct provisional lesson IDs | Pass |
| Fourteen topic-specific SVGs | Pass |
| Exactly two valid relative SVG references per lesson | Pass |
| Representative code examples from all seven lessons executed | Pass |
| Same-split regression comparison and final test separation demonstrated | Pass |
| Scope distinguished from existing regression foundations and metrics lessons | Pass |
| Canonical course migration and website registration | Pending |
| Full SVG XML/browser and platform QA | Pending |
| Full repository tests/build and live-route verification | Pending |

## Conclusion

The Chapter 7 manuscript and visual package are prepared for review. It is not integrated or published. Canonical migration should wait for the complete 20-chapter mapping and verification of lesson IDs, dependencies and website routes.
