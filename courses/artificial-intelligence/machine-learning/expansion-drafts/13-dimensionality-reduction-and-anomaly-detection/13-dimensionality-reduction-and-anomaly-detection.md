---
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
title: "Dimensionality Reduction and Anomaly Detection"
status: review
difficulty: intermediate
estimated_minutes: 360
order: 13
tags: "dimensionality-reduction,curse-of-dimensionality,pca,tsne,umap,truncated-svd,anomaly-detection,thresholds"
---

# Chapter 13 — Dimensionality Reduction and Anomaly Detection

## Why this chapter matters

Real datasets can contain hundreds or thousands of features. A customer activity table may include many behavioural measurements; a text dataset may represent every document with a very wide vocabulary; a sensor system may record dozens of readings every second. More features can provide useful information, but they also create challenges.

In high-dimensional spaces, observations become harder to compare intuitively. Some distance measures lose their ability to distinguish nearby and faraway examples. Redundant features can hide the useful structure. Visualising thousands of dimensions is impossible on a normal screen.

**Dimensionality reduction** creates a smaller representation. It may make data easier to visualise, reduce storage or remove redundant directions. But a reduced representation can discard information, including subtle information that matters for a prediction or anomaly.

**Anomaly detection** looks for observations that differ from a reference pattern. The difficult part is not simply producing a score. A practical system must decide how to represent the data, which detector assumptions are reasonable, how many alerts can be reviewed, what evidence is available and who investigates the results.

This chapter builds on the introductory PCA and anomaly-detection lessons. You will explore:

- Why high-dimensional geometry can be surprising.
- How to choose and assess a reduced representation.
- How nonlinear embeddings can reveal visual structure—and how they can mislead.
- How to reduce wide sparse data without destroying its memory advantage.
- How global, local, robust and isolation-based anomaly detectors differ.
- How to set thresholds and evaluate alerts when labels are incomplete.
- How to build an auditable workflow that keeps model scores separate from human decisions.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain why distance concentration and sparse neighbourhoods complicate high-dimensional analysis.
- Distinguish feature selection from feature extraction and identify the information each may discard.
- Inspect PCA loadings, cumulative explained variance and reconstruction error.
- Choose a component count for a stated purpose and explain why explained variance is not predictive accuracy.
- Use t-SNE and understand its local-neighbourhood focus, sensitivity and limited interpretation of global distances.
- Explain the practical difference between t-SNE and UMAP and choose a suitable exploratory use.
- Use TruncatedSVD or random projection with sparse high-dimensional data without converting the full matrix to dense form.
- Compare anomaly detectors according to their assumptions, score direction and expected data structure.
- Choose an alert threshold based on evidence, operational capacity and the relative costs of false alarms and missed events.
- Evaluate anomaly detectors with limited labels using careful ranking, delayed feedback and review procedures.
- Deliver a reproducible dimensionality-reduction and anomaly-detection investigation with documented limitations.

## Prerequisites

You should already understand feature vectors, scaling, distance, PCA, explained variance, outlier detection, novelty detection, LOF and Isolation Forest at an introductory level. Revisit Chapter 7, Lessons 3 and 4 before starting this chapter.

## Chapter roadmap

| Lesson | Main coverage | Practical output |
|---:|---|---|
| 1. High-Dimensional Data and the Geometry Problem | Curse of dimensionality; distance concentration; sparsity; feature selection vs extraction; representation costs | Dimensionality decision note |
| 2. PCA Beyond the First Two Components | Loadings; cumulative variance; component retention; reconstruction; whitening; leakage-safe interpretation | PCA component and reconstruction report |
| 3. Nonlinear Embeddings: t-SNE and UMAP | Local neighbourhood preservation; perplexity; stochastic embeddings; UMAP intuition; plot stability and interpretation | Repeated nonlinear embedding comparison |
| 4. Reducing Sparse and Very Wide Data | TruncatedSVD; random projection; sparse matrices; memory-aware workflows; text-feature compression | Sparse representation experiment |
| 5. Choosing an Anomaly Detection Model | Global and local approaches; robust covariance; isolation; score semantics; detector assumptions | Detector-family comparison |
| 6. Thresholds, Evaluation and Human Review | Ranking vs classification; precision at review capacity; threshold trade-offs; delayed labels; alert triage and monitoring | Threshold and review policy |
| 7. An End-to-End Dimensionality and Anomaly Investigation | Problem framing; representation; detector comparison; review; reproducible handoff | Integrated project report |

## Chapter project — investigate unusual patterns in a wide dataset

Choose a documented dataset with a clear row meaning. It may be a public text-feature dataset, sensor measurements or a synthetic dataset designed for reproducible experiments. State whether anomalies are naturally labelled, externally reviewed, synthetically injected or unknown.

Your report must include:

1. The investigation question, one-row definition and intended use.
2. A feature inventory identifying numeric, categorical, sparse and identifier columns.
3. A justification for feature selection, scaling and any dimensionality reduction.
4. A comparison between original and reduced representations where meaningful.
5. An explanation of what information may have been discarded.
6. At least two anomaly detector families with their assumptions.
7. An anomaly score ranking and a threshold policy tied to review capacity.
8. A review plan for false alarms, missed events and uncertain cases.
9. A stability or sensitivity check.
10. A clear separation between model scores, human findings and operational actions.
11. Reproducibility details and known limitations.

### Assessment rubric

| Component | Points |
|---|---:|
| Question, row meaning and data understanding | 10 |
| High-dimensional representation and feature choices | 10 |
| Dimensionality reduction method and information-loss analysis | 15 |
| Detector selection and assumption matching | 15 |
| Threshold and review-capacity reasoning | 15 |
| Evaluation with label limitations clearly explained | 15 |
| Stability, sensitivity and monitoring plan | 10 |
| Human review, limitations and reproducibility | 10 |
| **Total** | **100** |

A strong project explains why the chosen representation and detector fit the problem. It does not claim that a visual embedding reveals the truth or that an anomaly score proves a fault.

## Key terminology preview

- **Curse of dimensionality:** challenges that arise as feature-space dimension grows, including sparse neighbourhoods and less informative distances.
- **Feature selection:** keeping a subset of original columns.
- **Feature extraction:** creating new features from the original representation.
- **Reconstruction error:** difference between an original observation and its reconstruction from a reduced representation.
- **Nonlinear embedding:** a lower-dimensional representation designed to preserve selected relationships that may be nonlinear.
- **Sparse matrix:** a matrix in which most entries are zero and can be stored efficiently by recording non-zero values.
- **Anomaly score:** a numerical ranking of how unusual an observation appears under a detector.
- **Review capacity:** the number of flagged observations people can realistically investigate in a defined period.
- **Precision at k:** the fraction of the top k ranked alerts that are confirmed relevant under an available review definition.
- **Delayed label:** a label that becomes available only after an investigation or later outcome.

## Further reading

- scikit-learn, Decomposing signals in components: https://scikit-learn.org/stable/modules/decomposition.html
- scikit-learn, Manifold learning: https://scikit-learn.org/stable/modules/manifold.html
- scikit-learn, Random projection: https://scikit-learn.org/stable/modules/random_projection.html
- scikit-learn, Novelty and outlier detection: https://scikit-learn.org/stable/modules/outlier_detection.html
- UMAP documentation: https://umap-learn.readthedocs.io/
- Gareth James et al., *An Introduction to Statistical Learning*: https://www.statlearning.com/

## Chapter status

This chapter is a review draft in `expansion-drafts/`. It is not yet registered as a canonical course chapter and is not published on the CodeMastery website.
