# ML Chapter 6 — Supervised Learning Fundamentals QA

**Branch:** `content/ml-ch06-supervised-learning-fundamentals`  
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

1. Learn from Labelled Examples
2. Define the Target Before Training
3. Choose Regression or Classification
4. What a Model Learns
5. Training Objectives and Loss
6. Labels, Noise and Ground Truth
7. Design a Supervised Learning Experiment

## Visual inventory

Each lesson has two SVG diagrams stored beside the lesson manuscript. The diagrams include a root SVG element, `title`, `desc`, `aria-labelledby` and descriptive Markdown alt text.

| Lesson | Diagrams |
|---|---|
| 1 | `01-labelled-examples-flow.svg`; `01-supervised-vs-unsupervised.svg` |
| 2 | `02-target-contract-timeline.svg`; `02-target-versus-feature-boundary.svg` |
| 3 | `03-regression-vs-classification.svg`; `03-classification-target-structures.svg` |
| 4 | `04-model-input-to-output.svg`; `04-parameters-vs-hyperparameters.svg` |
| 5 | `05-training-objective-flow.svg`; `05-error-costs-matrix.svg` |
| 6 | `06-label-quality-sources.svg`; `06-label-audit-workflow.svg` |
| 7 | `07-supervised-experiment-sequence.svg`; `07-experiment-brief-canvas.svg` |

## Scope and overlap review

The current canonical course already contains substantial material on supervised model algorithms and their evaluation. This draft is intentionally a conceptual bridge rather than a second version of those lessons.

- **Chapter 2 — Data: The Raw Material:** table grain, features and labels, cleaning, and honest train/validation/test splitting.
- **Chapter 3 — Your First Learning Algorithms:** k-nearest-neighbour regression, linear regression, residuals and squared error, underfitting and overfitting.
- **Chapter 4 — Classification, Properly:** logistic regression, decision trees, probability scores and classification decisions.
- **Chapter 5 — Evaluation, Properly:** cross-validation, confusion matrices, ROC/AUC and leakage.
- **Chapter 8, Lesson 2 — Preprocessing Pipelines:** numerical/categorical preprocessing, `ColumnTransformer`, `Pipeline` and cross-validation-safe fitting.
- **Chapter 9, Lesson 1 — Baselines First:** reference methods for regression and classification.
- **Chapter 9, Lesson 2 — Debugging a Model That Won't Learn:** debugging data, loss, optimisation and training/validation behaviour.

Chapter 6's unique emphasis is the supervised-learning paradigm, target contracts, prediction moment and horizon, task framing, model family versus fitted model, parameters versus hyperparameters, objective versus metric, label reliability and a reusable experiment brief. It links to the existing algorithm and evaluation lessons rather than reproducing their detailed mechanics.

## Validation performed

### Repository and manuscript checks

- Verified PR #76 and PR #77 remain open and unmerged.
- Verified `main` remains at `a093eee10c999e1b714d0421c7c0e253b855b461` when this branch was created.
- Created this branch from the current `main`.
- Added seven lesson manuscripts with distinct provisional IDs under `MACHINE-LEARNING-EXP06`.
- Added fourteen SVG files and two indexes.
- Embedded two relative SVG references in each lesson.
- Kept all new content in `expansion-drafts/06-supervised-learning-fundamentals/`; no canonical lesson, course outline, registry or generated deployment seed was overwritten.
- Kept the separate Machine Learning Foundations course untouched.

### Python execution checks

Representative code samples were executed in the available Python environment:

| Lesson / concept | Check | Observed result |
|---|---|---|
| Environment | Library versions | NumPy 2.3.5; pandas 2.2.3; scikit-learn 1.8.0 |
| Lesson 2: target contract | Generate late/not-late labels with a 10-minute example grace period | A and D labelled 0; B labelled 1; in-transit C and cancelled E left unknown |
| Lesson 4: estimator API | Fit `LinearRegression` using five training rows and predict for two new inputs | Coefficient 7.3; intercept 34.3; predictions 52.55 and 78.1 |
| Lesson 6: label agreement | Compare two reviewers across six sample tickets | Agreement 4/6 = 66.7%; disagreements listed for review |

The target example confirms that the code preserves incomplete outcomes rather than incorrectly treating them as negative. The estimator example confirms the difference between fitting with `X_train, y_train` and predicting with new feature rows. The agreement example is a basic percentage only; it is not a chance-corrected statistic.

These are representative execution checks, not a claim that every code block was executed as an automated repository test suite.

## Known limitations and remaining checks

- The chapter remains staged; provisional IDs are not registered in the website.
- The canonical 12-chapter outline has not been renumbered. A complete 20-chapter migration map must account for all existing lesson IDs and dependencies first.
- No generated `content/` seed files were edited.
- No production route, deployment or website publication is claimed.
- SVG files have authored titles and descriptions and were structurally reviewed for root/title/description metadata. Full XML parser validation, browser visual inspection and the platform's final accessibility audit remain pending.
- Repository-wide type checks, test suite, production build and live-route verification are outside this staged manuscript-only PR.

## Acceptance assessment

| Criterion | Result |
|---|---|
| Seven coherent lessons in chapter order | Pass |
| Distinct provisional lesson IDs | Pass |
| Fourteen original topic-specific SVG diagrams | Pass |
| Two relative SVG references per lesson | Pass |
| Target-generation example executed | Pass |
| Estimator fit/predict example executed | Pass |
| Label-agreement example executed | Pass |
| Scope distinguished from existing algorithm/evaluation chapters | Pass |
| Canonical course migration and website registration | Pending |
| Full SVG XML/browser and platform QA | Pending |
| Full repository build and live-route verification | Pending |

## Conclusion

The Chapter 6 conceptual manuscript and visual package are prepared for review. It is not integrated or published. Canonical migration should wait for the full curriculum mapping and verification of lesson IDs, dependencies and website routes.
