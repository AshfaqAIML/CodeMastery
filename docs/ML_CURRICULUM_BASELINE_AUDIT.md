# Machine Learning — Repository Baseline Audit

> Audit target: `main` at baseline commit `a0e5b34e3c31036299f58c21e31b0c04b7e30f75`  
> Working branch: `curriculum/ml-expansion-2026`  
> Audit scope: `courses/artificial-intelligence/machine-learning/` only

## Verified repository inventory

A recursive Git tree inspection of the default branch found:

- 12 chapter directories
- 12 chapter overview Markdown files
- 48 lesson Markdown files
- 46 SVG files stored under lesson directories
- No lesson directories or chapter directories are missing from the 12-chapter structure

The chapter-level counts are:

| Existing chapter | Lesson manuscripts | SVG assets |
|---|---:|---:|
| 01 — A Tour of Machine Learning | 6 | 2 |
| 02 — Data: The Raw Material | 4 | 4 |
| 03 — Your First Learning Algorithms | 4 | 4 |
| 04 — Classification, Properly | 4 | 4 |
| 05 — Evaluation, Properly | 4 | 5 |
| 06 — Neural Networks, Gently | 4 | 5 |
| 07 — Learning without Labels | 4 | 4 |
| 08 — The Practical Workflow | 4 | 4 |
| 09 — Pitfalls and Debugging | 4 | 4 |
| 10 — Machine Learning in the Wild | 4 | 4 |
| 11 — Capstone Project | 3 | 3 |
| 12 — Final Assessment and Next Steps | 3 | 3 |
| **Total** | **48** | **46** |

The outline and course README describe 4 published lessons and 44 completed manuscripts. The outline lists the four published lessons as the course introduction, linear regression, classification, and model evaluation preview in Chapter 1. The other 44 are marked completed manuscripts. This status distinction must be retained during migration.

## Existing lesson inventory

This is the exact repository filename inventory observed on `main`. These filenames are treated as source-of-truth identifiers during the migration plan.

### Chapter 01 — A Tour of Machine Learning
- `01-what-is-machine-learning.md`
- `02-introduction-to-machine-learning.md` — published
- `03-linear-regression.md` — published
- `04-classification.md` — published
- `05-model-evaluation-and-cross-validation.md` — published
- `06-how-this-course-is-organized.md`

### Chapter 02 — Data: The Raw Material
- `01-what-data-looks-like.md`
- `02-features-and-labels.md`
- `03-cleaning-real-data.md`
- `04-splitting-data-honestly.md`

### Chapter 03 — Your First Learning Algorithms
- `01-nearest-neighbour-learning.md`
- `02-linear-regression-properly.md`
- `03-squared-error-and-what-minimising-it-means.md`
- `04-seeing-underfit-and-overfit.md`

### Chapter 04 — Classification, Properly
- `01-logistic-regression-scoring-into-categories.md`
- `02-decision-trees.md`
- `03-precision-recall-and-the-trade-off.md`
- `04-comparing-classifiers.md`

### Chapter 05 — Evaluation, Properly
- `01-cross-validation-properly.md`
- `02-the-confusion-matrix.md`
- `03-roc-and-auc-gently.md`
- `04-leakage-the-silent-killer.md`

### Chapter 06 — Neural Networks, Gently
- `01-a-neuron-as-a-simple-calculator.md`
- `02-layers-and-activation-functions.md`
- `03-training-a-tiny-network.md`
- `04-when-to-reach-for-neural-networks.md`

### Chapter 07 — Learning without Labels
- `01-learning-without-labels.md`
- `02-clustering-with-k-means.md`
- `03-seeing-structure-pca-gently.md`
- `04-anomaly-detection.md`

### Chapter 08 — The Practical Workflow
- `01-starting-a-project-question-data-model.md`
- `02-preprocessing-pipelines.md`
- `03-tracking-experiments.md`
- `04-a-complete-mini-project.md`

### Chapter 09 — Pitfalls and Debugging
- `01-baselines-first.md`
- `02-debugging-a-model-that-wont-learn.md`
- `03-class-imbalance.md`
- `04-choosing-the-metric-that-matters.md`

### Chapter 10 — Machine Learning in the Wild
- `01-recommendation-systems.md`
- `02-text-classification-in-practice.md`
- `03-forecasting-numbers.md`
- `04-where-ml-fails-in-public.md`

### Chapter 11 — Capstone Project
- `01-choose-a-real-dataset-and-question.md`
- `02-build-and-evaluate.md`
- `03-present-the-results.md`

### Chapter 12 — Final Assessment and Next Steps
- `01-consolidated-self-assessment.md`
- `02-mock-final-assessment.md`
- `03-where-machine-learning-takes-you-next.md`

## Initial gap analysis

The existing course already covers a meaningful range of practical ML. The expansion should not repeat these areas as if they were absent. The major opportunities are to teach the supporting foundations and algorithm families more systematically.

| Area | Existing coverage | Expansion required |
|---|---|---|
| Mathematics | Error calculations and introductory model intuition | A coherent prerequisite sequence: algebra, functions, vectors/matrices, probability, statistics, gradients |
| Python ecosystem | Scikit-learn appears in practical work | Structured Python, NumPy, pandas, visualisation and reproducible notebooks before model-heavy work |
| EDA | Basic data structure and cleaning | Systematic univariate/bivariate EDA, distributions, sampling, correlation caveats and visual analysis |
| Feature engineering | Cleaning, scaling and pipelines | Encoding, transformations, categorical/numerical workflows, feature creation, selection and leakage-safe fitting |
| Regression | kNN and linear regression | Polynomial and regularised regression, tree-based regression, residual diagnostics and model assumptions |
| Classification | Logistic regression and decision trees | kNN classification, naïve Bayes, SVM, probabilistic interpretation and broader decision boundaries |
| Ensembles | Not a dedicated topic | Bagging, random forests, boosting and practical tuning |
| Evaluation | Cross-validation, confusion matrix, ROC/AUC and leakage | PR curves, average precision, calibration, regression metrics in context, grouped/time-aware validation and uncertainty |
| Unsupervised ML | k-means, PCA and anomaly detection | Hierarchical and density-based clustering, cluster validation and interpretation |
| Responsible ML | Public failures and risk discussion | Explainability, fairness, privacy, dataset/model documentation, oversight and governance |
| ML engineering | Pipelines, experiment tracking and one mini-project | Packaging, inference interfaces, deployment, monitoring, drift, retraining, versioning and rollback |
| Applied work | Recommenders, text, forecasting | Deeper application-specific evaluation and a staged portfolio with distinct project briefs |

## Structural and scope risks

1. **Neural-network boundary:** Existing Chapter 6 contains four authored lessons, including a hands-on training lesson. The current outline also says neural networks belong to the Deep Learning course. Before moving or splitting content, inspect the Deep Learning course outline and references. A short conceptual bridge may remain in ML; implementation depth should be owned by Deep Learning. Existing lesson content must be preserved or deliberately cross-linked.
2. **Chapter 1 preview duplication:** Four published lessons provide a preview of regression, classification and evaluation, which are taught in depth later. Keep the published material stable and make the relationship between preview and deep-dive explicit.
3. **46 SVGs for 48 lessons:** This is an asset count, not proof that two lessons are visually deficient. Some lessons may share chapter-level visuals or have other suitable illustrations. A per-lesson visual audit is required to identify genuine missing topic diagrams.
4. **Outline vs repository status:** The outline's status header says four published and 44 completed manuscripts. Do not infer that all 48 lessons are live. Verify actual website registration and routes separately.
5. **No content moves yet:** A chapter-number expansion can break links, lesson IDs, imports, route paths, and seed generation. Migration should be staged and validated rather than implemented as a mass folder rename.

## Provisional migration map

The following mapping is a design direction, not a file-move instruction. Existing lesson IDs and filenames should remain stable wherever the application supports them.

| Target chapter | Existing material to preserve or adapt |
|---|---|
| 01 Introduction to ML | Existing Chapter 1 concepts and four published preview lessons; retain the course-roadmap lesson |
| 02 Mathematics for ML | New foundational material; reuse existing worked calculations only as optional bridges |
| 03 Python and ML Environment | New Python/NumPy/pandas/scikit-learn foundations; avoid duplicating the separate Python course |
| 04 Understanding and Exploring Data | Existing Chapter 2 data structure and feature/label lessons, expanded with EDA |
| 05 Data Preparation and Feature Engineering | Existing Chapter 2 cleaning/splitting and Chapter 8 preprocessing pipelines, with leakage-safe sequencing |
| 06 Supervised Learning Fundamentals | Existing Chapter 3 nearest-neighbour foundations and introductory model workflow |
| 07 Regression Algorithms | Existing Chapter 3 linear regression, error and fit lessons, expanded with further regression models |
| 08 Classification Algorithms | Existing Chapter 4 logistic regression, decision trees and classifier comparison, expanded with additional algorithms |
| 09 Ensemble Learning and Model Tuning | New dedicated material; extract only relevant tree foundations from existing lessons without duplicating them |
| 10 Model Evaluation and Validation | Existing Chapter 5 and relevant Chapter 4/9 metrics material, consolidated without repeated explanations |
| 11 Generalisation and Regularisation | Existing Chapter 3 under/overfit and relevant Chapter 9 debugging content, extended with regularisation and learning curves |
| 12 Unsupervised Learning and Clustering | Existing Chapter 7 clustering lessons, expanded with additional clustering families |
| 13 Dimensionality Reduction and Anomaly Detection | Existing Chapter 7 PCA and anomaly lessons |
| 14 Practical ML Applications | Existing Chapter 10 recommendation, text and forecasting lessons |
| 15 Explainable and Responsible ML | Existing Chapter 10 public failure lesson plus new explanation, fairness and documentation material |
| 16 End-to-End ML Project Engineering | Existing Chapter 8 workflow and experiment tracking plus Chapter 11 project preparation |
| 17 Deployment and MLOps | New deployment and lifecycle material; cross-link to relevant backend and DevOps courses |
| 18 Advanced Classical ML | New focused advanced topics; include class imbalance from Chapter 9 where it fits best |
| 19 Applied ML Portfolio Projects | Expand existing mini-project and capstone preparation into multiple guided projects |
| 20 Capstone and Final Assessment | Existing Chapter 11 capstone and Chapter 12 final assessment, revised to reflect the expanded syllabus |

## Next actions

- [ ] Inspect every chapter overview and lesson frontmatter for IDs, status, prerequisites, references and embedded asset links.
- [ ] Inspect the Deep Learning course before deciding the final neural-network boundary.
- [ ] Verify actual route and registration conventions in the application.
- [ ] Produce a lesson-by-lesson migration ledger with stable IDs and explicit dispositions.
- [ ] Write the detailed 20-chapter outline only after the migration ledger is checked.
- [ ] Complete a visual audit and create only the missing, topic-specific SVGs.

## Audit conclusion

The current source tree is more complete than a simple 12-chapter outline count suggests: it contains 48 lesson manuscripts and 46 SVG assets. The expansion should therefore be treated as a **curriculum restructuring and gap-filling programme**, not a rewrite from scratch. The next safe deliverable is a verified lesson migration ledger and detailed chapter specification.
