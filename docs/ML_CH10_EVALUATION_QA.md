# Chapter 10 — Model Evaluation and Validation: QA Report

> Branch: `content/ml-ch10-model-evaluation-validation`  
> Status: **review draft** — staged under `expansion-drafts/`; not registered or published.

## Deliverables

- 1 chapter overview, chapter README and lesson index.
- 7 learner-facing lesson manuscripts (approximately 975–1,244 words each).
- 14 original SVG diagrams (two distinct diagrams embedded in every lesson).
- 7 unique staged lesson IDs under `MACHINE-LEARNING-EXP10`.
- 1 QA report.

## Lesson coverage

1. Evaluation protocols and performance estimates.
2. Precision–recall curves and average precision.
3. Probability calibration and proper scoring rules.
4. Bootstrap confidence intervals and paired model comparison.
5. Prediction intervals and split conformal prediction.
6. External validation and distribution shift.
7. Subgroup evaluation and evidence-based reporting.

## Scope and overlap review

The original course already teaches cross-validation, confusion matrices, ROC/AUC, leakage, threshold selection and basic metric choice. These topics are prerequisites and are linked rather than re-taught here.

The new material adds PR/AP, calibration, bootstrap uncertainty, split conformal intervals, external validation, distribution-shift categories and slice-level reporting. Learning curves and regularisation remain in Chapter 11 as specified by the curriculum plan. Fairness frameworks and governance remain in the responsible-ML chapter.

## Repository checks

- 24 files in the chapter folder: 10 Markdown and 14 SVG.
- 7 distinct lesson IDs.
- Every lesson embeds exactly 2 distinct SVG files.
- Every lesson has learning objectives, practical exercise, answer guidance, summary, terminology, knowledge check and further reading.
- Python code fences are balanced in all 7 lessons.
- No existing canonical chapter or lesson files were modified.
- No generated deployment seed or course registry was changed.

## Python smoke tests

Executed using:
- Python 3.13.5
- scikit-learn 1.8.0
- NumPy 2.3.5
- pandas available for the slice-report example

### Observed outputs

**Precision–recall example** — imbalanced synthetic classification data:
- Test positive prevalence: 0.0328.
- Average precision: 0.609.
- ROC AUC: 0.931.

**Calibration example** — random forest compared with sigmoid calibration:
- Base model Brier score: 0.0445; log loss: 0.1727; ROC AUC: 0.9721.
- Calibrated model Brier score: 0.0417; log loss: 0.1568; ROC AUC: 0.9711.
- Reliability curve returned 8 bins.

**Bootstrap example**:
- Observed test accuracy: 0.925.
- 2,000-resample percentile interval: [0.904, 0.944].

**Split conformal regression example**:
- Nominal coverage: 0.90.
- Observed test coverage: 0.908.
- Mean interval width: 199.95 target units.
- Calibration residual quantile: 99.98 target units.

**Synthetic external-shift demonstration**:
- Source holdout ROC AUC: 0.936; AP: 0.815.
- Shifted target ROC AUC: 0.773; AP: 0.612.
- Feature 0 mean: source 0.762; target 2.105.
- The model was fitted on the first 2,000 source rows and evaluated on the remaining 1,000 source rows and independently generated shifted target data. The example is illustrative synthetic evidence, not a real external validation claim.

**Synthetic subgroup example**:

| Slice | N | Positive support | Accuracy | Precision | Recall |
|---|---:|---:|---:|---:|---:|
| Central | 143 | 32 | 0.923 | 0.957 | 0.688 |
| North | 353 | 95 | 0.915 | 0.911 | 0.758 |
| South | 254 | 62 | 0.886 | 0.824 | 0.677 |

Group labels in this example are randomly generated teaching labels. These figures are not evidence about real demographic or protected groups.

## Validation limitations

- Python examples were smoke-tested in the environment above, not in a repository-pinned course environment.
- Full XML parser validation and rendered browser visual review of all SVGs remain outstanding.
- No website build, TypeScript suite, content importer, route registration or production deployment test has been run.
- The synthetic examples demonstrate methods and do not establish real-world model performance.
- The conformal example assumes exchangeability; its observed coverage is one sample estimate, not a guarantee for every subgroup.
- The external validation example uses generated shifted data and is not a substitute for independently collected domain data.

## Integration constraints

- New source files are staged under `expansion-drafts/10-model-evaluation-and-validation/`.
- Existing canonical chapters remain untouched.
- Do not hand-edit generated `content/` deployment seeds.
- The full curriculum migration and lesson-ID/route registry plan must be completed before canonical renumbering or publication.
- The separate Machine Learning Foundations course remains untouched.

## Review verdict

The chapter is complete as a seven-lesson staged manuscript with fourteen topic-specific diagrams, exercises, code examples and assessments. Repository structure and code-block checks pass; representative Python workflows execute successfully. Full SVG renderer QA, technical human review, canonical migration and website integration remain outstanding.
