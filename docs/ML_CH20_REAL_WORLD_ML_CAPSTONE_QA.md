# Chapter 20 QA — Real-World ML Capstone Projects

## Scope

Review-stage expansion draft for the final Machine Learning Chapter 20.

Draft folder:
`courses/artificial-intelligence/machine-learning/expansion-drafts/20-real-world-ml-capstone-projects/`

## Deliverables

- [x] Chapter overview and README.
- [x] Seven detailed lesson manuscripts.
- [x] Fourteen original topic-specific SVG diagrams, two per lesson.
- [x] Lesson index and this QA report.

## Curriculum overlap review

- Canonical Machine Learning Chapter 11 covers a single Wine classification capstone from question selection through implementation and presentation. Chapter 20 extends beyond that introductory project with three different task types and operational evaluation designs.
- Expansion Chapter 14 contains the detailed rare-event method curriculum and a rare-event monitoring capstone. Chapter 20 applies a deliberately simplified sensor-episode workflow as one portfolio project; it does not re-teach advanced detector selection or extreme-value methods.
- Expansion Chapters 15 and 16 contain model-comparison and advanced-method selection capstones. Chapter 20 focuses on project breadth, operational validation and portfolio evidence rather than comparing advanced algorithm families again.
- Expansion Chapter 17 covers explanation methods, fairness metrics and governance. Chapter 20 applies those concepts in a cross-project audit rather than repeating SHAP, LIME or fairness theory.
- Expansion Chapters 18 and 19 cover project engineering, inference APIs, container packaging and CI. Chapter 20 packages the results and documents the evidence; it does not re-teach the module, API, Docker or CI implementations.
- The MLOps course retains the deeper production-operating lifecycle: monitoring, retraining, governance, release strategies and rollback.

## Python execution checks

All seven lesson examples and the capstone rubric/evidence checks were executed in Python 3.13.5 with NumPy 2.3.5, pandas 2.2.3 and scikit-learn 1.8.0.

| Lesson | Verification |
|---|---|
| 1 | Three project charters passed required-field and task-type validation. |
| 2 | Chronological synthetic classifier ran. Average precision: baseline 0.617, logistic-regression pipeline 0.636. Recall at the top 10% review capacity: baseline 0.208, model 0.222. The improvement is modest and illustrates the need to report operational benefit honestly. |
| 3 | One-day-ahead demand model completed. Seasonal-naive MAE 2.501; ridge model MAE 2.175 on the fixed final chronological period. Weekday error summary completed. |
| 4 | Robust asset-hour baseline and independent 99th-percentile calibration completed. Evaluation produced 29 point alerts and 12 alert episodes. All 3 injected events overlapped an alert episode, but there were 9 false episodes. Event recall alone would hide this operational burden. |
| 5 | Synthetic operational-channel audit produced group support counts, selection rates, recall and false-positive rates. The results are demonstrative, not demographic evidence. |
| 6 | Evidence manifest passed for a complete temporary portfolio tree and identified a deliberately removed audit file. |
| 7 | Rubric validation passed; the illustrative weighted score calculated to 77.5/100. The example is not a certification or automatic approval. |

All reported metrics are results on generated teaching data. They are not claims about actual businesses, customers, equipment or real deployment populations. The rare-event example intentionally shows a false-alert burden that requires further design work.

## Source and asset checks

- [x] All seven lesson manuscripts contain YAML-style frontmatter and balanced fenced-code delimiters.
- [x] Each lesson contains learning objectives, prerequisites, practical exercise, common-mistake guidance, summary, knowledge check and further reading.
- [x] Each lesson references exactly two local SVG assets.
- [x] All fourteen SVG sources have one root and matching close tag, title, description, `role="img"`, `aria-labelledby` and `viewBox="0 0 960 500"`.
- [x] SVG sources contain no external image, font, script or stylesheet references.
- [x] The chapter overview, README and lesson index links follow the staged folder structure.

## Remaining integration checks

- [ ] Repository-specific course build and frontmatter-schema validator.
- [ ] Browser-rendered inspection of lesson pages and diagrams at desktop and mobile sizes.
- [ ] Canonical course integration and website publication.

These require the repository's full local application and rendering environment. The review PR does not establish them.

## Limitations and project-data caution

The worked examples use synthetic generators for reproducibility. A personal portfolio must document dataset provenance, licence or permission, label construction, time period, representativeness and privacy constraints. Do not describe synthetic metrics as real-world evidence.

## Publication boundary

No canonical course outline, route, registry, deployment seed or stable lesson identifier is changed by this draft. Repository merge and live-site publication are separate events.
