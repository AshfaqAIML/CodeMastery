# Chapter 11 — Generalisation and Regularisation QA Report

> **Review state:** Draft PR validation · **Environment:** Python 3.13.5, NumPy 2.3.5, scikit-learn 1.8.0, Matplotlib 3.10.8  
> **Scope:** Seven manuscripts, fourteen original SVGs, chapter overview and indexes  
> **Canonical integration:** Not performed. No course registry, chapter outline, lesson route, generated seed or live website files were changed.

## Deliverable inventory

| Asset | Count | State |
|---|---:|---|
| Chapter overview manuscript | 1 | Drafted |
| Learner-facing lesson manuscripts | 7 | Drafted |
| Original topic-specific SVGs | 14 | Drafted |
| Chapter README | 1 | Drafted |
| Lesson index README | 1 | Drafted |
| QA report | 1 | Drafted |
| **Total changed files** | **25** | **Review draft** |

Each lesson contains explanations, objectives, prerequisites, a worked or runnable example, practical exercises, answer guidance, common mistakes, summary, terminology, knowledge check and further reading. Each lesson embeds two separate diagrams.

## Scope and overlap review

- Existing Chapter 3 Lesson 4 introduces underfitting, overfitting and training/validation behaviour. Chapter 11 deepens the diagnosis rather than repeating the introductory polynomial example.
- Expansion Chapter 7 Lesson 2 teaches Ridge, Lasso and Elastic Net. Chapter 11 explains regularisation as a general principle and does not repeat those estimator tutorials.
- Expansion Chapter 7 Lessons 3–5 teach regression trees, random forests and boosting. These appear only as examples of capacity controls.
- Expansion Chapter 9 Lesson 7 teaches hyperparameter search and selection optimism. Chapter 11 uses a validation curve to understand one controlled setting rather than repeat search strategies.
- Expansion Chapter 10 teaches performance estimation, bootstrap intervals, conformal prediction, distribution shift and subgroup reporting. Chapter 11's repeated-sample stability experiment measures prediction variation across fitted models; it is not described as a confidence interval for a metric.
- Existing Chapter 6 covers neural-network training and early stopping. Chapter 11 mentions early stopping as a transferable regularisation idea and directs learners back to the existing implementation.

## Python smoke tests

All seven lesson examples were executed in the following environment:

- Python 3.13.5
- NumPy 2.3.5
- scikit-learn 1.8.0
- Matplotlib 3.10.8

### Lesson 1 — Generalisation gap

Synthetic Friedman regression data, a development/validation split and a reserved final test split were used.

| Model | Training MAE | Validation MAE | Validation − training |
|---|---:|---:|---:|
| Median baseline | 4.535 | 4.313 | -0.222 |
| Decision tree, depth 4 | 2.482 | 3.078 | 0.596 |
| Unrestricted decision tree | 0.000 | 3.378 | 3.378 |

The unrestricted tree perfectly fitted this training sample while producing a much larger validation error. The median baseline's small negative gap illustrates that validation data can simply be easier than training data; a gap is evidence to interpret, not an error that must always be positive.

### Lesson 2 — Bias/variance simulation

The query input is x = 0.05 so the shallow tree shows a clear approximation bias for the selected curved function. The simulation repeated 250 fits using 50 observations per fit and noise standard deviation 0.25.

| Tree depth | Estimated bias² | Prediction variance | Noise variance | Approx. squared error |
|---|---:|---:|---:|---:|
| 1 | 0.1683 | 0.0077 | 0.0625 | 0.2385 |
| 3 | 0.0001 | 0.0489 | 0.0625 | 0.1115 |
| Unrestricted | 0.0000 | 0.0440 | 0.0625 | 0.1065 |

The values are point-specific simulation estimates, not universal rankings. They demonstrate how the shallow model's systematic error can be larger while more flexible fits vary more across samples.

### Lesson 3 — Learning curve

The five-fold cross-validated `learning_curve` call ran with a scaled Ridge pipeline and negative MAE scoring.

| Training examples | Training MAE | Validation MAE |
|---:|---:|---:|
| 96 | 2.330 | 2.659 |
| 219 | 2.481 | 2.600 |
| 342 | 2.545 | 2.596 |
| 466 | 2.537 | 2.585 |
| 589 | 2.516 | 2.572 |
| 713 | 2.509 | 2.562 |
| 836 | 2.531 | 2.561 |
| 960 | 2.532 | 2.564 |

The curves approached one another and validation MAE improved modestly before flattening. This is only one synthetic dataset/model combination.

### Lesson 4 — Validation curve

The five-fold `validation_curve` call ran with decision-tree maximum depth as its sole changing hyperparameter.

| Maximum depth | Training MAE | Validation MAE |
|---:|---:|---:|
| 1 | 3.841 | 3.881 |
| 2 | 3.369 | 3.485 |
| 3 | 2.894 | 3.120 |
| 4 | 2.545 | 2.921 |
| 6 | 1.814 | 2.782 |
| 8 | 1.100 | 2.905 |
| 12 | 0.187 | 3.096 |
| 20 | 0.000 | 3.067 |

The validation error improved through depth 6 in this run, then rose at deeper settings while training error continued to fall.

### Lesson 5 — Regularisation objective

The illustrative objective calculator was run successfully.

| Penalty strength | Solution A objective | Solution B objective |
|---:|---:|---:|
| 0.05 | 9.723 | 10.212 |
| 0.20 | 11.891 | 11.748 |

This shows that changing the penalty strength can change the preferred trade-off between data loss and coefficient penalty. Values are deliberately illustrative candidate values, not fitted model results.

### Lesson 6 — Model stability

Forty repeated 70% subsamples were used to fit each estimator. Predictions were compared on the same independent anchor examples.

| Model | Mean prediction SD | 90th percentile of prediction SD |
|---|---:|---:|
| Decision tree | 1.708 | 2.931 |
| Random forest | 0.586 | 0.922 |

The random forest was more stable under this particular synthetic setup. This is an empirical observation, not a universal guarantee.

### Lesson 7 — Integrated baseline comparison

The final test set was reserved first. Five-fold cross-validation was then run on development data.

| Model | Mean training MAE | Mean validation MAE | Gap |
|---|---:|---:|---:|
| Median baseline | 4.227 | 4.228 | 0.001 |
| Scaled Ridge | 2.443 | 2.467 | 0.025 |

The example uses cross-validation on development data and deliberately does not evaluate the reserved test partition. It does not claim Ridge is always the preferred model.

## Structural and content checks

- [x] Seven lesson manuscripts exist and are sequentially numbered.
- [x] Every lesson has two dedicated SVG references.
- [x] Each SVG source includes one root `<svg>`, a `<title>`, a `<desc>`, `aria-labelledby` and `viewBox="0 0 960 500"`.
- [x] Each lesson contains language-labelled Python or shell code where appropriate.
- [x] Learning-curve preprocessing is inside a scikit-learn pipeline.
- [x] Validation-curve experiment varies one parameter only.
- [x] Final test data is held aside before development comparisons and not used in diagnostic examples.
- [x] Synthetic-data results are identified as illustrative.
- [x] Internal diagram references use relative lesson paths.
- [x] Course chapter outline, course registration, lesson IDs/routes and generated content seeds were left unchanged.

## Remaining review items

- [ ] Run full XML parsing of the fourteen SVGs in the repository's own validation environment.
- [ ] Inspect the SVGs in a browser at desktop and mobile widths for clipping, label readability and contrast.
- [ ] Run the repository's Markdown/frontmatter/content checks once the review branch is available to the full project build environment.
- [ ] Integrate chapter metadata and lessons only after the complete 20-chapter migration map and stable-ID plan are approved.
- [ ] Run the website build and route checks after integration.
- [ ] Verify live publication separately; this PR does not publish the chapter.

## Verdict

The seven lesson examples passed Python smoke execution in the stated environment. Chapter content and diagrams are staged for editorial review. Full SVG rendering, repository-specific build checks, canonical integration and website publication remain outstanding. No live publication is claimed.
