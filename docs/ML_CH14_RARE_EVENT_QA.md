# Machine Learning Chapter 14 — Rare-Event Learning QA

## Scope audit

Chapter 14 is an advanced extension, not a rewrite of the existing anomaly lessons.

- Chapter 7, Lesson 4 introduces distance and density, LOF, Isolation Forest, outlier versus novelty detection and introductory threshold caution.
- Chapter 13, Lessons 5–7 compare detector assumptions, score direction, thresholds, precision-at-k, calibration, review queues and a baseline end-to-end workflow.
- Chapter 10, Lesson 3 teaches time-series forecasting, lagged features and chronological forecasting splits.
- Related course content introduces point, contextual and collective anomaly categories. This chapter does not repeat those definitions; it applies conditional baselines and event-level alerting to operational rare events.

Chapter 14 adds prevalence correction, conditional robust baselines with fallback levels, temporal episode state machines, EVT/POT tail estimation, PU learning and selection mechanisms, score fusion and a monitoring capstone.

## Files and structure

- 1 chapter overview.
- 1 chapter README.
- 1 lesson index.
- 7 lesson manuscripts.
- 14 original SVG diagrams: exactly 2 per lesson.
- 1 QA report.

## Executed Python examples

Environment:
- Python 3.13.5
- NumPy 2.3.5
- pandas 2.2.3
- SciPy 1.17.0
- scikit-learn 1.8.0

| Lesson | Example | Observed output |
|---|---|---|
| 1 | PPV at different prevalences | 0.1% prevalence: PPV 1.7%; 10% prevalence: PPV 65.4%. |
| 2 | Global vs group-conditional robust scores | Global threshold flags: 0; conditional group flags: 8. |
| 3 | Two-threshold episode state machine | 4 detected episodes; all 3 injected events matched; 1 unmatched episode. |
| 4 | GPD Peaks-Over-Threshold fit | u=2.093; 1,015 exceedances; shape=0.715; scale=0.548; modelled 0.1% upper-tail score=13.884. |
| 5 | SCAR positive–unlabelled illustration | True prevalence=0.088; observed positive-label rate=0.058; mean corrected probability=0.089. |
| 6 | Heterogeneous anomaly subtypes and rank fusion | Precision@150: specialised detectors approximately 0.35; mean-rank fusion 0.12; max-rank fusion 0.73. |
| 7 | Conditional baseline, normal calibration and event matching | Threshold=4.753; 11 point alerts; 4 alert episodes; 3 of 3 injected event windows matched; 1 unmatched episode. |

All examples use fixed random seeds. Results are synthetic and must not be presented as expected production performance. EVT parameters and quantiles are particularly sensitive to the artificial tail construction and threshold.

## SVG structural checks

All 14 diagrams were authored as standalone SVG files with:
- One SVG root element and matching closing tag.
- A viewBox of 0 0 960 500.
- A title and description element with IDs.
- role="img" and aria-labelledby="title desc".
- No external image, font or stylesheet references.

The SVGs are source-level checked; final browser-rendered visual inspection remains outstanding.

## Lesson manuscript checks

All seven lessons include:
- Frontmatter with unique lesson ID, title, chapter/course IDs, order and review status.
- Learning objectives and prerequisites.
- Topic explanation and two embedded relative SVG references.
- A Python example and interpretation.
- Common mistakes, a practical exercise and answer guidance.
- Summary, terminology and knowledge check with answers.

## Methodological notes

- An alert is not proof of a fault, fraud or misconduct.
- Event definitions, sampling probabilities and review outcomes must be versioned.
- Synthetic injected anomalies are illustrations, not substitutes for external validation.
- SCAR is stated as an assumption, not asserted as a typical real-world property.
- EVT is conditional on tail stability, adequate exceedances and dependence checks.
- Evaluation periods are kept separate from baseline fitting and threshold calibration in the capstone.

## Outstanding review items

- Full browser-rendered visual inspection of all diagrams.
- Repository-specific automated build, lint and content-frontmatter checks.
- Canonical curriculum integration, stable lesson route registration and website publication.
- Independent review of the statistical discussion and examples before promotion from draft.

This pull request is a review-stage expansion draft. It does not claim that the chapter is published on the live website.
