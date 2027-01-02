# Machine Learning — 44-to-131 Content Reconciliation Audit

**Prepared:** 2027-01-02  
**Repository:** `AshfaqAIML/CodeMastery`  
**Canonical baseline:** `main` at `4992c775778f859c870becff503cf95c00c794c0`  
**Expansion set:** 131 staged lesson manuscripts under `expansion-drafts/`  
**Related records:** [12-to-20 migration plan](./ML_12_TO_20_MIGRATION_PLAN.md) · [44-lesson disposition ledger](./ML_LEGACY_44_LESSON_MIGRATION_LEDGER.md) · [20-chapter expansion index](../courses/artificial-intelligence/machine-learning/expansion-drafts/README.md)

## Executive finding

The 44 completed legacy manuscripts have been inventoried and individually assigned a proposed disposition in the migration ledger. Comparing the original chapter purposes and lesson titles with the staged 20-chapter lesson maps and their explicit scope boundaries reveals that the mapping is **not yet safe to treat as a completed content migration**.

The expansion authors deliberately rely on several original lessons as prerequisites and state that they are not being moved by the staged drafts. Some legacy topics are extended, not replaced. Some have no exact lesson-level destination. The most consequential unresolved items are:

1. k-nearest-neighbour **regression** has no staged replacement; kNN **classification** is a different lesson.
2. Logistic regression and classification decision trees are not listed among the staged Chapter 8 lessons, which instead points back to the original classification chapter.
3. Recommendation systems and practical text classification have no dedicated destination in the 20-chapter lesson index.
4. The introductory evaluation lessons (cross-validation, confusion matrix, ROC/AUC and leakage) remain assumed foundations for the advanced evaluation chapter.
5. The old pipeline lesson is explicitly treated as existing material by the staged data-preparation chapter.
6. The original class-imbalance and public-failure case studies are only partially represented by advanced rare-event and responsible-ML material.
7. The single-project capstone and the written final assessment are not interchangeable with the final three-project portfolio and technical defence.

**Recommendation:** keep all 44 legacy manuscripts available; do not archive or remove them during the first canonical integration. Resolve the destination gaps and the carry-forward plan below before changing chapter directories, lesson metadata, registry entries, routes or seeds.

## Audit method and limits

The audit reconciles:
- The canonical 12-chapter syllabus and the 44 completed manuscript titles.
- The staged Chapter 2–20 chapter documents, lesson lists, prerequisites and written scope boundaries.
- Frontmatter IDs/statuses for the 48 canonical manuscripts and the 131 expansion manuscripts.
- Direct source/destination inspection for the neural-network transfer into Deep Learning Volume 2, Part 1.

This is a **syllabus, lesson-map and destination-coverage audit**. It is not yet a paragraph-by-paragraph comparison of every lesson body, code example, exercise, answer key and SVG. That deeper file-and-asset comparison remains a required gate before any manuscript is merged, rewritten, moved or archived. The ledger is the 44-row source inventory; this report records the content-level blockers and decisions that the chapter maps expose.

## Legacy chapter reconciliation

| Legacy chapter | Legacy manuscripts | Staged destination coverage | Reconciliation result |
|---|---:|---|---|
| 1 — A Tour of Machine Learning | 2 completed (plus 4 published) | New Chapter 1 reuses the existing six-lesson chapter | Retain the two orientation manuscripts. Refresh only the course-roadmap lesson after the final 20-chapter sequence is approved. Keep all four published lessons unchanged. |
| 2 — Data: The Raw Material | 4 | Chapters 3–6 and 10 | Split across environment setup, EDA, preparation, target definition and evaluation. Preserve the row-grain/data-dictionary explanation, cleaning decisions and split-design examples; chapter titles alone do not establish full coverage. |
| 3 — Your First Learning Algorithms | 4 | Chapters 2, 6, 7 and 11 | Linear regression is an explicit foundation for new Chapter 7; loss and generalisation material is extended elsewhere. **kNN regression is not present in the staged Chapter 7 lesson sequence.** |
| 4 — Classification, Properly | 4 | Chapters 6, 8 and 10 | The new Chapter 8 lesson list does not contain logistic regression or classification decision trees. Its own scope notes say those original lessons remain the introductory home. They must remain in the final course as distinct foundational teaching, not be treated as superseded. |
| 5 — Evaluation, Properly | 4 | Chapter 10, with leakage links to Chapter 5 | New Chapter 10 explicitly builds on the original evaluation foundations rather than repeating them. Keep the existing cross-validation, confusion-matrix, ROC/AUC and leakage teaching as prerequisites or merge their full beginner explanations and worked examples into named Chapter 10 lessons. |
| 6 — Neural Networks, Gently | 4 | Chapter 15 plus Deep Learning Volume 2, Part 1 | The three mechanics lessons have concrete cross-course destinations (see below). The model-choice lesson belongs in the Chapter 15 bridge. Compare and transfer unique explanations and exercises; do not duplicate the complete neural-training sequence. |
| 7 — Learning without Labels | 4 | Chapters 12–14 | The new clustering, dimensionality-reduction and rare-event chapters build on introductory k-means, PCA and anomaly-detection knowledge. Keep the beginner explanations as foundations or integrate their examples into the new opening lessons. |
| 8 — The Practical Workflow | 4 | Chapters 5, 18 and 19 | The pipeline and experiment-recording concepts are partially covered. The staged data-preparation chapter explicitly distinguishes its scope from the existing **Preprocessing Pipelines** lesson; this is evidence that the original pipeline lesson is expected to remain available. The mini-project remains a formative milestone. |
| 9 — Pitfalls and Debugging | 4 | Chapters 10, 11, 14, 17 and 18 | Coverage is distributed. Rare-event evaluation is not a complete substitute for the old class-weighting/resampling and metric-selection examples. Retain debugging checklists and baseline comparisons unless a destination section is verified. |
| 10 — Machine Learning in the Wild | 4 | Chapters 17, 19 and 20 | Forecasting has a direct destination in Chapter 20, Lesson 3. Recommendation systems and classical text classification have no dedicated staged lesson. Public failure case studies are not named as a lesson in the new map; preserve them as applied risk cases. |
| 11 — Capstone Project | 3 | Chapters 18 and 20 | Retain the single-dataset project as an earlier formative milestone. The three-project portfolio is the advanced final outcome, not a pedagogical replacement for the first complete project. |
| 12 — Final Assessment and Next Steps | 3 | Chapter 20 plus a course-level assessment pack | The portfolio showcase and technical defence do not replace the original 100-point written assessment, worked key, marking criteria and progression advice. Add a separate final assessment pack; do not create Chapter 21. |

## Critical lesson-level gaps and required treatment

### kNN regression is not kNN classification

**Legacy source:** `MACHINE-LEARNING-CH03-L01`, *Nearest-Neighbour Learning*.

The legacy lesson teaches numerical prediction from nearby examples. The staged Chapter 8 lesson *k-Nearest Neighbours for Classification* teaches a class vote. These are related methods but different targets and outputs. The staged Chapter 7 map lists polynomial regression, regularised linear regression, tree regression, random-forest regression, gradient boosting, residual diagnostics and model comparison; it has no kNN-regression lesson.

**Required decision:** retain the legacy numerical-prediction lesson as a distinct lesson in the final regression chapter (Chapter 7), or author an explicitly equivalent destination before retiring its old path. The ledger has been corrected to mark this as an explicit destination gap.

### Logistic regression and decision trees remain core foundations

**Legacy sources:** `MACHINE-LEARNING-CH04-L01` and `MACHINE-LEARNING-CH04-L02`.

The staged Chapter 8 lesson sequence covers kNN, Naive Bayes, linear and kernel SVMs, multiclass strategies, LDA, and Perceptron/SGD classifiers. It does not list logistic regression or decision trees. Its scope section explicitly identifies the original Chapter 4 as the home of these two introductory classifiers.

**Required decision:** carry both legacy lessons into the final expanded classification pathway as named foundational lessons or merge them into an explicitly identified introductory-classifiers lesson while preserving their worked examples and exercises. Do not treat the algorithm chapter as a replacement merely because its title is “Classification Algorithms”.

### Foundational evaluation is assumed by the expansion

**Legacy sources:** `MACHINE-LEARNING-CH05-L01` through `MACHINE-LEARNING-CH05-L04`.

The staged Chapter 10 develops evaluation protocols, precision–recall curves, calibration, bootstrap intervals, conformal prediction, external validation and subgroup reporting. It explicitly builds on the original material for cross-validation, confusion matrices, ROC/AUC and leakage.

**Required decision:** keep those four foundations in the final learning sequence. A valid consolidation could integrate:
- Cross-validation and honest evaluation design into Chapter 10, Lesson 1.
- Confusion-matrix interpretation and introductory precision/recall into Chapter 10, Lesson 2.
- ROC/AUC context alongside the PR-curve comparison in Chapter 10, Lesson 2.
- Leakage-safe fitting and split boundaries into Chapter 5, Lesson 1, with the evaluation consequences revisited in Chapter 10, Lesson 1.

These are proposed merge points, not completed merges. Preserve the old calculations, illustrations and exercises until their replacements are verified.

### Introductory unsupervised lessons are prerequisites, not duplicates

**Legacy sources:** `MACHINE-LEARNING-CH07-L01` through `MACHINE-LEARNING-CH07-L04`.

The staged Chapter 12 expands clustering beyond k-means; Chapter 13 expands PCA and anomaly-detector choice; Chapter 14 develops rare-event and temporal alert handling. Their prerequisites assume that learners already understand the introductory task families and baseline algorithms.

**Required decision:** preserve the unsupervised overview and k-means worked sequence in Chapter 12, the beginner PCA explanation in Chapter 13, and introductory outlier/novelty and LOF/Isolation Forest coverage before Chapter 14. Advanced chapters must extend these lessons rather than remove the only first explanation.

### Preprocessing pipelines and experiment tracking need an explicit home

**Legacy sources:** `MACHINE-LEARNING-CH08-L02` and `MACHINE-LEARNING-CH08-L03`.

The staged Chapter 5 deliberately says that it does not repeat the existing *Preprocessing Pipelines* lesson. The staged Chapter 18 includes configuration-driven experiments and a local project handoff; this overlaps with experiment recording but is not automatically equivalent to a full experiment-tracking lesson.

**Required decision:** carry the original Pipeline/ColumnTransformer lesson into the new preparation/workflow sequence and preserve its runnable demonstration. Compare its tracking lesson against Chapter 18, Lesson 4 before deciding whether to merge it. Do not mark either topic covered by chapter title alone.

### Class imbalance and public ML failures need unique material

**Legacy sources:** `MACHINE-LEARNING-CH09-L03` and `MACHINE-LEARNING-CH10-L04`.

Chapter 14 deals with prevalence, rare-event evaluation, event grouping and review capacity. This is useful but does not by itself establish coverage of class weighting, oversampling/undersampling and the validation-safe resampling workflow. Likewise, XAI/governance and MLOps monitoring do not automatically preserve the original documented public ML failure examples.

**Required decision:** retain the original class-imbalance worked comparison and resampling cautions in the relevant Chapter 10/14 material. Carry documented public failures and their causal mechanisms (proxy targets, feedback loops, historical bias, drift or human-process failures) into Chapter 17 or Chapter 20 as sourced case studies.

### Recommendation systems and text classification remain unassigned

**Legacy sources:** `MACHINE-LEARNING-CH10-L01` and `MACHINE-LEARNING-CH10-L02`.

No dedicated recommender lesson appears in the 20-chapter staged lesson index. No dedicated classical TF-IDF/SMS text-classification lesson appears there either. The SVM algorithm lesson is not a complete text-classification practical.

**Required decision:** retain both complete manuscripts as optional applied material until an explicit destination lesson or companion-course destination is verified and linked. Chapter 20 could host optional case-study extensions, but this is not yet in its staged lesson map.

### Forecasting, capstone and assessment

- **Forecasting:** the direct destination is Chapter 20, Lesson 3, *Project B: Time-Aware Demand Forecasting*. Preserve the legacy introduction to lag features, forecast horizon, seasonal baseline and chronological splitting when integrating the advanced project.
- **Single-project capstone:** retain the old dataset/question → build/evaluate → presentation flow as a formative project in the Chapter 18/20 progression. Do not remove it simply because the final Chapter 20 portfolio contains three projects.
- **Final assessment:** preserve the 100-point mock (24 MCQs = 48 points, six short answers = 30 points, one integrated case = 22 points), answer key, marking rubric, self-assessment and next-step plan in a course-level assessment pack attached to final completion materials.

## Neural-network transfer — exact verified destination paths

The original Machine Learning Chapter 6 has four lessons. The first three teach mechanics; the fourth teaches model-choice reasoning.

| Legacy source | Verified Deep Learning Volume 2, Part 1 destination | Treatment |
|---|---|---|
| `MACHINE-LEARNING-CH06-L01` — A Neuron as a Simple Calculator | `courses/artificial-intelligence/ai-from-scratch-vol2-deep-learning/chapters/01-part-1/lessons/01-chapter-1-the-perceptron.md` | Compare weighted sums, bias and activation with the perceptron lesson; carry forward any unique beginner analogy or exercise. |
| `MACHINE-LEARNING-CH06-L02` — Layers and Activation Functions | `.../lessons/02-chapter-2-multi-layer-networks-and-forward-pass.md` and `.../lessons/04-chapter-4-activation-functions.md` | Consolidate layer/forward-pass and activation material into the two relevant Deep Learning lessons. |
| `MACHINE-LEARNING-CH06-L03` — Training a Tiny Network | `.../lessons/02-chapter-2-multi-layer-networks-and-forward-pass.md`, `.../lessons/03-chapter-3-backpropagation-from-scratch.md`, `.../lessons/05-chapter-5-loss-functions.md` and `.../lessons/06-chapter-6-optimizers.md` | Compare forward flow, backpropagation, loss and optimiser examples; retain the small end-to-end training practical where it adds beginner scaffolding. |
| `MACHINE-LEARNING-CH06-L04` — When to Reach for Neural Networks | Machine Learning expansion Chapter 15, particularly its model-family comparison and fair-experiment lessons | Keep in Machine Learning as model-selection guidance; link to Deep Learning for implementation mechanics. |

The paths above are present in the repository's Deep Learning Volume 2, Part 1 chapter map. The content has been checked at lesson-heading/scope level; the actual transfer and code/example reconciliation have not been performed.

## Required integration checklist

- [ ] Keep all 44 legacy manuscripts available until their body, code, exercise, answer-key and SVG content has been compared with destination files.
- [ ] Give kNN regression an explicit Chapter 7 destination distinct from kNN classification.
- [ ] Carry forward logistic regression and decision-tree classifier foundations into the final Chapter 8 structure.
- [ ] Preserve or merge all four original evaluation foundations into named Chapter 10/Chapter 5 destinations.
- [ ] Preserve introductory clustering, k-means, PCA and anomaly-detection scaffolding.
- [ ] Give the Pipeline/ColumnTransformer lesson and experiment-tracking lesson explicit final paths.
- [ ] Preserve baseline, model-debugging, class-imbalance and metric-selection teaching that is not covered by advanced chapter titles.
- [ ] Approve explicit destinations for recommendation systems and text classification.
- [ ] Carry public ML failure cases into the responsible-ML/applied-risk sequence with verified references.
- [ ] Transfer neural mechanics only after full lesson, code and asset comparison with the exact Deep Learning files above.
- [ ] Preserve the formative single-project milestone and the course-level 100-point written assessment pack.
- [ ] Re-run the full lesson-body, ID, asset, route, registry, seed and website validation before publication.

## Current boundary

This audit changes documentation only. It does not move, rewrite, delete or archive a canonical lesson; does not change any lesson ID, route, registry, seed, course outline or application code; and does not claim that any expansion lesson is website-published.
