# Chapter 13 — Dimensionality Reduction and Anomaly Detection

> **Status:** Review draft · **Chapter ID:** `MACHINE-LEARNING-EXP13` · **Course:** Machine Learning  
> **Target position:** Chapter 13 in the proposed 20-chapter curriculum  
> **Canonical integration:** Not performed. This chapter remains under `expansion-drafts/` pending approval of the full curriculum migration map.

## Purpose

This chapter deepens two topics introduced in the existing Chapter 7, Lesson 3 (PCA) and Lesson 4 (anomaly detection). It moves beyond the basic PCA projection and introductory LOF/Isolation Forest explanations to cover the geometry of high-dimensional data, component selection and reconstruction, nonlinear visual embeddings, sparse feature extraction, detector-family assumptions, threshold selection, evidence without ground-truth labels, and operational review.

The chapter treats dimensionality reduction and anomaly detection as different tools that sometimes support one another but should not be automatically combined. A compressed representation can remove noise, but it can also remove the very signal that makes an observation unusual.

## Prerequisites

- Familiarity with numerical features, scaling, vectors and distance.
- Introductory PCA, explained variance and train/test-safe fitting from the existing Chapter 7, Lesson 3.
- Introductory outlier detection, novelty detection, LOF and Isolation Forest from Chapter 7, Lesson 4.
- Basic Python, NumPy, pandas and scikit-learn usage.
- Understanding that an anomaly alert is an investigation signal, not a verdict.

## Learning outcomes

Learners completing the chapter should be able to:

1. Explain why high dimensionality changes neighbourhood and distance behaviour.
2. Distinguish feature selection from feature extraction and decide when each is appropriate.
3. Evaluate PCA representations using explained variance, loadings and reconstruction error without treating variance retention as predictive accuracy.
4. Use nonlinear embedding methods such as t-SNE for exploratory visualisation and describe their limitations.
5. Apply TruncatedSVD and random projection to high-dimensional or sparse representations without accidentally densifying the matrix.
6. Select an anomaly detector whose assumptions fit the structure and use case.
7. Choose and document anomaly thresholds based on review capacity, costs and available evidence.
8. Evaluate detectors when reliable labels are scarce, delayed or absent.
9. Build a reproducible workflow that keeps dimensionality reduction, anomaly scoring and human review conceptually separate.

## Lesson sequence

| Lesson | Title | Main question | Practical output |
|---:|---|---|---|
| 1 | High-Dimensional Data and the Geometry Problem | Why can similarity and neighbourhoods become less reliable as dimensions grow? | Representation and dimensionality decision note |
| 2 | PCA Beyond the First Two Components | How do we choose, inspect and assess a reduced linear representation? | Component-selection and reconstruction report |
| 3 | Nonlinear Embeddings: t-SNE and UMAP | How can we visualise curved or complex structure without overclaiming what a plot means? | Repeated nonlinear embedding comparison |
| 4 | Reducing Sparse and Very Wide Data | How can we compress text-like or high-dimensional sparse features efficiently? | TruncatedSVD and random projection experiment |
| 5 | Choosing an Anomaly Detection Model | Which detector assumptions fit global, local, elliptical or isolation-based unusualness? | Detector-family comparison |
| 6 | Thresholds, Evaluation and Human Review | How should alerts be ranked, reviewed and monitored when true labels are limited? | Threshold policy and review-capacity simulation |
| 7 | An End-to-End Dimensionality and Anomaly Investigation | How do representation, detection and review fit into one auditable workflow? | Reproducible project report |

## Boundaries and overlap control

- Existing Chapter 7, Lesson 3 already teaches the introductory PCA idea, principal components, explained variance, scaling and train/test-safe fitting. Lesson 2 here deepens component selection, loadings, reconstruction and practical assessment.
- Existing Chapter 7, Lesson 4 already introduces distance and density intuition, outlier vs novelty detection, LOF novelty mode and Isolation Forest. Lesson 5 here compares detector assumptions and score semantics; Lesson 6 focuses on threshold policy and low-label evaluation.
- Chapter 12 (proposed) handles clustering algorithms and cluster validation. This chapter uses clusters only where needed for synthetic context and does not re-teach k-means, hierarchical clustering, DBSCAN or Gaussian mixtures.
- Chapter 10 covers distribution shift and external evaluation for predictive models. Here the focus is the operational behaviour of anomaly alerts, delayed labels and detector review.
- Deep Learning and Computer Vision courses own neural autoencoders and learned representation architectures. This chapter stays with classical dimensionality reduction and anomaly detection.

## Teaching and asset requirements

Each lesson includes learning objectives, prerequisites, explanations, worked examples or runnable code, exercises with answer guidance, common mistakes, summary, key terminology, knowledge checks and further reading. Each lesson has two original SVG diagrams with accessible titles and descriptions.

Examples use synthetic or public demonstration datasets. Synthetic anomalies are injected only for controlled evaluation exercises and are clearly distinguished from naturally occurring faults or fraud.

## Completion state

- [x] Scope and overlap audit recorded.
- [x] Seven learner-facing manuscripts and fourteen topic-specific SVG diagrams drafted.
- [x] Chapter and lesson indexes created.
- [x] Execute all seven base-environment code examples and record results in the QA report. (The optional UMAP extension requires the separate `umap-learn` package and was not executed.)
- [ ] Full SVG XML parsing and browser visual inspection.
- [ ] Canonical chapter outline, lesson IDs, routes and registration updated after migration approval.
- [ ] Repository build, route verification and website publication.

**A review draft is not a canonical course integration or a live website publication.**
