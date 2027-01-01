# Chapter 12 — Unsupervised Learning and Clustering

> **Status:** Review draft · **Chapter ID:** `MACHINE-LEARNING-EXP12` · **Course:** Machine Learning  
> **Target position:** Chapter 12 in the proposed 20-chapter curriculum  
> **Canonical integration:** Not performed. This chapter remains under `expansion-drafts/` pending approval of the complete curriculum migration map.

## Purpose

This chapter develops clustering beyond the existing introductory treatment of k-means. Learners examine how representation and distance shape discovered groups, build hierarchical and density-based clusterings, explore probabilistic membership with Gaussian mixture models, compare clustering results using several kinds of evidence, and interpret groups without treating an algorithm's output as ground truth.

The focus is on clustering. Principal Component Analysis and anomaly detection are not retaught here: the existing Chapter 7 introduces both, and the proposed Chapter 13 will deepen dimensionality reduction and anomaly detection.

## Prerequisites

- Basic understanding of unlabelled data and the purpose of clustering.
- Familiarity with features, numerical scales, distance and feature scaling.
- Introductory k-means, centroids, inertia and silhouette score from the existing Chapter 7, Lesson 2.
- Basic Python, NumPy, pandas and scikit-learn use.
- Understanding of train/test separation and cross-validation at a conceptual level.

## Learning outcomes

Learners completing this chapter should be able to:

1. Frame a clustering question and explain why the feature representation and distance definition affect the answer.
2. Build and interpret hierarchical clustering with different linkage rules and dendrogram cuts.
3. Explain DBSCAN's density concepts, tune its principal settings and recognise its limits.
4. Fit Gaussian mixture models and interpret soft membership probabilities.
5. Compare clusterings using internal metrics, trusted external labels and stability evidence.
6. Profile clusters using original feature units and write cautious, useful interpretations.
7. Complete a reproducible clustering investigation and justify a method against the data's geometry and purpose.

## Lesson sequence

| Lesson | Title | Main question | Practical output |
|---:|---|---|---|
| 1 | Clustering Begins with Representation | What does similarity mean for this problem? | A feature-and-distance design note |
| 2 | Hierarchical Clustering and Dendrograms | How can groups be built at multiple levels? | Dendrogram and linkage comparison |
| 3 | Density-Based Clustering with DBSCAN | Can dense regions be found without choosing the cluster count? | DBSCAN parameter investigation |
| 4 | Probabilistic Clustering with Gaussian Mixtures | Can examples have degrees of membership rather than one hard assignment? | Soft-membership comparison with BIC |
| 5 | Evaluating Clustering Results | How can we compare groups when no single answer is guaranteed? | Multi-evidence cluster evaluation table |
| 6 | Profiling and Interpreting Clusters | What do the discovered groups actually describe? | Cluster profile and interpretation report |
| 7 | An End-to-End Clustering Investigation | How do we move from an open question to a defensible clustering result? | Reproducible clustering project |

## Boundaries and overlap control

- Existing Chapter 7, Lesson 1 introduces unlabelled data and the three broad unsupervised tasks. This chapter focuses on the detailed clustering workflow.
- Existing Chapter 7, Lesson 2 teaches k-means assignment/update, inertia, the elbow method and an introductory silhouette score. This chapter treats k-means as a comparison baseline and deepens evaluation; it does not repeat the hand-worked k-means tutorial.
- Existing Chapter 7, Lesson 3 teaches PCA. This chapter does not teach dimensionality reduction or use a two-component projection as proof of cluster quality.
- Existing Chapter 7, Lesson 4 teaches anomaly detection. DBSCAN's noise label is explained as an algorithmic cluster-assignment outcome, not as a replacement anomaly-detection lesson.
- Chapter 10 — Model Evaluation and Validation covers evaluation protocols and distribution shift. Cluster validation in this chapter focuses on geometry, separation, stability and interpretation rather than supervised predictive accuracy.
- The proposed Chapter 13 owns the deeper treatment of PCA, dimensionality reduction and anomaly detection.

## Teaching and asset requirements

Each lesson includes objectives, prerequisites, plain-language explanations, worked examples or complete runnable code, exercises with answer guidance, common mistakes, a summary, key terminology, a knowledge check and further reading. Each lesson has two dedicated original SVG diagrams with an accessible title and description.

Examples use synthetic data unless clearly stated otherwise. Synthetic cluster labels are used only when explicitly described as known generator labels for an external evaluation exercise. They are not evidence that real-world groups are naturally discrete.

## Completion state

- [x] Scope and overlap audit recorded.
- [x] Seven learner-facing manuscripts and fourteen SVGs drafted.
- [x] Chapter and lesson indexes created.
- [x] Run all seven lesson code examples in the stated environment and record verified outputs.
- [ ] Full SVG XML parsing and browser visual inspection.
- [ ] Canonical chapter outline, IDs, routes and registration updated after migration approval.
- [ ] Website build, route verification and publication.

**A completed manuscript is not the same as canonical integration or website publication.**
