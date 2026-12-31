# Chapter 9 — Ensemble Learning and Model Tuning: QA Report

> Branch: `content/ml-ch09-ensemble-learning-model-tuning`  
> Draft location: `courses/artificial-intelligence/machine-learning/expansion-drafts/09-ensemble-learning-and-model-tuning/`  
> Status: **review** — staged content; not registered or published.

## Deliverables

- 1 chapter overview with outcomes, scope boundaries, practical project and assessment.
- 2 README indexes.
- 7 learner-facing lesson manuscripts (approximately 1,120–1,754 words each).
- 14 original SVG diagrams (two per lesson).
- 7 unique staged lesson identifiers under `MACHINE-LEARNING-ENS-CH09`.
- 1 QA report.

## Lesson coverage

1. Ensemble foundations: base learners, diversity, bias/variance intuition, bagging, boosting, voting and stacking.
2. Bagging and random forest classification: bootstrap sampling, random feature subsets, class votes, OOB scoring and feature-importance limits.
3. Extra Trees: random split thresholds and comparison with RandomForestClassifier.
4. AdaBoost: sequential weak learners, sample-weight updates, learning rate and noise sensitivity.
5. Gradient-boosting classification: additive trees, learning rate, histogram binning and early stopping.
6. Voting and stacking: hard/soft voting, out-of-fold predictions and meta-model training.
7. Hyperparameter search: GridSearchCV, RandomizedSearchCV, selection optimism and nested cross-validation.

The staged Chapter 7 draft already covers regression trees, random-forest regression and gradient-boosting regression. Chapter 9 focuses its estimator examples on classification and cross-links the shared ideas instead of reproducing the regression lessons.

## Scope review

This chapter intentionally does not re-teach:
- Logistic regression, decision-tree classification foundations, precision/recall, confusion matrices or threshold trade-offs from the existing classification chapter.
- Class-imbalance strategies from the existing pitfalls/debugging chapter.
- The detailed evaluation-metric curriculum from the existing evaluation chapter and the planned Chapter 10.
- The regression implementations of random forests and gradient boosting covered in staged Chapter 7.

## Repository structure checks

| Check | Result |
|---|---:|
| Changed files in the chapter folder | 24 |
| Markdown files in the chapter folder | 10 |
| SVG files | 14 |
| Unique lesson IDs | 7 |
| Lessons with exactly two distinct SVG embeds | 7 of 7 |
| Python code blocks | 10 |
| Balanced fenced code blocks | 7 of 7 lessons |
| Missing referenced SVG paths | 0 |
| Existing canonical chapter/lesson files edited | 0 |

The pull request adds one additional file, this QA report, for 25 changed files total.

## SVG structural checks

All fourteen SVGs were fetched from the branch and passed these checks:
- Exactly one opening `<svg>` root and one closing `</svg>`.
- Exactly one `<title>` and one `<desc>`.
- `aria-labelledby="title desc"` on the SVG root.
- A `viewBox` attribute is present.

A full XML parser validation and rendered browser visual review have not been completed. The checks above are structural text checks, not a full renderer guarantee.

## Python smoke tests

Example workflows were exercised using:

- Python 3.13.5
- scikit-learn 1.8.0
- NumPy 2.3.5

The tested paths include:
- DecisionTreeClassifier and RandomForestClassifier baseline comparison.
- RandomForestClassifier with bootstrap sampling and `oob_score=True`.
- RandomForestClassifier versus ExtraTreesClassifier.
- AdaBoostClassifier using a decision-stump estimator.
- HistGradientBoostingClassifier with early stopping.
- Hard and soft VotingClassifier.
- StackingClassifier with stratified out-of-fold training.
- RandomizedSearchCV and GridSearchCV.
- A compact nested cross-validation example using an inner search and outer folds.

Illustrative smoke-test outputs (breast-cancer dataset, fixed stratified 75/25 split, random_state 42, where noted):

| Workflow | Observed result |
|---|---:|
| RandomForestClassifier, 250 trees | Accuracy 0.958 |
| Random forest OOB score | 0.960 |
| ExtraTreesClassifier, 250 trees | Accuracy 0.965 |
| AdaBoostClassifier, 100 stumps | Accuracy 0.965 |
| HistGradientBoostingClassifier, max_iter 150 | Accuracy 0.965 |
| VotingClassifier, hard vote | Accuracy 0.986 |
| VotingClassifier, soft vote | Accuracy 0.979 |
| StackingClassifier | Accuracy 0.979 |

Randomised-search smoke test on the same bundled dataset, with a separate 80/20 stratified development/test split:
- Best mean 5-fold development score: macro F1 0.963.
- Held-out test accuracy after refitting the selected candidate: 0.947.
- Selected settings in that run: 300 trees, max_depth 12, min_samples_leaf 1 and max_features `sqrt`.

Grid-search smoke test on the same development partition using a deliberately small four-combination grid:
- Best mean 5-fold macro F1: 0.960.

Compact nested-CV smoke test using Iris, three inner folds, three outer folds and three random-search candidates:
- Outer macro-F1 scores: 1.000, 0.939 and 0.921.
- Mean: 0.953; standard deviation: 0.034.

These figures are reproducibility observations from small bundled teaching datasets and specific random seeds. They are not claims about real-world performance or a universal ranking of ensemble methods. The nested-CV example was deliberately reduced in size so learners can run the two-loop workflow without an excessive search budget.

## Validation limitations

- Python examples were smoke-tested in the environment listed above, not in a repository-pinned project environment.
- Full SVG XML parser validation and browser visual QA remain outstanding.
- No website build, TypeScript test suite, content importer or production route test has been run.
- The chapter's practical project has not been executed as a full portfolio exercise.
- The complete 20-chapter migration map and canonical registration remain pending.

## Integration constraints

- New source files are staged under `expansion-drafts/`; no original chapter files were moved or overwritten.
- Lesson IDs are distinct from the current canonical `MACHINE-LEARNING-CH09` namespace.
- Do not hand-edit generated `content/` deployment seeds.
- The full revised outline and lesson migration map must be completed before canonical renumbering or route registration.
- The separate Machine Learning Foundations course remains untouched.

## Review verdict

The chapter is complete as a seven-lesson staged manuscript with fourteen topic-specific SVGs, runnable classifier examples, exercises, answer guidance, assessments and references. Repository link/structure checks and Python smoke tests pass. Human review of technical content and rendered diagrams, full XML validation, canonical migration and website integration remain outstanding.
