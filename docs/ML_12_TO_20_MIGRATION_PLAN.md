# Machine Learning — 12-to-20 Chapter Migration Plan

**Prepared:** 2027-01-02  
**Repository baseline:** `main` at `4992c775778f859c870becff503cf95c00c794c0`  
**Related inventory audit:** [20-chapter expansion audit](./ML_20_CHAPTER_EXPANSION_AUDIT.md)  
**Status:** Proposed mapping for review. This document does not perform the migration.

## Purpose and decision

The existing Machine Learning course has a 12-chapter canonical outline. The expanded pathway has 19 staged chapter folders (Chapters 2–20) plus a proposed reuse of the existing six-lesson Chapter 1. Those two structures cannot simply be merged by copying folders: chapter numbers overlap, lesson identities differ, and several legacy topics are not explicit in the new pathway.

The recommended direction is to adopt the expanded 20-chapter sequence **only after the mapping and gap decisions below are approved**. Keep the existing four published introductory lessons intact. Preserve valuable legacy material until each item has a documented destination. Do not change routes, registries, seeds, or the canonical outline in this documentation phase.

## What the two curricula contain

### Existing canonical course

The canonical outline currently lists 12 chapters and 48 lessons:
- Chapter 1 — A Tour of Machine Learning (six lessons; four marked published and two completed).
- Chapters 2–10 — four lessons each.
- Chapter 11 — Capstone Project (three lessons).
- Chapter 12 — Final Assessment and Next Steps (three lessons).

The canonical README reports four published lessons and 44 additional completed manuscripts. The four published lessons have frontmatter marked `status: published` and `published: true`; their stable identifiers and slugs are listed below. This is repository metadata evidence; this migration plan does not independently certify that the live routes currently resolve.

### Expanded pathway

The current staged inventory maps to:
- Chapter 1 — existing canonical A Tour of Machine Learning (six lessons; two completed and four published).
- Chapters 2–20 — 19 expansion folders containing 131 lesson manuscripts.
- Total mapped inventory: 20 chapters, 137 learner-facing manuscripts and 273 SVG assets.

Expansion lessons currently carry review-stage metadata. The chapter QA reports describe structural and selected executable checks, but canonical application build, route registration, browser rendering and live publication remain separate gates.

## Legacy-to-expanded mapping

This is a many-to-many migration. The expanded sequence is not a renumbering of the old 12 chapters.

| Existing chapter | Expanded destination(s) | Treatment |
|---|---|---|
| **1 — A Tour of Machine Learning** | **1 — A Tour of Machine Learning** | Reuse the existing six-lesson chapter as the introductory overview. Preserve all four published lessons and the two completed orientation lessons. Deeper instruction moves into the expanded chapters below; the Chapter 1 lessons remain previews, not substitutes for those deeper lessons. |
| **2 — Data: The Raw Material** | **3 — Python and the ML Development Environment; 4 — Understanding and Exploring Data; 5 — Data Preparation and Feature Engineering; 6 — Supervised Learning Fundamentals; 10 — Model Evaluation and Validation** | Split the old data chapter by purpose: tool setup and table inspection, exploratory understanding, data preparation, feature/label framing, and honest data partitioning. Compare each old lesson before marking it superseded; retain any unique data-grain, cleaning or leakage examples that are not present in the new lessons. |
| **3 — Your First Learning Algorithms** | **2 — Mathematics for Machine Learning; 6 — Supervised Learning Fundamentals; 7 — Regression Algorithms; 11 — Generalisation, Regularisation and Learning Curves** | Distribute mathematical prerequisites, supervised-learning framing, regression methods, losses and model complexity. Preserve the beginner hand-calculation sequence where it provides a gentler first exposure than the advanced expansion treatment. |
| **4 — Classification, Properly** | **6 — Supervised Learning Fundamentals; 8 — Classification Algorithms; 9 — Ensemble Learning and Model Tuning; 10 — Model Evaluation and Validation** | Move classification foundations and algorithm-specific lessons into Chapters 6 and 8; place model combination/tuning in Chapter 9 and decision metrics/validation in Chapter 10. Keep threshold selection tied to operational error costs. |
| **5 — Evaluation, Properly** | **10 — Model Evaluation and Validation; 11 — Generalisation, Regularisation and Learning Curves; 14 — Advanced Anomaly Detection and Rare-Event Learning** | Split general evaluation protocols, cross-validation, ROC/AUC and leakage into Chapter 10; generalisation diagnostics into Chapter 11; rare-event evaluation and base-rate effects into Chapter 14. |
| **6 — Neural Networks, Gently** | **15 — Classical ML to Neural Networks: The Conceptual Bridge; Deep Learning Volume 2, Part 1** | Chapter 15 is explicitly a conceptual/model-selection bridge. It deliberately does not teach neuron arithmetic, forward propagation, backpropagation, activations, losses or optimisers. Those subjects already have a destination in the Deep Learning course's Part 1. Retain a clear cross-course link and preserve the old four lesson files until their unique beginner explanations have been checked against that destination. |
| **7 — Learning without Labels** | **12 — Unsupervised Learning and Clustering; 13 — Dimensionality Reduction and Anomaly Detection; 14 — Advanced Anomaly Detection and Rare-Event Learning** | Split clustering and representation foundations, dimensionality reduction/high-dimensional geometry, and advanced anomaly/rare-event methods. This is a strong coverage match, with a clearer progression than the old single chapter. |
| **8 — The Practical Workflow** | **5 — Data Preparation and Feature Engineering; 10 — Model Evaluation and Validation; 18 — End-to-End ML Engineering; 19 — ML Deployment and MLOps** | Separate preparation and leakage-safe evaluation from maintainable project structure, contracts, packaging, inference and release validation. Keep the old miniature end-to-end workflow as a formative exercise if it is simpler than the advanced capstone. |
| **9 — Pitfalls and Debugging** | **8 — Classification Algorithms; 10 — Model Evaluation and Validation; 11 — Generalisation, Regularisation and Learning Curves; 14 — Advanced Anomaly Detection and Rare-Event Learning; 17 — Explainable AI and Responsible ML** | Spread baseline checks, data/label diagnostics, training-versus-validation behaviour, imbalance and threshold choices across the relevant chapters. Add responsible-use and explanation review where the issue concerns harm, proxy features or error analysis. |
| **10 — Machine Learning in the Wild** | **16 — Advanced Machine Learning Techniques; 17 — Explainable AI and Responsible ML; 19 — ML Deployment and MLOps; 20 — Real-World ML Capstone Projects** | Forecasting is explicitly represented in Chapter 20's time-aware demand project. Public failure/risk review is partly carried by Chapters 17 and 19. Recommender systems and practical text classification are not currently listed as dedicated lessons in the expanded chapter sequence; see the required gap decision below. |
| **11 — Capstone Project** | **18 — End-to-End ML Engineering; 20 — Real-World ML Capstone Projects** | Use Chapter 18 for a tested, maintainable single project and Chapter 20 for the advanced multi-project portfolio. Retain the earlier single-dataset capstone as a lower-stakes milestone or optional warm-up; do not silently discard its dataset-provenance, baseline, untouched-test and presentation guidance. |
| **12 — Final Assessment and Next Steps** | **20 — Real-World ML Capstone Projects, plus a course-level final assessment pack** | Chapter 20's technical defence and rubric cover portfolio presentation, but the current expansion does not yet specify the old consolidated 100-point mock exam and a structured next-learning plan. Add these explicitly to the final course assessment pack; do not create Chapter 21. |

## Published lesson identity — mandatory preservation

The following four lessons are marked published in the canonical source. Keep their content, identifiers, `published: true`, `status: published` and existing `original_slug` values unchanged during the syllabus migration.

| Lesson | Stable lesson ID | Original slug | Current source |
|---|---|---|---|
| Introduction to Machine Learning | `MACHINE-LEARNING-CH01-L02` | `introduction-to-ml` | `chapters/01-a-tour-of-machine-learning/lessons/02-introduction-to-machine-learning.md` |
| Linear Regression | `MACHINE-LEARNING-CH01-L03` | `linear-regression` | `chapters/01-a-tour-of-machine-learning/lessons/03-linear-regression.md` |
| Classification | `MACHINE-LEARNING-CH01-L04` | `classification` | `chapters/01-a-tour-of-machine-learning/lessons/04-classification.md` |
| Model Evaluation and Cross-Validation | `MACHINE-LEARNING-CH01-L05` | `model-evaluation` | `chapters/01-a-tour-of-machine-learning/lessons/05-model-evaluation-and-cross-validation.md` |

**Required handling:** leave these four files at their existing paths for the first integration. Preserve their current route/slug mapping. If the application requires a later physical move, make that a separate route-migration change with verified redirects and a rollback path; do not combine it with content import.

The two other Chapter 1 manuscripts—`What Is Machine Learning?` and `How This Course Is Organized`—are currently marked completed, not published. Retain them as part of the reused introductory chapter unless a content review identifies a clear reason to revise them.

## Coverage gaps and decisions required before canonical integration

### Recommender systems and text classification

The old Chapter 10 includes dedicated lessons on recommendation systems and text classification (including TF–IDF/spam filtering). The expanded Chapter 20 explicitly includes classification, forecasting and rare-event detection, but not recommender systems or text classification as dedicated lesson outputs. Chapter 16's advanced methods are Bayesian learning, Gaussian processes, semi-supervised learning, active learning, causal inference and survival analysis; these are not substitutes for the two missing application topics.

**Recommended treatment:** retain both as optional applied case-study lessons attached to the final applied-project sequence (Chapter 20), or explicitly designate and link authoritative destination courses if those lessons are taught elsewhere. Do not mark the legacy Chapter 10 as fully covered until one of these choices is implemented and verified.

### Neural-network mechanics

The expanded Chapter 15 is intentionally a bridge, not a neural-network implementation chapter. This matches its stated boundary and the existing Deep Learning Volume 2 Part 1 sequence, which covers the perceptron, multilayer forward pass, backpropagation, activation functions, losses and optimisers.

**Recommended treatment:** keep Chapter 15 in Machine Learning for model-family choice and controlled comparison; link learners to Deep Learning Volume 2 Part 1 for implementation mechanics. Review the old four-lesson Chapter 6 manuscripts for any unique introductory explanation before archiving them. Do not expand Chapter 15 by duplicating the full Deep Learning sequence.

### Consolidated final assessment

The current Chapter 20 ends with a portfolio showcase and technical defence. That is useful but is not identical to the legacy consolidated written assessment.

**Recommended treatment:** add a course-level assessment pack to the Chapter 20 completion materials containing a 100-point mock exam, worked answer key/rubric, chapter-objective coverage matrix and next-learning plan. Preserve the legacy exam format as the baseline: 24 multiple-choice questions (48 points), six short answers (30 points) and one integrated case study (22 points), with an answer key and clear marking criteria. The suggested 70/100 practice benchmark must remain a practice benchmark, not an external certification claim.

### The introductory single-project milestone

The old Chapter 11 capstone is smaller than the three-project portfolio in new Chapter 20. It should not be removed merely because the final portfolio is broader.

**Recommended treatment:** retain its single-dataset project as an earlier formative milestone, preferably after the foundational workflow/engineering work, while Chapter 20 remains the final advanced portfolio. This provides a progression from one complete project to multiple task types.

## Lesson and identifier migration rules

1. **Published identities are immutable for this migration.** Preserve the four lesson IDs, slugs, status, content and route mapping listed above.
2. **Do not infer status from folder location.** The expansion manuscripts are review-stage, and the legacy manuscripts are completed drafts. Neither status means website-published.
3. **Keep expansion IDs unless a collision audit proves otherwise.** The new lessons use distinguishable chapter prefixes such as `MACHINE-LEARNING-MATH-CH02`, `MACHINE-LEARNING-ENV-CH03` and `MACHINE-LEARNING-EXP...`; build a complete uniqueness report before import.
4. **Create a lesson-level disposition ledger.** For every legacy non-published lesson, record one of: retained, merged into a named expansion lesson, moved to another course, retained as optional, or archived as superseded. Include the exact source path and destination path.
5. **Do not delete legacy material during the first integration.** Archive or remove it only after content-level comparison, destination verification and route/ID checks. Git history is not a substitute for a learner-facing destination.
6. **Do not bulk-renumber lesson IDs to match folder numbers.** Chapter folder order, stable lesson identity and public URL are related but separate concerns.

## Recommended implementation sequence

### Phase A — Approve scope and gaps

- Approve the 20-chapter pathway and the many-to-many mapping above.
- Decide where the recommender and text-classification applications will live.
- Confirm the Chapter 15 to Deep Learning cross-course hand-off.
- Approve the final written assessment pack and the single-project formative milestone.
- Confirm whether Chapter 1's six existing lessons remain unchanged as the introductory chapter.

### Phase B — Produce the migration ledger

- Inventory every existing canonical chapter and lesson, including status, stable ID, slug and file path.
- Inventory all 137 mapped lessons and their frontmatter IDs/status.
- Produce exact lesson-by-lesson dispositions and a collision report.
- Identify every existing route and seed that refers to legacy chapter IDs or paths.
- Keep the four published lessons outside any destructive move/rename operation.

### Phase C — Canonical content integration

- Create the final 20 chapter directories in syllabus order.
- Bring in the reviewed expansion manuscripts and assets without altering their teaching content unnecessarily.
- Carry forward unique legacy examples and formative work according to the approved ledger.
- Add the application extensions and final assessment pack.
- Update the canonical `chapter_outline.md`, course README, chapter metadata and lesson indexes in one coordinated pull request.
- Update registry, catalog, route and seed structures only after inspecting the application's actual content-loading conventions.

### Phase D — Validation and release

- Validate all frontmatter schemas, unique chapter/lesson IDs, lesson order and relative links.
- Validate every SVG using the repository's XML/asset pipeline; inspect diagrams at desktop and mobile widths.
- Run content import, type checks, the full test suite and production build.
- Verify the four existing published routes and every newly intended route.
- Recheck the reported Cloudflare deployment failure in its own deployment logs; do not assume a successful GitHub merge means a successful deployment.
- Publish only after representative live routes and the course catalog status have been checked.

## Completion criteria

The migration is ready to publish only when all of the following are true:

- [ ] The 20-chapter outline is approved and matches the actual chapter files.
- [ ] Every legacy lesson has a documented disposition.
- [ ] Recommender and text-classification content has an explicit verified destination.
- [ ] The neural-network bridge links to the correct Deep Learning material without duplicating it.
- [ ] The Chapter 20 assessment pack and earlier single-project milestone are preserved.
- [ ] Four published lesson IDs, slugs, content and routes remain intact.
- [ ] All new chapter and lesson IDs are unique and registered.
- [ ] Course metadata, lesson registry, routes and seeds agree on the same 20-chapter structure.
- [ ] Automated validation, tests, build and browser checks pass.
- [ ] Deployment succeeds and the live course pages are verified.

## Current boundary

This plan is documentation only. It does **not** move or delete legacy files, alter the definitive course outline, change any lesson ID, edit the lesson registry, regenerate seeds, change routes or publish the expanded course.
