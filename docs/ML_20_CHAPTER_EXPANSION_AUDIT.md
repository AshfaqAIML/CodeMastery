# Machine Learning — 20-Chapter Expansion Audit

**Audit date:** 2027-01-01  
**Repository:** `AshfaqAIML/CodeMastery`  
**Branch audited:** `main`  
**Main commit:** `4992c775778f859c870becff503cf95c00c794c0`  
**Audit scope:** repository inventory, chapter/lesson/SVG counts, QA-artifact presence, merge state and publication boundary.

## Executive verdict

The repository now contains a **20-chapter mapped learning pathway** when the existing canonical Chapter 1 is provisionally reused as the introductory foundation and the 19 staged expansion folders (Chapters 2–20) are counted after it.

The inventory contains **137 learner-facing lesson manuscripts and 273 SVG assets** across those 20 mapped chapters. Chapters 2–20 each have a chapter-level QA report. The three final review pull requests—Chapters 18, 19 and 20—are merged.

This is a **content-completion and inventory result, not a website-publication result**. The canonical Machine Learning course README and outline still define the older 12-chapter/48-lesson course and label the website status **coming soon**. The expanded pathway has not yet been migrated into canonical routes, registries or deployment seeds.

## Repository snapshot and method

The recursive Git tree for `main` was inspected at commit `4992c775778f859c870becff503cf95c00c794c0`. GitHub returned a complete, non-truncated tree containing 8,296 paths. The audit grouped Markdown lesson files and SVG assets by chapter directory and checked the presence of the QA reports and canonical course metadata.

The counts below are repository file counts. Existing chapter QA reports were inspected as supporting evidence, but their Python examples and visual checks were not rerun as part of this inventory audit.

## Chapter inventory

| Chapter | Title | Lesson manuscripts | SVG assets | Storage |
|---:|---|---:|---:|---|
| 1 | A Tour of Machine Learning | 6 | 2 | Existing canonical `chapters/01-a-tour-of-machine-learning` |
| 2 | Mathematics for Machine Learning | 6 | 12 | Expansion draft |
| 3 | Python and the ML Development Environment | 6 | 18 | Expansion draft |
| 4 | Understanding and Exploring Data | 7 | 17 | Expansion draft |
| 5 | Data Preparation and Feature Engineering | 7 | 14 | Expansion draft |
| 6 | Supervised Learning Fundamentals | 7 | 14 | Expansion draft |
| 7 | Regression Algorithms | 7 | 14 | Expansion draft |
| 8 | Classification Algorithms | 7 | 14 | Expansion draft |
| 9 | Ensemble Learning and Model Tuning | 7 | 14 | Expansion draft |
| 10 | Model Evaluation and Validation | 7 | 14 | Expansion draft |
| 11 | Generalisation, Regularisation and Learning Curves | 7 | 14 | Expansion draft |
| 12 | Unsupervised Learning and Clustering | 7 | 14 | Expansion draft |
| 13 | Dimensionality Reduction and Anomaly Detection | 7 | 14 | Expansion draft |
| 14 | Advanced Anomaly Detection and Rare-Event Learning | 7 | 14 | Expansion draft |
| 15 | Classical ML to Neural Networks: The Conceptual Bridge | 7 | 14 | Expansion draft |
| 16 | Advanced Machine Learning Techniques | 7 | 14 | Expansion draft |
| 17 | Explainable AI and Responsible Machine Learning | 7 | 14 | Expansion draft |
| 18 | End-to-End ML Engineering | 7 | 14 | Expansion draft |
| 19 | ML Deployment and MLOps | 7 | 14 | Expansion draft |
| 20 | Real-World ML Capstone Projects | 7 | 14 | Expansion draft |
| **Total** | **20 mapped chapters** | **137** | **273** | **1 existing + 19 staged** |

### Count interpretation

- Chapters 2–20 have 19 folders under `expansion-drafts/`.
- Chapter 1 is not duplicated under `expansion-drafts/`; it is reused provisionally from the pre-existing canonical course.
- Chapters 2 and 3 contain six lessons each. Chapter 4 and Chapters 5–20 contain seven lessons each.
- Diagram counts are intentionally not forced to exactly two per lesson: Chapter 3 has 18 assets for six lessons, and Chapter 4 has 17 assets for seven lessons. Chapters 5–20 have fourteen assets each.
- Chapter 1's two SVGs are shared at chapter lesson-directory level; they do not amount to two diagrams for every one of its six lessons.

## Chapter 1 reuse and migration mapping

The directory `courses/artificial-intelligence/machine-learning/chapters/01-a-tour-of-machine-learning/` already contains a completed six-lesson chapter. Its scope introduces learning from data and previews regression, classification and evaluation. The original course outline lists four of its lessons as published and two as completed manuscripts.

This is a reasonable **provisional** reuse for the introductory slot, but it is not a perfect one-to-one match for a standalone expansion chapter titled “Introduction to Machine Learning”. Before canonical integration, explicitly decide whether to:
1. retain the existing six-lesson Chapter 1 with its current title and objectives; or
2. revise the Chapter 1 scope and lesson sequence to match the expanded pathway while preserving the four already-published lessons and their stable IDs/routes.

No second Chapter 1 folder was created to avoid duplicate content and accidental lesson-ID collisions. There is currently no `docs/ML_CH01_...` QA report covering this reuse/migration decision.

## QA-artifact coverage

The repository contains QA reports for every expansion folder from Chapter 2 through Chapter 20:

- Chapters 2–4: mathematics, Python/ML environment and EDA QA reports.
- Chapters 5–17: preparation, supervised learning, algorithms, evaluation, generalisation, unsupervised learning, anomaly detection, neural-network bridge, advanced methods and responsible-ML QA reports.
- Chapters 18–20: engineering, deployment/MLOps and portfolio capstone QA reports.

The existing reports describe manuscript structure, local-link checks, SVG metadata/accessibility checks and selected executable examples. Their stated limits remain in force. In particular, the reports do not claim successful canonical website integration or browser-rendered inspection.

## Structural consistency findings

### Findings to resolve

1. **No top-level expansion index existed.** This audit adds `expansion-drafts/README.md` as the navigation hub and documents the Chapter 1 reuse.
2. **Chapter 1's relationship to the new pathway is implicit.** The existing canonical Chapter 1 has six manuscripts and two SVGs, but no expansion-specific QA report. Its title/scope should be formally approved in the migration map.
3. **Local chapter packaging varies.** Chapters 5–20 include chapter README and lesson-index files. Chapters 2–4 have a leaner directory structure and do not follow the same local README/index pattern. The new top-level index provides consistent navigation, but these folders have not been retrofitted.
4. **Lesson counts vary in the first chapters.** Chapters 2 and 3 have six lessons each, while Chapter 4 onward has seven. This is not automatically a defect, but the final syllabus should confirm these are intentional rather than incomplete chapters.
5. **The canonical course metadata is stale relative to the expansion.** `courses/artificial-intelligence/machine-learning/README.md` and `chapter_outline.md` still describe 12 chapters and 48 lessons. They should not be silently edited until the 12-to-20 chapter migration and lesson-ID policy are approved.

### Existing technical-verification limits

- The QA reports for Chapters 2–20 leave the repository-specific course build, frontmatter-schema validation, browser rendering and canonical website publication as outstanding.
- Chapter 19's QA report states that Docker was unavailable, so its image was not built or run. The Dockerfile and related configuration were source-reviewed only.
- Chapter 20's model metrics are generated-data teaching results, not production evidence.
- The inventory audit did not run the full application build, test suite, SVG XML validator or browser visual regression checks.
- No Machine Learning-specific CI result was verified in the recent Actions run window inspected for this audit.

## Merge and deployment status

The final chapter pull requests are merged:

| Pull request | Chapter | State | Changed files | Additions |
|---|---|---|---:|---:|
| [#97](https://github.com/AshfaqAIML/CodeMastery/pull/97) | 18 — End-to-End ML Engineering | Merged | 25 | 2,029 |
| [#98](https://github.com/AshfaqAIML/CodeMastery/pull/98) | 19 — ML Deployment and MLOps | Merged | 25 | 1,997 |
| [#99](https://github.com/AshfaqAIML/CodeMastery/pull/99) | 20 — Real-World ML Capstone Projects | Merged | 25 | 1,976 |

A Cloudflare bot comment on PR #99 reported a failed `codemastery` deployment for commit `b13072c` on 2027-01-01. The failure log is behind the connected Cloudflare dashboard and was not available for diagnosis here. This is evidence of a failed deployment attempt, not proof that the merged content is live or that the production site is currently broken. Recheck the deployment after the deployment logs and configuration can be inspected.

## Required gates before website publication

1. **Approve the 12-to-20 syllabus migration.** Produce a chapter-by-chapter map from the current canonical outline to the expanded outline, including chapters that are split, merged, moved or retired.
2. **Protect published lesson identity.** Preserve the four existing published introductory lessons and decide whether their stable IDs and URLs remain unchanged or receive explicit redirects.
3. **Resolve Chapter 1.** Approve the reuse of `A Tour of Machine Learning` or revise it deliberately; do not create a duplicate folder as a shortcut.
4. **Update canonical metadata deliberately.** Only after the migration map is approved, update the course README, definitive outline, course catalog metadata, lesson registry, routes and generated seeds as one coordinated change.
5. **Run repository validation.** Execute the actual frontmatter/schema validator, content importer, TypeScript checks, tests and production build.
6. **Validate assets and presentation.** Parse all SVG files with the project's real toolchain and inspect lesson pages/diagrams at desktop and mobile sizes.
7. **Close technical gaps.** Run Chapter 19's Docker build and container smoke tests in a Docker-enabled environment.
8. **Verify deployment.** Investigate the failed Cloudflare attempt, deploy the integrated course and verify representative lesson routes on the live website.

## Files added by this audit

- `courses/artificial-intelligence/machine-learning/expansion-drafts/README.md` — chapter map, links, inventory totals and publication boundary.
- `docs/ML_20_CHAPTER_EXPANSION_AUDIT.md` — this audit and the remaining integration gates.

## Final status

<ins>Content inventory:</ins> 20 chapters mapped, 137 lesson manuscripts and 273 SVG assets. Chapters 2–20 have corresponding QA reports. Chapters 18–20 are merged.

<ins>Website integration/publication:</ins> Not verified. The canonical course still advertises the old 12-chapter/48-lesson structure and “coming soon” status. The next substantive phase is a carefully mapped 12-to-20 chapter integration—not creating Chapter 21.
