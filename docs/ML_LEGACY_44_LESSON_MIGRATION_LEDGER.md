# Machine Learning — Legacy 44-Lesson Migration Ledger

**Prepared:** 2027-01-02  
**Repository:** `AshfaqAIML/CodeMastery`  
**Baseline:** `main` at `4992c775778f859c870becff503cf95c00c794c0`  
**Expansion source:** `docs/ml-20-chapter-expansion-audit`  
**Status:** First-pass disposition ledger for review; no canonical files changed.

## Purpose and rules

This ledger accounts for all 44 completed, non-published manuscripts in the original 12-chapter Machine Learning course. The four published lessons in Chapter 1 are excluded from the 44 and remain protected under the existing migration plan.

This is an editorial mapping, not a file operation. Every legacy manuscript must remain in its current canonical location until a separate integration change is approved, destination content has been checked, and route/ID implications have been verified.

### Disposition vocabulary

- **Retain — canonical:** preserve the lesson as a distinct lesson in the new pathway; change only chapter/path/ID metadata when an approved integration plan requires it.
- **Merge/extend:** preserve unique beginner explanations, examples, exercises and checks inside one or more named expansion lessons; do not copy whole lessons verbatim.
- **Transfer — cross-course:** move the teaching mechanics to a named companion course, with an explicit link from the Machine Learning bridge.
- **Retain — optional applied:** keep as an optional applied lesson or case study; it is not replaced by a general algorithm lesson.
- **Retain — milestone:** preserve as a lower-stakes project or learning checkpoint before the advanced portfolio.
- **Retain — assessment pack:** preserve the original assessment components in the final course assessment materials.
- **Retain — progression guide:** carry forward the learner pathway and next-step advice into the final course close.
- **Archive only after verification:** candidate for archival only after a content comparison and a verified learner-facing destination. This is not permission to delete it now.

## Executive summary

| Legacy chapter | Manuscripts | Primary destination(s) | Overall treatment |
|---|---:|---|---|
| 1 — A Tour of Machine Learning | 2 non-published | New Chapter 1 | Retain as the introductory orientation |
| 2 — Data: The Raw Material | 4 | Chapters 3, 4, 5, 6 and 10 | Split by data structure, preparation, targets and evaluation protocol |
| 3 — Your First Learning Algorithms | 4 | Chapters 2, 6, 7 and 11 | Preserve foundations; deepen with maths, supervised learning, regression and generalisation |
| 4 — Classification, Properly | 4 | Chapters 6, 8, 10 and 11 | Preserve introductory algorithms; extend to further classifiers and evaluation |
| 5 — Evaluation, Properly | 4 | Chapters 10 and 11 | Retain foundational evaluation; extend with advanced validation |
| 6 — Neural Networks, Gently | 4 | Chapter 15 and Deep Learning Volume 2, Part 1 | Split bridge/model-choice material from neural-network mechanics |
| 7 — Learning without Labels | 4 | Chapters 12, 13 and 14 | Retain introductory lessons; extend clustering, representations and rare-event analysis |
| 8 — The Practical Workflow | 4 | Chapters 5, 10, 18 and 19 | Retain workflow concepts; separate feature preparation, experiment design, engineering and deployment |
| 9 — Pitfalls and Debugging | 4 | Chapters 8, 10, 11, 14 and 17 | Preserve diagnostic lessons; distribute their distinct failure modes |
| 10 — Machine Learning in the Wild | 4 | Chapters 17, 19, 20 and optional applied lessons | Forecasting represented in final project; protect recommender/text applications and public-risk review |
| 11 — Capstone Project | 3 | Chapters 18 and 20 | Retain as a formative single-project milestone before final portfolio |
| 12 — Final Assessment and Next Steps | 3 | Course-level assessment pack and final close | Retain exam, answer guidance, self-assessment and progression plan |

**Count check:** 2 + (9 chapters × 4 lessons for Chapters 2–10) + 3 + 3 = 44 completed manuscripts. Chapter 1's two completed manuscripts are included in the total; its four published lessons are not.

## Lesson-by-lesson ledger

Source paths below are relative to `courses/artificial-intelligence/machine-learning/`. Destination paths are proposed and relative to `courses/artificial-intelligence/machine-learning/expansion-drafts/`, except the explicit Deep Learning cross-course destination. Where destination lesson filenames are not yet fully verified or the expanded syllabus has no dedicated lesson, the destination is described at chapter/lesson-topic level and marked as requiring final path resolution.

### Legacy Chapter 1 — A Tour of Machine Learning (2 completed manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `What Is Machine Learning?` · `MACHINE-LEARNING-CH01-L01` · `chapters/01-a-tour-of-machine-learning/lessons/01-what-is-machine-learning.md` | New Chapter 1 — introductory overview; link to expanded Chapters 2–20 | **Retain — canonical** | Keep its beginner-friendly distinction between rules and learned patterns. Review overlap with published Introduction lesson; preserve unique examples and orientation, avoiding two competing definitions. |
| `How This Course Is Organized` · `MACHINE-LEARNING-CH01-L06` · `chapters/01-a-tour-of-machine-learning/lessons/06-how-this-course-is-organized.md` | New Chapter 1 — course roadmap and study routine | **Retain — canonical** | Update roadmap only after the final 20-chapter outline is approved. Retain useful study guidance; do not update ahead of the final chapter order. |

### Legacy Chapter 2 — Data: The Raw Material (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `What Data Looks Like` · `MACHINE-LEARNING-CH02-L01` · `chapters/02-data-the-raw-material/lessons/01-what-data-looks-like.md` | Chapter 4 — Understanding and Exploring Data; prerequisite link from Chapter 3 pandas lesson | **Merge/extend** | Retain the accessible row/column, table grain, data dictionary, data-type and source/coverage explanations. Chapter 4 Lesson 1 (EDA planning) can link to or absorb the grain/population checklist; keep the more detailed table-grain treatment rather than replacing it with an EDA summary. |
| `Features and Labels` · `MACHINE-LEARNING-CH02-L02` · `chapters/02-data-the-raw-material/lessons/02-features-and-labels.md` | Chapter 6 — Supervised Learning Fundamentals, especially target definition and labelled examples | **Merge/extend** | Keep the simple X/y explanation, input-versus-target examples and distinction between identifiers and useful predictors. Chapter 6 should own the target contract; Chapter 5 should own feature eligibility and transformation decisions. Cross-link to both. |
| `Cleaning Real Data` · `MACHINE-LEARNING-CH02-L03` · `chapters/02-data-the-raw-material/lessons/03-cleaning-real-data.md` | Chapter 4 — Exploring Categories and Missingness / data-quality investigation; Chapter 5 — missing-value and outlier preparation | **Merge/extend** | Preserve record validation, duplicates, invalid values, inconsistent formats and documented row-removal decisions. Do not let Chapter 5 repeat data cleaning: it explicitly focuses on model-oriented transformations after data validation. |
| `Splitting Data Honestly` · `MACHINE-LEARNING-CH02-L04` · `chapters/02-data-the-raw-material/lessons/04-splitting-data-honestly.md` | Chapter 6 — supervised experiment design; Chapter 10 — evaluation protocol and validation | **Merge/extend** | Preserve random/stratified/group/time split distinctions and the untouched-test principle. The expansion's Chapter 10 deepens evaluation; Chapter 6 should make the first experiment split decision explicit. Keep a single authoritative foundational explanation and cross-link later. |

### Legacy Chapter 3 — Your First Learning Algorithms (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Nearest-Neighbour Learning` · `MACHINE-LEARNING-CH03-L01` · `chapters/03-your-first-learning-algorithms/lessons/01-nearest-neighbour-learning.md` | Chapter 7 — Regression Algorithms; add it as an explicit kNN-regression lesson or a retained foundational lesson within that chapter | **Retain — explicit destination gap** | The staged Chapter 7 teaches polynomial, regularised linear, tree, random-forest and gradient-boosting regression, but has no kNN-regression lesson. Chapter 8's kNN classification is a different task and is not a replacement. Preserve the original numerical-prediction lesson as a distinct learner-facing lesson before retiring its old chapter location. |
| `Linear Regression, Properly` · `MACHINE-LEARNING-CH03-L02` · `chapters/03-your-first-learning-algorithms/lessons/02-linear-regression-properly.md` | Chapter 7 — Regression Algorithms | **Retain — canonical** | Keep this as the first-principles linear regression lesson. New Chapter 7 explicitly builds on it rather than repeating it; its polynomial, Ridge/Lasso and tree regression lessons are extensions. |
| `Squared Error and What Minimising It Means` · `MACHINE-LEARNING-CH03-L03` · `chapters/03-your-first-learning-algorithms/lessons/03-squared-error-and-what-minimising-it-means.md` | Chapter 7 — regression foundations; Chapter 2 — mathematical notation/functions/derivatives | **Merge/extend** | Retain the worked loss calculation and why squared errors penalise larger misses. Use Chapter 2 for notation and optimisation prerequisites; keep regression loss interpretation with the regression teaching sequence. Avoid duplicate full derivations. |
| `Seeing Underfit and Overfit` · `MACHINE-LEARNING-CH03-L04` · `chapters/03-your-first-learning-algorithms/lessons/04-seeing-underfit-and-overfit.md` | Chapter 11 — Generalisation, Regularisation and Learning Curves | **Merge/extend** | Preserve the simplest visual/experiment showing training and validation error as model flexibility changes. Chapter 11 develops bias/variance, learning curves, validation curves and stability; the old example is the beginner on-ramp. |

### Legacy Chapter 4 — Classification, Properly (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Logistic Regression: Scoring into Categories` · `MACHINE-LEARNING-CH04-L01` · `chapters/04-classification-properly/lessons/01-logistic-regression-scoring-into-categories.md` | New Chapter 6 — supervised foundations; Chapter 8 — algorithm selection context | **Retain — canonical** | Keep logistic regression's role as the beginner classification example. The expansion Chapter 8 extends beyond it with kNN, Naive Bayes, SVM, multiclass methods, LDA and SGD; it does not list a replacement logistic-regression lesson. |
| `Decision Trees` · `MACHINE-LEARNING-CH04-L02` · `chapters/04-classification-properly/lessons/02-decision-trees.md` | Chapter 8 — classification algorithm foundations; Chapter 9 — ensemble prerequisites | **Retain — canonical** | Preserve the single-tree explanation. Chapter 9 teaches tree ensembles and must link back to the single-tree lesson rather than reproduce it. |
| `Precision, Recall and the Trade-Off` · `MACHINE-LEARNING-CH04-L03` · `chapters/04-classification-properly/lessons/03-precision-recall-and-the-trade-off.md` | Chapter 10 — evaluation; Chapter 14 — rare-event prevalence and operational alert capacity | **Merge/extend** | Retain the accessible confusion-matrix-derived precision/recall trade-off and error-cost example. Chapter 10 adds PR curves/calibration/uncertainty; Chapter 14 applies the base-rate and reviewer-capacity consequences. |
| `Comparing Classifiers` · `MACHINE-LEARNING-CH04-L04` · `chapters/04-classification-properly/lessons/04-comparing-classifiers.md` | Chapter 8 — controlled algorithm comparison; Chapter 10 — evaluation protocol | **Merge/extend** | Preserve the same-split baseline/logistic/tree comparison and untouched-test discipline. Chapter 8's classifier laboratory expands the candidate set; Chapter 10 owns the rigorous evidence report. |

### Legacy Chapter 5 — Evaluation, Properly (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Cross-Validation, Properly` · `MACHINE-LEARNING-CH05-L01` · `chapters/05-evaluation-properly/lessons/01-cross-validation-properly.md` | Chapter 10 — Model Evaluation and Validation | **Retain — canonical** | Preserve the introductory k-fold intuition and worked split example. New Chapter 10 assumes this foundation and adds advanced evaluation protocols, not another beginner cross-validation lesson. |
| `The Confusion Matrix` · `MACHINE-LEARNING-CH05-L02` · `chapters/05-evaluation-properly/lessons/02-the-confusion-matrix.md` | Chapter 10 — Model Evaluation and Validation | **Retain — canonical** | Keep the four cells and calculation sequence as the authoritative foundation for classification metrics. Advanced evaluation lessons should reference it. |
| `ROC and AUC, Gently` · `MACHINE-LEARNING-CH05-L03` · `chapters/05-evaluation-properly/lessons/03-roc-and-auc-gently.md` | Chapter 10 — Model Evaluation and Validation | **Retain — canonical** | Preserve ROC/AUC intuition and the threshold-ranking interpretation. The staged Chapter 10 adds PR curves and calibration; it does not list a repeat ROC/AUC introductory lesson. |
| `Leakage: The Silent Killer` · `MACHINE-LEARNING-CH05-L04` · `chapters/05-evaluation-properly/lessons/04-leakage-the-silent-killer.md` | Chapter 5 — Data Preparation and Feature Engineering; Chapter 10 — evaluation protocols | **Merge/extend** | Preserve the deliberately broken pipeline demonstration and split-before-fit lesson. Chapter 5 explains leakage-safe transformation placement; Chapter 10 includes it in protocol design. Choose one canonical full worked example and cross-link elsewhere. |

### Legacy Chapter 6 — Neural Networks, Gently (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `A Neuron as a Simple Calculator` · `MACHINE-LEARNING-CH06-L01` · `chapters/06-neural-networks-gently/lessons/01-a-neuron-as-a-simple-calculator.md` | Deep Learning Volume 2, Part 1 — perceptron/neuron foundations; Chapter 15 — conceptual bridge link | **Transfer — cross-course** | Preserve the worked weighted-sum and activation explanation if not already covered equivalently in Deep Learning. Chapter 15 explicitly excludes neuron mechanics and should link to the companion course. |
| `Layers and Activation Functions` · `MACHINE-LEARNING-CH06-L02` · `chapters/06-neural-networks-gently/lessons/02-layers-and-activation-functions.md` | Deep Learning Volume 2, Part 1 — multilayer networks and activations | **Transfer — cross-course** | Compare the existing beginner treatment with Deep Learning before merging. Retain any unique analogy or exercise in the target lesson; do not maintain two authoritative copies. |
| `Training a Tiny Network` · `MACHINE-LEARNING-CH06-L03` · `chapters/06-neural-networks-gently/lessons/03-training-a-tiny-network.md` | Deep Learning Volume 2, Part 1 — forward/backward pass, loss and training mechanics | **Transfer — cross-course** | Move the executable tiny-network practical into the Deep Learning sequence only after validating libraries, code and prerequisites there. Link from Chapter 15 to the resulting lesson/project. |
| `When to Reach for Neural Networks` · `MACHINE-LEARNING-CH06-L04` · `chapters/06-neural-networks-gently/lessons/04-when-to-reach-for-neural-networks.md` | Chapter 15 — Classical ML to Neural Networks: The Conceptual Bridge | **Merge/extend** | This decision-making content is directly aligned with Chapter 15. Preserve the beginner decision checklist and add the staged chapter's data/compute/representation comparison. |

### Legacy Chapter 7 — Learning without Labels (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Learning without Labels` · `MACHINE-LEARNING-CH07-L01` · `chapters/07-learning-without-labels/lessons/01-learning-without-labels.md` | Chapter 12 — Unsupervised Learning and Clustering | **Retain — canonical** | Keep supervised/unsupervised contrast and task-family overview. The staged Chapter 12 begins with hierarchical clustering; link back to this conceptual foundation instead of duplicating it. |
| `Clustering with k-Means` · `MACHINE-LEARNING-CH07-L02` · `chapters/07-learning-without-labels/lessons/02-clustering-with-k-means.md` | Chapter 12 — Unsupervised Learning and Clustering | **Retain — canonical** | Preserve hand-assignment, centroid updates and introductory interpretation. New Chapter 12 extends to hierarchical and density-based methods and cluster validation. |
| `Seeing Structure: PCA, Gently` · `MACHINE-LEARNING-CH07-L03` · `chapters/07-learning-without-labels/lessons/03-seeing-structure-pca-gently.md` | Chapter 13 — Dimensionality Reduction and Anomaly Detection | **Retain — canonical** | Keep the first two-component projection and explained-variance intuition. Chapter 13 explicitly treats PCA beyond two components, nonlinear embeddings and sparse dimensionality reduction as advanced extensions. |
| `Anomaly Detection` · `MACHINE-LEARNING-CH07-L04` · `chapters/07-learning-without-labels/lessons/04-anomaly-detection.md` | Chapter 13 — Dimensionality Reduction and Anomaly Detection; Chapter 14 — Advanced Anomaly Detection and Rare-Event Learning | **Merge/extend** | Preserve outlier-versus-novelty distinction and introductory LOF/Isolation Forest intuition. Chapter 13 develops detector choice/thresholds; Chapter 14 deepens base-rate, event and incomplete-label problems. |

### Legacy Chapter 8 — The Practical Workflow (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Starting a Project: Question, Data, Model` · `MACHINE-LEARNING-CH08-L01` · `chapters/08-the-practical-workflow/lessons/01-starting-a-project-question-data-model.md` | Chapter 18 — End-to-End ML Engineering, Lesson 1 prediction contract; Chapter 20 — project charters | **Merge/extend** | Retain question framing, dataset and model outline, but upgrade to prediction unit, prediction time, target, acceptance criteria and documented decision. |
| `Preprocessing Pipelines` · `MACHINE-LEARNING-CH08-L02` · `chapters/08-the-practical-workflow/lessons/02-preprocessing-pipelines.md` | Chapter 5 — preparation concepts; Chapter 18 — feature/data contracts; Chapter 19 — training-serving parity | **Merge/extend** | Preserve the runnable ColumnTransformer/Pipeline example and split-before-fit rule. Keep a single main pipeline construction example; Chapter 5 explains transformation decisions, while Chapters 18–19 handle contracts/parity rather than re-teaching pipeline basics. |
| `Tracking Experiments` · `MACHINE-LEARNING-CH08-L03` · `chapters/08-the-practical-workflow/lessons/03-tracking-experiments.md` | Chapter 18 — configuration-driven experiments and reproducibility; Chapter 19 — release evidence | **Merge/extend** | Preserve seed/config/metric/code/environment recording. The expanded Chapter 18 owns local experiment manifests; deeper platform-scale experiment tracking remains outside this ML chapter unless an explicit lesson is added. |
| `A Complete Mini-Project` · `MACHINE-LEARNING-CH08-L04` · `chapters/08-the-practical-workflow/lessons/04-a-complete-mini-project.md` | Chapter 18 — integrated local project; Chapter 20 — project progression | **Retain — milestone** | Keep the mini-project as an early end-to-end exercise. Avoid replacing it with the final portfolio: learners need a first complete project before production-minded engineering and three-project work. |

### Legacy Chapter 9 — Pitfalls and Debugging (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Baselines First` · `MACHINE-LEARNING-CH09-L01` · `chapters/09-pitfalls-and-debugging/lessons/01-baselines-first.md` | Chapter 6 — supervised experiment design; Chapter 10 — performance estimate | **Retain — canonical** | Keep naive baseline construction and the rule that model complexity must earn its place. New Chapter 10 can refer to the baseline as part of an evaluation protocol. |
| `Debugging a Model That Won't Learn` · `MACHINE-LEARNING-CH09-L02` · `chapters/09-pitfalls-and-debugging/lessons/02-debugging-a-model-that-wont-learn.md` | Chapter 11 — generalisation/stability diagnostics; Chapter 18 — project tests and data contracts | **Merge/extend** | Preserve the systematic checklist for target/labels, scale, loss, learning rate and capacity. Chapter 11 examines training/validation patterns; Chapter 18 handles reproducible testable project interfaces. |
| `Class Imbalance` · `MACHINE-LEARNING-CH09-L03` · `chapters/09-pitfalls-and-debugging/lessons/03-class-imbalance.md` | Chapter 14 — rare-event learning; Chapter 10 — precision–recall and operating evidence | **Merge/extend** | Retain base-rate and accuracy pitfalls, class weights/resampling and leakage-safe resampling. Chapter 14 deepens rare-event evaluation; Chapter 10 covers PR/calibration. Do not imply imbalance is solved just by an ensemble. |
| `Choosing the Metric That Matters` · `MACHINE-LEARNING-CH09-L04` · `chapters/09-pitfalls-and-debugging/lessons/04-choosing-the-metric-that-matters.md` | Chapter 10 — evaluation protocol and metric selection; Chapter 14 — review capacity and error costs | **Retain — canonical** | Preserve the task-to-metric decision method and error-cost reasoning. Add advanced PR curves and rare-event capacity only as later extensions. |

### Legacy Chapter 10 — Machine Learning in the Wild (4 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Recommendation Systems` · `MACHINE-LEARNING-CH10-L01` · `chapters/10-machine-learning-in-the-wild/lessons/01-recommendation-systems.md` | Optional applied case study attached to Chapter 20, or a separately approved destination course | **Retain — optional applied** | No dedicated recommender lesson appears in the 20-chapter expansion map. Do not claim it is covered by generic advanced methods. Keep the existing complete manuscript accessible until an explicit destination lesson is authored and registered. |
| `Text Classification in Practice` · `MACHINE-LEARNING-CH10-L02` · `chapters/10-machine-learning-in-the-wild/lessons/02-text-classification-in-practice.md` | Optional applied case study attached to Chapter 20; link to NLP only if an approved lesson really covers the classical TF-IDF/spam scope | **Retain — optional applied** | Chapter 8's SVM algorithm is not a substitute for a complete text-classification practical. Preserve tokenisation, bag-of-words/TF-IDF, pipeline and SMS application until a verified equivalent destination exists. |
| `Forecasting Numbers` · `MACHINE-LEARNING-CH10-L03` · `chapters/10-machine-learning-in-the-wild/lessons/03-forecasting-numbers.md` | Chapter 20, Lesson 3 — Project B: Time-Aware Demand Forecasting; Chapter 14 for rare-event time-aware evaluation only where relevant | **Merge/extend** | Preserve lagged features, forecast horizon, seasonal baseline and chronological validation. Chapter 20 includes the directly corresponding one-day-ahead demand project. Compare teaching datasets and retain the strongest reusable example. |
| `Where ML Fails in Public` · `MACHINE-LEARNING-CH10-L04` · `chapters/10-machine-learning-in-the-wild/lessons/04-where-ml-fails-in-public.md` | Chapter 17 — responsible ML governance; Chapter 19 — monitoring/fallback operational controls; Chapter 20 — cross-project responsible-use audit | **Merge/extend** | Retain the documented public failure cases and risk-register format. Map each case to the correct failure mechanism (data/target, feedback, shift, human process) and ensure source verification/current context before reusing it. |

### Legacy Chapter 11 — Capstone Project (3 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Choose a Real Dataset and Question` · `MACHINE-LEARNING-CH11-L01` · `chapters/11-capstone-project/lessons/01-choose-a-real-dataset-and-question.md` | Chapter 18 — prediction contract/dataset provenance; Chapter 20 — portfolio charters | **Retain — milestone** | Keep the one-dataset brief, source/licence, row meaning, features/target and success-metric selection as the learner's first independent project. |
| `Build and Evaluate` · `MACHINE-LEARNING-CH11-L02` · `chapters/11-capstone-project/lessons/02-build-and-evaluate.md` | Chapter 18 — local tested project; Chapter 20 — applied project workflow | **Retain — milestone** | Preserve baseline, development/test separation, model selection, error analysis and reproducibility. It is a formative single-task deliverable before the varied final portfolio. |
| `Present the Results` · `MACHINE-LEARNING-CH11-L03` · `chapters/11-capstone-project/lessons/03-present-the-results.md` | Chapter 18 — handoff documentation; Chapter 20 — Portfolio Showcase and Technical Defence | **Merge/extend** | Preserve non-technical reporting and limitation communication. Chapter 20 expands to technical defence across three task types; do not remove the simple first presentation milestone. |

### Legacy Chapter 12 — Final Assessment and Next Steps (3 manuscripts)

| Legacy lesson / ID | Proposed destination | Disposition | Migration notes |
|---|---|---|---|
| `Consolidated Self-Assessment` · `MACHINE-LEARNING-CH12-L01` · `chapters/12-final-assessment-and-next-steps/lessons/01-consolidated-self-assessment.md` | Course-level assessment pack — chapter-objective self-review | **Retain — assessment pack** | Preserve the full chapter-by-chapter self-rating and evidence-based gap list. Update the checklist from 12 to 20 chapters only after the final syllabus is approved. |
| `Mock Final Assessment` · `MACHINE-LEARNING-CH12-L02` · `chapters/12-final-assessment-and-next-steps/lessons/02-mock-final-assessment.md` | Chapter 20 completion materials — 100-point written assessment and answer key | **Retain — assessment pack** | Preserve the existing format: 24 MCQs (48 points), six short answers (30 points), one integrated case (22 points), worked answer key and marking rubric. Update the topic coverage matrix to the expanded 20-chapter course; the 70/100 benchmark remains practice guidance only. |
| `Where Machine Learning Takes You Next` · `MACHINE-LEARNING-CH12-L03` · `chapters/12-final-assessment-and-next-steps/lessons/03-where-machine-learning-takes-you-next.md` | New final course close after Chapter 20; cross-links to Deep Learning, NLP and Data Science | **Retain — progression guide** | Preserve the learning-path recommendations and self-selection questions. Refresh links and prerequisite advice only after companion-course paths are confirmed. |

## Gap and overlap decisions that remain open

1. **Recommendation systems:** no dedicated lesson appears in the expansion index. Retain the old manuscript as optional applied work until a new lesson/course destination is created and linked.
2. **Classical text classification:** retain the TF-IDF/SMS lesson as optional applied work. The SVM algorithm chapter is not a replacement.
3. **Neural-network mechanics:** compare all three mechanics lessons with Deep Learning Volume 2, Part 1. Chapter 15 is deliberately a model-choice bridge and is not the destination for neuron arithmetic or training mechanics. Verify exact Deep Learning filenames and learning prerequisites before transfer.
4. **Chapter 1:** reuse the current six-lesson canonical Chapter 1 provisionally. Keep the two completed orientation lessons; the four published lessons remain unchanged.
5. **Forecasting:** Chapter 20, Lesson 3 is the principal destination. Preserve the old chronological-split and forecast-horizon beginner example.
6. **Legacy mini-capstone:** retain as a formative project; Chapter 20's three-project portfolio is not a pedagogical substitute for a first complete single-project experience.
7. **Final assessment:** create a course-level assessment pack as part of final Chapter 20 materials. Do not create a 21st chapter.

## Published lesson protection

The four already-published Chapter 1 lessons remain outside this 44-row ledger and are protected by the existing plan:

| Stable ID | Public slug | Required treatment |
|---|---|---|
| `MACHINE-LEARNING-CH01-L02` | `introduction-to-ml` | Preserve ID, slug, content, published state and current route. |
| `MACHINE-LEARNING-CH01-L03` | `linear-regression` | Preserve ID, slug, content, published state and current route. |
| `MACHINE-LEARNING-CH01-L04` | `classification` | Preserve ID, slug, content, published state and current route. |
| `MACHINE-LEARNING-CH01-L05` | `model-evaluation` | Preserve ID, slug, content, published state and current route. |

No published file is moved, renamed, overwritten or renumbered by this ledger.

## Integration gates

- [ ] Compare every mapped legacy manuscript with its destination lesson content, not only destination titles.
- [ ] Confirm exact canonical target file paths for the 137 expansion manuscripts and the final 20-chapter folder numbering.
- [ ] Check every lesson ID for uniqueness across the full repository and seed/registry.
- [ ] Confirm the exact three neural-network mechanics destinations in Deep Learning Volume 2, Part 1.
- [ ] Approve and implement recommender-system and text-classification optional destinations.
- [ ] Define the canonical home of the formative single-project milestone.
- [ ] Build the 100-point written assessment pack and updated 20-chapter coverage matrix.
- [ ] Update links, chapter indexes and references only in the later coordinated integration PR.
- [ ] Re-run frontmatter, link, SVG, tests, production build, route and deployment validation.
- [ ] Reconfirm the four published IDs/slugs/routes against the live site after integration.

## Current boundary

This document is a documentation-only migration ledger. It does **not** change `chapter_outline.md`, canonical lesson manuscripts, lesson IDs, routes, registries, course seeds, website code, deployment configuration or publication state. Do not archive or delete any legacy manuscript during this phase.
