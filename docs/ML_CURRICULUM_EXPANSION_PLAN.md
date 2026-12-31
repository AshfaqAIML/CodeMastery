# Machine Learning Curriculum Expansion — Build Plan

> Repository: `AshfaqAIML/CodeMastery`  
> Course: `courses/artificial-intelligence/machine-learning/`  
> Working branch: `curriculum/ml-expansion-2026`  
> Status: **Phase 1 — scope and preservation plan**  
> Target architecture: **20 chapters** (within the required 18–25 range)

## Purpose

Expand the existing Machine Learning course into a substantially more complete beginner-to-practitioner programme. The expansion must add depth and missing competencies rather than inflate the chapter count by splitting existing lessons arbitrarily. Existing authored lessons, published lessons, exercises, examples, answer guidance, and assets are to be preserved and mapped into the revised structure.

This plan applies only to the main **Machine Learning** course. The separate **Machine Learning Foundations** course remains independent and must not be merged, renamed, or modified as part of this work.

## Baseline verified on the default branch

The current `chapter_outline.md` describes 12 chapters and 48 lessons. Its header records 4 published lessons, 44 completed manuscripts, and 0 planned lessons. The outline contains the following established subject areas:

- Introduction to ML and task families
- Dataset structure, features, labels, cleaning, and honest splits
- k-nearest-neighbour regression, linear regression, losses, underfitting and overfitting
- Logistic regression, decision trees, classification metrics and threshold trade-offs
- Cross-validation, confusion matrices, ROC/AUC and leakage
- Introductory neural networks
- Clustering, k-means, PCA and anomaly detection
- Preprocessing pipelines and experiment tracking
- Baselines, debugging, class imbalance and metric selection
- Recommendation systems, text classification, forecasting and public ML failures
- End-to-end capstone and final assessment

The existing outline's scope statement says neural networks belong to the Deep Learning course, while Chapter 6 currently teaches neural networks. This is a scope inconsistency to resolve explicitly: retain a short conceptual bridge in ML, but move hands-on neural-network training to the dedicated Deep Learning course only after its existing references and dependencies are checked. Do not silently delete or orphan existing material.

## Proposed 20-chapter architecture

The following is the target structure for detailed design. Lesson-level migration decisions must be recorded before files are moved or rewritten.

| No. | Proposed chapter | Main coverage |
|---:|---|---|
| 01 | Introduction to Machine Learning | What ML is, when it is useful, task families, learning workflow, limitations |
| 02 | Mathematics for Machine Learning | Variables, functions, algebra, vectors, matrices, probability, statistics, gradients and intuition |
| 03 | Python and the ML Development Environment | Python workflow, notebooks, NumPy, pandas orientation, plotting, scikit-learn, reproducibility |
| 04 | Understanding and Exploring Data | Dataset grain, types, distributions, summaries, visual EDA, relationships, sampling and data quality |
| 05 | Data Preparation and Feature Engineering | Missing data, outliers, encoding, scaling, transformations, feature creation, pipelines and leakage-safe fitting |
| 06 | Supervised Learning Fundamentals | Targets, baselines, train/validation/test, nearest neighbours, generalisation and learning workflow |
| 07 | Regression Algorithms | Linear and polynomial regression, regularisation preview, tree-based regression, residual analysis and regression metrics |
| 08 | Classification Algorithms | Logistic regression, k-nearest neighbours classification, decision trees, naïve Bayes and support vector machines |
| 09 | Ensemble Learning and Model Tuning | Random forests, bagging, boosting, gradient boosting, hyperparameters, search strategies and model comparison |
| 10 | Model Evaluation and Validation | Metrics by task, confusion matrix, ROC/PR curves, cross-validation, calibration, uncertainty and reliable reporting |
| 11 | Generalisation, Regularisation and Learning Curves | Bias/variance, under/overfitting, regularisation, learning curves, feature selection and robust validation |
| 12 | Unsupervised Learning and Clustering | k-means, hierarchical clustering, density-based clustering, cluster validation and interpretation |
| 13 | Dimensionality Reduction and Anomaly Detection | PCA, explained variance, visualisation, outlier vs novelty detection, Isolation Forest and LOF |
| 14 | Practical ML Applications | Recommenders, text classification, time-series forecasting, application-specific validation and baselines |
| 15 | Explainable, Responsible and Trustworthy ML | Feature importance, permutation importance, partial dependence, SHAP concepts, fairness, privacy, documentation and human oversight |
| 16 | End-to-End ML Project Engineering | Problem framing, data contracts, pipelines, experiment tracking, reproducibility, model packaging and project structure |
| 17 | Deployment and ML Operations | Batch/online inference, APIs, containers, monitoring, drift, retraining, versioning, rollback and operational metrics |
| 18 | Advanced Classical ML and Special Topics | Imbalanced learning, cost-sensitive learning, semi-supervised learning, ranking, survival-analysis orientation and model selection |
| 19 | Applied ML Portfolio Projects | Guided projects across regression, classification, clustering, text, forecasting and responsible evaluation |
| 20 | Capstone, Final Assessment and Next Steps | Independent project, technical report, presentation, rubric, integrated assessment and progression pathways |

## Content migration principles

1. **Preserve first.** Existing lesson manuscripts and published content are source material. No bulk rewrite or deletion.
2. **One canonical lesson.** A lesson must have one authoritative path and one stable lesson ID. If a lesson is relocated, update all references and verify routes.
3. **No duplicated teaching.** Reuse a concept through a short recap or cross-link, not by copying a full lesson into multiple chapters.
4. **Correct scope.** Keep classical ML central. Deep neural-network implementation belongs in Deep Learning; retain only the minimum conceptual context needed to explain the boundary.
5. **Prerequisites are explicit.** Mathematics and Python support chapters must precede lessons that rely on them, while still allowing the course to begin with an accessible conceptual introduction.
6. **Practice is mandatory.** Each chapter must include worked examples, hands-on work, exercises with answer guidance, knowledge checks, a chapter assessment and key terminology.
7. **Visuals are topic-specific.** Create original SVGs for the actual concepts taught. Prefer a separate diagram for each major visual topic where it materially improves understanding. Each SVG needs a descriptive filename, accessible title/description, readable labels, and a Markdown embed with useful alt text.
8. **Portable content.** Use standard Markdown, Word-compatible tables, complete language-labelled code blocks, and separately saved SVG assets. Avoid website-only UI as the sole representation of teaching material.
9. **Honest status.** Manuscript completion, platform integration, publication and verification are separate states. Never label a lesson published merely because a manuscript exists.
10. **Deployment source discipline.** `courses/` is canonical. Do not hand-edit generated `content/` deployment seeds.

## Required chapter specification

Every chapter in the revised outline must include:

- Stable chapter number, title, directory slug and purpose
- Target learner level and prerequisites
- Measurable learning outcomes
- Detailed topic-by-topic coverage, including concepts and boundaries
- Between 4 and 8 substantial lessons where appropriate; do not pad to meet a count
- For each lesson: title, learning objectives, concepts, worked example, practical task, exercise, knowledge check and expected output
- A practical chapter project or lab
- Assessment design and answer-guidance expectations
- Original SVG plan with one asset per meaningful visual topic
- References to authoritative learning resources
- Dependencies and expected competencies
- Mapping to existing lesson IDs/files and a disposition: retain, relocate, extend, split only when justified, or retire only with a documented reason

## Build sequence

### Phase 1 — Baseline and preservation audit
- Inventory all 12 chapter files, 48 lesson manuscripts, assets, statuses and cross-references.
- Verify the 4 published lessons and preserve their contents and IDs.
- Identify existing SVGs and missing or weak visual coverage.
- Record the current lesson-to-chapter mapping and detect duplicated or missing concepts.
- Check course registration, content seed generation, navigation and route conventions before moving paths.

### Phase 2 — Detailed syllabus design
- Finalise the 20-chapter structure.
- Map every existing lesson to one destination.
- Specify new lessons needed to cover genuine gaps.
- Write detailed lesson-level specifications and prerequisite dependencies.
- Resolve the neural-network scope conflict without losing existing work.

### Phase 3 — Content and visual production
- Add missing lessons in syllabus order.
- Improve existing manuscripts only where the audit demonstrates a gap; preserve published content.
- Produce original, topic-specific SVG assets and accessibility descriptions.
- Add practical notebooks/scripts where appropriate and keep them reproducible.

### Phase 4 — Integration and validation
- Update chapter files, course README and chapter outline.
- Update IDs, imports, content registration, navigation and generated seeds through the repository's established workflow.
- Validate Markdown links, lesson IDs, chapter/lesson counts, asset paths, code examples, tests, type checks and build.
- Verify the live preview routes before claiming publication.

### Phase 5 — Reporting
- Produce `docs/CURRICULUM_EXPANSION_AND_VISUAL_AUDIT.md`.
- Report baseline vs final chapter and lesson counts, retained/moved/new lessons, asset coverage, validation results, known limitations and publication state.
- Include commit and PR references.

## Acceptance criteria

The expansion is complete only when:

- The main Machine Learning course has 18–25 coherent chapters.
- Every existing lesson is accounted for and no published lesson is silently lost.
- Every chapter has a detailed specification and meaningful practical work.
- Major topics have original, relevant, accessible SVG assets.
- References and internal links are valid.
- Course registration and website navigation resolve correctly.
- Automated checks and a production build pass, or every failure is explicitly documented.
- The final audit report reflects verified repository state, not intended work.

## Current status

- [x] Working branch created from `main`.
- [x] Existing 12-chapter / 48-lesson outline inspected.
- [x] Initial 20-chapter target architecture recorded.
- [ ] Full file-by-file inventory of chapter manuscripts and assets.
- [ ] Lesson migration map.
- [ ] Detailed revised chapter outline.
- [ ] Content, SVG and platform integration.
- [ ] Automated and live-route verification.
- [ ] Final audit report.

**No existing course files have been moved, overwritten or deleted in this phase.**
